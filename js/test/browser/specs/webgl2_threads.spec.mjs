// @rive-app/webgl2-threads in headless Chromium. Each test covers something
// jest under jsdom can't: WebGL2, threads, pixels or real pointer events.
// Keep API logic in jest; image decoding is in decode_image.spec.mjs.
//
// The pixel checks only ask "did anything draw": one solid shape, one pixel,
// a wide tolerance. Visual correctness belongs to the renderer's golden tests.
//
// assets/browser_smoke/browser_smoke.riv: artboard `Main` 200x200, black; a
// red 100x100 rect `hit` at (50..150, 50..150); state machine `SM` fires the
// event `clicked` on pointer down over `hit`.
import {
  test,
  expect,
  openHarness,
  expectPixel,
  hearLostGPU,
} from "../fixtures.mjs";

const RED = [255, 0, 0];
const BLACK = [0, 0, 0];

// Loads browser_smoke.riv on a new canvas and waits for a few drawn frames.
// `params` is merged into the Rive options.
const loadSmoke = async (page, params = {}) => {
  await page.evaluate(async (params) => {
    window.smoke = await window.createRive({
      src: "assets/browser_smoke/browser_smoke.riv",
      stateMachines: "SM",
      autoplay: true,
      ...params,
    });
  }, params);
  await page.waitForFunction(() => window.smoke.advances >= 5);
  return page.locator("canvas").last();
};

// Clicks just outside both the top-left and bottom-right corners of `hit`,
// then just inside the bottom-right one. The canvas is offset in the page
// (harness.html), so a click mapped without that offset, or scaled up or down,
// lands on the wrong side of one of the edges.
const expectClickFiresEvent = async (page, canvas) => {
  const box = await canvas.boundingBox();
  await page.mouse.click(box.x + 45, box.y + 45);
  await page.mouse.click(box.x + 155, box.y + 155);
  await page.evaluate(() => window.frames(5));
  expect(await page.evaluate(() => window.smoke.events)).toEqual([]);

  await page.mouse.click(box.x + 145, box.y + 145);
  await page.waitForFunction(() => window.smoke.events.length > 0);
  expect(await page.evaluate(() => window.smoke.events)).toEqual(["clicked"]);
};

// Plays scripting/fetch.riv on the open harness; returns the .wasm files the page requested.
const playFetch = async (page) => {
  const wasm = new Set();
  page.on("request", (r) => {
    if (r.url().endsWith(".wasm")) wasm.add(r.url().split("/").pop());
  });
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await page.route("https://api.example.com/**", (route) =>
    route.fulfill({
      headers: { "Access-Control-Allow-Origin": "*" },
      body: "hello",
    }),
  );
  await page.evaluate(async () => {
    rive.RuntimeLoader.setScriptFetch({ allowedHosts: ["api.example.com"] });
    await window.createRive({ src: "scripting/fetch.riv", autoplay: true });
  });
  await expect
    .poll(() => said.find((line) => line.startsWith("fetch ok")), {
      timeout: 20_000,
    })
    .toBe("fetch ok: 200 OK hello");
  await expect
    .poll(
      () =>
        said.filter((line) => /^fetch (insecure|other) failed/.test(line))
          .length,
    )
    .toBe(2);
  expect(said.filter((line) => line.startsWith("[Rive] Script fetch"))).toEqual(
    [],
  );
  return [...wasm];
};

// Whether an instance's frames are replayed on the shared replay worker.
const replaysOnWorker = (page) =>
  page.evaluate(() => window.smoke.r.renderer?.replaysOnWorker?.() === true);

test.describe("isolated page (threads)", () => {
  test.beforeEach(async ({ page, origin }) => {
    await openHarness(page, origin, "isolated");
  });

  test("loads threaded", async ({ page }) => {
    await loadSmoke(page);
    const state = await page.evaluate(() => ({
      isolated: crossOriginIsolated,
      refusal: rive.RuntimeLoader.threadsRefusal(),
    }));
    expect(state).toEqual({ isolated: true, refusal: null });
  });

  test("loads only the threaded build, and its scripts fetch", async ({
    page,
  }) => {
    expect(await playFetch(page)).toEqual(["rive_threads.wasm"]);
  });

  test("draws the file", async ({ page }) => {
    const canvas = await loadSmoke(page);
    await expectPixel(page, canvas, 100, 100, RED);
    await expectPixel(page, canvas, 10, 10, BLACK);
  });

  test("a mouse press on a listener fires its event", async ({ page }) => {
    await expectClickFiresEvent(page, await loadSmoke(page));
  });

  test("instances can be created and cleaned up repeatedly", async ({
    page,
  }) => {
    // More instances than Chrome keeps WebGL contexts for (16). Each one
    // compiles shaders in software, so this is slow on a busy machine.
    test.setTimeout(120_000);
    await page.evaluate(async () => {
      const buffer = await (
        await fetch("assets/browser_smoke/browser_smoke.riv")
      ).arrayBuffer();
      for (let i = 0; i < 20; i++) {
        const state = await window.createRive({
          buffer: buffer.slice(0),
          stateMachines: "SM",
          autoplay: true,
        });
        await window.frames(2);
        state.r.cleanup();
        state.canvas.remove();
      }
    });
    const canvas = await loadSmoke(page);
    await expectPixel(page, canvas, 100, 100, RED);
    // Contexts of removed canvases may be evicted; the live one must not be.
    expect(await page.evaluate(() => window.liveContextLosses())).toBe(0);
  });
});

test.describe("isolated page, enableGPUCanvas (replay worker)", () => {
  test.beforeEach(async ({ page, origin }) => {
    await openHarness(page, origin, "isolated");
  });

  test("draws on the replay worker", async ({ page }) => {
    const canvas = await loadSmoke(page, { enableGPUCanvas: true });
    expect(await replaysOnWorker(page)).toBe(true);
    await expectPixel(page, canvas, 100, 100, RED);
    await expectPixel(page, canvas, 10, 10, BLACK);
  });

  test("a script hears of the worker's lost context", async ({
    page,
    errors,
  }) => {
    expect(await hearLostGPU(page, errors)).toBe("gpu lost: unknown");
  });

  test("a mouse press on a listener fires its event", async ({ page }) => {
    const canvas = await loadSmoke(page, { enableGPUCanvas: true });
    expect(await replaysOnWorker(page)).toBe(true);
    await expectClickFiresEvent(page, canvas);
  });

  test("canvases past the worker's limit draw on the page", async ({
    page,
  }) => {
    // The worker takes at most 4 canvases (MAX_REPLAY_WORKER_CANVASES in
    // replay_worker.js); the rest render on the page thread. Software GL makes
    // 6 live contexts slow on a busy machine: the worker's first frames can
    // take over 20s with every core busy.
    test.setTimeout(120_000);
    const onWorker = await page.evaluate(async () => {
      const buffer = await (
        await fetch("assets/browser_smoke/browser_smoke.riv")
      ).arrayBuffer();
      window.many = [];
      for (let i = 0; i < 6; i++) {
        window.many.push(
          await window.createRive({
            buffer: buffer.slice(0),
            stateMachines: "SM",
            autoplay: true,
            enableGPUCanvas: true,
          }),
        );
      }
      return window.many.map((s) => s.r.renderer?.replaysOnWorker?.() === true);
    });
    expect(onWorker).toEqual([true, true, true, true, false, false]);
    await page.waitForFunction(() => window.many.every((s) => s.advances >= 5));
    const canvases = page.locator("canvas");
    for (let i = 0; i < 6; i++) {
      await expectPixel(page, canvases.nth(i), 100, 100, RED, {
        timeout: 60_000,
      });
    }
    expect(await page.evaluate(() => window.liveContextLosses())).toBe(0);
  });
});

test.describe("plain page (no COOP/COEP)", () => {
  test("falls back to the unthreaded build and draws", async ({
    page,
    origin,
  }) => {
    await openHarness(page, origin, "plain");
    const canvas = await loadSmoke(page);
    const state = await page.evaluate(() => ({
      isolated: crossOriginIsolated,
      refusal: rive.RuntimeLoader.threadsRefusal(),
    }));
    expect(state).toEqual({ isolated: false, refusal: "notIsolated" });
    await expectPixel(page, canvas, 100, 100, RED);
    await expectPixel(page, canvas, 10, 10, BLACK);
  });

  test("a script hears of the page's lost context", async ({
    page,
    origin,
    errors,
  }) => {
    await openHarness(page, origin, "plain");
    expect(await hearLostGPU(page, errors)).toBe("gpu lost: unknown");
  });

  test("scripts fetch on the unthreaded build", async ({ page, origin }) => {
    await openHarness(page, origin, "plain");
    expect(await playFetch(page)).toEqual(["rive.wasm"]);
  });

  test("plain @rive-app/webgl2 fetches too", async ({ page, origin }) => {
    await openHarness(page, origin, "plain", "webgl2");
    expect(await playFetch(page)).toEqual(["rive.wasm"]);
  });

  test("scripts can't fetch until the page turns it on", async ({
    page,
    origin,
  }) => {
    const said = [];
    page.on("console", (m) => said.push(m.text()));
    await openHarness(page, origin, "plain");
    await page.evaluate(() =>
      window.createRive({ src: "scripting/fetch.riv", autoplay: true }),
    );
    await expect
      .poll(() => said.find((line) => line.startsWith("fetch ok")))
      .toMatch(/^fetch ok failed: disabled/);
  });
});

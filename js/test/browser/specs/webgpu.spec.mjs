// @rive-app/webgpu in Chromium. Each test covers something jest under jsdom
// can't: WebGPU, the threads build's replay worker, pixels, device loss.
// Needs js/npm/webgpu staged; the comparisons also need js/npm/webgl2, and
// the undecodable image test js/npm/webgl2_threads.
//
// assets/gpu_canvas_static/gpu_canvas_static.riv: artboard `Main` 400x400, background
// #202020. Top left (20..180): a scripted GPU canvas cleared to orange every
// frame. Top right: an embedded striped image fill. Bottom left: a yellow
// square masked to a circle. Bottom right: a nested artboard cached as a
// bitmap, a magenta square tilted 0.4 rad. Nothing animates.
//
// assets/low_alpha_image/low_alpha_image.riv: artboard `Main` 256x256, background
// #406080, under a 256x256 PNG drawn 1:1 whose alpha is low (0..31) in the
// top half and 0..255 across the bottom half.
//
// assets/fidelity/fidelity.riv: artboard `Main` 800x800 (state machine `SM`),
// white, a 4x4 grid of 200x200 cells: blend modes (multiply, screen, overlay,
// color dodge, difference, hue, color, luminosity) of a red circle over a
// gradient square; feathered fill, stroke, inner feather and a feather inside
// a clip; a circle clip, nested clips, a translucent radial gradient, and ten
// thin translucent strokes. Nothing animates.
//
// assets/gpu_target_features/gpu_target_features.riv: artboard `Main`
// 200x200, no background. A script reads context:features() in init and
// clears context:gpuTarget() to green (0, 204, 51) each frame.
// assets/cache_tint/cache_tint.riv: artboard `Main` 200x100, black. A script
// sets a green colour modulation and draws a 60x60 white square artboard
// twice: plain at (20, 20) and, at (120, 20), a copy cached as a bitmap.
import {
  test,
  expect,
  openHarness,
  allowErrors,
  canvasPixels,
  compareImages,
  expectMagenta,
  expectPixel,
  SHADED,
  decodeOutcomes,
  decodeReleased,
  loadBrowserImages,
  hearLostGPU,
} from "../fixtures.mjs";

const ORANGE = [230, 77, 26];
const YELLOW = [255, 255, 0];
const MAGENTA = [255, 0, 255];
const GREEN = [0, 255, 0];
const BACKGROUND = [32, 32, 32];

// Why this browser can't run the webgpu package, or null when it can.
const missingWebGPU = (page) =>
  page.evaluate(async () => {
    if (!navigator.gpu) return "navigator.gpu is missing";
    return (await navigator.gpu.requestAdapter()) ? null : "no WebGPU adapter";
  });

// Skips when this browser has no WebGPU adapter (headless Chromium needs
// flags, see playwright.config.mjs). RIVE_REQUIRE_WEBGPU=1, set in CI, fails
// instead, so a runner that lost WebGPU can't pass by skipping.
const requireWebGPU = async (page) => {
  const missing = await missingWebGPU(page);
  if (missing && !process.env.RIVE_REQUIRE_WEBGPU) {
    test.skip(true, `${missing} in this browser`);
  }
  expect(missing, "WebGPU adapter").toBeNull();
};

// Loads gpu_canvas_static.riv on a new canvas (200x200 by default, so at
// scale 0.5) and waits for a few frames. Resolves whether it replays on the
// worker.
const loadGPUCanvas = (page, params = {}, size = {}) =>
  page.evaluate(
    async ({ params, size }) => {
      const state = await window.createRive(
        {
          src: "assets/gpu_canvas_static/gpu_canvas_static.riv",
          autoplay: true,
          enableGPUCanvas: true,
          ...params,
        },
        size,
      );
      (window.instances ??= []).push(state);
      while (state.advances < 5) await window.frames(1);
      return state.r.renderer?.replaysOnWorker?.() === true;
    },
    { params, size },
  );

const expectGPUCanvasDrawn = async (page, canvas) => {
  await expectPixel(page, canvas, 50, 50, ORANGE);
  await expectPixel(page, canvas, 50, 150, YELLOW);
  await expectPixel(page, canvas, 150, 150, MAGENTA);
  await expectPixel(page, canvas, 5, 5, BACKGROUND);
  // The mask cuts the square's corner.
  await expectPixel(page, canvas, 15, 115, BACKGROUND);
};

// Waits until two captures of a canvas match, i.e. it stopped changing (an
// image decodes, a worker catches up). Returns the last one.
const settledPixels = async (page, canvas) => {
  let last = await canvasPixels(page, canvas);
  await expect
    .poll(async () => {
      const next = await canvasPixels(page, canvas);
      const { max } = compareImages(last, next);
      last = next;
      return max;
    })
    .toBe(0);
  return last;
};

// The texture size limit of the page's WebGPU device, which the renderers
// drawing on the page use.
const pageDeviceLimit = (page) =>
  page.evaluate(async () => {
    const runtime = await rive.RuntimeLoader.awaitInstance();
    return (await runtime.initWebGPU()).limits.maxTextureDimension2D;
  });

// Loads gpu_canvas_static.riv on a canvas `width` pixels wide shown at
// 360x20 CSS pixels (a screenshot only covers the viewport), so about
// width/360 canvas pixels per CSS pixel. Centred, the artboard fills the
// height at CSS x 170..190.
const loadWide = (page, width) => {
  width = Math.ceil(width / 18) * 18;
  return loadGPUCanvas(
    page,
    {},
    {
      width,
      height: width / 18,
      cssWidth: 360,
      cssHeight: 20,
    },
  );
};

// The CSS x of the orange pixels in row 5 of the last canvas.
const orangeColumns = async (page) => {
  const { width, data } = await canvasPixels(
    page,
    page.locator("canvas").last(),
  );
  const columns = [];
  for (let x = 0; x < width; x++) {
    const i = (5 * width + x) * 4;
    if (ORANGE.every((v, c) => Math.abs(data[i + c] - v) <= 16))
      columns.push(x);
  }
  return columns;
};

// gpu_canvas_static.riv laid out by Fit.Layout at layout scale 0.05 on a
// 360x20 CSS canvas: the artboard is 7200x400 and its orange quarter spans CSS
// x 1..9. Zoomed in, the orange leaves the left edge; drawn too small, it ends
// left of x 7.
const expectLayoutOrange = (page) =>
  expect
    .poll(async () => {
      const columns = await orangeColumns(page);
      const right = Math.max(...columns);
      return columns.length > 0 && right >= 7 && right <= 10;
    })
    .toBe(true);

// Loads gpu_canvas_static.riv laid out by Fit.Layout at layout scale 0.05 on
// a 360x20 CSS canvas, or on the last instance's canvas when `reuse`.
const loadLayout = (page, reuse = false) =>
  page.evaluate(async (reuse) => {
    const state = await window.createRive(
      {
        src: "assets/gpu_canvas_static/gpu_canvas_static.riv",
        artboard: "Main",
        stateMachines: [],
        autoplay: true,
        enableGPUCanvas: true,
        layout: new rive.Layout({
          fit: rive.Fit.Layout,
          layoutScaleFactor: 0.05,
        }),
      },
      reuse
        ? { canvas: window.instances.at(-1).canvas }
        : { width: 360, height: 20, cssWidth: 360, cssHeight: 20 },
    );
    (window.instances ??= []).push(state);
  }, reuse);

// Sizes the last instance's canvas for `dpr` and resolves its width once the
// renderer has drawn, and so shrunk it.
const resizeSurface = (page, dpr) =>
  page.evaluate(async (dpr) => {
    const { r, canvas } = window.instances.at(-1);
    r.resizeDrawingSurfaceToCanvas(dpr);
    await window.frames(3);
    return canvas.width;
  }, dpr);

// Decodes bytes no browser can into an image shared with the replay worker,
// releases it, and expects it freed without telling instances to redraw. The
// page keeps a live shared image's encoded bytes in runtime.imageBlobs.
const expectUndecodableImageFreed = (page, errors, inSession) =>
  allowErrors(page, errors, async () => {
    const atDecode = await page.evaluate(async (inSession) => {
      const runtime = await rive.RuntimeLoader.awaitInstance();
      window.assetChanges = 0;
      runtime.onAssetChange = () => window.assetChanges++;
      const session = inSession ? runtime.makeDeferredSession() : null;
      // rive.decodeImage()'s wrapper would hold it until collected.
      runtime.decodeImage(
        new Uint8Array([1, 2, 3, 4]),
        (image) => image.unref(),
        session,
      );
      session?.delete();
      return runtime.imageBlobs.size;
    }, inSession);
    expect(atDecode).toBe(1);
    await expect
      .poll(() =>
        page.evaluate(
          async () => (await rive.RuntimeLoader.awaitInstance()).imageBlobs.size,
        ),
      )
      .toBe(0);
    expect(await page.evaluate(() => window.assetChanges)).toBe(0);
    // The worker tried, so the image was one it shared.
    await expect
      .poll(() => errors.join())
      .toContain("could not decode an image");
  });

// isolated: the threaded build; with the worker turned on, GPU Canvas files
// replay on it. plain: the unthreaded build; everything draws on the page.
for (const [mode, onWorker] of [
  ["isolated", true],
  ["plain", false],
]) {
  test.describe(`${mode} page`, () => {
    test.beforeEach(async ({ page, origin }) => {
      await openHarness(page, origin, mode, "webgpu");
      await requireWebGPU(page);
      await page.evaluate(() => rive.RuntimeLoader.setReplayWorker(true));
    });

    test(`loads ${onWorker ? "threaded and draws on the replay worker" : "unthreaded and draws on the page"}`, async ({
      page,
    }) => {
      expect(await loadGPUCanvas(page)).toBe(onWorker);
      const state = await page.evaluate(() => ({
        isolated: crossOriginIsolated,
        refusal: rive.RuntimeLoader.threadsRefusal(),
      }));
      expect(state).toEqual(
        onWorker
          ? { isolated: true, refusal: null }
          : { isolated: false, refusal: "notIsolated" },
      );
      await expectGPUCanvasDrawn(page, page.locator("canvas").last());
    });

    test("5 instances created and cleaned up 5 times", async ({ page }) => {
      test.setTimeout(120_000);
      const cycle = () =>
        page.evaluate(async () => {
          const buffer = await (
            await fetch("assets/gpu_canvas_static/gpu_canvas_static.riv")
          ).arrayBuffer();
          const states = [];
          for (let i = 0; i < 5; i++) {
            states.push(
              await window.createRive({
                buffer: buffer.slice(0),
                autoplay: true,
                enableGPUCanvas: true,
              }),
            );
          }
          while (states.some((s) => s.advances < 3)) await window.frames(1);
          for (const state of states) {
            state.r.cleanup();
            state.canvas.remove();
          }
          await window.frames(5);
        });
      await cycle();
      const workers = page.workers().length;
      for (let i = 1; i < 5; i++) await cycle();
      expect(page.workers().length).toBe(workers);

      // Still draws afterwards.
      expect(await loadGPUCanvas(page)).toBe(onWorker);
      await expectGPUCanvasDrawn(page, page.locator("canvas").last());
    });

    test("a canvas wider than the device's texture limit draws", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      expect(await loadWide(page, limit + 1000)).toBe(onWorker);
      // Drawn somewhere, with no WebGPU errors (the fixture checks those).
      await expect
        .poll(async () => (await orangeColumns(page)).length)
        .toBeGreaterThan(0);
      // Drawn smaller, scaled evenly so the 18:1 canvas isn't distorted.
      const [width, height] = await page.evaluate(() => [
        window.instances[0].canvas.width,
        window.instances[0].canvas.height,
      ]);
      expect(width).toBeLessThanOrEqual(limit);
      expect(Math.abs(width / height - 18)).toBeLessThan(0.1);
    });

    test("a canvas wider than the device's texture limit keeps the artboard centred", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      expect(await loadWide(page, limit * 2)).toBe(onWorker);
      // The orange quarter spans CSS x 171..179 when centred.
      await expect
        .poll(async () => {
          const columns = await orangeColumns(page);
          return (
            columns.length > 0 && columns.every((x) => x >= 168 && x <= 182)
          );
        })
        .toBe(true);
    });

    // On a 360x20 CSS canvas at layout scale 0.05, Fit.Layout makes the
    // artboard 7200x400 and draws its 400x400 content at CSS x 0..20, so the
    // orange quarter spans CSS x 1..9. Scaled by the device pixel ratio alone,
    // the shrunk canvas would zoom in around the middle (x 180) and push the
    // orange off the left edge; a shrink kept too long draws it smaller.
    test("Fit.Layout fits a canvas the renderer shrank to the device's texture limit", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      await loadLayout(page);
      const resize = (dpr) => resizeSurface(page, dpr);
      const oversized = Math.ceil((limit * 1.5) / 360);
      expect(await resize(oversized)).toBeLessThanOrEqual(limit);
      await expectLayoutOrange(page);

      // The same size again leaves the canvas as it was shrunk.
      await resize(oversized);
      await expectLayoutOrange(page);

      // A larger size shrinks to the same canvas, by more.
      await resize(oversized + 10);
      await expectLayoutOrange(page);

      // As wide as the shrunk canvas but taller, which fits, draws unshrunk.
      await page.evaluate((cssWidth) => {
        const { style } = window.instances[0].canvas;
        style.width = cssWidth + "px";
        style.height = "40px";
      }, limit / 32);
      expect(await resize(32)).toBe(limit);
      await expectLayoutOrange(page);

      // Back under the limit, the shrink no longer applies.
      expect(await resize(2)).toBe(limit / 16);
      await expectLayoutOrange(page);
    });

    test("a second instance fits a canvas the first one's renderer shrank", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      const oversized = Math.ceil((limit * 1.5) / 360);
      await loadLayout(page);
      await resizeSurface(page, oversized);
      await expectLayoutOrange(page);
      await page.evaluate(() => window.instances[0].r.cleanup());
      await loadLayout(page, true);
      await resizeSurface(page, oversized);
      await expectLayoutOrange(page);
    });

    // The short side shrinks from 10 pixels to 6, so only the long side tells
    // how far the renderer shrank the canvas.
    test("a tall canvas the renderer shrank is scaled by its height", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      const height = limit * 1.5;
      const ratio = async (width) => {
        expect(
          await loadGPUCanvas(
            page,
            {},
            { width, height, cssWidth: 10, cssHeight: 360 },
          ),
        ).toBe(onWorker);
        return page.evaluate(() => window.instances.at(-1).r.canvasPixelRatio);
      };
      expect(await ratio(10)).toBeCloseTo(limit / height, 3);
      // No width to measure by. Unshared, that canvas never uses the scale.
      if (onWorker) expect(await ratio(0)).not.toBeNaN();
    });

    // A canvas with no size of its own is sized by Rive at load, from the
    // page's device pixel ratio. Contained in the 360x20 CSS canvas, the
    // artboard's orange quarter spans CSS x 171..179.
    test("a canvas with no size is sized at load, past the device's texture limit", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      const width = await page.evaluate(async (dpr) => {
        Object.defineProperty(window, "devicePixelRatio", { get: () => dpr });
        const state = await window.createRive(
          {
            src: "assets/gpu_canvas_static/gpu_canvas_static.riv",
            artboard: "Main",
            stateMachines: [],
            autoplay: true,
            enableGPUCanvas: true,
          },
          { width: 0, height: 0, cssWidth: 360, cssHeight: 20 },
        );
        (window.instances ??= []).push(state);
        await window.frames(3);
        return state.canvas.width;
      }, Math.ceil((limit * 1.5) / 360));
      expect(width).toBeGreaterThan(limit / 2);
      expect(width).toBeLessThanOrEqual(limit);
      await expect
        .poll(async () => {
          const columns = await orangeColumns(page);
          return (
            columns.length > 0 && columns.every((x) => x >= 168 && x <= 182)
          );
        })
        .toBe(true);
    });

    // pointer_buttons.riv's `Buttons` at layout scale 0.1 on a 360x20 CSS
    // canvas: "Pad" spans CSS x 0..20 and "Plain" x 20..30. Pointer input maps
    // from CSS pixels, so the shrink must not move it.
    test("pointer input hits Fit.Layout content on a canvas the renderer shrank", async ({
      page,
    }) => {
      const limit = await pageDeviceLimit(page);
      const width = await page.evaluate(async (dpr) => {
        const state = await window.createRive(
          {
            src: "assets/pointer_buttons/pointer_buttons.riv",
            artboard: "Buttons",
            stateMachines: ["Main"],
            autoplay: true,
            enableGPUCanvas: true,
            layout: new rive.Layout({
              fit: rive.Fit.Layout,
              layoutScaleFactor: 0.1,
            }),
          },
          { width: 360, height: 20, cssWidth: 360, cssHeight: 20 },
        );
        (window.instances ??= []).push(state);
        state.r.resizeDrawingSurfaceToCanvas(dpr);
        await window.frames(3);
        return state.canvas.width;
      }, Math.ceil((limit * 1.5) / 360));
      expect(width).toBeLessThanOrEqual(limit);

      const input = (name) =>
        page.evaluate(
          (name) =>
            window.instances[0].r
              .stateMachineInputs("Main")
              .find((i) => i.name === name).value,
          name,
        );
      const box = await page.locator("canvas").last().boundingBox();
      await page.mouse.click(box.x + 25, box.y + 10);
      await expect.poll(() => input("plainClick")).toBe(true);
      expect(await input("primaryClick")).toBe(false);
      await page.mouse.click(box.x + 10, box.y + 10);
      await expect.poll(() => input("primaryClick")).toBe(true);
    });

    // A script reads the features in init, then clears Rive's own target
    // green each frame; nothing shows if either failed.
    test("a GPU Canvas script reads its features in init and draws into Rive's target", async ({
      page,
    }) => {
      const replayed = await page.evaluate(async () => {
        const state = await window.createRive({
          src: "assets/gpu_target_features/gpu_target_features.riv",
          artboard: "Main",
          autoplay: true,
          enableGPUCanvas: true,
        });
        (window.instances ??= []).push(state);
        while (state.advances < 5) await window.frames(1);
        return state.r.renderer?.replaysOnWorker?.() === true;
      });
      expect(replayed).toBe(onWorker);
      await expectPixel(page, page.locator("canvas").last(), 100, 100, [0, 204, 51]);
    });

    test("asks for every feature the adapter offers, at default limits", async ({
      page,
    }) => {
      const device = await page.evaluate(async () => {
        const runtime = await rive.RuntimeLoader.awaitInstance();
        const device = await runtime.initWebGPU();
        const adapter = await navigator.gpu.requestAdapter();
        return {
          missing: [...adapter.features].filter((f) => !device.features.has(f)),
          maxTextureDimension2D: device.limits.maxTextureDimension2D,
          maxStorageBuffersPerShaderStage:
            device.limits.maxStorageBuffersPerShaderStage,
          maxBufferSize: device.limits.maxBufferSize,
        };
      });
      // clip-distances is left out where the browser can't compile it.
      expect(device.missing.filter((f) => f !== "clip-distances")).toEqual([]);
      expect(device).toMatchObject({
        maxTextureDimension2D: 8192,
        maxStorageBuffersPerShaderStage: 8,
        maxBufferSize: 268435456,
      });
    });

    for (const lowLevel of [false, true]) {
      test(`${lowLevel ? "the runtime's decodeImage() onDecoded" : "image.decoded"} reports the decode, and bytes that are not an image`, async ({
        page,
        errors,
      }) => {
        const outcome = await allowErrors(page, errors, () =>
          decodeOutcomes(page, lowLevel),
        );
        expect(outcome).toMatchObject({ decodedWhenDone: true, gaveImage: true });
        expect(outcome.error).toMatch(
          lowLevel ? /^onDecoded false$/ : /could not decode/,
        );
      });
    }

    // With the worker off, an image decodes on the page alone and holds no
    // reference of its own until the decode does.
    for (const releaseIn of ["onComplete", "onDecoded"]) {
      test(`with the worker off, onDecoded reports the decode of an image released in ${releaseIn}`, async ({
        page,
        errors,
      }) => {
        await page.evaluate(() => rive.RuntimeLoader.setReplayWorker(false));
        const outcomes = await allowErrors(page, errors, () =>
          decodeReleased(page, releaseIn),
        );
        expect(outcomes).toEqual([true, false]);
      });
    }

    for (const enableGPUCanvas of [false, true]) {
      test(`an image from rive.decodeImage() draws in a file loaded ${enableGPUCanvas ? "deferred" : "immediate"}`, async ({
        page,
      }) => {
        expect(await loadBrowserImages(page, { enableGPUCanvas })).toBe(
          enableGPUCanvas,
        );
        const canvas = page.locator("canvas").last();
        await expectPixel(page, canvas, 50, 100, GREEN);
        await expectPixel(page, canvas, 150, 100, [0, 0, 255]);
      });
    }

    test("image.decoded settles with a file already drawing on the page", async ({
      page,
    }) => {
      // The page's renderer uploads and lets go of its bitmap at once, which
      // must not stop the decode from finishing whichever thread is last.
      await loadBrowserImages(page);
      const outcomes = await page.evaluate(async () => {
        const canvas = new OffscreenCanvas(64, 64);
        canvas.getContext("2d").fillRect(0, 0, 64, 64);
        const png = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
        return Promise.all(
          Array.from({ length: 8 }, async () => {
            const image = await rive.decodeImage(png);
            const outcome = await Promise.race([
              image.decoded.then(() => "decoded"),
              new Promise((resolve) => setTimeout(() => resolve("never"), 3000)),
            ]);
            image.unref();
            return outcome;
          }),
        );
      });
      expect(outcomes).toEqual(Array(8).fill("decoded"));
    });

    test("a file whose embedded image is not one still loads and draws the rest", async ({
      page,
      errors,
    }) => {
      await allowErrors(page, errors, () =>
        loadBrowserImages(page, { corruptEmbedded: true }),
      );
      const canvas = page.locator("canvas").last();
      await expectPixel(page, canvas, 150, 100, [0, 0, 255]);
      await expectPixel(page, canvas, 50, 100, [0, 0, 0]);
    });

    if (onWorker) {
      test("RuntimeLoader.setReplayWorker(false) keeps GPU Canvas on the page", async ({
        page,
      }) => {
        await page.evaluate(() => rive.RuntimeLoader.setReplayWorker(false));
        expect(await loadGPUCanvas(page)).toBe(false);
        await expectGPUCanvasDrawn(page, page.locator("canvas").last());
      });

      // With no session both threads decode the image.
      test("an image neither thread can decode is freed once released", async ({
        page,
        errors,
      }) => {
        await expectUndecodableImageFreed(page, errors, false);
      });
    }

    test(`a script hears of the ${onWorker ? "worker" : "page"}'s lost device`, async ({
      page,
      errors,
    }) => {
      // The worker asks for a new device, and the page then loads the file
      // again.
      expect(await hearLostGPU(page, errors, { reloads: onWorker })).toBe(
        "gpu lost: destroyed",
      );
    });

    test("an instance made right after the device is lost waits for the new one", async ({
      page,
      errors,
    }) => {
      expect(await loadGPUCanvas(page, { useReplayWorker: false })).toBe(false);
      await allowErrors(page, errors, () =>
        page.evaluate(async () => {
          const runtime = await rive.RuntimeLoader.awaitInstance();
          const lost = await runtime.initWebGPU();
          lost.destroy();
          await lost.lost;
        }),
      );
      // No initWebGPU() first: the instance waits for the replacement.
      expect(await loadGPUCanvas(page, { useReplayWorker: false })).toBe(false);
      await expectGPUCanvasDrawn(page, page.locator("canvas").last());
    });

    test("after the page's device is lost, a new instance draws", async ({
      page,
      errors,
    }) => {
      // Drawn on the page, which is where the page's device is used.
      expect(await loadGPUCanvas(page, { useReplayWorker: false })).toBe(false);
      const replaced = await allowErrors(page, errors, () =>
        page.evaluate(async () => {
          const runtime = await rive.RuntimeLoader.awaitInstance();
          const lost = await runtime.initWebGPU();
          lost.destroy();
          await lost.lost;
          return (await runtime.initWebGPU()) !== lost;
        }),
      );
      expect(replaced).toBe(true);
      expect(await loadGPUCanvas(page, { useReplayWorker: false })).toBe(false);
      await expectGPUCanvasDrawn(page, page.locator("canvas").last());
    });

    test("matches @rive-app/webgl2 for a low-alpha image", async ({
      page,
      openPage,
    }) => {
      const size = { width: 256, height: 256, cssWidth: 256, cssHeight: 256 };
      // Draws on the page (plain) or, as a GPU Canvas file, on the worker.
      const load = (target) =>
        target.evaluate(
          ({ size, enableGPUCanvas }) =>
            window
              .createRive(
                {
                  src: "assets/low_alpha_image/low_alpha_image.riv",
                  autoplay: true,
                  enableGPUCanvas,
                },
                size,
              )
              .then((s) => s.r.renderer?.replaysOnWorker?.() === true),
          { size, enableGPUCanvas: onWorker },
        );
      expect(await load(page)).toBe(onWorker);
      const webgl2 = await openPage("webgl2", "plain");
      await load(webgl2);
      // Wait for the image: the bottom right is nearly opaque yellow.
      for (const target of [page, webgl2]) {
        await expectPixel(
          target,
          target.locator("canvas").last(),
          250,
          250,
          [246, 247, 7],
        );
      }
      const diff = compareImages(
        await settledPixels(page, page.locator("canvas").last()),
        await settledPixels(webgl2, webgl2.locator("canvas").last()),
      );
      expect(diff.max, JSON.stringify(diff)).toBeLessThanOrEqual(1);
    });
  });
}

test("@rive-app/webgpu draws GPU Canvas on the page unless the page turns the worker on", async ({
  page,
  origin,
}) => {
  await openHarness(page, origin, "isolated", "webgpu");
  await requireWebGPU(page);
  expect(await page.evaluate(() => rive.RuntimeLoader.getReplayWorker())).toBe(
    false,
  );
  expect(await loadGPUCanvas(page)).toBe(false);
  await expectGPUCanvasDrawn(page, page.locator("canvas").last());
});

const countTextures = () => {
  self.made = self.live = 0;
  const { createTexture } = GPUDevice.prototype;
  GPUDevice.prototype.createTexture = function (desc) {
    const texture = createTexture.call(this, desc);
    if (texture.sampleCount === 4 && texture.width === 64) {
      self.made++;
      self.live++;
      const { destroy } = texture;
      texture.destroy = () => {
        self.live--;
        destroy.call(texture);
      };
    }
    return texture;
  };
};

// Destroying one before its frame is submitted logs an error, which fails the test.
for (const onWorker of [false, true]) {
  test(`textures a script releases are destroyed ${onWorker ? "on the replay worker" : "on the page"}`, async ({
    page,
    origin,
  }) => {
    await openHarness(page, origin, "isolated", "webgpu");
    await requireWebGPU(page);
    const play = (src) =>
      page.evaluate(async (src) => {
        const state = await window.createRive({
          src,
          autoplay: true,
          enableGPUCanvas: true,
        });
        while (state.advances < 5) await window.frames(1);
        window.state = state;
        return state.r.renderer?.replaysOnWorker?.() === true;
      }, src);
    await page.evaluate(
      (on) => rive.RuntimeLoader.setReplayWorker(on),
      onWorker,
    );
    // Starts the workers, for the count to go in.
    expect(await play("assets/gpu_canvas_static/gpu_canvas_static.riv")).toBe(
      onWorker,
    );
    const realms = onWorker ? page.workers() : [page];
    for (const realm of realms) await realm.evaluate(countTextures);
    const count = async () => {
      const each = await Promise.all(
        realms.map((realm) => realm.evaluate(() => [self.made, self.live])),
      );
      return each.reduce(([made, live], [m, l]) => [made + m, live + l]);
    };

    await play("scripting/gpu_textures.riv");
    await expect.poll(count).toEqual([20, 0]);
    await expectPixel(page, page.locator("canvas").last(), 4, 4, ORANGE);

    await play("scripting/gpu_textures.riv");
    await page.evaluate(() => window.state.r.cleanup());
    await expect.poll(async () => (await count())[1]).toBe(0);
    expect((await count())[0]).toBeGreaterThan(20);
  });
}

test.describe("isolated page, GPU Canvas", () => {
  test.beforeEach(async ({ page, origin }) => {
    await openHarness(page, origin, "isolated", "webgpu");
    await requireWebGPU(page);
    await page.evaluate(() => rive.RuntimeLoader.setReplayWorker(true));
  });

  test("draws the same on the replay worker as on the page", async ({
    page,
  }) => {
    expect(await loadGPUCanvas(page)).toBe(true);
    expect(await loadGPUCanvas(page, { useReplayWorker: false })).toBe(false);
    const [worker, main] = [
      page.locator("canvas").first(),
      page.locator("canvas").last(),
    ];
    await expectGPUCanvasDrawn(page, worker);
    await expectGPUCanvasDrawn(page, main);
    const diff = compareImages(
      await settledPixels(page, worker),
      await settledPixels(page, main),
    );
    expect(diff.max, JSON.stringify(diff)).toBeLessThanOrEqual(1);
  });

  // As in lane.spec.mjs. The page draws where it has no worker, and for an
  // instance that turns the worker down.
  for (const { src, says } of SHADED) {
    for (const draws of ["worker", "page", "instance"]) {
      test(`${src} reads no width until the ${draws} that draws it has the pixels`, async ({
        page,
      }) => {
        await page.evaluate(
          (on) => rive.RuntimeLoader.setReplayWorker(on),
          draws !== "page",
        );
        const params = { src, useReplayWorker: draws !== "instance" };
        expect(await expectMagenta(page, params, says)).toBe(
          draws === "worker",
        );
      });
    }
  }
});

test("without a WebGPU adapter, @rive-app/webgpu fails before loading its wasm", async ({
  page,
  origin,
  errors,
}) => {
  await page.addInitScript(() => {
    if (navigator.gpu) navigator.gpu.requestAdapter = async () => null;
  });
  const wasm = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".wasm")) wasm.push(request.url());
  });
  await openHarness(page, origin, "isolated", "webgpu");
  const error = await allowErrors(page, errors, () =>
    page.evaluate(() =>
      window.createRive({ src: "assets/gpu_canvas_static/gpu_canvas_static.riv" }).then(
        () => null,
        (e) => String(e && e.message),
      ),
    ),
  );
  expect(error).toContain("load failed");
  expect(wasm).toEqual([]);
  expect(page.workers()).toEqual([]);
});

// Both packages draw with 4x MSAA, so the same file should come out the same,
// up to where each API places its samples on thin edges.
test("@rive-app/webgpu draws blend modes, feathers and clips like @rive-app/webgl2", async ({
  page,
  origin,
  openPage,
}) => {
  await openHarness(page, origin, "plain", "webgpu");
  await requireWebGPU(page);
  const size = { width: 400, height: 400, cssWidth: 400, cssHeight: 400 };
  const draw = async (target) => {
    await target.evaluate(async (size) => {
      const state = await window.createRive(
        { src: "assets/fidelity/fidelity.riv", stateMachine: "SM", autoplay: true },
        size,
      );
      while (state.advances < 5) await window.frames(1);
    }, size);
    return canvasPixels(target, target.locator("canvas").last());
  };
  const webgpu = await draw(page);
  const webgl2 = await draw(await openPage("webgl2", "plain"));
  const diff = compareImages(webgpu, webgl2);
  expect(diff.mean).toBeLessThan(1);
});

// A cached (bitmap) artboard composites through a fresh renderer, which must
// carry the colour modulation of the renderer it replaces, or the cached copy
// draws untinted (white). @rive-app/canvas can't be the reference here: its
// renderer has no colour modulation and draws both copies white.
test.describe("colour modulation over a cached artboard", () => {
  const expectTinted = async (target) => {
    await target.evaluate(() =>
      window.createRive({
        src: "assets/cache_tint/cache_tint.riv",
        autoplay: true,
      }),
    );
    const canvas = target.locator("canvas").last();
    // The 200x100 artboard sits at y 50..150 of the 200x200 canvas.
    await expectPixel(target, canvas, 50, 100, GREEN, { tolerance: 4 });
    await expectPixel(target, canvas, 150, 100, GREEN, { tolerance: 4 });
  };

  test("@rive-app/webgl2", async ({ page, origin }) => {
    await openHarness(page, origin, "plain", "webgl2");
    await expectTinted(page);
  });

  test("@rive-app/webgpu", async ({ page, origin }) => {
    await openHarness(page, origin, "plain", "webgpu");
    await requireWebGPU(page);
    await expectTinted(page);
  });
});

// In a session, so only the worker decodes it.
test("@rive-app/webgl2 frees an image its replay worker can't decode", async ({
  page,
  origin,
  errors,
}) => {
  await openHarness(page, origin, "isolated", "webgl2_threads");
  await page.evaluate(() => rive.RuntimeLoader.setReplayWorker(true));
  await expectUndecodableImageFreed(page, errors, true);
});

// The page decodes with an Image it keeps in runtime.images until the image
// is freed.
test("@rive-app/webgl2 frees an image its page can't decode", async ({
  page,
  origin,
}) => {
  await openHarness(page, origin, "plain", "webgl2");
  const atDecode = await page.evaluate(async () => {
    const runtime = await rive.RuntimeLoader.awaitInstance();
    runtime.decodeImage(
      new Uint8Array([1, 2, 3, 4]),
      (image) => image.unref(),
      null,
    );
    return runtime.images.size;
  });
  expect(atDecode).toBe(1);
  await expect
    .poll(() =>
      page.evaluate(
        async () => (await rive.RuntimeLoader.awaitInstance()).images.size,
      ),
    )
    .toBe(0);
});

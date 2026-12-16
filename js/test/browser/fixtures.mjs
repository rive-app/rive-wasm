// Serves harness.html, the staged npm packages and test/assets from a local
// server, so nothing comes from the network. /<mode>/<package>/ opens the
// harness on js/npm/<package>. Pages under /isolated/ get the COOP/COEP
// headers threads need; pages under /plain/ don't, which makes a threaded
// package load unthreaded. fixture/ is the runtime's web scripting fixtures,
// scripting/ is test/scripting/fixture.
import { test as base, expect } from "@playwright/test";
import { existsSync, readFileSync } from "fs";
import http from "http";
import { extname, join, resolve } from "path";
import { fileURLToPath } from "url";

const here = fileURLToPath(new URL(".", import.meta.url));
const packages = resolve(here, "../../npm");
const assets = resolve(here, "../assets");
// The runtime sits beside us in our monorepo and in a submodule in rive-wasm.
const scriptFixtures = [
  resolve(here, "../../../../runtime"),
  resolve(here, "../../../wasm/submodules/rive-runtime"),
]
  .map((runtime) => join(runtime, "tests/web_scripting/fixture"))
  .find((dir) => existsSync(dir));
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".wasm": "application/wasm",
  ".png": "image/png",
};
const isolation = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
};

const fileFor = (pkg, path) => {
  const name = path.replace(/\.\.+/g, "");
  if (name === "" || name === "index.html") return join(here, "harness.html");
  if (name.startsWith("assets/"))
    return join(assets, name.slice("assets/".length));
  if (name.startsWith("fixture/"))
    return join(scriptFixtures, name.slice("fixture/".length));
  if (name.startsWith("scripting/"))
    return join(here, "../scripting/fixture", name.slice("scripting/".length));
  return join(packages, pkg.replace(/[./]/g, ""), name);
};

// Fails on any page error or console error (a page's console includes its
// workers'), or if the runtime fell back to rive_fallback.wasm: Chromium can
// run the primary build, and the fallback only logs a warning.
const watch = (page, errors) => {
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on(
    "request",
    (r) =>
      r.url().endsWith("/rive_fallback.wasm") &&
      errors.push(`requested ${r.url()}`),
  );
};

export const test = base.extend({
  // One server per worker, on a free port.
  origin: [
    async ({}, use) => {
      const server = http.createServer((req, res) => {
        const [, mode, pkg = "", ...rest] = req.url.split("?")[0].split("/");
        const headers = mode === "isolated" ? isolation : {};
        try {
          const file = fileFor(pkg, rest.join("/"));
          const body = readFileSync(file);
          res.writeHead(200, {
            ...headers,
            "Content-Type": types[extname(file)] || "application/octet-stream",
          });
          res.end(body);
        } catch {
          res.writeHead(404, headers);
          res.end();
        }
      });
      await new Promise((f) => server.listen(0, "127.0.0.1", f));
      await use(`http://127.0.0.1:${server.address().port}`);
      server.close();
    },
    { scope: "worker" },
  ],

  // Errors from every page the test opened. A test that causes errors on
  // purpose takes them out with `allowErrors`.
  errors: async ({}, use) => {
    const errors = [];
    await use(errors);
    expect(errors).toEqual([]);
  },

  page: async ({ page, errors }, use) => {
    watch(page, errors);
    await use(page);
  },

  // Opens another harness page, watched like `page`, e.g. to compare two
  // packages, which can't share a page (each sets the global `rive`).
  openPage: async ({ context, origin, errors }, use) => {
    await use(async (pkg, mode = "isolated") => {
      const page = await context.newPage();
      watch(page, errors);
      await openHarness(page, origin, mode, pkg);
      return page;
    });
  },
});

export { expect };

/**
 * Opens the harness on js/npm/<pkg> with ("isolated") or without ("plain")
 * COOP/COEP.
 */
export const openHarness = async (
  page,
  origin,
  mode = "isolated",
  pkg = "webgl2_threads",
) => {
  await page.goto(`${origin}/${mode}/${pkg}/`);
  await page.waitForFunction(() => typeof window.createRive === "function");
};

/**
 * Runs `during`, then drops the errors it logged: for a test that causes
 * errors on purpose. Waits briefly so console messages sent during it arrive.
 */
export const allowErrors = async (page, errors, during) => {
  const before = errors.length;
  const result = await during();
  await page.evaluate(() => window.frames(10));
  errors.splice(before);
  return result;
};

/**
 * Plays scripting/gpu_lost.riv as a GPU Canvas file, loses every GPU device
 * and WebGL2 context, and resolves with what its script heard of the loss.
 * Where the script can read a buffer, its read after the loss must reject
 * for the loss. With `reloads` the host then gets a device back and must
 * load the file again, so the script starts a second time.
 */
export const hearLostGPU = async (page, errors, { reloads = false } = {}) => {
  const said = [];
  page.on("console", (m) => m.text().startsWith("gpu ") && said.push(m.text()));
  await page.evaluate(() =>
    window.createRive({
      src: "scripting/gpu_lost.riv",
      autoplay: true,
      enableGPUCanvas: true,
    }),
  );
  await expect.poll(() => said[0]).toMatch(/^gpu listening, reads/);
  const heard = (start) => said.find((line) => line.startsWith(start));
  await allowErrors(page, errors, async () => {
    await page.evaluate(() => window.loseGPU());
    await expect.poll(() => heard("gpu lost")).toBeDefined();
    if (said[0].endsWith("true")) {
      await expect
        .poll(() => heard("gpu read"))
        .toBe("gpu read failed: GPUBuffer.read: the GPU device was lost");
    }
    if (reloads) {
      await expect
        .poll(() => said.filter((line) => line === said[0]).length)
        .toBe(2);
      // The script that lost its device heard, not the one loaded after.
      expect(said.indexOf(heard("gpu lost"))).toBeLessThan(
        said.lastIndexOf(said[0]),
      );
    }
  });
  return heard("gpu lost");
};

/**
 * A canvas's pixels from a screenshot, as { width, height, data } with RGBA
 * bytes. The canvas's own pixels aren't readable from the page once a frame
 * has been presented (and not at all from a worker's canvas).
 */
export const canvasPixels = async (page, canvas) => {
  const png = (await canvas.screenshot()).toString("base64");
  const { width, height, data } = await page.evaluate(async (png) => {
    const blob = await (await fetch(`data:image/png;base64,${png}`)).blob();
    const image = await createImageBitmap(blob);
    const context = new OffscreenCanvas(image.width, image.height).getContext(
      "2d",
    );
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, image.width, image.height).data;
    let binary = "";
    for (let i = 0; i < pixels.length; i += 0x8000)
      binary += String.fromCharCode(...pixels.subarray(i, i + 0x8000));
    return { width: image.width, height: image.height, data: btoa(binary) };
  }, png);
  return { width, height, data: Buffer.from(data, "base64") };
};

/** Reads one pixel's RGB from a screenshot of a canvas. */
export const pixelAt = async (page, canvas, x, y) => {
  const { width, data } = await canvasPixels(page, canvas);
  const i = (y * width + x) * 4;
  return [data[i], data[i + 1], data[i + 2]];
};

/** Per-channel RGB difference between two same-sized captures. */
export const compareImages = (a, b) => {
  expect([a.width, a.height]).toEqual([b.width, b.height]);
  let max = 0;
  let sum = 0;
  let over1 = 0;
  for (let i = 0; i < a.data.length; i++) {
    if ((i & 3) === 3) continue;
    const d = Math.abs(a.data[i] - b.data[i]);
    sum += d;
    max = Math.max(max, d);
    if (d > 1) over1++;
  }
  return { max, mean: sum / ((a.data.length / 4) * 3), over1 };
};

/**
 * Waits until a canvas pixel matches `expected` within a per-channel
 * tolerance, so antialiasing or colour management can't flake. Polls because
 * a frame can be advanced well before it is presented.
 */
export const expectPixel = async (
  page,
  canvas,
  x,
  y,
  expected,
  { tolerance = 16, timeout = 5_000 } = {},
) => {
  await expect
    .poll(
      async () => {
        const actual = await pixelAt(page, canvas, x, y);
        return actual.every(
          (value, i) => Math.abs(value - expected[i]) <= tolerance,
        )
          ? expected
          : actual;
      },
      { message: `pixel (${x}, ${y})`, timeout },
    )
    .toEqual(expected);
};

/**
 * Plays a fixture that fills its canvas magenta from a picture, until the
 * console has each of `wanted`. With `pageDecodes` the page decodes the
 * file's images itself. Resolves whether it replays on the worker.
 */
export const expectMagenta = async (page, params, wanted = []) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  const onWorker = await page.evaluate(async ({ pageDecodes, ...params }) => {
    if (pageDecodes) {
      params.assetLoader = (asset, bytes) => {
        if (!asset.isImage) return false;
        // Copied, as the bytes are the runtime's until this returns.
        rive.decodeImage(bytes.slice()).then((image) => {
          asset.setRenderImage(image);
          image.unref();
        });
        return true;
      };
    }
    const state = await window.createRive({
      autoplay: true,
      enableGPUCanvas: true,
      ...params,
    });
    return state.r.renderer?.replaysOnWorker?.() === true;
  }, params);
  await expect
    .poll(
      () => wanted.filter((want) => !said.some((line) => line.includes(want))),
      { timeout: 20_000 },
    )
    .toEqual([]);
  await expectPixel(page, page.locator("canvas").last(), 20, 20, [255, 0, 255]);
  return onWorker;
};

// fixture/lane_shaded.riv takes a view of its picture when a width first
// shows and fills a canvas from it once. lane_shader.riv decodes that file
// into a Worker, where the picture never has a width in init.
export const SHADED = [
  { src: "fixture/lane_shaded.riv", says: ["shaded lane baked at width 256"] },
  {
    src: "fixture/lane_shader.riv",
    says: [
      "lane isolation process",
      "shaded lane width in init 0",
      "shaded lane baked at width 256",
    ],
  },
];

/**
 * Decodes a 64x32 PNG and then bytes that are not an image, and reports what
 * the caller saw: whether the image had decoded (the runtime announced it)
 * once the decode was reported done, whether the bad bytes still gave an
 * image, and the error they gave. `lowLevel` goes through the runtime's
 * callback API and its onDecoded instead of rive.decodeImage() and
 * image.decoded.
 */
export const decodeOutcomes = (page, lowLevel = false) =>
  page.evaluate(async (lowLevel) => {
    const runtime = await rive.RuntimeLoader.awaitInstance();
    let announced = 0;
    runtime.onAssetChange = () => announced++;
    const canvas = new OffscreenCanvas(64, 32);
    const context = canvas.getContext("2d");
    context.fillStyle = "#f80";
    context.fillRect(0, 0, 64, 32);
    const png = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
    const notAnImage = new TextEncoder().encode("<html>404</html>");

    // Resolves to the image once its decode is reported done; rejects then
    // if the bytes were not an image, with the image on the error.
    const decode = lowLevel
      ? (bytes) =>
          new Promise((resolve, reject) => {
            let image = null;
            runtime.decodeImage(bytes, (i) => (image = i), null, (ok) =>
              ok === true
                ? resolve(image)
                : reject(Object.assign(new Error(`onDecoded ${ok}`), { image })),
            );
          })
      : async (bytes) => {
          const image = await rive.decodeImage(bytes);
          try {
            await image.decoded;
          } catch (e) {
            throw Object.assign(e, { image });
          }
          return image;
        };

    const image = await decode(png);
    const decodedWhenDone = announced > 0;
    image.unref();
    let error = null;
    let gaveImage = false;
    try {
      (await decode(notAnImage)).unref();
    } catch (e) {
      error = e.message;
      gaveImage = !!e.image;
      e.image?.unref();
    }
    return { decodedWhenDone, error, gaveImage };
  }, lowLevel);

// What the runtime's decodeImage() tells onDecoded for an image the caller
// releases in onComplete (before the decode) or in onDecoded, for a picture
// and then for bytes that are not an image; "never" if it heard nothing.
export const decodeReleased = (page, releaseIn) =>
  page.evaluate(async (releaseIn) => {
    const runtime = await rive.RuntimeLoader.awaitInstance();
    const canvas = new OffscreenCanvas(8, 8);
    canvas.getContext("2d").fillRect(0, 0, 8, 8);
    const png = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
    const notAnImage = new TextEncoder().encode("<html>404</html>");
    const decode = (bytes) =>
      Promise.race([
        new Promise((resolve) => {
          let image = null;
          runtime.decodeImage(
            bytes,
            (i) => {
              image = i;
              if (releaseIn === "onComplete") i.unref();
            },
            null,
            (ok) => {
              if (releaseIn === "onDecoded") image.unref();
              resolve(ok);
            },
          );
        }),
        new Promise((resolve) => setTimeout(() => resolve("never"), 3000)),
      ]);
    const outcomes = [await decode(png), await decode(notAnImage)];
    await window.frames(3);
    return outcomes;
  }, releaseIn);

/**
 * Loads browser_images.riv, playing its empty state machine: a 200x200
 * black artboard with an embedded green image centred at (50, 100) and a
 * referenced image centred at (150, 100), which the asset loader fills with
 * blue.png through rive.decodeImage().
 * `corruptEmbedded` breaks the embedded image's PNG signature, so the browser
 * can't decode it. Resolves once loaded, to whether the file imported
 * through a deferred session.
 */
export const loadBrowserImages = (
  page,
  { enableGPUCanvas = false, corruptEmbedded = false } = {},
) =>
  page.evaluate(
    async ({ enableGPUCanvas, corruptEmbedded }) => {
      const base = "assets/browser_images/";
      const buffer = new Uint8Array(
        await (await fetch(base + "browser_images.riv")).arrayBuffer(),
      );
      if (corruptEmbedded) {
        const at = buffer.findIndex(
          (b, i) => b === 0x89 && buffer[i + 1] === 0x50 && buffer[i + 2] === 0x4e,
        );
        buffer.fill(0, at, at + 8);
      }
      const blue = new Uint8Array(
        await (await fetch(base + "blue.png")).arrayBuffer(),
      );
      const state = await window.createRive({
        buffer: buffer.buffer,
        artboard: "Main",
        stateMachines: "State Machine 1",
        autoplay: true,
        enableGPUCanvas,
        assetLoader: (asset, bytes) => {
          if (!asset.isImage || bytes.length > 0) return false;
          rive.decodeImage(blue).then((image) => {
            asset.setRenderImage(image);
            image.unref();
          });
          return true;
        },
      });
      (window.instances ??= []).push(state);
      // Private, but the only way to tell the build honoured enableGPUCanvas.
      return !!state.r.riveFile?.deferredSession;
    },
    { enableGPUCanvas, corruptEmbedded },
  );

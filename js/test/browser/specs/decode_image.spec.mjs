// decodeImage() gives its image at once (the GPU builds before the browser
// has decoded it), and image.decoded says when it has, or that the bytes are
// not an image. Needs js/npm/webgl2, webgl2_threads and canvas
// staged. @rive-app/webgpu is covered in webgpu.spec.mjs.
import {
  test,
  expect,
  openHarness,
  allowErrors,
  decodeOutcomes,
  decodeReleased,
  expectPixel,
  loadBrowserImages,
} from "../fixtures.mjs";

const GREEN = [0, 255, 0];
const BLUE = [0, 0, 255];
const BLACK = [0, 0, 0];

const NOT_AN_IMAGE = [...new TextEncoder().encode("<html>404</html>")];

// [label, harness mode, package, replay worker on]
const builds = [
  ["webgl2", "plain", "webgl2", false],
  ["webgl2_threads", "isolated", "webgl2_threads", false],
  ["webgl2_threads on a page without isolation", "plain", "webgl2_threads", false],
  ["webgl2_threads on the replay worker", "isolated", "webgl2_threads", true],
  ["canvas", "plain", "canvas", false],
];

for (const [label, mode, pkg, onWorker] of builds) {
  test.describe(label, () => {
    test.beforeEach(async ({ page, origin }) => {
      await openHarness(page, origin, mode, pkg);
      // webgl2 replays on the worker by default, so set it either way.
      await page.evaluate(
        (on) => rive.RuntimeLoader.setReplayWorker(on),
        onWorker,
      );
    });

    test("image.decoded resolves once decoded and rejects bytes that are not an image", async ({
      page,
      errors,
    }) => {
      const outcome = await allowErrors(page, errors, () => decodeOutcomes(page));
      expect(outcome).toMatchObject({ decodedWhenDone: true, gaveImage: true });
      expect(outcome.error).toMatch(/could not decode/);
    });

    if (pkg === "webgl2") {
      test("releases image URLs after successful and failed decodes", async ({
        page,
        errors,
      }) => {
        // Track just the decoder's PNG URLs on this test's page.
        const urls = await page.evaluateHandle(() => {
          const created = [];
          const revoked = new Set();
          const { createObjectURL, revokeObjectURL } = URL;
          URL.createObjectURL = (blob) => {
            const url = createObjectURL(blob);
            if (blob.type === "image/png") created.push(url);
            return url;
          };
          URL.revokeObjectURL = (url) => {
            revoked.add(url);
            revokeObjectURL(url);
          };
          return { created, revoked };
        });
        await allowErrors(page, errors, () => decodeOutcomes(page));
        expect(await urls.evaluate(({ created }) => created.length)).toBe(2);
        expect(
          await urls.evaluate(({ created, revoked }) =>
            created.filter((url) => !revoked.has(url)),
          ),
        ).toEqual([]);
      });
    }

    test("the runtime's decodeImage() reports the decode through onDecoded", async ({
      page,
      errors,
    }) => {
      const outcome = await allowErrors(page, errors, () =>
        decodeOutcomes(page, true),
      );
      expect(outcome).toEqual({
        decodedWhenDone: true,
        gaveImage: true,
        error: "onDecoded false",
      });
    });

    if (pkg !== "canvas") {
      // So an asset loader can hand the image to its asset before the file's
      // scripts first look for it.
      test("rive.decodeImage() resolves before the browser has decoded the image", async ({
        page,
      }) => {
        const announcedAtResolve = await page.evaluate(async () => {
          const runtime = await rive.RuntimeLoader.awaitInstance();
          let announced = 0;
          runtime.onAssetChange = () => announced++;
          const bytes = new Uint8Array(
            await (await fetch("assets/browser_images/blue.png")).arrayBuffer(),
          );
          const image = await rive.decodeImage(bytes);
          const atResolve = announced;
          await image.decoded;
          image.unref();
          return atResolve;
        });
        expect(announcedAtResolve).toBe(0);
      });
    }

    for (const releaseIn of ["onComplete", "onDecoded"]) {
      test(`onDecoded reports the decode of an image released in ${releaseIn}`, async ({
        page,
        errors,
      }) => {
        const outcomes = await allowErrors(page, errors, () =>
          decodeReleased(page, releaseIn),
        );
        expect(outcomes).toEqual([true, false]);
      });
    }

    test("a rejection of image.decoded nobody awaits logs nothing", async ({
      page,
      errors,
    }) => {
      const before = errors.length;
      await page.evaluate(async (bytes) => {
        (await rive.decodeImage(new Uint8Array(bytes))).unref();
        await window.frames(10);
      }, NOT_AN_IMAGE);
      const logged = errors.splice(before);
      expect(logged.filter((e) => /decodeImage|Uncaught/.test(e))).toEqual([]);
    });

    test("without onDecoded, the runtime's decodeImage() completes for bytes that are not an image", async ({
      page,
      errors,
    }) => {
      const completed = await allowErrors(page, errors, () =>
        page.evaluate(
          async (bytes) => {
            const runtime = await rive.RuntimeLoader.awaitInstance();
            return Promise.race([
              new Promise((resolve) =>
                runtime.decodeImage(new Uint8Array(bytes), (image) => {
                  image.unref();
                  resolve(true);
                }),
              ),
              new Promise((resolve) => setTimeout(() => resolve(false), 5000)),
            ]);
          },
          NOT_AN_IMAGE,
        ),
      );
      expect(completed).toBe(true);
    });

    for (const enableGPUCanvas of [false, true]) {
      test(`an image from rive.decodeImage() draws in a file loaded ${enableGPUCanvas ? "deferred" : "immediate"}`, async ({
        page,
      }) => {
        const deferred = await loadBrowserImages(page, { enableGPUCanvas });
        expect(deferred).toBe(enableGPUCanvas);
        const canvas = page.locator("canvas").last();
        await expectPixel(page, canvas, 50, 100, GREEN);
        await expectPixel(page, canvas, 150, 100, BLUE);
      });
    }

    test("a file whose embedded image is not one still loads and draws the rest", async ({
      page,
      errors,
    }) => {
      await allowErrors(page, errors, () =>
        loadBrowserImages(page, { corruptEmbedded: true }),
      );
      const canvas = page.locator("canvas").last();
      await expectPixel(page, canvas, 150, 100, BLUE);
      await expectPixel(page, canvas, 50, 100, BLACK);
    });
  });
}

test("webgl2 frees an image it could not decode", async ({ page, origin, errors }) => {
  await openHarness(page, origin, "plain", "webgl2");
  await allowErrors(page, errors, async () => {
    const atDecode = await page.evaluate(async (bytes) => {
      const runtime = await rive.RuntimeLoader.awaitInstance();
      // rive.decodeImage()'s wrapper would hold it until collected.
      runtime.decodeImage(new Uint8Array(bytes), (image) => image.unref(), null);
      return runtime.images.size;
    }, NOT_AN_IMAGE);
    expect(atDecode).toBe(1);
    await expect
      .poll(() =>
        page.evaluate(async () => (await rive.RuntimeLoader.awaitInstance()).images.size),
      )
      .toBe(0);
  });
});

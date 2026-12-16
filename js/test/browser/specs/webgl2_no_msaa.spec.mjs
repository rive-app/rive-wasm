// @rive-app/webgl2 on a GPU that can't make a WebGL2 context with
// "antialias:true" (rive-wasm#456). The project launches Chromium with an
// MSAA sample count no GPU supports, so only contexts without it can be made.
// Needs js/npm/webgl2 staged.
//
// assets/browser_smoke/browser_smoke.riv: artboard `Main` 200x200, black; a
// red 100x100 rect at (50..150, 50..150).
import { test, expect, openHarness, expectPixel } from "../fixtures.mjs";

const RED = [255, 0, 0];
const BLACK = [0, 0, 0];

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

test.beforeEach(async ({ page, origin }) => {
  await openHarness(page, origin, "plain", "webgl2");
});

test("the browser refuses contexts with antialias:true", async ({ page }) => {
  const made = await page.evaluate(() => ({
    antialiased: !!document
      .createElement("canvas")
      .getContext("webgl2", { antialias: true }),
    plain: !!document
      .createElement("canvas")
      .getContext("webgl2", { antialias: false }),
  }));
  expect(made).toEqual({ antialiased: false, plain: true });
});

test("renders without antialias:true", async ({ page }) => {
  const canvas = await loadSmoke(page);
  await expectPixel(page, canvas, 100, 100, RED);
  await expectPixel(page, canvas, 20, 20, BLACK);
});

test("renders with enableInkbleed", async ({ page }) => {
  const canvas = await loadSmoke(page, { enableInkbleed: true });
  await expectPixel(page, canvas, 100, 100, RED);
  await expectPixel(page, canvas, 20, 20, BLACK);
});

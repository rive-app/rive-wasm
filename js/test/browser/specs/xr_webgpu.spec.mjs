// @rive-app/webgpu in the mock WebXR session of xr.spec.mjs, where each view is a layer of one
// texture. Needs js/npm/webgpu staged.
import { test, expect, openHarness } from "../fixtures.mjs";
import { mockWebXR } from "../xr_mock.mjs";

const VIEW = 200;

// The color at a point of one view, counted from its top left.
const pixelAt = (page, eye, x, y) =>
  page.evaluate(
    async ([eye, x, y]) => {
      const { device, texture } = window.mockXR.gpu;
      const buffer = device.createBuffer({
        size: 256,
        usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
      });
      const encoder = device.createCommandEncoder();
      encoder.copyTextureToBuffer(
        { texture, origin: [x, y, eye] },
        { buffer, bytesPerRow: 256 },
        [1, 1, 1],
      );
      device.queue.submit([encoder.finish()]);
      await buffer.mapAsync(GPUMapMode.READ);
      const [b, g, r, a] = new Uint8Array(buffer.getMappedRange(0, 4));
      buffer.destroy();
      return [r, g, b, a];
    },
    [eye, x, y],
  );

test("a file shows its panel in each eye of a WebXR session on WebGPU", async ({
  page,
  origin,
}) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await page.addInitScript(mockWebXR, { size: VIEW });
  await openHarness(page, origin, "plain", "webgpu");
  const missing = await page.evaluate(async () =>
    navigator.gpu && (await navigator.gpu.requestAdapter()) ? null : "no WebGPU adapter",
  );
  if (missing && !process.env.RIVE_REQUIRE_WEBGPU) {
    test.skip(true, `${missing} in this browser`);
  }
  expect(missing, "WebGPU adapter").toBeNull();
  await page.evaluate(async () => {
    window.xr = await window.createRive({
      src: "fixture/xr_panel.riv",
      autoplay: true,
      xr: true,
    });
  });
  await expect.poll(() => said.some((line) => line.includes("xr ready 0"))).toBe(true);

  await page.evaluate(() => window.xr.r.enterXR());
  await expect
    .poll(() => said.filter((line) => line.startsWith("xr ")), { timeout: 10_000 })
    .toEqual(
      expect.arrayContaining([
        "xr session 2 blend 0 space 0",
        `xr draw 2 ${VIEW}x${VIEW} inputs 2`,
      ]),
    );
  expect(await page.evaluate(() => window.mockXR.modes)).toEqual(["immersive-vr"]);
  expect(await page.evaluate(() => window.mockXR.features)).toEqual(["webgpu"]);
  // The device was asked for as one the session can show, since the first
  // instance on the page wanted XR.
  expect(await page.evaluate(() => window.mockXR.adapters.at(-1))).toBe(true);

  // The second controller's trigger presses the card where it aims, and the
  // script then asks for no cursor.
  await page.evaluate(() => (window.mockXR.pressed = 1));
  await expect.poll(() => said.includes("xr pointer down 7 5")).toBe(true);
  await page.evaluate(() => (window.mockXR.pressed = -1));
  await expect.poll(() => said.includes("xr pointer up 7 5")).toBe(true);
  await expect.poll(() => pixelAt(page, 0, 102, 100)).toEqual([0, 0, 255, 255]);

  // The panel fills the middle half of each view: red at its top left, blue
  // elsewhere, nothing around it.
  await page.evaluate(() => window.xr.r.exitXR());
  await expect.poll(() => page.evaluate(() => window.xr.r.inXR)).toBe(false);
  for (const eye of [0, 1]) {
    expect(await pixelAt(page, eye, 75, 75)).toEqual([255, 0, 0, 255]);
    expect(await pixelAt(page, eye, 125, 75)).toEqual([0, 0, 255, 255]);
    expect(await pixelAt(page, eye, 75, 125)).toEqual([0, 0, 255, 255]);
    expect(await pixelAt(page, eye, 20, 100)).toEqual([0, 0, 0, 0]);
  }
  // The eyes are apart, so the panel's edge sits further right for the left.
  expect((await pixelAt(page, 0, 148, 100))[3]).toBe(255);
  expect((await pixelAt(page, 1, 148, 100))[3]).toBe(0);

  await expect
    .poll(() => said.some((line) => line === "xr session 0 blend 0 space 0"))
    .toBe(true);
});

// @rive-app/webgl2 in a mock WebXR session. Needs js/npm/webgl2 staged.
// fixture/xr_panel.riv shows a blue card with a red top left quarter and logs its XR calls.
import { test, expect, openHarness } from "../fixtures.mjs";
import { mockWebXR } from "../xr_mock.mjs";

const VIEW = 200;

// The color at a point of one view, counted from its top left.
const pixelAt = (page, eye, x, y) =>
  page.evaluate(
    ([eye, x, y, size]) => {
      const layer = window.mockXR.layers[0];
      const gl = layer.gl;
      const out = new Uint8Array(4);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, layer.framebuffer);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, layer.resolved);
      gl.blitFramebuffer(
        0, 0, size * 2, size, 0, 0, size * 2, size, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, layer.resolved);
      gl.readPixels(eye * size + x, size - 1 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, out);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
      return [...out];
    },
    [eye, x, y, VIEW],
  );

test("a file shows its panel in each eye of a WebXR session", async ({
  page,
  origin,
}) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await page.addInitScript(mockWebXR, { size: VIEW });
  await openHarness(page, origin, "plain", "webgl2");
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
        // The script asked for VR, a floor origin is the default.
        "xr session 2 blend 0 space 0",
        `xr draw 2 ${VIEW}x${VIEW} inputs 2`,
      ]),
    );
  // WebXR's ninth joint is the index tip. The palm, which it has not got,
  // is half way between its tenth and eleventh, 10.5 cm, which rounds to 11.
  await expect
    .poll(() => said.includes("xr hand 1 index tip 9 palm 11 radius 9"))
    .toBe(true);
  expect(await page.evaluate(() => window.mockXR.modes)).toEqual(["immersive-vr"]);
  expect(await page.evaluate(() => window.xr.r.inXR)).toBe(true);

  // The host marks where each controller aims. A mark is under a pixel across
  // at this size, so it only tints the card's blue.
  const BLUE = [0, 0, 255, 255];
  const marks = async () => [
    await pixelAt(page, 0, 102, 100),
    await pixelAt(page, 1, 98, 100),
    await pixelAt(page, 0, 122, 100),
    await pixelAt(page, 1, 118, 100),
  ];
  await expect
    .poll(async () => (await marks()).every((pixel) => pixel[0] > 0))
    .toBe(true);

  // Either can press. The second one's trigger presses the card where it
  // aims, and the script then asks for no cursor.
  await page.evaluate(() => (window.mockXR.pressed = 1));
  await expect.poll(() => said.includes("xr pointer down 7 5")).toBe(true);
  await page.evaluate(() => (window.mockXR.pressed = -1));
  await expect.poll(() => said.includes("xr pointer up 7 5")).toBe(true);
  await expect.poll(marks).toEqual([BLUE, BLUE, BLUE, BLUE]);

  // Exit so each eye stops drawing before it is read. The panel fills the middle half of each
  // view, red at its top left and blue elsewhere.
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

test("the page's mode comes before the file's, and a refused room gets VR", async ({
  page,
  origin,
}) => {
  await page.addInitScript(mockWebXR, { size: VIEW, refuseRoom: true });
  await openHarness(page, origin, "plain", "webgl2");
  const modes = await page.evaluate(async () => {
    window.xr = await window.createRive({
      src: "fixture/xr_panel.riv",
      autoplay: true,
      xr: true,
    });
    // The file's script asked for VR.
    const would = [await window.xr.r.xrMode(), await window.xr.r.xrMode("room")];
    await window.xr.r.enterXR("room");
    return would;
  });
  expect(modes).toEqual(["vr", "room"]);
  expect(await page.evaluate(() => window.mockXR.modes)).toEqual([
    "immersive-ar",
    "immersive-vr",
  ]);
  expect(await page.evaluate(() => window.xr.r.inXR)).toBe(true);
});

test("an off center view and a cleanup in the middle of a session", async ({
  page,
  origin,
}) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  // Each view now reaches from half a unit left of straight ahead to one and
  // a half right, so straight ahead is a quarter of the way across.
  await page.addInitScript(mockWebXR, { size: VIEW, shift: 0.5 });
  await openHarness(page, origin, "plain", "webgl2");
  await page.evaluate(async () => {
    window.xr = await window.createRive({
      src: "fixture/xr_panel.riv",
      autoplay: true,
      xr: true,
    });
    await window.xr.r.enterXR();
  });
  await expect.poll(() => said.some((line) => line.startsWith("xr draw 2"))).toBe(true);
  // The panel, straight ahead, is in the left half of each view and the
  // right half is empty.
  await expect.poll(async () => (await pixelAt(page, 0, 50, 110))[3]).toBe(255);
  expect((await pixelAt(page, 1, 50, 110))[3]).toBe(255);
  expect((await pixelAt(page, 0, 150, 110))[3]).toBe(0);

  // Cleaning up ends the session at once, so no later frame is asked for.
  const frames = await page.evaluate(() => {
    window.xr.r.cleanup();
    return window.mockXR.frames;
  });
  await page.evaluate(() => window.frames(5));
  expect(await page.evaluate(() => window.mockXR.frames)).toBe(frames);
});

// fixture/xr_lane.riv: its script decodes xr_panel.riv onto a Worker and
// grants it the headset. Needs js/npm/webgl2_threads staged.
test("a file in a worker draws the session's views once granted", async ({
  page,
  origin,
}) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await page.addInitScript(mockWebXR, { size: VIEW });
  await openHarness(page, origin, "isolated", "webgl2_threads");
  await page.evaluate(async () => {
    window.xr = await window.createRive({
      src: "fixture/xr_lane.riv",
      autoplay: true,
      xr: true,
    });
  });
  await expect
    .poll(() => said.some((line) => line.includes("lane isolation process")))
    .toBe(true);
  await page.evaluate(() => window.xr.r.enterXR());
  // The worker's script is told of the session and of its views.
  await expect
    .poll(() => said.filter((line) => line.includes("xr ")), { timeout: 10_000 })
    .toEqual(
      expect.arrayContaining([
        expect.stringContaining(`xr draw 2 ${VIEW}x${VIEW} inputs 2`),
      ]),
    );
  // Its card is on the panel where the host's file put it. Only that file may.
  await expect.poll(() => pixelAt(page, 0, 75, 75)).toEqual([255, 0, 0, 255]);
  for (const eye of [0, 1]) {
    expect(await pixelAt(page, eye, 75, 75)).toEqual([255, 0, 0, 255]);
    expect(await pixelAt(page, eye, 125, 125)).toEqual([0, 0, 255, 255]);
    expect(await pixelAt(page, eye, 20, 100)).toEqual([0, 0, 0, 0]);
  }
});

// Its shader reads the view index, which our signing service cannot bake
// yet, so it only runs on a build that takes unsigned shaders.
test("a script draws both eyes in one multiview pass", async ({ page, origin }) => {
  test.skip(
    !process.env.RIVE_UNSIGNED_SHADERS,
    "needs a runtime that runs unsigned shaders until the fixture can be signed",
  );
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await page.addInitScript(mockWebXR, { size: VIEW });
  await openHarness(page, origin, "plain", "webgl2");
  await page.evaluate(async () => {
    window.xr = await window.createRive({
      src: "fixture/xr_multiview.riv",
      autoplay: true,
      xr: true,
    });
  });
  await expect.poll(() => said.includes("xr ready multiview true")).toBe(true);
  await page.evaluate(() => window.xr.r.enterXR());
  await expect
    .poll(() => said.includes(`xr drew both ${VIEW}x${VIEW}`), { timeout: 10_000 })
    .toBe(true);
  await expect.poll(() => pixelAt(page, 0, 100, 150)).toEqual([255, 0, 0, 255]);
  expect(await pixelAt(page, 1, 100, 150)).toEqual([0, 255, 0, 255]);
  // A shader that knows nothing of views draws both, and one whose fragment
  // stage alone reads the view tells them apart.
  for (const eye of [0, 1]) {
    expect(await pixelAt(page, eye, 50, 50)).toEqual([0, 0, 255, 255]);
  }
  expect(await pixelAt(page, 0, 150, 50)).toEqual([255, 255, 0, 255]);
  expect(await pixelAt(page, 1, 150, 50)).toEqual([0, 255, 255, 255]);
});

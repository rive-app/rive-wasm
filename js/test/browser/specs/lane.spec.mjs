// @rive-app/webgl2-threads in Chromium: a file a script decodes runs in a
// Worker of its own. Needs js/npm/webgl2_threads staged.
//
// fixture/lane_host.riv: its script decodes a game with Isolation.process,
// presses it, logs the score that came back and stops it, which ends the
// Worker.
import { test, expect, expectPixel, openHarness } from "../fixtures.mjs";

test("a file a script decodes runs in a worker of its own", async ({
  page,
  origin,
}) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  // Threads stay in their pool, so a Worker that ends is the file's.
  let ended = 0;
  page.on("worker", (worker) => worker.on("close", () => ended++));
  await openHarness(page, origin, "isolated", "webgl2_threads");
  await page.evaluate(() =>
    window.createRive({
      src: "fixture/lane_host.riv",
      autoplay: true,
      enableGPUCanvas: true,
    }),
  );
  // "process" is the Worker: on the script's own thread it would say "none".
  const wanted = [
    "lane isolation process",
    "lane score 1",
    "lane stoppable yes",
    "lane stopped yes",
  ];
  await expect
    .poll(
      () => wanted.filter((want) => !said.some((line) => line.includes(want))),
      { timeout: 20_000 },
    )
    .toEqual([]);
  await expect.poll(() => ended).toBeGreaterThan(0);
});

// fixture/lane_image.riv: its script decodes a file that draws a magenta PNG.
// The host's replay makes that file's image, here on a worker with no Image.
test("a worker file's image is drawn", async ({ page, origin }) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  await openHarness(page, origin, "isolated", "webgl2_threads");
  const onWorker = await page.evaluate(async () => {
    const state = await window.createRive({
      src: "fixture/lane_image.riv",
      autoplay: true,
      enableGPUCanvas: true,
    });
    return state.r.renderer?.replaysOnWorker?.() === true;
  });
  expect(onWorker).toBe(true);
  await expect
    .poll(() => said.some((line) => line.includes("lane isolation process")), {
      timeout: 20_000,
    })
    .toBe(true);
  await expectPixel(page, page.locator("canvas").last(), 20, 20, [255, 0, 255]);
});

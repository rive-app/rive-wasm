// @rive-app/webgl2-threads in Chromium: a file a script decodes runs in a
// Worker of its own. Needs js/npm/webgl2_threads staged.
//
// fixture/lane_host.riv: its script decodes a game with Isolation.process,
// presses it, logs the score that came back and stops it, which ends the
// Worker.
import { test, expect, openHarness } from "../fixtures.mjs";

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

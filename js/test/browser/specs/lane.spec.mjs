// @rive-app/webgl2-threads in Chromium: a file a script decodes runs in a
// Worker of its own. Needs js/npm/webgl2_threads staged.
//
// fixture/lane_host.riv: its script decodes a game with Isolation.process,
// presses it, logs the score that came back, has it fetch, logs what that
// came to and stops it, which ends the Worker.
import {
  test,
  expect,
  expectMagenta,
  openHarness,
  SHADED,
} from "../fixtures.mjs";

// Plays the host with the page's script fetch on or off, until it has logged
// each of wanted and its Worker ended.
const playHost = async (page, origin, scriptFetch, wanted) => {
  const said = [];
  page.on("console", (m) => said.push(m.text()));
  // Threads stay in their pool, so a Worker that ends is the file's.
  let ended = 0;
  page.on("worker", (worker) => worker.on("close", () => ended++));
  await openHarness(page, origin, "isolated", "webgl2_threads");
  // Returns nothing: the Rive object would come back with its heap.
  await page.evaluate(async (scriptFetch) => {
    rive.RuntimeLoader.setScriptFetch(scriptFetch);
    await window.createRive({
      src: "fixture/lane_host.riv",
      autoplay: true,
      enableGPUCanvas: true,
    });
  }, scriptFetch);
  await expect
    .poll(
      () => wanted.filter((want) => !said.some((line) => line.includes(want))),
      { timeout: 20_000 },
    )
    .toEqual([]);
  await expect.poll(() => ended).toBeGreaterThan(0);
};

test("a file a script decodes runs in a worker of its own", async ({
  page,
  origin,
}) => {
  // "process" is the Worker: on the script's own thread it would say "none".
  await playHost(page, origin, false, [
    "lane isolation process",
    "lane score 1",
    "lane fetched -1 disabled",
    "lane stoppable yes",
    "lane stopped yes",
  ]);
});

const answer = (page, body) =>
  page.route("https://lane.example/echo", (route) =>
    route.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, body }),
  );

test("a worker file fetches through its page", async ({ page, origin }) => {
  await answer(page, "from the page");
  await playHost(page, origin, true, ["lane fetched 200 from the page"]);
});

test("a worker file takes a response larger than its ring", async ({
  page,
  origin,
}) => {
  // Three rings' worth, so it crosses in parts, each waking the Worker.
  const body = Buffer.alloc(12 << 20);
  // As the host's script hashes it, so parts out of order show.
  let hash = 0;
  for (let i = 0; i < body.length; i++) {
    body[i] = 32 + (i % 95);
    hash = (hash * 31 + body[i]) % 1000003;
  }
  await answer(page, body);
  await playHost(page, origin, true, [
    `lane fetched 200 ${body.length} chars hash ${hash}`,
  ]);
});

// fixture/lane_image.riv: its script decodes a file that draws a magenta PNG.
// The page decodes that image and the replay worker draws it.
test("a worker file's image is drawn", async ({ page, origin }) => {
  await openHarness(page, origin, "isolated", "webgl2_threads");
  expect(
    await expectMagenta(page, { src: "fixture/lane_image.riv" }, [
      "lane isolation process",
    ]),
  ).toBe(true);
});

// The worker has an image's pixels before a page that draws it does. An image
// the page decodes itself is for any canvas, and both threads decode it.
for (const { says, ...file } of [
  ...SHADED,
  { ...SHADED[0], pageDecodes: true },
]) {
  for (const useReplayWorker of [true, false]) {
    test(`${file.src}${file.pageDecodes ? ", decoded by the page," : ""} reads no width until the ${useReplayWorker ? "worker" : "page"} that draws it has the pixels`, async ({
      page,
      origin,
    }) => {
      await openHarness(page, origin, "isolated", "webgl2_threads");
      expect(
        await expectMagenta(page, { ...file, useReplayWorker }, says),
      ).toBe(useReplayWorker);
    });
  }
}

// fixture/lane_sound.riv: its script decodes a file whose audio engine plays
// sines at half of full scale. A Worker has no audio, so its page plays them.
test("a worker file's sound plays through the page", async ({
  page,
  origin,
}) => {
  await openHarness(page, origin, "isolated", "webgl2_threads");
  // The loudest sample any worklet node of the runtime's put out.
  await page.evaluate(() => {
    window.loudest = 0;
    const Node = AudioWorkletNode;
    window.AudioWorkletNode = class extends Node {
      constructor(context, ...rest) {
        super(context, ...rest);
        const analyser = context.createAnalyser();
        this.connect(analyser);
        const samples = new Float32Array(analyser.fftSize);
        const listen = () => {
          analyser.getFloatTimeDomainData(samples);
          for (const sample of samples) {
            window.loudest = Math.max(window.loudest, Math.abs(sample));
          }
          requestAnimationFrame(listen);
        };
        listen();
      }
    };
  });
  await page.evaluate(() =>
    window.createRive({
      src: "fixture/lane_sound.riv",
      autoplay: true,
      enableGPUCanvas: true,
    }),
  );
  // A page's audio starts on a gesture.
  await page.locator("canvas").last().click();
  await expect
    .poll(() => page.evaluate(() => window.loudest), { timeout: 20_000 })
    .toBeGreaterThan(0.2);
});

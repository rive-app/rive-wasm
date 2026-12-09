import fs from "fs";
import path from "path";
import * as rc from "../src/rive_advanced.mjs";
import { RuntimeLoader } from "../src/runtimeLoader";
import { FallbackFontFetch } from "../src/utils/fallbackFontFetch";
import { RiveFont } from "../src/utils/riveFont";

import { loadFile, loadRive, waitForPredicate } from "./helpers";
import { describeWith } from "./buildFeatures";

type Reply = unknown | ArrayBuffer;

// What noto-index is published with.
const indexFile = path.join(__dirname, "../fallback_fonts/index.json");
const indexUrl = "https://fonts.test/noto-index/index.json";

// Answers each URL from `replies`, by its end, and the index with ours; 404
// for the rest.
const mockFetch = (families: Record<string, Reply>) => {
  const replies: Record<string, Reply> = {
    [indexUrl]: JSON.parse(fs.readFileSync(indexFile, "utf8")),
    ...families,
  };
  const fetch = jest.fn().mockImplementation(async (url: string) => {
    const key = Object.keys(replies).find((end) => url.endsWith(end));
    return {
      ok: key !== undefined,
      status: key === undefined ? 404 : 200,
      json: async () => replies[key!],
      arrayBuffer: async () => replies[key!],
    };
  });
  global.fetch = fetch;
  return fetch;
};

const fetchedUrls = (fetch: jest.Mock): string[] =>
  fetch.mock.calls.map(([url]) => url);

const makeFetcher = () => {
  const font = { ptr: () => 7 } as unknown as rc.Font;
  const decoded: Uint8Array[] = [];
  const rive = {
    decodeFont: (bytes: Uint8Array, done: (font: rc.Font) => void) => {
      decoded.push(bytes);
      // Empty bytes stand for a file that is no font.
      done(bytes.length ? font : ({ ptr: () => 0 } as unknown as rc.Font));
    },
  } as unknown as rc.RiveCanvas;
  jest
    .spyOn(RuntimeLoader, "getInstance")
    .mockImplementation((callback) => callback(rive));
  const changed = jest.fn();
  const fetcher = new FallbackFontFetch(
    { url: "https://fonts.test/{family}" },
    changed,
  );
  // Asks until nothing is on its way, as text does when it reshapes.
  const settle = async (...request: Parameters<FallbackFontFetch["font"]>) => {
    let changes = -1;
    while (changes !== changed.mock.calls.length) {
      changes = changed.mock.calls.length;
      fetcher.font(...request);
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    return fetcher.font(...request);
  };
  return { fetcher, font, decoded, changed, settle };
};

beforeEach(() => {
  // The warning is once a page, and what was fetched is kept for it.
  (FallbackFontFetch as any).warned = false;
  (FallbackFontFetch as any).fetched.clear();
});

describe("FallbackFontFetch", () => {
  const nativeFetch = global.fetch;
  let warn: jest.SpyInstance;

  beforeEach(() => {
    warn = jest.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    global.fetch = nativeFetch;
    jest.restoreAllMocks();
  });

  test("fetches the slice holding the codepoint once, at the nearest weight", async () => {
    const bytes = new Uint8Array([1, 2, 3]).buffer;
    const fetch = mockFetch({
      "noto-sans-thai/fonts.json": {
        weights: [400, 700],
        subsets: { marks: "303,331", thai: "e01-e3a,e3f-e5b" },
      },
      "noto-sans-thai/thai-700.ttf": bytes,
    });
    const { fetcher, font, decoded, changed, settle } = makeFetcher();

    // Nothing to draw with until the font arrives.
    expect(fetcher.font(0x0e2a, 600, [], [0x0e2a])).toBeNull();
    expect(await settle(0x0e2a, 600, [], [0x0e2a])).toBe(font);
    expect(fetchedUrls(fetch)).toEqual([
      indexUrl,
      "https://fonts.test/noto-sans-thai/fonts.json",
      "https://fonts.test/noto-sans-thai/thai-700.ttf",
    ]);
    // Once each for the index, the family and the font.
    expect(changed).toHaveBeenCalledTimes(3);
    expect(decoded).toEqual([new Uint8Array(bytes)]);

    // Another codepoint of the slice needs no request, nor does turning the
    // fetch on again.
    expect(fetcher.font(0x0e3f, 600, [], [0x0e3f])).toBe(font);
    expect(makeFetcher().fetcher.font(0x0e2a, 600, [], [0x0e2a])).toBe(font);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(warn).not.toHaveBeenCalled();
  });

  test("fetches the slice with the whole of an emoji sequence", async () => {
    const fetch = mockFetch({
      "noto-color-emoji/fonts.json": {
        weights: [400],
        subsets: { 2: "1f9d1", 5: "1f680", 8: "200d,1f680,1f9d1" },
      },
      "noto-color-emoji/8-400.ttf": new ArrayBuffer(1),
    });
    const { font, settle } = makeFetcher();

    const astronaut = [0x1f9d1, 0x200d, 0x1f680];
    expect(await settle(astronaut[0], 400, [], astronaut)).toBe(font);
    expect(fetchedUrls(fetch)[2]).toBe(
      "https://fonts.test/noto-color-emoji/8-400.ttf",
    );
  });

  test.each([
    [["en-US", "ja-JP"], "noto-sans-jp"],
    [["ko"], "noto-sans-kr"],
    [["zh_tw"], "noto-sans-tc"],
    [["zh-Hant-HK"], "noto-sans-hk"],
    [["zh-CN"], "noto-sans-sc"],
    [["zh-Hans-HK"], "noto-sans-sc"],
    [["fr"], "noto-sans-sc"],
  ])("Han under %j asks %s first", async (languages, expected) => {
    const fetch = mockFetch({});
    await makeFetcher().settle(0x76f4, 400, languages, [0x76f4]);
    expect(fetchedUrls(fetch)[1]).toBe(
      `https://fonts.test/${expected}/fonts.json`,
    );
  });

  test.each([
    ["a bare heart", "noto-sans-symbols-2", [0x2764]],
    ["a heart with U+FE0F", "noto-color-emoji", [0x2764, 0xfe0f]],
    ["a heart with U+FE0E", "noto-sans-symbols-2", [0x2764, 0xfe0e]],
    ["a desktop with U+FE0E", "noto-sans-symbols-2", [0x1f5a5, 0xfe0e]],
    ["an emoji by default", "noto-color-emoji", [0x2705]],
    ["a keycap", "noto-color-emoji", [0x31, 0xfe0f, 0x20e3]],
    ["a skin tone", "noto-color-emoji", [0x261d, 0x1f3fd]],
  ])("%s asks %s first", async (_name, expected, cluster) => {
    const fetch = mockFetch({});
    await makeFetcher().settle(cluster[0], 400, [], cluster);
    expect(fetchedUrls(fetch)[1]).toBe(
      `https://fonts.test/${expected}/fonts.json`,
    );
  });

  test("moves on from a family whose slice is no font", async () => {
    const fetch = mockFetch({
      "noto-sans-symbols-2/fonts.json": {
        weights: [400],
        subsets: { symbols: "2660" },
      },
      "noto-sans-symbols-2/symbols-400.ttf": new ArrayBuffer(0),
      "noto-sans-math/fonts.json": {
        weights: [400],
        subsets: { latin: "2660" },
      },
      "noto-sans-math/latin-400.ttf": new ArrayBuffer(4),
    });
    const { font, settle } = makeFetcher();

    expect(await settle(0x2660, 400, [], [0x2660])).toBe(font);
    expect(fetchedUrls(fetch)).toContain(
      "https://fonts.test/noto-sans-math/latin-400.ttf",
    );
  });

  test("moves on from a family that fails or lacks the codepoint", async () => {
    const fetch = mockFetch({
      // noto-sans-symbols comes first for a spade and answers 404.
      "noto-sans-symbols-2/fonts.json": {
        weights: [400],
        subsets: { symbols: "2600-265f" },
      },
      "noto-sans-math/fonts.json": {
        weights: [400],
        subsets: { latin: "2660" },
      },
      "noto-sans-math/latin-400.ttf": new ArrayBuffer(4),
    });
    const { font, settle } = makeFetcher();

    expect(await settle(0x2660, 400, [], [0x2660])).toBe(font);
    expect(
      fetchedUrls(fetch).filter((url) => url.endsWith(".ttf")),
    ).toEqual(["https://fonts.test/noto-sans-math/latin-400.ttf"]);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  test("gives up when fetch throws", async () => {
    global.fetch = jest.fn(() => {
      throw new Error("no fetch here");
    });
    const { settle } = makeFetcher();

    expect(await settle(0x0e2a, 400, [], [0x0e2a])).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
  });

  test("gives up when no family has the codepoint", async () => {
    const fetch = mockFetch({
      "noto-sans-thai/fonts.json": {
        weights: [400],
        subsets: { thai: "e01-e3a" },
      },
    });
    const { settle } = makeFetcher();

    expect(await settle(0x0e5b, 400, [], [0x0e5b])).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(2);
    // Outside every block the index has a family for.
    expect(await settle(0x10000, 400, [], [0x10000])).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

describeWith("text")("RiveFont.setFallbackFontFetch()", () => {
  const nativeFetch = global.fetch;
  // Built by fallback_fonts/build.mjs.
  const fixtures = path.join(__dirname, "assets/fallback_font_fetch");

  afterEach(() => {
    RiveFont.setFallbackFontFetch(null);
    RiveFont.setFallbackFontCallback(null);
    global.fetch = nativeFetch;
    jest.restoreAllMocks();
  });

  test("text falls back to a fetched font once it arrives", async () => {
    const fetch = jest.fn().mockImplementation(async (url: string) => {
      const file =
        url === indexUrl
          ? indexFile
          : path.join(fixtures, url.replace("https://fonts.test/", ""));
      const found = fs.existsSync(file);
      const bytes = found ? fs.readFileSync(file) : null;
      return {
        ok: found,
        status: found ? 200 : 404,
        json: async () => JSON.parse(bytes!.toString()),
        arrayBuffer: async () =>
          bytes!.buffer.slice(
            bytes!.byteOffset,
            bytes!.byteOffset + bytes!.byteLength,
          ),
      };
    });
    global.fetch = fetch;

    const runtime = await RuntimeLoader.awaitInstance();
    const setCallback = jest.spyOn(runtime, "setFallbackFontCallback");
    const assetChanged = jest.fn();
    // A font that did not decode: the fetched font is the only fallback.
    const userCallback = jest.fn((): any => ({
      nativeFont: { ptr: () => 0 },
    }));
    RiveFont.setFallbackFontCallback(userCallback);
    RiveFont.setFallbackFontFetch({ url: "https://fonts.test/{family}" });

    const r = await loadRive({
      canvas: document.createElement("canvas"),
      buffer: loadFile("assets/fallback_fonts_test.riv"),
      autoplay: true,
      autoBind: false,
    });
    const onAssetChange = runtime.onAssetChange;
    runtime.onAssetChange = () => {
      assetChanged();
      onAssetChange?.();
    };
    const viewModelInstance = r.defaultViewModel()!.defaultInstance()!;
    r.bindViewModelInstance(viewModelInstance);
    viewModelInstance.string("text")!.value = "ส";

    const slice = "https://fonts.test/noto-sans-thai/thai-400.ttf";
    await waitForPredicate(() => fetchedUrls(fetch).includes(slice));
    // The runtime's own callback, which Rive asks while it shapes.
    const fontFor = (codepoint: number) =>
      setCallback.mock.calls[setCallback.mock.calls.length - 1][0](
        codepoint,
        0,
        400,
        [],
        [codepoint],
      );
    // A pointer to the font decoded from the slice.
    await waitForPredicate(() => fontFor(0x0e2a));
    expect(userCallback).toHaveBeenCalledWith(0x0e2a, 400, expect.any(Array));
    // Settled instances were woken to reshape with it.
    expect(assetChanged).toHaveBeenCalled();
    expect(fontFor(0x0e01)).toBe(fontFor(0x0e2a));
    expect(fetchedUrls(fetch)).toEqual([
      indexUrl,
      "https://fonts.test/noto-sans-thai/fonts.json",
      slice,
    ]);
    runtime.onAssetChange = onAssetChange;
    r.cleanup();
  });
});

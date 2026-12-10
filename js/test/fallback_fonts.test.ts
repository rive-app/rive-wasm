import { decodeFont } from "../src/rive";
import { RiveFont } from "../src/utils/riveFont";

import { loadFile, loadRive, waitForPredicate } from "./helpers";
import { describeWith } from "./buildFeatures";

// #region RiveFont.setFallbackFontCallback

describeWith("text")("RiveFont.setFallbackFontCallback()", () => {
  afterEach(() => {
    RiveFont.setFallbackFontCallback(null);
  });

  test("user callback is invoked with missingGlyph and weight when a glyph cannot be rendered", async () => {
    const userCallback = jest.fn().mockReturnValue(null);
    RiveFont.setFallbackFontCallback(userCallback);

    const canvas = document.createElement("canvas");
    const r = await loadRive({
      canvas: canvas,
      buffer: loadFile("assets/fallback_fonts_test.riv"),
      autoplay: true,
      autoBind: false,
    });
    const viewModel = r.defaultViewModel();
    const viewModelInstance = viewModel!.defaultInstance();
    r.bindViewModelInstance(viewModelInstance!);
    const outerStringProp = viewModelInstance?.string("text");
    expect(outerStringProp?.value).not.toBeNull();
    outerStringProp!.value = "ส";

    await waitForPredicate(() => userCallback.mock.calls.length > 0);
    // Value specific to the character above. The text names no
    // language, so the request lists only the system languages.
    expect(userCallback).toHaveBeenCalledWith(3626, 400, expect.any(Array));
    r.cleanup();
  });

  test("a variable fallback font draws at the weight of its text", async () => {
    // fallback_font_weight.riv draws the same Arabic word three times, top
    // to bottom: in arabic.ttf at wght 700, in blank.ttf (no Arabic glyphs)
    // at wght 700, and in arabic.ttf at wght 400. The second line's glyphs come
    // from the callback, which returns arabic.ttf at its default weight.
    const arabic = await decodeFont(
      new Uint8Array(loadFile("assets/fallback_font_weight/arabic.ttf")),
    );
    const userCallback = jest.fn().mockReturnValue(arabic);
    RiveFont.setFallbackFontCallback(userCallback);

    const canvas = document.createElement("canvas");
    const r = await loadRive({
      canvas: canvas,
      buffer: loadFile("assets/fallback_font_weight/fallback_font_weight.riv"),
      autoplay: true,
      stateMachines: [],
      artboard: "Main",
    });
    await waitForPredicate(() => userCallback.mock.calls.length > 0);
    expect(userCallback).toHaveBeenCalledWith(
      expect.any(Number),
      700,
      expect.any(Array),
    );

    const [ref700, fallback, ref400] = await waitForPredicate(() => {
      const fills = lastFrameFills(canvas);
      return fills.length === 3 ? fills : null;
    });
    // The two weights draw different outlines, so the check below can tell
    // them apart.
    expect(ref700).not.toEqual(ref400);
    expect(fallback).toEqual(ref700);
    r.cleanup();
    arabic.unref();
  });
});

type PathEvent = { type: string; props: Record<string, number> };

// The points of each path filled in the last drawn frame, top to bottom,
// relative to the path's first point so that where its text sits doesn't
// count.
const lastFrameFills = (canvas: HTMLCanvasElement): number[][] => {
  const ctx = canvas.getContext("2d") as any;
  const events = ctx.__getEvents() as {
    type: string;
    transform: number[];
    props: { path?: PathEvent[] };
  }[];
  const frameStart = events
    .map((event) => event.type)
    .lastIndexOf("clearRect");
  return events
    .slice(frameStart + 1)
    .filter((event) => event.type === "fill" && event.props.path)
    .sort((a, b) => a.transform[5] - b.transform[5])
    .map((event) => {
      const points = event.props.path!.flatMap((step) =>
        Object.entries(step.props)
          .filter(([key]) => /^(cpx1|cpy1|cpx2|cpy2|cpx|cpy|x|y)$/.test(key))
          .map(([, value]) => value),
      );
      return points.map(
        (value, i) => Math.round((value - points[i % 2]) * 100) / 100,
      );
    });
};

describeWith("text")("RiveFont.setSystemLanguages()", () => {
  afterEach(() => {
    RiveFont.setFallbackFontCallback(null);
    RiveFont.setSystemLanguages(null);
  });

  test("fallback requests list the system languages", async () => {
    const userCallback = jest.fn().mockReturnValue(null);
    RiveFont.setFallbackFontCallback(userCallback);
    RiveFont.setSystemLanguages(["ja_jp", "zh-hans"]);

    const canvas = document.createElement("canvas");
    const r = await loadRive({
      canvas: canvas,
      buffer: loadFile("assets/fallback_fonts_test.riv"),
      autoplay: true,
      autoBind: false,
    });
    const viewModel = r.defaultViewModel();
    const viewModelInstance = viewModel!.defaultInstance();
    r.bindViewModelInstance(viewModelInstance!);
    viewModelInstance!.string("text")!.value = "ส";

    await waitForPredicate(() => userCallback.mock.calls.length > 0);
    // As set, most preferred first.
    expect(userCallback).toHaveBeenCalledWith(3626, 400, ["ja_jp", "zh-hans"]);
    r.cleanup();
  });
});

// #endregion


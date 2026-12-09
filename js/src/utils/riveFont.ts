import * as rc from "../rive_advanced.mjs";
import { RuntimeLoader } from "../runtimeLoader";
import type { FontWrapper } from "./finalizationRegistry";
import { FallbackFontFetch, FallbackFontFetchOptions } from "./fallbackFontFetch";

// Callback type for the fallback fonts callback. `languages` holds BCP 47
// tags, most preferred first: the text's own language (its `language`, or
// its Text's) when it has one, then the system languages. Pick a font for
// the first one you can, e.g. a Japanese font over a Chinese one for the
// same Han codepoint.
export type FallbackFontsCallback = (missingGlyph: number, weight: number, languages: string[]) => FontWrapper | FontWrapper[] | null | undefined;

type CallbackToPointerValue = (missingGlyph: number, fallbackFontIndex: number, weight: number, languages: string[], cluster: number[]) => number | null;

// Class to manage fallback fonts for Rive.
export class RiveFont {
  private static _fallbackFontCallback: FallbackFontsCallback | null = null;
  private static _fallbackFontFetch: FallbackFontFetch | null = null;

  // Class is never instantiated
  private constructor() {}


  /**
   * Set a callback to dynamically set a list of fallback fonts based on the missing glyph and/or style of the default font.
   * Set null to clear the callback.
   * @param fontCallback Callback to set a list of fallback fonts.
   */
  public static setFallbackFontCallback(fontCallback: FallbackFontsCallback | null): void {
    RiveFont._fallbackFontCallback = fontCallback ?? null;
    RiveFont._wireFallbackProc();
  }

  /**
   * @experimental Fetch a font for text that no font in the file, and no font
   * from the fallback font callback, can draw, as iOS and Android do with the
   * system's fonts. Pass `true` for the defaults, `false` or `null` to stop.
   *
   * The fonts are Noto's, picked by the missing character and, for Chinese,
   * Japanese and Korean, by the text's language or else the system languages
   * (see {@link RiveFont.setSystemLanguages}). Only the slice of a font
   * holding that character is fetched, at the weight nearest the text's.
   * Until it arrives the text draws without those characters; a font stays
   * loaded once fetched.
   *
   * Requests go to jsDelivr unless `url` names another host, so they need a
   * network and a content security policy that allows `connect-src` there.
   *
   * Off by default.
   */
  public static setFallbackFontFetch(
    options: FallbackFontFetchOptions | boolean | null,
  ): void {
    // Setting the callback again has every text reshape with the fonts that
    // arrived.
    RiveFont._fallbackFontFetch = options
      ? new FallbackFontFetch(
          options === true ? {} : options,
          RiveFont._wireFallbackProc,
        )
      : null;
    RiveFont._wireFallbackProc();
  }

  /**
   * Set the preferred languages (BCP 47 tags, most preferred first) that text
   * without a `language` of its own shapes and falls back with, like
   * `navigator.languages` is for a page. Pass nothing to follow
   * `navigator.languages`, which is also what happens until this is called,
   * including when the browser's languages change.
   * @param languages The languages to use, or nothing for the browser's.
   */
  public static setSystemLanguages(languages?: readonly string[] | null): void {
    RuntimeLoader.setSystemLanguages(languages ?? null);
  }

  // Get the pointer value to the Embind Font object from FontWrapper
  private static _fontToPtr(
    fontWrapper: FontWrapper | null | undefined
  ): number | null {
    if (fontWrapper == null) return null;
    const embindFont = fontWrapper.nativeFont as rc.Font;
    // Zero is a font that did not decode, which is no font to fall back to.
    return embindFont?.ptr?.() || null;
  }

  private static _getFallbackPtr(
    fonts: FontWrapper[] | null | undefined,
    index: number
  ): number | null {
    if (index < 0 || index >= fonts.length) return null;
    return RiveFont._fontToPtr(fonts![index]);
  }

  // What the user's callback gives for this request, if anything.
  private static _callbackFontPtr(
    missingGlyph: number,
    fallbackFontIndex: number,
    weight: number,
    languages: string[],
  ): number | null {
    const fontsReturned = RiveFont._fallbackFontCallback?.(
      missingGlyph,
      weight,
      languages,
    );
    if (Array.isArray(fontsReturned)) {
      return RiveFont._getFallbackPtr(fontsReturned, fallbackFontIndex);
    }
    // A single font is given to Rive the first time only; asked again, there
    // are no more fallbacks of the user's to try.
    return fallbackFontIndex === 0 ? RiveFont._fontToPtr(fontsReturned) : null;
  }

  // Gives Rive its fallback font callback once WASM is ready: the user's
  // callback first, then a fetched font for what it has nothing for.
  private static _wireFallbackProc(): void {
    RuntimeLoader.getInstance((rive: rc.RiveCanvas) => {
      const fetched = RiveFont._fallbackFontFetch;
      if (!RiveFont._fallbackFontCallback && !fetched) {
        rive.setFallbackFontCallback(null);
        return;
      }
      rive.setFallbackFontCallback(((
        missingGlyph,
        fallbackFontIndex,
        weight,
        languages,
        cluster,
      ) =>
        RiveFont._callbackFontPtr(
          missingGlyph,
          fallbackFontIndex,
          weight,
          languages ?? [],
        ) ??
        fetched
          ?.font(missingGlyph, weight, languages ?? [], cluster ?? [])
          ?.ptr() ??
        null) as CallbackToPointerValue);
    });
  }
}

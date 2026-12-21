import * as rc from "../rive_advanced.mjs";
import { RuntimeLoader } from "../runtimeLoader";

/**
 * Options for {@link RiveFont.setFallbackFontFetch}.
 *
 * @experimental
 */
export interface FallbackFontFetchOptions {
  /**
   * Where fonts are fetched from, with `{family}` standing for the name of
   * one of our `@rive-app` packages: a font family such as `noto-sans-jp`,
   * or `noto-index`, which lists the families. The URL is of a folder
   * holding what that package does.
   *
   * @defaultValue `https://cdn.jsdelivr.net/npm/@rive-app/{family}@1`
   */
  url?: string;
}

const defaultUrl = "https://cdn.jsdelivr.net/npm/@rive-app/{family}@1";

// A name, then the codepoints under it as flat [first, last] pairs.
type Ranges = [string, number[]];

// "e01-e5b,25cc" as flat [first, last] pairs.
function parseRanges(text: string): number[] {
  const ranges: number[] = [];
  for (const range of text.split(",")) {
    const [first, last = first] = range.split("-");
    ranges.push(parseInt(first, 16), parseInt(last, 16));
  }
  return ranges;
}

// { name: "e01-e5b,25cc" }, as fonts.json and index.json list codepoints.
function parseNamed(named: Record<string, string>): Ranges[] {
  return Object.keys(named).map(
    (name): Ranges => [name, parseRanges(named[name])],
  );
}

function inRanges(ranges: number[], codepoint: number): boolean {
  for (let i = 0; i < ranges.length; i += 2) {
    if (codepoint >= ranges[i] && codepoint <= ranges[i + 1]) {
      return true;
    }
  }
  return false;
}

// noto-index's index.json: the families to try for a codepoint, by name
// without the "noto-" prefix.
interface Index {
  // Families by Unicode block, first choice first. "han" stands for `han`
  // in the order the text's languages give.
  blocks: Ranges[];
  han: string[];
  // A language that starts with the first of these subtags and has the
  // others reads the Han family after them. The first match decides.
  hanLanguages: [string[], string][];
  emojiFamily: string;
  // A cluster with one of these asks the emoji family first.
  emoji: number[];
}

// `name`, then the rest of `families`.
function first(name: string, families: string[]): string[] {
  return [name].concat(families.filter((other) => other !== name));
}

function hasSubtags(tag: string[], subtags: string[]): boolean {
  return (
    tag[0] === subtags[0] && subtags.every((subtag) => tag.includes(subtag))
  );
}

// One Han codepoint is drawn differently by each family, so the first
// language that names one decides, as it does on iOS and Android.
function hanOrder(index: Index, languages: string[]): string[] {
  for (const language of languages) {
    const tag = language.toLowerCase().split(/[-_]/);
    for (const [subtags, family] of index.hanLanguages) {
      if (hasSubtags(tag, subtags)) {
        return first(family, index.han);
      }
    }
  }
  return index.han;
}

function candidates(
  index: Index,
  missing: number,
  languages: string[],
  cluster: number[],
): string[] {
  const block = index.blocks.find(([, ranges]) => inRanges(ranges, missing));
  const families = !block
    ? []
    : block[0] === "han"
      ? hanOrder(index, languages)
      : block[0].split(" ");
  const text = families.filter((name) => name !== index.emojiFamily);
  if (cluster.includes(0xfe0e)) {
    // Asked to draw as text, so in colour only where no text font has it.
    return text.length < families.length
      ? text.concat(index.emojiFamily)
      : text;
  }
  return cluster.some((codepoint) => inRanges(index.emoji, codepoint))
    ? first(index.emojiFamily, families)
    : families;
}

type Entry<T> = T | "loading" | "failed";

// A family's fonts.json.
interface Family {
  weights: number[];
  // By the name a subset has in its file names.
  subsets: Ranges[];
  // Subset index by request, -1 for none, so each is searched for once.
  found: Map<string, number>;
}

// The subset with `missing` that has the most of its cluster: an emoji
// sequence only joins up in a font that has every part of it.
function subsetOf(family: Family, missing: number, cluster: number[]): number {
  const key = `${missing} ${cluster}`;
  let index = family.found.get(key);
  if (index === undefined) {
    index = -1;
    let most = -1;
    family.subsets.forEach(([, ranges], at) => {
      const count = inRanges(ranges, missing)
        ? cluster.filter((codepoint) => inRanges(ranges, codepoint)).length
        : -1;
      if (count > most) {
        most = count;
        index = at;
      }
    });
    family.found.set(key, index);
  }
  return index;
}

// Promise chains below, as an async function or an array spread adds its ES5
// helpers to this file, a third of its size.
function fetchOk(url: string): Promise<Response> {
  // The font host has no need to learn which page drew the text.
  return fetch(url, { referrerPolicy: "no-referrer" }).then((response) => {
    if (!response.ok) {
      throw new Error(`${url} answered ${response.status}`);
    }
    return response;
  });
}

function fetchJson(url: string): Promise<any> {
  return fetchOk(url).then((response) => response.json());
}

function fetchIndex(url: string): Promise<Index> {
  return fetchJson(url).then(
    (json): Index => ({
      blocks: parseNamed(json.blocks),
      han: [].concat(json.han || []),
      hanLanguages: Object.keys(json.hanLanguages).map(
        (tag): [string[], string] => [tag.split("-"), json.hanLanguages[tag]],
      ),
      emojiFamily: json.emojiFamily,
      emoji: parseRanges(json.emoji),
    }),
  );
}

function fetchFamily(url: string): Promise<Family> {
  return fetchJson(url).then(({ weights, subsets }): Family => {
    if (!Array.isArray(weights) || !weights.length) {
      throw new Error(`${url} lists no weights`);
    }
    return { weights, subsets: parseNamed(subsets), found: new Map() };
  });
}

function fetchFont(url: string): Promise<rc.Font> {
  return fetchOk(url)
    .then((response) => response.arrayBuffer())
    .then(
      (bytes) =>
        new Promise<rc.Font>((resolve) =>
          RuntimeLoader.getInstance((rive) =>
            rive.decodeFont(new Uint8Array(bytes), resolve, null),
          ),
        ),
    )
    .then((font) => {
      if (!font.ptr()) {
        throw new Error(`${url} is not a font`);
      }
      return font;
    });
}

/**
 * @internal Finds a font for text nothing else can draw: the Noto families
 * the index lists for the missing codepoint, then the one slice of a family
 * with that codepoint, each fetched on first use.
 */
export class FallbackFontFetch {
  private static warned = false;
  // By URL and for the life of the page, so turning this on again fetches
  // nothing twice.
  private static fetched = new Map<string, Entry<unknown>>();

  constructor(
    private options: FallbackFontFetchOptions,
    // Called when a fetch settles, as another font may now be given.
    private changed: () => void,
  ) {}

  // Null while a fetch is on its way, and when no family has `missing`.
  public font(
    missing: number,
    weight: number,
    languages: string[],
    cluster: number[],
  ): rc.Font | null {
    const index = this.load(`${this.url("index")}/index.json`, fetchIndex);
    if (typeof index === "string") {
      return null;
    }
    for (const name of candidates(index, missing, languages, cluster)) {
      const url = this.url(name);
      const family = this.load(`${url}/fonts.json`, fetchFamily);
      if (family === "loading") {
        return null;
      }
      if (family === "failed") {
        continue;
      }
      const subset = subsetOf(family, missing, cluster);
      if (subset < 0) {
        continue;
      }
      const nearest = family.weights.reduce((best, other) =>
        Math.abs(other - weight) < Math.abs(best - weight) ? other : best,
      );
      const font = this.load(
        `${url}/${family.subsets[subset][0]}-${nearest}.ttf`,
        fetchFont,
      );
      if (font !== "failed") {
        return font === "loading" ? null : font;
      }
    }
    return null;
  }

  private url(name: string): string {
    return (this.options.url ?? defaultUrl).replace(
      /\{family\}/g,
      `noto-${name}`,
    );
  }

  private load<T>(
    url: string,
    request: (url: string) => Promise<T>,
  ): Entry<T> {
    const fetched = FallbackFontFetch.fetched;
    let entry = fetched.get(url) as Entry<T> | undefined;
    if (entry === undefined) {
      entry = "loading";
      fetched.set(url, entry);
      // Called in an executor, so a fetch that throws fails like any other.
      new Promise<T>((resolve) => resolve(request(url)))
        .catch((error): Entry<T> => {
          if (!FallbackFontFetch.warned) {
            FallbackFontFetch.warned = true;
            console.warn(
              "[Rive] A fallback font could not be fetched, so some text " +
                "may not draw.",
              error,
            );
          }
          return "failed";
        })
        .then((loaded) => {
          fetched.set(url, loaded);
          this.changed();
        });
    }
    return entry;
  }
}

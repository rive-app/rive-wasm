// Builds the @rive-app/noto-* packages RiveFont.setFallbackFontFetch reads
// from a CDN, out of Fontsource's Noto packages on npm:
//
//   node fallback_fonts/build.mjs [--version 1.0.0] [--weights 400,700]
//       [--out fallback_fonts/out] [family...]
//
// A family is a Fontsource id such as noto-sans-jp; none builds them all.
// Each package holds a subset's font per weight as <subset>-<weight>.ttf and
// fonts.json, which lists the weights and each subset's codepoints. Always
// builds noto-index too, which holds index.json: the families the runtime
// tries for a codepoint. Publish with fallback_fonts/publish.sh.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

const indexFile = path.join(import.meta.dirname, "index.json");
const index = JSON.parse(fs.readFileSync(indexFile));

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? fallback : args.splice(at, 2)[1];
};
const version = option("version", "1.0.0");
const onlyWeights = option("weights", "")
  .split(",")
  .filter(Boolean)
  .map(Number);
const out = path.resolve(
  option("out", path.join(import.meta.dirname, "out")),
);

// The blocks each family is asked for, by its Fontsource id.
const familyBlocks = new Map();
for (const [names, ranges] of Object.entries(index.blocks)) {
  const families =
    names === "han"
      ? new Set([...index.han, ...Object.values(index.hanLanguages)])
      : names.split(" ");
  for (const name of families) {
    const id = `noto-${name}`;
    const blocks = ranges.split(",").map((range) => {
      const [first, last = first] = range.split("-");
      return [parseInt(first, 16), parseInt(last, 16)];
    });
    familyBlocks.set(id, [...(familyBlocks.get(id) ?? []), ...blocks]);
  }
}

const tag = (text) => Buffer.from(text).readUInt32BE(0);

// The tables of a WOFF file, by tag in file order.
function woffTables(woff) {
  if (woff.readUInt32BE(0) !== tag("wOFF")) {
    throw new Error("not a WOFF file");
  }
  const tables = [];
  for (let i = 0; i < woff.readUInt16BE(12); i++) {
    const record = 44 + i * 20;
    const stored = woff.readUInt32BE(record + 8);
    const length = woff.readUInt32BE(record + 12);
    const offset = woff.readUInt32BE(record + 4);
    const data = woff.subarray(offset, offset + stored);
    tables.push({
      tag: woff.readUInt32BE(record),
      checksum: woff.readUInt32BE(record + 16),
      data: stored < length ? zlib.inflateSync(data) : data,
    });
  }
  return { flavor: woff.readUInt32BE(4), tables };
}

// Our text engine draws color glyphs from COLR, never SVG, which is most of
// a color emoji font.
const dropped = [tag("SVG ")];

function sfnt({ flavor, tables }) {
  tables = tables.filter((table) => !dropped.includes(table.tag));
  const padded = (length) => (length + 3) & ~3;
  let offset = 12 + 16 * tables.length;
  const font = Buffer.alloc(
    tables.reduce((size, table) => size + padded(table.data.length), offset),
  );
  const entrySelector = Math.floor(Math.log2(tables.length));
  font.writeUInt32BE(flavor, 0);
  font.writeUInt16BE(tables.length, 4);
  font.writeUInt16BE(16 << entrySelector, 6);
  font.writeUInt16BE(entrySelector, 8);
  font.writeUInt16BE(16 * tables.length - (16 << entrySelector), 10);
  tables.forEach((table, i) => {
    const record = 12 + 16 * i;
    font.writeUInt32BE(table.tag, record);
    font.writeUInt32BE(table.checksum, record + 4);
    font.writeUInt32BE(offset, record + 8);
    font.writeUInt32BE(table.data.length, record + 12);
    table.data.copy(font, offset);
    offset += padded(table.data.length);
  });
  return font;
}

// Every codepoint the font's cmap gives a glyph, ascending.
function codepoints({ tables }) {
  const cmap = tables.find((table) => table.tag === tag("cmap")).data;
  const found = new Set();
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const at = cmap.readUInt32BE(8 + 8 * i);
    const format = cmap.readUInt16BE(at);
    if (format === 4) {
      const segments = cmap.readUInt16BE(at + 6) / 2;
      const ends = at + 14;
      const starts = ends + 2 + 2 * segments;
      const deltas = starts + 2 * segments;
      const offsets = deltas + 2 * segments;
      for (let s = 0; s < segments; s++) {
        const start = cmap.readUInt16BE(starts + 2 * s);
        const end = cmap.readUInt16BE(ends + 2 * s);
        const delta = cmap.readUInt16BE(deltas + 2 * s);
        const rangeOffset = cmap.readUInt16BE(offsets + 2 * s);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          const index = rangeOffset
            ? cmap.readUInt16BE(offsets + 2 * s + rangeOffset + 2 * (c - start))
            : c;
          // A zero read through the offset is no glyph, whatever the delta.
          if ((index || !rangeOffset) && ((index + delta) & 0xffff)) {
            found.add(c);
          }
        }
      }
    } else if (format === 12) {
      for (let g = 0; g < cmap.readUInt32BE(at + 12); g++) {
        const group = at + 16 + 12 * g;
        const start = cmap.readUInt32BE(group);
        for (let c = start; c <= cmap.readUInt32BE(group + 4); c++) {
          if (cmap.readUInt32BE(group + 8) + c - start) {
            found.add(c);
          }
        }
      }
    }
  }
  return [...found].sort((a, b) => a - b);
}

// "e01-e3a,e3f", as the runtime reads it.
function ranges(sorted) {
  const parts = [];
  for (let i = 0; i < sorted.length; ) {
    let last = i;
    while (sorted[last + 1] === sorted[last] + 1) {
      last++;
    }
    const first = sorted[i].toString(16);
    parts.push(last > i ? `${first}-${sorted[last].toString(16)}` : first);
    i = last + 1;
  }
  return parts.join(",");
}

function packageJson(id, description, license) {
  const fields = {
    name: `@rive-app/${id}`,
    version,
    description,
    license,
    homepage: "https://rive.app",
  };
  return JSON.stringify(fields, null, 2) + "\n";
}

function buildIndex() {
  const folder = path.join(out, "noto-index");
  fs.mkdirSync(folder, { recursive: true });
  fs.copyFileSync(indexFile, path.join(folder, "index.json"));
  fs.writeFileSync(
    path.join(folder, "package.json"),
    packageJson(
      "noto-index",
      "The Noto families Rive's web runtime tries for a character it " +
        "fetches a fallback font for.",
      "MIT",
    ),
  );
}

function build(id, work) {
  const tarball = JSON.parse(
    execFileSync(
      "npm",
      ["pack", `@fontsource/${id}@5`, "--json", "--pack-destination", work],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ),
  )[0];
  const source = path.join(work, id);
  fs.mkdirSync(source);
  execFileSync("tar", [
    "-xzf",
    path.join(work, tarball.filename),
    "-C",
    source,
    "--strip-components=1",
  ]);
  const read = (file) => fs.readFileSync(path.join(source, file));
  const metadata = JSON.parse(read("metadata.json"));
  const license = read("LICENSE").toString();
  // Our fonts keep Noto's name, which a reserved one would forbid for a
  // changed font. The license text itself defines the term in quotes.
  if (/^(?!").*Reserved Font Name/im.test(license.split("-----")[0])) {
    throw new Error(`${id} reserves its font name`);
  }
  const weights = metadata.weights.filter(
    (weight) => !onlyWeights.length || onlyWeights.includes(weight),
  );
  const woff = (subset, weight) =>
    woffTables(read(`files/${id}-${subset}-${weight}-normal.woff`));

  const folder = path.join(out, id);
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(folder, { recursive: true });
  const subsets = {};
  const asked = new Set();
  let bytes = 0;
  for (const listed of Object.keys(JSON.parse(read("unicode.json")))) {
    const subset = listed.replace(/[[\]]/g, "");
    const has = codepoints(woff(subset, weights[0]));
    // Kept for a codepoint of the family's blocks that no earlier subset
    // has, so a Thai font's Latin subset is never fetched.
    const adds = has.filter(
      (codepoint) =>
        !asked.has(codepoint) &&
        familyBlocks
          .get(id)
          .some(([first, last]) => codepoint >= first && codepoint <= last),
    );
    // An emoji sequence needs one subset with every part of it.
    if (!adds.length && id !== `noto-${index.emojiFamily}`) {
      continue;
    }
    adds.forEach((codepoint) => asked.add(codepoint));
    subsets[subset] = ranges(has);
    for (const weight of weights) {
      const font = sfnt(woff(subset, weight));
      fs.writeFileSync(path.join(folder, `${subset}-${weight}.ttf`), font);
      bytes += font.length;
    }
  }
  const write = (file, text) => fs.writeFileSync(path.join(folder, file), text);
  write("fonts.json", JSON.stringify({ weights, subsets }));
  write("LICENSE", license);
  write(
    "package.json",
    packageJson(
      id,
      `${metadata.family} in slices, for Rive's web runtime to fetch as a ` +
        `fallback font. Built from @fontsource/${id} ${tarball.version}.`,
      "OFL-1.1",
    ),
  );
  const megabytes = (bytes / 1e6).toFixed(1);
  console.log(
    `${id}: ${Object.keys(subsets).length} subsets, ` +
      `${weights.length} weights, ${megabytes} MB`,
  );
  return bytes;
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), "rive-fallback-fonts-"));
try {
  buildIndex();
  const ids = args.length ? args : [...familyBlocks.keys()].sort();
  const bytes = ids.reduce((total, id) => total + build(id, work), 0);
  console.log(`${ids.length} packages, ${(bytes / 1e6).toFixed(1)} MB`);
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}

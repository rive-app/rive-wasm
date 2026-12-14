// Fails when a built package's JavaScript needs newer syntax than the level
// pinned here, so neither our TypeScript output nor an emscripten update raises
// the browsers a package runs in without anyone noticing. It checks syntax
// only, not which built-in APIs the code calls.
//
// The levels are what each file already needed when this check was added. The
// emscripten glue sets them; our TypeScript compiles to ES2020 (tsconfig.json),
// below all of them. Raise a level only on purpose.
//
// Run AFTER ./build.sh has populated npm/*.
import { parse } from "acorn";
import { existsSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const here = dirname(fileURLToPath(import.meta.url));

// [file under npm/, ECMAScript level, how it loads]
const FILES = [
  // Built like the non-SIMD fallback, whose glue uses only ES2020 syntax.
  ["canvas_single/rive.js", 2020, "script"],
  ["canvas_advanced_single/canvas_advanced_single.mjs", 2020, "module"],
  // The glue uses logical assignment (`||=`, `??=`).
  ["canvas/rive.js", 2021, "script"],
  ["canvas_lite/rive.js", 2021, "script"],
  ["webgl2/rive.js", 2021, "script"],
  ["canvas_advanced/canvas_advanced.mjs", 2021, "module"],
  ["canvas_advanced_lite/canvas_advanced.mjs", 2021, "module"],
  ["webgl2_advanced/webgl2_advanced.mjs", 2021, "module"],
  // The threaded glue uses class fields.
  ["webgl2_threads/rive.js", 2022, "script"],
  ["webgpu/rive.js", 2022, "script"],
  ["webgpu_advanced/webgpu_advanced.mjs", 2022, "module"],
];

let failed = false;
for (const [path, ecmaVersion, sourceType] of FILES) {
  const file = join(here, "npm", path);
  if (!existsSync(file)) {
    console.error(`ERROR: ${file} not found — did ./build.sh run?`);
    failed = true;
    continue;
  }
  try {
    parse(readFileSync(file, "utf8"), { ecmaVersion, sourceType });
    console.log(`ok   ${path}: parses as ES${ecmaVersion} ${sourceType}`);
  } catch (e) {
    console.error(`FAIL ${path}: does not parse as ES${ecmaVersion} ${sourceType}: ${e.message}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);

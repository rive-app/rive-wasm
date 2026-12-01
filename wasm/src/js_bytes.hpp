#ifndef _RIVE_WASM_JS_BYTES_HPP_
#define _RIVE_WASM_JS_BYTES_HPP_

#include <emscripten/val.h>
#include <cstddef>
#include <cstdint>

// Copies source, a JS typed array of size bytes, to dst. TypedArray.set runs
// through embind's method caller for this signature, which keeps its last
// arguments in a reused array; on its own it pins source (a whole .riv) until
// the next call. The empty set after it lets source be collected.
inline void copyFromJS(emscripten::val source, uint8_t* dst, size_t size)
{
    emscripten::val view{emscripten::typed_memory_view(size, dst)};
    view.call<void>("set", source);
    emscripten::val empty = emscripten::val::global("Uint8Array").new_(0);
    view.call<void>("set", empty);
}

#endif

// Shared by the page's canvases and the replay worker's, so both make the same
// kind of context.
function riveContextAttributes(enableMSAA, inkbleed, xr) {
  return {
    "xrCompatible": !!xr,
    "alpha": true,
    "depth": enableMSAA || inkbleed,
    "stencil": enableMSAA || inkbleed,
    "antialias": enableMSAA && !inkbleed,
    "premultipliedAlpha": true,
    "preserveDrawingBuffer": 0,
    "powerPreference": "high-performance",
    "failIfMajorPerformanceCaveat": 0,
    "enableExtensionsByDefault": false,
    "explicitSwapControl": 0,
    "renderViaOffscreenBackBuffer": 0,
  };
}

// Whether the renderer will use PLS on this context. Only Apple silicon Macs.
function riveHasPixelLocalStorage(gl) {
  const webglDebugInfo = gl.getExtension("WEBGL_debug_renderer_info");
  if (
    !webglDebugInfo ||
    !String(gl.getParameter(webglDebugInfo.UNMASKED_RENDERER_WEBGL)).includes("ANGLE (Apple,")
  ) {
    return false;
  }
  return Boolean(gl.getExtension("WEBGL_shader_pixel_local_storage"));
}

// Whether canvases should ask for "antialias:true", judged from a context made
// with it.
function riveCanvasAntialiasPreferred(gl) {
  // WEBGL_shader_pixel_local_storage works without MSAA.
  if (riveHasPixelLocalStorage(gl)) {
    return false;
  }
  const webglDebugInfo = gl.getExtension("WEBGL_debug_renderer_info");
  if (webglDebugInfo) {
    const vendor = gl.getParameter(webglDebugInfo.UNMASKED_VENDOR_WEBGL);
    const renderer = gl.getParameter(webglDebugInfo.UNMASKED_RENDERER_WEBGL);
    if (vendor.includes("Google") && renderer.includes("ANGLE Metal Renderer")) {
      // We experience flickering on Chrome/Metal when using a WebGL context with
      // "antialias:true". This appears to be a synchronization issue internal to the browser.
      // Avoid "antialias:true" in this case, opting instead to do our own internal MSAA.
      return false;
    }
  }
  return true;
}

// Resize the renderer's surface if the canvas size changed.
function riveSyncRendererSize(renderer) {
  const canvas = renderer._canvas;
  if (renderer._width != canvas.width || renderer._height != canvas.height) {
    renderer.resize(canvas.width, canvas.height);
    renderer._width = canvas.width;
    renderer._height = canvas.height;
  }
}

const webglOnRuntimeInitialized = Module["onRuntimeInitialized"];

Module["onRuntimeInitialized"] = function () {
  // If an initialize function is already configured, execute that first.
  webglOnRuntimeInitialized && webglOnRuntimeInitialized();

  let _offscreenGL = null;
  const _pendingOffscreenRenderers = new Set();

  function OffscreenRenderer(canvas) {
    this._canvas = canvas;
    this._ctx = canvas.getContext("2d");

    this._realRenderer = _offscreenGL;

    this._drawList = [];
    this._saveCount = 0;

    this["clear"] = function () {
      // This is not expected to be called when there are any saves on the canvas.
      console.assert(this._saveCount == 0);
      this._drawList = [];
      _pendingOffscreenRenderers.delete(this);
    };

    this["save"] = function () {
      ++this._saveCount;
      this._drawList.push(_offscreenGL["save"].bind(_offscreenGL));
    };

    this["restore"] = function () {
      if (this._saveCount > 0) {
        this._drawList.push(_offscreenGL["restore"].bind(_offscreenGL));
        --this._saveCount;
      }
    };

    this["transform"] = function (xform) {
      this._drawList.push(_offscreenGL["transform"].bind(_offscreenGL, xform));
    };

    this["align"] = function (fit, align, from, to, scaleFactor = 1.0) {
      this._drawList.push(
        _offscreenGL["align"].bind(
          _offscreenGL,
          fit,
          align,
          from,
          to,
          scaleFactor
        )
      );
    };

    this["flush"] = function () {
      console.assert(this._saveCount == 0);
      _pendingOffscreenRenderers.add(this);
      if (!_offscreenGL._hasPixelLocalStorage) {
        // The atlas gets poor performance with blend modes when we have to break the render pass
        // and do readbacks. Don't use it if we don't have WEBGL_shader_pixel_local_storage.
        flushOffscreenRenderers();
      }
    };

    // Make the GL context that actually backs this renderer's textures current.
    // Offscreen instances own no GL context of their own; their draws — and the
    // textures of any decoded image assets — live on the shared offscreen GL
    // context.
    this["bindContext"] = function () {
      const r = this._realRenderer;
      if (r && r._handle) {
        GL.makeContextCurrent(r._handle);
      }
    };

    // Empty delete method to allow calling delete from the rive file without causing a crash
    this["delete"] = function () {
    };
  }

  function makeGLRenderer(canvas, enableMSAA = false, inkbleed = false, xr = false) {
    var contextAttributes = riveContextAttributes(enableMSAA, inkbleed, xr);

    var gl = canvas.getContext("webgl2", contextAttributes);
    if (!gl) {
      return null;
    }
    var handle = GL.registerContext(gl, contextAttributes);

    GL.makeContextCurrent(handle);

    // Immediate at creation; deferred mode arrives later through
    // attachSession(), which binds a file's session to this context.
    const renderer = makeRenderer(canvas.width, canvas.height);
    renderer._handle = handle;
    renderer._canvas = canvas;
    renderer._width = canvas.width;
    renderer._height = canvas.height;
    renderer._gl = gl;
    // Nothing restores it here, but its scripts are told.
    const contextLost = function () {
      renderer["contextLost"]();
    };
    canvas.addEventListener("webglcontextlost", contextLost);
    gl.isContextLost() && contextLost();
    // Re-bind our context before any teardown that routes into glDelete*, which
    // deref the *current* GLctx.
    renderer.bindContext = function () {
      if (this._handle) {
        GL.makeContextCurrent(this._handle);
      }
    };
    var nativeDelete = renderer.delete;
    renderer.delete = function () {
      canvas.removeEventListener("webglcontextlost", contextLost);
      this.bindContext();
      nativeDelete.call(this);
      GL.deleteContext(this._handle);
      this._handle = this._canvas = this._width = this._height = this._gl = null;
    };
    if (inkbleed) {
      renderer["setInkbleed"](true);
    }
    // For a WebXR session: the context its layer is made on, and where each
    // frame's views are copied. The layer's framebuffer is the browser's, so
    // it is given a name our GL calls can bind it by.
    renderer["xrContext"] = function () {
      return this._gl;
    };
    renderer["setXRLayer"] = function (framebuffer, viewports) {
      if (this._xrFramebuffer !== framebuffer) {
        if (this._xrFramebufferId) {
          GL.framebuffers[this._xrFramebufferId] = null;
        }
        this._xrFramebuffer = framebuffer;
        this._xrFramebufferId = framebuffer ? GL.getNewId(GL.framebuffers) : 0;
        if (framebuffer) {
          GL.framebuffers[this._xrFramebufferId] = framebuffer;
        }
      }
      this["setXRTarget"](this._xrFramebufferId || 0, viewports);
    };
    return renderer;
  }

  const noWebGLMessage =
    "Unable to create WebGL context, your environment may not support WebGL. Try out @rive-app/canvas as an alternative.";

  // Whether canvases should ask for "antialias:true". A canvas's context
  // attributes are fixed by its first getContext(), so this is asked of a
  // throwaway context once per page, before any real canvas gets one.
  let _enableAntialiasCanvas = null;
  function probeAntialiasCanvas() {
    function probeContext(enableMSAA) {
      const probeCanvas = document.createElement("canvas");
      probeCanvas.width = 1;
      probeCanvas.height = 1;
      return probeCanvas.getContext("webgl2", riveContextAttributes(enableMSAA, false));
    }
    let gl = probeContext(true);
    let preferred = false;
    if (gl) {
      preferred = riveCanvasAntialiasPreferred(gl);
    } else {
      // Some GPUs can't make a context with "antialias:true" (rive-wasm#456).
      // Without it, the renderer does its own MSAA, as the replay worker does.
      gl = probeContext(false);
      if (!gl) {
        throw noWebGLMessage;
      }
    }
    // Unreleased, it counts toward the page's context limit until GC.
    const ext = gl.getExtension("WEBGL_lose_context");
    ext && ext["loseContext"]();
    return preferred;
  }

  // The shared context behind every useOffscreenRenderer instance, made the
  // first time one is created.
  function makeOffscreenGL() {
    const offscreenCanvas = document.createElement("canvas");
    offscreenCanvas.width = 1;
    offscreenCanvas.height = 1;
    const offscreenGL = makeGLRenderer(offscreenCanvas, _enableAntialiasCanvas);
    if (!offscreenGL) {
      throw noWebGLMessage;
    }
    const gl = offscreenGL._gl;
    offscreenGL._hasPixelLocalStorage = riveHasPixelLocalStorage(gl);
    offscreenGL._maxRTSize = Math.min(
      gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
      gl.getParameter(gl.MAX_TEXTURE_SIZE)
    );
    return offscreenGL;
  }

  const makeRenderer = Module.makeRenderer;
  Module.makeRenderer = function (canvas, useOffScreenRenderer, options) {
    const inkbleed = !!(options && options["inkbleed"]);
    if (_enableAntialiasCanvas === null) {
      _enableAntialiasCanvas = probeAntialiasCanvas();
    }
    if (useOffScreenRenderer) {
      if (!_offscreenGL) {
        _offscreenGL = makeOffscreenGL();
      }
      // No attachSession: offscreen renderers share one GL context across
      // canvases, which a session cannot record for.
      return new OffscreenRenderer(canvas);
    }
    return makeGLRenderer(
      canvas,
      _enableAntialiasCanvas,
      inkbleed,
      !!(options && options["xr"]),
    );
  };

  const nativeDelete = Module["Artboard"]["prototype"]["delete"];

  Module["Artboard"]["prototype"]["delete"] = function () {
    this.artboardDeleted = true;
    nativeDelete.call(this);
  };

  const wasmDraw = Module["Artboard"]["prototype"]["draw"];
  Module["Artboard"]["prototype"]["draw"] = function (renderer) {
    if (renderer._drawList) {
      // TODO: Is this safe? If the artboard is mutable, are we OK with rendering whatever
      // state it's in during flush time, rather than right now?
      renderer._drawList.push(() => {
        if (this.artboardDeleted) {
          return;
        }
        wasmDraw.call(this, renderer._realRenderer);
      });
    } else {
      wasmDraw.call(this, renderer);
    }
  };

  // Finds the next power/log of 2 that is >= n:
  //
  //    nextpow2(7) => 8
  //    nextpow2(8) => 8
  //    nextpow2(9) => 16
  //
  function nextlog2(n) {
    return n <= 0 ? 0 : 32 - Math.clz32(n - 1);
  }
  function nextpow2(n) {
    return 1 << nextlog2(n);
  }

  const _atlasMaxRecentWidth = new MaxRecentSize(
    1000 /*1sec*/,
    8 /*aligned to multiples of 256*/
  );
  const _atlasMaxRecentHeight = new MaxRecentSize(
    1000 /*1sec*/,
    8 /*aligned to multiples of 256*/
  );

  // Draws the offscreen renderers all together in a single atlas.
  function flushOffscreenRenderers() {
    if (!_offscreenGL) {
      return;
    }
    const maxRTSize = _offscreenGL._maxRTSize;

    // Gather some atlas stats and transfer the pending renders to a sortable array.
    let maxCanvasWidth = 0,
      maxCanvasHeight = 0,
      combinedCanvasArea = 0;
    const flushingRenderers = new Array(_pendingOffscreenRenderers.size);
    let i = 0;
    for (const renderer of _pendingOffscreenRenderers) {
      // Don't let any canvas backings grow larger than the max render target size.
      renderer._backingWidth = Math.min(renderer._canvas.width, maxRTSize);
      renderer._backingHeight = Math.min(renderer._canvas.height, maxRTSize);
      renderer._backingArea = renderer._backingHeight * renderer._backingWidth;
      maxCanvasWidth = Math.max(maxCanvasWidth, renderer._backingWidth);
      maxCanvasHeight = Math.max(maxCanvasHeight, renderer._backingHeight);
      combinedCanvasArea += renderer._backingArea;
      flushingRenderers[i++] = renderer;
    }
    _pendingOffscreenRenderers.clear();
    if (combinedCanvasArea <= 0) {
      return;
    }

    // Determine an initial size for the atlas.
    let atlasInitialWidth = nextpow2(maxCanvasWidth);
    let atlasInitialHeight = nextpow2(maxCanvasHeight);
    while (atlasInitialHeight * atlasInitialWidth < combinedCanvasArea) {
      if (atlasInitialWidth <= atlasInitialHeight) {
        atlasInitialWidth *= 2;
      } else {
        atlasInitialHeight *= 2;
      }
    }
    atlasInitialWidth = Math.min(atlasInitialWidth, maxRTSize);
    atlasInitialHeight = Math.min(atlasInitialHeight, maxRTSize);

    // Sort the renders, largest canvases first. This yields more efficient atlas packing.
    flushingRenderers.sort((a, b) => {
      return b._backingArea - a._backingArea;
    });

    // Embind objects aren't freed by GC, so allocate these once and reuse them every flush.
    if (!_offscreenGL._rectanizer) {
      _offscreenGL._rectanizer = new Module["DynamicRectanizer"](maxRTSize);
      _offscreenGL._atlasTransform = new Module["Mat2D"]();
    }
    const rectanizer = _offscreenGL._rectanizer;
    const mat = _offscreenGL._atlasTransform;

    // Render the canvasas in as few atlases as possible.
    let flushStartIdx = 0;
    while (flushStartIdx < flushingRenderers.length) {
      rectanizer.reset(atlasInitialWidth, atlasInitialHeight);

      // Stuff as many canvases into the atlas as we can fit.
      let flushEndIdx = flushStartIdx;
      for (; flushEndIdx < flushingRenderers.length; ++flushEndIdx) {
        const renderer = flushingRenderers[flushEndIdx];
        let pos = rectanizer["addRect"](
          renderer._backingWidth,
          renderer._backingHeight
        );
        if (pos < 0) {
          // The atlas ran out of room. Flush.
          // (The atlas should always be big enough to fit at least one canvas.)
          console.assert(flushEndIdx > flushStartIdx);
          break;
        }
        renderer._atlasX = pos & 0xffff;
        renderer._atlasY = pos >> 16;
      }

      // Determine either:
      //
      //   * How large the atlas needs to be,
      //   * or the largest atlas dimensions we have used over the past second.
      //
      // Take whichever of those is larger and round it up to the nearest multiple of 512.
      const atlasWidth = _atlasMaxRecentWidth.push(rectanizer["drawWidth"]());
      const atlasHeight = _atlasMaxRecentHeight.push(
        rectanizer["drawHeight"]()
      );
      console.assert(atlasWidth >= rectanizer["drawWidth"]());
      console.assert(atlasHeight >= rectanizer["drawHeight"]());
      console.assert(atlasWidth <= maxRTSize);
      console.assert(atlasHeight <= maxRTSize);
      if (_offscreenGL._canvas.width != atlasWidth) {
        _offscreenGL._canvas.width = atlasWidth;
      }
      if (_offscreenGL._canvas.height != atlasHeight) {
        _offscreenGL._canvas.height = atlasHeight;
      }

      // Render the atlas.
      _offscreenGL["clear"]();
      for (let i = flushStartIdx; i < flushEndIdx; ++i) {
        const renderer = flushingRenderers[i];

        // Clip to prevent the artboard from drawing outside its bounds.
        _offscreenGL["saveClipRect"](
          renderer._atlasX,
          renderer._atlasY,
          renderer._atlasX + renderer._backingWidth,
          renderer._atlasY + renderer._backingHeight
        );

        // Transform to the artboard's location in the atlas.
        mat["xx"] = renderer._backingWidth / renderer._canvas.width;
        mat["yy"] = renderer._backingHeight / renderer._canvas.height;
        mat["xy"] = mat["yx"] = 0;
        mat["tx"] = renderer._atlasX;
        mat["ty"] = renderer._atlasY;
        _offscreenGL["transform"](mat);

        for (const lambda of renderer._drawList) {
          lambda();
        }

        _offscreenGL["restoreClipRect"]();

        renderer._drawList = [];
      }
      _offscreenGL["flush"]();

      // Copy out from the atlas back into canvases.
      for (let i = flushStartIdx; i < flushEndIdx; ++i) {
        const renderer = flushingRenderers[i];
        const ctx = renderer._ctx;
        ctx.globalCompositeOperation = "copy";
        ctx.drawImage(
          _offscreenGL._canvas,
          renderer._atlasX,
          renderer._atlasY,
          renderer._backingWidth,
          renderer._backingHeight,
          0,
          0,
          renderer._canvas.width,
          renderer._canvas.height
        );
      }

      flushStartIdx = flushEndIdx;
    }
  }

  const _animationCallbackHandler = new AnimationCallbackHandler();
  Module["requestAnimationFrame"] =
    _animationCallbackHandler.requestAnimationFrame.bind(
      _animationCallbackHandler
    );
  Module["cancelAnimationFrame"] =
    _animationCallbackHandler.cancelAnimationFrame.bind(
      _animationCallbackHandler
    );
  Module["enableFPSCounter"] = _animationCallbackHandler.enableFPSCounter.bind(
    _animationCallbackHandler
  );
  Module["disableFPSCounter"] =
    _animationCallbackHandler.disableFPSCounter.bind(_animationCallbackHandler);
  const endFrame = frameEnd(flushOffscreenRenderers);
  _animationCallbackHandler.onAfterCallbacks = endFrame;

  Module["resolveAnimationFrame"] = endFrame;

  let load = Module["load"];
  // The session fixes the file's mode at import: every resource it creates is
  // typed by the factory it came from, so out of band assets have to decode
  // through the same session (the CDN loader carries it for that reason).
  // deferDecoding decodes parts of the file the first time they're used
  // instead of at import.
  Module["load"] = function (
    bytes,
    fileAssetLoader,
    enableRiveAssetCDN = true,
    session = null,
    deferDecoding = false,
    cloudEndpoint = 0
  ) {
    const loader = new Module["FallbackFileAssetLoader"]();
    if (fileAssetLoader !== undefined) {
      loader.addLoader(fileAssetLoader);
    }
    if (enableRiveAssetCDN) {
      const cdnLoader = new Module["CDNFileAssetLoader"](session);
      loader.addLoader(cdnLoader);
    }

    return Module["startFileScripts"](
      load(bytes, loader, session ?? null, !!deferDecoding, cloudEndpoint >>> 0)
    );
  };

  const cppClear = Module["WebGL2Renderer"]["prototype"]["clear"];
  Module["WebGL2Renderer"]["prototype"]["clear"] = function () {
    GL.makeContextCurrent(this._handle);
    riveSyncRendererSize(this);
    cppClear.call(this);
  };

  // Pass the session of the deferred file this image is bound into; an image
  // decoded against any other factory is dropped when that file draws.
  // Completes at once with the image, which draws once the browser has
  // decoded it. onDecoded, if given, later hears whether the bytes were an
  // image.
  Module["decodeImage"] = function (
    bytes,
    onComplete,
    session = null,
    onDecoded = null
  ) {
    let image = Module["decodeWebGL2Image"](bytes, session ?? null);
    if (onDecoded) {
      watchImageDecode(image["imageID"](), onDecoded);
    }
    onComplete(image);
  };

  let align = Module["Renderer"]["prototype"]["align"];
  Module["Renderer"]["prototype"]["align"] = function (
    fit,
    alignment,
    frame,
    content,
    scaleFactor = 1.0
  ) {
    align.call(this, fit, alignment, frame, content, scaleFactor);
  };
};

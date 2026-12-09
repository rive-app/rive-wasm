// Both renderers end each frame here; script modules collect their heaps
// only once everything advanced, drew and flushed.
function frameEnd(flushRenderers) {
  return function () {
    flushRenderers();
    const scripting = Module["riveScripting"];
    if (scripting) {
      for (const warning of scripting["frameBoundary"]()) {
        console.warn(warning);
      }
    }
  };
}

// decodeImage() on the GPU backends completes before the browser has decoded
// the image. Its onDecoded waits here, by image id, until the bindings finish
// the decode: ok once the image has its size, or not an image. Images nobody
// waits on, such as a file's own, make finishing a no-op.
const imageDecodeWaiters = new Map();
function watchImageDecode(imageID, done) {
  imageDecodeWaiters.set(imageID, done);
}
Module["finishImageDecode"] = function (imageID, ok) {
  const done = imageDecodeWaiters.get(imageID);
  if (done) {
    imageDecodeWaiters.delete(imageID);
    // The GPU bindings pass a C++ bool as 0 or 1.
    done(!!ok);
  }
};

const sharedOnRuntimeInitialized = Module["onRuntimeInitialized"];
Module["onRuntimeInitialized"] = function () {
  // If an initialize function is already configured, execute that first.
  sharedOnRuntimeInitialized && sharedOnRuntimeInitialized();

  // The second step of loading a file: import left its wasm script modules
  // registered with the page, which instantiates them asynchronously before
  // the file starts its scripts. Builds without the wasm script backend have
  // neither piece.
  Module["startFileScripts"] = function (file) {
    const scripting = Module["riveScripting"];
    if (!file || !scripting || !file["startScripts"]) {
      return Promise.resolve(file);
    }
    return scripting["prepare"]().then(function () {
      file["startScripts"]();
      return file;
    });
  };

  // The optional session belongs to the deferred file this asset is bound
  // into; anything decoded against another factory is dropped when that file
  // draws. Null (never omitted) keeps the arity the bindings assert on.
  let decodeAudio = Module["decodeAudio"];
  Module["decodeAudio"] = function (bytes, onComplete, session = null) {
    const audio = decodeAudio(bytes, session ?? null);
    onComplete(audio);
  };

  let decodeFont = Module["decodeFont"];
  Module["decodeFont"] = function (bytes, onComplete, session = null) {
    const font = decodeFont(bytes, session ?? null);
    onComplete(font);
  };

  // Set by the JS runtime. Called whenever an asset's contents change after
  // load, so instances that stopped drawing redraw.
  function notifyAssetChange() {
    Module["onAssetChange"] && Module["onAssetChange"]();
  }

  // FileAsset.decode() is raw embind with no wrapper of its own; default the
  // session so the pre-existing 1-arg call site keeps working.
  const assetDecode = Module["FileAsset"]["prototype"]["decode"];
  Module["FileAsset"]["prototype"]["decode"] = function (bytes, session) {
    const result = assetDecode.call(this, bytes, session ?? null);
    notifyAssetChange();
    return result;
  };

  [
    ["ImageAsset", "setRenderImage"],
    ["FontAsset", "setFont"],
    ["AudioAsset", "setAudioSource"],
  ].forEach(function ([className, method]) {
    // Builds without text or audio leave those classes out.
    if (!Module[className]) {
      return;
    }
    const proto = Module[className]["prototype"];
    const set = proto[method];
    proto[method] = function (value) {
      set.call(this, value);
      notifyAssetChange();
    };
  });

  let setFallbackFontCb = Module["setFallbackFontCb"];
  if (typeof setFallbackFontCb === "function") {
    Module["setFallbackFontCallback"] = function (callback) {
      setFallbackFontCb(callback);
      // Text reshapes for the callback's fonts on its next advance.
      notifyAssetChange();
    };
  } else {
    Module["setFallbackFontCallback"] = function (callback) {
      // Text support (WITH_RIVE_TEXT) is not enabled in this build,
      // so there is no underlying fallback font callback to register.
      // This is a no-op to avoid runtime errors in non-text builds.
      console.warn(
        "Module.setFallbackFontCallback called, but text support is not enabled in this build."
      );
    };
  }

  if (typeof Module["setSystemLanguages"] !== "function") {
    // Without text support (WITH_RIVE_TEXT) nothing shapes, so there is
    // nothing for the languages to reach.
    Module["setSystemLanguages"] = function (languages) {};
  }

  const FileAssetLoader = Module.FileAssetLoader;

  Module["ptrToAsset"] = (assetAddress) => {
    let asset = Module["ptrToFileAsset"](assetAddress);
    if (asset.isImage) {
      return Module["ptrToImageAsset"](assetAddress);
    } else if (asset.isFont) {
      return Module["ptrToFontAsset"](assetAddress);
    } else if (asset.isAudio) {
      return Module["ptrToAudioAsset"](assetAddress);
    }
    return asset;
  };

  Module["CustomFileAssetLoader"] = FileAssetLoader.extend(
    "CustomFileAssetLoader",
    {
      "__construct": function ({ loadContents }) {
        this["__parent"]["__construct"].call(this);
        this._loadContents = loadContents;
      },
      "loadContents": function (assetAddress, bytes) {
        let asset = Module["ptrToAsset"](assetAddress);
        return this._loadContents(asset, bytes);
      },
    }
  );

  Module["CDNFileAssetLoader"] = FileAssetLoader.extend("CDNFileAssetLoader", {
    // Constructed by the load() wrapper with the session that imports the
    // file, so CDN hosted assets decode into the same factory as the file.
    "__construct": function (session) {
      this["__parent"]["__construct"].call(this);
      this._session = session ?? null;
    },
    "loadContents": function (assetAddress) {
      let asset = Module["ptrToAsset"](assetAddress);

      let cdnUuid = asset.cdnUuid;
      if (cdnUuid === "") {
        return false;
      }

      function httpGetAsync(theUrl, callback) {
        var xmlHttp = new XMLHttpRequest();
        xmlHttp.responseType = "arraybuffer";
        xmlHttp.onreadystatechange = function () {
          if (xmlHttp.readyState == 4 && xmlHttp.status == 200)
            callback(xmlHttp);
        };
        xmlHttp.open("GET", theUrl, true); // true for asynchronous
        xmlHttp.send(null);
      }

      const session = this._session ?? null;
      httpGetAsync(asset.cdnBaseUrl + "/" + cdnUuid, (res) => {
        asset.decode(new Uint8Array(res.response), session);
      });
      return true;
    },
  });

  Module["FallbackFileAssetLoader"] = FileAssetLoader.extend(
    "FallbackFileAssetLoader",
    {
      "__construct": function () {
        this["__parent"]["__construct"].call(this);
        this.loaders = [];
      },
      "addLoader": function (loader) {
        this.loaders.push(loader);
      },
      "loadContents": function (assetAddress, bytes) {
        for (let loader of this.loaders) {
          if (loader.loadContents(assetAddress, bytes)) {
            return true;
          }
        }
        return false;
      },
    }
  );

  let computeAlignment = Module["computeAlignment"];
  Module["computeAlignment"] = function (
    fit,
    alignment,
    frame,
    content,
    scaleFactor = 1.0
  ) {
    return computeAlignment.call(
      this,
      fit,
      alignment,
      frame,
      content,
      scaleFactor
    );
  };
};

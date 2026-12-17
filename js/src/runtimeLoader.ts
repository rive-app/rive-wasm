import * as rc from "./rive_advanced.mjs";
import * as threads from "./rive_threads.mjs";
import packageData from "package.json";

// Set by the bundler: true only in @rive-app/webgpu.
declare const RIVE_NEEDS_WEBGPU: boolean | undefined;

// Callback type when looking for a runtime instance
export type RuntimeCallback = (rive: rc.RiveCanvas) => void;

// A module with a shared memory, an atomic load and a SIMD constant.
const threadsProbe = new Uint8Array([
  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09, 0x02, 0x60, 0x00,
  0x01, 0x7f, 0x60, 0x00, 0x01, 0x7b, 0x03, 0x03, 0x02, 0x00, 0x01, 0x05, 0x04,
  0x01, 0x03, 0x01, 0x01, 0x0a, 0x1f, 0x02, 0x08, 0x00, 0x41, 0x00, 0xfe, 0x10,
  0x02, 0x00, 0x0b, 0x14, 0x00, 0xfd, 0x0c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0b,
]);

/**
 * @experimental Why {@link RuntimeLoader.threadsRefusal} says no threads.
 * `notIsolated`: the browser could isolate this context but didn't (headers,
 * framing or policy). `isolationUnsupported`: the browser can't isolate any.
 */
export type ThreadsRefusal =
  | "noThreadedBuild"
  | "threadsOff"
  | "wasmBinary"
  | "notIsolated"
  | "isolationUnsupported"
  | "noSharedMemory"
  | "noWasmThreads"
  | "loadFailed";

// Words for the refusals the loader warns about when it decides; the
// package's and host's choices stay silent.
const pageRefusalWords: Partial<Record<ThreadsRefusal, string>> = {
  notIsolated: "the page is not cross origin isolated",
  isolationUnsupported: "the page is not cross origin isolated",
  noSharedMemory: "the page cannot share memory with workers",
  noWasmThreads: "the browser cannot run wasm threads with SIMD",
};

// A page that is not isolated gets no shared memory, and the threaded build
// never loads.
function pageThreadsRefusal(): ThreadsRefusal | null {
  if (globalThis.crossOriginIsolated !== true) {
    return globalThis.crossOriginIsolated === undefined
      ? "isolationUnsupported"
      : "notIsolated";
  }
  try {
    new MessageChannel().port1.postMessage(new SharedArrayBuffer(1));
  } catch {
    return "noSharedMemory";
  }
  if (typeof WebAssembly !== "object" || !WebAssembly.validate(threadsProbe)) {
    return "noWasmThreads";
  }
  return null;
}

/**
 * @experimental Options for {@link RuntimeLoader.setScriptFetch}. Requests
 * sent from this page, or through the reference proxy page, never carry
 * cookies or other credentials, a referrer or the HTTP cache, and redirects
 * fail with "policy". A proxy page of your own decides these itself. Either
 * way, the runtime allows only https: URLs on public hosts, and checks the
 * URL a response came from against `allowedHosts`.
 */
export interface ScriptFetchOptions {
  /**
   * URL of a script fetch proxy page, hosted on a cookie-less domain, that
   * accepts this page's origin. It loads in a hidden iframe added to the
   * page's `<body>`. Requests then leave from the proxy's origin
   * under its CSP. On a cross origin isolated page, the proxy page must be
   * served with `Cross-Origin-Embedder-Policy: require-corp` and
   * `Cross-Origin-Resource-Policy: cross-origin`. Without it, requests leave
   * from this page with `fetch()`.
   */
  proxyUrl?: string;
  /**
   * Hosts scripts may fetch from: exact (`"api.example.com"`), any subdomain
   * (`"*.example.com"`, which doesn't match `"example.com"`) or any host
   * (`"*"`). Omitted is `["*"]`; empty allows none. This page's own host is
   * only allowed when named, e.g. `["*", "www.example.com"]`.
   */
  allowedHosts?: string[];
  /**
   * Largest response body a script may read whole, in bytes. 0 keeps the
   * default of 16 MiB. Such bodies are held in the runtime's memory, several
   * at once, so allow no more than the page can spare: running out can stop
   * the runtime. A body a script reads as it arrives has no limit, except
   * through a proxy page, which hands bodies over whole.
   */
  maxResponseBytes?: number;
}

/**
 * @experimental Options for {@link RuntimeLoader.setCloud}.
 */
export interface CloudOptions {
  /**
   * The Rive Cloud engine's address, such as `https://cloud.uat.rive.app`,
   * with no query, fragment or credentials.
   */
  url: string;
  /** The namespace's ID. */
  namespace: string;
  /**
   * @experimental Where a script's `Identity.signIn("rive")` sends the player
   * to sign in: Rive's authorize URL, `https://api.rive.app/oauth2/v1/auth`
   * unless this names another, such as UAT's
   * `https://api.uat.rive.app/oauth2/v1/auth`. The page leaves for it and
   * comes back with a code the runtime's next hello carries.
   */
  signInUrl?: string;
}

/**
 * @internal A copy of `options`, as plain strings, which is what the runtime
 * is given.
 */
export const cloudOptions = (options: CloudOptions): CloudOptions => ({
  url: String(options.url),
  namespace: String(options.namespace),
  ...(options.signInUrl ? { signInUrl: String(options.signInUrl) } : {}),
});

// Whole bytes that fit in a uint32; 0 keeps the runtime's default.
const responseBytesOption = (value: number | undefined): number =>
  typeof value === "number" && value > 0
    ? Math.min(Math.max(Math.floor(value), 1), 0xffffffff)
    : 0;

const hostPattern = /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)*$/;

// Warns about allowedHosts entries that never match, or match a whole
// top-level domain.
const checkAllowedHosts = (hosts: string[]): void => {
  for (const entry of hosts) {
    const given = String(entry).trim().toLowerCase();
    if (given === "*") {
      continue;
    }
    // A trailing dot names the same host, but "*." is not "*".
    const host = given.replace(/\.$/, "");
    if (!hostPattern.test(host)) {
      console.warn(
        `[Rive] allowedHosts entry "${entry}" never matches. Use a host name ` +
          `("api.example.com"), "*.example.com" or "*".`,
      );
    } else if (host.startsWith("*.") && !host.includes(".", 2)) {
      console.warn(
        `[Rive] allowedHosts entry "${entry}" allows every host under a ` +
          `top-level domain.`,
      );
    }
  }
};

// Warns about a proxy on this page's own origin, where the iframe's sandbox
// keeps nothing apart from the page.
const checkProxyUrl = (proxyUrl: string): void => {
  let origin: string;
  try {
    origin = new URL(proxyUrl, document.baseURI).origin;
  } catch {
    return;
  }
  if (origin === location.origin) {
    console.warn(
      `[Rive] proxyUrl "${proxyUrl}" is on this page's origin, so the proxy ` +
        `is not isolated from it. Host it on a separate domain.`,
    );
  }
};

// Runtime singleton; use getInstance to provide a callback that returns the
// Rive runtime
export class RuntimeLoader {
  // Singleton helpers
  private static runtime: rc.RiveCanvas;
  // Flag to indicate that loading has started/completed
  private static isLoading = false;
  // List of callbacks for the runtime that come in while loading
  private static callBackQueue: RuntimeCallback[] = [];
  // Instance of the Rive runtime
  private static rive: rc.RiveCanvas;
  // Path to the Wasm file; default path works for testing only;
  // if embedded wasm is used then this is never used.
  private static wasmURL = `https://unpkg.com/${packageData.name}@${packageData.version}/rive.wasm`;

  // Fallback WASM URL tried when the primary URL fails. Set to null to disable
  // the fallback entirely. Defaults to pulling from the jsdelivr CDN, in the
  // packages that ship one.
  private static wasmFallbackURL: string | null =
    packageData.files?.includes("rive_fallback.wasm")
      ? `https://cdn.jsdelivr.net/npm/${packageData.name}@${packageData.version}/rive_fallback.wasm`
      : null;

  private static wasmBinary: ArrayBuffer | null = null;

  // The threaded build's wasm, tried first on a page that can run it. Null
  // in packages without one, or to stay on the build without threads.
  private static wasmThreadsURL: string | null =
    typeof threads.default === "function"
      ? `https://unpkg.com/${packageData.name}@${packageData.version}/rive_threads.wasm`
      : null;

  private static triedThreads = false;
  // Null means threads run, undefined means not decided yet.
  private static threadsOutcome: ThreadsRefusal | null | undefined;

  // The parts a script's parallel call gets on the threaded build, or null
  // for the runtime's default.
  private static parallelParts: number | null = null;
  // Whether a threaded runtime replays deferred frames on a worker.
  // @rive-app/webgpu replays on the page unless the page turns it on.
  private static replayWorker = !(
    typeof RIVE_NEEDS_WEBGPU !== "undefined" && RIVE_NEEDS_WEBGPU
  );
  // Whether the WebGPU device is asked for as one a WebXR session can show.
  private static xrCompatible = false;
  private static replayCapsArrived = false;
  private static readonly replayCapsTimeoutMs = 2000;
  // Script fetch options, or null while disabled.
  private static scriptFetch: ScriptFetchOptions | null = null;
  private static warnedNoScriptFetch = false;
  // Where scripts' rive/cloud calls go, or null while they are off.
  private static cloud: CloudOptions | null = null;
  private static warnedNoCloud = false;

  // Error callbacks enqueued from .getInstance()
  private static errorCallbackQueue: ((error: Error) => void)[] = [];

  // Class is never instantiated
  private constructor() {}

  /**
   * When true, performance.mark / performance.measure entries are emitted for
   * WASM initialization.
   */
  public static enablePerfMarks: boolean = false;

  // Rejects all pending awaitInstance() promises and resets loading state so
  // the next call to getInstance() / awaitInstance() can retry with a new URL.
  private static notifyError(error: Error): void {
    RuntimeLoader.isLoading = false;
    // The retry decides again, so the answer follows the settings until then.
    if (!RuntimeLoader.triedThreads) {
      RuntimeLoader.threadsOutcome = undefined;
    }
    while (RuntimeLoader.errorCallbackQueue.length > 0) {
      RuntimeLoader.errorCallbackQueue.shift()?.(error);
    }
    RuntimeLoader.callBackQueue = [];
  }

  // The languages text without one of its own shapes and falls back with,
  // most preferred first. Null follows navigator.languages, including when
  // the browser's change. See RiveFont.setSystemLanguages.
  private static systemLanguages: readonly string[] | null = null;
  private static listeningForLanguageChange = false;

  public static setSystemLanguages(languages: readonly string[] | null): void {
    RuntimeLoader.systemLanguages = languages;
    RuntimeLoader.applySystemLanguages();
  }

  private static applySystemLanguages(): void {
    const rive = RuntimeLoader.runtime;
    if (!rive) {
      // Applied once it loads.
      return;
    }
    const languages =
      RuntimeLoader.systemLanguages ??
      (typeof navigator !== "undefined" && navigator.languages
        ? navigator.languages
        : []);
    rive.setSystemLanguages?.([...languages]);
  }

  private static loaded(rive: rc.RiveCanvas): void {
    if (RuntimeLoader.enablePerfMarks) {
      performance.mark('rive:wasm-init:end');
      performance.measure('rive:wasm-init', 'rive:wasm-init:start', 'rive:wasm-init:end');
    }
    RuntimeLoader.runtime = rive;
    RuntimeLoader.applyParallelParts();
    RuntimeLoader.applySystemLanguages();
    if (
      !RuntimeLoader.listeningForLanguageChange &&
      typeof window !== "undefined" &&
      typeof window.addEventListener === "function"
    ) {
      RuntimeLoader.listeningForLanguageChange = true;
      window.addEventListener("languagechange", () => {
        if (RuntimeLoader.systemLanguages === null) {
          RuntimeLoader.applySystemLanguages();
        }
      });
    }
    RuntimeLoader.errorCallbackQueue = [];
    // Before any callback can import a file, so its images reach the worker.
    if (RuntimeLoader.replayWorker) {
      rive.enableReplayWorker?.();
    }
    RuntimeLoader.applyScriptFetch();
    RuntimeLoader.applyCloud();
    // Fire all the callbacks
    while (RuntimeLoader.callBackQueue.length > 0) {
      RuntimeLoader.callBackQueue.shift()?.(RuntimeLoader.runtime);
    }
  }

  // @rive-app/webgpu can't run without a WebGPU adapter, so it says so before
  // downloading its wasm or starting threads.
  private static loadRuntime(): void {
    if (typeof RIVE_NEEDS_WEBGPU !== "undefined" && RIVE_NEEDS_WEBGPU) {
      RuntimeLoader.findWebGPUAdapter().then((found) => {
        if (found) {
          RuntimeLoader.loadRuntimeBuild();
        } else {
          const error = new Error(
            "Rive: this browser has no WebGPU adapter, so @rive-app/webgpu can't load. Use @rive-app/webgl2 or @rive-app/webgl2-threads here instead.",
          );
          console.error(error.message);
          RuntimeLoader.notifyError(error);
        }
      });
      return;
    }
    RuntimeLoader.loadRuntimeBuild();
  }

  private static findWebGPUAdapter(): Promise<boolean> {
    const gpu =
      typeof navigator !== "undefined"
        ? (navigator as { gpu?: { requestAdapter(): Promise<unknown> } }).gpu
        : undefined;
    if (!gpu) {
      return Promise.resolve(false);
    }
    return gpu.requestAdapter().then(
      (adapter) => !!adapter,
      () => false,
    );
  }

  // Loads the runtime, threaded once per page where it can be, and otherwise
  // without threads.
  private static loadRuntimeBuild(): void {
    if (RuntimeLoader.triedThreads) {
      RuntimeLoader.loadUnthreaded();
      return;
    }
    const refusal = RuntimeLoader.decideThreads();
    RuntimeLoader.threadsOutcome = refusal;
    const words = refusal && pageRefusalWords[refusal];
    // A package's or host's choice stays silent, and a retry decides again.
    if (refusal !== null && !words) {
      RuntimeLoader.loadUnthreaded();
      return;
    }
    RuntimeLoader.triedThreads = true;
    if (words) {
      console.warn(`Rive is running without threads: ${words}.`);
      RuntimeLoader.loadUnthreaded();
      return;
    }
    const threadsUrl = RuntimeLoader.wasmThreadsURL;
    if (RuntimeLoader.enablePerfMarks) performance.mark('rive:wasm-init:start');
    // Not a catch, which would also take a throw from a callback.
    threads.default!({
      locateFile: () => threadsUrl!,
      riveXRCompatible: RuntimeLoader.xrCompatible,
    }).then(
      RuntimeLoader.loaded,
      (error) => {
        RuntimeLoader.threadsOutcome = "loadFailed";
        console.warn(
          `Rive is running without threads: the threaded build failed to load (${error?.message ?? error}).`,
        );
        RuntimeLoader.loadUnthreaded();
      },
    );
  }

  // Shared by the loader and threadsRefusal, so the two never disagree.
  private static decideThreads(): ThreadsRefusal | null {
    // Other packages bundle an empty module here, which webpack's interop
    // hands over as an object rather than undefined.
    if (typeof threads.default !== "function") {
      return "noThreadedBuild";
    }
    if (RuntimeLoader.wasmThreadsURL === null) {
      return "threadsOff";
    }
    // A host's own binary is a build without threads.
    if (RuntimeLoader.wasmBinary !== null) {
      return "wasmBinary";
    }
    return pageThreadsRefusal();
  }

  private static loadUnthreaded(): void {
    // Capture the URL at call time so the catch closure always refers to the
    // URL this particular attempt used, even if wasmURL is mutated for a retry.
    const attemptedUrl = RuntimeLoader.wasmURL;
    const wasmBinary = RuntimeLoader.wasmBinary;
    if (RuntimeLoader.enablePerfMarks) performance.mark('rive:wasm-init:start');
    rc.default({
      // Loads Wasm bundle
      locateFile: () => attemptedUrl,
      riveXRCompatible: RuntimeLoader.xrCompatible,
      ...(wasmBinary ? { wasmBinary } : {})
    })
      .then(RuntimeLoader.loaded)
      .catch((error) => {
        // Capture specific error details
        const errorDetails = {
          message: error?.message || "Unknown error",
          type: error?.name || "Error",
          // Some browsers may provide additional WebAssembly-specific details
          wasmError:
            typeof WebAssembly !== "undefined" &&
            (error instanceof WebAssembly.CompileError ||
              error instanceof WebAssembly.RuntimeError),
          originalError: error,
        };

        // Log detailed error for debugging
        console.debug("Rive WASM load error details:", errorDetails);

        // In case the primary URL fails, or the wasm was not supported, try the
        // fallback URL (a rive_fallback.wasm compiled for older architectures).
        // The fallback can be customised or disabled via setWasmFallbackUrl().
        // TODO: (Gordon): preemptively test browser support and load the correct wasm file. Then use the fallback only if the primary fails.
        const fallbackUrl = RuntimeLoader.wasmFallbackURL;
        const alreadyOnFallback =
          fallbackUrl !== null &&
          attemptedUrl.toLowerCase() === fallbackUrl.toLowerCase();

        if (fallbackUrl !== null && !alreadyOnFallback) {
          console.warn(
            `Failed to load WASM from ${attemptedUrl} (${errorDetails.message}), trying fallback URL: ${fallbackUrl}`,
          );
          // Clear wasmBinary so the retry actually fetches via locateFile
          // instead of re-using the same (failing) in-memory binary.
          RuntimeLoader.wasmBinary = null;
          RuntimeLoader.setWasmUrl(fallbackUrl);
          RuntimeLoader.loadUnthreaded();
        } else {
          // When alreadyOnFallback is true, wasmURL has already been overwritten
          // with the fallback URL, so we can no longer recover the original
          // primary URL here. The primary URL was logged in the earlier warning.
          const triedUrls = alreadyOnFallback
            ? `the configured WASM URL or its fallback (${fallbackUrl})`
            : attemptedUrl;
          const errorMessage = [
            `Could not load Rive WASM file from ${triedUrls}.`,
            "Possible reasons:",
            "- Network connection is down",
            "- WebAssembly is not supported in this environment",
            "- The WASM file is corrupted or incompatible",
            "\nError details:",
            `- Type: ${errorDetails.type}`,
            `- Message: ${errorDetails.message}`,
            `- WebAssembly-specific error: ${errorDetails.wasmError}`,
            "\nTo resolve, you may need to:",
            "1. Check your network connection",
            "2. Set a new WASM source via RuntimeLoader.setWasmUrl()",
            "3. Call RuntimeLoader.awaitInstance() again",
          ].join("\n");

          console.error(errorMessage);
          RuntimeLoader.notifyError(new Error(errorMessage));
        }
      });
  }

  // Provides a runtime instance via a callback
  public static getInstance(callback: RuntimeCallback, onError?: (error: Error) => void): void {
    // If it's not loading, start loading runtime
    if (!RuntimeLoader.isLoading) {
      RuntimeLoader.isLoading = true;
      RuntimeLoader.loadRuntime();
    }
    if (!RuntimeLoader.runtime) {
      RuntimeLoader.callBackQueue.push(callback);
      if (onError) {
        RuntimeLoader.errorCallbackQueue.push(onError);
      }
    } else {
      callback(RuntimeLoader.runtime);
    }
  }

  // Provides a runtime instance via a promise; rejects if WASM fails to load.
  public static awaitInstance(): Promise<rc.RiveCanvas> {
    return new Promise<rc.RiveCanvas>((resolve, reject) =>
      RuntimeLoader.getInstance(resolve, reject),
    );
  }

  /**
   * @internal Resolves once the replay worker's device caps reach the page,
   * so scripts init against them. Null when there is nothing left to wait
   * for, which keeps every later instance's load synchronous.
   */
  public static awaitReplayCaps(): Promise<void> | null {
    if (RuntimeLoader.replayCapsArrived) {
      return null;
    }
    const pending = RuntimeLoader.runtime?.awaitReplayCaps?.();
    if (!pending) {
      return null;
    }
    // A worker that never answers must not hold every load back; its caps
    // then bind when the surface does, as before.
    const timeout = new Promise<void>((resolve) =>
      setTimeout(resolve, RuntimeLoader.replayCapsTimeoutMs),
    );
    return Promise.race([pending, timeout]).then(() => {
      RuntimeLoader.replayCapsArrived = true;
    });
  }

  // Manually sets the wasm url
  public static setWasmUrl(url: string): void {
    RuntimeLoader.wasmURL = url;
  }

  // Gets the current wasm url
  public static getWasmUrl(): string {
    return RuntimeLoader.wasmURL;
  }

  /**
   * Sets the URL used as a fallback when the primary WASM URL fails to load.
   * Pass `null` to disable the fallback entirely.
   *
   * Defaults to pulling from the jsdelivr CDN.
   */
  public static setWasmFallbackUrl(url: string | null): void {
    RuntimeLoader.wasmFallbackURL = url;
  }

  // Gets the current fallback wasm url (null means fallback is disabled)
  public static getWasmFallbackUrl(): string | null {
    return RuntimeLoader.wasmFallbackURL;
  }

  /**
   * Sets the URL of the threaded build's wasm, which
   * `@rive-app/webgl2-threads` and `@rive-app/webgpu` load on a cross origin
   * isolated page. Pass
   * `null` to always load the build without threads. Other packages have no
   * threaded build and ignore it.
   *
   * Defaults to pulling from the unpkg CDN.
   */
  public static setWasmThreadsUrl(url: string | null): void {
    RuntimeLoader.wasmThreadsURL = url;
  }

  // Gets the threaded build's wasm url (null means threads are off)
  public static getWasmThreadsUrl(): string | null {
    return RuntimeLoader.wasmThreadsURL;
  }

  /**
   * @experimental Why this page doesn't run the threaded build, or null when
   * it does. Before load, what the loader would do with the current settings;
   * after, what it did. Never loads or logs.
   */
  public static threadsRefusal(): ThreadsRefusal | null {
    return RuntimeLoader.threadsOutcome === undefined
      ? RuntimeLoader.decideThreads()
      : RuntimeLoader.threadsOutcome;
  }

  /**
   * Sets how many parts a script's parallel call gets on a page that runs
   * the threaded build, the page's thread and one worker thread for each
   * other part. 1 turns parallel calls off, and null leaves the runtime's
   * default of one part per core, up to 8. Set it before the first file
   * loads.
   */
  public static setParallelParts(parts: number | null): void {
    RuntimeLoader.parallelParts = parts;
    RuntimeLoader.applyParallelParts();
  }

  // Gets the parts set with setParallelParts (null means the default)
  public static getParallelParts(): number | null {
    return RuntimeLoader.parallelParts;
  }

  private static applyParallelParts(): void {
    const scripting = (
      RuntimeLoader.runtime as unknown as
        | { riveScripting?: { parallelParts?: number | null } }
        | undefined
    )?.riveScripting;
    if (scripting) {
      scripting.parallelParts = RuntimeLoader.parallelParts;
    }
  }

  /**
   * @experimental When the threaded build loads, instances with
   * `enableGPUCanvas` hand their canvas to one worker that replays every
   * instance's frames while the page records the next ones. Pass `false`
   * before the runtime loads to keep replay on the page's thread, or `true`
   * to use the worker; a single instance can opt out with
   * `useReplayWorker: false`. Pages where the browser cannot draw on a
   * transferred canvas stay on the page's thread regardless.
   *
   * True by default on `@rive-app/webgl2-threads`, false on
   * `@rive-app/webgpu`.
   */
  public static setReplayWorker(enabled: boolean): void {
    RuntimeLoader.replayWorker = enabled;
  }

  /**
   * @experimental `@rive-app/webgpu` only. Asks for a WebGPU device a WebXR
   * session can show, which `enterXR` needs. Has to be set before the runtime
   * loads, since the device is requested then. An instance or file made with
   * `xr: true` sets it, so call this only when the first one on the page is
   * made without it.
   */
  public static setXRCompatible(enabled: boolean): void {
    RuntimeLoader.xrCompatible = enabled;
  }

  // Gets whether a threaded runtime may replay on a worker
  public static getReplayWorker(): boolean {
    return RuntimeLoader.replayWorker;
  }

  /**
   * @experimental Lets scripts in Rive files call `fetch()`. Pass `true` or
   * options to enable it for every file on the page, `false` to disable it.
   * Only `@rive-app/webgl2`, `@rive-app/webgl2-threads`, and
   * `@rive-app/webgpu` have it; elsewhere this warns once and does nothing.
   *
   * Enabling it lets any script in any file this page loads send what it
   * can read to the hosts it may reach. Limit them with `allowedHosts`.
   * Scripts can't fetch this page's own host unless `allowedHosts` names it.
   *
   * Each call replaces the previous options, and any option left out goes
   * back to its default (an omitted `allowedHosts` allows every host). To
   * change one option, spread the current ones:
   *
   * ```ts
   * RuntimeLoader.setScriptFetch({
   *   ...RuntimeLoader.getScriptFetch(),
   *   maxResponseBytes: 32 * 1024 * 1024,
   * });
   * ```
   *
   * Disabled by default.
   */
  public static setScriptFetch(options: ScriptFetchOptions | boolean): void {
    if (options === true) {
      RuntimeLoader.scriptFetch = {};
    } else if (options && typeof options === "object") {
      let hosts = options.allowedHosts;
      // Anything else, such as a single host as a string, allows no host
      // rather than falling back to every host.
      if (hosts != null && !Array.isArray(hosts)) {
        console.warn(
          "[Rive] allowedHosts must be an array of host names. Scripts may " +
            "fetch from no host.",
        );
        hosts = [];
      }
      if (hosts) {
        checkAllowedHosts(hosts);
      }
      if (options.proxyUrl) {
        checkProxyUrl(options.proxyUrl);
      }
      RuntimeLoader.scriptFetch = {
        ...options,
        allowedHosts: hosts?.slice(),
      };
    } else {
      RuntimeLoader.scriptFetch = null;
    }
    RuntimeLoader.applyScriptFetch();
  }

  // Gets the script fetch options (null means disabled)
  public static getScriptFetch(): ScriptFetchOptions | null {
    const options = RuntimeLoader.scriptFetch;
    return options
      ? { ...options, allowedHosts: options.allowedHosts?.slice() }
      : null;
  }

  private static applyScriptFetch(): void {
    const runtime = RuntimeLoader.runtime;
    if (!runtime) {
      return;
    }
    const options = RuntimeLoader.scriptFetch;
    if (!runtime.configureScriptFetch) {
      if (options && !RuntimeLoader.warnedNoScriptFetch) {
        RuntimeLoader.warnedNoScriptFetch = true;
        console.warn(
          "[Rive] Script fetch is only available in @rive-app/webgl2, " +
            "@rive-app/webgl2-threads, and @rive-app/webgpu. " +
            "Scripts' fetch() stays disabled.",
        );
      }
      return;
    }
    runtime.configureScriptFetch(
      options && {
        proxyUrl: options.proxyUrl || null,
        allowedHosts: options.allowedHosts ?? null,
        maxResponseBytes: responseBytesOption(options.maxResponseBytes),
      },
    );
  }

  /**
   * @experimental Lets scripts in Rive files use `rive/cloud`, which talks to
   * a Rive Cloud namespace as this browser's player, or turns it off with
   * `null`. Scripts get no other network access from this: that is
   * {@link RuntimeLoader.setScriptFetch}. Only scripts on the page's main
   * thread can reach Cloud, and only in `@rive-app/webgl2`,
   * `@rive-app/webgl2-threads`, or `@rive-app/webgpu`; elsewhere this warns
   * once and does nothing.
   *
   * The player is a device key made on first use and kept in this origin's
   * IndexedDB, so clearing the site's data makes a new player. The page's
   * origin must be on the namespace's `web.origins` list.
   *
   * Off by default.
   */
  public static setCloud(options: CloudOptions | null): void {
    // The runtime checks both, as every host's does, and says why it refuses.
    RuntimeLoader.cloud = options ? cloudOptions(options) : null;
    RuntimeLoader.applyCloud();
  }

  /**
   * @internal Adds the endpoint a file's `cloud` option names, for that file
   * to own: the id to import it with, or 0 for the page's. Warns when the
   * runtime refuses it or has no Rive Cloud.
   */
  public static addFileCloud(
    runtime: rc.RiveCanvas,
    cloud: CloudOptions | null,
  ): number {
    if (!cloud) {
      return 0;
    }
    if (!runtime.addScriptCloud) {
      RuntimeLoader.warnNoCloud();
      return 0;
    }
    const added = runtime.addScriptCloud(cloudOptions(cloud));
    if (added.refused) {
      console.warn(
        `[Rive] cloud: ${added.refused}. This file's rive/cloud calls fail.`,
      );
    }
    return added.id;
  }

  // Gets the Cloud options (null means off)
  public static getCloud(): CloudOptions | null {
    return RuntimeLoader.cloud && { ...RuntimeLoader.cloud };
  }

  private static warnNoCloud(): void {
    if (!RuntimeLoader.warnedNoCloud) {
      RuntimeLoader.warnedNoCloud = true;
      console.warn(
        "[Rive] Rive Cloud is only available in @rive-app/webgl2, " +
          "@rive-app/webgl2-threads, and @rive-app/webgpu. " +
          "Scripts' rive/cloud calls fail.",
      );
    }
  }

  private static applyCloud(): void {
    const runtime = RuntimeLoader.runtime;
    if (!runtime) {
      return;
    }
    if (!runtime.configureScriptCloud) {
      if (RuntimeLoader.cloud) {
        RuntimeLoader.warnNoCloud();
      }
      return;
    }
    const refused = runtime.configureScriptCloud(RuntimeLoader.cloud);
    if (refused) {
      console.warn(
        `[Rive] setCloud: ${refused}. Scripts' rive/cloud calls fail.`,
      );
    }
  }

  // Manually sets the wasm binary or clears it with null
  public static setWasmBinary(value: ArrayBuffer | null): void {
    if ((value instanceof ArrayBuffer) || value === null) {
      RuntimeLoader.wasmBinary = value;
      return;
    }
    console.error("setWasmBinary expects an ArrayBuffer or null");
  }

  // Gets the current wasm build as ArrayBuffer or null
  public static getWasmBinary(): ArrayBuffer | null {
    return RuntimeLoader.wasmBinary;
  }
}

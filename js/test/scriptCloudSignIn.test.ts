// Signing in with Rive on the web: wasm/js/script_fetch.js leaves the page for
// the authorize URL with a PKCE challenge, and picks the code up when the page
// loads again, only for a sign-in this tab started. Runs the file on its own,
// with stubs for the page and none of the wasm.
import * as fs from "fs";
import * as path from "path";
import { createHash, webcrypto } from "crypto";
import { TextEncoder } from "util";

const source = fs.readFileSync(
  path.join(__dirname, "../../wasm/js/script_fetch.js"),
  "utf8",
);

const SIGN_IN_KEY = "rive-relay-sign-in";

const base64url = (bytes: Buffer): string =>
  bytes
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

const sha256 = (text: string): string =>
  base64url(createHash("sha256").update(text).digest());

// IndexedDB as script_fetch.js uses it, over `keys`.
function fakeIndexedDB(keys: Map<string, unknown>) {
  const later = (fn: () => void) => setTimeout(fn, 0);
  const request = (result?: unknown) => {
    const r: Record<string, any> = {};
    later(() => {
      r.result = result;
      r.onsuccess?.();
    });
    return r;
  };
  const db = {
    transaction: () => {
      const tx: Record<string, any> = {};
      // A write, which commits its transaction.
      const write = (value: unknown, key: string) => {
        keys.set(key, value);
        later(() => tx.oncomplete?.());
        return Object.assign(request(key), { transaction: tx });
      };
      return {
        objectStore: () => ({
          get: (key: string) => request(keys.get(key)),
          getAllKeys: () => request([...keys.keys()]),
          getAll: () => request([...keys.values()]),
          add: write,
          put: write,
        }),
      };
    },
    close: () => {},
  };
  return { open: () => request(db) };
}

async function deviceKey() {
  const pair = (await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  )) as CryptoKeyPair;
  const pub = await webcrypto.subtle.exportKey("jwk", pair.publicKey);
  return {
    privateKey: pair.privateKey,
    jwk: JSON.stringify({ kty: "EC", crv: "P-256", x: pub.x, y: pub.y }),
  };
}

// RFC 7638, as the engine computes the device's ID.
const thumbprint = (jwk: string): string => {
  const key = JSON.parse(jwk);
  return sha256(
    JSON.stringify({ crv: key.crv, kty: key.kty, x: key.x, y: key.y }),
  );
};

// Loads the file on a page at `address`, with `kept` in sessionStorage under
// the sign-in key, and `keys` as the origin's IndexedDB.
function loadPage(
  address: string,
  kept: Record<string, string> | null = null,
  keys = new Map<string, unknown>(),
) {
  const url = new URL(address);
  const storage = new Map<string, string>();
  if (kept) {
    storage.set(SIGN_IN_KEY, JSON.stringify(kept));
  }
  const sessionStorage = {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, String(value)),
    removeItem: (key: string) => storage.delete(key),
  };
  // Where the page went, and what its address bar became.
  const assigned: string[] = [];
  const replaced: string[] = [];
  const location = {
    origin: url.origin,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    assign: (to: string) => assigned.push(to),
  };
  const history = {
    state: null,
    replaceState: (_state: unknown, _title: string, to: string) =>
      replaced.push(to),
  };
  // The failures reported to the runtime, the endpoints it was given, each
  // as its strings (url, namespace, home, credential, signInUrl), and the
  // heap they were copied to.
  const failures: string[] = [];
  const endpoints: string[][] = [];
  const heap = new Map<number, string>();
  let nextPtr = 8;
  const given = (...ptrs: number[]) =>
    endpoints.push(ptrs.map((ptr) => heap.get(ptr)!));
  const Module: Record<string, any> = {
    _riveScriptCloudSignInFailed: (_done: number, why: number) =>
      failures.push(heap.get(why)!),
    _riveScriptCloudSet: (...ptrs: number[]) => (given(...ptrs), 0),
    _riveScriptCloudAdd: (...ptrs: number[]) => (given(...ptrs), 1),
    _riveScriptCloudRefusal: () => 0,
    _riveScriptFetchSetGeneral: () => {},
    _riveScriptFetchSetEnabled: () => {},
  };
  new Function(
    "Module",
    "window",
    "document",
    "location",
    "history",
    "crypto",
    "indexedDB",
    "TextEncoder",
    "lengthBytesUTF8",
    "stringToUTF8",
    "_malloc",
    "_free",
    source,
  )(
    Module,
    { sessionStorage },
    {},
    location,
    history,
    webcrypto,
    fakeIndexedDB(keys),
    TextEncoder,
    (text: string) => text.length,
    (text: string, ptr: number) => heap.set(ptr, text),
    () => (nextPtr += 8),
    (ptr: number) => heap.delete(ptr),
  );
  const cloud = Module.scriptCloud;
  // Starts a sign-in, as the runtime does with what the endpoint came with,
  // and waits for the page to leave, or for it to fail.
  const signIn = async (
    relay: string,
    namespace: string,
    provider = "rive",
    signInUrl = "",
  ) => {
    cloud.signIn(1, relay, namespace, provider, signInUrl);
    for (let i = 0; i < 200 && !assigned.length && !failures.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1));
    }
  };
  // The credential a file's endpoint at `relay` comes with, or "".
  const credentialFor = (relay: string, namespace: string) => {
    Module.addScriptCloud({ url: relay, namespace });
    return endpoints[endpoints.length - 1][3];
  };
  return {
    Module,
    cloud,
    storage,
    assigned,
    replaced,
    failures,
    endpoints,
    signIn,
    credentialFor,
  };
}

const RELAY = "https://relay.rive.app";
const KEPT = {
  state: "s1",
  code_verifier: "v1",
  redirect_uri: "https://game.rive.to/play",
  ns: "ns_play",
  engine_url: RELAY,
};

describe("signing in with Rive on the web", () => {
  test("leaves for Rive's authorize URL with a PKCE challenge and the device", async () => {
    const key = await deviceKey();
    const page = loadPage(
      "https://game.rive.to/play?level=2#top",
      null,
      new Map([["device", key]]),
    );
    await page.signIn(RELAY, "ns_play");
    expect(page.failures).toEqual([]);
    expect(page.assigned.length).toBe(1);
    const to = new URL(page.assigned[0]);
    expect(to.origin + to.pathname).toBe("https://api.rive.app/oauth2/v1/auth");
    const kept = JSON.parse(page.storage.get(SIGN_IN_KEY)!);
    expect(Object.fromEntries(to.searchParams)).toEqual({
      response_type: "code",
      client_id: "rive-relay",
      redirect_uri: "https://game.rive.to/play",
      scope: "relay:profile",
      state: kept.state,
      code_challenge: sha256(kept.code_verifier),
      code_challenge_method: "S256",
      namespace: "ns_play",
      device: thumbprint(key.jwk),
    });
    expect(kept).toEqual({
      state: kept.state,
      code_verifier: kept.code_verifier,
      redirect_uri: "https://game.rive.to/play",
      ns: "ns_play",
      engine_url: RELAY,
    });
    expect(kept.state.length).toBeGreaterThanOrEqual(22);
    expect(kept.code_verifier.length).toBeGreaterThanOrEqual(43);
  });

  test("goes where the endpoint's signInUrl says", async () => {
    const page = loadPage("https://game.rive.to/play", null, new Map());
    const uat = "https://api.uat.rive.app/oauth2/v1/auth";
    page.Module.configureScriptCloud({
      url: "https://relay.uat.rive.app",
      namespace: "ns_play",
      signInUrl: uat,
    });
    expect(page.endpoints).toEqual([
      ["https://relay.uat.rive.app", "ns_play", "", "", uat],
    ]);
    await page.signIn("https://relay.uat.rive.app", "ns_play", "rive", uat);
    const to = new URL(page.assigned[0]);
    expect(to.origin + to.pathname).toBe(
      "https://api.uat.rive.app/oauth2/v1/auth",
    );
  });

  test("signs in only with rive", async () => {
    const page = loadPage("https://game.rive.to/play");
    await page.signIn(RELAY, "ns_play", "elsewhere");
    expect(page.failures).toEqual([
      "a page signs in only with rive, not elsewhere",
    ]);
    expect(page.assigned).toEqual([]);
  });

  test("picks up the code it was sent back with, once, and clears the address", () => {
    const page = loadPage(
      "https://game.rive.to/play?level=2&code=c1&state=s1&iss=https%3A%2F%2Fapi.rive.app#top",
      KEPT,
    );
    expect(page.replaced).toEqual(["/play?level=2#top"]);
    expect(page.storage.has(SIGN_IN_KEY)).toBe(false);
    // Only for the endpoint the sign-in started from.
    expect(page.credentialFor(RELAY, "ns_other")).toBe("");
    expect(JSON.parse(page.credentialFor(RELAY, "ns_play"))).toEqual({
      provider: "rive",
      code: "c1",
      code_verifier: "v1",
      redirect_uri: "https://game.rive.to/play",
    });
    expect(page.credentialFor(RELAY, "ns_play")).toBe("");
  });

  test("picks up a refusal as the sign-in's result", () => {
    const page = loadPage(
      "https://game.rive.to/play?error=access_denied&state=s1",
      KEPT,
    );
    expect(page.replaced).toEqual(["/play"]);
    expect(JSON.parse(page.credentialFor(RELAY, "ns_play"))).toEqual({
      provider: "rive",
      error: "access_denied",
    });
  });

  test("leaves a page's own OAuth parameters alone", () => {
    const address = "https://game.rive.to/play?code=theirs&state=s1";
    for (const kept of [null, { ...KEPT, state: "another" }]) {
      const page = loadPage(address, kept);
      expect(page.replaced).toEqual([]);
      expect(page.credentialFor(RELAY, "ns_play")).toBe("");
      // A sign-in this tab started elsewhere is still waiting.
      expect(page.storage.has(SIGN_IN_KEY)).toBe(kept !== null);
    }
  });

  test("forgets the device key for one endpoint, which the others keep", async () => {
    const key = await deviceKey();
    const keys = new Map<string, unknown>([["device", key]]);
    const page = loadPage("https://game.rive.to/play", null, keys);
    page.cloud.forgetDevice(RELAY, "ns_play");
    await page.signIn(RELAY, "ns_play");
    const made = keys.get(`device ${RELAY} ns_play`) as { jwk: string };
    expect(made.jwk).not.toBe(key.jwk);
    expect(keys.get("device")).toBe(key);
    expect(new URL(page.assigned[0]).searchParams.get("device")).toBe(
      thumbprint(made.jwk),
    );
    // A later load signs in with the endpoint's own key too, and another
    // game on the origin with the origin's.
    const later = loadPage("https://game.rive.to/play", null, keys);
    await later.signIn(RELAY, "ns_play");
    expect(new URL(later.assigned[0]).searchParams.get("device")).toBe(
      thumbprint(made.jwk),
    );
    const other = loadPage("https://game.rive.to/play", null, keys);
    await other.signIn(RELAY, "ns_other");
    expect(new URL(other.assigned[0]).searchParams.get("device")).toBe(
      thumbprint(key.jwk),
    );
  });
});

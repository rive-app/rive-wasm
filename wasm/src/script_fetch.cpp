// TODO: move to runtime/

#if defined(WITH_RIVE_SCRIPTNET) && defined(__EMSCRIPTEN__)

#include "rive/scriptnet/net.hpp"

#include <emscripten.h>
#include <emscripten/threading.h>
#include <memory>
#include <string>
#include <vector>

#define EXPORT extern "C" EMSCRIPTEN_KEEPALIVE

using namespace rive;
using namespace rive::scriptnet;

// src/script_socket.cpp
void setPageSocketsEnabled(bool enabled);
// src/script_rtc.cpp
void setPageDatagramsEnabled(bool enabled);

namespace
{
// clang-format off
// js/script_fetch.js uses the UTF-8 writers.
EM_JS_DEPS(riveScriptFetch, "$UTF8ToString,$stringToUTF8,$lengthBytesUTF8,malloc,free");

// Views wasmMemory directly: memory growth detaches cached heap views.
EM_JS(int, rive_script_fetch_start, (uint32_t id, const char* url, const char* method, const char* const* headers, uint32_t headerCount, const uint8_t* body, uint32_t bodySize, uint32_t timeoutMs, uint32_t maxBodyBytes, int hostChosen), {
    var bridge = Module["scriptFetch"];
    if (!bridge || typeof fetch !== "function") {
        return 0;
    }
    var words = new Uint32Array(wasmMemory.buffer, headers, headerCount * 2);
    var list = [];
    for (var i = 0; i < headerCount; i++) {
        list.push([UTF8ToString(words[i * 2]), UTF8ToString(words[i * 2 + 1])]);
    }
    // A copy out of the shared heap, so it can be transferred.
    var bytes = bodySize === 0 ? null : new Uint8Array(wasmMemory.buffer, body, bodySize).slice().buffer;
    bridge["start"](id, UTF8ToString(url), UTF8ToString(method), list, bytes, timeoutMs, maxBodyBytes >>> 0, hostChosen !== 0);
    return 1;
});

EM_JS(void, rive_script_fetch_abort, (uint32_t id), {
    var bridge = Module["scriptFetch"];
    if (bridge) {
        bridge["abort"](id);
    }
});

// Signs with the page's device key for this endpoint, which answers
// riveScriptCloudSigned exactly once with `done`.
EM_JS(int, rive_script_cloud_sign, (void* done, const char* baseUrl, const char* namespaceId, const char* message), {
    var bridge = Module["scriptCloud"];
    if (!bridge) {
        return 0;
    }
    bridge["sign"](done, UTF8ToString(baseUrl), UTF8ToString(namespaceId), UTF8ToString(message));
    return 1;
});

// Hands the page the player's home region to keep for its next load
// (scriptnet::CloudEndpoint::homeChanged).
EM_JS(void, rive_script_cloud_home, (const char* baseUrl, const char* namespaceId, const char* homeUrl), {
    var bridge = Module["scriptCloud"];
    if (bridge) {
        bridge["homeChanged"](UTF8ToString(baseUrl), UTF8ToString(namespaceId), UTF8ToString(homeUrl));
    }
});

// Starts signing in: the page keeps its PKCE verifier and state, then leaves
// for the provider's authorize URL (Rive's when `signInUrl` is empty). `done`
// hears only of a failure, through riveScriptCloudSignInFailed; on success
// the page is gone. 0 where this thread has no page (a worker).
EM_JS(int, rive_script_cloud_sign_in, (void* done, const char* baseUrl, const char* namespaceId, const char* provider, const char* signInUrl), {
    var bridge = Module["scriptCloud"];
    if (!bridge || typeof document === "undefined") {
        return 0;
    }
    bridge["signIn"](done, UTF8ToString(baseUrl), UTF8ToString(namespaceId), UTF8ToString(provider), UTF8ToString(signInUrl));
    return 1;
});

// Forgets the page's device key for this endpoint: its next hello signs with
// a new one, and so is a new player.
EM_JS(void, rive_script_cloud_forget_device, (const char* baseUrl, const char* namespaceId), {
    var bridge = Module["scriptCloud"];
    if (bridge && typeof document !== "undefined") {
        bridge["forgetDevice"](UTF8ToString(baseUrl), UTF8ToString(namespaceId));
    }
});

EM_JS(void, rive_script_fetch_resume, (uint32_t id), {
    var bridge = Module["scriptFetch"];
    if (bridge) {
        bridge["resume"](id);
    }
});
// clang-format on

class WebProvider : public Provider
{
public:
    void start(RequestId id, const HttpRequest& request) override
    {
        // The transport lives on the page's thread; outcomes are thread-affine.
        if (!emscripten_is_main_browser_thread())
        {
            fail(id,
                 {NetErrorCode::Network,
                  "on the web, only scripts on the page's main thread can fetch"});
            return;
        }
        std::vector<const char*> headers;
        headers.reserve(request.headers.size() * 2);
        for (const HttpHeader& header : request.headers)
        {
            headers.push_back(header.name.c_str());
            headers.push_back(header.value.c_str());
        }
        if (!rive_script_fetch_start(id,
                                     request.url.c_str(),
                                     request.method.c_str(),
                                     headers.data(),
                                     (uint32_t)request.headers.size(),
                                     request.body.data(),
                                     (uint32_t)request.body.size(),
                                     request.timeoutMs,
                                     limits().maxResponseBodyBytes,
                                     request.hostChosen))
        {
            fail(id, {NetErrorCode::Disabled, "this page has no script fetch transport"});
        }
    }

    void abort(RequestId id) override { rive_script_fetch_abort(id); }

    void resume(RequestId id) override { rive_script_fetch_resume(id); }
};
} // namespace

// `meta` is the status text, final URL, then header names and values, NUL
// separated. 0 refuses the response; 1 keeps timing the body, 2 does not.
EXPORT int
riveScriptFetchRespond(uint32_t id, uint32_t status, const char* meta, uint32_t metaLength)
{
    std::vector<std::string> fields;
    size_t fieldStart = 0;
    for (size_t i = 0; i <= metaLength; i++)
    {
        if (i == metaLength || meta[i] == '\0')
        {
            fields.emplace_back(meta + fieldStart, i - fieldStart);
            fieldStart = i + 1;
        }
    }
    if (fields.size() % 2 != 0 || status > 999)
    {
        fail(id, {NetErrorCode::Network, "the script fetch transport sent a malformed response"});
        return 0;
    }
    HttpResponse response;
    response.status = (uint16_t)status;
    response.statusText =
        fields[0].empty() ? standardReasonPhrase(response.status) : std::move(fields[0]);
    response.url = std::move(fields[1]);
    for (size_t i = 2; i < fields.size(); i += 2)
    {
        response.headers.push_back({std::move(fields[i]), std::move(fields[i + 1])});
    }
    // Re-check the final URL in case a proxy page followed a redirect.
    if (!response.url.empty())
    {
        HttpRequest landed;
        landed.url = response.url;
        NetError error;
        if (!NetPolicy::check(landed, limits(), &error))
        {
            fail(id, {NetErrorCode::Policy, "a redirect was refused: " + error.message});
            return 0;
        }
    }
    return respond(id, std::move(response)) ? 1 : 2;
}

// More of the body. False when the transport is to read no more: until it is
// resumed, or at all once the request is over.
EXPORT bool riveScriptFetchReceive(uint32_t id, const uint8_t* bytes, uint32_t length)
{
    return receive(id, bytes, length);
}

EXPORT void riveScriptFetchFinish(uint32_t id) { finish(id); }

// With no code and no message, when the page had no memory for either.
EXPORT void riveScriptFetchFail(uint32_t id,
                                const char* code,
                                uint32_t codeLength,
                                const char* message,
                                uint32_t messageLength)
{
    if (code == nullptr || message == nullptr)
    {
        fail(id, {NetErrorCode::Network, "the request failed and the page is out of memory"});
        return;
    }
    fail(id, {netErrorCodeFromName(code, codeLength), std::string(message, messageLength)});
}

// A byte cap of 0 keeps the default. `hosts` holds the allowed hosts, NUL
// separated; with no bytes it allows none.
EXPORT void riveScriptFetchSetLimits(uint32_t maxResponseBytes,
                                     const char* hosts,
                                     uint32_t hostsLength)
{
    NetLimits netLimits;
    if (maxResponseBytes != 0)
    {
        netLimits.maxResponseBodyBytes = maxResponseBytes;
    }
    netLimits.allowedHosts.clear();
    size_t start = 0;
    for (size_t i = 0; hostsLength != 0 && i <= hostsLength; i++)
    {
        if (i == hostsLength || hosts[i] == '\0')
        {
            netLimits.allowedHosts.emplace_back(hosts + start, i - start);
            start = i + 1;
        }
    }
    setLimits(netLimits);
}

// An endpoint at `baseUrl` that signs with the page's device key, starting at
// `homeUrl`, the home the page kept from an earlier load, and keeping the next;
// with `credential`, what a sign-in brought back to this load, and sending
// sign-ins to `signInUrl`. Null strings are empty: the page could not copy
// them.
static CloudEndpoint pageEndpoint(const char* baseUrl,
                                  const char* namespaceId,
                                  const char* homeUrl,
                                  const char* credential,
                                  const char* signInUrl)
{
    CloudEndpoint endpoint;
    endpoint.baseUrl = baseUrl;
    endpoint.namespaceId = namespaceId;
    if (!endpoint.baseUrl.empty())
    {
        endpoint.signHello = [base = endpoint.baseUrl,
                              ns = endpoint.namespaceId](const std::string& message,
                                                         CloudEndpoint::HelloSigned done) {
            auto* waiting = new CloudEndpoint::HelloSigned(std::move(done));
            if (!rive_script_cloud_sign(waiting, base.c_str(), ns.c_str(), message.c_str()))
            {
                std::unique_ptr<CloudEndpoint::HelloSigned> owned(waiting);
                (*owned)(false, "", "");
            }
        };
        // Null when the page could not copy its kept home: none, then.
        endpoint.homeUrl = homeUrl ? homeUrl : "";
        endpoint.homeChanged = [base = endpoint.baseUrl,
                                ns = endpoint.namespaceId](const std::string& url) {
            rive_script_cloud_home(base.c_str(), ns.c_str(), url.c_str());
        };
        endpoint.credential = credential ? credential : "";
        // A redirect to the provider and back, so a sign-in reaches its hello
        // on the page's next load, with `credential`.
        endpoint.startSignIn = [base = endpoint.baseUrl,
                                ns = endpoint.namespaceId,
                                to = std::string(signInUrl ? signInUrl : "")](
                                   const std::string& provider,
                                   CloudEndpoint::SignInDone done) {
            auto* waiting = new CloudEndpoint::SignInDone(std::move(done));
            if (!rive_script_cloud_sign_in(waiting,
                                           base.c_str(),
                                           ns.c_str(),
                                           provider.c_str(),
                                           to.c_str()))
            {
                std::unique_ptr<CloudEndpoint::SignInDone> owned(waiting);
                (*owned)(false, "on the web, only scripts on the page's main thread can sign in");
            }
        };
        endpoint.forgetDevice = [base = endpoint.baseUrl, ns = endpoint.namespaceId]() {
            rive_script_cloud_forget_device(base.c_str(), ns.c_str());
        };
    }
    return endpoint;
}

// A sign-in the page could not start (no storage, no crypto, an unknown
// provider), with why. The page is still here, so its script hears.
EXPORT void riveScriptCloudSignInFailed(CloudEndpoint::SignInDone* waiting,
                                        const char* why,
                                        uint32_t whyLength)
{
    std::unique_ptr<CloudEndpoint::SignInDone> done(waiting);
    (*done)(false, why ? std::string(why, whyLength) : "the sign-in could not start");
}

// Where rive-cloud: requests go; an empty address turns them off. Null when
// the runtime took the endpoint, else why it refused it, valid until the next
// call.
EXPORT const char* riveScriptCloudSet(const char* baseUrl,
                                      const char* namespaceId,
                                      const char* homeUrl,
                                      const char* credential,
                                      const char* signInUrl)
{
    static std::string s_refusal;
    s_refusal.clear();
    return setCloudEndpoint(pageEndpoint(baseUrl, namespaceId, homeUrl, credential, signInUrl),
                            &s_refusal)
               ? nullptr
               : s_refusal.c_str();
}

// An endpoint for one file to own, as `load()`'s cloudEndpoint; why the runtime
// refused it is riveScriptCloudRefusal(), until the next call.
static std::string s_addRefusal;
EXPORT uint32_t riveScriptCloudAdd(const char* baseUrl,
                                   const char* namespaceId,
                                   const char* homeUrl,
                                   const char* credential,
                                   const char* signInUrl)
{
    s_addRefusal.clear();
    return (uint32_t)addCloudEndpoint(
        pageEndpoint(baseUrl, namespaceId, homeUrl, credential, signInUrl),
        &s_addRefusal);
}

EXPORT const char* riveScriptCloudRefusal()
{
    return s_addRefusal.empty() ? nullptr : s_addRefusal.c_str();
}

// `ok` false when the key could not sign; then the strings are not read.
EXPORT void riveScriptCloudSigned(CloudEndpoint::HelloSigned* waiting,
                                  bool ok,
                                  const char* jwk,
                                  uint32_t jwkLength,
                                  const char* signature,
                                  uint32_t signatureLength)
{
    std::unique_ptr<CloudEndpoint::HelloSigned> done(waiting);
    if (ok)
    {
        (*done)(true, std::string(jwk, jwkLength), std::string(signature, signatureLength));
    }
    else
    {
        (*done)(false, "", "");
    }
}

// Whether scripts may fetch() any URL, rather than only rive-cloud:.
EXPORT void riveScriptFetchSetGeneral(bool enabled) { setGeneralFetchEnabled(enabled); }

// Requests already started finish on the transport that started them.
EXPORT void riveScriptFetchSetEnabled(bool enabled)
{
    setPageSocketsEnabled(enabled);
    setPageDatagramsEnabled(enabled);
    if (!enabled)
    {
        setProvider(nullptr);
    }
    else if (!hasProvider())
    {
        setProvider(make_rcp<WebProvider>());
    }
}

#endif

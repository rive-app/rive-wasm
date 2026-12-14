// A script's WebRTC datagrams in the browser: the page's RTCPeerConnection,
// which js/script_rtc.js opens and drives for this file. The page's offer
// reaches the script as the datagram's signal, and the node's answer comes
// back through signal(), checked here first: every address it names must be
// one the room's endpoint may send to (cloudDatagramAllowed: loopback for a
// cloud on this machine, else a public address on port 443, as for netcode).
// The answer itself comes over the room's TLS socket, from the node. Main
// browser thread only; the page's reports come from its event loop, one at a
// time.

#if defined(WITH_RIVE_SCRIPTNET) && defined(__EMSCRIPTEN__)
#if defined(WITH_RIVE_DATAGRAM)

#include "rive/scriptnet/datagram.hpp"

#include <arpa/inet.h>
#include <emscripten.h>
#include <emscripten/threading.h>

#include <string>
#include <unordered_map>

#define EXPORT extern "C" EMSCRIPTEN_KEEPALIVE

using namespace rive::scriptnet;

namespace
{
// A datagram is dropped while more than this waits to leave.
constexpr uint32_t kBacklogBytes = 16 * 1024;

// clang-format off
EM_JS_DEPS(riveScriptRtc, "$UTF8ToString,malloc,free");

EM_JS(int, rive_script_rtc_available, (), {
    var bridge = Module["scriptRtc"];
    return bridge && bridge["available"]() ? 1 : 0;
});

// 1 when the page made the peer; its offer follows.
EM_JS(int, rive_script_rtc_open, (uint32_t id, uint32_t maxBytes), {
    return Module["scriptRtc"]["open"](id, maxBytes) ? 1 : 0;
});

EM_JS(void, rive_script_rtc_answer, (uint32_t id, const char* sdp), {
    Module["scriptRtc"]["answer"](id, UTF8ToString(sdp));
});

// A copy, as a data channel cannot send from shared memory.
EM_JS(void, rive_script_rtc_send, (uint32_t id, const uint8_t* data, uint32_t size, uint32_t backlog), {
    Module["scriptRtc"]["send"](id, new Uint8Array(wasmMemory.buffer, data, size).slice(), backlog);
});

// The page reports nothing more for `id`.
EM_JS(void, rive_script_rtc_close, (uint32_t id), {
    Module["scriptRtc"]["close"](id);
});
// clang-format on

// Whether every candidate in an answer names a UDP address the endpoint may
// send to, and there is one.
bool answerAllowed(const std::string& sdp, uint64_t cloud)
{
    // By hand, not with <sstream>: iostreams would cost the bundle ~80 KB.
    bool any = false;
    size_t at = 0;
    while (at < sdp.size())
    {
        size_t end = sdp.find('\n', at);
        if (end == std::string::npos)
        {
            end = sdp.size();
        }
        const std::string line = sdp.substr(at, end - at);
        at = end + 1;
        if (line.rfind("a=candidate:", 0) != 0)
        {
            continue;
        }
        // foundation component transport priority address port "typ" type
        std::string fields[6];
        size_t n = 0;
        size_t i = 12;
        while (n < 6)
        {
            while (i < line.size() && (line[i] == ' ' || line[i] == '\t' || line[i] == '\r'))
            {
                i++;
            }
            if (i == line.size())
            {
                break;
            }
            const size_t from = i;
            while (i < line.size() && line[i] != ' ' && line[i] != '\t' && line[i] != '\r')
            {
                i++;
            }
            fields[n++] = line.substr(from, i - from);
        }
        const std::string& transport = fields[2];
        const std::string& address = fields[4];
        uint32_t port = 0;
        bool portOk = n == 6 && !fields[5].empty() && fields[5].size() <= 5;
        for (char c : fields[5])
        {
            portOk = portOk && c >= '0' && c <= '9';
            port = port * 10 + static_cast<uint32_t>(c - '0');
        }
        uint8_t bytes[16];
        size_t length = 0;
        if (inet_pton(AF_INET, address.c_str(), bytes) == 1)
        {
            length = 4;
        }
        else if (inet_pton(AF_INET6, address.c_str(), bytes) == 1)
        {
            length = 16;
        }
        if (!portOk || (transport != "UDP" && transport != "udp") || length == 0 || port == 0 ||
            port > 65535 ||
            !cloudDatagramAllowed(cloud, bytes, length, static_cast<uint16_t>(port)))
        {
            return false;
        }
        any = true;
    }
    return any;
}

class WebRtcDatagram;

// The datagrams the page holds a peer for, so its reports find them.
std::unordered_map<uint32_t, WebRtcDatagram*>& pagePeers()
{
    static auto* peers = new std::unordered_map<uint32_t, WebRtcDatagram*>();
    return *peers;
}

class WebRtcDatagram final : public Datagram
{
public:
    static std::unique_ptr<Datagram> open(const DatagramRequest& request)
    {
        static uint32_t s_lastId = 0;
        if (request.transport != "webrtc" || !emscripten_is_main_browser_thread() ||
            !rive_script_rtc_open(s_lastId + 1, kDatagramMaxBytes))
        {
            return nullptr;
        }
        return std::unique_ptr<Datagram>(new WebRtcDatagram(++s_lastId, request.cloud));
    }

    ~WebRtcDatagram() override { close(); }

    void send(const uint8_t* data, size_t size) override
    {
        if (size <= kDatagramMaxBytes && m_inbox->state() == DatagramState::open)
        {
            rive_script_rtc_send(m_id, data, static_cast<uint32_t>(size), kBacklogBytes);
        }
    }

    // The node's answer, once.
    void signal(const uint8_t* data, size_t size) override
    {
        if (m_answered || pagePeers().count(m_id) == 0)
        {
            return;
        }
        m_answered = true;
        std::string sdp(reinterpret_cast<const char*>(data), size);
        if (sdp.find('\0') != std::string::npos || !answerAllowed(sdp, m_cloud))
        {
            end(DatagramClose::failed);
            return;
        }
        rive_script_rtc_answer(m_id, sdp.c_str());
    }

    void close() override { end(DatagramClose::closed); }

    void end(DatagramClose why)
    {
        if (pagePeers().erase(m_id) != 0)
        {
            m_inbox->closed(why);
            rive_script_rtc_close(m_id);
        }
    }

    void pageClosed(bool refused)
    {
        pagePeers().erase(m_id);
        m_inbox->closed(refused ? DatagramClose::refused : DatagramClose::failed);
    }

private:
    WebRtcDatagram(uint32_t id, uint64_t cloud) : m_id(id), m_cloud(cloud)
    {
        pagePeers()[id] = this;
    }

    const uint32_t m_id;
    const uint64_t m_cloud;
    bool m_answered = false;
};

WebRtcDatagram* findPeer(uint32_t id)
{
    auto found = pagePeers().find(id);
    return found == pagePeers().end() ? nullptr : found->second;
}
} // namespace

void setPageDatagramsEnabled(bool enabled)
{
    const bool on = enabled && rive_script_rtc_available();
    setDatagramOpener(on ? WebRtcDatagram::open : nullptr, on ? "webrtc" : "");
}

// js/script_rtc.js reports with these.

EXPORT void riveScriptRtcOffer(uint32_t id, const uint8_t* sdp, uint32_t size)
{
    WebRtcDatagram* peer = findPeer(id);
    if (peer != nullptr && !peer->inbox().signal(sdp, size))
    {
        peer->end(DatagramClose::tooBig);
    }
}

EXPORT void riveScriptRtcOpened(uint32_t id)
{
    if (WebRtcDatagram* peer = findPeer(id))
    {
        peer->inbox().opened();
    }
}

EXPORT void riveScriptRtcMessage(uint32_t id, const uint8_t* data, uint32_t size)
{
    if (WebRtcDatagram* peer = findPeer(id))
    {
        peer->inbox().received(data, size);
    }
}

// The page holds the peer no more: its connection failed or closed, or
// (`refused`) it would not take the answer.
EXPORT void riveScriptRtcClosed(uint32_t id, uint32_t refused)
{
    if (WebRtcDatagram* peer = findPeer(id))
    {
        peer->pageClosed(refused != 0);
    }
}

#else
// A build without datagrams (no --with_rive_datagram): rooms stay on their
// socket, and js/script_rtc.js is not in the bundle.
void setPageDatagramsEnabled(bool) {}
#endif
#endif

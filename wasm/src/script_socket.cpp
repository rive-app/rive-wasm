// A script's WebSocket in the browser: the page's, which js/script_socket.js
// opens and drives for this file. Main browser thread only, as the page's
// WebSocket is; its reports come from the page's event loop, one at a time.

#if defined(WITH_RIVE_SCRIPTNET) && defined(__EMSCRIPTEN__)

#include "rive/scriptnet/socket.hpp"

#include <emscripten.h>
#include <emscripten/threading.h>

#include <unordered_map>

#define EXPORT extern "C" EMSCRIPTEN_KEEPALIVE

using namespace rive::scriptnet;

namespace
{
// clang-format off
EM_JS_DEPS(riveScriptSocket, "$UTF8ToString,malloc,free");

// 1 when the page made the socket. A message larger than `maxBytes` closes it.
EM_JS(int, rive_script_socket_open, (uint32_t id, const char* url, uint32_t maxBytes), {
    var bridge = Module["scriptSocket"];
    return bridge && bridge["open"](id, UTF8ToString(url), maxBytes) ? 1 : 0;
});

// Views wasmMemory directly: memory growth detaches cached heap views. The
// message is a copy, as a WebSocket cannot send from shared memory.
EM_JS(void, rive_script_socket_send, (uint32_t id, const uint8_t* data, uint32_t size), {
    Module["scriptSocket"]["send"](id, new Uint8Array(wasmMemory.buffer, data, size).slice());
});

EM_JS(uint32_t, rive_script_socket_buffered, (uint32_t id), {
    return Module["scriptSocket"]["buffered"](id) >>> 0;
});

// The page reports nothing more for `id`.
EM_JS(void, rive_script_socket_close, (uint32_t id, uint32_t code), {
    Module["scriptSocket"]["close"](id, code);
});
// clang-format on

class WebSocketSocket;

// The sockets the page holds one for, so its reports find them.
std::unordered_map<uint32_t, WebSocketSocket*>& pageSockets()
{
    static auto* sockets = new std::unordered_map<uint32_t, WebSocketSocket*>();
    return *sockets;
}

class WebSocketSocket final : public Socket
{
public:
    static std::unique_ptr<Socket> open(const std::string& url)
    {
        static uint32_t s_lastId = 0;
        if (!emscripten_is_main_browser_thread() ||
            !rive_script_socket_open(s_lastId + 1, url.c_str(), kSocketMaxMessageBytes))
        {
            return nullptr;
        }
        return std::unique_ptr<Socket>(new WebSocketSocket(++s_lastId));
    }

    ~WebSocketSocket() override { close(kSocketCloseNormal); }

    void send(const uint8_t* data, size_t size) override
    {
        if (m_inbox->state() == SocketState::open)
        {
            rive_script_socket_send(m_id, data, static_cast<uint32_t>(size));
        }
    }

    size_t buffered() const override { return rive_script_socket_buffered(m_id); }

    void close(uint16_t code) override
    {
        if (pageSockets().erase(m_id) != 0)
        {
            m_inbox->closed(code);
            rive_script_socket_close(m_id, code);
        }
    }

    void pageClosed(uint16_t code)
    {
        pageSockets().erase(m_id);
        m_inbox->closed(code);
    }

private:
    explicit WebSocketSocket(uint32_t id) : m_id(id) { pageSockets()[id] = this; }

    const uint32_t m_id;
};

WebSocketSocket* findSocket(uint32_t id)
{
    auto found = pageSockets().find(id);
    return found == pageSockets().end() ? nullptr : found->second;
}
} // namespace

void setPageSocketsEnabled(bool enabled)
{
    setSocketOpener(enabled ? WebSocketSocket::open : nullptr);
}

// js/script_socket.js reports with these.

EXPORT void riveScriptSocketOpened(uint32_t id)
{
    if (WebSocketSocket* socket = findSocket(id))
    {
        socket->inbox().opened();
    }
}

EXPORT void riveScriptSocketMessage(uint32_t id, const uint8_t* data, uint32_t size)
{
    WebSocketSocket* socket = findSocket(id);
    if (socket != nullptr && !socket->inbox().received(data, size))
    {
        socket->close(kSocketCloseNormal);
    }
}

// The page holds the socket no more.
EXPORT void riveScriptSocketClosed(uint32_t id, uint32_t code)
{
    if (WebSocketSocket* socket = findSocket(id))
    {
        socket->pageClosed(static_cast<uint16_t>(code));
    }
}

#endif

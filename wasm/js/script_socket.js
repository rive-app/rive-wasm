// The page side of a script's socket (src/script_socket.cpp): the page's own
// WebSocket, opened for the runtime. Main thread only.
(function () {
  // The page's sockets by the runtime's id, until either side closes one.
  const sockets = new Map();

  // Tells the runtime once, unless it closed the socket first.
  function reportClosed(id, socket, code) {
    if (sockets.get(id) === socket) {
      sockets.delete(id);
      Module["_riveScriptSocketClosed"](id, code);
    }
  }

  // A page may not close with the code that says why, so only the runtime
  // hears it.
  function refuse(id, socket, code) {
    socket.close(1000);
    reportClosed(id, socket, code);
  }

  function receive(id, socket, data, maxBytes) {
    if (typeof data === "string") {
      refuse(id, socket, 1003);
      return;
    }
    const ptr = data.byteLength > maxBytes ? 0 : _malloc(data.byteLength || 1);
    if (!ptr) {
      refuse(id, socket, 1009);
      return;
    }
    // Viewed afresh: memory growth detaches cached heap views.
    new Uint8Array(wasmMemory.buffer).set(new Uint8Array(data), ptr);
    Module["_riveScriptSocketMessage"](id, ptr, data.byteLength);
    _free(ptr);
  }

  Module["scriptSocket"] = {
    // False when the browser refuses the address outright, such as a blocked
    // port.
    "open": function (id, url, maxBytes) {
      let socket;
      try {
        socket = new WebSocket(url);
      } catch (e) {
        return false;
      }
      socket.binaryType = "arraybuffer";
      sockets.set(id, socket);
      socket.onopen = function () {
        if (sockets.get(id) === socket) {
          Module["_riveScriptSocketOpened"](id);
        }
      };
      socket.onmessage = function (event) {
        if (sockets.get(id) === socket) {
          receive(id, socket, event.data, maxBytes);
        }
      };
      // A browser follows every error with a close, which has the code.
      socket.onclose = function (event) {
        reportClosed(id, socket, event.code);
      };
      return true;
    },
    "send": function (id, message) {
      const socket = sockets.get(id);
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(message);
      }
    },
    "buffered": function (id) {
      const socket = sockets.get(id);
      return socket ? socket.bufferedAmount : 0;
    },
    "close": function (id, code) {
      const socket = sockets.get(id);
      if (socket) {
        sockets.delete(id);
        socket.close(code);
      }
    },
  };
})();

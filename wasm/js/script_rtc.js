// The page side of a script's WebRTC datagrams (src/script_rtc.cpp): one
// RTCPeerConnection with one unordered data channel that never resends. The
// offer and the answer pass through the runtime as opaque text. Main thread
// only.
(function () {
  // The page's peers by the runtime's id, until either side closes one.
  const peers = new Map();

  // Forgets and closes `id`'s peer: true when it was still `peer`.
  function drop(id, peer) {
    if (!peer || peers.get(id) !== peer) return false;
    peers.delete(id);
    peer.pc.close();
    return true;
  }

  // Tells the runtime once, unless it closed the peer first.
  function reportClosed(id, peer, refused) {
    if (drop(id, peer)) Module["_riveScriptRtcClosed"](id, refused ? 1 : 0);
  }

  // Copies bytes into the runtime's memory for one call. Viewed afresh:
  // memory growth detaches cached heap views.
  function withBytes(bytes, fn) {
    const ptr = _malloc(bytes.byteLength || 1);
    if (ptr) {
      new Uint8Array(wasmMemory.buffer).set(bytes, ptr);
      fn(ptr, bytes.byteLength);
      _free(ptr);
    }
  }

  Module["scriptRtc"] = {
    "available": function () {
      return typeof RTCPeerConnection !== "undefined";
    },
    // False when the page cannot make a peer.
    "open": function (id, maxBytes) {
      let pc, dc;
      try {
        // No STUN or TURN: the node's addresses come in its answer, and it
        // learns the page's from its checks.
        pc = new RTCPeerConnection({ "iceServers": [] });
        dc = pc.createDataChannel("latest", {
          "ordered": false,
          "maxRetransmits": 0,
        });
      } catch (e) {
        if (pc) pc.close();
        return false;
      }
      dc.binaryType = "arraybuffer";
      const peer = { pc: pc, dc: dc };
      peers.set(id, peer);
      const live = () => peers.get(id) === peer;
      dc.onopen = function () {
        if (live()) Module["_riveScriptRtcOpened"](id);
      };
      dc.onmessage = function (event) {
        const data = event.data;
        if (live() && typeof data !== "string" && data.byteLength <= maxBytes) {
          withBytes(new Uint8Array(data), (ptr, size) =>
            Module["_riveScriptRtcMessage"](id, ptr, size),
          );
        }
      };
      dc.onclose = function () {
        reportClosed(id, peer, false);
      };
      // Disconnected is ICE's consent checks going unanswered for a few
      // seconds: the room falls back to its socket then, not when the
      // browser gives up on the path half a minute later.
      pc.onconnectionstatechange = function () {
        const s = pc.connectionState;
        if (s === "disconnected" || s === "failed" || s === "closed") {
          reportClosed(id, peer, false);
        }
      };
      // The offer goes at once, without the page's candidates: the node
      // answers the page's checks from wherever they come.
      pc.createOffer()
        .then((offer) => pc.setLocalDescription(offer))
        .then(function () {
          if (live()) {
            withBytes(
              new TextEncoder().encode(pc.localDescription.sdp),
              (ptr, size) => Module["_riveScriptRtcOffer"](id, ptr, size),
            );
          }
        })
        .catch(() => reportClosed(id, peer, false));
      return true;
    },
    "answer": function (id, sdp) {
      const peer = peers.get(id);
      if (peer) {
        peer.pc
          .setRemoteDescription({ "type": "answer", "sdp": sdp })
          .catch(() => reportClosed(id, peer, true));
      }
    },
    // A datagram behind a backlog is stale by the time it would leave.
    "send": function (id, bytes, backlog) {
      const peer = peers.get(id);
      if (
        peer &&
        peer.dc.readyState === "open" &&
        peer.dc.bufferedAmount <= backlog
      ) {
        try {
          peer.dc.send(bytes);
        } catch (e) {}
      }
    },
    "close": function (id) {
      drop(id, peers.get(id));
    },
  };
})();

/* Drop-in replacement for claude.ai's `room` capability, backed by our own Cloudflare Worker. */
(function () {
  const tabId = (() => { try { let v = sessionStorage.getItem('tab_id'); if (!v) { v = Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8); sessionStorage.setItem('tab_id', v); } return v; } catch (e) { return Math.random().toString(36).slice(2, 14); } })();
  function joinRoom(name) {
    return new Promise((resolve, reject) => {
      let ws, mine = {}, peers = new Map(), handlers = [], connHandlers = [], open = false, closed = false, first = true, retry = 0, snap = null;
      const fire = () => { snap = null; const s = api.peers(); handlers.forEach(h => { try { h({ peers: s, joined: [], left: [], updated: [] }); } catch (e) { console.error(e); } }); };
      const conn = v => { open = v; connHandlers.forEach(h => { try { h(v); } catch (e) {} }); };
      function connect() {
        const proto = location.protocol === 'https:' ? 'wss' : 'ws';
        ws = new WebSocket(`${proto}://${location.host}/ws/${encodeURIComponent(name)}?id=${tabId}`);
        ws.onmessage = e => {
          let m; try { m = JSON.parse(e.data); } catch (x) { return; }
          if (m.t === 'hello') {
            peers = new Map();
            (m.peers || []).forEach(p => peers.set(p.id, { v: p.v || {}, at: p.t || Date.now() }));
            if (first && m.mine && Object.keys(m.mine).length && !Object.keys(mine).length) mine = m.mine; // restore after reload
            if (Object.keys(mine).length) ws.send(JSON.stringify({ t: 'p', v: mine }));
            retry = 0; conn(true); fire();
            if (first) { first = false; resolve(api); }
          } else if (m.t === 'p') { peers.set(m.id, { v: m.v || {}, at: Date.now() }); fire(); }
          else if (m.t === 'left') { peers.delete(m.id); fire(); }
        };
        ws.onclose = ev => { conn(false); if (closed || ev.code === 4000) return; if (first && retry > 4) { reject({ code: 'upstream_error' }); return; } setTimeout(connect, Math.min(8000, 500 * 2 ** retry++)); };
        ws.onerror = () => {};
      }
      const api = {
        name,
        presence(patch) {
          mine = { ...mine, ...patch }; for (const k in mine) if (mine[k] === null) delete mine[k];
          mine = JSON.parse(JSON.stringify(mine));
          if (open) try { ws.send(JSON.stringify({ t: 'p', v: mine })); } catch (e) {}
          setTimeout(fire, 0); return Promise.resolve();
        },
        peers() {
          if (snap) return snap;
          const me = { peer: tabId, by: null, isMe: true, sameTab: true, kind: 'viewer', guest: false, presence: mine, updatedAt: Date.now() };
          snap = [me, ...[...peers].filter(([id]) => id !== tabId).map(([id, p]) => ({ peer: id, by: null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: p.v, updatedAt: p.at }))];
          return snap;
        },
        onPeers(h) { handlers.push(h); setTimeout(() => h({ peers: api.peers(), joined: api.peers(), left: [], updated: [] }), 0); return () => { handlers = handlers.filter(x => x !== h); }; },
        emit() { return Promise.resolve(); }, on() { return () => {}; },
        connected() { return open; },
        onConnection(h) { connHandlers.push(h); setTimeout(() => h(open), 0); return () => { connHandlers = connHandlers.filter(x => x !== h); }; },
        leave() { closed = true; try { ws.close(); } catch (e) {} return Promise.resolve(); }
      };
      setInterval(() => { if (open) try { ws.send('{"t":"ping"}'); } catch (e) {} }, 25000);
      connect();
    });
  }
  const room = { join: joinRoom };
  window.claude = { use: async n => (n === 'room' ? room : null) };
})();

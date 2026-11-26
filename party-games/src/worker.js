// Party games: static pages + realtime rooms (one Durable Object per room code)
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/ws\/([a-z0-9][a-z0-9_.-]{0,47})$/);
    if (m) {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('expected websocket', { status: 426 });
      const stub = env.ROOMS.get(env.ROOMS.idFromName(m[1]));
      return stub.fetch(req);
    }
    return env.ASSETS.fetch(req);
  }
};

const MAX = 8192;
export class Room {
  constructor(ctx, env) { this.ctx = ctx; }
  peers() {
    return this.ctx.getWebSockets().map(ws => ws.deserializeAttachment()).filter(a => a && a.id);
  }
  send(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch (e) {} }
  broadcast(msg, except) {
    const s = JSON.stringify(msg);
    for (const ws of this.ctx.getWebSockets()) if (ws !== except) { try { ws.send(s); } catch (e) {} }
  }
  async fetch(req) {
    const url = new URL(req.url);
    let id = (url.searchParams.get('id') || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
    if (!id) id = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    // close an older socket of the same tab (reconnect / reload)
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a && a.id === id) { try { ws.close(4000, 'replaced'); } catch (e) {} }
    }
    if (this.ctx.getWebSockets().length > 60) return new Response('room full', { status: 429 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    const saved = (await this.ctx.storage.get('p:' + id)) || {};
    server.serializeAttachment({ id, v: saved, t: Date.now() });
    this.send(server, { t: 'hello', you: id, mine: saved, peers: this.peers().filter(p => p.id !== id) });
    this.broadcast({ t: 'p', id, v: saved, at: Date.now() }, server);
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, data) {
    if (typeof data !== 'string' || data.length > MAX) return;
    let msg; try { msg = JSON.parse(data); } catch (e) { return; }
    const a = ws.deserializeAttachment(); if (!a) return;
    if (msg.t === 'p' && msg.v && typeof msg.v === 'object') {
      a.v = msg.v; a.t = Date.now(); ws.serializeAttachment(a);
      await this.ctx.storage.put('p:' + a.id, a.v);
      this.broadcast({ t: 'p', id: a.id, v: a.v, at: a.t }, ws);
    } else if (msg.t === 'ping') this.send(ws, { t: 'pong' });
  }
  async webSocketClose(ws) { this.gone(ws); }
  async webSocketError(ws) { this.gone(ws); }
  gone(ws) {
    const a = ws.deserializeAttachment();
    if (!a) return;
    const still = this.ctx.getWebSockets().some(o => o !== ws && o.deserializeAttachment()?.id === a.id);
    if (!still) this.broadcast({ t: 'left', id: a.id }, ws);
  }
}

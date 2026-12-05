// Cloudflare Workers adapter (KV storage). NOT yet run on real Cloudflare: only against a fake KV in Node.
import core from './core.js';
import fontB64 from './font-b64.js';
let FONT = null;
const font = () => { if (!FONT) { const bin = atob(fontB64); FONT = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) FONT[i] = bin.charCodeAt(i); } return FONT; };
export default {
  async fetch(req, env) {
    const kv = env.QLS_KV;
    const store = {
      get: async k => { const v = await kv.get(k); return v ? JSON.parse(v) : null; },
      put: async (k, v, ttl) => { await kv.put(k, JSON.stringify(v), ttl ? { expirationTtl: Math.max(60, ttl) } : undefined); },
    };
    const ip = req.headers.get('cf-connecting-ip') || '?';
    return core.handle(req, store, { ip, font });
  },
};

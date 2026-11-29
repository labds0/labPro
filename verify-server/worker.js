// Cloudflare Workers adapter (KV storage). UNTESTED on real Cloudflare: see README.md.
const core = require('./core');
module.exports = {
  async fetch(req, env) {
    const kv = env.LABPRO_KV;
    const store = {
      get: async k => { const v = await kv.get(k); return v ? JSON.parse(v) : null; },
      put: async (k, v) => { await kv.put(k, JSON.stringify(v)); },
    };
    const ip = req.headers.get('cf-connecting-ip') || '?';
    return core.handle(req, store, { ip, font: () => null });
  },
};

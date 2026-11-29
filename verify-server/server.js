// Local / self-hosted Node adapter (JSON file storage). Usage: node server.js --init "Lab name"   (registers a lab, prints its API key once)
//                                                           node server.js                      (starts the service)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const core = require('./core');
const PORT = +process.env.PORT || 8787, HOST = process.env.HOST || '127.0.0.1', DBF = process.env.QV_DB || path.join(__dirname, 'data.json'), TRUST_PROXY = process.env.TRUST_PROXY === '1';
let db = {};
try { db = JSON.parse(fs.readFileSync(DBF, 'utf8')); } catch (e) {}
let pending = false;
const persist = () => { if (pending) return; pending = true; setImmediate(() => { pending = false; const t = DBF + '.tmp'; fs.writeFileSync(t, JSON.stringify(db)); fs.renameSync(t, DBF); }); };
const store = { get: async k => db[k] || null, put: async (k, v) => { db[k] = v; persist(); } };
if (process.argv[2] === '--init') {
  const name = (process.argv[3] || 'Laboratory').slice(0, 120), key = 'lk_' + crypto.randomBytes(24).toString('hex'), id = crypto.randomBytes(6).toString('hex');
  core.sha(key).then(h => { db['k:' + h] = { id, name }; db['l:' + id] = db['l:' + id] || { name, profile: null }; fs.writeFileSync(DBF, JSON.stringify(db)); console.log('Lab registered: ' + name + '\nAPI key (shown once; enter it in LabPro > Settings > Online verification):\n' + key); });
} else {
  const font = () => { try { return fs.readFileSync(path.join(__dirname, 'Cairo.woff2')); } catch (e) { return null; } };
  http.createServer(async (rq, rs) => {
    try {
      const chunks = []; let n = 0;
      for await (const c of rq) { n += c.length; if (n > 70000) { rs.writeHead(413); return rs.end(); } chunks.push(c); }
      const ip = (TRUST_PROXY && String(rq.headers['x-forwarded-for'] || '').split(',')[0].trim()) || rq.socket.remoteAddress || '?';
      const req = new Request('http://x' + rq.url, { method: rq.method, headers: rq.headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(rq.method) ? undefined : Buffer.concat(chunks) });
      const r = await core.handle(req, store, { ip, font });
      const h = {}; r.headers.forEach((v, k) => { h[k] = v; });
      rs.writeHead(r.status, h); rs.end(Buffer.from(await r.arrayBuffer()));
    } catch (e) { rs.writeHead(500); rs.end(); }
  }).listen(PORT, HOST, () => console.log('LabPro verification service on http://' + HOST + ':' + PORT));
}

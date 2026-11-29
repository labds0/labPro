// Network helper for the optional online verification service (runs in the Electron main process, not the page).
const http = require('http'), https = require('https'), { URL } = require('url');
function post(base, key, path, body, method) {
  return new Promise(res => {
    try {
      const u = new URL(String(base).replace(/\/+$/, '') + path);
      const local = /^(localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(u.hostname);
      if (!(u.protocol === 'https:' || (u.protocol === 'http:' && local))) return res({ ok: false, err: 'https_required' });
      const data = body ? Buffer.from(JSON.stringify(body)) : null;
      const lib = u.protocol === 'https:' ? https : http;
      const r = lib.request(u, { method: method || 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Content-Length': data ? data.length : 0 }, timeout: 10000 }, resp => {
        let b = '';
        resp.on('data', d => { b += d; if (b.length > 100000) r.destroy(); });
        resp.on('end', () => { let j = null; try { j = JSON.parse(b); } catch (e) {} res({ ok: resp.statusCode >= 200 && resp.statusCode < 300, status: resp.statusCode, body: j }); });
      });
      r.on('timeout', () => r.destroy(new Error('timeout')));
      r.on('error', e => res({ ok: false, err: String(e.message || e) }));
      if (data) r.write(data);
      r.end();
    } catch (e) { res({ ok: false, err: String(e) }); }
  });
}
module.exports = { post };

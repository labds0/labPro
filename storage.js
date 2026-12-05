// QLS storage: SQLite (node:sqlite, single file qls.db, WAL) with automatic fallback to an atomic JSON file (qls-data.json).
const fs = require('fs');
const path = require('path');
let SQL = null; try { SQL = require('node:sqlite'); } catch (e) { SQL = null; }
const COLL = ['tests', 'patients', 'visits', 'doctors', 'expenses', 'stock', 'audit'];
const dayStr = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const okObj = o => o && Array.isArray(o.visits) && Array.isArray(o.tests);

function createStore(DIR, opts) {
  opts = opts || {};
  const F = n => path.join(DIR, n);
  fs.mkdirSync(F('backups'), { recursive: true });
  let engine = (SQL && !opts.forceJson) ? 'sqlite' : 'json';
  let db = null, cache = null;   // cache: coll -> Map(id -> "ord|json")
  let lastErr = null;

  // ---------- helpers
  function listBackups() {
    try { return fs.readdirSync(F('backups')).filter(n => /^qls-.*\.(db|json)$/.test(n)).map(n => { const s = fs.statSync(F('backups/' + n)); return { name: n, mtime: s.mtimeMs, size: s.size }; }).sort((a, b) => b.mtime - a.mtime); } catch (e) { return []; }
  }
  function prune() {
    const daily = listBackups().filter(b => /^qls-\d{4}-\d\d-\d\d\.(db|json)$/.test(b.name));
    daily.slice(30).forEach(b => { try { fs.unlinkSync(F('backups/' + b.name)); } catch (e) {} });
  }

  // ---------- SQLite engine
  function openDb(file) {
    const d = new SQL.DatabaseSync(file);
    d.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA foreign_keys=OFF;');
    d.exec('CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT NOT NULL)');
    COLL.forEach(c => d.exec(`CREATE TABLE IF NOT EXISTS ${c}(id TEXT PRIMARY KEY, ord INTEGER NOT NULL, j TEXT NOT NULL${c === 'visits' ? ', vdate TEXT, pid TEXT' : ''}${c === 'patients' ? ', pname TEXT' : ''})`));
    d.exec('CREATE INDEX IF NOT EXISTS ix_visits_date ON visits(vdate); CREATE INDEX IF NOT EXISTS ix_visits_pid ON visits(pid); CREATE INDEX IF NOT EXISTS ix_patients_name ON patients(pname)');
    return d;
  }
  const integrityOk = d => { try { const r = d.prepare('PRAGMA integrity_check').all(); return r.length === 1 && Object.values(r[0])[0] === 'ok'; } catch (e) { return false; } };
  function readDb(d) {
    const o = {};
    d.prepare('SELECT k,v FROM meta').all().forEach(r => { o[r.k] = JSON.parse(r.v); });
    COLL.forEach(c => { o[c] = d.prepare(`SELECT j FROM ${c} ORDER BY ord`).all().map(r => JSON.parse(r.j)); });
    return o;
  }
  function buildCache(d) {
    cache = {};
    COLL.forEach(c => { const m = new Map(); d.prepare(`SELECT id,ord,j FROM ${c}`).all().forEach(r => m.set(r.id, r.ord + '|' + r.j)); cache[c] = m; });
  }
  function writeObj(d, o) {
    const up = {};
    COLL.forEach(c => { up[c] = d.prepare(c === 'visits' ? 'INSERT OR REPLACE INTO visits(id,ord,j,vdate,pid) VALUES(?,?,?,?,?)' : c === 'patients' ? 'INSERT OR REPLACE INTO patients(id,ord,j,pname) VALUES(?,?,?,?)' : `INSERT OR REPLACE INTO ${c}(id,ord,j) VALUES(?,?,?)`); });
    const mp = d.prepare('INSERT OR REPLACE INTO meta(k,v) VALUES(?,?)');
    d.exec('BEGIN IMMEDIATE');
    try {
      Object.keys(o).forEach(k => { if (COLL.indexOf(k) < 0) mp.run(k, JSON.stringify(o[k])); });
      COLL.forEach(c => {
        const arr = o[c] || [], seen = new Set(), m = cache[c];
        arr.forEach((x, i) => {
          if (!x || x.id === undefined) throw new Error('record without id in ' + c);
          const id = String(x.id); seen.add(id);
          const j = JSON.stringify(x), sig = i + '|' + j;
          if (m.get(id) !== sig) {
            if (c === 'visits') up[c].run(id, i, j, x.date || null, x.pid || null);
            else if (c === 'patients') up[c].run(id, i, j, x.name || null);
            else up[c].run(id, i, j);
            m.set(id, sig);
          }
        });
        for (const id of Array.from(m.keys())) if (!seen.has(id)) { d.prepare(`DELETE FROM ${c} WHERE id=?`).run(id); m.delete(id); }
      });
      d.exec('COMMIT');
    } catch (e) { try { d.exec('ROLLBACK'); } catch (x) {} buildCache(d); throw e; }
  }
  function backupDb(dest) {   // consistent snapshot of the live db
    const tmp = dest + '.tmp'; try { fs.unlinkSync(tmp); } catch (e) {}
    db.exec(`VACUUM INTO '${tmp.replace(/'/g, "''")}'`);
    try { fs.unlinkSync(dest); } catch (e) {}
    fs.renameSync(tmp, dest);
  }
  function dbFromBackup(name) {
    const p = F('backups/' + name);
    if (/\.json$/.test(name)) { try { const o = JSON.parse(fs.readFileSync(p, 'utf8')); return okObj(o) ? o : null; } catch (e) { return null; } }
    let d = null;
    try { d = new SQL.DatabaseSync(p, { readOnly: true }); if (!integrityOk(d)) return null; const o = readDb(d); return okObj(o) ? o : null; } catch (e) { return null; } finally { try { d && d.close(); } catch (e) {} }
  }

  // ---------- JSON engine (fallback)
  function jsonValid(p) { try { const o = JSON.parse(fs.readFileSync(p, 'utf8')); return okObj(o) ? o : null; } catch (e) { return null; } }
  function jsonWrite(str) {
    const tmp = F('qls-data.json.tmp'); const fd = fs.openSync(tmp, 'w'); try { fs.writeSync(fd, str); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    if (jsonValid(F('qls-data.json'))) { try { fs.copyFileSync(F('qls-data.json'), F('qls-data.prev.json')); } catch (e) {} }
    fs.renameSync(tmp, F('qls-data.json'));
  }

  // ---------- public
  function load() {
    let recovered = null, obj = null;
    if (engine === 'sqlite') {
      try {
        const dbFile = F('qls.db'); const existed = fs.existsSync(dbFile);
        if (existed) { try { db = openDb(dbFile); if (!integrityOk(db)) throw new Error('integrity'); obj = readDb(db); } catch (e) { try { db && db.close(); } catch (x) {} db = null; obj = null; try { fs.renameSync(dbFile, F('qls.corrupt-' + Date.now() + '.db')); } catch (x) {} ['-wal', '-shm'].forEach(s => { try { fs.unlinkSync(dbFile + s); } catch (x) {} }); } }
        if (!obj) {
          const list = listBackups(); let src = null;
          if (existed) for (const b of list) { const o = dbFromBackup(b.name); if (o) { obj = o; recovered = b.name; break; } }
          if (!obj) { const o = jsonValid(F('qls-data.json')) || jsonValid(F('qls-data.prev.json')); if (o) { obj = o; src = 'migrated from qls-data.json'; } }
        }
        if (!db) { db = openDb(dbFile); }
        buildCache(db);
        if (obj && (recovered || !existed)) writeObj(db, obj);
        if (!obj) return { data: null, recovered: null, dir: DIR, engine };
        obj = readDb(db);
        return { data: JSON.stringify(obj), recovered, dir: DIR, engine };
      } catch (e) { lastErr = String(e); engine = 'json'; try { db && db.close(); } catch (x) {} db = null; }
    }
    let o = jsonValid(F('qls-data.json'));
    if (!o) { const cands = [F('qls-data.prev.json'), ...listBackups().filter(b => /\.json$/.test(b.name)).map(b => F('backups/' + b.name))]; for (const p of cands) { o = jsonValid(p); if (o) { recovered = path.basename(p); try { jsonWrite(JSON.stringify(o)); } catch (e) {} break; } } }
    return { data: o ? JSON.stringify(o) : null, recovered, dir: DIR, engine };
  }
  function dailyBackup(force) {
    const dest = F('backups/qls-' + dayStr() + (engine === 'sqlite' ? '.db' : '.json'));
    let stale = true; try { stale = Date.now() - fs.statSync(dest).mtimeMs > 30 * 60 * 1000; } catch (e) {}
    if (!force && !stale) return;
    if (engine === 'sqlite') backupDb(dest); else { fs.copyFileSync(F('qls-data.json'), dest + '.tmp'); fs.renameSync(dest + '.tmp', dest); }
    prune();
  }
  function save(str) {
    try {
      if (typeof str !== 'string' || str.length < 3) throw new Error('bad data');
      const o = JSON.parse(str); if (!okObj(o)) throw new Error('invalid structure');
      if (engine === 'sqlite') writeObj(db, o); else jsonWrite(str);
      try { dailyBackup(false); } catch (e) { lastErr = 'backup: ' + e.message; }
      return { ok: true, at: Date.now() };
    } catch (e) { lastErr = String(e.message || e); return { ok: false, err: lastErr }; }
  }
  function readBackup(name) { if (!/^qls-[\w.-]+\.(db|json)$/.test(name)) return null; const o = dbFromBackup(name); return o ? JSON.stringify(o) : null; }
  function safetyCopy() { try { const n = 'qls-before-restore-' + Date.now(); if (engine === 'sqlite') backupDb(F('backups/' + n + '.db')); else fs.copyFileSync(F('qls-data.json'), F('backups/' + n + '.json')); return true; } catch (e) { return false; } }
  function info() { return { dir: DIR, engine, backups: listBackups(), err: lastErr }; }
  function close() { try { db && db.close(); } catch (e) {} db = null; }
  return { load, save, dailyBackup, readBackup, safetyCopy, info, close, listBackups, get engine() { return engine; } };
}
module.exports = { createStore };

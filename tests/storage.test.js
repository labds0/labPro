// QLS data-layer tests (storage.js): save/load, validation, backups, corruption recovery, retention.
// Runs every scenario on the JSON engine, and on SQLite too when node:sqlite exists (Node 22.13+ / Electron 35).
// Run: node --test tests/storage.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path');
const { createStore } = require('../storage');

let HAS_SQLITE = false; try { require('node:sqlite'); HAS_SQLITE = true; } catch (e) {}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'qls-st-'));
const sample = () => ({
  tests: [{ id: 't1', name: 'CBC' }, { id: 't2', name: 'Glucose Fasting' }],
  patients: [{ id: 'p1', name: 'أحمد محمد', age: 40 }, { id: 'p2', name: 'Sara' }],
  visits: [{ id: 'v1', pid: 'p1', date: '2026-12-14', items: [{ name: 'Potassium', res: '4.1' }] }, { id: 'v2', pid: 'p2', date: '2026-12-15' }],
  doctors: [], expenses: [], stock: [], audit: [],
  settings: { lab: 'معمل تجريبي' }
});
const S = o => JSON.stringify(o);
const same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));

for (const engine of ['json', 'sqlite']) {
  const opts = engine === 'json' ? { forceJson: true } : {};
  // T(name, fn) or T(name, {skip}, fn). The engine-wide skip (no node:sqlite) always wins over a per-test one.
  const T = (name, a, b) => {
    const fn = b || a, o = b ? a : {};
    const skip = engine === 'sqlite' && !HAS_SQLITE ? 'node:sqlite not available' : (o.skip || false);
    test(`[${engine}] ${name}`, { skip }, fn);
  };
  const open = dir => { const s = createStore(dir, opts); assert.equal(s.engine, engine); return s; };

  T('empty folder loads as "no data"', () => {
    const st = open(tmp()); const r = st.load(); assert.equal(r.data, null); st.close();
  });

  T('save then load returns the same data (Arabic text included)', () => {
    const d = tmp(), st = open(d); st.load();
    assert.equal(st.save(S(sample())).ok, true);
    same(JSON.parse(st.load().data), sample()); st.close();
  });

  T('data survives closing and reopening the program', () => {
    const d = tmp(); let st = open(d); st.load(); st.save(S(sample())); st.close();
    st = open(d); same(JSON.parse(st.load().data), sample()); st.close();
  });

  T('removing and editing records is persisted', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    const o = sample(); o.visits = o.visits.filter(v => v.id != 'v1'); o.patients[0].name = 'أحمد علي';
    assert.equal(st.save(S(o)).ok, true); st.close();
    const st2 = open(d); same(JSON.parse(st2.load().data), o); st2.close();
  });

  T('invalid saves are refused and the stored data stays intact', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    for (const bad of ['', 'x', '{', '{"visits":[]}', '{"tests":[],"visits":"no"}', 'null']) assert.equal(st.save(bad).ok, false, bad);
    assert.equal(st.save(undefined).ok, false);
    same(JSON.parse(st.load().data), sample()); st.close();
  });

  T('a record without id is refused (nothing half-written)', { skip: engine == 'json' ? 'JSON engine does not index records' : false }, () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    const o = sample(); o.visits.push({ pid: 'p1' });
    assert.equal(st.save(S(o)).ok, false);
    same(JSON.parse(st.load().data), sample()); st.close();
  });

  T('first save creates a daily backup that can be read back', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    const b = st.listBackups(); assert.ok(b.length >= 1);
    same(JSON.parse(st.readBackup(b[0].name)), sample()); st.close();
  });

  T('readBackup refuses path tricks and foreign names', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    for (const n of ['../qls.db', '..\\x.json', 'evil.db', 'qls-../../x.db', '', null]) assert.equal(st.readBackup(n), null, String(n));
    st.close();
  });

  T('backup retention keeps the newest 30 daily files', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    const ext = engine == 'sqlite' ? 'db' : 'json';
    for (let i = 1; i <= 35; i++) {
      const f = path.join(d, 'backups', `qls-2020-01-${String(i).padStart(2, '0')}.${ext}`); fs.writeFileSync(f, '{}');
      const t = new Date(2020, 0, i); fs.utimesSync(f, t, t);
    }
    st.dailyBackup(true);
    const daily = st.listBackups().filter(b => /^qls-\d{4}-\d\d-\d\d\./.test(b.name));
    assert.equal(daily.length, 30);
    const today = new Date(), nm = `qls-${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}.${ext}`;
    assert.ok(daily.some(b => b.name == nm), "today's backup must never be pruned");
    st.close();
  });

  T('a corrupted main file is recovered from the latest good backup', () => {
    const d = tmp(); let st = open(d); st.load(); st.save(S(sample())); st.close();
    fs.writeFileSync(path.join(d, engine == 'sqlite' ? 'qls.db' : 'qls-data.json'), 'garbage, not a database');
    if (engine == 'json') for (const n of ['qls-data.prev.json']) try { fs.unlinkSync(path.join(d, n)); } catch (e) {}
    st = open(d); const r = st.load();
    assert.ok(r.recovered, 'recovered must name the backup that was used');
    same(JSON.parse(r.data), sample()); st.close();
  });

  T('after recovery the program keeps working (saves again)', () => {
    const d = tmp(); let st = open(d); st.load(); st.save(S(sample())); st.close();
    fs.writeFileSync(path.join(d, engine == 'sqlite' ? 'qls.db' : 'qls-data.json'), '###');
    st = open(d); st.load();
    const o = sample(); o.patients.push({ id: 'p3', name: 'جديد' });
    assert.equal(st.save(S(o)).ok, true); st.close();
    st = open(d); same(JSON.parse(st.load().data), o); st.close();
  });

  T('a corrupted file is kept aside, not deleted', { skip: engine == 'json' ? 'only the SQLite engine moves the bad file' : false }, () => {
    const d = tmp(); let st = open(d); st.load(); st.save(S(sample())); st.close();
    fs.writeFileSync(path.join(d, 'qls.db'), 'garbage'); st = open(d); st.load(); st.close();
    assert.ok(fs.readdirSync(d).some(n => /^qls\.corrupt-\d+\.db/.test(n)));
  });

  T('safetyCopy writes a "before restore" file into backups', () => {
    const d = tmp(), st = open(d); st.load(); st.save(S(sample()));
    assert.equal(st.safetyCopy(), true);
    assert.ok(st.listBackups().some(b => /^qls-before-restore-/.test(b.name))); st.close();
  });
}

test('SQLite engine migrates an existing qls-data.json on first run', { skip: HAS_SQLITE ? false : 'node:sqlite not available' }, () => {
  const d = tmp(); fs.writeFileSync(path.join(d, 'qls-data.json'), S(sample()));
  const st = createStore(d); const r = st.load();
  assert.equal(st.engine, 'sqlite'); same(JSON.parse(r.data), sample()); st.close();
});

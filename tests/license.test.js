// QLS licence tests (license.js): format checks, Ed25519 signature rules, tamper detection, sealed storage.
// The real private key is never needed: signatures are made with a throw-away test key passed to verifySig(o, pub).
// Run: node --test tests/license.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path');
const LIC = require('../license');

const kp = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const raw = publicKey.export({ format: 'der', type: 'spki' }).slice(-32);
  return { pub: raw.toString('base64'), priv: privateKey };
};
const KEY = kp(), OTHER = kp();
const DEV = 'ABCD-EFGH-JKMN-PQRS-TVWX-YZ01';
const sign = (o, k = KEY) => Object.assign({}, o, { sig: crypto.sign(null, Buffer.from(LIC.payload(o)), k.priv).toString('base64') });
const v1 = (extra = {}) => sign(Object.assign({ v: 1, dev: DEV, type: 'perm', exp: '', issued: '2026-12-01' }, extra));
const v2 = (lab = { n: 'معمل النور', d: 'د. أحمد', a: 'القاهرة', m: '01000000000' }, extra = {}) => sign(Object.assign({ v: 2, dev: DEV, type: 'perm', exp: '', issued: '2026-12-01', lab }, extra));

test('built-in public keys are valid 32-byte Ed25519 keys', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'license.js'), 'utf8');
  for (const name of ['PUB', 'PUB2']) {
    const m = src.match(new RegExp("const " + name + " = '([^']*)'")); assert.ok(m, name);
    assert.equal(Buffer.from(m[1], 'base64').length, 32, name);
  }
});

// ---------- signatures
test('a correctly signed v1 licence verifies', () => assert.equal(LIC.verifySig(v1(), KEY.pub), true));
test('a correctly signed v2 licence (with lab data) verifies', () => assert.equal(LIC.verifySig(v2(), KEY.pub), true));
test('signature made with another key is refused', () => assert.equal(LIC.verifySig(v1(), OTHER.pub), false));
test('changing any signed field breaks the signature (dev, type, exp, issued)', () => {
  const o = v1();
  for (const [k, v] of [['dev', 'ZZZZ-EFGH-JKMN-PQRS-TVWX-YZ01'], ['type', 'emg'], ['exp', '2099-01-01'], ['issued', '2020-01-01']])
    assert.equal(LIC.verifySig(Object.assign({}, o, { [k]: v }), KEY.pub), false, k);
});
test('v2: the lab name, doctor, address and mobile are covered by the signature', () => {
  const o = v2();
  for (const k of ['n', 'd', 'a', 'm']) assert.equal(LIC.verifySig(Object.assign({}, o, { lab: Object.assign({}, o.lab, { [k]: o.lab[k] + 'x' }) }), KEY.pub), false, k);
});
test('v1 and v2 payloads are domain-separated (a v1 signature cannot pass as v2)', () => {
  const o = v1(); assert.equal(LIC.verifySig(Object.assign({}, o, { v: 2, lab: { n: 'x', d: '', a: '', m: '' } }), KEY.pub), false);
});
test('malformed or missing signature fails closed (no exception)', () => {
  const o = v1();
  for (const sig of ['', 'not base64 !!', null, undefined, Buffer.alloc(64).toString('base64')]) assert.equal(LIC.verifySig(Object.assign({}, o, { sig }), KEY.pub), false);
  assert.equal(LIC.verifySig(o, 'AAAA'), false, 'malformed public key');
});

// ---------- parsing
test('parseLic accepts a valid v1 and v2 file', () => {
  assert.equal(LIC.parseLic(JSON.stringify(v1())).v, 1);
  const p = LIC.parseLic(JSON.stringify(v2())); assert.equal(p.v, 2); assert.equal(p.lab.n, 'معمل النور');
});
test('parseLic rejects garbage, wrong shapes and bad device codes', () => {
  for (const t of ['', 'not json', '[]', 'null', '{}', JSON.stringify({ v: 1, dev: DEV, type: 'perm' }) /* no sig */,
    JSON.stringify(Object.assign({}, v1(), { v: 3 })), JSON.stringify(Object.assign({}, v1(), { type: 'forever' })),
    JSON.stringify(Object.assign({}, v1(), { dev: 'abcd-efgh' })), JSON.stringify(Object.assign({}, v1(), { dev: 'ABCD-EFGH-JKMN-PQRS-TVWX' }))])
    assert.equal(LIC.parseLic(t), null, t.slice(0, 40));
});
test('parseLic v2 requires a lab name and refuses silently trimmed/truncated lab strings', () => {
  assert.equal(LIC.parseLic(JSON.stringify(v2({ n: '', d: '', a: '', m: '' }))), null);
  assert.equal(LIC.parseLic(JSON.stringify(v2({ n: ' معمل ', d: '', a: '', m: '' }))), null, 'padded name would not match the signed text');
  assert.equal(LIC.parseLic(JSON.stringify(v2({ n: 'x'.repeat(121), d: '', a: '', m: '' }))), null, 'over-long name');
  assert.equal(LIC.parseLic(JSON.stringify(Object.assign({}, v2(), { lab: null }))), null);
});

// ---------- sealed storage bound to the machine code
test('seal/unseal round trip, and a different machine code cannot open it', () => {
  const lic = v1(), blob = LIC.seal(DEV, lic);
  assert.equal(LIC.unseal(DEV, blob).sig, lic.sig);
  assert.equal(LIC.unseal('AAAA-AAAA-AAAA-AAAA-AAAA-AAAA', blob), null);
});
test('a tampered sealed blob is rejected (AES-GCM authentication)', () => {
  const blob = LIC.seal(DEV, v1()), b = Buffer.from(blob.replace(/^v1:/, ''), 'base64'); b[b.length - 1] ^= 1;
  assert.equal(LIC.unseal(DEV, 'v1:' + b.toString('base64')), null);
  assert.equal(LIC.unseal(DEV, 'v1:'), null); assert.equal(LIC.unseal(DEV, ''), null); assert.equal(LIC.unseal(DEV, null), null);
});

// ---------- the gate itself (built-in public keys: a licence signed with our test key must NOT be accepted)
const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'qls-lic-'));
test('check(): no licence file means not activated', () => {
  const st = LIC.check(dir()); assert.equal(st.ok, false); assert.equal(st.reason, 'unlicensed');
});
test('machine(): code format is stable and well-formed', () => {
  const a = LIC.machine(), b = LIC.machine();
  assert.match(a.code, /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){5}$/); assert.equal(a.code, b.code);
});
test('activate(): refuses a licence signed with an unknown key, a bad file, and writes nothing', () => {
  const d = dir(), m = LIC.machine();
  const forged = JSON.stringify(sign({ v: 1, dev: m.code, type: 'perm', exp: '', issued: '2026-12-01' }));
  assert.equal(LIC.activate(d, forged).reason, 'badsig');
  assert.equal(LIC.activate(d, 'garbage').reason, 'badfile');
  assert.equal(fs.existsSync(LIC.licFile(d)), false, 'no license.dat may be created on failure');
});
test('check(): a hand-made license.dat sealed with a forged licence is refused', () => {
  const d = dir(), m = LIC.machine();
  fs.writeFileSync(LIC.licFile(d), LIC.seal(m.code, sign({ v: 1, dev: m.code, type: 'perm', exp: '', issued: '2026-12-01' })));
  assert.equal(LIC.check(d).ok, false); assert.equal(LIC.check(d).reason, 'badsig');
});

// ---------- misc
test('leftText formats days/hours and minutes, empty when expired', () => {
  assert.equal(LIC.leftText(0), ''); assert.equal(LIC.leftText(-5), '');
  assert.match(LIC.leftText(26 * 3600000), /^1 يوم/); assert.match(LIC.leftText(90 * 60000), /^1 ساعة/);
});

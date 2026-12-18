// QLS licence: machine code bound to CPU + motherboard + system disk, activated by a signed .lic file.
// No server. The private key lives only in the keygen, never in this app.
const crypto = require('crypto'), fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');

const PUB = '5sD6oPRpUTSZVOsJ92sI8oYbe72gJ25/GLOPe5/9cdo=';   // v1 licences: Ed25519 public key (raw 32 bytes), unchanged
// v2 licences (QLS2, lab data signed inside): their own public key. Empty = no v2 key set yet, so v2 licences are refused (v1 is not affected).
const PUB2 = 'qw4WCWOz4aTXm/xGWc6OA/Wtk6+5vAWVzXYFFZXPunQ=';   // rotated 2026-12-19: the old key's matching private key was lost, so every v2 licence must be re-issued with the new keygen private key
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const JUNK = /^(|none|n\/a|na|unknown|default string|to be filled by o\.e\.m\.|0+|system serial number|base board serial number|123456789|not applicable|serial)$/i;

const norm = s => String(s || '').replace(/[\s\-_.]/g, '').toUpperCase();
function ps(cmd) {
  try { return execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', cmd], { timeout: 12000, windowsHide: true }).toString('utf8').trim(); }
  catch (e) { return ''; }
}
function readParts() {
  if (process.platform !== 'win32') {
    // Not shipped for other systems: this only lets the flow be exercised off Windows.
    const h = os.hostname();
    return { cpu: norm('DEVCPU' + h.length + os.arch()), board: norm('DEVBRD' + h.length), disk: norm('DEVDSK' + h.length * 3), vm: false, win: false };
  }
  const cpu = norm(ps('(Get-CimInstance Win32_Processor | Select-Object -First 1 -ExpandProperty ProcessorId)'));
  const board = norm(ps('(Get-CimInstance Win32_BaseBoard | Select-Object -First 1 -ExpandProperty SerialNumber)'));
  const disk = norm(ps('(Get-CimInstance Win32_DiskDrive | Where-Object {$_.Index -eq 0} | Select-Object -First 1 -ExpandProperty SerialNumber)'));
  const mm = ps('$c=Get-CimInstance Win32_ComputerSystem; $c.Manufacturer+"|"+$c.Model');
  const vm = /virtualbox|vmware|virtual machine|qemu|hyper-?v|xen|parallels|bochs|kvm/i.test(String(mm || ''));
  return { cpu: JUNK.test(cpu) ? '' : cpu, board: JUNK.test(board) ? '' : board, disk: JUNK.test(disk) ? '' : disk, vm, win: true };
}
function machine() {
  let p = readParts(), tries = 0;
  while ((!p.cpu || !p.board || !p.disk) && tries < 2) { p = readParts(); tries++; }   // unreadable part: retry, never a lockout
  const raw = [p.cpu || '?', p.board || '?', p.disk || '?'].join('|');
  const h = crypto.createHash('sha256').update('qls1|' + raw).digest();
  let code = '';
  for (let i = 0; i < 24; i++) code += B32[h[i] % 32];
  return { code: code.replace(/(.{4})(?=.)/g, '$1-'), parts: (p.cpu ? 1 : 0) + (p.board ? 1 : 0) + (p.disk ? 1 : 0), vm: p.vm, win: p.win };
}
const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// Lab data (name, doctor, address, mobile) is part of the signed payload in v2, serialised in this fixed key order.
const labJson = l => JSON.stringify({ n: l.n, d: l.d, a: l.a, m: l.m });
const payload = o => o.v === 2
  ? ['QLS2', o.dev, o.type, o.exp || '', o.issued || '', b64u(Buffer.from(labJson(o.lab), 'utf8'))].join('|')
  : ['QLS1', o.dev, o.type, o.exp || '', o.issued || ''].join('|');
function verifySig(o, pub) {
  try {
    const usePub = pub || (o && o.v === 2 ? PUB2 : PUB);
    if (!usePub || Buffer.from(usePub, 'base64').length !== 32) return false;   // fail closed on a missing or malformed key
    const der = Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), Buffer.from(usePub, 'base64')]);
    const key = crypto.createPublicKey({ key: der, format: 'der', type: 'spki' });
    return crypto.verify(null, Buffer.from(payload(o)), key, Buffer.from(String(o.sig || ''), 'base64'));
  } catch (e) { return false; }
}
function parseLic(text) {
  try {
    const o = JSON.parse(String(text || ''));
    if (!o || typeof o !== 'object' || !o.dev || !o.sig) return null;
    if (o.v !== 1 && o.v !== 2) return null;
    if (o.type !== 'perm' && o.type !== 'emg') return null;
    if (!/^[0-9A-Z]{4}(-[0-9A-Z]{4}){5}$/.test(String(o.dev))) return null;
    const out = { v: o.v, dev: String(o.dev), type: o.type, exp: String(o.exp || ''), issued: String(o.issued || ''), sig: String(o.sig) };
    if (o.v === 2) {
      const l = o.lab;
      if (!l || typeof l !== 'object') return null;
      const f = (x, max) => (typeof x === 'string' ? x.trim() : '').slice(0, max);
      const lab = { n: f(l.n, 120), d: f(l.d, 120), a: f(l.a, 200), m: f(l.m, 40) };
      if (!lab.n) return null;   // the lab name is required in v2
      // the signature covers the exact strings that were signed: reject silent trimming/truncation
      if (lab.n !== l.n || lab.d !== (l.d || '') || lab.a !== (l.a || '') || lab.m !== (l.m || '')) return null;
      out.lab = lab;
    }
    return out;
  } catch (e) { return null; }
}
function encKey(mc) { return crypto.createHash('sha256').update('qls-lic-v1|' + mc).digest(); }
function seal(mc, lic) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', encKey(mc), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(lic), 'utf8'), c.final()]);
  return 'v1:' + Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64');
}
function unseal(mc, blob) {
  try {
    const b = Buffer.from(String(blob || '').replace(/^v1:/, ''), 'base64');
    const d = crypto.createDecipheriv('aes-256-gcm', encKey(mc), b.slice(0, 12));
    d.setAuthTag(b.slice(12, 28));
    return JSON.parse(Buffer.concat([d.update(b.slice(28)), d.final()]).toString('utf8'));
  } catch (e) { return null; }
}
const licFile = dir => path.join(dir, 'license.dat');

// Full check: returns a state object used by main.js and the activation window.
function check(dir) {
  const m = machine();
  const st = { ok: false, reason: 'none', dev: m.code, parts: m.parts, vm: m.vm, win: m.win, type: '', exp: '', leftMs: 0, file: licFile(dir) };
  if (!m.parts) { st.reason = 'noread'; st.ok = true; st.grace = true; return st; }   // fingerprint unreadable: never lock a paying customer out
  let lic = null;
  try { lic = unseal(m.code, fs.readFileSync(licFile(dir), 'utf8')); } catch (e) { lic = null; }
  if (!lic) { st.reason = 'unlicensed'; return st; }
  if (!verifySig(lic)) { st.reason = 'badsig'; return st; }
  if (lic.dev !== m.code) { st.reason = 'otherdevice'; st.licDev = lic.dev; return st; }
  st.type = lic.type; st.exp = lic.exp || ''; st.issued = lic.issued || ''; st.v = lic.v; st.lab = lic.lab || null;
  if (lic.type === 'emg') {
    const t = Date.parse(lic.exp);
    st.leftMs = isFinite(t) ? t - Date.now() : -1;
    if (!(st.leftMs > 0)) { st.reason = 'expired'; return st; }
  }
  st.ok = true; st.reason = 'ok';
  return st;
}
// Activate from a .lic file: writes the sealed copy and returns the new state.
function activate(dir, licText) {
  const m = machine(), lic = parseLic(licText);
  if (!lic) return { ok: false, reason: 'badfile', dev: m.code, parts: m.parts, vm: m.vm };
  if (!verifySig(lic)) return { ok: false, reason: 'badsig', dev: m.code, parts: m.parts, vm: m.vm };
  if (lic.dev !== m.code) return { ok: false, reason: 'otherdevice', dev: m.code, parts: m.parts, vm: m.vm, licDev: lic.dev };
  if (lic.type === 'emg') {
    const t = Date.parse(lic.exp);
    if (!(t > Date.now())) return { ok: false, reason: 'expired', dev: m.code, parts: m.parts, vm: m.vm };
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(licFile(dir), seal(m.code, lic));
  return check(dir);
}
function leftText(ms) {
  if (!(ms > 0)) return '';
  const h = Math.floor(ms / 3600000), d = Math.floor(h / 24);
  if (d >= 1) return d + ' يوم و' + (h % 24) + ' ساعة';
  return h + ' ساعة و' + Math.floor((ms % 3600000) / 60000) + ' دقيقة';
}

// Readable hardware description for the activation window. Display only: never used for the machine code.
function hardware() {
  const ram = Math.round(os.totalmem() / 1073741824) + ' GB';
  if (process.platform !== 'win32') {
    return { host: os.hostname(), os: os.version() || (os.type() + ' ' + os.release()), cpu: '', cpuName: '', board: '', diskModel: '', diskSerial: '', diskGB: '', disks: '', ram, vm: false, win: false };
  }
  const raw = ps('$p=Get-CimInstance Win32_Processor|Select-Object -First 1; $b=Get-CimInstance Win32_BaseBoard|Select-Object -First 1; $d=Get-CimInstance Win32_DiskDrive|Where-Object {$_.Index -eq 0}|Select-Object -First 1; $c=Get-CimInstance Win32_ComputerSystem; @([string]$p.ProcessorId,[string]$p.Name,[string]$b.SerialNumber,[string]$d.Model,[string]$d.SerialNumber,[string]$d.Size,[string](Get-CimInstance Win32_DiskDrive|Measure-Object).Count,([string]$c.Manufacturer+" / "+[string]$c.Model)) -join "~"');
  const a = String(raw || '').split('~').map(x => String(x || '').trim());
  const gb = Number(a[5]) > 0 ? Math.round(Number(a[5]) / 1073741824) + ' GB' : '';
  return { host: os.hostname(), os: os.version() || ('Windows ' + os.release()), cpu: a[0] || '', cpuName: a[1] || '', board: a[2] || '', diskModel: a[3] || '', diskSerial: a[4] || '', diskGB: gb, disks: a[6] || '', ram, vm: /virtualbox|vmware|virtual machine|qemu|hyper-?v|xen|parallels|bochs|kvm/i.test(a[7] || ''), win: true };
}
module.exports = { machine, hardware, check, activate, parseLic, verifySig, seal, unseal, leftText, licFile, payload, labJson };

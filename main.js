const { app, BrowserWindow, Menu, ipcMain, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { createStore } = require('./storage');
const LIC = require('./license');
// QLS: settings live in %APPDATA%\QLS. Any old LabPro folder on the machine is left alone and never read.
try { app.setPath('userData', path.join(app.getPath('appData'), 'QLS')); } catch (e) {}

if (!app.requestSingleInstanceLock()) { app.quit(); }   // two copies writing one database could corrupt it

let DIR = null, win = null, store = null;
const cfgFile = () => path.join(app.getPath('userData'), 'config.json');
function readCfg() { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')); } catch (e) { return {}; } }
function writeCfg(c) { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c)); } catch (e) {} }
function tryDir(d) { try { fs.mkdirSync(path.join(d, 'backups'), { recursive: true }); fs.accessSync(d, fs.constants.W_OK); return true; } catch (e) { return false; } }
function pickDir() {
  const c = readCfg();
  if (c.dir && tryDir(c.dir)) return c.dir;          // an explicit choice always wins
  // Windows default: D:\QLS when a D: drive exists and is writable (fallback: Documents, then userData)
  if (process.platform === 'win32' && !c.dir && !c.noD) {
    const d = 'D:\\QLS';
    if (fs.existsSync('D:\\') && tryDir(d)) { writeCfg(Object.assign(readCfg(), { dir: d })); return d; }
  }
  const docDir = path.join(app.getPath('documents'), 'QLS-Data');
  for (const d of [docDir, path.join(app.getPath('userData'), 'data')]) if (tryDir(d)) return d;
  throw new Error('no writable data folder');
}
function create() {
  if (!DIR) DIR = pickDir(); if (!store) store = createStore(DIR);
  const wa = require('electron').screen.getPrimaryDisplay().workArea;
  win = new BrowserWindow({
    x: wa.x, y: wa.y, width: wa.width, height: wa.height, title: 'QLS', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true }
  });
  Menu.setApplicationMenu(null);
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.control && i.shift && i.key.toLowerCase() === 'i') win.webContents.toggleDevTools(); });
  win.once('ready-to-show', () => { try { win.maximize(); } catch (e) {} win.show(); });
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  // Windows: keyboard focus can stay lost after native dialogs or when the window is re-activated. Always hand it back to the page.
  win.on('focus', () => { try { win.webContents.focus(); } catch (e) {} });
  win.webContents.on('did-finish-load', () => { try { win.webContents.focus(); } catch (e) {} });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}
ipcMain.on('lp-load', e => { try { e.returnValue = store.load(); } catch (err) { e.returnValue = { data: null, recovered: null, dir: DIR, err: String(err) }; } });
ipcMain.handle('lp-save', (e, s) => store.save(s));
ipcMain.on('lp-save-sync', (e, s) => { e.returnValue = store.save(s); });
ipcMain.handle('lp-info', () => store.info());
// QLS: publish the semen panel limits for the CASA program (schema qls.semenpanel/1).
// Atomic: write panel.json.tmp in the same folder, fsync, then rename over panel.json - never a partial file.
const casaFile = () => path.join(DIR, 'casa', 'panel.json');
ipcMain.handle('lp-casa-read', () => { try { return fs.readFileSync(casaFile(), 'utf8'); } catch (e) { return null; } });
ipcMain.handle('lp-casa-write', (e, txt) => {
  try {
    if (!DIR) return { ok: false, err: 'no_dir' };
    const f = casaFile(), t = f + '.tmp';
    fs.mkdirSync(path.dirname(f), { recursive: true });
    const fd = fs.openSync(t, 'w');
    try { fs.writeSync(fd, String(txt)); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    fs.renameSync(t, f);
    return { ok: true, path: f };
  } catch (err) { return { ok: false, err: String(err) }; }
});
// QLS: never blur() the window to "refocus" it. On Windows blur() deactivates the active window, and with no other
// window to hand focus to it drops behind to the taskbar - that is the "program minimizes after save" report.
// Restore/show/focus only; a no-op when the window is already in front.
ipcMain.on('lp-refocus', () => { if (!win) return; try { if (win.isMinimized()) win.restore(); if (!win.isVisible()) win.show(); win.focus(); win.webContents.focus(); } catch (e) {} });
ipcMain.handle('lp-open-url', async (e, u) => { try { if (!/^(https:\/\/wa\.me\/\d{8,15}\?text=[A-Za-z0-9%._~!*'()-]{0,4000}|mailto:[A-Za-z0-9._%+@-]{3,200}\?subject=[A-Za-z0-9%._~!*'()-]{0,600}&body=[A-Za-z0-9%._~!*'()-]{0,6000}|sms:\+\d{8,15}\?body=[A-Za-z0-9%._~!*'()-]{0,2000})$/.test(String(u))) return { ok: false }; await shell.openExternal(String(u)); return { ok: true }; } catch (err) { return { ok: false }; } });
ipcMain.handle('lp-qv-post', (e, base, key, p, body, method) => { if (typeof p !== 'string' || !/^\/api\/v1\/(report|profile|ping)$/.test(p)) return { ok: false, err: 'bad_path' }; return require('./qvnet').post(String(base), String(key), p, body, method === 'GET' ? 'GET' : 'POST'); });
ipcMain.handle('lp-open', () => shell.openPath(DIR));
ipcMain.handle('lp-backup-now', () => { try { store.dailyBackup(true); return { ok: true }; } catch (e) { return { ok: false, err: String(e) }; } });
ipcMain.handle('lp-read-backup', (e, n) => store.readBackup(n));
ipcMain.on('lp-quit', () => { try { store.close(); } catch (e) {} app.quit(); });
ipcMain.handle('lp-safety-copy', () => store.safetyCopy());
ipcMain.handle('lp-choose-dir', async () => {
  const r = await dialog.showOpenDialog(win, { properties: ['openDirectory', 'createDirectory'] });
  if (r.canceled || !r.filePaths[0]) return { ok: false };
  const nd = r.filePaths[0];
  try {
    fs.mkdirSync(path.join(nd, 'backups'), { recursive: true });
    const cur = store.load().data;           // carry current data into the new folder (only if it has none)
    const ns = createStore(nd); const had = ns.load().data;
    if (!had && cur) ns.save(cur);
    ns.close(); store.close();
    writeCfg(Object.assign(readCfg(), { dir: nd }));
    DIR = nd; store = createStore(nd);
    return { ok: true, dir: nd };
  } catch (e) { return { ok: false, err: String(e) }; }
});
ipcMain.handle('lp-printers', async () => { try { return (await win.webContents.getPrintersAsync()).map(p => ({ name: p.name, def: !!p.isDefault })); } catch (e) { return []; } });
ipcMain.handle('lp-pick-dir', async () => { const r = await dialog.showOpenDialog(win, { properties: ['openDirectory', 'createDirectory'] }); return (r.canceled || !r.filePaths[0]) ? { ok: false } : { ok: true, dir: r.filePaths[0] }; });
ipcMain.handle('lp-print-to', async (e, html, printer, purp) => {
  let w = null, tmp = null;
  try {
    tmp = path.join(app.getPath('temp'), 'qls-p-' + Date.now() + '.html'); fs.writeFileSync(tmp, String(html));
    w = new BrowserWindow({ show: false, focusable: false, skipTaskbar: true, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
    await w.loadFile(tmp); await new Promise(r2 => setTimeout(r2, 400));
    const po = Object.assign({ silent: true, deviceName: String(printer), printBackground: true }, (purp === 'rep' || purp === 'card' || purp === 'env') ? { pageSize: 'A4' } : {});
    return await new Promise(res => w.webContents.print(po, (ok, why) => res(ok ? { ok: true } : { ok: false, err: String(why || '') })));
  } catch (err) { return { ok: false, err: String(err) }; }
  finally { setTimeout(() => { try { w && w.destroy(); } catch (e) {} try { tmp && fs.unlinkSync(tmp); } catch (e) {} }, 3000); }
});
ipcMain.handle('lp-save-pdf', async (e, html, job) => {
  let w = null, tmp = null;
  try {
    const name = String((job && job.name) || 'Report.pdf').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
    let r;
    if (job && job.dir && !process.env.QLS_PDF_TEST) {
      fs.mkdirSync(job.dir, { recursive: true });
      let fp = path.join(job.dir, name), n = 1; const base = fp.replace(/\.pdf$/i, '');
      while (fs.existsSync(fp)) { n++; fp = base + ' ' + n + '.pdf'; }
      r = { filePath: fp };
    } else r = process.env.QLS_PDF_TEST ? { filePath: process.env.QLS_PDF_TEST } : await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('documents'), name), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
    if (r.canceled || !r.filePath) return { ok: false };
    tmp = path.join(app.getPath('temp'), 'qls-' + Date.now() + '.html');
    fs.writeFileSync(tmp, String(html));
    w = new BrowserWindow({ show: false, focusable: false, skipTaskbar: true, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
    await w.loadFile(tmp);
    await new Promise(r2 => setTimeout(r2, 400));
    const pdf = await w.webContents.printToPDF({ printBackground: true, pageSize: 'A4', preferCSSPageSize: true });
    fs.writeFileSync(r.filePath, pdf);
    return { ok: true, path: r.filePath };
  } catch (err) { return { ok: false, err: String(err) }; }
  finally { try { w && w.destroy(); } catch (e) {} try { tmp && fs.unlinkSync(tmp); } catch (e) {} try { if (win) { if (win.isMinimized()) win.restore(); win.focus(); win.webContents.focus(); } } catch (e) {} }
});
// ---- real PDF bytes for the patient page (same printToPDF as lp-save-pdf, returned as base64, never written to disk)
ipcMain.handle('lp-pdf-bytes', async (e, html) => {
  let w, tmp;
  try {
    tmp = path.join(app.getPath('temp'), 'qls-pb-' + Date.now() + '.html');
    fs.writeFileSync(tmp, String(html));
    w = new BrowserWindow({ show: false, focusable: false, skipTaskbar: true, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
    await w.loadFile(tmp);
    await new Promise(r2 => setTimeout(r2, 400));
    const pdf = await w.webContents.printToPDF({ printBackground: true, pageSize: 'A4', preferCSSPageSize: true });
    if (!pdf || pdf.length < 5 || pdf.slice(0, 5).toString('latin1') !== '%PDF-') return { ok: false, err: 'not_pdf' };
    if (pdf.length > 2.5 * 1024 * 1024) return { ok: false, err: 'too_big' };
    return { ok: true, b64: pdf.toString('base64'), size: pdf.length };
  } catch (err) { return { ok: false, err: String(err) }; }
  finally { try { w && w.destroy(); } catch (e) {} try { tmp && fs.unlinkSync(tmp); } catch (e) {} }
});
// ---- auto-update (installer build only; GitHub Releases, provider in package.json > build.publish). Any failure or no internet = silent.
let autoUpdater = null; try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
function setupUpdates(){
  if(!autoUpdater||!app.isPackaged || process.env.PORTABLE_EXECUTABLE_DIR) return;   // installer builds only
  autoUpdater.autoDownload=false; autoUpdater.autoInstallOnAppQuit=false;
  autoUpdater.on('update-available', async i=>{
    const r=await dialog.showMessageBox(win,{type:'info',buttons:['تنزيل','لاحقاً'],defaultId:0,cancelId:1,title:'QLS',message:'يوجد تحديث جديد ('+i.version+')',detail:'اضغط تنزيل. بياناتك محفوظة ولن تتأثر.'});
    if(r.response===0) autoUpdater.downloadUpdate();
  });
  autoUpdater.on('download-progress',p=>{try{win.setProgressBar(p.percent/100)}catch(e){}});
  autoUpdater.on('update-downloaded', async ()=>{
    try{win.setProgressBar(-1)}catch(e){}
    const r=await dialog.showMessageBox(win,{type:'info',buttons:['إعادة التشغيل والتحديث','لاحقاً'],defaultId:0,cancelId:1,title:'QLS',message:'تم تنزيل التحديث'});
    if(r.response===0){ try{store.close()}catch(e){}; autoUpdater.quitAndInstall(true, true); }
  });
  autoUpdater.on('error',()=>{});   // no internet / any error: silent
  setTimeout(()=>autoUpdater.checkForUpdates().catch(()=>{}),4000);
}


// ---- activation (licence) ----
let LICST = null, actWin = null;
function licArg(argv) { const a = (argv || process.argv || []).slice(1); return a.find(x => /\.lic$/i.test(String(x))) || ''; }
function openActivation(st) {
  LICST = st;
  if (actWin) { try { actWin.webContents.send('act-state', st); } catch (e) {} try { actWin.focus(); } catch (e) {} return actWin; }
  actWin = new BrowserWindow({ width: 640, height: 560, useContentSize: true, show: false, title: 'QLS', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, resizable: true,
    webPreferences: { preload: path.join(__dirname, 'preload-act.js'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  actWin.loadFile(path.join(__dirname, 'src', 'activate.html'));
  actWin.once('ready-to-show', () => { try { actWin.show(); actWin.focus(); } catch (e) {} });
  actWin.on('closed', () => { actWin = null; });
  return actWin;
}
function afterActivate(st) {
  LICST = st;
  if (!st || !st.ok) { openActivation(st || { ok: false, reason: 'unlicensed', dev: '', parts: 3 }); return false; }
  try { if (actWin) { const w = actWin; actWin = null; setTimeout(() => { try { w.destroy(); } catch (e) {} }, 1200); } } catch (e) {}
  if (!win) { try { create(); setupUpdates(); } catch (e) {} }
  return true;
}
function activateFrom(file) {
  let st;
  try { st = LIC.activate(DIR, fs.readFileSync(String(file), 'utf8')); }
  catch (e) { st = { ok: false, reason: 'badfile', dev: (LICST || {}).dev || '', parts: 3, vm: false }; }
  if (st && st.ok) {
    if (win) { try { dialog.showMessageBox(win, { type: 'info', title: 'QLS', message: 'تم تفعيل البرنامج على الجهاز ده.' }); } catch (e) {} }
    afterActivate(st);
  } else { openActivation(st); }
  return st;
}
function boot() {
  let st;
  try { if (!DIR) DIR = pickDir(); st = LIC.check(DIR); }
  catch (e) { st = { ok: true, reason: 'noread', dev: '', parts: 0, vm: false, grace: true }; }   // unreadable fingerprint: never lock a paying customer out
  const f = licArg(process.argv);
  if (f) { try { st = LIC.activate(DIR, fs.readFileSync(f, 'utf8')); } catch (e) {} }
  LICST = st;
  if (st.ok) { try { store = createStore(DIR); } catch (e) {} create(); setupUpdates(); }
  else openActivation(st);
}
/* version is the only place a release number is written: the build stamp is derived from it
   plus the release date (released 2026-12-12 + 1.0.24 -> 2026.12.12-24), so the two can never disagree. */
function qlsBuild(v, rel) { const d = String(rel || '').slice(0, 10).replace(/-/g, '.'); const n = String(v || '').split('.')[2]; return (d && n) ? (d + '-' + n) : ''; }
function appMeta() { try { const p = require('./package.json'); const v = String(p.version || ''), rel = String((p.qls || {}).released || ''); return { version: v, released: rel, build: qlsBuild(v, rel) }; } catch (e) { return { version: '', released: '', build: '' }; } }
ipcMain.handle('lic-info', () => { const m = appMeta(); return LICST ? { ok: !!LICST.ok, type: LICST.type || '', exp: LICST.exp || '', grace: !!LICST.grace, leftMs: (LICST.type === 'emg' && LICST.exp) ? (Date.parse(LICST.exp) - Date.now()) : 0, lab: LICST.lab || null, issued: LICST.issued || '', dev: LICST.dev || '', version: m.version, released: m.released, build: m.build, dir: DIR || '', exe: process.execPath || '' } : null; });
ipcMain.handle('about-info', () => {
  let size = 0; try { for (const n of fs.readdirSync(DIR)) { try { const st = fs.statSync(path.join(DIR, n)); if (st.isFile()) size += st.size; } catch (e) {} } } catch (e) {}
  let eng = ''; try { eng = (store && store.info && store.info().engine) || ''; } catch (e) {}
  return { engine: eng, sqlite: (process.versions && process.versions.sqlite) || '', electron: (process.versions && process.versions.electron) || '', node: (process.versions && process.versions.node) || '', os: require('os').type() + ' ' + require('os').release() + ' ' + require('os').arch(), install: path.dirname(process.execPath), dataDir: DIR || '', dataBytes: size };
});
ipcMain.handle('act-state', () => Object.assign({}, LICST || { ok: false, reason: 'unlicensed', dev: '', parts: 3, vm: false }, { ver: appMeta().version }));
ipcMain.handle('act-hw', () => { try { return LIC.hardware(); } catch (e) { return {}; } });
ipcMain.handle('act-pick', async (e, p) => {
  let f = String(p || '');
  if (!f) { const r = await dialog.showOpenDialog(actWin || win, { properties: ['openFile'], filters: [{ name: 'QLS activation', extensions: ['lic'] }] }); if (r.canceled || !r.filePaths[0]) return null; f = r.filePaths[0]; }
  return activateFrom(f);
});
ipcMain.handle('act-path', (e, p) => activateFrom(String(p || '')));
ipcMain.handle('act-copy', (e, t) => { try { require('electron').clipboard.writeText(String(t || '')); return { ok: true }; } catch (err) { return { ok: false }; } });
ipcMain.handle('act-save', async (e, t) => {
  try { const r = await dialog.showSaveDialog(actWin, { defaultPath: 'qls-device-code.txt', filters: [{ name: 'Text', extensions: ['txt'] }] }); if (r.canceled || !r.filePath) return { ok: false }; fs.writeFileSync(r.filePath, String(t || '')); return { ok: true }; } catch (err) { return { ok: false }; }
});
ipcMain.handle('act-backup', async () => { try { if (DIR) await shell.openPath(DIR); return { ok: true, dir: DIR }; } catch (e) { return { ok: false }; } });
ipcMain.on('act-quit', () => { try { app.quit(); } catch (e) {} });
ipcMain.on('act-done', () => { try { if (actWin) { const w = actWin; actWin = null; w.destroy(); } } catch (e) {} try { if (!win) { create(); setupUpdates(); } } catch (e) {} });
app.on('second-instance', (e, argv) => {
  const f = licArg(argv);
  if (f) { activateFrom(f); return; }
  if (win) { try { if (win.isMinimized()) win.restore(); win.focus(); } catch (er) {} }
  else if (actWin) { try { actWin.focus(); } catch (er) {} }
});

app.whenReady().then(() => { session.defaultSession.setPermissionRequestHandler((wc, p, cb) => cb(p === 'serial'));
  session.defaultSession.setPermissionCheckHandler((wc, p) => p === 'serial');
  session.defaultSession.setDevicePermissionHandler(d => d.deviceType === 'serial');
  session.defaultSession.on('select-serial-port', (e, ports, wc, cb) => {
    e.preventDefault();
    if (!ports.length) return cb('');
    if (ports.length === 1) return cb(ports[0].portId);
    const r = dialog.showMessageBoxSync(win, { type: 'question', buttons: ports.map(p => (p.displayName || p.portName || p.portId) + ' (' + (p.portName || '') + ')').concat(['Cancel']), cancelId: ports.length, message: 'Select serial port' });
    cb(r < ports.length ? ports[r].portId : '');
  }); boot(); });

app.on('before-quit', () => { try { store && store.close(); } catch (e) {} });
app.on('window-all-closed', () => app.quit());

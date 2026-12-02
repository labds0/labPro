const { app, BrowserWindow, Menu, ipcMain, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { createStore } = require('./storage');

if (!app.requestSingleInstanceLock()) { app.quit(); }   // two copies writing one database could corrupt it

let DIR = null, win = null, store = null;
const cfgFile = () => path.join(app.getPath('userData'), 'config.json');
function readCfg() { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')); } catch (e) { return {}; } }
function writeCfg(c) { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c)); } catch (e) {} }
function tryDir(d) { try { fs.mkdirSync(path.join(d, 'backups'), { recursive: true }); fs.accessSync(d, fs.constants.W_OK); return true; } catch (e) { return false; } }
function copyDirSafe(src, dst) { try { fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src)) { const s = path.join(src, f), t = path.join(dst, f); const st = fs.statSync(s); if (st.isDirectory()) copyDirSafe(s, t); else if (!fs.existsSync(t)) fs.copyFileSync(s, t); } } catch (e) {} }
function pickDir() {
  const c = readCfg();
  if (c.dir && tryDir(c.dir)) return c.dir;          // an explicit choice always wins
  const oldDir = path.join(app.getPath('documents'), 'LabPro-Data');
  // Windows default: D:\LabPro when a D: drive exists and is writable (fallback: Documents, then userData)
  if (process.platform === 'win32' && !c.dir && !c.noD) {
    const d = 'D:\\LabPro';
    if (fs.existsSync('D:\\') && tryDir(d)) {
      // Existing data is copied (never moved or deleted) from the old Documents folder, only if D: has none yet.
      try { if (fs.existsSync(oldDir) && !fs.existsSync(path.join(d, 'labpro.db')) && fs.readdirSync(d).filter(f => f !== 'backups').length === 0) copyDirSafe(oldDir, d); } catch (e) {}
      writeCfg(Object.assign(readCfg(), { dir: d }));
      return d;
    }
  }
  for (const d of [oldDir, path.join(app.getPath('userData'), 'data')]) if (tryDir(d)) return d;
  throw new Error('no writable data folder');
}
function create() {
  DIR = pickDir(); store = createStore(DIR);
  const wa = require('electron').screen.getPrimaryDisplay().workArea;
  win = new BrowserWindow({
    x: wa.x, y: wa.y, width: wa.width, height: wa.height, title: 'LabPro', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, show: false,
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
ipcMain.on('lp-refocus', () => { if (!win) return; try { win.blur(); win.focus(); win.webContents.focus(); } catch (e) {} });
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
    tmp = path.join(app.getPath('temp'), 'labpro-p-' + Date.now() + '.html'); fs.writeFileSync(tmp, String(html));
    w = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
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
    if (job && job.dir && !process.env.LABPRO_PDF_TEST) {
      fs.mkdirSync(job.dir, { recursive: true });
      let fp = path.join(job.dir, name), n = 1; const base = fp.replace(/\.pdf$/i, '');
      while (fs.existsSync(fp)) { n++; fp = base + ' ' + n + '.pdf'; }
      r = { filePath: fp };
    } else r = process.env.LABPRO_PDF_TEST ? { filePath: process.env.LABPRO_PDF_TEST } : await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('documents'), name), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
    if (r.canceled || !r.filePath) return { ok: false };
    tmp = path.join(app.getPath('temp'), 'labpro-' + Date.now() + '.html');
    fs.writeFileSync(tmp, String(html));
    w = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
    await w.loadFile(tmp);
    await new Promise(r2 => setTimeout(r2, 400));
    const pdf = await w.webContents.printToPDF({ printBackground: true, pageSize: 'A4', preferCSSPageSize: true });
    fs.writeFileSync(r.filePath, pdf);
    return { ok: true, path: r.filePath };
  } catch (err) { return { ok: false, err: String(err) }; }
  finally { try { w && w.destroy(); } catch (e) {} try { tmp && fs.unlinkSync(tmp); } catch (e) {} try { win && win.webContents.focus(); } catch (e) {} }
});
// ---- auto-update (installer build only; GitHub Releases of labds0/labPro). Any failure or no internet = silent.
let autoUpdater = null; try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
function setupUpdates(){
  if(!autoUpdater||!app.isPackaged || process.env.PORTABLE_EXECUTABLE_DIR) return;   // installer builds only
  autoUpdater.autoDownload=false; autoUpdater.autoInstallOnAppQuit=false;
  autoUpdater.on('update-available', async i=>{
    const r=await dialog.showMessageBox(win,{type:'info',buttons:['تنزيل','لاحقاً'],defaultId:0,cancelId:1,title:'LabPro',message:'يوجد تحديث جديد ('+i.version+')',detail:'اضغط تنزيل. بياناتك محفوظة ولن تتأثر.'});
    if(r.response===0) autoUpdater.downloadUpdate();
  });
  autoUpdater.on('download-progress',p=>{try{win.setProgressBar(p.percent/100)}catch(e){}});
  autoUpdater.on('update-downloaded', async ()=>{
    try{win.setProgressBar(-1)}catch(e){}
    const r=await dialog.showMessageBox(win,{type:'info',buttons:['إعادة التشغيل والتحديث','لاحقاً'],defaultId:0,cancelId:1,title:'LabPro',message:'تم تنزيل التحديث'});
    if(r.response===0){ try{store.close()}catch(e){}; autoUpdater.quitAndInstall(true, true); }
  });
  autoUpdater.on('error',()=>{});   // no internet / any error: silent
  setTimeout(()=>autoUpdater.checkForUpdates().catch(()=>{}),4000);
}

app.whenReady().then(() => { session.defaultSession.setPermissionRequestHandler((wc, p, cb) => cb(p === 'serial'));
  session.defaultSession.setPermissionCheckHandler((wc, p) => p === 'serial');
  session.defaultSession.setDevicePermissionHandler(d => d.deviceType === 'serial');
  session.defaultSession.on('select-serial-port', (e, ports, wc, cb) => {
    e.preventDefault();
    if (!ports.length) return cb('');
    if (ports.length === 1) return cb(ports[0].portId);
    const r = dialog.showMessageBoxSync(win, { type: 'question', buttons: ports.map(p => (p.displayName || p.portName || p.portId) + ' (' + (p.portName || '') + ')').concat(['Cancel']), cancelId: ports.length, message: 'Select serial port' });
    cb(r < ports.length ? ports[r].portId : '');
  }); create(); setupUpdates(); });
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('before-quit', () => { try { store && store.close(); } catch (e) {} });
app.on('window-all-closed', () => app.quit());

const { app, BrowserWindow, Menu, ipcMain, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { createStore } = require('./storage');

if (!app.requestSingleInstanceLock()) { app.quit(); }   // two copies writing one database could corrupt it

let DIR = null, win = null, store = null;
const cfgFile = () => path.join(app.getPath('userData'), 'config.json');
function readCfg() { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')); } catch (e) { return {}; } }
function writeCfg(c) { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c)); } catch (e) {} }
function pickDir() {
  const c = readCfg();
  const cands = [c.dir, path.join(app.getPath('documents'), 'LabPro-Data'), path.join(app.getPath('userData'), 'data')].filter(Boolean);
  for (const d of cands) { try { fs.mkdirSync(path.join(d, 'backups'), { recursive: true }); fs.accessSync(d, fs.constants.W_OK); return d; } catch (e) {} }
  throw new Error('no writable data folder');
}
function create() {
  DIR = pickDir(); store = createStore(DIR);
  win = new BrowserWindow({
    width: 1280, height: 800, title: 'LabPro', autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => win.show());
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}
ipcMain.on('lp-load', e => { try { e.returnValue = store.load(); } catch (err) { e.returnValue = { data: null, recovered: null, dir: DIR, err: String(err) }; } });
ipcMain.handle('lp-save', (e, s) => store.save(s));
ipcMain.on('lp-save-sync', (e, s) => { e.returnValue = store.save(s); });
ipcMain.handle('lp-info', () => store.info());
ipcMain.handle('lp-open', () => shell.openPath(DIR));
ipcMain.handle('lp-backup-now', () => { try { store.dailyBackup(true); return { ok: true }; } catch (e) { return { ok: false, err: String(e) }; } });
ipcMain.handle('lp-read-backup', (e, n) => store.readBackup(n));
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
app.whenReady().then(() => { session.defaultSession.setPermissionRequestHandler((wc, p, cb) => cb(false)); create(); });
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('before-quit', () => { try { store && store.close(); } catch (e) {} });
app.on('window-all-closed', () => app.quit());

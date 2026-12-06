const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('LP', {
  pdfBytes: (html) => ipcRenderer.invoke('lp-pdf-bytes', html),
  savePDF: (html, job) => ipcRenderer.invoke('lp-save-pdf', html, job),
  printers: () => ipcRenderer.invoke('lp-printers'),
  pickDir: () => ipcRenderer.invoke('lp-pick-dir'),
  printTo: (html, p, k) => ipcRenderer.invoke('lp-print-to', html, p, k),
  refocus: () => ipcRenderer.send('lp-refocus'),
  load: () => ipcRenderer.sendSync('lp-load'),
  save: s => ipcRenderer.invoke('lp-save', s),
  saveSync: s => ipcRenderer.sendSync('lp-save-sync', s),
  info: () => ipcRenderer.invoke('lp-info'),
  openUrl: u => ipcRenderer.invoke('lp-open-url', u),
  qvPost: (b, k, p, body, m) => ipcRenderer.invoke('lp-qv-post', b, k, p, body, m),
  openDir: () => ipcRenderer.invoke('lp-open'),
  chooseDir: () => ipcRenderer.invoke('lp-choose-dir'),
  backupNow: () => ipcRenderer.invoke('lp-backup-now'),
  readBackup: n => ipcRenderer.invoke('lp-read-backup', n),
  safetyCopy: () => ipcRenderer.invoke('lp-safety-copy'),
  lic: () => ipcRenderer.invoke('lic-info'),
  about: () => ipcRenderer.invoke('about-info'),
  quit: () => ipcRenderer.send('lp-quit')
});

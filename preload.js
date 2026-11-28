const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('LP', {
  savePDF: (html, job) => ipcRenderer.invoke('lp-save-pdf', html, job),
  refocus: () => ipcRenderer.send('lp-refocus'),
  load: () => ipcRenderer.sendSync('lp-load'),
  save: s => ipcRenderer.invoke('lp-save', s),
  saveSync: s => ipcRenderer.sendSync('lp-save-sync', s),
  info: () => ipcRenderer.invoke('lp-info'),
  openDir: () => ipcRenderer.invoke('lp-open'),
  chooseDir: () => ipcRenderer.invoke('lp-choose-dir'),
  backupNow: () => ipcRenderer.invoke('lp-backup-now'),
  readBackup: n => ipcRenderer.invoke('lp-read-backup', n),
  safetyCopy: () => ipcRenderer.invoke('lp-safety-copy')
});

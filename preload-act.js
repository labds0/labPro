const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('QLSACT', {
  state: () => ipcRenderer.invoke('act-state'),
  activate: p => ipcRenderer.invoke('act-pick', p || ''),
  activatePath: p => ipcRenderer.invoke('act-path', p),
  pickFile: () => ipcRenderer.invoke('act-pick', ''),
  copy: t => ipcRenderer.invoke('act-copy', t),
  saveCode: t => ipcRenderer.invoke('act-save', t),
  backup: () => ipcRenderer.invoke('act-backup'),
  hw: () => ipcRenderer.invoke('act-hw'),
  quit: () => ipcRenderer.send('act-quit'),
  done: () => ipcRenderer.send('act-done'),
  onState: cb => { ipcRenderer.on('act-state', (e, st) => cb(st)); }
});

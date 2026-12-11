// Bridge between the launcher's screens and the main process. Screens never see the session token.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('lucid', {
  call: (name, ...args) => ipcRenderer.invoke('lucid:' + name, ...args),
  on: (event, fn) => { const h = (_e, data) => fn(data); ipcRenderer.on('lucid-event:' + event, h); return () => ipcRenderer.removeListener('lucid-event:' + event, h); },
});

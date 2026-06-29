const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('appVersion', {
  version: '1.0.0',
});

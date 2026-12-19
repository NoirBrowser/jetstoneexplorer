const { contextBridge, ipcRenderer } = require('electron');

const ALLOWED_UPDATE_CHANNELS = new Set([
  'update-checking',
  'update-available',
  'update-not-available',
  'update-error',
  'update-download-progress',
  'update-downloaded'
]);

contextBridge.exposeInMainWorld('api', {
  version: () => ipcRenderer.invoke('get-app-version'),

  config: {
    get: (key) => ipcRenderer.invoke('get-config', key),
    set: (key, value) => ipcRenderer.invoke('set-config', key, value)
  },

  updates: {
    check: (silent = false) => ipcRenderer.invoke('check-updates', silent),
    download: () => ipcRenderer.invoke('download-update'),
    install: () => ipcRenderer.invoke('install-update'),
    onChecking: (callback) => ipcRenderer.on('update-checking', () => callback()),
    onAvailable: (callback) => ipcRenderer.on('update-available', (_e, info) => callback(info)),
    onNotAvailable: (callback) => ipcRenderer.on('update-not-available', (_e, info) => callback(info)),
    onError: (callback) => ipcRenderer.on('update-error', (_e, err) => callback(err)),
    onProgress: (callback) => ipcRenderer.on('update-download-progress', (_e, progress) => callback(progress)),
    onDownloaded: (callback) => ipcRenderer.on('update-downloaded', (_e, info) => callback(info)),
    removeAllListeners: (channel) => {
      if (ALLOWED_UPDATE_CHANNELS.has(channel)) {
        ipcRenderer.removeAllListeners(channel);
      }
    }
  },

  fs: {
    getDrives: () => ipcRenderer.invoke('get-drives'),
    readDirectory: (dirPath, options) => ipcRenderer.invoke('read-directory', dirPath, options),
    getFileInfo: (filePath) => ipcRenderer.invoke('get-file-info', filePath),
    createFolder: (parentPath, name) => ipcRenderer.invoke('create-folder', parentPath, name),
    rename: (oldPath, newName) => ipcRenderer.invoke('rename-item', oldPath, newName),
    delete: (paths) => ipcRenderer.invoke('delete-items', paths),
    copy: (sourcePaths, destDir, overwrite) => ipcRenderer.invoke('copy-items', sourcePaths, destDir, overwrite),
    duplicate: (sourcePaths) => ipcRenderer.invoke('duplicate-items', sourcePaths),
    move: (sourcePaths, destDir, overwrite) => ipcRenderer.invoke('move-items', sourcePaths, destDir, overwrite),
    open: (filePath) => ipcRenderer.invoke('open-item', filePath),
    showInFolder: (filePath) => ipcRenderer.invoke('show-item-in-folder', filePath),
    getSpecialFolders: () => ipcRenderer.invoke('get-special-folders'),
    addNetworkDrive: (driveInfo) => ipcRenderer.invoke('add-network-drive', driveInfo),
    removeNetworkDrive: (drivePath) => ipcRenderer.invoke('remove-network-drive', drivePath)
  },

  dialog: {
    showSave: (options) => ipcRenderer.invoke('show-save-dialog', options),
    showOpen: (options) => ipcRenderer.invoke('show-open-dialog', options),
    showMessageBox: (options) => ipcRenderer.invoke('show-message-box', options),
    showAddNetworkDrive: () => ipcRenderer.invoke('show-add-network-drive-dialog')
  },

  shell: {
    openExternal: (url) => ipcRenderer.send('shell:open-external', url)
  },

  window: {
    minimize: () => ipcRenderer.invoke('window-minimize'),
    maximize: () => ipcRenderer.invoke('window-maximize'),
    toggleFullscreen: () => ipcRenderer.invoke('window-toggle-fullscreen'),
    close: () => ipcRenderer.invoke('window-close'),
    isMaximized: () => ipcRenderer.invoke('window-is-maximized'),
    isFullscreen: () => ipcRenderer.invoke('window-is-fullscreen')
  },

  menu: {
    onNewFolder: (callback) => ipcRenderer.on('menu:new-folder', callback),
    onRefresh: (callback) => ipcRenderer.on('menu:refresh', callback),
    onSort: (callback) => ipcRenderer.on('menu:sort', callback),
    onSortOrder: (callback) => ipcRenderer.on('menu:sort-order', callback),
    onToggleHidden: (callback) => ipcRenderer.on('menu:toggle-hidden', callback),
    onBack: (callback) => ipcRenderer.on('menu:back', callback),
    onForward: (callback) => ipcRenderer.on('menu:forward', callback),
    onUp: (callback) => ipcRenderer.on('menu:up', callback),
    onGoHome: (callback) => ipcRenderer.on('menu:go-home', callback),
    onGoDesktop: (callback) => ipcRenderer.on('menu:go-desktop', callback),
    onGoDocuments: (callback) => ipcRenderer.on('menu:go-documents', callback),
    onGoDownloads: (callback) => ipcRenderer.on('menu:go-downloads', callback),
    onCheckUpdates: (callback) => ipcRenderer.on('menu:check-updates', callback),
    onAbout: (callback) => ipcRenderer.on('menu:about', callback),
    onAddNetworkDrive: (callback) => ipcRenderer.on('menu:add-network-drive', callback),
    onManageNetworkDrives: (callback) => ipcRenderer.on('menu:manage-network-drives', callback)
  }
});

const { app, BrowserWindow, shell, dialog, ipcMain, Tray, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const Store = require('electron-store');
const log = require('electron-log');

const store = new Store({
  name: 'jetstone-config',
  defaults: {
    theme: 'dark',
    showHiddenFiles: false,
    sortBy: 'name',
    sortOrder: 'asc',
    windowBounds: { width: 1200, height: 800 },
    lastPath: app.getPath('documents'),
    autoCheckUpdates: true,
    autoDownload: false,
    notifyUpdates: true,
    lastUpdateCheck: null,
    animationsEnabled: true,
    particlesEnabled: false,
    accentColor: '#f5f5f7',
    defaultView: 'grid',
    confirmDelete: true,
    singleClick: false,
    networkDrives: []
  }
});

let mainWindow = null;
let tray = null;
let isQuitting = false;

// Only one copy may run. Without this, closing to the tray and reopening
// spawns a second invisible process, and the updater installer then
// refuses to replace files that the ghost copy still has open.
const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = 'info';
autoUpdater.autoDownload = Boolean(store.get('autoDownload'));
autoUpdater.autoInstallOnAppQuit = true;

const UPDATE_CHECK_INTERVAL = 4 * 60 * 60 * 1000;
const UNC_PATH_REGEX = /^\\\\[a-zA-Z0-9._-]+\\[a-zA-Z0-9._$-]+(\\[a-zA-Z0-9._$-]+)*\\?$/;

function isValidHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidEntryName(name) {
  if (typeof name !== 'string') return false;
  const trimmed = name.trim();
  if (!trimmed || trimmed === '.' || trimmed === '..') return false;
  if (trimmed.includes('/') || trimmed.includes('\\') || trimmed.includes('\0')) return false;
  if (path.basename(trimmed) !== trimmed) return false;
  return true;
}

function resolveInsideParent(parentDir, childName) {
  const resolvedParent = path.resolve(parentDir);
  const resolvedTarget = path.resolve(resolvedParent, childName);
  const relative = path.relative(resolvedParent, resolvedTarget);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error('Invalid name: path escapes target directory');
  }
  return resolvedTarget;
}

function normalizeUncPath(server, share) {
  const rawServer = (server || '').trim().replace(/\//g, '\\');
  const rawShare = (share || '').trim().replace(/\//g, '\\').replace(/^\\+|\\+$/g, '');
  let uncPath;
  if (rawServer.startsWith('\\\\')) {
    uncPath = rawShare ? `${rawServer.replace(/\\+$/, '')}\\${rawShare}` : rawServer.replace(/\\+$/, '');
  } else {
    const cleanServer = rawServer.replace(/^\\+|\\+$/g, '');
    uncPath = rawShare ? `\\\\${cleanServer}\\${rawShare}` : `\\\\${cleanServer}`;
  }
  if (!UNC_PATH_REGEX.test(uncPath)) {
    return null;
  }
  return uncPath;
}

function getUniqueDestPath(destDir, originalName, suffix = ' - Copy') {
  const ext = path.extname(originalName);
  const base = path.basename(originalName, ext);
  let candidate = path.join(destDir, originalName);
  if (!fs.existsSync(candidate)) {
    return candidate;
  }
  candidate = path.join(destDir, `${base}${suffix}${ext}`);
  let counter = 2;
  while (fs.existsSync(candidate)) {
    candidate = path.join(destDir, `${base}${suffix} (${counter})${ext}`);
    counter++;
  }
  return candidate;
}

function createWindow() {
  const bounds = store.get('windowBounds') || { width: 1200, height: 800 };

  mainWindow = new BrowserWindow({
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
    minWidth: 900,
    minHeight: 600,
    titleBarStyle: 'hidden',
    titleBarOverlay: false,
    backgroundColor: '#0b0b0c',
    icon: path.join(__dirname, 'assets/icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    },
    show: false
  });

  mainWindow.loadFile('src/index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (store.get('autoCheckUpdates')) {
      setTimeout(() => checkForUpdates(true), 2000);
    }
  });

  mainWindow.on('close', (e) => {
    // Hide to tray only when a tray icon actually exists. If tray
    // creation failed, hiding would leave an invisible ghost process
    // with no way back except Task Manager, so quit for real instead.
    if (!isQuitting && tray) {
      e.preventDefault();
      mainWindow.hide();
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      store.set('windowBounds', mainWindow.getBounds());
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isValidHttpUrl(url)) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  createTray();
  const menu = require('./menu');
  menu.create(mainWindow);
}

function createTray() {
  if (tray) return;

  // The tray needs a real file on disk. Inside the packaged app,
  // __dirname points into app.asar, which Windows cannot load an
  // icon from, so the icon ships as an extraResource beside the asar.
  const iconPath = app.isPackaged
    ? path.join(process.resourcesPath, 'icon.ico')
    : path.join(__dirname, 'assets/icon.ico');
  if (!fs.existsSync(iconPath)) {
    log.warn('Tray icon not found at:', iconPath);
    return;
  }

  try {
    tray = new Tray(iconPath);
  } catch (err) {
    log.warn('Tray creation failed, close will quit instead of hiding:', err);
    tray = null;
    return;
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show Jetstone Explorer',
      click: () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.show();
          mainWindow.focus();
        } else {
          createWindow();
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('Jetstone Explorer');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
      mainWindow.focus();
    } else {
      createWindow();
    }
  });

  tray.on('double-click', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
      mainWindow.focus();
    } else {
      createWindow();
    }
  });
}

function checkForUpdates(silent = false) {
  if (!store.get('autoCheckUpdates') && silent) return;
  store.set('lastUpdateCheck', Date.now());
  autoUpdater.autoDownload = Boolean(store.get('autoDownload'));

  autoUpdater.checkForUpdates().catch((err) => {
    if (!silent) {
      sendToRenderer('update-error', err.message);
    }
  });
}

autoUpdater.on('checking-for-update', () => {
  sendToRenderer('update-checking');
});

autoUpdater.on('update-available', (info) => {
  sendToRenderer('update-available', {
    version: info.version,
    releaseNotes: info.releaseNotes,
    releaseDate: info.releaseDate,
    files: info.files
  });
});

autoUpdater.on('update-not-available', (info) => {
  sendToRenderer('update-not-available', { version: info.version, silent: true });
});

autoUpdater.on('error', (err) => {
  sendToRenderer('update-error', err.message);
});

autoUpdater.on('download-progress', (progress) => {
  sendToRenderer('update-download-progress', progress);
});

autoUpdater.on('update-downloaded', (info) => {
  sendToRenderer('update-downloaded', {
    version: info.version,
    releaseNotes: info.releaseNotes
  });
});

function sendToRenderer(channel, data) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, data);
  }
}

ipcMain.on('shell:open-external', (_event, url) => {
  if (typeof url === 'string' && isValidHttpUrl(url)) {
    shell.openExternal(url);
  } else {
    log.warn('Blocked attempt to open invalid external URL:', url);
  }
});

ipcMain.handle('get-app-version', () => app.getVersion());
ipcMain.handle('get-config', (_event, key) => store.get(key));
ipcMain.handle('set-config', (_event, key, value) => {
  store.set(key, value);
  if (key === 'autoDownload') {
    autoUpdater.autoDownload = Boolean(value);
  }
  return true;
});

ipcMain.handle('check-updates', async (_event, silent) => {
  checkForUpdates(silent);
  return { success: true };
});

ipcMain.handle('download-update', async () => {
  try {
    await autoUpdater.downloadUpdate();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('install-update', async () => {
  isQuitting = true;
  if (tray) {
    tray.destroy();
    tray = null;
  }
  autoUpdater.quitAndInstall(false, true);
});

ipcMain.handle('window-minimize', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
});

ipcMain.handle('window-maximize', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.setFullScreen(!mainWindow.isFullScreen());
    return mainWindow.isFullScreen();
  }
  return false;
});

ipcMain.handle('window-toggle-fullscreen', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.setFullScreen(!mainWindow.isFullScreen());
    return mainWindow.isFullScreen();
  }
  return false;
});

ipcMain.handle('window-close', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
});

ipcMain.handle('window-is-maximized', () => {
  return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isFullScreen() : false;
});

ipcMain.handle('window-is-fullscreen', () => {
  return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isFullScreen() : false;
});

ipcMain.handle('get-drives', async () => {
  const drives = [];

  if (process.platform === 'win32') {
    try {
      const psScript = 'Get-Volume | Where-Object { $_.DriveLetter } | Select-Object DriveLetter,FileSystemLabel,FileSystem,SizeRemaining,Size | ConvertTo-Json -Compress';
      const output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psScript], {
        encoding: 'utf8',
        timeout: 6000,
        windowsHide: true
      }).trim();

      if (output) {
        const parsed = JSON.parse(output);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        for (const vol of list) {
          const drivePath = `${vol.DriveLetter}:\\`;
          if (fs.existsSync(drivePath)) {
            drives.push({
              path: drivePath,
              label: vol.FileSystemLabel ? `${vol.FileSystemLabel} (${vol.DriveLetter}:)` : `${vol.DriveLetter}: Drive`,
              filesystem: vol.FileSystem || 'NTFS',
              freeSpace: Number(vol.SizeRemaining) || 0,
              totalSpace: Number(vol.Size) || 0
            });
          }
        }
      }
    } catch (err) {
      log.warn('PowerShell Get-Volume failed, falling back to A-Z scan:', err.message);
      for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const drivePath = `${letter}:\\`;
        if (fs.existsSync(drivePath)) {
          let freeSpace = 0;
          let totalSpace = 0;
          try {
            if (typeof fs.statfsSync === 'function') {
              const s = fs.statfsSync(drivePath);
              freeSpace = Number(s.bavail) * Number(s.bsize);
              totalSpace = Number(s.blocks) * Number(s.bsize);
            }
          } catch {}
          drives.push({
            path: drivePath,
            label: `${letter}: Drive`,
            filesystem: 'NTFS',
            freeSpace,
            totalSpace
          });
        }
      }
    }
  } else {
    let freeSpace = 0;
    let totalSpace = 0;
    try {
      if (typeof fs.statfsSync === 'function') {
        const s = fs.statfsSync('/');
        freeSpace = Number(s.bavail) * Number(s.bsize);
        totalSpace = Number(s.blocks) * Number(s.bsize);
      }
    } catch {}
    drives.push({
      path: '/',
      label: 'Root',
      filesystem: process.platform === 'darwin' ? 'APFS' : 'EXT',
      freeSpace,
      totalSpace
    });
  }

  const networkDrives = store.get('networkDrives') || [];
  for (const netDrive of networkDrives) {
    if (netDrive && netDrive.path && fs.existsSync(netDrive.path)) {
      drives.push({
        path: netDrive.path,
        label: netDrive.name,
        filesystem: 'Network',
        freeSpace: 0,
        totalSpace: 0,
        isNetwork: true,
        server: netDrive.server
      });
    }
  }

  return drives;
});

ipcMain.handle('add-network-drive', async (_event, driveInfo) => {
  const { name, server, share, username, password } = driveInfo || {};
  const trimmedName = (name || '').trim();
  const networkPath = normalizeUncPath(server, share);

  if (!trimmedName || !networkPath) {
    return {
      success: false,
      error: 'A display name and valid UNC path (\\\\server\\share) are required'
    };
  }

  try {
    if (process.platform === 'win32') {
      const args = ['use', networkPath];
      if (username && password) {
        args.push(`/user:${username}`, password);
      }
      args.push('/persistent:no');
      execFileSync('net', args, {
        encoding: 'utf8',
        timeout: 10000,
        windowsHide: true
      });
    }

    if (!fs.existsSync(networkPath)) {
      return {
        success: false,
        error: `Cannot access ${networkPath}. Check credentials and network connectivity.`
      };
    }

    const networkDrives = store.get('networkDrives') || [];
    const exists = networkDrives.find((d) => d.path.toLowerCase() === networkPath.toLowerCase());
    if (!exists) {
      networkDrives.push({ name: trimmedName, server: networkPath, path: networkPath });
      store.set('networkDrives', networkDrives);
    }

    return { success: true, path: networkPath };
  } catch (err) {
    log.error('Failed to add network drive:', err);
    return { success: false, error: err.message };
  }
});

ipcMain.handle('remove-network-drive', async (_event, drivePath) => {
  try {
    if (typeof drivePath !== 'string' || !UNC_PATH_REGEX.test(drivePath)) {
      return { success: false, error: 'Invalid network path' };
    }

    const networkDrives = store.get('networkDrives') || [];
    const filtered = networkDrives.filter((d) => d.path !== drivePath);
    store.set('networkDrives', filtered);

    if (process.platform === 'win32') {
      try {
        execFileSync('net', ['use', drivePath, '/delete'], {
          encoding: 'utf8',
          timeout: 5000,
          windowsHide: true
        });
      } catch {}
    }

    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('read-directory', async (_event, dirPath, options = {}) => {
  const { showHidden = false } = options;

  try {
    const entries = await fs.promises.readdir(dirPath, { withFileTypes: true });
    const results = [];

    for (const entry of entries) {
      if (!showHidden && (entry.name.startsWith('.') || entry.name.startsWith('$'))) continue;

      const fullPath = path.join(dirPath, entry.name);
      let stats = null;

      try {
        stats = await fs.promises.stat(fullPath);
      } catch {
        continue;
      }

      results.push({
        name: entry.name,
        path: fullPath,
        isDirectory: entry.isDirectory(),
        isFile: entry.isFile(),
        isSymlink: entry.isSymbolicLink(),
        size: stats.size,
        modified: stats.mtimeMs,
        created: stats.birthtimeMs,
        extension: entry.isFile() ? path.extname(entry.name).toLowerCase() : ''
      });
    }

    const sortBy = store.get('sortBy');
    const sortOrder = store.get('sortOrder');
    const multiplier = sortOrder === 'asc' ? 1 : -1;

    results.sort((a, b) => {
      if (a.isDirectory !== b.isDirectory) {
        return a.isDirectory ? -1 : 1;
      }
      let valA;
      let valB;
      switch (sortBy) {
        case 'size':
          valA = a.size;
          valB = b.size;
          break;
        case 'modified':
          valA = a.modified;
          valB = b.modified;
          break;
        case 'created':
          valA = a.created;
          valB = b.created;
          break;
        case 'type':
          valA = a.extension;
          valB = b.extension;
          break;
        default:
          valA = a.name.toLowerCase();
          valB = b.name.toLowerCase();
      }
      if (valA < valB) return -1 * multiplier;
      if (valA > valB) return 1 * multiplier;
      return 0;
    });

    return { success: true, items: results, path: dirPath };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('get-file-info', async (_event, filePath) => {
  try {
    const stats = await fs.promises.stat(filePath);
    return {
      success: true,
      name: path.basename(filePath),
      path: filePath,
      size: stats.size,
      isDirectory: stats.isDirectory(),
      isFile: stats.isFile(),
      modified: stats.mtimeMs,
      created: stats.birthtimeMs,
      extension: path.extname(filePath).toLowerCase()
    };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('create-folder', async (_event, parentPath, name) => {
  try {
    if (!isValidEntryName(name)) {
      return { success: false, error: 'Folder name cannot be empty or contain path separators' };
    }
    const newPath = resolveInsideParent(parentPath, name.trim());
    await fs.promises.mkdir(newPath, { recursive: true });
    return { success: true, path: newPath };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('rename-item', async (_event, oldPath, newName) => {
  try {
    if (!isValidEntryName(newName)) {
      return { success: false, error: 'Name cannot be empty or contain path separators' };
    }
    const parentDir = path.dirname(oldPath);
    const newPath = resolveInsideParent(parentDir, newName.trim());
    await fs.promises.rename(oldPath, newPath);
    return { success: true, path: newPath };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('delete-items', async (_event, paths) => {
  try {
    for (const p of paths) {
      await shell.trashItem(p);
    }
    return { success: true };
  } catch (err) {
    log.error('Trash failed:', err);
    return { success: false, error: err.message };
  }
});

async function copyDirRecursive(src, dest) {
  await fs.promises.mkdir(dest, { recursive: true });
  const entries = await fs.promises.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyDirRecursive(srcPath, destPath);
    } else {
      await fs.promises.copyFile(srcPath, destPath);
    }
  }
}

ipcMain.handle('copy-items', async (_event, sourcePaths, destDir, overwrite = false) => {
  try {
    for (const src of sourcePaths) {
      const name = path.basename(src);
      const dest = overwrite ? path.join(destDir, name) : getUniqueDestPath(destDir, name);
      const stats = await fs.promises.stat(src);

      if (stats.isDirectory()) {
        await copyDirRecursive(src, dest);
      } else {
        await fs.promises.copyFile(src, dest);
      }
    }
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('duplicate-items', async (_event, sourcePaths) => {
  const created = [];
  try {
    for (const src of sourcePaths) {
      const parentDir = path.dirname(src);
      const name = path.basename(src);
      const dest = getUniqueDestPath(parentDir, name);
      const stats = await fs.promises.stat(src);

      if (stats.isDirectory()) {
        await copyDirRecursive(src, dest);
      } else {
        await fs.promises.copyFile(src, dest);
      }
      created.push(dest);
    }
    return { success: true, paths: created };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('move-items', async (_event, sourcePaths, destDir, overwrite = false) => {
  const results = { success: [], failed: [] };

  for (const src of sourcePaths) {
    const name = path.basename(src);
    const dest = overwrite ? path.join(destDir, name) : getUniqueDestPath(destDir, name);

    try {
      await fs.promises.rename(src, dest);
      results.success.push(src);
    } catch (err) {
      if (err.code === 'EXDEV') {
        try {
          const stats = await fs.promises.stat(src);
          if (stats.isDirectory()) {
            await copyDirRecursive(src, dest);
          } else {
            await fs.promises.copyFile(src, dest);
          }
          await fs.promises.rm(src, { recursive: true, force: true });
          results.success.push(src);
        } catch (copyErr) {
          results.failed.push({ path: src, error: copyErr.message });
        }
      } else {
        results.failed.push({ path: src, error: err.message });
      }
    }
  }

  return {
    success: results.failed.length === 0,
    results,
    error: results.failed.length > 0 ? 'Some items failed to move' : null
  };
});

ipcMain.handle('open-item', async (_event, filePath) => {
  try {
    await shell.openPath(filePath);
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('show-item-in-folder', async (_event, filePath) => {
  shell.showItemInFolder(filePath);
  return { success: true };
});

ipcMain.handle('get-special-folders', () => ({
  desktop: app.getPath('desktop'),
  documents: app.getPath('documents'),
  downloads: app.getPath('downloads'),
  pictures: app.getPath('pictures'),
  music: app.getPath('music'),
  videos: app.getPath('videos'),
  home: app.getPath('home'),
  temp: app.getPath('temp'),
  appData: app.getPath('appData'),
  userData: app.getPath('userData')
}));

ipcMain.handle('show-save-dialog', async (_event, options) => {
  return dialog.showSaveDialog(mainWindow, options);
});

ipcMain.handle('show-open-dialog', async (_event, options) => {
  return dialog.showOpenDialog(mainWindow, options);
});

ipcMain.handle('show-message-box', async (_event, options) => {
  return dialog.showMessageBox(mainWindow, options);
});

ipcMain.handle('show-add-network-drive-dialog', async () => {
  return dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Add Network Drive',
    message: 'Use the Add Network Drive form to connect a UNC share (for example, \\\\192.168.1.10\\share).',
    buttons: ['OK'],
    defaultId: 0
  });
});

app.whenReady().then(() => {
  createWindow();

  setInterval(() => {
    if (store.get('autoCheckUpdates') && mainWindow) {
      checkForUpdates(true);
    }
  }, UPDATE_CHECK_INTERVAL);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    isQuitting = true;
    if (tray) tray.destroy();
    app.quit();
  }
});

app.on('before-quit', () => {
  isQuitting = true;
});

process.on('uncaughtException', (err) => {
  log.error('Uncaught exception:', err);
});

const { BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

function create(mainWindow) {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New Window',
          accelerator: 'Ctrl+N',
          click: () => {
            const win = new BrowserWindow({
              width: 1200,
              height: 800,
              minWidth: 900,
              minHeight: 600,
              titleBarStyle: 'hidden',
              titleBarOverlay: false,
              backgroundColor: '#0b0b0c',
              webPreferences: {
                preload: path.join(__dirname, 'preload.js'),
                contextIsolation: true,
                nodeIntegration: false,
                sandbox: true
              }
            });
            win.loadFile('src/index.html');
          }
        },
        { type: 'separator' },
        {
          label: 'New Folder',
          accelerator: 'Ctrl+Shift+N',
          click: () => mainWindow.webContents.send('menu:new-folder')
        },
        { type: 'separator' },
        {
          label: 'Close Window',
          accelerator: 'Ctrl+W',
          click: () => mainWindow.close()
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { label: 'Undo', accelerator: 'Ctrl+Z', role: 'undo' },
        { label: 'Redo', accelerator: 'Ctrl+Y', role: 'redo' },
        { type: 'separator' },
        { label: 'Cut', accelerator: 'Ctrl+X', role: 'cut' },
        { label: 'Copy', accelerator: 'Ctrl+C', role: 'copy' },
        { label: 'Paste', accelerator: 'Ctrl+V', role: 'paste' },
        { label: 'Select All', accelerator: 'Ctrl+A', role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Refresh',
          accelerator: 'F5',
          click: () => mainWindow.webContents.send('menu:refresh')
        },
        { type: 'separator' },
        {
          label: 'Sort By',
          submenu: [
            { label: 'Name', type: 'radio', checked: true, click: () => mainWindow.webContents.send('menu:sort', 'name') },
            { label: 'Size', type: 'radio', click: () => mainWindow.webContents.send('menu:sort', 'size') },
            { label: 'Date Modified', type: 'radio', click: () => mainWindow.webContents.send('menu:sort', 'modified') },
            { label: 'Date Created', type: 'radio', click: () => mainWindow.webContents.send('menu:sort', 'created') },
            { label: 'Type', type: 'radio', click: () => mainWindow.webContents.send('menu:sort', 'type') }
          ]
        },
        {
          label: 'Sort Order',
          submenu: [
            { label: 'Ascending', type: 'radio', checked: true, click: () => mainWindow.webContents.send('menu:sort-order', 'asc') },
            { label: 'Descending', type: 'radio', click: () => mainWindow.webContents.send('menu:sort-order', 'desc') }
          ]
        },
        { type: 'separator' },
        {
          label: 'Show Hidden Files',
          type: 'checkbox',
          click: () => mainWindow.webContents.send('menu:toggle-hidden')
        },
        { type: 'separator' },
        { label: 'Zoom In', accelerator: 'Ctrl+=', role: 'zoomIn' },
        { label: 'Zoom Out', accelerator: 'Ctrl+-', role: 'zoomOut' },
        { label: 'Reset Zoom', accelerator: 'Ctrl+0', role: 'resetZoom' }
      ]
    },
    {
      label: 'Go',
      submenu: [
        { label: 'Back', accelerator: 'Alt+Left', click: () => mainWindow.webContents.send('menu:back') },
        { label: 'Forward', accelerator: 'Alt+Right', click: () => mainWindow.webContents.send('menu:forward') },
        { label: 'Up', accelerator: 'Alt+Up', click: () => mainWindow.webContents.send('menu:up') },
        { type: 'separator' },
        { label: 'Home', accelerator: 'Alt+Home', click: () => mainWindow.webContents.send('menu:go-home') },
        { label: 'Desktop', accelerator: 'Ctrl+Shift+D', click: () => mainWindow.webContents.send('menu:go-desktop') },
        { label: 'Documents', accelerator: 'Ctrl+Shift+O', click: () => mainWindow.webContents.send('menu:go-documents') },
        { label: 'Downloads', accelerator: 'Ctrl+Shift+L', click: () => mainWindow.webContents.send('menu:go-downloads') }
      ]
    },
    {
      label: 'Network',
      submenu: [
        {
          label: 'Add Network Drive...',
          accelerator: 'Ctrl+Shift+M',
          click: () => mainWindow.webContents.send('menu:add-network-drive')
        },
        { type: 'separator' },
        {
          label: 'Manage Network Drives',
          click: () => mainWindow.webContents.send('menu:manage-network-drives')
        }
      ]
    },
    {
      label: 'Tools',
      submenu: [
        {
          label: 'Check for Updates',
          click: () => mainWindow.webContents.send('menu:check-updates')
        },
        { type: 'separator' },
        {
          label: 'Developer Tools',
          accelerator: 'F12',
          click: () => mainWindow.webContents.toggleDevTools()
        }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Jetstone Explorer',
          click: () => mainWindow.webContents.send('menu:about')
        },
        {
          label: 'GitHub Repository',
          click: () => shell.openExternal('https://github.com/NoirBrowser/jetstoneexplorer')
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

module.exports = { create };

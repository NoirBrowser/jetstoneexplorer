const SVG_ICONS = {
  folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  video: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="15" height="16" rx="2"/><path d="m17 10 5-3v10l-5-3z"/></svg>',
  audio: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  archive: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
  code: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  database: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
  disc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>',
  terminal: '<svg viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  desktop: '<svg class="ui-icon" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  download: '<svg class="ui-icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  doc: '<svg class="ui-icon" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  pic: '<svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  music: '<svg class="ui-icon" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  film: '<svg class="ui-icon" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/></svg>',
  drive: '<svg class="ui-icon" viewBox="0 0 24 24"><line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>',
  network: '<svg class="ui-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  check: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  info: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  warning: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  x: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  maximize: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="1"/></svg>',
  restore: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24"><rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-3"/></svg>'
};

class JetstoneExplorer {
  constructor() {
    this.currentPath = null;
    this.history = [];
    this.historyIndex = -1;
    this.selectedItems = new Set();
    this.lastSelectedPath = null;
    this.clipboard = { action: null, paths: [] };
    this.viewMode = 'grid';
    this.zoomLevel = 1;
    this.sortBy = 'name';
    this.sortOrder = 'asc';
    this.showHidden = false;
    this.singleClick = false;
    this.confirmDelete = true;
    this.animationsEnabled = true;
    this.particlesEnabled = false;
    this.theme = 'dark';
    this.accentColor = '#f5f5f7';
    this.autoCheckUpdates = true;
    this.autoDownload = false;
    this.notifyUpdates = true;
    this.dragSource = null;
    this.dragOverItem = null;
    this.lastClickTime = 0;
    this.lastClickPath = null;
    this.searchQuery = '';
    this.updateInfo = null;
    this.drives = [];
    this.specialFolders = {};
    this.networkDrives = [];
    this.currentItems = [];
    this.particles = [];
    this.animationFrame = null;
    this.particleResizeHandler = null;
    this.isMaximized = false;
    this.elements = {};

    this.cacheElements();
    this.bindEvents();
    this.init();
  }

  cacheElements() {
    const ids = [
      'windowControls', 'minimizeBtn', 'maximizeBtn', 'closeBtn',
      'backBtn', 'forwardBtn', 'upBtn', 'refreshBtn', 'homeBtn',
      'pathInput', 'goBtn', 'searchInput', 'newFolderBtn', 'viewToggleBtn',
      'sortBtn', 'settingsBtn', 'sidebar', 'divider', 'fileGrid',
      'emptyState', 'newFolderHereBtn', 'quickAccessNav', 'drivesNav',
      'networkNav', 'addNetworkDriveBtn', 'statusBar', 'itemCount', 'selectionCount',
      'pathDisplay', 'storageInfo', 'zoomLevel',
      'zoomIn', 'zoomOut', 'modalOverlay', 'updateModal', 'updateCloseBtn',
      'updateVersion', 'updateDescription', 'releaseNotes', 'updateProgress',
      'progressFill', 'progressText', 'updateLaterBtn', 'updateNowBtn',
      'newFolderModal', 'newFolderCloseBtn', 'newFolderName', 'newFolderHint',
      'newFolderCancelBtn', 'newFolderCreateBtn', 'renameModal', 'renameCloseBtn',
      'renameInput', 'renameCancelBtn', 'renameConfirmBtn', 'deleteModal',
      'deleteCloseBtn', 'deleteMessage', 'deleteList',
      'deleteCancelBtn', 'deleteConfirmBtn', 'settingsModal', 'settingsCloseBtn',
      'settingsSaveBtn', 'checkUpdatesNowBtn', 'currentVersion', 'aboutVersion',
      'contextMenu', 'toastContainer', 'particlesCanvas', 'settingShowHidden',
      'settingSingleClick', 'settingConfirmDelete', 'settingAnimations',
      'settingParticles', 'settingAutoUpdates', 'settingAutoDownload',
      'settingNotifyUpdates', 'settingDefaultSort',
      'networkDriveModal', 'networkDriveCloseBtn', 'networkDriveName', 'networkDrivePath',
      'networkDriveUser', 'networkDrivePass', 'networkDriveHint', 'networkDriveCancelBtn',
      'networkDriveAddBtn', 'manageNetworkDrivesModal', 'manageNetworkDrivesCloseBtn',
      'networkDrivesList', 'addAnotherNetworkDriveBtn', 'manageNetworkDrivesDoneBtn'
    ];
    ids.forEach((id) => {
      this.elements[id] = document.getElementById(id);
    });
    this.elements.viewBtns = document.querySelectorAll('.view-btn');
    this.elements.tabBtns = document.querySelectorAll('.tab-btn');
    this.elements.tabPanels = document.querySelectorAll('.tab-panel');
    this.elements.themeOptions = document.querySelectorAll('.theme-option');
    this.elements.accentBtns = document.querySelectorAll('.accent-btn');
    this.elements.radioInputs = document.querySelectorAll('input[name="defaultView"]');
  }

  bindEvents() {
    this.elements.minimizeBtn.addEventListener('click', () => this.minimizeWindow());
    this.elements.maximizeBtn.addEventListener('click', () => this.maximizeWindow());
    this.elements.closeBtn.addEventListener('click', () => this.closeWindow());
    this.elements.backBtn.addEventListener('click', () => this.navigateBack());
    this.elements.forwardBtn.addEventListener('click', () => this.navigateForward());
    this.elements.upBtn.addEventListener('click', () => this.navigateUp());
    this.elements.refreshBtn.addEventListener('click', () => this.refresh());
    this.elements.homeBtn.addEventListener('click', () => this.goHome());
    this.elements.pathInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.navigateToPath(this.elements.pathInput.value.trim());
    });
    this.elements.goBtn.addEventListener('click', () => this.navigateToPath(this.elements.pathInput.value.trim()));
    this.elements.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
    this.elements.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.clearSearch();
    });
    this.elements.newFolderBtn.addEventListener('click', () => this.showNewFolderModal());
    this.elements.newFolderHereBtn.addEventListener('click', () => this.showNewFolderModal());
    this.elements.viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.setViewMode(btn.dataset.view));
    });
    this.elements.viewToggleBtn.addEventListener('click', () => this.cycleViewMode());
    this.elements.zoomIn.addEventListener('click', () => this.adjustZoom(0.1));
    this.elements.zoomOut.addEventListener('click', () => this.adjustZoom(-0.1));
    this.elements.sortBtn.addEventListener('click', () => this.cycleSort());
    this.elements.settingsBtn.addEventListener('click', () => this.showSettings());
    this.elements.addNetworkDriveBtn.addEventListener('click', () => this.showAddNetworkDriveModal());

    // Open external links inside the app safely via main process allowlist
    document.querySelectorAll('a[data-external]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.api.shell.openExternal(link.href);
      });
    });

    this.bindModalEvents();
    this.bindSidebarEvents();
    this.bindFileGridEvents();
    this.bindContextMenuEvents();
    this.bindSettingsEvents();
    this.bindUpdateEvents();
    this.bindWindowEvents();
    this.bindKeyboardShortcuts();
    this.bindDividerDrag();
    this.bindNetworkDriveEvents();
    this.bindMenuEvents();
  }

  bindMenuEvents() {
    window.api.menu.onNewFolder(() => this.showNewFolderModal());
    window.api.menu.onRefresh(() => this.refresh());
    window.api.menu.onSort((_e, sortBy) => this.setSort(sortBy));
    window.api.menu.onSortOrder((_e, order) => {
      this.sortOrder = order;
      window.api.config.set('sortOrder', order);
      this.refresh();
    });
    window.api.menu.onToggleHidden(() => {
      this.showHidden = !this.showHidden;
      this.elements.settingShowHidden.checked = this.showHidden;
      window.api.config.set('showHiddenFiles', this.showHidden);
      this.refresh();
    });
    window.api.menu.onBack(() => this.navigateBack());
    window.api.menu.onForward(() => this.navigateForward());
    window.api.menu.onUp(() => this.navigateUp());
    window.api.menu.onGoHome(() => this.goHome());
    window.api.menu.onGoDesktop(() => this.navigateToPath(this.specialFolders.desktop));
    window.api.menu.onGoDocuments(() => this.navigateToPath(this.specialFolders.documents));
    window.api.menu.onGoDownloads(() => this.navigateToPath(this.specialFolders.downloads));
    window.api.menu.onCheckUpdates(() => this.manualUpdateCheck());
    window.api.menu.onAbout(() => {
      this.switchTab('about');
      this.showModal('settingsModal');
    });
    window.api.menu.onAddNetworkDrive(() => this.showAddNetworkDriveModal());
    window.api.menu.onManageNetworkDrives(() => this.showManageNetworkDrivesModal());
  }

  bindModalEvents() {
    this.elements.modalOverlay.addEventListener('click', () => this.closeAllModals());

    [this.elements.updateCloseBtn, this.elements.updateLaterBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('updateModal'));
    });
    this.elements.updateNowBtn.addEventListener('click', () => this.downloadUpdate());

    [this.elements.newFolderCloseBtn, this.elements.newFolderCancelBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('newFolderModal'));
    });
    this.elements.newFolderCreateBtn.addEventListener('click', () => this.createFolder());
    this.elements.newFolderName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.createFolder();
      if (e.key === 'Escape') this.hideModal('newFolderModal');
    });

    [this.elements.renameCloseBtn, this.elements.renameCancelBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('renameModal'));
    });
    this.elements.renameConfirmBtn.addEventListener('click', () => this.renameItem());
    this.elements.renameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.renameItem();
      if (e.key === 'Escape') this.hideModal('renameModal');
    });

    [this.elements.deleteCloseBtn, this.elements.deleteCancelBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('deleteModal'));
    });
    this.elements.deleteConfirmBtn.addEventListener('click', () => this.deleteItems());

    [this.elements.settingsCloseBtn, this.elements.settingsSaveBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('settingsModal'));
    });

    [this.elements.networkDriveCloseBtn, this.elements.networkDriveCancelBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('networkDriveModal'));
    });
    this.elements.networkDriveAddBtn.addEventListener('click', () => this.addNetworkDrive());
    [
      this.elements.networkDriveName,
      this.elements.networkDrivePath,
      this.elements.networkDriveUser,
      this.elements.networkDrivePass
    ].forEach((input) => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.addNetworkDrive();
      });
    });

    [this.elements.manageNetworkDrivesCloseBtn, this.elements.manageNetworkDrivesDoneBtn].forEach((btn) => {
      btn.addEventListener('click', () => this.hideModal('manageNetworkDrivesModal'));
    });
    this.elements.addAnotherNetworkDriveBtn.addEventListener('click', () => {
      this.hideModal('manageNetworkDrivesModal');
      this.showAddNetworkDriveModal();
    });
  }

  bindSidebarEvents() {
    [this.elements.quickAccessNav, this.elements.drivesNav, this.elements.networkNav].forEach((nav) => {
      nav.addEventListener('click', (e) => {
        const item = e.target.closest('.sidebar-item');
        if (item && item.dataset.path) {
          this.setSidebarActive(item);
          this.navigateToPath(item.dataset.path);
        }
      });
    });
  }

  bindFileGridEvents() {
    // Single delegated event listener set on #fileGrid
    this.elements.fileGrid.addEventListener('click', (e) => this.handleFileGridClick(e));
    this.elements.fileGrid.addEventListener('dblclick', (e) => this.handleFileGridDblClick(e));
    this.elements.fileGrid.addEventListener('contextmenu', (e) => this.showContextMenu(e));
    this.elements.fileGrid.addEventListener('dragover', (e) => this.handleDragOver(e));
    this.elements.fileGrid.addEventListener('dragleave', (e) => this.handleDragLeave(e));
    this.elements.fileGrid.addEventListener('drop', (e) => this.handleDrop(e));
    this.elements.fileGrid.addEventListener('dragstart', (e) => this.handleDragStart(e));
    this.elements.fileGrid.addEventListener('dragend', (e) => this.handleDragEnd(e));
    this.elements.fileGrid.addEventListener('keydown', (e) => this.handleFileGridKeydown(e));
  }

  bindContextMenuEvents() {
    this.elements.contextMenu.addEventListener('click', (e) => {
      const item = e.target.closest('.context-menu-item');
      if (item) this.handleContextAction(item.dataset.action);
    });
    document.addEventListener('click', () => this.hideContextMenu());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hideContextMenu();
        this.closeAllModals();
      }
    });
  }

  bindSettingsEvents() {
    this.elements.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
    });
    this.elements.themeOptions.forEach((btn) => {
      btn.addEventListener('click', () => this.setTheme(btn.dataset.theme));
    });
    this.elements.accentBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.setAccentColor(btn.dataset.accent));
    });
    this.elements.radioInputs.forEach((input) => {
      input.addEventListener('change', () => this.setDefaultView(input.value));
    });
    this.elements.settingShowHidden.addEventListener('change', (e) => this.setShowHidden(e.target.checked));
    this.elements.settingSingleClick.addEventListener('change', (e) => this.setSingleClick(e.target.checked));
    this.elements.settingConfirmDelete.addEventListener('change', (e) => this.setConfirmDelete(e.target.checked));
    this.elements.settingAnimations.addEventListener('change', (e) => this.setAnimations(e.target.checked));
    this.elements.settingParticles.addEventListener('change', (e) => this.setParticles(e.target.checked));
    this.elements.settingAutoUpdates.addEventListener('change', (e) => this.setAutoCheckUpdates(e.target.checked));
    this.elements.settingAutoDownload.addEventListener('change', (e) => this.setAutoDownload(e.target.checked));
    this.elements.settingNotifyUpdates.addEventListener('change', (e) => this.setNotifyUpdates(e.target.checked));
    this.elements.settingDefaultSort.addEventListener('change', (e) => this.setDefaultSort(e.target.value));
    this.elements.checkUpdatesNowBtn.addEventListener('click', () => this.manualUpdateCheck());
  }

  bindUpdateEvents() {
    window.api.updates.onChecking(() => this.onUpdateChecking());
    window.api.updates.onAvailable((info) => this.onUpdateAvailable(info));
    window.api.updates.onNotAvailable((info) => this.onUpdateNotAvailable(info));
    window.api.updates.onError((err) => this.onUpdateError(err));
    window.api.updates.onProgress((progress) => this.onUpdateProgress(progress));
    window.api.updates.onDownloaded((info) => this.onUpdateDownloaded(info));
  }

  bindWindowEvents() {
    window.addEventListener('focus', () => this.refresh(true));
  }

  bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === 'n' && e.shiftKey) {
          e.preventDefault();
          this.showNewFolderModal();
          return;
        }
        if (key === 'm' && e.shiftKey) {
          e.preventDefault();
          this.showAddNetworkDriveModal();
          return;
        }
        switch (key) {
          case 'w': e.preventDefault(); this.closeWindow(); break;
          case 'f': e.preventDefault(); this.elements.searchInput.focus(); break;
          case 'a': e.preventDefault(); this.selectAll(); break;
          case 'c': this.copySelected(); break;
          case 'v': this.pasteClipboard(); break;
          case 'x': this.cutSelected(); break;
          case '=': case '+': e.preventDefault(); this.adjustZoom(0.1); break;
          case '-': e.preventDefault(); this.adjustZoom(-0.1); break;
          case '0': e.preventDefault(); this.resetZoom(); break;
          case 'r': e.preventDefault(); this.refresh(); break;
          case 'd': e.preventDefault(); this.requestDelete(); break;
        }
      } else {
        switch (e.key) {
          case 'F5': e.preventDefault(); this.refresh(); break;
          case 'F2': e.preventDefault(); this.renameSelected(); break;
          case 'Delete': e.preventDefault(); this.requestDelete(); break;
          case 'Enter': this.openSelected(); break;
          case 'Backspace': this.navigateBack(); break;
          case 'ArrowUp': case 'ArrowDown': case 'ArrowLeft': case 'ArrowRight':
            this.handleArrowKeys(e.key);
            break;
          case 'Escape': this.clearSelection(); this.clearSearch(); break;
        }
      }

      if (e.altKey) {
        switch (e.key) {
          case 'ArrowLeft': e.preventDefault(); this.navigateBack(); break;
          case 'ArrowRight': e.preventDefault(); this.navigateForward(); break;
          case 'ArrowUp': e.preventDefault(); this.navigateUp(); break;
          case 'Home': e.preventDefault(); this.goHome(); break;
        }
      }
    });
  }

  bindDividerDrag() {
    let isDragging = false;
    const divider = this.elements.divider;
    const sidebar = this.elements.sidebar;

    divider.addEventListener('mousedown', (e) => {
      isDragging = true;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const newWidth = Math.max(190, Math.min(420, e.clientX));
      sidebar.style.width = `${newWidth}px`;
      document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    });
  }

  bindNetworkDriveEvents() {
    this.elements.networkDrivePath.addEventListener('input', (e) => {
      const val = e.target.value;
      if (val && !val.startsWith('\\\\')) {
        e.target.value = `\\\\${val.replace(/^\\+/, '')}`;
      }
    });
  }

  async init() {
    await this.loadConfig();
    await this.loadDrives();
    await this.loadSpecialFolders();
    this.buildSidebar();
    this.applyTheme();
    this.applyAccentColor();
    this.setAnimations(this.animationsEnabled);
    this.updateViewButtons();
    this.checkForUpdatesOnStart();

    const lastPath = await window.api.config.get('lastPath');
    if (lastPath) {
      await this.navigateToPath(lastPath);
    } else {
      await this.goHome();
    }
    this.updateNavigationButtons();
    this.checkMaximizedState();
  }

  async loadConfig() {
    this.theme = (await window.api.config.get('theme')) || 'dark';
    this.showHidden = Boolean(await window.api.config.get('showHiddenFiles'));
    this.sortBy = (await window.api.config.get('sortBy')) || 'name';
    this.sortOrder = (await window.api.config.get('sortOrder')) || 'asc';
    this.animationsEnabled = (await window.api.config.get('animationsEnabled')) !== false;
    const savedParticles = await window.api.config.get('particlesEnabled');
    this.particlesEnabled = savedParticles === undefined ? true : Boolean(savedParticles);
    this.accentColor = (await window.api.config.get('accentColor')) || '#f5f5f7';
    this.autoCheckUpdates = (await window.api.config.get('autoCheckUpdates')) !== false;
    this.autoDownload = Boolean(await window.api.config.get('autoDownload'));
    this.notifyUpdates = (await window.api.config.get('notifyUpdates')) !== false;
    this.viewMode = (await window.api.config.get('defaultView')) || 'grid';
    this.confirmDelete = (await window.api.config.get('confirmDelete')) !== false;
    this.singleClick = Boolean(await window.api.config.get('singleClick'));

    this.elements.settingShowHidden.checked = this.showHidden;
    this.elements.settingSingleClick.checked = this.singleClick;
    this.elements.settingConfirmDelete.checked = this.confirmDelete;
    this.elements.settingAnimations.checked = this.animationsEnabled;
    this.elements.settingParticles.checked = this.particlesEnabled;
    this.elements.settingAutoUpdates.checked = this.autoCheckUpdates;
    this.elements.settingAutoDownload.checked = this.autoDownload;
    this.elements.settingNotifyUpdates.checked = this.notifyUpdates;
    this.elements.settingDefaultSort.value = this.sortBy;

    const viewRadio = document.querySelector(`input[name="defaultView"][value="${this.viewMode}"]`);
    if (viewRadio) viewRadio.checked = true;
  }

  async loadDrives() {
    const result = await window.api.fs.getDrives();
    this.drives = result || [];
    this.networkDrives = this.drives.filter((d) => d.isNetwork);
  }

  async loadSpecialFolders() {
    this.specialFolders = (await window.api.fs.getSpecialFolders()) || {};
  }

  buildSidebar() {
    const quickAccessItems = [
      { name: 'Desktop', path: this.specialFolders.desktop, icon: SVG_ICONS.desktop },
      { name: 'Documents', path: this.specialFolders.documents, icon: SVG_ICONS.doc },
      { name: 'Downloads', path: this.specialFolders.downloads, icon: SVG_ICONS.download },
      { name: 'Pictures', path: this.specialFolders.pictures, icon: SVG_ICONS.pic },
      { name: 'Music', path: this.specialFolders.music, icon: SVG_ICONS.music },
      { name: 'Videos', path: this.specialFolders.videos, icon: SVG_ICONS.film }
    ].filter((i) => Boolean(i.path));

    this.elements.quickAccessNav.innerHTML = quickAccessItems
      .map(
        (item) =>
          `<div class="sidebar-item" data-path="${this.escapeHtml(item.path)}"><span class="icon">${item.icon}</span><span>${this.escapeHtml(item.name)}</span></div>`
      )
      .join('');

    const localDrives = this.drives.filter((d) => !d.isNetwork);
    this.elements.drivesNav.innerHTML = localDrives
      .map(
        (drive) =>
          `<div class="sidebar-item" data-path="${this.escapeHtml(drive.path)}"><span class="icon">${SVG_ICONS.drive}</span><span>${this.escapeHtml(drive.label || drive.path)}</span></div>`
      )
      .join('');

    this.renderNetworkDrives();
  }

  renderNetworkDrives() {
    this.elements.networkNav.innerHTML = this.networkDrives
      .map(
        (drive) =>
          `<div class="sidebar-item network-drive" data-path="${this.escapeHtml(drive.path)}"><span class="icon">${SVG_ICONS.network}</span><span>${this.escapeHtml(drive.label || drive.name || drive.path)}</span></div>`
      )
      .join('');
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
  }

  setSidebarActive(activeItem) {
    document.querySelectorAll('.sidebar-item').forEach((item) => item.classList.remove('active'));
    activeItem.classList.add('active');
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    this.elements.themeOptions.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === this.theme);
    });
    if (this.particlesEnabled) {
      this.startParticles();
    } else {
      this.stopParticles();
    }
  }

  getContrastColor(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return '#0b0b0c';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.55 ? '#0b0b0c' : '#ffffff';
  }

  applyAccentColor() {
    const fg = this.getContrastColor(this.accentColor);
    document.documentElement.style.setProperty('--accent', this.accentColor);
    document.documentElement.style.setProperty('--accent-hover', this.adjustColor(this.accentColor, 18));
    document.documentElement.style.setProperty('--accent-fg', fg);
    document.documentElement.style.setProperty('--accent-light', this.hexToRgba(this.accentColor, 0.14));
    document.documentElement.style.setProperty('--bg-selected', this.hexToRgba(this.accentColor, 0.12));
    this.elements.accentBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === this.accentColor);
    });
  }

  adjustColor(hex, amount) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
    const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = (num >> 16) & 0xff;
    const g = (num >> 8) & 0xff;
    const b = num & 0xff;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  startParticles() {
    if (!this.particlesEnabled) return;
    if (this.animationFrame) return;

    const canvas = this.elements.particlesCanvas;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    if (!this.particleResizeHandler) {
      this.particleResizeHandler = resize;
      window.addEventListener('resize', this.particleResizeHandler);
    }

    this.particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.8 + 0.8,
      speed: Math.random() * 0.35 + 0.15,
      sway: Math.random() * 0.35 - 0.175,
      opacity: Math.random() * 0.5 + 0.35
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';

      this.particles.forEach((p) => {
        p.y += p.speed;
        p.x += p.sway * Math.sin(p.y * 0.01);

        if (p.y > canvas.height) {
          p.y = -6;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;

        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      this.animationFrame = requestAnimationFrame(animate);
    };

    animate();
  }

  stopParticles() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
    if (this.particleResizeHandler) {
      window.removeEventListener('resize', this.particleResizeHandler);
      this.particleResizeHandler = null;
    }
    const canvas = this.elements.particlesCanvas;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  async checkForUpdatesOnStart() {
    const version = await window.api.version();
    this.elements.currentVersion.textContent = `v${version}`;
    this.elements.aboutVersion.textContent = `Version ${version}`;

    if (this.autoCheckUpdates) {
      window.api.updates.check(true);
    }
  }

  async manualUpdateCheck() {
    this.showToast('Checking for updates...', 'info');
    const result = await window.api.updates.check(false);
    if (!result.success) {
      this.showToast('Failed to check for updates', 'error');
    }
  }

  onUpdateChecking() {
    // Intentionally silent unless user requests feedback
  }

  onUpdateAvailable(info) {
    this.updateInfo = info;
    if (!this.notifyUpdates) return;

    this.elements.updateVersion.textContent = info.version;
    this.elements.updateDescription.textContent = `Version ${info.version} is available${
      info.releaseDate ? ` (released ${new Date(info.releaseDate).toLocaleDateString()})` : ''
    }.`;

    if (info.releaseNotes) {
      this.elements.releaseNotes.innerHTML = `<h4>Release Notes</h4>${this.formatReleaseNotes(info.releaseNotes)}`;
      this.elements.releaseNotes.style.display = 'block';
    } else {
      this.elements.releaseNotes.style.display = 'none';
    }

    this.elements.updateProgress.style.display = 'none';
    this.elements.updateNowBtn.textContent = 'Download & Install';
    this.elements.updateNowBtn.disabled = false;
    this.showModal('updateModal');

    if (this.autoDownload) {
      this.downloadUpdate();
    }
  }

  formatReleaseNotes(notes) {
    // GitHub sends release notes as HTML ("<p>...</p>"), so strip the
    // tags and decode entities first, otherwise the raw tags show up
    // as literal text in the update popup.
    const raw = typeof notes === 'string' ? notes : '';
    const text = raw
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\/\s*(p|li|h[1-6]|div)\s*>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&amp;/g, '&');
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line)
      .map((line) => {
        if (line.startsWith('#')) return `<h4>${this.escapeHtml(line.replace(/^#+\s*/, ''))}</h4>`;
        if (line.startsWith('-') || line.startsWith('*')) return `<li>${this.escapeHtml(line.replace(/^[-*]\s*/, ''))}</li>`;
        return `<p>${this.escapeHtml(line)}</p>`;
      })
      .join('\n');
  }

  onUpdateNotAvailable(info) {
    if (info && !info.silent) {
      this.showToast(`Up to date (v${info.version})`, 'success');
    }
  }

  onUpdateError(err) {
    this.showToast(`Update check failed: ${err}`, 'error');
  }

  onUpdateProgress(progress) {
    const pct = Math.round(progress.percent || 0);
    this.elements.updateProgress.style.display = 'block';
    this.elements.progressFill.style.width = `${pct}%`;
    this.elements.progressText.textContent = `Downloading... ${pct}% (${this.formatBytes(progress.bytesPerSecond || 0)}/s)`;
    this.elements.updateNowBtn.disabled = true;
    this.elements.updateNowBtn.textContent = 'Downloading...';
  }

  onUpdateDownloaded(info) {
    this.elements.updateProgress.style.display = 'none';
    this.elements.updateNowBtn.textContent = 'Install & Restart';
    this.elements.updateNowBtn.disabled = false;
    this.elements.updateDescription.textContent = `Version ${info.version} has been downloaded and is ready to install.`;
    if (this.notifyUpdates) {
      this.showToast('Update ready. Click Install & Restart to apply.', 'success');
    }
  }

  async downloadUpdate() {
    if (this.elements.updateNowBtn.textContent === 'Install & Restart') {
      this.installUpdate();
      return;
    }
    this.elements.updateNowBtn.disabled = true;
    this.elements.updateNowBtn.textContent = 'Downloading...';
    const result = await window.api.updates.download();
    if (!result.success) {
      this.showToast(`Download failed: ${result.error}`, 'error');
      this.elements.updateNowBtn.disabled = false;
      this.elements.updateNowBtn.textContent = 'Download & Install';
    }
  }

  installUpdate() {
    this.showToast('Installing update...', 'info');
    window.api.updates.install();
  }

  formatBytes(bytes, decimals = 1) {
    if (!bytes) return '0 B';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  showModal(modalId) {
    this.elements.modalOverlay.classList.add('visible');
    this.elements[modalId].classList.add('visible');
    const focusable = this.elements[modalId].querySelector('button, input, select');
    if (focusable) setTimeout(() => focusable.focus(), 60);
  }

  hideModal(modalId) {
    this.elements[modalId].classList.remove('visible');
    const anyVisible = document.querySelector('.modal.visible');
    if (!anyVisible) this.elements.modalOverlay.classList.remove('visible');
  }

  closeAllModals() {
    document.querySelectorAll('.modal.visible').forEach((m) => m.classList.remove('visible'));
    this.elements.modalOverlay.classList.remove('visible');
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = {
      success: SVG_ICONS.check,
      error: SVG_ICONS.x,
      warning: SVG_ICONS.warning,
      info: SVG_ICONS.info
    };
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || SVG_ICONS.info}</span>
      <span class="toast-message">${this.escapeHtml(message)}</span>
      <button class="toast-close" aria-label="Dismiss">${SVG_ICONS.x}</button>
    `;
    toast.querySelector('.toast-close').addEventListener('click', () => this.removeToast(toast));
    this.elements.toastContainer.appendChild(toast);
    setTimeout(() => this.removeToast(toast), 4500);
  }

  removeToast(toast) {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 200);
  }

  async navigateToPath(targetPath, pushHistory = true, preserveSelection = false) {
    if (!targetPath) return;

    try {
      const normalized = navigator.userAgent.includes('Win') ? targetPath.replace(/\//g, '\\') : targetPath;
      const result = await window.api.fs.readDirectory(normalized, { showHidden: this.showHidden });

      if (!result.success) {
        this.showToast(`Cannot access folder: ${result.error}`, 'error');
        return;
      }

      if (pushHistory) {
        this.addToHistory(normalized);
      }

      const previousSelection = preserveSelection ? new Set(this.selectedItems) : new Set();

      this.currentPath = normalized;
      this.currentItems = result.items || [];

      if (preserveSelection) {
        const validPaths = new Set(this.currentItems.map((i) => i.path));
        this.selectedItems = new Set([...previousSelection].filter((p) => validPaths.has(p)));
      } else {
        this.selectedItems.clear();
        this.lastSelectedPath = null;
      }

      const itemsToRender = this.searchQuery
        ? this.currentItems.filter((item) => item.name.toLowerCase().includes(this.searchQuery))
        : this.currentItems;

      this.renderFileGrid(itemsToRender);
      this.updateAddressBar(normalized);
      this.updateStatusBar(itemsToRender);
      this.updateNavigationButtons();
      this.updatePathDisplay(normalized);
      this.updateSelectionCount();
      await this.updateStorageInfo(normalized);
      await window.api.config.set('lastPath', normalized);
    } catch (err) {
      this.showToast(`Navigation error: ${err.message}`, 'error');
    }
  }

  addToHistory(targetPath) {
    if (this.history[this.historyIndex] === targetPath) return;
    this.history = this.history.slice(0, this.historyIndex + 1);
    this.history.push(targetPath);
    this.historyIndex = this.history.length - 1;
    if (this.history.length > 50) {
      this.history.shift();
      this.historyIndex--;
    }
  }

  navigateBack() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.navigateToPath(this.history[this.historyIndex], false);
    }
  }

  navigateForward() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.navigateToPath(this.history[this.historyIndex], false);
    }
  }

  navigateUp() {
    if (this.currentPath) {
      const parent = this.getParentPath(this.currentPath);
      if (parent && parent !== this.currentPath) {
        this.navigateToPath(parent);
      }
    }
  }

  getParentPath(dirPath) {
    const trimmed = dirPath.replace(/[\\/]+$/, '');
    if (/^[a-zA-Z]:$/.test(trimmed)) return `${trimmed}\\`;
    if (trimmed === '') return '/';
    const lastSlash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
    if (lastSlash === -1) return null;
    if (lastSlash === 0) return '/';
    const candidate = trimmed.substring(0, lastSlash);
    if (/^[a-zA-Z]:$/.test(candidate)) return `${candidate}\\`;
    return candidate;
  }

  async goHome() {
    const fallback = navigator.userAgent.includes('Win') ? 'C:\\' : '/';
    await this.navigateToPath(this.specialFolders.documents || this.specialFolders.home || fallback);
  }

  refresh(preserveSelection = false) {
    if (this.currentPath) {
      this.navigateToPath(this.currentPath, false, preserveSelection);
    }
  }

  handleSearch(query) {
    this.searchQuery = query.toLowerCase().trim();
    if (this.searchQuery) {
      this.filterFileGrid();
    } else {
      this.renderFileGrid(this.currentItems);
      this.updateStatusBar(this.currentItems);
    }
  }

  clearSearch() {
    this.searchQuery = '';
    this.elements.searchInput.value = '';
    this.renderFileGrid(this.currentItems);
    this.updateStatusBar(this.currentItems);
  }

  filterFileGrid() {
    const filtered = this.currentItems.filter((item) => item.name.toLowerCase().includes(this.searchQuery));
    this.renderFileGrid(filtered);
    this.updateStatusBar(filtered);
  }

  renderFileGrid(items) {
    const grid = this.elements.fileGrid;
    grid.className = `file-grid ${this.viewMode}-view`;
    grid.style.setProperty('--zoom', this.zoomLevel);

    if (!items || items.length === 0) {
      grid.innerHTML = '';
      this.elements.emptyState.classList.add('visible');
      return;
    }

    this.elements.emptyState.classList.remove('visible');
    grid.innerHTML = items.map((item) => this.createFileItemHTML(item)).join('');
  }

  createFileItemHTML(item) {
    const icon = this.getFileIcon(item);
    const sizeStr = item.isDirectory ? '' : this.formatBytes(item.size);
    const dateStr = item.modified ? new Date(item.modified).toLocaleDateString() : '';
    const typeStr = item.isDirectory
      ? 'Folder'
      : item.extension
        ? item.extension.slice(1).toUpperCase()
        : 'File';
    const selected = this.selectedItems.has(item.path);
    const cssClass = this.viewMode === 'list' ? 'list-row' : this.viewMode === 'compact' ? 'compact' : '';
    const kindClass = item.isDirectory ? 'is-dir' : 'is-file';

    return `
      <div class="file-item ${cssClass} ${kindClass} ${selected ? 'selected' : ''}"
           draggable="true"
           data-path="${this.escapeHtml(item.path)}"
           data-name="${this.escapeHtml(item.name)}"
           data-is-dir="${item.isDirectory}"
           tabindex="0"
           role="gridcell"
           aria-selected="${selected}">
        ${this.viewMode !== 'list' ? `<div class="file-checkbox" aria-hidden="true">${SVG_ICONS.check}</div>` : ''}
        <div class="file-icon" aria-hidden="true">${icon}</div>
        <div class="file-name" title="${this.escapeHtml(item.name)}">${this.escapeHtml(item.name)}</div>
        <div class="file-meta">
          ${!item.isDirectory ? `<span class="file-size">${sizeStr}</span>` : '<span class="file-size">--</span>'}
          <span class="file-date">${dateStr}</span>
          <span class="file-type">${typeStr}</span>
        </div>
      </div>
    `;
  }

  getFileIcon(item) {
    if (item.isDirectory) return SVG_ICONS.folder;
    const ext = item.extension || '';
    if (['.txt', '.md', '.pdf', '.doc', '.docx', '.rtf', '.csv'].includes(ext)) return SVG_ICONS.text;
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.ico'].includes(ext)) return SVG_ICONS.image;
    if (['.mp4', '.mkv', '.avi', '.mov', '.webm'].includes(ext)) return SVG_ICONS.video;
    if (['.mp3', '.wav', '.flac', '.ogg', '.m4a'].includes(ext)) return SVG_ICONS.audio;
    if (['.zip', '.rar', '.7z', '.tar', '.gz'].includes(ext)) return SVG_ICONS.archive;
    if (['.js', '.ts', '.jsx', '.tsx', '.json', '.html', '.css', '.scss', '.py', '.rs', '.go', '.java', '.cs', '.c', '.cpp'].includes(ext)) return SVG_ICONS.code;
    if (['.db', '.sqlite', '.sql'].includes(ext)) return SVG_ICONS.database;
    if (['.iso', '.img', '.dmg'].includes(ext)) return SVG_ICONS.disc;
    if (['.sh', '.bat', '.ps1', '.exe', '.msi'].includes(ext)) return SVG_ICONS.terminal;
    return SVG_ICONS.file;
  }

  handleFileGridClick(e) {
    const item = e.target.closest('.file-item');
    if (!item) {
      this.clearSelection();
      return;
    }

    const itemPath = item.dataset.path;
    const isDir = item.dataset.isDir === 'true';

    if (e.ctrlKey || e.metaKey) {
      this.toggleSelection(itemPath, item);
      return;
    }
    if (e.shiftKey && this.lastSelectedPath) {
      this.selectRange(this.lastSelectedPath, itemPath);
      return;
    }

    if (this.singleClick) {
      this.selectOnly(itemPath, item);
      this.openItem(itemPath, isDir);
      return;
    }

    const now = Date.now();
    const isDoubleClick = now - this.lastClickTime < 300 && this.lastClickPath === itemPath;
    if (isDoubleClick) {
      this.openItem(itemPath, isDir);
    } else {
      this.selectOnly(itemPath, item);
    }
    this.lastClickTime = now;
    this.lastClickPath = itemPath;
  }

  handleFileGridDblClick(e) {
    if (this.singleClick) return;
    const item = e.target.closest('.file-item');
    if (item) {
      this.openItem(item.dataset.path, item.dataset.isDir === 'true');
    }
  }

  handleFileGridKeydown(e) {
    const focused = document.activeElement;
    if (!focused || !focused.classList.contains('file-item')) return;

    const items = Array.from(this.elements.fileGrid.querySelectorAll('.file-item'));
    const index = items.indexOf(focused);
    if (index === -1) return;

    let newIndex = index;
    const cols = this.getGridColumns();

    switch (e.key) {
      case 'ArrowRight': e.preventDefault(); newIndex = Math.min(index + 1, items.length - 1); break;
      case 'ArrowLeft': e.preventDefault(); newIndex = Math.max(index - 1, 0); break;
      case 'ArrowDown': e.preventDefault(); newIndex = Math.min(index + cols, items.length - 1); break;
      case 'ArrowUp': e.preventDefault(); newIndex = Math.max(index - cols, 0); break;
      case 'Home': e.preventDefault(); newIndex = 0; break;
      case 'End': e.preventDefault(); newIndex = items.length - 1; break;
      case 'Enter':
        e.preventDefault();
        this.openItem(focused.dataset.path, focused.dataset.isDir === 'true');
        return;
      case 'F2':
        e.preventDefault();
        this.showRenameModal(focused.dataset.path, focused.dataset.name);
        return;
      case 'Delete':
        e.preventDefault();
        this.requestDelete();
        return;
      case ' ':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          this.toggleSelection(focused.dataset.path, focused);
        }
        return;
    }

    if (newIndex !== index) {
      items[newIndex].focus();
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
        this.selectOnly(items[newIndex].dataset.path, items[newIndex]);
      }
    }
  }

  getGridColumns() {
    if (this.viewMode === 'list') return 1;
    const grid = this.elements.fileGrid;
    const baseWidth = this.viewMode === 'compact' ? 104 : 136;
    const gap = this.viewMode === 'compact' ? 6 : 10;
    const itemWidth = baseWidth * this.zoomLevel + gap;
    return Math.max(1, Math.floor(grid.clientWidth / itemWidth));
  }

  selectOnly(itemPath, item) {
    this.clearSelection();
    this.addSelection(itemPath, item);
  }

  toggleSelection(itemPath, item) {
    if (this.selectedItems.has(itemPath)) {
      this.removeSelection(itemPath, item);
    } else {
      this.addSelection(itemPath, item);
    }
  }

  addSelection(itemPath, item) {
    this.selectedItems.add(itemPath);
    if (item) {
      item.classList.add('selected');
      item.setAttribute('aria-selected', 'true');
    }
    this.lastSelectedPath = itemPath;
    this.updateSelectionCount();
  }

  removeSelection(itemPath, item) {
    this.selectedItems.delete(itemPath);
    if (item) {
      item.classList.remove('selected');
      item.setAttribute('aria-selected', 'false');
    }
    this.updateSelectionCount();
  }

  clearSelection() {
    this.elements.fileGrid.querySelectorAll('.file-item.selected').forEach((item) => {
      item.classList.remove('selected');
      item.setAttribute('aria-selected', 'false');
    });
    this.selectedItems.clear();
    this.updateSelectionCount();
  }

  selectRange(startPath, endPath) {
    const items = Array.from(this.elements.fileGrid.querySelectorAll('.file-item'));
    const startIdx = items.findIndex((i) => i.dataset.path === startPath);
    const endIdx = items.findIndex((i) => i.dataset.path === endPath);
    if (startIdx === -1 || endIdx === -1) return;
    const [min, max] = [startIdx, endIdx].sort((a, b) => a - b);
    for (let i = min; i <= max; i++) {
      this.addSelection(items[i].dataset.path, items[i]);
    }
  }

  updateSelectionCount() {
    const count = this.selectedItems.size;
    this.elements.selectionCount.textContent = count > 0 ? `${count} selected` : '';
    this.updateContextMenuState();
  }

  getSelectedPaths() {
    return Array.from(this.selectedItems);
  }

  async openItem(itemPath, isDir) {
    if (isDir) {
      await this.navigateToPath(itemPath);
    } else {
      const result = await window.api.fs.open(itemPath);
      if (!result.success) {
        this.showToast(`Cannot open file: ${result.error}`, 'error');
      }
    }
  }

  showNewFolderModal() {
    this.elements.newFolderName.value = 'New Folder';
    this.elements.newFolderHint.textContent = '';
    this.showModal('newFolderModal');
    setTimeout(() => this.elements.newFolderName.select(), 80);
  }

  async createFolder() {
    const name = this.elements.newFolderName.value.trim();
    if (!name) {
      this.elements.newFolderHint.textContent = 'Please enter a folder name.';
      return;
    }
    if (!this.currentPath) return;

    const result = await window.api.fs.createFolder(this.currentPath, name);
    if (result.success) {
      this.hideModal('newFolderModal');
      this.showToast('Folder created', 'success');
      this.refresh();
    } else {
      this.elements.newFolderHint.textContent = result.error;
    }
  }

  showRenameModal(itemPath, currentName) {
    this.elements.renameInput.value = currentName;
    this.elements.renameInput.dataset.path = itemPath;
    this.elements.renameInput.dataset.originalName = currentName;
    this.showModal('renameModal');
    setTimeout(() => this.elements.renameInput.select(), 80);
  }

  async renameItem() {
    const input = this.elements.renameInput;
    const itemPath = input.dataset.path;
    const originalName = input.dataset.originalName || '';
    const newName = input.value.trim();

    if (!newName || newName === originalName) {
      this.hideModal('renameModal');
      return;
    }

    const result = await window.api.fs.rename(itemPath, newName);
    if (result.success) {
      this.hideModal('renameModal');
      this.showToast('Renamed', 'success');
      this.refresh();
    } else {
      this.showToast(`Rename failed: ${result.error}`, 'error');
    }
  }

  requestDelete() {
    const paths = this.getSelectedPaths();
    if (paths.length === 0) return;

    if (this.confirmDelete) {
      this.showDeleteModal();
    } else {
      this.deleteItems();
    }
  }

  showDeleteModal() {
    const paths = this.getSelectedPaths();
    if (paths.length === 0) return;
    this.elements.deleteMessage.textContent = `Move ${paths.length} item${paths.length > 1 ? 's' : ''} to the Recycle Bin?`;
    this.elements.deleteList.innerHTML = paths
      .map((p) => `<li>${this.escapeHtml(p.split(/[\\/]/).pop())}</li>`)
      .join('');
    this.showModal('deleteModal');
  }

  async deleteItems() {
    const paths = this.getSelectedPaths();
    if (paths.length === 0) return;
    this.hideModal('deleteModal');

    const result = await window.api.fs.delete(paths);
    if (result.success) {
      this.showToast(`Moved ${paths.length} item${paths.length > 1 ? 's' : ''} to Recycle Bin`, 'success');
      this.clearSelection();
      this.refresh();
    } else {
      this.showToast(`Delete failed: ${result.error}`, 'error');
    }
  }

  copySelected() {
    const paths = this.getSelectedPaths();
    if (paths.length === 0) return;
    this.clipboard = { action: 'copy', paths };
    this.showToast(`Copied ${paths.length} item${paths.length > 1 ? 's' : ''}`, 'info');
  }

  cutSelected() {
    const paths = this.getSelectedPaths();
    if (paths.length === 0) return;
    this.clipboard = { action: 'cut', paths };
    this.showToast(`Cut ${paths.length} item${paths.length > 1 ? 's' : ''}`, 'info');
    this.elements.fileGrid.querySelectorAll('.file-item').forEach((item) => {
      item.style.opacity = paths.includes(item.dataset.path) ? '0.45' : '';
    });
  }

  async pasteClipboard() {
    if (!this.clipboard.paths.length || !this.currentPath) return;

    const { action, paths } = this.clipboard;
    let result;
    if (action === 'copy') {
      result = await window.api.fs.copy(paths, this.currentPath, false);
    } else {
      result = await window.api.fs.move(paths, this.currentPath, false);
      if (result.success) this.clipboard = { action: null, paths: [] };
    }

    if (result.success) {
      this.showToast(`${action === 'copy' ? 'Copied' : 'Moved'} ${paths.length} item${paths.length > 1 ? 's' : ''}`, 'success');
      this.refresh();
    } else {
      this.showToast(`${action} failed: ${result.error}`, 'error');
    }
  }

  selectAll() {
    this.elements.fileGrid.querySelectorAll('.file-item').forEach((item) => {
      this.addSelection(item.dataset.path, item);
    });
  }

  openSelected() {
    this.getSelectedPaths().forEach((itemPath) => {
      const item = this.findItemElement(itemPath);
      if (item) this.openItem(itemPath, item.dataset.isDir === 'true');
    });
  }

  findItemElement(itemPath) {
    return Array.from(this.elements.fileGrid.querySelectorAll('.file-item')).find(
      (el) => el.dataset.path === itemPath
    );
  }

  renameSelected() {
    const paths = this.getSelectedPaths();
    if (paths.length === 1) {
      const name = paths[0].split(/[\\/]/).pop();
      this.showRenameModal(paths[0], name);
    }
  }

  showContextMenu(e) {
    e.preventDefault();
    const item = e.target.closest('.file-item');
    if (item && !this.selectedItems.has(item.dataset.path)) {
      this.selectOnly(item.dataset.path, item);
    }

    const menu = this.elements.contextMenu;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let x = e.clientX;
    let y = e.clientY;

    if (x + 190 > viewportWidth) x = viewportWidth - 190;
    if (y + 290 > viewportHeight) y = viewportHeight - 290;

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.classList.add('visible');
    this.updateContextMenuState();
  }

  hideContextMenu() {
    this.elements.contextMenu.classList.remove('visible');
  }

  updateContextMenuState() {
    const count = this.selectedItems.size;
    this.elements.contextMenu.querySelectorAll('.context-menu-item').forEach((item) => {
      const action = item.dataset.action;
      if (['cut', 'copy', 'rename', 'duplicate', 'delete', 'properties', 'open'].includes(action)) {
        item.style.display = count > 0 ? 'flex' : 'none';
      }
      if (action === 'rename' && count !== 1) item.style.display = 'none';
      if (action === 'openWith' && count !== 1) item.style.display = 'none';
    });
  }

  handleContextAction(action) {
    this.hideContextMenu();
    const paths = this.getSelectedPaths();
    if (!paths.length && action !== 'paste') return;

    switch (action) {
      case 'open':
        this.openSelected();
        break;
      case 'openWith':
        window.api.fs.showInFolder(paths[0]);
        break;
      case 'cut':
        this.cutSelected();
        break;
      case 'copy':
        this.copySelected();
        break;
      case 'paste':
        this.pasteClipboard();
        break;
      case 'rename':
        this.showRenameModal(paths[0], paths[0].split(/[\\/]/).pop());
        break;
      case 'duplicate':
        this.duplicateItems(paths);
        break;
      case 'delete':
        this.requestDelete();
        break;
      case 'properties':
        this.showProperties(paths[0]);
        break;
    }
  }

  async duplicateItems(paths) {
    const result = await window.api.fs.duplicate(paths);
    if (result.success) {
      this.showToast(`Duplicated ${paths.length} item${paths.length > 1 ? 's' : ''}`, 'success');
      this.refresh();
    } else {
      this.showToast(`Duplicate failed: ${result.error}`, 'error');
    }
  }

  async showProperties(itemPath) {
    const result = await window.api.fs.getFileInfo(itemPath);
    if (!result.success) return;

    const details = [
      `Name: ${result.name}`,
      `Type: ${result.isDirectory ? 'Folder' : 'File'}`,
      `Size: ${result.isDirectory ? '--' : this.formatBytes(result.size)}`,
      `Modified: ${new Date(result.modified).toLocaleString()}`
    ].join('\n');

    this.showToast(details, 'info');
  }

  updateViewButtons() {
    this.elements.viewBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.view === this.viewMode));
  }

  setViewMode(mode) {
    this.viewMode = mode;
    this.updateViewButtons();
    const itemsToRender = this.searchQuery
      ? this.currentItems.filter((item) => item.name.toLowerCase().includes(this.searchQuery))
      : this.currentItems;
    this.renderFileGrid(itemsToRender);
    window.api.config.set('defaultView', mode);
  }

  cycleViewMode() {
    const modes = ['grid', 'list', 'compact'];
    const nextIdx = (modes.indexOf(this.viewMode) + 1) % modes.length;
    this.setViewMode(modes[nextIdx]);
  }

  adjustZoom(delta) {
    this.zoomLevel = Math.max(0.6, Math.min(1.8, Math.round((this.zoomLevel + delta) * 10) / 10));
    this.elements.zoomLevel.textContent = `${Math.round(this.zoomLevel * 100)}%`;
    this.elements.fileGrid.style.setProperty('--zoom', this.zoomLevel);
  }

  resetZoom() {
    this.zoomLevel = 1;
    this.elements.zoomLevel.textContent = '100%';
    this.elements.fileGrid.style.setProperty('--zoom', 1);
  }

  cycleSort() {
    const sorts = ['name', 'size', 'modified', 'created', 'type'];
    const nextIdx = (sorts.indexOf(this.sortBy) + 1) % sorts.length;
    this.setSort(sorts[nextIdx]);
    this.showToast(`Sorted by ${sorts[nextIdx]} (${this.sortOrder})`, 'info');
  }

  setSort(by) {
    if (this.sortBy === by) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = by;
      this.sortOrder = 'asc';
    }
    window.api.config.set('sortBy', this.sortBy);
    window.api.config.set('sortOrder', this.sortOrder);
    this.refresh(true);
  }

  setDefaultSort(value) {
    this.sortBy = value;
    window.api.config.set('sortBy', value);
    this.refresh(true);
  }

  setShowHidden(show) {
    this.showHidden = show;
    window.api.config.set('showHiddenFiles', show);
    this.refresh(true);
  }

  setSingleClick(enabled) {
    this.singleClick = enabled;
    window.api.config.set('singleClick', enabled);
  }

  setConfirmDelete(enabled) {
    this.confirmDelete = enabled;
    window.api.config.set('confirmDelete', enabled);
  }

  setAnimations(enabled) {
    this.animationsEnabled = enabled;
    window.api.config.set('animationsEnabled', enabled);
    document.documentElement.style.setProperty('--transition', enabled ? '140ms ease' : '0ms');
  }

  setParticles(enabled) {
    this.particlesEnabled = enabled;
    window.api.config.set('particlesEnabled', enabled);
    if (enabled) {
      this.startParticles();
    } else {
      this.stopParticles();
    }
  }

  setAutoCheckUpdates(enabled) {
    this.autoCheckUpdates = enabled;
    window.api.config.set('autoCheckUpdates', enabled);
  }

  setAutoDownload(enabled) {
    this.autoDownload = enabled;
    window.api.config.set('autoDownload', enabled);
  }

  setNotifyUpdates(enabled) {
    this.notifyUpdates = enabled;
    window.api.config.set('notifyUpdates', enabled);
  }

  setDefaultView(view) {
    this.setViewMode(view);
  }

  setTheme(theme) {
    this.theme = theme;
    window.api.config.set('theme', theme);
    this.applyTheme();
  }

  setAccentColor(color) {
    this.accentColor = color;
    window.api.config.set('accentColor', color);
    this.applyAccentColor();
  }

  switchTab(tab) {
    this.elements.tabBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
    this.elements.tabPanels.forEach((panel) => panel.classList.toggle('active', panel.id === `tab-${tab}`));
  }

  showSettings() {
    this.switchTab('general');
    this.showModal('settingsModal');
  }

  showAddNetworkDriveModal() {
    this.elements.networkDriveName.value = '';
    this.elements.networkDrivePath.value = '';
    this.elements.networkDriveUser.value = '';
    this.elements.networkDrivePass.value = '';
    this.elements.networkDriveHint.textContent = '';
    this.showModal('networkDriveModal');
  }

  async addNetworkDrive() {
    const name = this.elements.networkDriveName.value.trim();
    const uncPath = this.elements.networkDrivePath.value.trim();
    const user = this.elements.networkDriveUser.value.trim();
    const pass = this.elements.networkDrivePass.value;

    if (!name || !uncPath) {
      this.elements.networkDriveHint.textContent = 'Display name and UNC path are required.';
      return;
    }

    this.elements.networkDriveAddBtn.disabled = true;
    this.elements.networkDriveAddBtn.textContent = 'Connecting...';

    const result = await window.api.fs.addNetworkDrive({
      name,
      server: uncPath,
      share: '',
      username: user,
      password: pass
    });

    this.elements.networkDriveAddBtn.disabled = false;
    this.elements.networkDriveAddBtn.textContent = 'Add Drive';

    if (result.success) {
      this.hideModal('networkDriveModal');
      this.showToast(`Added "${name}"`, 'success');
      await this.loadDrives();
      this.buildSidebar();
    } else {
      this.elements.networkDriveHint.textContent = result.error;
    }
  }

  showManageNetworkDrivesModal() {
    this.renderNetworkDrivesList();
    this.showModal('manageNetworkDrivesModal');
  }

  renderNetworkDrivesList() {
    const container = this.elements.networkDrivesList;
    if (this.networkDrives.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 18px;">No network drives added.</p>';
      return;
    }

    container.innerHTML = this.networkDrives
      .map(
        (drive) => `
      <div class="network-drive-item" data-path="${this.escapeHtml(drive.path)}">
        <div class="network-drive-info">
          <div class="network-drive-name">${this.escapeHtml(drive.label || drive.name)}</div>
          <div class="network-drive-path">${this.escapeHtml(drive.path)}</div>
        </div>
        <button class="network-drive-remove" data-path="${this.escapeHtml(drive.path)}" title="Remove" aria-label="Remove">${SVG_ICONS.x}</button>
      </div>
    `
      )
      .join('');

    container.querySelectorAll('.network-drive-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.removeNetworkDrive(btn.dataset.path);
      });
    });

    container.querySelectorAll('.network-drive-item').forEach((item) => {
      item.addEventListener('click', () => {
        this.hideModal('manageNetworkDrivesModal');
        this.navigateToPath(item.dataset.path);
      });
    });
  }

  async removeNetworkDrive(drivePath) {
    const result = await window.api.fs.removeNetworkDrive(drivePath);
    if (result.success) {
      this.showToast('Network drive removed', 'success');
      await this.loadDrives();
      this.buildSidebar();
      this.renderNetworkDrivesList();
    } else {
      this.showToast(`Failed to remove: ${result.error}`, 'error');
    }
  }

  updateAddressBar(dirPath) {
    this.elements.pathInput.value = dirPath;
  }

  updatePathDisplay(dirPath) {
    this.elements.pathDisplay.textContent = dirPath;
  }

  updateNavigationButtons() {
    this.elements.backBtn.disabled = this.historyIndex <= 0;
    this.elements.forwardBtn.disabled = this.historyIndex >= this.history.length - 1;
    this.elements.upBtn.disabled = !this.currentPath || this.getParentPath(this.currentPath) === this.currentPath;
  }

  updateStatusBar(items) {
    const files = items.filter((i) => !i.isDirectory).length;
    const folders = items.filter((i) => i.isDirectory).length;
    let text = 'Empty';
    if (files && folders) text = `${files} file${files !== 1 ? 's' : ''}, ${folders} folder${folders !== 1 ? 's' : ''}`;
    else if (files) text = `${files} file${files !== 1 ? 's' : ''}`;
    else if (folders) text = `${folders} folder${folders !== 1 ? 's' : ''}`;
    this.elements.itemCount.textContent = text;
  }

  async updateStorageInfo(dirPath) {
    try {
      const rootKey = dirPath.startsWith('/') ? '/' : `${dirPath.split(/[\\/]/)[0]}\\`;
      const drive = this.drives.find((d) => d.path.toLowerCase() === rootKey.toLowerCase());
      if (drive && drive.totalSpace > 0) {
        this.elements.storageInfo.textContent = `${this.formatBytes(drive.freeSpace)} free of ${this.formatBytes(drive.totalSpace)}`;
      } else {
        this.elements.storageInfo.textContent = '';
      }
    } catch {
      this.elements.storageInfo.textContent = '';
    }
  }

  checkMaximizedState() {
    const query = window.api.window.isFullscreen ? window.api.window.isFullscreen() : window.api.window.isMaximized();
    query.then((isFs) => {
      this.isMaximized = Boolean(isFs);
      this.updateMaximizeButton();
    });
  }

  updateMaximizeButton() {
    const btn = this.elements.maximizeBtn;
    if (btn) {
      btn.innerHTML = this.isMaximized ? SVG_ICONS.restore : SVG_ICONS.maximize;
      btn.title = this.isMaximized ? 'Exit Fullscreen' : 'Enter Fullscreen';
      btn.setAttribute('aria-label', this.isMaximized ? 'Exit Fullscreen' : 'Enter Fullscreen');
    }
  }

  async minimizeWindow() {
    await window.api.window.minimize();
  }

  async maximizeWindow() {
    if (window.api.window.toggleFullscreen) {
      this.isMaximized = Boolean(await window.api.window.toggleFullscreen());
    } else {
      this.isMaximized = Boolean(await window.api.window.maximize());
    }
    this.updateMaximizeButton();
  }

  async closeWindow() {
    await window.api.window.close();
  }

  handleDragStart(e) {
    const item = e.target.closest('.file-item');
    if (!item) return;
    this.dragSource = item;
    item.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', item.dataset.path);
  }

  handleDragEnd() {
    if (this.dragSource) {
      this.dragSource.classList.remove('dragging');
      this.dragSource = null;
    }
    this.dragOverItem = null;
    document.querySelectorAll('.file-item.drag-over').forEach((el) => el.classList.remove('drag-over'));
  }

  handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const item = e.target.closest('.file-item');
    if (item && item !== this.dragSource && item.dataset.isDir === 'true') {
      if (this.dragOverItem) this.dragOverItem.classList.remove('drag-over');
      this.dragOverItem = item;
      item.classList.add('drag-over');
    } else if (this.dragOverItem) {
      this.dragOverItem.classList.remove('drag-over');
      this.dragOverItem = null;
    }
  }

  handleDragLeave(e) {
    if (!e.relatedTarget || !this.elements.fileGrid.contains(e.relatedTarget)) {
      if (this.dragOverItem) {
        this.dragOverItem.classList.remove('drag-over');
        this.dragOverItem = null;
      }
    }
  }

  async handleDrop(e) {
    e.preventDefault();
    if (!this.dragSource || !this.dragOverItem) return;

    const sourcePath = this.dragSource.dataset.path;
    const targetPath = this.dragOverItem.dataset.path;

    if (sourcePath === targetPath || targetPath.startsWith(`${sourcePath}\\`) || targetPath.startsWith(`${sourcePath}/`)) {
      this.showToast('Cannot move folder into itself', 'error');
      return;
    }

    const result = await window.api.fs.move([sourcePath], targetPath);
    if (result.success) {
      this.showToast('Moved', 'success');
      this.refresh();
    } else {
      this.showToast(`Move failed: ${result.error}`, 'error');
    }
  }

  handleArrowKeys(key) {
    const items = Array.from(this.elements.fileGrid.querySelectorAll('.file-item'));
    if (!items.length) return;

    const focused = document.activeElement;
    if (!focused || !focused.classList.contains('file-item')) {
      items[0].focus();
      return;
    }

    const index = items.indexOf(focused);
    const cols = this.getGridColumns();
    let newIndex = index;

    switch (key) {
      case 'ArrowRight': newIndex = Math.min(index + 1, items.length - 1); break;
      case 'ArrowLeft': newIndex = Math.max(index - 1, 0); break;
      case 'ArrowDown': newIndex = Math.min(index + cols, items.length - 1); break;
      case 'ArrowUp': newIndex = Math.max(index - cols, 0); break;
    }

    if (newIndex !== index) {
      items[newIndex].focus();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.jetstone = new JetstoneExplorer();
});

window.addEventListener('beforeunload', () => {
  if (window.jetstone) {
    window.jetstone.stopParticles();
  }
});

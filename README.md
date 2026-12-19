# Jetstone Explorer v2.0.0

A restrained, monochrome desktop file explorer built with Electron, featuring a crisp black/grey/white interface, one-color SVG iconography, and a subtle half-oval botanical mistletoe and pine wreath tucked along the top edge.

## Features

- Monochrome dark interface (`#0b0b0c` / `#111113` / `#18181b` surfaces, `#26262a` hairline borders, `#ffffff` / `#f5f5f7` primary text, `#a1a1aa` secondary text) with Dark, Winter, and Light themes.
- Full file management: navigate, copy, cut, paste, duplicate, rename, move to Recycle Bin, and create folders.
- Real-time search filtering within the current directory.
- Grid, List, and Compact views with adjustable zoom.
- Network drive support for Windows UNC shares (`\\server\share`) using validated `execFileSync('net', ...)` calls.
- Automatic updates via `electron-updater` and GitHub Releases.
- Full keyboard navigation and ARIA roles.

## Quick Start

```bash
git clone https://github.com/NoirBrowser/jetstoneexplorer.git
cd jetstoneexplorer
npm install

# Generate icon.ico and PNGs (requires ImageMagick)
bash generate-icon.sh

# Run in development
npm run dev

# Build distributables (NSIS installer + latest.yml)
npm run dist
```

## Project Structure

```text
jetstone-explorer/
├── package.json
├── main.js
├── preload.js
├── menu.js
├── assets/
│   ├── icon.svg
│   └── license.txt
├── src/
│   ├── index.html
│   ├── styles.css
│   └── renderer.js
├── generate-icon.sh
├── verify-build.sh
├── .gitignore
├── README.md
└── LICENSE
```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+N` | New Window |
| `Ctrl+Shift+N` | New Folder |
| `Ctrl+Shift+M` | Add Network Drive |
| `Ctrl+W` | Close Window |
| `F5` / `Ctrl+R` | Refresh |
| `F2` | Rename |
| `Delete` | Move to Recycle Bin |
| `Ctrl+C` | Copy |
| `Ctrl+X` | Cut |
| `Ctrl+V` | Paste |
| `Ctrl+A` | Select All |
| `Ctrl+F` | Focus Search |
| `Alt+Left` | Back |
| `Alt+Right` | Forward |
| `Alt+Up` | Up One Folder |
| `Alt+Home` | Home |
| `Ctrl+Shift+D` | Desktop |
| `Ctrl+Shift+O` | Documents |
| `Ctrl+Shift+L` | Downloads |
| `Ctrl++` / `Ctrl+-` / `Ctrl+0` | Zoom In / Out / Reset |
| `F12` | Developer Tools |

## Configuration

Settings are persisted with `electron-store` under the app's userData directory as `jetstone-config.json`.

```json
{
  "theme": "dark",
  "showHiddenFiles": false,
  "sortBy": "name",
  "sortOrder": "asc",
  "defaultView": "grid",
  "accentColor": "#f5f5f7",
  "animationsEnabled": true,
  "particlesEnabled": false,
  "autoCheckUpdates": true,
  "autoDownload": false,
  "notifyUpdates": true,
  "confirmDelete": true,
  "singleClick": false,
  "networkDrives": []
}
```

## Themes & Accents

- **Dark** (default): Deep black and charcoal surfaces with crisp white typography.
- **Winter**: Cool slate-grey dark palette with optional subtle snow particles.
- **Light**: Clean white and light-grey surfaces with dark ink.

Monochrome accent swatches: `#f5f5f7`, `#d4d4d8`, `#a1a1aa`, `#71717a`, `#52525b`, `#3f3f46`.

## Auto-Updates

Updates are checked against GitHub Releases for `NoirBrowser/jetstoneexplorer` when `autoCheckUpdates` is enabled. Release artifacts should include the NSIS installer (`.exe`), `.blockmap`, and `latest.yml` (v2.0.0 updates over v1.x automatically).

## Network Drives

Add SMB/NAS shares via the sidebar `+ Add network drive` button, `Network -> Add Network Drive...`, or `Ctrl+Shift+M`. Paths are validated as UNC paths (`\\server\share`) before invoking `net use`.

## License

MIT License — see `LICENSE` for details.

#!/bin/bash
# verify-build.sh - Verify Jetstone Explorer project structure and configuration

echo "Jetstone Explorer Build Verification"
echo "===================================="

files=(
  "package.json"
  "main.js"
  "preload.js"
  "menu.js"
  "src/index.html"
  "src/styles.css"
  "src/renderer.js"
  "assets/license.txt"
  "assets/icon.svg"
  "generate-icon.sh"
  "verify-build.sh"
  "README.md"
  "LICENSE"
  ".gitignore"
)

MISSING=0
echo "Checking project structure..."
for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "  [OK] $file"
  else
    echo "  [MISSING] $file"
    MISSING=$((MISSING + 1))
  fi
done

echo ""
echo "Checking package.json scripts..."
for script in "start" "dev" "build" "dist"; do
  if grep -q "\"$script\"" package.json; then
    echo "  [OK] $script"
  else
    echo "  [MISSING] $script"
    MISSING=$((MISSING + 1))
  fi
done

echo ""
echo "Checking electron-builder config..."
for key in "win" "nsis" "publish"; do
  if grep -q "\"$key\"" package.json; then
    echo "  [OK] $key"
  else
    echo "  [MISSING] $key"
    MISSING=$((MISSING + 1))
  fi
done

echo ""
echo "Checking main process fixes..."
checks=(
  "execFileSync:main.js"
  "shell:open-external:main.js"
  "duplicate-items:main.js"
  "Get-Volume:main.js"
  "shell.trashItem:main.js"
  "autoCheckUpdates:main.js"
  "#f5f5f7:main.js"
  "fs.duplicate:preload.js"
  "Ctrl+Shift+M:menu.js"
  "Ctrl+N:menu.js"
  "setFullScreen:main.js"
  "top-wreath:src/index.html"
)
for check in "${checks[@]}"; do
  pattern="${check%%:*}"
  target="${check##*:}"
  if grep -q "$pattern" "$target"; then
    echo "  [OK] $target contains $pattern"
  else
    echo "  [MISSING] $target missing $pattern"
    MISSING=$((MISSING + 1))
  fi
done

echo ""
echo "Checking no legacy red theme colors remain..."
if grep -rnE "#e94560|#ff5a7a|#c73659" --exclude-dir=node_modules --exclude="verify-build.sh" .; then
  echo "  [FAIL] Found legacy red hex value"
  MISSING=$((MISSING + 1))
else
  echo "  [OK] Zero legacy red hex values found"
fi

echo ""
echo "===================================="
if [ "$MISSING" -eq 0 ]; then
  echo "Verification passed."
else
  echo "Verification finished with $MISSING issue(s)."
  exit 1
fi

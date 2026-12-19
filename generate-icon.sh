#!/bin/bash
# generate-icon.sh - Convert SVG icon to Windows ICO and PNG formats

echo "Generating app icons..."

if command -v magick &> /dev/null; then
  echo "Using ImageMagick (magick)..."
  magick assets/icon.svg -define icon:auto-resize=256,128,64,48,32,16 assets/icon.ico
  magick assets/icon.svg -resize 512x512 assets/icon-512.png
  magick assets/icon.svg -resize 256x256 assets/icon-256.png
  magick assets/icon.svg -resize 128x128 assets/icon-128.png
  echo "Created assets/icon.ico and PNG icons."
elif command -v convert &> /dev/null; then
  echo "Using ImageMagick (convert)..."
  convert assets/icon.svg -define icon:auto-resize=256,128,64,48,32,16 assets/icon.ico
  convert assets/icon.svg -resize 512x512 assets/icon-512.png
  convert assets/icon.svg -resize 256x256 assets/icon-256.png
  convert assets/icon.svg -resize 128x128 assets/icon-128.png
  echo "Created assets/icon.ico and PNG icons."
else
  echo "ImageMagick not found."
  echo "Install it from https://imagemagick.org/script/download.php"
  echo "or convert assets/icon.svg manually and save it to assets/icon.ico."
  exit 1
fi

echo "Done."

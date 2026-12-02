#!/usr/bin/env bash
# Downloads variable WOFF2 files for Cormorant Garamond and Outfit into public/fonts/
# Run once in an internet-connected environment (or CI) to bundle fonts locally.
set -euo pipefail
mkdir -p public/fonts

UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

fetch_woff2() {
  local css_url="$1"
  local out_file="$2"
  local font_url
  font_url=$(curl -fsSL -A "$UA" "$css_url" | grep -oE 'https://fonts\.gstatic\.com/[^)]+\.woff2' | tail -n 1)
  curl -fsSL -o "public/fonts/$out_file" "$font_url"
  echo "Saved public/fonts/$out_file"
}

fetch_woff2 "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400..700&display=swap" "cormorant-garamond-latin.woff2"
fetch_woff2 "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400..600&display=swap" "cormorant-garamond-italic-latin.woff2"
fetch_woff2 "https://fonts.googleapis.com/css2?family=Outfit:wght@300..700&display=swap" "outfit-latin.woff2"
echo "Done. All WOFF2 fonts are ready in public/fonts/."

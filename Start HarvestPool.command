#!/bin/bash
# Double-click to run HarvestPool on this Mac for testing.
# It opens in your browser, and (if cloudflared is installed) gives you a secure link for your iPhone.
cd "$(dirname "$0")/.." || exit 1
clear
echo "HarvestPool test server"
echo "======================="

if ! command -v node >/dev/null 2>&1; then
  echo
  echo "Node.js is needed. Opening the download page."
  echo "Install the LTS version, then double-click this file again."
  open "https://nodejs.org/en/download"
  read -r -p "Press Enter to close."
  exit 1
fi

PORT="${PORT:-8080}"
export PORT DEV_SHOW_CODES=1 DATA_DIR="$HOME/HarvestPool-test-data"
trap 'kill 0 2>/dev/null' EXIT

node server.js &
sleep 1
open "http://localhost:$PORT"
echo
echo "On this Mac:  http://localhost:$PORT  (opened in your browser)"
echo "Login codes appear on screen because this is a test."

if command -v cloudflared >/dev/null 2>&1; then
  LOG="$(mktemp)"
  cloudflared tunnel --no-autoupdate --url "http://localhost:$PORT" >"$LOG" 2>&1 &
  for _ in $(seq 1 40); do
    URL="$(grep -o 'https://[a-z0-9-]*\.trycloudflare\.com' "$LOG" | head -1)"
    [ -n "$URL" ] && break
    sleep 1
  done
  if [ -n "$URL" ]; then
    echo
    echo "On your iPhone:  $URL"
    echo "(Copy it to your phone with AirDrop or Notes, and open it in Safari.)"
    echo "Anyone with this link can open your test app, so don't share it."
  else
    echo
    echo "Couldn't create the iPhone link. Check your internet connection."
  fi
else
  IP="$(ipconfig getifaddr en0 2>/dev/null)"
  echo
  echo "For an iPhone link that works everywhere (GPS, install to Home Screen):"
  echo "  1. Install Homebrew from https://brew.sh"
  echo "  2. In Terminal, run:  brew install cloudflared"
  echo "  3. Double-click this file again."
  [ -n "$IP" ] && echo "Quick look on the same Wi-Fi (no GPS):  http://$IP:$PORT"
fi

echo
echo "Test data is saved in $DATA_DIR"
echo "Leave this window open while testing. Close it to stop HarvestPool."
wait

#!/bin/bash
# Builds the HarvestPool iPhone/iPad app (also runs on Apple-silicon Macs) and opens it in Xcode.
# Usage:  ./build-ios.sh https://your-harvestpool-website
set -e
cd "$(dirname "$0")"
API_URL="${1%/}"
if [ -z "$API_URL" ]; then
  echo "Usage: ./build-ios.sh https://your-harvestpool-website"
  echo "The app talks to your HarvestPool server at that address. It must start with https://"
  exit 1
fi
case "$API_URL" in https://*) ;; *) echo "The address must start with https:// (Apple requires a secure connection)."; exit 1;; esac

command -v node >/dev/null || { echo "Install Node.js from https://nodejs.org, then run this again."; open https://nodejs.org/en/download; exit 1; }
xcode-select -p >/dev/null 2>&1 || { echo "Install Xcode from the Mac App Store, open it once to finish setup, then run this again."; exit 1; }
command -v pod >/dev/null || echo "Note: if the build asks for CocoaPods, run: brew install cocoapods"

echo "1/5  Copying the app into the project…"
rm -rf www && cp -R ../public www
rm -f www/sw.js
echo "window.HP_CONFIG={apiBase:\"$API_URL\"};" > www/config.js

echo "2/5  Setting up Capacitor…"
node -e '
const fs=require("fs");const c=JSON.parse(fs.readFileSync("capacitor.config.json","utf8"));
c.webDir="www";delete c.server;
c.ios={contentInset:"never",backgroundColor:"#1b4a2a",limitsNavigationsToAppBoundDomains:false};
fs.writeFileSync("capacitor.config.json",JSON.stringify(c,null,2));'
npm install --no-audit --no-fund @capacitor/core @capacitor/cli @capacitor/ios
[ -d ios ] || npx cap add ios

echo "3/5  App icon and launch screen…"
npx --yes @capacitor/assets generate --ios --iconBackgroundColor '#1b4a2a' --splashBackgroundColor '#1b4a2a' || echo "(icon step skipped; set the icon in Xcode from assets/icon-only.png)"

echo "4/5  Permissions Apple asks you to explain…"
P=ios/App/App/Info.plist
setkey () { /usr/libexec/PlistBuddy -c "Delete :$1" "$P" >/dev/null 2>&1 || true; /usr/libexec/PlistBuddy -c "Add :$1 $2 $3" "$P"; }
setkey NSLocationWhenInUseUsageDescription string "HarvestPool uses your location to pin your farm on the map and show how far buyers and sellers are."
setkey NSCameraUsageDescription string "HarvestPool uses the camera so you can photograph your crop for a quality check."
setkey NSPhotoLibraryUsageDescription string "HarvestPool lets you choose a crop photo for a quality check."
setkey NSMicrophoneUsageDescription string "HarvestPool uses the microphone when you speak to the helper."
setkey ITSAppUsesNonExemptEncryption bool false
setkey CFBundleDisplayName string "HarvestPool"

echo "5/5  Opening Xcode…"
npx cap sync ios
npx cap open ios
echo
echo "In Xcode: choose your iPhone (or 'My Mac (Designed for iPad)') at the top and press ▶ to run it."
echo "To share with testers: Product → Archive → Distribute App → TestFlight. See store/APP_STORE.md."

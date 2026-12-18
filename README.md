# HarvestPool phone apps (Google Play and App Store)

## Easiest: let GitHub build the Android app file for you (free, no computer setup)

1. Create a free account at github.com, then click **New repository**. Name it `harvestpool` and make it **Private**.
2. Click **uploading an existing file**. Drag in everything from the `harvestpool-app` folder: `server.js`, `README.md`, `Dockerfile`, `package.json`, and the `public` and `mobile` folders. Click **Commit changes**.
3. Phones and some computers hide the `.github` folder, so add the build script by hand. Click **Add file → Create new file**, type the name `.github/workflows/android-app.yml`, paste in the contents of `mobile/android-app.yml` (a visible copy of the same file), and click **Commit changes**.
4. Open the **Actions** tab. The build starts by itself and takes about 5–10 minutes. To connect the app to your live website, click **Build HarvestPool Android app → Run workflow** and enter your site address. Without an address, you get a demo app that saves everything on the phone only.
5. When it shows a green tick, open the run and download **HarvestPool-Android** under Artifacts. Unzip it to get `app-debug.apk`.
6. Send the APK to an Android phone, tap it, and allow installing from this source.

The APK is for testing and sharing directly. For Google Play you need a signed **AAB** file. Create a signing key once (Android Studio: Build → Generate Signed Bundle, or `keytool -genkey -v -keystore release.keystore -alias harvestpool -keyalg RSA -keysize 2048 -validity 10000`). Then add four repository secrets under **Settings → Secrets and variables → Actions**: `KEYSTORE_BASE64` (the keystore file in base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS` and `KEY_PASSWORD`. The next build also produces `app-release.aab`, ready to upload to the Play Console. Keep the key safe: you need the same one for every update.


First put the HarvestPool server online (see ../README.md) at an HTTPS address, for example `https://app.harvestpool.co.za`. The phone apps open that address, so updates to the server reach every phone right away, with no app-store update needed.

People can also skip the stores: on the website, tap **More → Install the app**.

## Android (recommended route: Trusted Web Activity)

This uses the phone's Chrome engine inside a real Play Store app, so voice typing, read-aloud and GPS all work.

1. Install Node.js and Java 17 on your computer.
2. Run:
   ```sh
   npx @bubblewrap/cli init --manifest https://YOUR-DOMAIN/manifest.webmanifest
   npx @bubblewrap/cli build
   ```
   Use the package id `za.co.harvestpool.app`. Bubblewrap creates a signing key: back it up safely.
3. Get the key's SHA-256 fingerprint (Bubblewrap prints it, or run `keytool -list -v -keystore android.keystore`). Set these on your server and restart it:
   ```
   ANDROID_PACKAGE=za.co.harvestpool.app
   ANDROID_SHA256=AA:BB:...   (the fingerprint)
   ```
   The server then serves `/.well-known/assetlinks.json`, which removes the browser bar from the app.
4. Upload `app-release-bundle.aab` to the Google Play Console. You need a Google Play developer account, which has a one-time fee.

## iPhone (Capacitor)

1. You need a Mac with Xcode and an Apple Developer account (yearly fee).
2. In this folder, set your domain in `capacitor.config.json` (`server.url`). Then run:
   ```sh
   npm run setup
   npm run ios
   ```
3. In Xcode, open `ios/App/App/Info.plist` and add these keys, with a short reason shown to the user:
   - `NSLocationWhenInUseUsageDescription`: "To pin your farm on the map."
   - `NSMicrophoneUsageDescription`: "To let you speak to the HarvestPool helper."
4. Set the app icon from `../public/icons/icon-512.png`, archive, and upload to App Store Connect.

Capacitor also builds Android (`npm run android`) if you prefer one tool. Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```
Note: inside Capacitor's web view, voice typing isn't supported by Android or iOS. Read-aloud, GPS and everything else work. For voice typing on Android, use the Trusted Web Activity route above.

## Store checklist
- Privacy policy web page (required by both stores). Cover POPIA, phone numbers, location and payments.
- Screenshots: open the app on a phone and capture Home, Sell, Shop, Checkout and Plans.
- Content rating questionnaire, and a test login for the store reviewers (use an admin phone number).

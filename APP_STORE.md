# HarvestPool on Apple devices: test it, then list it

There are three stages. Do them in order.

| Stage | What you need | Time |
|---|---|---|
| A. Test on your MacBook and iPhone | A Mac with internet | 15 minutes |
| B. Put the server online | A hosting account (e.g. Render) | 1 hour |
| C. iPhone, iPad and Mac app via TestFlight, then the App Store | Xcode and an Apple Developer account | 1–2 days, plus Apple's review |

---

## A. Test on your MacBook and iPhone today

1. Unzip `harvestpool-app.zip`.
2. Open the `mac` folder and double-click **Start HarvestPool.command**.
   - If the Mac says it's from an unidentified developer: right-click the file → **Open** → **Open**.
   - If Node.js isn't installed, the download page opens. Install the LTS version and double-click again.
3. HarvestPool opens in your browser. Sign up with any number: the login code shows on screen in test mode.
4. **To install it on your Mac:** in Safari (macOS Sonoma or newer), choose **File → Add to Dock**. In Chrome, click the install icon in the address bar.
5. **On your iPhone:** the window shows a secure link once `cloudflared` is installed (it tells you how: `brew install cloudflared`). Open that link in Safari, then tap **Share → Add to Home Screen**. HarvestPool now opens full-screen like an app, with GPS working.

Things to try: the tour, sign-up, joining an order, selling on your own, buying in the Farm shop, paying (test mode), changing language, and **Delete my account**.

---

## B. Put the server online

Follow "Put it online" in the main `README.md`. You'll end up with an address like `https://app.harvestpool.co.za`. Also set:

```
REVIEW_PHONE=+27820000000      # a number only Apple's reviewers will use
REVIEW_CODE=246810             # fixed 6-digit code for that number
```

Apple's reviewers can't receive your SMS, so they log in with this number and code.

---

## C. Build the iPhone app (also runs on Apple-silicon MacBooks)

1. **Join the Apple Developer Program** at developer.apple.com/programs (yearly fee). As a company you need a D-U-N-S number, which is free but can take a few days.
2. **Install Xcode** from the Mac App Store and open it once.
3. In Terminal:
   ```sh
   cd path/to/harvestpool-app/mobile
   chmod +x build-ios.sh
   ./build-ios.sh https://app.harvestpool.co.za
   ```
   Xcode opens with the HarvestPool project.
4. In Xcode, click **App** in the left panel → **Signing & Capabilities** → choose your **Team**. Set the Bundle Identifier to `za.co.harvestpool.app`, or your own.
5. **Run it:**
   - **iPhone:** plug it in, pick it at the top of Xcode and press ▶. On the phone, trust the developer under Settings → General → VPN & Device Management. You may also need to turn on Developer Mode in Settings → Privacy & Security.
   - **MacBook:** pick **My Mac (Designed for iPad)** and press ▶.
6. **Share with testers (TestFlight):** choose **Product → Archive**, then **Distribute App → TestFlight & App Store**. In App Store Connect → TestFlight, add testers by email. They install the free TestFlight app and get HarvestPool.

### The MacBook version
You don't need a separate Mac app. In App Store Connect → **Pricing and Availability**, keep **"iPhone and iPad Apps on Apple Silicon Macs"** turned on. MacBooks with M-series chips can then install HarvestPool from the Mac App Store. Older Intel Macs use the website instead, which you can add to the Dock.

---

## App Store listing (copy and paste)

**Name:** HarvestPool
**Subtitle (30 characters max):** Sell your harvest together
**Category:** Business (primary), Food & Drink (secondary)
**Age rating:** answer No to everything, which gives 4+
**Price:** Free

**Promotional text:**
Small farms fill big orders together, or sell on their own in the Farm shop. Buyers' money is held safely until delivery. Built-in isiZulu, Afrikaans and Sesotho.

**Description:**
HarvestPool connects small farmers with buyers in South Africa and overseas.

FOR FARMERS
• Join a group order: many farms fill one big order and get the same price
• Or sell on your own at your own price in the Farm shop
• See exactly what you'll earn after fees before you commit
• The spoil clock warns you before your crop goes off and suggests a buyer, cold room or processor
• Tap pictures instead of filling in forms, and have every step read aloud
• Built-in isiZulu, Afrikaans and Sesotho

FOR BUYERS
• Post an order in three taps and watch farms fill it
• Your money is held in escrow until the goods pass inspection
• Proof-of-origin packs show every farm and each step of the deal
• Pay in rand or your own currency

FAIR, CLEAR FEES
Farmers pay 2% only when paid (none on small sales). Buyers pay a 3% service fee, less on large orders.

Start with a free guided tour, then 7 days of full access with no card needed.

**Keywords (100 characters max):**
farm,farmers,agriculture,harvest,produce,marketplace,buyers,export,escrow,co-op,crops,fresh,trade

**Support URL:** `https://YOUR-DOMAIN` (or a contact page)
**Privacy policy URL:** `https://YOUR-DOMAIN/privacy.html`. Fill in the highlighted parts of `public/privacy.html` first.

**Screenshots:** in `screenshots/`. Use the `iphone-*` set for the 6.9-inch/6.7-inch iPhone display and the `ipad-*` set for the 13-inch iPad display.

---

## App Privacy answers (App Store Connect → App Privacy)

Data collected, all **linked to the user**, **not used for tracking**:

| Data type | Used for |
|---|---|
| Contact info: name, phone number | App functionality |
| Location: precise (only if they pin their farm) | App functionality |
| Financial info: purchase history | App functionality |
| User content: photos (crop checks, only if used) | App functionality |
| Audio data (voice helper, only if used) | App functionality |
| Identifiers: user ID | App functionality |

---

## Notes for Apple's reviewer (App Review Information)

> HarvestPool is a marketplace for physical farm produce. Farmers sell crops; buyers pay for physical goods that are delivered outside the app, so payments use an external escrow provider (guideline 3.1.3(e)).
> Sign in with phone number +27 82 000 0000, then enter code 246810.
> Account deletion: tap your name at the top → Delete my account.
> Payments are in test mode during review; no real money moves.

(Use the same number and code as your REVIEW_PHONE and REVIEW_CODE settings.)

---

## Apple rules this app is already set up for

- **Account deletion inside the app:** yes, under the account menu.
- **Subscriptions:** Apple requires its own in-app purchase system for digital subscriptions. The iPhone/Mac app **hides the plan purchase buttons**, so subscriptions are sold on your website. The free trial still works in the app. Payments for **produce** (physical goods) can use your payment provider.
- **Permissions:** location, camera, photos and microphone each have a plain-language reason.
- **Encryption:** declared as standard (HTTPS only), so there's no export paperwork.

## Risks to know about

- **"Minimum functionality" (guideline 4.2):** Apple sometimes rejects apps that feel like a website in a wrapper. HarvestPool ships its screens inside the app, works offline for browsing, and uses location, camera and read-aloud. That usually passes. If it's rejected, the next step is adding push notifications (order filled, payment received) with Capacitor's push plugin.
- **Voice typing** isn't available inside iPhone apps built this way. Read-aloud, typing to the helper and everything else work.
- Apple's rules change. Check the current App Store Review Guidelines before you submit.

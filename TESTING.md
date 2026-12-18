# Testing HarvestPool without a Claude link

There are three ways to run HarvestPool. None of them needs a Claude account.

## 1. Quickest: a demo link in 2 minutes (no server)

1. Unzip `HarvestPool-app.zip`. Inside `harvestpool-app` you will find the folder `demo-site`.
2. On a computer, open https://app.netlify.com/drop and drag that folder onto the page.
3. Netlify gives you a link such as `https://harvestpool-demo.netlify.app`. Open it on any phone.

This mode keeps everything on the visitor's own device, so it is good for showing people the flow and the languages. Logins, payments and shared orders need option 2.

## 2. Real test site with logins (recommended)

1. Create a free GitHub account and upload the `harvestpool-app` folder as a new private repository.
2. Create a Render account (render.com), choose **New > Blueprint** and pick that repository. `render.yaml` sets everything up, including the secret keys and an encrypted disk.
3. In the Render dashboard, type your own phone number in `ADMIN_PHONES` (for example `+27821234567`).
4. Copy the generated `DATA_KEY` into your password manager.
5. Open the `https://…onrender.com` link Render gives you. While `DEV_SHOW_CODES=1` and no SMS provider is set, the login code is shown on screen so testers can sign in.
6. To use your own address (for example harvestpool.co.za), add it under Settings > Custom Domain in Render.

Before real users join: connect an SMS provider, set `DEV_SHOW_CODES=0`, and work through docs/POPIA-PAIA-checklist.md.

## 3. On your MacBook

Double-click `mac/Start HarvestPool.command` (needs Node.js from nodejs.org). It opens http://localhost:8080. Phones on the same Wi-Fi can open the address it prints.

## What to test

| Area | Try this |
| --- | --- |
| Languages | Switch to isiZulu, Afrikaans and Sesotho from the top menu. Every button, page and message should change. |
| Farmer | Sign up as a farmer, join a group order, sell alone in the Farm shop, book a cold room. |
| Buyer | Post an order, pay a deposit, change the currency at checkout, buy from a farm shop. |
| Privacy | Footer > My privacy and data: download your data, change marketing consent, send a request, delete the account. |
| Owner | Sign in with the ADMIN_PHONES number: change fees, answer privacy requests, view the audit log, download an encrypted backup. |
| Tour | Tap Take a tour on the home page. |
| Install | On Android tap Install, on iPhone use Share > Add to Home Screen. |

# HarvestPool legal compliance checklist (POPIA, PAIA, Cybercrimes Act, ECT Act and payment rules)

What the software already does, and what you as the owner still have to do yourself. This is not legal advice: have a South African attorney review the privacy policy and PAIA manual before launch.

## Built into the app

| POPIA / PAIA requirement | How HarvestPool meets it |
| --- | --- |
| s9–s12 Lawful, minimal processing | Only name, phone, role and town are required. Farm pin, farming answers and photos are optional. |
| s13 Specific purpose | The purposes are listed in the sign-up notice and the privacy policy (privacy.html, section 3). |
| s14 Retention limits | An automatic clean-up runs every 6 hours: audit log 12 months, payment records anonymised after 7 years (Companies Act s24), sessions and codes deleted on expiry. Paused while Preserve evidence is on. |
| s16 Information quality | Users edit their own name, role and region under My privacy and data. |
| s17 Documentation | Audit log of logins, payments, privacy requests, exports and fee changes. |
| s18 Notice at collection | A collection notice is shown on the sign-up form before any data is saved. |
| s19 Security safeguards | See docs/Cybersecurity-Standard.md: AES-256-GCM encryption at rest, HTTPS, passwordless SMS login, rate limits, CSP, access rules. |
| s22 Breach notification | A written breach plan (Standard section 13), sessions can be revoked in one step, the audit log supports the investigation. |
| s23 Access | Users download or copy all their data under My privacy and data. |
| s24 Correction and deletion | Users edit their details or delete their account themselves. Requests also go to the Owner page queue with a 30-day due date. |
| s11(3) Objection | "Stop using my information for a purpose" request type. |
| s26 / s34 Special info and children | No special personal information is collected. Sign-up requires confirming the user is 18 or older. |
| s69 Direct marketing | Marketing is opt-in only, unticked by default, and can be switched off at any time. |
| s71 Automated decisions | The farm score is explained in plain words and users can ask a person to review it. |
| s72 Cross-border transfers | The AI features (Anthropic, United States) ask for consent before first use. Photos have location data removed first. |
| PAIA s51 Manual | paia.html, with request steps, fees and Information Regulator contacts. |
| PAIA s14 / POPIA s23 Contacts | Information Officer contact on every page footer, in the privacy policy and in the manual. |

## Other South African laws

| Law or directive | How HarvestPool meets it |
| --- | --- |
| Cybercrimes Act 19 of 2020 | Terms of use ban unlawful access, malware, cyber fraud, extortion and harmful messages. Suspected crimes are reported to SAPS within 72 hours. The Owner page has Preserve evidence, which pauses automatic deletion during an investigation. Section 54 (mandatory reporting for communications providers and financial institutions) is not yet in force and HarvestPool is neither, but the plan already follows it. |
| ECT Act 25 of 2002, s43 | terms.html shows the company details, prices and fees, payment methods, delivery, refunds, dispute process, security and privacy links. Checkout lets buyers review the order and close it before paying. |
| ECT Act s44 | Paid plans can be cancelled for a full refund within 7 days. Fresh produce is excluded as rapidly perishable, with a 48-hour quality dispute process instead. |
| Consumer Protection Act 68 of 2008 | Plain-language terms; consumer rights not limited. |
| National Payment System Act and SARB Directive 1 of 2024 | HarvestPool never holds buyers' money. A licensed payment provider and escrow bank move and hold it and carry the SARB reporting duty (24 hours to notify, 48 hours to report). |
| FSCA and PA Joint Standards 1 of 2023 and 2 of 2024 | Do not apply to HarvestPool. Their practices (governance, strategy, hygiene, testing, incident reporting) are built into the Cybersecurity Standard, and partners must comply. |
| FIC Act 38 of 2001 | Customer checks are done by the bank and payment partners. |
| Companies Act s24, Tax Administration Act | Trade records kept 7 years. |

## Extra owner actions for these laws

- [ ] Fill in the terms fields in legal-config.js: directors, legal address, support email, mediator.
- [ ] Get written confirmation that your payment provider is authorised under the National Payment System Act and complies with SARB Directive 1 of 2024, and that funds sit with its bank escrow partner.
- [ ] Do not collect buyers' money into your own account. If you want to, first ask an attorney about registering as a third-party payment provider.
- [ ] Save your local SAPS station and cybercrime unit contacts with the breach plan.

## Owner actions before launch

- [ ] Register the company and fill in every field in `legal-config.js` (company name, registration number, address, Information Officer and deputy, operators). The pages fill themselves from that file.
- [ ] Register your Information Officer and Deputy on the Information Regulator's eServices portal: https://eservices.inforegulator.org.za
- [ ] Sign written operator agreements (POPIA s20, s21) with your hosting company, SMS provider, payment provider and, if used, Anthropic.
- [ ] Choose a licensed payment provider (for example Paystack, Peach Payments or Ozow) and an escrow partner. Card numbers must never touch your server.
- [ ] Set `DATA_KEY`, `APP_SECRET` and `NODE_ENV=production` on the host, and store an offline copy of `DATA_KEY`.
- [ ] Connect an SMS provider and set `DEV_SHOW_CODES=0`.
- [ ] Ask an attorney to review privacy.html, paia.html and the terms.
- [ ] Brief everyone with admin access on the Cybersecurity Standard and have them sign a confidentiality agreement.
- [ ] Put the breach steps (Standard section 13) where you will find them quickly.
- [ ] Diarise: monthly request queue and admin review, quarterly backup restore test, yearly policy review.

## Information Regulator

Woodmead North Office Park, 54 Maxwell Drive, Woodmead, Johannesburg 2191 · 010 023 5200 · enquiries@inforegulator.org.za · Breach reports and Information Officer registration go through the eServices portal only.

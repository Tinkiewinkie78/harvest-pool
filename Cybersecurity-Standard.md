# HarvestPool Cybersecurity Standard

Dec 15, 2026 

## 1. Purpose and scope

This standard sets the minimum security controls that protect personal information on HarvestPool. It is how HarvestPool meets section 19 of POPIA, which requires appropriate, reasonable technical and organisational measures against loss, damage and unlawful access.

- **Applies to:** the HarvestPool web app, the Android and iPhone apps, the Mac launcher, the Node server (server.js), its data store, backups, logs and every operator that processes data for HarvestPool.
- **Applies to people:** the owner, staff, contractors and anyone with admin access.
- **Baseline:** controls follow the OWASP Top 10 and OWASP ASVS level 2, scaled to a small platform.
- **Words used:** *must* is mandatory; *should* is expected unless a written exception is approved by the Information Officer.
- **Owner of this standard:** the Information Officer. It is reviewed every 12 months and after any security incident.

## 2. Legal and regulatory basis

These South African laws and directives shape this standard. Where a rule binds only banks or payment firms, HarvestPool adopts it as good practice and requires its payment partners to meet it in full.

| Law or directive | What it requires | Applies to HarvestPool | How HarvestPool meets it |
| --- | --- | --- | --- |
| POPIA, Act 4 of 2013 | Security safeguards (s19), operators (s20–21), breach notice (s22), transfers abroad (s72) | Yes, directly | This whole standard; privacy policy; Owner page request queue |
| PAIA, Act 2 of 2000 | A manual (s51) and a process for access requests | Yes, directly | paia.html; 30-day request queue |
| Cybercrimes Act 19 of 2020 | Creates offences such as unlawful access, interference with data or systems, cyber fraud, forgery, extortion and harmful messages. Section 54 will require electronic communications service providers and financial institutions to report cybercrimes to SAPS within 72 hours and preserve evidence; it is not yet in force. | Offences: yes. Section 54: not in force, and HarvestPool is neither type of provider | Terms of use ban these acts; suspected crimes are reported to SAPS within 72 hours as a voluntary rule; the Owner page can pause deletion to preserve evidence (section 13) |
| ECT Act 25 of 2002 | Supplier details, full price, payment security and privacy policy on the website (s43); review before paying; 7-day cooling-off (s44) | Yes, directly | terms.html lists the s43 details; checkout shows the full price and lets buyers review and close before paying; paid plans have a 7-day refund |
| Consumer Protection Act 68 of 2008 | Plain language, fair terms, honest pricing | Yes, for consumer buyers | Plain-language terms and notices; fees shown before payment |
| National Payment System Act 78 of 1998 and SARB Directive 1 of 2024 on cybersecurity and cyber-resilience | Payment institutions, including third-party payment providers, must run a cyber-resilience programme and report material cyber incidents to the SARB within 24 hours, with a full report within 48 hours | Not while HarvestPool never holds or collects buyers' money itself | All money moves through a licensed payment provider and a bank escrow partner, who must comply. If HarvestPool ever collects funds for farmers itself, it must first register as a third-party payment provider and this directive will apply directly. |
| FSCA and Prudential Authority Joint Standard 2 of 2024 (cybersecurity and cyber resilience) and Joint Standard 1 of 2023 (IT governance) | Board-level cyber governance, a cyber strategy, security hygiene, testing and incident reporting for financial institutions | No, HarvestPool is not a financial institution | Adopted as good practice: named owner (section 3), controls (sections 5–10), testing (section 14), incident plan (section 13). Payment and escrow partners must comply under their agreements. |
| FIC Act 38 of 2001 | Customer due diligence and records by accountable institutions | Applies to the bank and payment partners | Partners do the checks; HarvestPool passes on only what they need |
| Companies Act 71 of 2008 (s24) and Tax Administration Act 28 of 2011 | Keep company and accounting records for 7 years, tax records for 5 | Yes | Payment and trade records kept 7 years, then the personal link is removed (section 10) |

This mapping is a working guide, not legal advice. Have a South African attorney confirm it before launch and whenever the business model changes, especially around payments.

## 3. Roles and responsibilities

| Role | Responsibilities |
| --- | --- |
| Information Officer (by default the CEO or owner) | Accountable for POPIA compliance. Registered with the Information Regulator on its eServices portal. Approves exceptions, signs off breach notices, answers PAIA and POPIA requests within 30 days. |
| Deputy Information Officer | Stands in for the Information Officer. Runs the monthly control checks in section 14. |
| Admins (phones listed in ADMIN\_PHONES) | Change fees, answer privacy requests, review the audit log. Must use a personal phone, never a shared one. |
| Developers and contractors | Follow section 12. Sign a confidentiality agreement before access. Never copy production data to their own devices. |
| Operators (hosting, SMS, payments, AI) | Process data only on HarvestPool's instructions under a written agreement (section 11). |
| All users | Keep their phone and SMS codes private. Report anything suspicious to the Information Officer. |

## 4. Data classification

Every data item belongs to one class, and the class sets how it is handled.

| Class | HarvestPool examples | Handling |
| --- | --- | --- |
| Restricted | Login phone numbers, SMS codes (stored as HMAC hashes only), session tokens (stored as SHA-256 hashes only), DATA\_KEY, APP\_SECRET, payment provider keys | Never shown to other users. Never logged in clear text. Secrets live only in environment variables or the host's secret store. |
| Confidential | Names, exact farm pins, farming answers, payment and order records, privacy requests, consent records, audit log | Encrypted at rest. Visible only to the account holder, the other party to a deal, and admins with a reason. |
| Internal | Fee settings, aggregated statistics, hashed IP addresses | Admins only. |
| Public | Display name, area rounded to about 1 km, farm score, open orders and listings, privacy policy, PAIA manual | May be shown to any visitor. |

HarvestPool does not ask for special personal information (POPIA s26), such as ID numbers, health or religion. It does not knowingly collect information about children (s34): sign-up requires users to confirm they are 18 or older.

## 5. Encryption and key management

All personal information must be encrypted both on the network and on disk.

**In transit**

- The site must only be served over HTTPS (TLS 1.2 or higher). The host terminates TLS; NODE\_ENV=production (or HTTPS\_ONLY=1) makes the server add HSTS (max-age one year, includeSubDomains) and the Secure flag on cookies.
- The apps talk only to the origin in config.js. Android App Links and the iPhone app use the same HTTPS origin.

**At rest**

- The database file is sealed with AES-256-GCM (format aes-256-gcm/v1). A fresh 96-bit random IV is used on every write, and the GCM tag detects tampering.
- The server refuses to start in production without DATA\_KEY. In development it creates a local key file with owner-only permissions (0600).
- The owner's backup download is sealed with the same key and logged in the audit log. Store it only in an encrypted location.
- Photos are re-encoded on the device before upload, which removes EXIF data such as GPS location and the camera serial.
- Card numbers are never stored. They go straight to the licensed payment provider.

**Keys**

- DATA\_KEY and APP\_SECRET must each hold at least 32 random bytes, generated by the host (for example Render generateValue) or by `openssl rand -hex 32`.
- Keys live only in the host's secret store. They must never be in source code, chat, email or screenshots.
- Keep an offline copy of DATA\_KEY in a password manager held by the Information Officer. Losing it means losing the database.
- Rotate APP\_SECRET at once if a leak is suspected (this signs everyone out). Rotate DATA\_KEY by exporting, changing the key and re-importing during a maintenance window.

## 6. Identity, login and sessions

HarvestPool uses passwordless phone login, so there is no password to reuse, phish or leak.

| Control | Setting |
| --- | --- |
| Login code | 6 random digits sent by SMS. Stored only as an HMAC hash. Expires in 10 minutes. |
| Code request limit | 3 per phone number per 10 minutes, and 12 per IP address per hour |
| Wrong codes | After 5 wrong tries the number is locked for 15 minutes. Each failure is written to the audit log. |
| Code check | Constant-time comparison, so timing reveals nothing |
| Session token | 256-bit random value. Only its SHA-256 hash is stored on the server. |
| Session length | 30 days for users, 12 hours for admins |
| Browser cookie | HttpOnly, SameSite=Strict, Secure on HTTPS. Scripts cannot read it. |
| Phone apps | Bearer token, sent only to the configured origin |
| Sign out everyone | Admins can revoke all sessions in one step (two taps to confirm) |
| App Store review login | REVIEW\_PHONE and REVIEW\_CODE work only while set. Remove them after review. |

Users who change phones simply sign in again with the new SIM. SIM-swap fraud is the main residual risk. Admins should ask their network to put a SIM-swap lock on their number.

## 7. Access control

Access follows least privilege: each person sees only what their role needs, and the server enforces it.

- **Own records only:** members can change only their own profile, farm record and consents. The server checks ownership on every write.
- **Deal privacy:** payments, direct sales and bookings are visible only to the buyer, the seller and admins. Visitors who are not signed in see none of them.
- **No phone numbers in public:** the login phone is never sent to other users. Exact farm pins are rounded to about 1 km for others.
- **Admin-only actions:** fee changes, the privacy request queue, the audit log, revoking sessions and data export.
- **Admins are named:** admin rights come only from ADMIN\_PHONES on the server. Review the list monthly and remove leavers the same day.
- **Hosting console:** protect it with two-factor login. Only the owner and one named deputy may have access.

## 8. Application and web protections

These controls block the most common web attacks.

| Threat | Control in HarvestPool |
| --- | --- |
| Cross-site scripting | Strict Content Security Policy: scripts only from the site itself, no inline scripts, object-src none, base-uri self. All user text is escaped before display. |
| Clickjacking | frame-ancestors none and X-Frame-Options DENY |
| Cross-site request forgery | SameSite=Strict cookies, a required X-HP header on every write, and an Origin check. App requests must use a Bearer token. |
| Untrusted origins | CORS allows only origins listed in APP\_ORIGINS |
| Brute force and flooding | 600 requests per IP per minute, 120 writes per user per minute, 10 privacy requests per user per day, 20 AI calls per minute and 300 per day |
| Oversized or malicious input | Body size limits, field length limits, at most 80 keys per object, and keys like **proto** and constructor are dropped |
| Tampered prices or fees | Every payment is recalculated on the server from stored prices and fee rules. Amounts sent by the browser are ignored. |
| Device features | Permissions-Policy allows location and microphone only on the site itself, and blocks camera and payment APIs |
| Data leaking in links | Referrer-Policy strict-origin-when-cross-origin |
| Security contact | /.well-known/security.txt lists where to report a problem |

## 9. Logging, audit and monitoring

Security events are logged so misuse can be spotted and investigated, without the log itself becoming a privacy risk.

- **What is logged:** logins, failed logins and lockouts, payments, privacy requests and their answers, fee changes, account deletions, session revocations and data exports.
- **What is not logged:** SMS codes, tokens, card details or message content. IP addresses are stored only as salted hashes. Phone numbers in development SMS logs are masked (for example +278•••••33).
- **Who sees it:** admins, in the Owner page audit view.
- **How long:** 12 months, then deleted automatically.
- **Monitoring:** turn on the host's uptime and error alerts. Weekly, an admin checks the audit log for bursts of failed logins, unknown admin logins or unusual exports.
- **Clock:** server time must be synchronised (the host does this), so log times can be trusted as evidence.

## 10. Backups, retention and deletion

Data is kept only as long as needed (POPIA s14), and a clean-up job runs every 6 hours to enforce it.

| Record | Kept for | Then |
| --- | --- | --- |
| Account and profile | While the account is open | Deleted when the user deletes the account |
| Payment and order records | 7 years (Companies Act s24 and Tax Administration Act) | Personal details removed; amounts kept for statistics |
| Answered privacy requests | 5 years | Deleted |
| Audit log | 12 months | Deleted |
| Sessions and SMS codes | Until they expire | Deleted |
| AI photo checks and voice | Not kept by HarvestPool | Location data removed before sending |

**Backups:** take an encrypted export at least daily (or use the host's disk snapshots) and keep 30 days. Test a restore every quarter. Backups older than 30 days must be destroyed so that deleted accounts do not live on.

## 11. Operators and third parties

Every operator must sign a written agreement that meets POPIA s20 and s21 before it receives any personal information.

| Operator type | Data it gets | Agreement must cover |
| --- | --- | --- |
| Hosting (e.g. Render) | The encrypted database and logs | Security measures, breach notice to HarvestPool without delay, data location |
| SMS (Clickatell or Twilio) | Phone number and the code message | No other use of numbers, deletion schedule |
| Payments (licensed provider and escrow bank) | Payer details and amounts | PCI DSS compliance, authorisation under the National Payment System Act, compliance with SARB Directive 1 of 2024 and FICA, and telling HarvestPool at once about any cyber incident that affects its users |
| AI (Anthropic, United States) | Voice text and photos, only after the user agrees | Cross-border transfer under POPIA s72, no training on the data, retention limits |

Transfers outside South Africa happen only where the user has agreed, or where the operator is bound by an agreement that gives protection substantially similar to POPIA (s72). Keep the list of operators in the privacy policy up to date.

## 12. Vulnerability management and secure development

The server has no third-party packages, which removes most supply-chain risk. The rules below keep it that way.

- **Updates:** keep Node.js on a supported LTS release. Apply security updates within 14 days, or within 48 hours for critical ones.
- **New dependencies:** must be approved by the Information Officer, pinned to an exact version and checked with `npm audit`.
- **Code changes:** every change is reviewed by a second person before release, against the OWASP Top 10.
- **Secrets:** never commit .env files or keys. GitHub secret scanning should be on for the repository.
- **Test data:** use made-up data only. Never copy production data to a laptop or test server.
- **Reports from outsiders:** acknowledge within 3 working days through the contact in security.txt. Fix critical issues within 7 days.
- **App builds:** sign Android builds with a key kept in GitHub Secrets, and iPhone builds with the Apple developer account protected by two-factor login.

## 13. Incident response and breach notification

If personal information may have been accessed by someone unauthorised, POPIA s22 requires notice to the Information Regulator and to affected users as soon as reasonably possible.

1. **Contain (first hour):** revoke all sessions from the Owner page, rotate APP\_SECRET, and remove any exposed key or admin phone.
2. **Preserve evidence (first hour):** turn on Preserve evidence on the Owner page. This pauses automatic deletion of the audit log and records. Take an encrypted backup and keep host logs. Do not wipe or rebuild servers until evidence is copied.
3. **Assess (within 24 hours):** use the audit log and host logs to find what data, which users and what time window were affected. Record every step and who did it.
4. **Tell the payment provider (within 24 hours)** if payments, payouts or bank details could be affected, so it can block fraud and meet its own SARB Directive 1 of 2024 reporting duty.
5. **Report crime to SAPS (within 72 hours):** if the incident involves hacking, fraud, extortion or another Cybercrimes Act offence, open a case at a police station or with the SAPS cybercrime unit. Record the case number. This follows the 72-hour rule in section 54 of the Act as good practice, ahead of it coming into force.
6. **Notify the Information Regulator:** submit the breach report on its eServices portal (the only accepted channel since April 2025) as soon as reasonably possible; aim for 72 hours.
7. **Notify users:** by SMS and email or in-app notice. Say what happened, what data was involved, what HarvestPool is doing, and what users should do (for example, ignore messages asking for login codes or new bank details).
8. **Fix and learn:** fix the cause, write a short report within 14 days, update this standard, and turn off Preserve evidence once SAPS and the Regulator no longer need the records.

Information Regulator: 010 023 5200 · enquiries@inforegulator.org.za · Woodmead North Office Park, 54 Maxwell Drive, Woodmead, Johannesburg 2191.

## 14. Testing, review and control checks

Controls are only trusted when they are checked. Tick each item when it is done for the period.

**Before launch**

- [ ] Fill in legal-config.js with the company, Information Officer and operator details
- [ ] Register the Information Officer on the Information Regulator's eServices portal
- [ ] Sign operator agreements for hosting, SMS, payments and AI
- [ ] Set DATA\_KEY, APP\_SECRET and NODE\_ENV=production on the host
- [ ] Store an offline copy of DATA\_KEY with the Information Officer
- [ ] Remove DEV\_SHOW\_CODES and, after app review, REVIEW\_PHONE and REVIEW\_CODE
- [ ] Have an attorney review the privacy policy and PAIA manual
- [ ] Run an external penetration test, or at least a free scan such as OWASP ZAP

* [ ] Fill in the terms of use details in legal-config.js (directors, legal address, support email, mediator)
* [ ] Confirm in writing that the payment provider and escrow bank hold the funds, are authorised under the National Payment System Act and comply with SARB Directive 1 of 2024
* [ ] Ask an attorney whether any planned payment flow would make HarvestPool a third-party payment provider before launching it
* [ ] Save the local SAPS station and cybercrime unit contacts with this standard

**Every month**

- [ ] Review the admin list and hosting console users
- [ ] Check the privacy request queue: nothing older than 30 days
- [ ] Scan the audit log for unusual logins and exports

**Every quarter**

- [ ] Restore a backup to a test server and confirm it opens
- [ ] Apply Node.js and host updates

**Every year**

- [ ] Review this standard, the privacy policy and the PAIA manual
- [ ] Repeat the penetration test
- [ ] Refresh staff privacy and security training

## Sources

- [Protection of Personal Information Act 4 of 2013](https://inforegulator.org.za/popia/)
- [Information Regulator eServices portal](https://eservices.inforegulator.org.za/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)

* [Cybercrimes Act 19 of 2020, section 54](https://api.acts.co.za/cybercrimes-act-2020/54__obligations_of_electronic_.php) and [commencement, excluding section 54](https://cliffedekkerhofmeyr.com/news/publications/2021/technology/technology-and-communications-alert-6-december-The-beginning-of-an-era-Certain-sections-of-South-Africas-Cybercrimes-Act-have-commenced-and-heres-what-you-need-to-know.html)
* [SARB Directive 1 of 2024 on cybersecurity and cyber-resilience in the national payment system](https://www.resbank.co.za/content/dam/sarb/what-we-do/payments-and-settlements/regulation-oversight/Directive%20in%20respect%20of%20cybersecurity%20and%20cyber-resilisnce%20within%20the%20national%20payment%20system.pdf) and the [SARB cyber incident reporting form](https://www.resbank.co.za/en/home/what-we-do/payments-and-settlements/cyber-security-incident-reporting-form)
* [Joint Standard 2 of 2024 summary (Michalsons)](https://www.michalsons.com/blog/cybersecurity-and-cyber-resilience-requirements-joint-standard/60149)
* [ECT Act Chapter VII summary](https://mjkinc.co.za/compliance/ecommerce-ecta)
* [Companies Act section 24 record keeping](https://www.rsm.global/southafrica/node/241)

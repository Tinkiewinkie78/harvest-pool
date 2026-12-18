'use strict';
/*
  HarvestPool standalone server — zero dependencies (Node.js 20+).
  Serves the app, stores data, signs people in with a one-time SMS code,
  enforces access rules, validates payment amounts, pushes live updates,
  and (optionally) proxies the AI helper and translation to Anthropic's API.
  Run:  node server.js        Configure with environment variables (see README.md).
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

/* ---------------- configuration ---------------- */
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const PUB = path.join(ROOT, 'public');
fs.mkdirSync(DATA_DIR, { recursive: true });
const secretFile = path.join(DATA_DIR, '.secret');
const SECRET = process.env.APP_SECRET || (fs.existsSync(secretFile) ? fs.readFileSync(secretFile, 'utf8')
  : (() => { const s = crypto.randomBytes(48).toString('hex'); fs.writeFileSync(secretFile, s, { mode: 0o600 }); return s; })());
/* Encryption key for data at rest (AES-256-GCM). In production it must come from the DATA_KEY setting, kept outside the server's disk. */
const keyFile = path.join(DATA_DIR, '.datakey');
if (!process.env.DATA_KEY && process.env.NODE_ENV === 'production') { console.error('DATA_KEY is required in production (a long random value). Refusing to start so personal data is never stored unencrypted.'); process.exit(1); }
const DATA_KEY = crypto.createHash('sha256').update(process.env.DATA_KEY || (fs.existsSync(keyFile) ? fs.readFileSync(keyFile, 'utf8') : (() => { const k = crypto.randomBytes(32).toString('hex'); fs.writeFileSync(keyFile, k, { mode: 0o600 }); return k; })())).digest();
function seal(obj) { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', DATA_KEY, iv); const data = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]); return JSON.stringify({ enc: 'aes-256-gcm/v1', iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), data: data.toString('base64') }); }
function unseal(text) { const o = JSON.parse(text); if (!o.enc) return o; const d = crypto.createDecipheriv('aes-256-gcm', DATA_KEY, Buffer.from(o.iv, 'base64')); d.setAuthTag(Buffer.from(o.tag, 'base64')); return JSON.parse(Buffer.concat([d.update(Buffer.from(o.data, 'base64')), d.final()]).toString('utf8')); }
const maskPhone = p => String(p || '').replace(/^(\+?\d{3})\d+(\d{2})$/, '$1•••••$2');
const normPhone = p => { let s = String(p || '').replace(/[\s()-]/g, ''); if (/^0\d{9}$/.test(s)) s = '+27' + s.slice(1); return s; };
const CFG = {
  port: +process.env.PORT || 8080,
  https: process.env.HTTPS_ONLY === '1' || process.env.NODE_ENV === 'production',
  admins: (process.env.ADMIN_PHONES || '').split(',').map(normPhone).filter(Boolean),
  devCodes: process.env.DEV_SHOW_CODES === '1',
  appOrigins: (process.env.APP_ORIGINS || 'capacitor://localhost,ionic://localhost,https://localhost,http://localhost').split(',').map(s => s.trim()).filter(Boolean),
  reviewPhone: process.env.REVIEW_PHONE ? normPhone(process.env.REVIEW_PHONE) : '', reviewCode: process.env.REVIEW_CODE || '',
  seed: process.env.SEED !== '0',
  aiKey: process.env.ANTHROPIC_API_KEY || '',
  aiModel: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
  sms: {
    clickatellKey: process.env.CLICKATELL_API_KEY || '',
    twilioSid: process.env.TWILIO_ACCOUNT_SID || '', twilioToken: process.env.TWILIO_AUTH_TOKEN || '', twilioFrom: process.env.TWILIO_FROM || '',
    webhook: process.env.SMS_WEBHOOK_URL || '', webhookToken: process.env.SMS_WEBHOOK_TOKEN || ''
  }
};
const smsConfigured = () => !!(CFG.sms.clickatellKey || (CFG.sms.twilioSid && CFG.sms.twilioToken && CFG.sms.twilioFrom) || CFG.sms.webhook);
const hmac = s => crypto.createHmac('sha256', SECRET).update(String(s)).digest('hex');
const sha256 = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const now = () => Date.now();

/* ---------------- storage (JSON file, atomic writes) ---------------- */
const DB_FILE = path.join(DATA_DIR, 'db.json');
let DB;
const PUBLIC_COLS = ['pools', 'pledges', 'farmers', 'storage', 'bookings', 'seconds', 'listings', 'members', 'payments', 'directSales', 'settings'];
function emptyDB() { const c = {}; PUBLIC_COLS.forEach(k => c[k] = {}); return { cols: c, priv: {}, sessions: {}, otps: {}, requests: {}, audit: [], version: 2 }; }
function load() {
  if (fs.existsSync(DB_FILE)) {
    try { DB = unseal(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { console.error('Could not decrypt the database. Is DATA_KEY the same as before?'); process.exit(1); }
    PUBLIC_COLS.forEach(k => DB.cols[k] = DB.cols[k] || {}); DB.requests = DB.requests || {}; DB.audit = DB.audit || []; return;
  }
  if (process.env.RESTORE_FILE) {
    try { const raw = fs.readFileSync(process.env.RESTORE_FILE, 'utf8'); if (!JSON.parse(raw).enc) throw new Error('not a backup'); const b = unseal(raw); if (!b.cols) throw new Error('not a backup'); DB = { ...emptyDB(), cols: b.cols || {}, priv: b.priv || {}, requests: b.requests || {}, audit: b.audit || [] }; PUBLIC_COLS.forEach(k => DB.cols[k] = DB.cols[k] || {}); console.log('Restored backup from ' + (b.exportedAt || 'unknown date')); save(); return; }
    catch (e) { console.error('Could not restore RESTORE_FILE. It must be a HarvestPool backup made with the same DATA_KEY.'); process.exit(1); }
  }
  DB = emptyDB(); DB.cols.settings.fees = { id: 'fees', ...FEE_DEFAULT };
  if (CFG.seed) seed();
  saveNow();
}
let saveTimer = null;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 250); }
function saveNow() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, seal(DB), { mode: 0o600 });
  fs.renameSync(tmp, DB_FILE);
}
function seed() {
  const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const PR = { gps: 16, records: 14, cool: 14, water: 12, soil: 12, seed: 10, ipm: 10, gap: 6, siza: 3, org: 3 };
  const F = [['f1', 'Thandi Mokoena', 'Tzaneen, Limpopo', -23.83, 30.16, ['gps', 'records', 'water', 'ipm'], ['gap']], ['f2', 'Sipho Ndlovu', 'Jozini, KwaZulu-Natal', -27.43, 32.06, ['gps', 'seed', 'soil'], []], ['f3', 'Anna van Wyk', 'Citrusdal, Western Cape', -32.52, 19.01, ['gps', 'records', 'cool', 'water', 'ipm'], ['gap', 'siza']], ['f4', 'Lerato Dlamini', 'Mbombela, Mpumalanga', -25.47, 30.97, ['gps', 'records', 'cool', 'soil', 'water'], ['gap']], ['f5', 'Johannes Mahlangu', 'Levubu, Limpopo', -22.95, 30.48, ['records', 'water'], []], ['f6', 'Nomsa Khumalo', 'Kirkwood, Eastern Cape', -33.4, 25.44, ['gps', 'records', 'cool', 'water', 'seed', 'ipm'], ['gap', 'org']]];
  for (const [id, name, region, lat, lng, practices, certs] of F) {
    const canon = JSON.stringify({ name, region, lat, lng, ha: 0, practices: [...practices].sort(), certs: [...certs].sort() });
    DB.cols.farmers[id] = { id, name, region, lat, lng, ha: 0, practices, certs, score: [...practices, ...certs].reduce((s, k) => s + PR[k], 0), hash: sha256(canon), updated: now(), sample: true };
  }
  const P = [['p1', 'citrus', 26, 7.2, 'Europe', 'Rotterdam fruit importer', 40, 60, 'open'], ['p2', 'avocado', 18, 24, 'Middle East', 'Dubai retail group', 55, 40, 'open'], ['p3', 'macadamia', 20, 62, 'China', 'Shenzhen nut processor', 70, 50, 'open'], ['p4', 'tomato', 8, 9.5, 'Local shops in South Africa', 'Johannesburg supermarket chain', 9, 0, 'open']];
  for (const [id, crop, tonnes, price, market, buyer, w, minScore, status] of P) {
    const what = `Order opened by ${buyer}: ${tonnes} t ${crop} at R${price}/kg`, t = now();
    DB.cols.pools[id] = { id, crop, grade: 'Class 1', tonnes, price, market, buyer, window: plus(w), deposit: 30, minScore, status, created: t, events: [{ t, what, prev: 'genesis', hash: sha256('genesis|' + t + '|' + what) }], sample: true };
  }
  [['p1', 'f3', 9000], ['p1', 'f6', 7000], ['p1', 'f1', 4000], ['p2', 'f1', 6000], ['p2', 'f4', 5000], ['p2', 'f5', 3000], ['p3', 'f4', 8000], ['p3', 'f5', 6000], ['p3', 'f2', 6000], ['p4', 'f2', 3000]]
    .forEach(([poolId, farmerId, kg], i) => DB.cols.pledges['l' + i] = { id: 'l' + i, poolId, farmerId, kg, hash: DB.cols.farmers[farmerId].hash, created: now() - i * 60000 });
  [{ id: 's1', name: 'Tzaneen cold rooms', region: 'Tzaneen, Limpopo', temp: '4–8 °C', pallets: 40, rate: 18 }, { id: 's2', name: 'Solar cold hub, Jozini', region: 'Jozini, KwaZulu-Natal', temp: '6–10 °C', pallets: 25, rate: 12 }, { id: 's3', name: 'Citrusdal pack-house', region: 'Citrusdal, Western Cape', temp: '2–8 °C', pallets: 60, rate: 20 }]
    .forEach(s => DB.cols.storage[s.id] = { ...s, created: now(), sample: true });
  DB.cols.seconds.x1 = { id: 'x1', crop: 'tomato', kg: 1200, price: 3, farmerId: 'f2', use: 'paste, sun-dried, relish', status: 'open', created: now() };
  DB.cols.listings.g1 = { id: 'g1', crop: 'mango', kg: 6000, ready: plus(20), farmerId: 'f5', created: now() };
  DB.cols.listings.d1 = { id: 'd1', mode: 'direct', crop: 'avocado', kg: 3000, kgLeft: 3000, price: 21, minKg: 200, ready: plus(0), delivery: 'Buyer collects from my farm', place: { label: 'Tzaneen, Limpopo', lat: -23.83, lng: 30.16 }, farmerId: 'f1', farmerName: 'Thandi Mokoena', status: 'open', created: now() };
  DB.cols.listings.d2 = { id: 'd2', mode: 'direct', crop: 'butternut', kg: 5000, kgLeft: 5000, price: 7.5, minKg: 500, ready: plus(5), delivery: 'I can deliver nearby', place: { label: 'Jozini, KwaZulu-Natal', lat: -27.43, lng: 32.06 }, farmerId: 'f2', farmerName: 'Sipho Ndlovu', status: 'open', created: now() };
}

/* ---------------- audit log (no phone numbers or raw IPs) ---------------- */
function audit(e, sess, req, extra = {}) {
  DB.audit.push({ t: now(), e, u: sess ? sess.uid : (extra.u || null), ip: req ? hmac('ip:' + ip(req)).slice(0, 12) : null, ...extra });
  const cap = DB.hold ? 200000 : 20000; if (DB.audit.length > cap) DB.audit.splice(0, DB.audit.length - cap); save();
}
/* ---------------- retention (POPIA condition 3: keep no longer than needed) ---------------- */
function retention() {
  const t = now(), Y = 365 * 864e5;
  if (!DB.hold) DB.audit = DB.audit.filter(a => t - a.t < Y);
  for (const p of Object.values(DB.cols.payments)) if (t - (p.created || 0) > 7 * Y && p.payer !== 'removed' && !DB.hold) { p.payer = 'removed'; p.meta = { kind: p.kind }; }
  for (const [k, r] of Object.entries(DB.requests)) if (!DB.hold && r.status === 'done' && t - (r.doneAt || r.created) > 5 * Y) delete DB.requests[k];
  for (const [k, s] of Object.entries(DB.sessions)) if (t > s.exp) delete DB.sessions[k];
  for (const [k, o] of Object.entries(DB.otps)) if (t > o.exp + 9e5) delete DB.otps[k];
  save();
}

/* ---------------- helpers ---------------- */
const RL = new Map();
function limited(key, max, windowMs) {
  const t = now(); let e = RL.get(key);
  if (!e || t > e.reset) { e = { n: 0, reset: t + windowMs }; RL.set(key, e); }
  e.n++; return e.n > max;
}
setInterval(() => { const t = now(); for (const [k, e] of RL) if (t > e.reset) RL.delete(k); for (const [k, o] of Object.entries(DB.otps)) if (t > o.exp + 9e5) delete DB.otps[k]; for (const [k, s] of Object.entries(DB.sessions)) if (t > s.exp) delete DB.sessions[k]; }, 60000).unref();

const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
function clean(v, depth = 0) {
  if (depth > 6) return null;
  if (typeof v === 'string') return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, 2000);
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 200).map(x => clean(x, depth + 1));
  if (typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v).slice(0, 80)) { if (k.startsWith('__') || k === 'constructor' || k === 'prototype') continue; o[k.slice(0, 64)] = clean(x, depth + 1); } return o; }
  return null;
}
function send(res, code, obj, headers = {}) { const b = JSON.stringify(obj); res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }); res.end(b); }
const fail = (res, code, c, message) => send(res, code, { code: c, message });
function readBody(req, max) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > max) { reject({ status: 413 }); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject({ status: 400 }); } });
    req.on('error', reject);
  });
}
function cookies(req) { const o = {}; (req.headers.cookie || '').split(';').forEach(p => { const i = p.indexOf('='); if (i > 0) o[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); }); return o; }
function sessionOf(req, url) {
  const auth = String(req.headers.authorization || ''), bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const tok = bearer || (url && url.pathname === '/api/events' && url.searchParams.get('token')) || cookies(req).hp_s; if (!tok) return null;
  const s = DB.sessions[sha256(tok)]; if (!s || s.exp < now()) return null;
  return { uid: s.uid, phone: s.phone, admin: CFG.admins.includes(s.phone) };
}
const ip = req => (process.env.TRUST_PROXY === '1' && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress || '';
const memberAccess = uid => { const m = DB.cols.members[uid]; if (!m) return 'none'; if ((m.paidUntil || 0) > now() && !/_free$/.test(m.plan || '')) return 'paid'; if ((m.trialEnds || 0) > now()) return 'trial'; return 'free'; };

/* ---------------- live updates (Server-Sent Events) ---------------- */
const CLIENTS = new Set();
function canSee(col, doc, sess) {
  if (col === 'payments') return !!sess && (sess.admin || doc.payer === sess.uid);
  if (col === 'directSales') return !!sess && (sess.admin || doc.buyerId === sess.uid || doc.farmerId === sess.uid);
  if (col === 'bookings') { if (!sess) return false; if (sess.admin || doc.farmerId === sess.uid) return true; const s = DB.cols.storage[doc.storageId]; return !!(s && s.owner === sess.uid); }
  return true;
}
function broadcast(col, id, doc) {
  for (const c of CLIENTS) {
    const live = c.key && DB.sessions[c.key]; const sess = live && live.exp > now() ? { uid: live.uid, phone: live.phone, admin: CFG.admins.includes(live.phone) } : null;
    if (!canSee(col, doc || {}, sess)) continue;
    c.res.write(`data: ${JSON.stringify(doc ? { type: 'doc', col, id, data: doc } : { type: 'doc', col, id, deleted: true })}\n\n`);
  }
}
setInterval(() => { for (const c of CLIENTS) c.res.write(': ping\n\n'); }, 25000).unref();

/* ---------------- SMS ---------------- */
async function sendSMS(to, text) {
  const s = CFG.sms;
  if (s.clickatellKey) {
    const r = await fetch('https://platform.clickatell.com/messages', { method: 'POST', headers: { Authorization: s.clickatellKey, 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ content: text, to: [to.replace('+', '')] }) });
    if (!r.ok) throw new Error('clickatell ' + r.status);
  } else if (s.twilioSid) {
    const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${s.twilioSid}/Messages.json`, { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(s.twilioSid + ':' + s.twilioToken).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ To: to, From: s.twilioFrom, Body: text }) });
    if (!r.ok) throw new Error('twilio ' + r.status);
  } else if (s.webhook) {
    const r = await fetch(s.webhook, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(s.webhookToken ? { Authorization: 'Bearer ' + s.webhookToken } : {}) }, body: JSON.stringify({ to, message: text }) });
    if (!r.ok) throw new Error('webhook ' + r.status);
  } else {
    console.log(`[dev] SMS to ${maskPhone(to)}: ${text}`);
  }
}

/* ---------------- payment validation ---------------- */
const FEE_DEFAULT = { buyer: 3, card: 1, farmer: 2, cap: 1500, small: 2000, storage: 8 };
const PLAN_PRICE = { farmer_free: 0, farmer_pro: 79, coop: 449, buyer_free: 0, business: 1299, exporter: 3999, partner_free: 0, partner_plus: 249 };
const CURRENCIES = ['ZAR', 'USD', 'EUR', 'GBP', 'AED', 'SAR', 'CNY', 'JPY', 'INR', 'BWP', 'NAD', 'LSL', 'SZL', 'MZN', 'KES', 'NGN'];
const near = (a, b) => Math.abs((+a || 0) - (+b || 0)) <= 1;
function fees() { const o = { ...FEE_DEFAULT }, s = DB.cols.settings.fees || {}; for (const k in FEE_DEFAULT) if (s[k] != null && isFinite(+s[k])) o[k] = +s[k]; return o; }
function buyerRate(base, method, uid) {
  const F = fees(); let r = F.buyer; if (base >= 1e6) r -= 1; else if (base >= 250000) r -= 0.5;
  const m = DB.cols.members[uid]; if (m && (m.paidUntil || 0) > now()) { if (m.plan === 'business') r -= 0.5; if (m.plan === 'exporter') r -= 1; }
  r = Math.max(1.5, r); if (method === 'card') r += F.card; return Math.round(r * 100) / 100;
}
function farmerFee(amount, kind) { const F = fees(); if (kind === 'seconds' || amount < F.small) return 0; return Math.round(Math.min(amount * F.farmer / 100, F.cap) * 100) / 100; }
function expectedPayment(rec, sess) {
  const C = DB.cols, m = rec.meta || {}, meth = rec.method, u = sess.uid;
  switch (rec.kind) {
    case 'deposit': { const p = C.pools[m.poolId]; if (!p || p.status !== 'open') return 'Order is not open';
      const got = Object.values(C.pledges).filter(l => l.poolId === p.id).reduce((s, l) => s + (+l.kg || 0), 0); if (got < p.tonnes * 1000) return 'Order is not full yet';
      const v = p.tonnes * 1000 * p.price, rate = buyerRate(v, meth, u); return { goods: v * p.deposit / 100, fee: Math.round(v * rate) / 100, rate }; }
    case 'balance': { const p = C.pools[m.poolId]; if (!p || p.status !== 'delivered') return 'Order is not delivered yet';
      const v = p.tonnes * 1000 * p.price; const ff = Object.values(C.pledges).filter(l => l.poolId === p.id).reduce((s, l) => s + farmerFee(l.kg * p.price), 0);
      return { goods: v * (1 - p.deposit / 100), fee: 0, rate: 0, farmerFee: ff }; }
    case 'storage': { const s = C.storage[m.storageId]; if (!s) return 'Unknown cold room'; const pal = Math.round(+m.pallets), d = Math.round(+m.days);
      if (!(pal > 0 && pal <= 500 && d > 0 && d <= 365)) return 'Bad booking'; const g = pal * d * s.rate; return { goods: g, fee: 0, rate: 0, commission: g * fees().storage / 100 }; }
    case 'seconds': { const x = C.seconds[m.id]; if (!x || x.status !== 'open') return 'No longer available'; const g = x.kg * x.price, rate = buyerRate(g, meth, u); return { goods: g, fee: Math.round(g * rate) / 100, rate, farmerFee: 0 }; }
    case 'direct': { const l = C.listings[m.listingId]; if (!l || l.mode !== 'direct' || l.status !== 'open') return 'No longer for sale'; const q = Math.round(+m.kg);
      if (l.farmerId === u) return 'You cannot buy your own crop'; if (!(q >= (l.minKg || 1) && q <= l.kgLeft)) return 'Quantity not available';
      const g = q * l.price, rate = buyerRate(g, meth, u); return { goods: g, fee: Math.round(g * rate) / 100, rate, farmerFee: farmerFee(g, 'direct') }; }
    case 'plan': { if (!(m.plan in PLAN_PRICE)) return 'Unknown plan'; return { goods: PLAN_PRICE[m.plan], fee: 0, rate: 0 }; }
  }
  return 'Unknown payment type';
}

/* ---------------- document writes with access rules ---------------- */
const MEMBER_FIELDS = ['name', 'role', 'plan', 'region', 'lat', 'lng', 'joined'];
function applyDoc(sess, p, op, data) {
  if (!sess) return [401, 'login_required', 'Please log in first.'];
  const parts = String(p || '').split('/');
  if (parts[0] === 'data' && parts[1] === 'users') {
    if (parts.length !== 4 || !ID_RE.test(parts[3])) return [400, 'bad_path', 'Bad path'];
    if (parts[2] !== sess.uid) return [403, 'forbidden', 'You can only change your own private data.'];
    const box = DB.priv[sess.uid] = DB.priv[sess.uid] || {};
    box[parts[3]] = op === 'update' ? { ...(box[parts[3]] || {}), ...data } : data; save(); return [200];
  }
  if (parts.length !== 2) return [400, 'bad_path', 'Bad path'];
  const [col, id] = parts;
  if (!PUBLIC_COLS.includes(col) || !ID_RE.test(id)) return [400, 'bad_path', 'Unknown collection'];
  const C = DB.cols[col], prev = C[id];
  if (op === 'update' && !prev) return [404, 'not_found', 'Not found'];
  if (JSON.stringify(data).length > 20000) return [413, 'too_big', 'Too much data'];
  let doc = op === 'update' ? { ...prev, ...data, id } : { ...data, id };

  if (col === 'settings' && !sess.admin) return [403, 'forbidden', 'Only the platform owner can change settings.'];
  if ((col === 'members' || col === 'farmers') && id !== sess.uid && !sess.admin) return [403, 'forbidden', 'You can only change your own record.'];
  if (col === 'members') {
    const base = {}; MEMBER_FIELDS.forEach(k => { if (k in doc) base[k] = doc[k]; });
    if (base.plan && !(base.plan in PLAN_PRICE)) base.plan = 'farmer_free';
    doc = { ...base, id, joined: prev ? prev.joined : now(), trialEnds: prev ? prev.trialEnds : now() + 7 * 864e5, paidUntil: prev ? (prev.paidUntil || 0) : 0 };
  }
  if (col === 'payments') {
    if (op !== 'set' || prev) return [409, 'exists', 'Payments cannot be changed.'];
    if (doc.payer !== sess.uid) return [403, 'forbidden', 'Payer mismatch'];
    if (!CURRENCIES.includes(doc.currency || 'ZAR') || !(+doc.rate > 0)) return [400, 'bad_currency', 'Unsupported currency'];
    if (Math.abs((+doc.created || 0) - now()) > 6e5) return [400, 'stale', 'Payment request expired. Try again.'];
    const exp = expectedPayment(doc, sess);
    if (typeof exp === 'string') return [409, 'invalid', exp];
    if (!near(doc.goods, exp.goods) || !near(doc.fee, exp.fee) || !near(doc.total, exp.goods + exp.fee)) return [409, 'amount_mismatch', 'The amount changed. Please reopen checkout.'];
    doc.serverVerified = true; doc.receivedAt = now(); doc.farmerFee = exp.farmerFee || 0; doc.commission = exp.commission || 0;
    /* TEST MODE: in production, create the payment with your provider here, store its id, and only mark it paid from the provider's signed webhook. */
    if (doc.kind === 'plan') { const m = DB.cols.members[sess.uid]; if (m) { m.plan = doc.meta.plan; m.paidUntil = Math.max(now(), m.paidUntil || 0) + 30 * 864e5; broadcast('members', m.id, m); } }
  }
  if (col === 'members' && prev && sess.admin && 'paidUntil' in data) doc.paidUntil = +data.paidUntil || 0;
  C[id] = doc; save(); broadcast(col, id, doc);
  if (col === 'settings') audit('settings_changed', sess, null, { id });
  if (col === 'payments') audit('payment', sess, null, { kind: doc.kind, ref: doc.ref });
  return [200];
}

/* ---------------- AI (optional) ---------------- */
async function anthropic(body) {
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': CFG.aiKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw { status: r.status === 429 ? 429 : 502, message: (j.error && j.error.message) || 'AI request failed' };
  return j;
}
let STRINGS = null;
function allowedStrings() { if (!STRINGS) { try { STRINGS = new Set(JSON.parse(fs.readFileSync(path.join(PUB, 'i18n', 'strings.json'), 'utf8'))); } catch (e) { STRINGS = new Set(); } } return STRINGS; }
const TCACHE = path.join(DATA_DIR, 'i18n-cache'); fs.mkdirSync(TCACHE, { recursive: true });

/* ---------------- static files ---------------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };
function serveStatic(req, res, urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]); if (p === '/' || p === '') p = '/index.html';
  const file = path.normalize(path.join(PUB, p));
  if (!file.startsWith(PUB + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    const ext = path.extname(file), long = ['.png', '.svg', '.ico'].includes(ext);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': long ? 'public, max-age=604800' : 'no-cache', 'Content-Length': st.size });
    fs.createReadStream(file).pipe(res);
  });
}
function securityHeaders(res) {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(self), microphone=(self), camera=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  if (CFG.https) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
}

/* ---------------- router ---------------- */
async function handle(req, res) {
  securityHeaders(res);
  const url = new URL(req.url, 'http://x'), p = url.pathname;
  if (CFG.https && process.env.TRUST_PROXY === '1' && req.headers['x-forwarded-proto'] === 'http') { res.writeHead(301, { Location: 'https://' + req.headers.host + req.url }); return res.end(); }
  if (p === '/healthz') return send(res, 200, { ok: true });
  if (p === '/.well-known/security.txt') { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end(`Contact: mailto:${process.env.SECURITY_CONTACT || 'security@example.com'}\nExpires: ${new Date(now() + 365 * 864e5).toISOString()}\nPreferred-Languages: en\nPolicy: ${process.env.PUBLIC_URL || ''}/privacy.html\n`); }
  if (p === '/.well-known/assetlinks.json' && process.env.ANDROID_PACKAGE && process.env.ANDROID_SHA256)
    return send(res, 200, [{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: process.env.ANDROID_PACKAGE, sha256_cert_fingerprints: process.env.ANDROID_SHA256.split(',').map(x => x.trim()) } }]);
  if (!p.startsWith('/api/')) { if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); } return serveStatic(req, res, p); }

  const origin = req.headers.origin || '', appOrigin = CFG.appOrigins.includes(origin);
  if (appOrigin) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-HP, X-HP-Native, Authorization'); res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS'); res.setHeader('Access-Control-Max-Age', '600'); }
  if (req.method === 'OPTIONS') { res.writeHead(appOrigin ? 204 : 403); return res.end(); }
  const sess = sessionOf(req, url), addr = ip(req);
  if (limited('all:' + addr, 600, 60000)) return fail(res, 429, 'rate_limited', 'Too many requests');
  if (req.method === 'POST') {
    if (req.headers['x-hp'] !== '1') return fail(res, 403, 'csrf', 'Missing header');
    const o = req.headers.origin; if (o && !appOrigin && new URL(o).host !== req.headers.host) return fail(res, 403, 'csrf', 'Cross-site request blocked');
    if (appOrigin && cookies(req).hp_s && !String(req.headers.authorization || '').startsWith('Bearer ')) return fail(res, 403, 'csrf', 'App requests must use a token');
  }
  try {
    if (p === '/api/me' && req.method === 'GET') return send(res, 200, { server: true, user: sess ? { id: sess.uid, admin: sess.admin } : null, ai: !!CFG.aiKey, translate: !!CFG.aiKey, sms: smsConfigured() });

    if (p === '/api/state' && req.method === 'GET') {
      const state = {};
      for (const c of PUBLIC_COLS) state[c] = Object.values(DB.cols[c]).filter(d => canSee(c, d, sess));
      return send(res, 200, { state });
    }

    if (p === '/api/events' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
      res.write('retry: 4000\n\n'); const tk = String(req.headers.authorization || '').replace(/^Bearer /, '').trim() || url.searchParams.get('token') || cookies(req).hp_s; const c = { res, key: sess && tk ? sha256(tk) : null }; CLIENTS.add(c); req.on('close', () => CLIENTS.delete(c)); return;
    }

    if (p === '/api/auth/start' && req.method === 'POST') {
      const { phone } = await readBody(req, 2048); const ph = normPhone(phone);
      if (!/^\+[1-9]\d{8,14}$/.test(ph)) return fail(res, 400, 'bad_phone', 'Check the number');
      if (limited('otp:' + ph, 3, 6e5) || limited('otpip:' + addr, 12, 36e5)) return fail(res, 429, 'rate_limited', 'Too many codes');
      const review = CFG.reviewPhone && ph === CFG.reviewPhone && /^\d{6}$/.test(CFG.reviewCode);
      const code = review ? CFG.reviewCode : String(crypto.randomInt(0, 1e6)).padStart(6, '0');
      DB.otps[ph] = { h: hmac(ph + ':' + code), exp: now() + 6e5, tries: 0, lockUntil: (DB.otps[ph] || {}).lockUntil || 0 }; save();
      if (!review) await sendSMS(ph, `Your HarvestPool code is ${code}. It expires in 10 minutes. Never share it.`);
      return send(res, 200, { sent: true, ...(CFG.devCodes && !smsConfigured() ? { devCode: code } : {}) });
    }
    if (p === '/api/auth/verify' && req.method === 'POST') {
      const { phone, code } = await readBody(req, 2048); const ph = normPhone(phone), o = DB.otps[ph];
      if (!o) return fail(res, 400, 'no_code', 'Request a new code');
      if ((o.lockUntil || 0) > now()) return fail(res, 429, 'locked', 'Too many tries');
      if (o.exp < now()) { delete DB.otps[ph]; return fail(res, 400, 'expired', 'Code expired'); }
      const ok = typeof code === 'string' && /^\d{6}$/.test(code) && crypto.timingSafeEqual(Buffer.from(o.h), Buffer.from(hmac(ph + ':' + code)));
      if (!ok) { o.tries++; if (o.tries >= 5) { o.lockUntil = now() + 9e5; o.exp = 0; } save(); audit('login_failed', null, req, { ok: false, locked: o.tries >= 5 }); return fail(res, 400, 'bad_code', 'Wrong code'); }
      delete DB.otps[ph];
      const tok = crypto.randomBytes(32).toString('base64url'), uid = 'u_' + hmac('uid:' + ph).slice(0, 24);
      const adminUser = CFG.admins.includes(ph), life = adminUser ? 12 * 3600e3 : 30 * 864e5;
      DB.sessions[sha256(tok)] = { uid, phone: ph, exp: now() + life, created: now() }; save(); audit('login', { uid }, req, { admin: adminUser });
      res.setHeader('Set-Cookie', `hp_s=${tok}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${Math.floor(life / 1000)}${CFG.https ? '; Secure' : ''}`);
      return send(res, 200, { user: { id: uid, admin: CFG.admins.includes(ph) }, ...((appOrigin || req.headers['x-hp-native'] === '1') ? { token: tok } : {}) });
    }
    if (p === '/api/auth/logout' && req.method === 'POST') {
      const auth = String(req.headers.authorization || ''); const tok = (auth.startsWith('Bearer ') && auth.slice(7).trim()) || cookies(req).hp_s; if (tok) { delete DB.sessions[sha256(tok)]; save(); } if (sess) audit('logout', sess, req);
      res.setHeader('Set-Cookie', `hp_s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${CFG.https ? '; Secure' : ''}`);
      return send(res, 200, { ok: true });
    }

    if (p === '/api/account/delete' && req.method === 'POST') {
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      const u = sess.uid;
      for (const col of ['members', 'farmers']) if (DB.cols[col][u]) { delete DB.cols[col][u]; broadcast(col, u, null); }
      delete DB.priv[u];
      for (const l of Object.values(DB.cols.listings)) if (l.farmerId === u && l.status === 'open') { l.status = 'closed'; broadcast('listings', l.id, l); }
      for (const [k, s2] of Object.entries(DB.sessions)) if (s2.uid === u) delete DB.sessions[k];
      audit('account_deleted', sess, req); save();
      res.setHeader('Set-Cookie', `hp_s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${CFG.https ? '; Secure' : ''}`);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/account/private' && req.method === 'GET') {
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      return send(res, 200, DB.priv[sess.uid] || {});
    }
    if (p === '/api/account/export' && req.method === 'GET') {
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      const u = sess.uid, C = DB.cols, mine = x => x.farmerId === u || x.buyerId === u || x.payer === u || x.owner === u;
      audit('data_export', sess, req);
      return send(res, 200, { exportedAt: new Date().toISOString(), note: 'All personal information HarvestPool holds about you (POPIA section 23).', account: C.members[u] || null, farmRecord: C.farmers[u] || null,
        private: { ...(DB.priv[u] || {}), loginPhone: sess.phone }, pledges: Object.values(C.pledges).filter(mine), listings: Object.values(C.listings).filter(mine),
        shopPurchasesAndSales: Object.values(C.directSales).filter(mine), payments: Object.values(C.payments).filter(mine), bookings: Object.values(C.bookings).filter(mine),
        processorSales: Object.values(C.seconds).filter(mine), coldRoomsListed: Object.values(C.storage).filter(mine),
        requests: Object.values(DB.requests).filter(r => r.uid === u), securityLog: DB.audit.filter(a => a.u === u).map(a => ({ time: new Date(a.t).toISOString(), event: a.e })) });
    }
    if (p === '/api/requests' && req.method === 'POST') {
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      if (limited('rq:' + sess.uid, 10, 864e5)) return fail(res, 429, 'rate_limited', 'Too many requests today');
      const b = clean(await readBody(req, 8192)); const types = ['access', 'correct', 'delete', 'object', 'score', 'complaint'];
      if (!types.includes(b.type)) return fail(res, 400, 'bad_type', 'Unknown request type');
      const id = 'r' + crypto.randomBytes(6).toString('hex'), m = DB.cols.members[sess.uid] || {};
      DB.requests[id] = { id, type: b.type, text: String(b.text || '').slice(0, 1000), uid: sess.uid, name: m.name || '', created: now(), due: now() + 30 * 864e5, status: 'open' };
      audit('privacy_request', sess, req, { type: b.type }); return send(res, 200, { ok: true, id, due: DB.requests[id].due });
    }
    if (p === '/api/requests' && req.method === 'GET') {
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      const all = Object.values(DB.requests); return send(res, 200, { requests: sess.admin ? all : all.filter(r => r.uid === sess.uid) });
    }
    if (p === '/api/requests/update' && req.method === 'POST') {
      if (!sess || !sess.admin) return fail(res, 403, 'forbidden', 'Owner only');
      const b = await readBody(req, 4096), r = DB.requests[b.id]; if (!r) return fail(res, 404, 'not_found', 'Not found');
      r.status = b.status === 'done' ? 'done' : 'open'; r.doneAt = now(); audit('privacy_request_answered', sess, req, { id: r.id }); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/revoke-sessions' && req.method === 'POST') {
      if (!sess || !sess.admin) return fail(res, 403, 'forbidden', 'Owner only');
      DB.sessions = {}; audit('all_sessions_revoked', sess, req); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/hold' && req.method === 'POST') {
      /* Evidence preservation (Cybercrimes Act s25 and s54(1)(b) once in force): pause automatic deletion while a crime or incident is investigated. */
      if (!sess || !sess.admin) return fail(res, 403, 'forbidden', 'Owner only');
      const { on, reason } = await readBody(req, 4096);
      DB.hold = on ? { since: now(), by: sess.uid, reason: String(reason || '').slice(0, 300) } : null;
      audit(on ? 'legal_hold_on' : 'legal_hold_off', sess, req); return send(res, 200, { hold: DB.hold });
    }
    if (p === '/api/admin/audit' && req.method === 'GET') {
      if (!sess || !sess.admin) return fail(res, 403, 'forbidden', 'Owner only');
      return send(res, 200, { events: DB.audit.slice(-500), hold: DB.hold || null });
    }
    if (p === '/api/doc' && req.method === 'POST') {
      if (sess && limited('w:' + sess.uid, 120, 60000)) return fail(res, 429, 'rate_limited', 'Slow down');
      const b = await readBody(req, 64 * 1024); const op = b.op === 'update' ? 'update' : 'set';
      const [code, c, msg] = applyDoc(sess, b.path, op, clean(b.data || {}));
      return code === 200 ? send(res, 200, { ok: true }) : fail(res, code, c, msg);
    }

    if (p === '/api/ai' && req.method === 'POST') {
      if (!CFG.aiKey) return fail(res, 501, 'not_configured', 'AI is not switched on');
      if (!sess) return fail(res, 401, 'login_required', 'Please log in first.');
      if (!['trial', 'paid'].includes(memberAccess(sess.uid))) return fail(res, 402, 'upgrade', 'Part of the Pro plans');
      if (limited('ai:' + sess.uid, 20, 60000) || limited('aiday:' + sess.uid, 300, 864e5)) return fail(res, 429, 'rate_limited', 'Too many requests');
      const b = await readBody(req, 10 * 1024 * 1024);
      if (!Array.isArray(b.messages) || !b.messages.length || b.messages.length > 40) return fail(res, 400, 'bad_request', 'Bad messages');
      const msgs = b.messages.filter(m => m && (m.role === 'user' || m.role === 'assistant'));
      const tools = Array.isArray(b.tools) ? b.tools.slice(0, 16).map(t => ({ name: String(t.name).slice(0, 64), description: String(t.description || '').slice(0, 1000), input_schema: t.input_schema && typeof t.input_schema === 'object' ? t.input_schema : { type: 'object', properties: {} } })) : [];
      const j = await anthropic({ model: CFG.aiModel, max_tokens: 1200, messages: msgs, ...(tools.length ? { tools } : {}) });
      return send(res, 200, { content: j.content || [], stop_reason: j.stop_reason });
    }

    if (p === '/api/translate' && req.method === 'POST') {
      if (!CFG.aiKey) return fail(res, 501, 'not_configured', 'Translation is not switched on');
      const b = await readBody(req, 64 * 1024); const lang = String(b.lang || '').trim().slice(0, 40);
      if (!/^[\p{L} ()'-]{2,40}$/u.test(lang)) return fail(res, 400, 'bad_lang', 'Bad language');
      const allow = allowedStrings(); const want = (Array.isArray(b.strings) ? b.strings : []).filter(s => allow.has(s)).slice(0, 80);
      const cf = path.join(TCACHE, sha256(lang.toLowerCase()).slice(0, 16) + '.json');
      let cache = {}; try { cache = JSON.parse(fs.readFileSync(cf, 'utf8')); } catch (e) { }
      const missing = want.filter(s => !(s in cache));
      if (missing.length) {
        if (limited('tr:' + addr, 30, 36e5)) return fail(res, 429, 'rate_limited', 'Too many requests');
        const j = await anthropic({ model: CFG.aiModel, max_tokens: 4000, messages: [{ role: 'user', content: `Translate these phone app labels for South African small farmers and food buyers into ${lang}. Use simple, everyday words. Keep "HarvestPool", "GLOBALG.A.P.", "SIZA", "PPECB", "POPIA", "AfCFTA", "GPS", "R", "kg" and numbers unchanged. Return ONLY a JSON object mapping each original string to its translation.\n${JSON.stringify(missing)}` }] });
        const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join(''); const m = text.match(/\{[\s\S]*\}/);
        if (m) { try { const o = JSON.parse(m[0]); for (const k of missing) if (typeof o[k] === 'string') cache[k] = o[k].slice(0, 400); fs.writeFileSync(cf, JSON.stringify(cache)); } catch (e) { } }
      }
      const map = {}; want.forEach(s => { if (s in cache) map[s] = cache[s]; });
      return send(res, 200, { map });
    }

    if (p === '/api/export' && req.method === 'GET') {
      if (!sess || !sess.admin) return fail(res, 403, 'forbidden', 'Owner only');
      audit('backup_export', sess, req);
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Content-Disposition': 'attachment; filename="harvestpool-backup.enc.json"' });
      return res.end(seal({ exportedAt: new Date().toISOString(), cols: DB.cols, priv: DB.priv, requests: DB.requests, audit: DB.audit }));
    }
    return fail(res, 404, 'not_found', 'Not found');
  } catch (e) {
    if (e && e.status) return fail(res, e.status, 'error', e.message || 'Request failed');
    console.error(e); return fail(res, 500, 'server_error', 'Something went wrong');
  }
}

load();
retention(); setInterval(retention, 6 * 3600e3).unref();
const server = http.createServer((req, res) => { handle(req, res).catch(e => { console.error(e); try { fail(res, 500, 'server_error', 'Something went wrong'); } catch (x) { } }); });
server.headersTimeout = 20000; server.requestTimeout = 60000;
server.listen(CFG.port, () => {
  console.log(`HarvestPool running on http://localhost:${CFG.port}`);
  if (!smsConfigured()) console.log('SMS not configured: login codes are printed here' + (CFG.devCodes ? ' and shown on screen (DEV_SHOW_CODES=1, never use in production).' : '.'));
  if (!CFG.aiKey) console.log('ANTHROPIC_API_KEY not set: voice helper, photo checks and extra-language translation are off. Built-in languages still work.');
  if (!CFG.admins.length) console.log('ADMIN_PHONES not set: nobody can change the fee or export data.');
  if (!process.env.DATA_KEY) console.log('DATA_KEY not set: using a key file next to the data (fine for testing only). Set DATA_KEY in production.');
});
process.on('SIGTERM', () => { saveNow(); process.exit(0); });
process.on('SIGINT', () => { saveNow(); process.exit(0); });

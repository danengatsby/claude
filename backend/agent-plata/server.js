'use strict';
// Înscrierea la cursul „Creează-ți agentul AI în Claude” (modulele M1–M7, testul final și diploma): plata prin Stripe Checkout (5 €).
// Ascultă doar pe 127.0.0.1; nginx trimite aici /api/ de pe agent.danenachesoft.space.
//   POST /api/cumpara {nume,email} → { url }      pagina de plată Stripe (numele merge pe diplomă)
//   GET  /api/acces?sid=cs_...     → { t, nume }  codul de acces, dacă sesiunea e plătită (402 dacă nu)
//   GET  /api/acces?t=...          → { ok }       dacă un cod de acces e valid (403 dacă nu)
//   POST /api/recupereaza {email}  → { t, nume }  dacă există o plată cu emailul acesta (404 dacă nu)
// Codul de acces = id-ul sesiunii Stripe + semnătura HMAC a serverului. Nu se salvează nimic pe server.
// Configurare (variabile de mediu): STRIPE_SECRET_KEY, ACCESS_SECRET (cel puțin 32 de caractere),
// opțional PORT (3420), SITE, PRICE_EUR_CENTS (500), STRIPE_API (doar pentru teste).
const http = require('http'), crypto = require('crypto');

const PORT = Number(process.env.PORT || 3420);
const KEY = process.env.STRIPE_SECRET_KEY || '';
const SECRET = process.env.ACCESS_SECRET || '';
const ANALYTICS_SECRET = process.env.CLAUDE_ANALYTICS_SHARED_SECRET || '';
const API = process.env.STRIPE_API || 'https://api.stripe.com';
const SITE = (process.env.SITE || 'https://agent.danenachesoft.space').replace(/\/$/, '');
const PRICE = Number(process.env.PRICE_EUR_CENTS || 500);
const PRODUS = 'curs-agent-ai';
const NUME = 'Cursul complet: Creează-ți agentul AI în Claude';
const MANUAL_PRODUCT = 'manual-claude-ai';
const MANUAL_BUNDLE = 'Înscriere comună · Agent AI și Manualul Claude AI';
if (!KEY || SECRET.length < 32) { console.error('Lipsesc STRIPE_SECRET_KEY sau ACCESS_SECRET.'); process.exit(1) }

// ---------- codul de acces ----------
const SID = /^cs_(live|test)_[A-Za-z0-9]{8,200}$/;
const sign = sid => crypto.createHmac('sha256', SECRET).update('acces:' + sid).digest('base64url');
const token = sid => sid + '.' + sign(sid);
function valid(t) {
  if (typeof t !== 'string' || t.length > 300) return false;
  const i = t.lastIndexOf('.'); if (i < 0) return false;
  const sid = t.slice(0, i), a = Buffer.from(t.slice(i + 1)), b = Buffer.from(sign(sid));
  return SID.test(sid) && a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- Stripe ----------
async function stripe(method, path, form) {
  const r = await fetch(API + path, {
    method, signal: AbortSignal.timeout(15000),
    headers: { authorization: 'Bearer ' + KEY, ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((j.error && j.error.message) || 'Stripe ' + r.status); e.status = r.status; throw e }
  return j;
}
const paidCourse = s => !!s && s.payment_status === 'paid' && !!s.metadata && s.metadata.produs === PRODUS;

// Numele de pe diplomă: litere, spații, cratimă, apostrof, punct; 3–80 de caractere, cel puțin două cuvinte.
function cleanName(v) {
  const n = typeof v === 'string' ? v.normalize('NFC').replace(/\s+/g, ' ').trim() : '';
  return n.length >= 3 && n.length <= 80 && /^[\p{L}][\p{L}\p{M} .'’-]*$/u.test(n) && /\S\s+\S/.test(n) ? n : '';
}
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const nameOf = s => (s && s.metadata && typeof s.metadata.nume === 'string') ? s.metadata.nume : '';

function checkout(nume, email, course = {product:PRODUS,name:NUME,success:SITE+'/?sid={CHECKOUT_SESSION_ID}',cancel:SITE+'/?plata=anulat'}) {
  return stripe('POST', '/v1/checkout/sessions', {
    mode: 'payment',
    locale: 'ro',
    customer_email: email,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'eur',
    'line_items[0][price_data][unit_amount]': String(PRICE),
    'line_items[0][price_data][product_data][name]': course.name,
    'line_items[0][price_data][product_data][description]': 'Acces la cursul complet: pașii, uneltele și verificările din cele 7 module, testul final și diploma de absolvire. Diploma se eliberează pe numele cursantului, dacă trece testul cu cel puțin 16 din 20.',
    'metadata[produs]': course.product,
    'metadata[nume]': nume,
    'payment_intent_data[description]': course.name + ' (' + nume + ')',
    'payment_intent_data[metadata][produs]': course.product,
    'payment_intent_data[metadata][nume]': nume,
    success_url: course.success,
    cancel_url: course.cancel,
  });
}

// ---------- limite pe adresă IP ----------
const hits = new Map();
function tooMany(ip, kind, max) {
  const k = kind + ' ' + ip, now = Date.now(), h = hits.get(k);
  if (!h || now - h.t > 60000) { hits.set(k, { t: now, n: 1 }); return false }
  return ++h.n > max;
}
setInterval(() => { const now = Date.now(); for (const [k, h] of hits) if (now - h.t > 60000) hits.delete(k) }, 60000).unref();

// ---------- HTTP ----------
const send = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'x-content-type-options': 'nosniff' }); res.end(JSON.stringify(obj)) };
function readJson(req) {
  return new Promise((ok, no) => {
    let s = '', big = false; req.setEncoding('utf8');
    req.on('data', c => { if (big) return; s += c; if (s.length > 2048) { big = true; s = '' } });
    req.on('end', () => { if (big) return no(new Error('prea mare')); try { ok(s ? JSON.parse(s) : {}) } catch (e) { no(e) } });
    req.on('error', no);
  });
}

async function recordCoursePayment(ip) {
  if (!ANALYTICS_SECRET || ANALYTICS_SECRET.length < 48) return;
  try {
    const response = await fetch('http://127.0.0.1:8091/internal/claude-analytics/payment', {
      method:'POST',
      headers:{ 'content-type':'application/json', 'x-analytics-secret':ANALYTICS_SECRET },
      body:JSON.stringify({ ip }),
      signal:AbortSignal.timeout(3000),
    });
    if (!response.ok) console.error('course payment analytics unavailable:', response.status);
  } catch (error) {
    console.error('course payment analytics unavailable:', error.message);
  }
}

const manualEnrollment = require('./manual-access.js')({stripe, nameOf, readJson, send, tooMany, secret:SECRET, checkout, cleanName, EMAIL, SID, recordCoursePayment});

function relevantManualCheckout(session) {
  if (session?.metadata?.produs === MANUAL_PRODUCT) return true;
  return session?.metadata?.produs === PRODUS
    && typeof session.metadata.nume === 'string'
    && session.payment_intent?.description === MANUAL_BUNDLE + ' (' + session.metadata.nume + ')';
}

async function checkoutSessions(status, createdGte) {
  const params = new URLSearchParams({ status, limit:'100', 'created[gte]':String(createdGte), 'expand[]':'data.payment_intent.latest_charge' });
  const sessions = [];
  for (let page = 0; page < 50; page++) {
    const result = await stripe('GET', '/v1/checkout/sessions?' + params);
    const batch = result.data || [];
    sessions.push(...batch.filter(relevantManualCheckout));
    if (!result.has_more || !batch.length) return sessions;
    params.set('starting_after', batch.at(-1).id);
  }
  throw new Error('Stripe analytics pagination limit reached');
}

async function manualAnalytics(days) {
  const now = new Date(), today = now.toISOString().slice(0, 10);
  const from = new Date(now.getTime() - (days - 1) * 86400_000);
  from.setUTCHours(0, 0, 0, 0);
  const start = Math.floor(from.getTime() / 1000);
  const [complete, open, expired] = await Promise.all([
    checkoutSessions('complete', start), checkoutSessions('open', start), checkoutSessions('expired', start),
  ]);
  const unique = new Map([...complete, ...open, ...expired].map(session => [session.id, session]));
  const byDay = new Map();
  for (let offset = 0; offset < days; offset++) {
    const date = new Date(from.getTime() + offset * 86400_000).toISOString().slice(0, 10);
    byDay.set(date, { date, checkouts:0, paid:0, grossCents:0, refundedCents:0, netCents:0 });
  }
  let paid = 0, grossCents = 0, refundedCents = 0;
  let openCount = 0, expiredCount = 0;
  for (const session of unique.values()) {
    const date = new Date(session.created * 1000).toISOString().slice(0, 10);
    const day = byDay.get(date);
    if (!day) continue;
    day.checkouts++;
    if (session.status === 'open') openCount++;
    if (session.status === 'expired') expiredCount++;
    if (session.payment_status !== 'paid') continue;
    const amount = Number.isSafeInteger(session.amount_total) ? session.amount_total : 0;
    const charge = session.payment_intent?.latest_charge;
    const refunded = Number.isSafeInteger(charge?.amount_refunded) ? charge.amount_refunded : 0;
    paid++;
    grossCents += amount;
    refundedCents += refunded;
    day.paid++;
    day.grossCents += amount;
    day.refundedCents += refunded;
    day.netCents += amount - refunded;
  }
  const checkouts = unique.size;
  return {
    generatedAt:now.toISOString(), days, from:from.toISOString(), to:today,
    summary:{
      checkouts, paid, open:openCount, expired:expiredCount,
      grossCents, refundedCents, netCents:grossCents-refundedCents,
      conversionPercent:checkouts ? paid / checkouts * 100 : 0,
    },
    daily:[...byDay.values()],
  };
}

function analyticsSecretMatches(req) {
  const supplied = Buffer.from(String(req.headers['x-analytics-secret'] || ''));
  const expected = Buffer.from(ANALYTICS_SECRET);
  return ANALYTICS_SECRET.length >= 48 && supplied.length === expected.length && crypto.timingSafeEqual(supplied, expected);
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), ip = String(req.headers['x-real-ip'] || req.socket.remoteAddress || '');
  try {
    if (u.pathname === '/api/manual/analytics' && req.method === 'GET') {
      res.setHeader('Cache-Control', 'private, no-store');
      const local = req.socket.remoteAddress === '127.0.0.1' || req.socket.remoteAddress === '::ffff:127.0.0.1';
      if (!local || !analyticsSecretMatches(req)) return send(res, 403, { eroare:'interzis' });
      const days = Number(u.searchParams.get('days') || 90);
      if (![30, 90, 365].includes(days)) return send(res, 400, { eroare:'interval invalid' });
      if (tooMany(ip, 'analytics', 20)) return send(res, 429, { eroare:'prea multe cereri' });
      return send(res, 200, await manualAnalytics(days));
    }
    if (u.pathname.startsWith('/api/manual/')) return await manualEnrollment(req,res,u.pathname,ip);
    if (u.pathname === '/api/cumpara' && req.method === 'POST') {
      if (tooMany(ip, 'cumpara', 10)) return send(res, 429, { eroare: 'prea multe cereri' });
      const b = await readJson(req).catch(() => null), nume = cleanName(b && b.nume), email = b && typeof b.email === 'string' ? b.email.trim() : '';
      if (!nume) return send(res, 400, { eroare: 'nume', camp: 'nume' });
      if (!EMAIL.test(email)) return send(res, 400, { eroare: 'email', camp: 'email' });
      const s = await checkout(nume, email);
      return send(res, 200, { url: s.url });
    }
    if (u.pathname === '/api/acces' && req.method === 'GET') {
      if (tooMany(ip, 'acces', 60)) return send(res, 429, { eroare: 'prea multe cereri' });
      const t = u.searchParams.get('t'), sid = u.searchParams.get('sid');
      if (t != null) return valid(t) ? send(res, 200, { ok: true }) : send(res, 403, { ok: false });
      if (!sid || !SID.test(sid)) return send(res, 400, { eroare: 'sesiune invalidă' });
      let s;
      try { s = await stripe('GET', '/v1/checkout/sessions/' + sid) } catch (e) { if (e.status === 404) return send(res, 404, { eroare: 'sesiune necunoscută' }); throw e }
      if (!paidCourse(s)) return send(res, 402, { stare: s.payment_status || s.status || '' });
      console.log('acces dat pentru o plată confirmată');
      return send(res, 200, { t: token(s.id), nume: nameOf(s) });
    }
    if (u.pathname === '/api/recupereaza' && req.method === 'POST') {
      if (tooMany(ip, 'recupereaza', 5)) return send(res, 429, { eroare: 'prea multe cereri' });
      const b = await readJson(req).catch(() => null), email = b && typeof b.email === 'string' ? b.email.trim() : '';
      if (!EMAIL.test(email)) return send(res, 400, { eroare: 'email invalid' });
      for (const e of [...new Set([email, email.toLowerCase()])]) {
        const l = await stripe('GET', '/v1/checkout/sessions?' + new URLSearchParams({ 'customer_details[email]': e, status: 'complete', limit: '100' }));
        const s = (l.data || []).find(paidCourse);
        if (s) { console.log('acces recuperat după email'); return send(res, 200, { t: token(s.id), nume: nameOf(s) }) }
      }
      return send(res, 404, { eroare: 'nicio plată găsită' });
    }
    send(res, 404, { eroare: 'nu există' });
  } catch (e) {
    console.error('eroare:', e.message);
    if (!res.headersSent) send(res, 502, { eroare: 'plata nu e disponibilă acum' });
  }
});
server.listen(PORT, '127.0.0.1', () => console.log('agent-plata ascultă pe 127.0.0.1:' + PORT));
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => server.close(() => process.exit(0)));

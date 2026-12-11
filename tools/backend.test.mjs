import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { mkdtemp, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const agentRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../agent-plata');
const serverFile = path.join(agentRoot, 'server.js');
const accessSecret = 'backend-integration-test-secret-0123456789';
const webhookSecret = 'whsec_backend_integration_test_secret';

function json(res, status, value) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(value));
}

function makeSession(sid, paymentIntent, email, product = 'curs-agent-ai') {
  return {
    id: sid,
    mode: 'payment',
    status: 'complete',
    payment_status: 'paid',
    payment_intent: {
      id: paymentIntent,
      description: `Purchase (${product})`,
      latest_charge: {
        id: `ch_${paymentIntent.slice(3)}`,
        refunded: false,
        disputed: false,
        amount_refunded: 0,
      },
    },
    metadata: { produs: product, nume: 'Ada Test' },
    customer_details: { email },
    created: Math.floor(Date.now() / 1000),
  };
}

async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return server.address().port;
}

async function freePort() {
  const reservation = net.createServer();
  const port = await listen(reservation);
  await new Promise(resolve => reservation.close(resolve));
  return port;
}

async function startBackend(sessions) {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'agent-plata-backend-'));
  const stripe = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://stripe.test');
    if (req.method !== 'GET') return json(res, 405, { error: 'method_not_allowed' });
    if (url.pathname === '/v1/checkout/sessions') {
      const email = url.searchParams.get('customer_details[email]');
      const rows = sessions.filter(session => session.customer_details.email === email);
      return json(res, 200, { data: rows, has_more: false });
    }
    const sessionMatch = /^\/v1\/checkout\/sessions\/(cs_(?:live|test)_[A-Za-z0-9]{8,200})$/.exec(url.pathname);
    if (sessionMatch) {
      const session = sessions.find(row => row.id === sessionMatch[1]);
      return session ? json(res, 200, session) : json(res, 404, { error: { message: 'not found' } });
    }
    return json(res, 404, { error: { message: 'not found' } });
  });
  const stripePort = await listen(stripe);
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, [serverFile], {
    cwd: agentRoot,
    env: {
      ...process.env,
      PORT: String(port),
      SITE: 'https://claude.danenachesoft.space',
      STRIPE_SECRET_KEY: 'sk_test_backend',
      STRIPE_WEBHOOK_SECRET: webhookSecret,
      ACCESS_SECRET: accessSecret,
      STRIPE_API: `http://127.0.0.1:${stripePort}`,
      ACCESS_REGISTRY_FILE: path.join(tempDir, 'access-registry.json'),
      ADMIN_AUTH_FILE: path.join(tempDir, 'admin-auth.json'),
      SITE_VISITS_FILE: path.join(tempDir, 'site-visits.json'),
      CLAUDE_ANALYTICS_SHARED_SECRET: 'x'.repeat(48),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.setEncoding('utf8').on('data', chunk => { output += chunk; });
  child.stderr.setEncoding('utf8').on('data', chunk => { output += chunk; });

  try {
    let ready = false;
    for (let attempt = 0; attempt < 80; attempt++) {
      if (child.exitCode !== null) throw new Error(`Backend exited during startup:\n${output}`);
      try {
        const response = await fetch(`${base}/test-ready`);
        if (response.status === 404) { ready = true; break; }
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    if (!ready) throw new Error(`Backend did not start:\n${output}`);
  } catch (error) {
    child.kill('SIGTERM');
    await new Promise(resolve => child.once('exit', resolve));
    await new Promise(resolve => stripe.close(resolve));
    await rm(tempDir, { recursive: true, force: true });
    throw error;
  }

  return {
    base,
    logs: () => output,
    close: async () => {
      if (child.exitCode === null) {
        child.kill('SIGTERM');
        await new Promise(resolve => child.once('exit', resolve));
      }
      await new Promise(resolve => stripe.close(resolve));
      await rm(tempDir, { recursive: true, force: true });
    },
  };
}

function signCourseToken(sid, exp) {
  const mac = crypto.createHmac('sha256', accessSecret).update(`acces:v2:${sid}:${exp}`).digest('base64url');
  return `${sid}.${exp}.${mac}`;
}

function signManualCookie(sid, exp, cookiePath = '/') {
  const body = Buffer.from(JSON.stringify({ v: 3, produs: 'manual-claude-ai', sid, exp, path: cookiePath })).toString('base64url');
  const mac = crypto.createHmac('sha256', accessSecret).update(`inscriere:manual-claude-ai:v3:${body}`).digest('base64url');
  return `__Secure-inscriereManualAI=${body}.${mac}`;
}

async function getCourseToken(base, sid, backendLogs = () => "") {
  const response = await fetch(`${base}/api/acces?sid=${encodeURIComponent(sid)}`);
  assert.equal(response.status, 200, `a paid checkout session should issue a course token; got ${response.status}: ${await response.clone().text()}\n${backendLogs()}`);
  const data = await response.json();
  assert.equal(typeof data.t, 'string');
  return data.t;
}

async function sendWebhook(base, event) {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', webhookSecret).update(`${timestamp}.${body}`).digest('hex');
  return fetch(`${base}/api/stripe/webhook`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'stripe-signature': `t=${timestamp},v1=${signature}`,
    },
    body,
  });
}

async function courseAccess(base, token) {
  return fetch(`${base}/api/acces`, { headers: { authorization: `Bearer ${token}` } });
}

test('course bearer tokens expire and still refresh while valid', async () => {
  const session = makeSession('cs_test_expiry12345678', 'pi_expiry12345678', 'ada@example.test');
  const app = await startBackend([session]);
  try {
    const currentToken = await getCourseToken(app.base, session.id, app.logs);
    const expiredToken = signCourseToken(session.id, Date.now() - 60_000);
    const expired = await courseAccess(app.base, expiredToken);
    assert.equal(expired.status, 403, 'an expired token must not be extended from the registry alone');

    const nearExpiryToken = signCourseToken(session.id, Date.now() + 60_000);
    const refreshed = await courseAccess(app.base, nearExpiryToken);
    assert.equal(refreshed.status, 200, 'a valid token inside the refresh window should be renewed');
    assert.notEqual((await refreshed.json()).t, nearExpiryToken);
    assert.equal(typeof currentToken, 'string');
  } finally {
    await app.close();
  }
});

test('email-only recovery works without an inbox challenge and expired cookies cannot renew', async () => {
  const session = makeSession('cs_test_manual12345678', 'pi_manual12345678', 'ada@example.test', 'manual-claude-ai');
  const courseSession = makeSession('cs_test_recover12345678', 'pi_recover12345678', 'bea@example.test');
  const app = await startBackend([session, courseSession]);
  try {
    const courseRecovery = await fetch(`${app.base}/api/recupereaza`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'bea@example.test' }),
    });
    assert.equal(courseRecovery.status, 200, `the course recovery endpoint should grant a token using the paid email alone; got ${courseRecovery.status}: ${await courseRecovery.clone().text()}\n${app.logs()}`);
    const courseRecoveryData = await courseRecovery.json();
    assert.equal(typeof courseRecoveryData.t, 'string', 'email-only course recovery should return an access token without an inbox challenge');
    assert.equal((await courseAccess(app.base, courseRecoveryData.t)).status, 200, 'the recovered token should authorize the course');

    const recovery = await fetch(`${app.base}/api/manual/recupereaza`, {
      method: 'POST',
      headers: { origin: 'https://claude.danenachesoft.space', 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'ada@example.test' }),
    });
    assert.equal(recovery.status, 200, `the email-only recovery flow should find a paid Stripe session; got ${recovery.status}: ${await recovery.clone().text()}\n${app.logs()}`);
    assert.deepEqual(await recovery.json(), { activ: true, nume: 'Ada Test' });
    assert.match(recovery.headers.get('set-cookie') || '', /Max-Age=2592000/);

    const unknownEmail = await fetch(`${app.base}/api/manual/recupereaza`, {
      method: 'POST',
      headers: { origin: 'https://claude.danenachesoft.space', 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'nobody@example.test' }),
    });
    assert.equal(unknownEmail.status, 404, 'an email without a paid Stripe session must not receive access');

    const expiredCookie = signManualCookie(session.id, Date.now() - 60_000);
    const expiredStatus = await fetch(`${app.base}/api/manual/stare`, { headers: { cookie: expiredCookie } });
    assert.equal(expiredStatus.status, 401, 'an expired manual cookie must require recovery again');

    const nearExpiryCookie = signManualCookie(session.id, Date.now() + 60_000);
    const refreshedStatus = await fetch(`${app.base}/api/manual/stare`, { headers: { cookie: nearExpiryCookie } });
    assert.equal(refreshedStatus.status, 200, 'a valid manual cookie inside the refresh window should be renewed');
    assert.match(refreshedStatus.headers.get('set-cookie') || '', /Max-Age=2592000/);
  } finally {
    await app.close();
  }
});

test('signed refund and dispute webhooks revoke or restore access according to the final result', async () => {
  const disputed = makeSession('cs_test_dispute12345678', 'pi_dispute12345678', 'ada@example.test');
  const refunded = makeSession('cs_test_refund12345678', 'pi_refund12345678', 'bea@example.test');
  const app = await startBackend([disputed, refunded]);
  try {
    const disputeToken = await getCourseToken(app.base, disputed.id);
    const refundToken = await getCourseToken(app.base, refunded.id);
    const created = Math.floor(Date.now() / 1000);

    let response = await sendWebhook(app.base, {
      id: 'evt_dispute_open', type: 'charge.dispute.created', created,
      data: { object: { payment_intent: disputed.payment_intent.id, status: 'needs_response' } },
    });
    assert.equal(response.status, 200);
    assert.equal((await courseAccess(app.base, disputeToken)).status, 403, 'opening a dispute should revoke access');

    response = await sendWebhook(app.base, {
      id: 'evt_dispute_won', type: 'charge.dispute.closed', created: created + 1,
      data: { object: { payment_intent: disputed.payment_intent.id, status: 'won' } },
    });
    assert.equal(response.status, 200);
    assert.equal((await courseAccess(app.base, disputeToken)).status, 200, 'a won dispute should restore dispute-only revocation');

    response = await sendWebhook(app.base, {
      id: 'evt_dispute_reopened', type: 'charge.dispute.created', created: created + 2,
      data: { object: { payment_intent: disputed.payment_intent.id, status: 'needs_response' } },
    });
    assert.equal(response.status, 200);
    response = await sendWebhook(app.base, {
      id: 'evt_dispute_lost', type: 'charge.dispute.closed', created: created + 3,
      data: { object: { payment_intent: disputed.payment_intent.id, status: 'lost' } },
    });
    assert.equal(response.status, 200);
    assert.equal((await courseAccess(app.base, disputeToken)).status, 403, 'a lost dispute should keep access revoked');

    response = await sendWebhook(app.base, {
      id: 'evt_refund', type: 'charge.refunded', created: created + 4,
      data: { object: { payment_intent: refunded.payment_intent.id, amount_refunded: 500, refunded: true } },
    });
    assert.equal(response.status, 200);
    assert.equal((await courseAccess(app.base, refundToken)).status, 403, 'a refund should revoke access');

    response = await sendWebhook(app.base, {
      id: 'evt_refund_dispute_won', type: 'charge.dispute.closed', created: created + 5,
      data: { object: { payment_intent: refunded.payment_intent.id, status: 'won' } },
    });
    assert.equal(response.status, 200);
    assert.equal((await courseAccess(app.base, refundToken)).status, 403, 'a favorable dispute result must not undo a refund');
  } finally {
    await app.close();
  }
});

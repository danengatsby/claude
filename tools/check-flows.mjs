import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch {
  try { ({ chromium } = require('/var/www/danensoft/node_modules/playwright')); }
  catch { throw new Error('Playwright is required. Run npm install and npx playwright install chromium.'); }
}
async function launchBrowser() {
  const explicitPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  if (explicitPath) return chromium.launch({ headless: true, executablePath: explicitPath });
  try { return await chromium.launch({ headless: true }); }
  catch (defaultError) {
    const cache = process.env.PLAYWRIGHT_BROWSERS_PATH && process.env.PLAYWRIGHT_BROWSERS_PATH !== '0'
      ? process.env.PLAYWRIGHT_BROWSERS_PATH
      : path.join(os.homedir(), '.cache', 'ms-playwright');
    const shells = fs.existsSync(cache) ? fs.readdirSync(cache).filter(name => /^chromium_headless_shell-/.test(name)).sort().reverse() : [];
    for (const name of shells) {
      const candidate = path.join(cache, name, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
      if (!fs.existsSync(candidate)) continue;
      try { return await chromium.launch({ headless: true, executablePath: candidate }); } catch {}
    }
    throw new Error(`Could not launch Chromium. Run npx playwright install chromium. Default launch error: ${defaultError.message}`);
  }
}
const mime = new Map([
  ['.css', 'text/css; charset=utf-8'], ['.html', 'text/html; charset=utf-8'], ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json'], ['.jpg', 'image/jpeg'], ['.jpeg', 'image/jpeg'], ['.png', 'image/png'], ['.svg', 'image/svg+xml'],
  ['.vtt', 'text/vtt'], ['.mp4', 'video/mp4'], ['.pdf', 'application/pdf'],
]);
const server = http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Bad URL'); return; }
  if (pathname === '/') pathname = '/index.html';
  if (pathname === '/en/') pathname = '/en/index.html';
  const target = path.resolve(root, `.${pathname}`);
  if (!target.startsWith(root + path.sep)) { response.writeHead(403).end('Forbidden'); return; }
  fs.readFile(target, (error, data) => {
    if (error) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': mime.get(path.extname(target)) || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(data);
  });
});

function checkErrors(errors, label) {
  assert.deepEqual(errors, [], `${label}: uncaught browser errors\n${errors.join('\n')}`);
}
function pathFor(locale) { return locale === 'en' ? '/en/' : '/'; }
function bundlesForRoute(route) {
  if (route === 'ghid') return ['guide'];
  if (route === 'test') return ['guide', 'practice'];
  if (route === 'skilluri') return ['catalog'];
  if (route === 'glosar') return ['glossary'];
  if (/^m[1-7]$/.test(route)) return ['glossary', 'practice'];
  return [];
}
function assertLazyRequests(requests, expectedBundles, label) {
  const expected = new Set(expectedBundles);
  if (expected.size) expected.add('loader');
  const actual = new Set(requests.map(requestPath => requestPath === '/course-content-loader.js'
    ? 'loader'
    : requestPath.startsWith('/course-content/') ? requestPath.split('/').pop().replace(/\.js$/, '') : null).filter(Boolean));
  assert.deepEqual([...actual].sort(), [...expected].sort(), `${label}: loaded content chunks should match visited routes`);
}
async function openApp(browser, base, locale, suffix = '', options = {}) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  const contentRequests = [];
  page.on('request', request => {
    const pathname = new URL(request.url()).pathname;
    if (pathname === '/course-content-loader.js' || pathname.startsWith('/course-content/')) contentRequests.push(pathname);
  });
  const mock = { active: options.active === true, useFallback: options.fallback === true, name: options.active === true ? 'Ada Test' : '', calls: [] };
  page.on('pageerror', error => errors.push(error.stack || error.message));
  page.on('requestfailed', request => {
    if (!request.url().startsWith(base)) errors.push(`request failed: ${request.url()}`);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  });
  await page.route('**/curs.js*', route => {
    if (!mock.useFallback) return route.continue();
    const fallbackFile = locale === 'en' ? path.join(root, 'en', 'lectura.js') : path.join(root, 'lectura.js');
    return route.fulfill({ path: fallbackFile, contentType: 'text/javascript; charset=utf-8' });
  });
  await page.route('**/acces/**', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const action = url.pathname.split('/').pop();
    if (request.method() === 'GET' && action === 'stare') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ activ: mock.active, nume: mock.active ? mock.name : '' }) });
      return;
    }
    if (request.method() === 'POST' && action === 'cumpara') {
      mock.calls.push({ action, data: JSON.parse(request.postData() || '{}') });
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ url: 'https://checkout.stripe.com/c/pay/cs_test_mock12345678' }) });
      return;
    }
    if (request.method() === 'POST' && action === 'recupereaza') {
      mock.calls.push({ action, data: JSON.parse(request.postData() || '{}') });
      mock.active = true;
      mock.useFallback = false;
      mock.name = 'Ada Test';
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ activ: true }) });
      return;
    }
    if (request.method() === 'POST' && action === 'confirma') {
      mock.calls.push({ action, data: JSON.parse(request.postData() || '{}') });
      mock.active = true;
      mock.useFallback = false;
      mock.name = 'Ada Test';
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ activ: true }) });
      return;
    }
    await route.fulfill({ status: 404, contentType: 'application/json', body: '{}' });
  });
  await page.route('**/analytics/visit', route => route.fulfill({ status: 204, body: '' }));
  await page.route('**/admin/claude-analytics/link-state', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"enabled":false}' }));
  await page.route('https://checkout.stripe.com/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Mock Stripe Checkout</title><p>Checkout test page</p>' }));
  await page.goto(`${base}${pathFor(locale)}${suffix}`, { waitUntil: 'domcontentloaded' });
  await page.locator('#route').waitFor();
  await page.waitForFunction(() => document.documentElement.lang === 'ro' || document.documentElement.lang === 'en');
  return { context, page, errors, mock, contentRequests };
}

const summaries = [];
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  browser = await launchBrowser();
  for (const locale of ['ro', 'en']) {
    {
      const { context, page, errors, contentRequests } = await openApp(browser, base, locale, '#start');
      await page.waitForLoadState('networkidle');
      const adminLogin = page.locator('#admin-login-link');
      assert.equal(await adminLogin.isVisible(), true, `${locale}: admin login link should be visible on the course page`);
      assert.equal(await adminLogin.getAttribute('href'), '/admin/claude-analytics', `${locale}: admin login link should lead to the analytics sign-in route`);
      const expectedBundles = new Set();
      assertLazyRequests(contentRequests, expectedBundles, `${locale} initial start`);
      const routes = ['start', 'ghid', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'skilluri', 'test', 'diploma', 'glosar', 'ajutor', 'inscriere', 'manual'];
      for (const route of routes) {
        await page.evaluate(value => { location.hash = value; }, `#${route}`);
        await page.waitForFunction(value => document.body.dataset.v === value, route);
        bundlesForRoute(route).forEach(name => expectedBundles.add(name));
        assertLazyRequests(contentRequests, expectedBundles, `${locale} route #${route}`);
      }
      await page.evaluate(() => { location.hash = '#ghid'; });
      await page.locator('#gbody .gch').first().waitFor();
      assert.equal(await page.locator('#gbody .gch').count(), 13, `${locale}: all guide chapters should render`);
      await page.locator('input[data-gr="0"]').check();
      await page.waitForFunction(() => /1 of 13|1 din 13/.test(document.querySelector('#gprog')?.textContent || ''));
      checkErrors(errors, `${locale} route and guide smoke checks`);
      summaries.push(`${locale}: all 16 routes load; all guide chapters render and save progress`);
      await context.close();
    }
    {
      const { context, page, errors, mock, contentRequests } = await openApp(browser, base, locale, '#start', { fallback: true });
      await page.waitForLoadState('networkidle');
      const expectedBundles = new Set();
      assertLazyRequests(contentRequests, expectedBundles, `${locale} fallback initial start`);
      const routes = ['start', 'ghid', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'skilluri', 'test', 'diploma', 'glosar', 'ajutor', 'inscriere', 'manual'];
      for (const route of routes) {
        await page.evaluate(value => { location.hash = value; }, `#${route}`);
        await page.waitForFunction(value => document.body.dataset.v === value, route);
        bundlesForRoute(route).forEach(name => expectedBundles.add(name));
        assertLazyRequests(contentRequests, expectedBundles, `${locale} fallback route #${route}`);
        if (route === 'inscriere') await page.locator('#manual-buy').waitFor({ state: 'visible' });
      }
      await page.evaluate(() => { location.hash = '#ghid'; });
      await page.locator('#gbody .gch').first().waitFor();
      assert.equal(await page.locator('#gbody .gch').count(), 13, `${locale} fallback: all guide chapters should render`);
      const otherLanguage = locale === 'ro' ? 'en' : 'ro';
      await page.locator(`[data-course-language=\"${otherLanguage}\"]`).click();
      await page.waitForFunction(language => document.documentElement.lang === language, otherLanguage);
      assert.equal(new URL(page.url()).hash, '#ghid', `${locale} fallback: language switch should preserve the current route`);
      await page.locator(`[data-course-language=\"${locale}\"]`).click();
      await page.waitForFunction(language => document.documentElement.lang === language, locale);
      assert.equal(new URL(page.url()).hash, '#ghid', `${locale} fallback: switching back should preserve the route`);

      await page.evaluate(() => { location.hash = '#plata-anulata'; });
      await page.locator('#manual-buy').waitFor({ state: 'visible' });
      assert.match((await page.locator('#enroll-status').innerText()).trim(), /back|return|cancel|anulat|revenit/i);
      await page.locator('#manual-buy input[name=\"nume\"]').fill('Ada Test');
      await page.locator('#manual-buy input[name=\"email\"]').fill('ada@example.test');
      await page.locator('#manual-buy button').click();
      await page.waitForURL('https://checkout.stripe.com/**');
      assert.equal(mock.calls[0]?.action, 'cumpara', `${locale} fallback: enrollment should submit a purchase request`);

      await page.goto(`${base}${pathFor(locale)}#inscriere`);
      const restore = page.locator('details').filter({ has: page.locator('#manual-restore') });
      await restore.locator('summary').click();
      await page.locator('#manual-restore input[name=\"email\"]').fill('ada@example.test');
      await page.locator('#manual-restore button').click();
      await page.waitForURL(`**${pathFor(locale)}#m1`);
      await page.waitForFunction(() => !document.body.classList.contains('inchis') && !document.querySelector('#who')?.hidden);
      assert.equal(mock.calls[1]?.action, 'recupereaza', `${locale} fallback: recovery should submit the payment email`);
      assert.deepEqual(mock.calls[1].data, { email: 'ada@example.test' });
      checkErrors(errors, `${locale} fallback route, enrollment, recovery and language checks`);
      summaries.push(`${locale} fallback: routes, enrollment, payment cancellation, recovery and language switch`);
      await context.close();
    }
    {
      const { context, page, errors } = await openApp(browser, base, locale, '#m1');
      const expected = locale === 'ro' ? 'en' : 'ro';
      await page.locator(`[data-course-language="${expected}"]`).click();
      await page.waitForFunction(language => document.documentElement.lang === language, expected);
      assert.equal(new URL(page.url()).hash, '#m1', `${locale}: language switch should preserve the current route`);
      await page.locator(`[data-course-language="${locale}"]`).click();
      await page.waitForFunction(language => document.documentElement.lang === language, locale);
      assert.equal(new URL(page.url()).hash, '#m1', `${locale}: switching back should preserve the current route`);
      checkErrors(errors, `${locale} language switch`);
      summaries.push(`${locale}: language switch preserves the current route in both directions`);
      await context.close();
    }
    {
      const { context, page, errors, mock } = await openApp(browser, base, locale, '#plata-anulata');
      await page.locator('#manual-buy').waitFor();
      assert.equal(new URL(page.url()).hash, '#inscriere', `${locale}: canceled checkout should return to enrollment`);
      const status = (await page.locator('#enroll-status').innerText()).trim();
      assert.match(status, /back|return|cancel|anulat|revenit/i, `${locale}: canceled checkout should explain that payment was not completed`);
      await page.locator('#manual-buy input[name="nume"]').fill('Ada Test');
      await page.locator('#manual-buy input[name="email"]').fill('ada@example.test');
      assert.equal(await page.locator('#manual-buy input[name="nume"]').getAttribute('required'), '');
      assert.equal(await page.locator('#manual-buy input[name="email"]').getAttribute('type'), 'email');
      await page.locator('#manual-buy button').click();
      await page.waitForURL('https://checkout.stripe.com/**');
      assert.equal(mock.calls[0]?.action, 'cumpara', `${locale}: enrollment should call the purchase endpoint`);
      assert.deepEqual(mock.calls[0].data, { nume: 'Ada Test', email: 'ada@example.test' });
      checkErrors(errors, `${locale} enrollment and canceled checkout`);
      summaries.push(`${locale}: canceled checkout and enrollment request`);
      await context.close();
    }
    {
      const { context, page, errors, mock } = await openApp(browser, base, locale, '#inscriere');
      const details = page.locator('details').filter({ has: page.locator('#manual-restore') });
      await details.locator('summary').click();
      assert.equal(await page.locator('#manual-restore input[name="email"]').getAttribute('required'), '');
      assert.equal(await page.locator('#manual-restore input[name="email"]').getAttribute('type'), 'email');
      assert.equal(await page.locator('#manual-restore input[name="chitanta"]').count(), 0);
      await page.locator('#manual-restore input[name="email"]').fill('ada@example.test');
      await page.locator('#manual-restore button').click();
      await page.waitForURL(`**${pathFor(locale)}#m1`);
      await page.waitForFunction(() => !document.body.classList.contains('inchis') && !document.querySelector('#who')?.hidden);
      assert.equal(mock.calls[0]?.action, 'recupereaza', `${locale}: recovery should call the access recovery endpoint`);
      assert.deepEqual(mock.calls[0].data, { email: 'ada@example.test' });
      assert.match(await page.locator('#who').innerText(), /Ada Test/);
      checkErrors(errors, `${locale} access recovery`);
      summaries.push(`${locale}: successful access recovery unlocks the course`);
      await context.close();
    }
    {
      const { context: sourceContext, page: source, errors: sourceErrors, mock: sourceMock } = await openApp(browser, base, locale, '#m1', { active: true });
      await source.locator('#c-m1-0').waitFor();
      await source.locator('#c-m1-0').check({ force: true });
      await source.waitForFunction(() => JSON.parse(localStorage.getItem('manualClaude.practica.v1') || '{}').chk?.m1?.[0] === true);
      sourceMock.active = false;
      sourceMock.useFallback = true;
      await source.reload();
      await source.locator('#plink').click();
      await source.locator('#linkdlg').waitFor({ state: 'visible' });
      await source.locator('#linkpass').fill('safe-passphrase-2026');
      await source.locator('#linkpass2').fill('safe-passphrase-2026');
      await source.locator('#linkmake').click();
      await source.locator('#linkurlbox').waitFor({ state: 'visible' });
      const sharedUrl = await source.locator('#linkurl').inputValue();
      assert.match(sharedUrl, /#p=e1\./, `${locale}: generated transfer links should use the encrypted format`);
      assert.ok(!sharedUrl.includes('safe-passphrase-2026'), `${locale}: passphrase must not be included in the link`);
      checkErrors(sourceErrors, `${locale} encrypted transfer creation`);

      const { context: targetContext, page: target, errors: targetErrors } = await openApp(browser, base, locale, new URL(sharedUrl).hash, { fallback: true });
      await target.locator('#pbpass').waitFor({ state: 'visible' });
      const beforeWrongPass = await target.evaluate(() => localStorage.getItem('manualClaude.practica.v1'));
      await target.locator('#pbpass').fill('wrong-passphrase-2026');
      await target.locator('#pbany').click();
      await target.waitForFunction(() => /incorrect|deteriorat|incorrectă/i.test(document.querySelector('#pbant')?.textContent || ''));
      assert.equal(await target.evaluate(() => localStorage.getItem('manualClaude.practica.v1')), beforeWrongPass,
        `${locale}: a wrong passphrase must not overwrite progress`);
      await target.locator('#pbpass').fill('safe-passphrase-2026');
      await target.locator('#pbany').click();
      await target.waitForFunction(() => /loaded|încărcat/i.test(document.querySelector('#pbant')?.textContent || ''));
      await target.goto(`${base}${pathFor(locale)}#m1`);
      await target.locator('#c-m1-0').waitFor();
      assert.equal(JSON.parse(await target.evaluate(() => localStorage.getItem('manualClaude.practica.v1'))).chk.m1[0], true, `${locale}: imported progress should restore the saved checklist value`);
      checkErrors(targetErrors, `${locale} encrypted transfer import`);
      summaries.push(`${locale} fallback: creates and imports encrypted progress links; wrong passphrase preserves saved state`);
      await sourceContext.close();
      await targetContext.close();
    }
  }
  console.log('Automated flow checks passed:');
  for (const summary of summaries) console.log(`- ${summary}`);
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}

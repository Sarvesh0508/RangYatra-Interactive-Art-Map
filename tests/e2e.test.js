const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const rootDir = path.join(__dirname, '..');
const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
const securityHeaders = Object.fromEntries(
  (vercelConfig.headers.find(h => h.source === '/(.*)')?.headers || []).map(h => [h.key, h.value])
);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const fullPath = path.join(rootDir, rel);
      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders });
        res.end('Not Found');
        return;
      }
      const ext = path.extname(fullPath);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        ...securityHeaders
      });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch (err) {
    for (const channel of ['chrome', 'msedge']) {
      try {
        return await chromium.launch({ channel, headless: true });
      } catch (e) {
        // try next installed browser channel
      }
    }
    throw err;
  }
}

test('E2E: security headers, CSP compliance, lazy popup images, keyboard nav, search/filters, fallback, and mobile UX', async t => {
  const { server, baseUrl } = await startStaticServer();
  const browser = await launchBrowser();

  t.after(async () => {
    await browser.close();
    await new Promise(r => server.close(r));
  });

  // 1. Desktop test: CSP, console errors, lazy load, real popup image, keyboard Enter/Space/Escape, search & filters
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const cspViolations = [];
  const failedRequests = [];
  const wikiRequests = [];

  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', e => {
      window.__cspViolations.push({
        blockedURI: e.blockedURI,
        violatedDirective: e.violatedDirective,
        effectiveDirective: e.effectiveDirective
      });
    });
  });

  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));
  page.on('request', req => {
    const u = req.url();
    if (/wikipedia\.org|wikimedia\.org/.test(u)) wikiRequests.push(u);
  });
  page.on('response', res => {
    if (res.status() >= 400) {
      failedRequests.push({ url: res.url(), status: res.status() });
    }
  });

  const mainRes = await page.goto(baseUrl, { waitUntil: 'networkidle' });
  assert.equal(mainRes.status(), 200);
  const respHeaders = mainRes.headers();
  assert.equal(respHeaders['x-content-type-options'], 'nosniff');
  assert.equal(respHeaders['x-frame-options'], 'DENY');
  assert.match(respHeaders['content-security-policy'], /default-src 'self'/);

  // Lazy loading: 0 Wikipedia/Wikimedia requests on initial load
  assert.equal(wikiRequests.length, 0, `Expected 0 wiki requests at startup, got: ${wikiRequests.join(', ')}`);

  // Verify SRI attributes exist on all 5 unpkg tags
  const unpkgCount = await page.locator('[src*="unpkg.com"][integrity^="sha384-"], [href*="unpkg.com"][integrity^="sha384-"]').count();
  assert.equal(unpkgCount, 5);

  // Verify desktop zero horizontal overflow
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(desktopOverflow, true);

  // Verify cluster role="button", tabindex="0", and Space activation
  const cluster = page.locator('.rangyatra-cluster').first();
  await cluster.waitFor({ state: 'visible' });
  assert.equal(await cluster.getAttribute('role'), 'button');
  assert.equal(await cluster.getAttribute('tabindex'), '0');
  const clustersBefore = await page.locator('.rangyatra-cluster').count();
  await cluster.focus();
  await page.keyboard.press('Space');
  await page.waitForFunction(prevCount => {
    const cur = document.querySelectorAll('.rangyatra-cluster').length;
    const legs = document.querySelectorAll('.leaflet-overlay-pane path').length;
    return cur < prevCount || legs > 0;
  }, clustersBefore, { timeout: 5000 });

  // Reset map view and test marker Enter + Escape + Space activation
  await page.click('#resetMapBtn');
  await page.waitForFunction(() => map.getZoom() === 5 && document.querySelectorAll('.rangyatra-cluster').length === 2, { timeout: 5000 });

  const khajurahoMarker = page.locator('.leaflet-marker-icon[aria-label^="Khajuraho"]').first();
  await khajurahoMarker.focus();
  await page.keyboard.press('Enter');
  await page.locator('.leaflet-popup').waitFor({ state: 'visible' });
  assert.match(await page.locator('.leaflet-popup h2').textContent(), /Khajuraho/);

  // Wait for lazy photo to finish loading on Khajuraho
  await page.waitForFunction(() => {
    const img = document.querySelector('.popup-photo img');
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }, { timeout: 10000 });
  const khajurahoSrc = await page.locator('.popup-photo img').getAttribute('src');
  assert.match(khajurahoSrc, /thumb\.wikimedia\.org/);

  await page.keyboard.press('Escape');
  await page.locator('.leaflet-popup').waitFor({ state: 'hidden' });

  // Space activation on marker
  const jaipurMarker = page.locator('.leaflet-marker-icon[aria-label^="Jaipur"]').first();
  await jaipurMarker.focus();
  await page.keyboard.press('Space');
  await page.locator('.leaflet-popup').waitFor({ state: 'visible' });
  assert.match(await page.locator('.leaflet-popup h2').textContent(), /Jaipur/);
  await page.waitForFunction(() => {
    const img = document.querySelector('.popup-photo img');
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }, { timeout: 10000 });
  const jaipurSrc = await page.locator('.popup-photo img').getAttribute('src');
  assert.match(jaipurSrc, /Shahadin_001\.jpg/);
  await page.keyboard.press('Escape');
  await page.locator('.leaflet-popup').waitFor({ state: 'hidden' });

  // Search, category filters, featured chips
  await page.fill('#search', 'Maharashtra');
  assert.equal(await page.locator('#count').textContent(), '3');
  await page.click('.filter[data-filter="Craft"]');
  assert.equal(await page.locator('#count').textContent(), '0');
  await page.click('.empty-reset');
  assert.equal(await page.locator('#count').textContent(), '16');

  await page.click('.fchip:has-text("Hampi")');
  await page.locator('.leaflet-popup h2', { hasText: 'Hampi' }).waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');
  await page.locator('.leaflet-popup').waitFor({ state: 'hidden' });

  // Rapidly open and close a marker before rAF/image load settles (regression check for _panAnim null error)
  const thanjavurMarker = page.locator('.leaflet-marker-icon[aria-label^="Thanjavur"]').first();
  await thanjavurMarker.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  // Rapidly switch between two cards mid-flight
  await page.locator('.place', { hasText: 'Kangra' }).click();
  await page.locator('.place', { hasText: 'Mithila' }).click();
  await page.locator('.leaflet-popup h2', { hasText: 'Mithila' }).waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');
  await page.locator('.leaflet-popup').waitFor({ state: 'hidden' });
  await page.waitForTimeout(250);

  const violations = await page.evaluate(() => window.__cspViolations);
  cspViolations.push(...violations);
  assert.deepEqual(cspViolations, [], `Unexpected CSP violations: ${JSON.stringify(cspViolations)}`);
  assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
  assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
  assert.deepEqual(failedRequests, [], `Failed HTTP requests: ${JSON.stringify(failedRequests)}`);
  await context.close();

  // 2. Offline / network failure & broken-image fallback test
  const offlineContext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const offlinePage = await offlineContext.newPage();
  const offlinePageErrors = [];
  offlinePage.on('pageerror', err => offlinePageErrors.push(err.message));

  await offlinePage.route('**://en.wikipedia.org/**', route => route.abort('failed'));
  await offlinePage.route('**://commons.wikimedia.org/**', route => route.abort('failed'));
  await offlinePage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await offlinePage.waitForSelector('.place');

  // Open Mysuru while Wikipedia API is blocked -> must render safe fallback without crashing
  await offlinePage.locator('.place', { hasText: 'Mysuru' }).click();
  await offlinePage.locator('.leaflet-popup h2', { hasText: 'Mysuru' }).waitFor({ state: 'visible' });
  await offlinePage.waitForTimeout(300);
  assert.equal(await offlinePage.locator('.popup-photo.photo-fallback').count(), 1);
  assert.equal(await offlinePage.locator('.popup-credit').textContent(), 'Text: original');
  await offlinePage.keyboard.press('Escape');
  await offlinePage.locator('.leaflet-popup').waitFor({ state: 'hidden' });

  // Broken image URL (summary succeeds with https://thumb.wikimedia.org, image returns 404) -> must switch open popup to fallback
  await offlinePage.unroute('**://en.wikipedia.org/**');
  await offlinePage.route('**://en.wikipedia.org/api/rest_v1/page/summary/Pattachitra', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        title: 'Pattachitra',
        thumbnail: { source: 'https://thumb.wikimedia.org/nonexistent-broken-image.jpg', width: 330, height: 487 }
      })
    })
  );
  await offlinePage.route('**://thumb.wikimedia.org/nonexistent-broken-image.jpg', route =>
    route.fulfill({ status: 404, body: 'Not Found' })
  );
  await offlinePage.locator('.place', { hasText: 'Puri' }).click();
  await offlinePage.locator('.leaflet-popup h2', { hasText: 'Puri' }).waitFor({ state: 'visible' });
  await offlinePage.waitForFunction(() =>
    document.querySelectorAll('.popup-photo.photo-fallback').length === 1 &&
    document.querySelectorAll('.popup-photo img').length === 0 &&
    document.querySelector('.popup-credit')?.textContent === 'Text: original'
  , { timeout: 5000 });
  assert.deepEqual(offlinePageErrors, []);
  await offlineContext.close();

  // 3. Mobile UX tests at 390x844 and 360x800
  for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 800 }]) {
    const mobileCtx = await browser.newContext({ viewport: vp, hasTouch: true, isMobile: true });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await mobilePage.waitForSelector('#headerToggle');

    // No horizontal overflow
    const noOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    assert.equal(noOverflow, true, `Horizontal overflow detected at ${vp.width}x${vp.height}`);

    // Expand header and verify compact height (< 30% of viewport height)
    await mobilePage.click('#headerToggle');
    await mobilePage.waitForFunction(() => !document.getElementById('siteHeader').classList.contains('collapsed'), { timeout: 3000 });
    await mobilePage.waitForTimeout(400);
    const headerBox = await mobilePage.locator('#siteHeader').boundingBox();
    assert.ok(headerBox.height < vp.height * 0.30, `Expanded mobile header too tall at ${vp.width}x${vp.height}: ${headerBox.height}px`);
    await mobilePage.click('#headerToggle');
    await mobilePage.waitForFunction(() => document.getElementById('siteHeader').classList.contains('collapsed'), { timeout: 3000 });
    await mobilePage.waitForTimeout(400);

    // Touch targets >= 44x44 CSS px
    for (const sel of ['#headerToggle', '.filter[data-filter="All"]', '.fchip', '#resetMapBtn', '.leaflet-control-zoom-in', '.leaflet-control-zoom-out']) {
      const box = await mobilePage.locator(sel).first().boundingBox();
      assert.ok(box.width >= 43.9 && box.height >= 43.9, `Touch target ${sel} too small at ${vp.width}x${vp.height}: ${box.width}x${box.height}`);
    }

    // Open popup on mobile -> verify close button >= 44x44 and popup fits inside viewport
    await mobilePage.locator('.fchip', { hasText: 'Sanchi' }).click();
    await mobilePage.locator('.leaflet-popup h2', { hasText: 'Sanchi' }).waitFor({ state: 'visible', timeout: 5000 });
    await mobilePage.waitForFunction(() => {
      const p = document.querySelector('.leaflet-popup');
      return p && p.getBoundingClientRect().left >= 0;
    }, { timeout: 3000 });
    const closeBox = await mobilePage.locator('.leaflet-popup-close-button').boundingBox();
    assert.ok(closeBox.width >= 43.9 && closeBox.height >= 43.9, `Close button too small on mobile: ${closeBox.width}x${closeBox.height}`);
    const popupBox = await mobilePage.locator('.leaflet-popup').boundingBox();
    assert.ok(popupBox.x >= 0 && popupBox.x + popupBox.width <= vp.width, `Popup horizontally clipped at ${vp.width}x${vp.height}`);
    await mobileCtx.close();
  }
});

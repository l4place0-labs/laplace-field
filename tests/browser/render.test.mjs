// Offline browser regression suite for the production export.
// No user session, network, web server or hosted site is required.
import test, { before, after } from 'node:test';
import { chromium } from 'playwright-core';
import headless from '@sparticuz/chromium';
import assert from 'node:assert/strict';
import { mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../out/', import.meta.url));
const host = 'https://laplace.test';
const basePath = new URL(process.env.NEXT_PUBLIC_SITE_URL || host).pathname.replace(/\/+$/, '');
const origin = host + basePath;
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
};
const failures = [];
let browser;

before(async () => {
  await mkdir('results', { recursive: true });
  const executablePath = process.env.CHROME_PATH || (await headless.executablePath());
  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--disable-gpu', '--disable-dev-shm-usage', '--disable-background-networking'],
  });
});
after(async () => {
  await browser?.close();
  assert.deepEqual(failures, []);
});

async function fixture(width, height, reduced = false) {
  const touch = width <= 768 || height < 500;
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: touch,
    hasTouch: touch,
    deviceScaleFactor: 1,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
    serviceWorkers: 'block',
    acceptDownloads: true,
  });
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== host) return route.abort();
    if (!url.pathname.startsWith(basePath + '/')) {
      failures.push('Asset outside deployment path ' + url.pathname);
      return route.abort();
    }
    const file = path.resolve(
      root,
      '.' +
        decodeURIComponent(url.pathname.slice(basePath.length)) +
        (url.pathname.endsWith('/') ? 'index.html' : ''),
    );
    if (!file.startsWith(root)) return route.abort();
    try {
      if (!(await stat(file)).isFile()) throw Error('Not a file');
      await route.fulfill({ path: file, contentType: mime[path.extname(file)] });
    } catch {
      failures.push('Missing export asset ' + url.pathname);
      await route.fulfill({ status: 404, body: 'Not found' });
    }
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6500);
  page.on('pageerror', (e) => failures.push(e.message));
  page.on('console', (e) => {
    if (e.type() === 'error') failures.push(e.text().slice(0, 180));
  });
  return page;
}
const button = (page, name) => page.getByRole('button', { name, exact: true });
const link = (page, name) => page.getByRole('link', { name, exact: true });
const picture = async (p, id) => {
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'results/' + id + '.png' });
};
async function settle(page) {
  await page.locator('canvas[data-ready="true"]').waitFor({ state: 'visible' });
  await page.evaluate(() =>
    document
      .getAnimations()
      .filter((x) => x.effect.getTiming().iterations === 1)
      .reduce((a, x) => Promise.allSettled([a, x.finished]), Promise.resolve()),
  );
}
async function noOverflow(p) {
  const size = await p.evaluate(() => [
    document.documentElement.clientWidth,
    document.documentElement.scrollWidth,
  ]);
  assert.equal(size[0], size[1], p.url() + ' at width ' + size[0] + ' overflows to ' + size[1]);
}
async function nav(page, title) {
  if (page.viewportSize().width <= 900) {
    await button(page, 'Open navigation').click();
    await link(page.getByRole('dialog'), title).click();
  } else await link(page.getByRole('navigation', { name: 'Primary' }), title).click();
  await page.waitForURL(origin + '/' + (title === 'Home' ? '' : title.toLowerCase() + '/'));
  await page.locator('main h1').waitFor({ state: 'visible' });
}

for (const [width, height] of [
  [1440, 900],
  [1280, 720],
  [1024, 768],
  [844, 390],
  [640, 360],
  [768, 1024],
  [390, 844],
  [320, 640],
]) {
  test('Homepage layout ' + width, async (t) => {
    const page = await fixture(width, height);
    t.after(() => page.context().close());
    await page.goto(origin + '/');
    await settle(page);
    await noOverflow(page);
    await picture(page, 'home-' + width);
    for (const selector of ['.hero-center', '.roles', '.hero-base', '.site-header > .header-line']) {
      const rect = await page.locator(selector).boundingBox();
      assert.ok(
        rect.x >= 0 &&
          rect.x + rect.width <= width + 1 &&
          rect.y >= 0 &&
          rect.y + rect.height <= height + 1,
        selector + ' ' + JSON.stringify(rect),
      );
    }
    if (width === 1440 || width === 390) {
      await button(page, 'Pause animation').click();
      await button(page, 'Play animation').waitFor();
      await button(page, 'Next artwork').click();
      await settle(page);
      assert.match(await page.locator('.art-name .sr-only').textContent(), /Orbit Loom/);
      await picture(page, 'orbit-' + width);
      await button(page, 'Next artwork').click();
      await settle(page);
      assert.match(await page.locator('.art-name .sr-only').textContent(), /Phase Portrait/);
      await picture(page, 'phase-' + width);
      await button(page, 'Previous artwork').click();
      await button(page, 'Play animation').click();
      await button(page, 'Pause animation').waitFor();
    }
  });
}

test('Reduced motion, keyboard menu, article search and project controls', async (t) => {
  const page = await fixture(390, 844, true);
  t.after(() => page.context().close());
  await page.goto(origin + '/');
  await settle(page);
  await button(page, 'Play animation').waitFor();
  await button(page, 'Open navigation').click();
  await picture(page, 'menu');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await nav(page, 'Notes');
  await noOverflow(page);
  const input = page.getByRole('searchbox');
  await input.fill('zero-results-expected');
  await button(page, 'Clear filters').click();
  await page.getByRole('combobox').selectOption('Mathematics');
  assert.equal(await page.locator('.note-list li').count(), 1);
  await input.fill('visits');
  await page.locator('.note-list a').click();
  await page.getByRole('heading', { name: 'A map made of visits' }).waitFor();
  await picture(page, 'article');
  await noOverflow(page);
  await nav(page, 'Projects');
  await noOverflow(page);
  await picture(page, 'projects-mobile');
  await page.locator('.project-card').first().click();
  await settle(page);
  await noOverflow(page);
  const amplitude = page.getByRole('slider').first();
  await amplitude.press('Home');
  assert.equal(await amplitude.inputValue(), '0');
  await button(page, 'Reset artwork').click();
  await settle(page);
  assert.equal(await amplitude.inputValue(), '1');
  const [download] = await Promise.all([page.waitForEvent('download'), button(page, 'Save PNG').click()]);
  assert.equal(download.suggestedFilename(), 'wave-field.png');
  assert.ok((await stat(await download.path())).size > 1000);
  await picture(page, 'studio-mobile');
  await nav(page, 'About');
  await noOverflow(page);
  await page.locator('summary').first().click();
  assert.equal(await page.locator('details[open]').count(), 1);
  await link(page.locator('.site-header'), 'Contact').click();
  await page.waitForURL(origin + '/contact/');
  await noOverflow(page);
  await picture(page, 'contact-mobile');
});

test('Gallery, primary navigation, experiment states, contact and return', async (t) => {
  const page = await fixture(1366, 768);
  t.after(() => page.context().close());
  await page.goto(origin + '/');
  await settle(page);
  await link(page, 'Scroll to explore').click();
  await page.waitForURL(origin + '/#introduction');
  await button(page, 'Next project').click();
  await page.waitForFunction(() => document.querySelector('.gallery-row').scrollLeft > 100);
  await nav(page, 'Explorations');
  await noOverflow(page);
  await button(page, 'Seed cell 2').click();
  assert.equal(await button(page, 'Seed cell 2').getAttribute('aria-pressed'), 'true');
  await button(page, 'Reset experiment').first().click();
  await page.locator('#feedback input').last().press('Home');
  assert.equal(await page.locator('#feedback input').last().inputValue(), '0');
  await page.getByRole('checkbox', { name: 'Read' }).uncheck();
  await button(page, 'Next step').click();
  await button(page, 'Next step').click();
  await page.getByText('Stop · Unknown').waitFor();
  await page.locator('#agent button[aria-label="Reset experiment"]').click();
  for (let i = 0; i < 3; i++) await button(page, 'Next step').click();
  await page.getByText('Stop · Supported').waitFor();
  for (const title of ['Projects', 'Notes', 'About', 'Home']) {
    await nav(page, title);
    await noOverflow(page);
  }
  await settle(page);
  await link(page.locator('.site-header'), 'Contact').click();
  await page.waitForURL(origin + '/contact/');
  await button(page, 'Copy site link').click();
  await page.locator('.copy input, .copy button:has-text("Copied")').first().waitFor();
  await link(page.locator('.site-header'), 'laplace home').click();
  await page.waitForURL(origin + '/');
  await settle(page);
});

test('Every static route at phone width, with no unintended horizontal overflow', async (t) => {
  const page = await fixture(360, 800, true);
  t.after(() => page.context().close());
  const { readFile } = await import('node:fs/promises');
  const sitemap = await readFile(root + 'sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    new URL(m[1]).pathname.slice(basePath.length),
  );
  for (const pathname of urls) {
    await page.goto(origin + pathname);
    await page.evaluate(() => document.fonts.ready);
    await noOverflow(page);
    await page.locator('main h1').waitFor({ state: 'visible' });
    if (pathname === '/explorations/') {
      await picture(page, 'lab-mobile');
      await page.getByRole('slider').first().press('End');
      await page.getByRole('slider').nth(2).press('End');
      await noOverflow(page);
    }
    if (pathname.startsWith('/projects/') && pathname !== '/projects/') await settle(page);
  }
});

test('Desktop content below the fold and changing frames', async (t) => {
  const page = await fixture(1280, 800);
  t.after(() => page.context().close());
  await page.goto(origin + '/');
  await settle(page);
  const frame = () => page.locator('.hero canvas').evaluate((canvas) => canvas.toDataURL().slice(-15000));
  const start = await frame();
  await page.mouse.move(1000, 370, { steps: 16 });
  assert.notEqual(await frame(), start);
  await button(page, 'Pause animation').click();
  await button(page, 'Play animation').waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.gallery-row').scrollIntoViewIfNeeded();
  await page
    .locator('.project-card img')
    .evaluateAll((list) => Promise.all(list.map((img) => img.decode())));
  await picture(page, 'gallery');
  await page.locator('details').nth(2).locator('summary').click();
  await page.locator('.fields').scrollIntoViewIfNeeded();
  await picture(page, 'fields');
  await page.locator('.recent').scrollIntoViewIfNeeded();
  await picture(page, 'recent');
  await nav(page, 'Explorations');
  await page.locator('#cells').scrollIntoViewIfNeeded();
  await picture(page, 'lab');
  await nav(page, 'About');
  await picture(page, 'about');
  await nav(page, 'Notes');
  await picture(page, 'notes');
});

test('Automated accessibility checks on each page type', async (t) => {
  const page = await fixture(1280, 800, true);
  t.after(() => page.context().close());
  const issues = [];
  for (const pathname of [
    '/',
    '/projects/',
    '/projects/wave-field/',
    '/notes/',
    '/notes/a-delay-in-the-loop/',
    '/about/',
    '/contact/',
    '/explorations/',
  ]) {
    await page.goto(origin + pathname);
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const results = await page.evaluate(async () => {
      const report = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      });
      return report.violations.map((v) => [
        v.id,
        v.nodes.map((n) => n.target.join(' ')),
        v.nodes[0].failureSummary,
      ]);
    });
    if (results.length) issues.push([pathname, results]);
  }
  assert.deepEqual(issues, []);
});

test('Keyboard-only navigation can reach offscreen sections and operate disclosures', async (t) => {
  const page = await fixture(1200, 740);
  t.after(() => page.context().close());
  await page.goto(origin + '/');
  await settle(page);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('a:focus').innerText(), 'Skip to content');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('a:focus').getAttribute('href'), '#introduction');
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    if (await page.locator('summary:focus').count()) break;
  }
  assert.equal(await page.locator('summary:focus').count(), 1);
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('details[open]').count(), 1);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('details[open] a:focus').count(), 1);
});

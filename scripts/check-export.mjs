import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const site = (process.env.NEXT_PUBLIC_SITE_URL || locations[0]).replace(/\/+$/, '');
const prefix = new URL(site).pathname.replace(/\/+$/, '');
const routes = fs
  .readdirSync('out', { recursive: true })
  .filter((f) => f.endsWith('index.html') && !f.startsWith('404') && !f.startsWith('_not-found'));
let links = 0;

function checkAsset(filename, attribute) {
  if (!attribute.startsWith('/') && !attribute.startsWith('#')) return;
  const [base, hash] = decodeURIComponent(attribute).split('?')[0].split('#');
  assert.ok(!base || base.startsWith(prefix + '/'), filename + ' points outside base path: ' + attribute);
  const file = base
    ? path.join('out', base.slice(prefix.length), base.endsWith('/') ? 'index.html' : '')
    : 'out/' + filename;
  assert.ok(fs.existsSync(file), filename + ' links to missing ' + attribute);
  if (hash && file.endsWith('.html')) {
    assert.ok(fs.readFileSync(file, 'utf8').includes('id="' + hash + '"'), attribute + ' has no target');
  }
  links++;
}
for (const filename of routes) {
  const html = fs.readFileSync('out/' + filename, 'utf8');
  const canonical = site + '/' + filename.replace(/index\.html$/, '');
  assert.ok(locations.includes(canonical), canonical + ' absent from sitemap');
  for (const token of [
    '<h1',
    '<title>',
    'rel="canonical" href="' + canonical + '"',
    'name="description"',
    'property="og:image" content="' + site + '/art/',
    'id="main"',
    'aria-label="Primary"',
    'type="application/rss+xml" href="' + site + '/feed.xml"',
  ]) {
    assert.ok(html.includes(token), filename + ' is missing ' + token);
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, filename + ' has an invalid heading count');
  for (const [, attribute] of html.matchAll(/(?:href|src|srcSet)="([^"]+)"/gi))
    checkAsset(filename, attribute);
}
for (const file of fs
  .readdirSync('out/_next/static/css', { recursive: true })
  .filter((f) => f.endsWith('.css'))) {
  const css = fs.readFileSync('out/_next/static/css/' + file, 'utf8');
  for (const [, ref] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) checkAsset(file, ref);
}
assert.equal(locations.length, routes.length);
const rss = fs.readFileSync('out/feed.xml', 'utf8');
assert.equal(
  rss.match(/<item>/g)?.length,
  fs.readdirSync('out/notes', { withFileTypes: true }).filter((f) => f.isDirectory()).length,
);
for (const [, url] of rss.matchAll(/<link>([^<]+)<\/link>/g)) assert.ok(locations.includes(url), url);
console.log(
  'Validated ' + routes.length + ' page routes, ' + links + ' references, RSS and sitemap under ' + site,
);

// Run after npm run build to check the links GitHub Pages will actually serve.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../astro.config.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const root = new URL(config.base.replace(/\/?$/, '/'), config.site);
const pages = readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'));
assert.ok(pages.length, 'Build the site before checking navigation');

for (const file of pages) {
  const html = readFileSync(join(dist, file), 'utf8');
  const current = new URL(file.replace(/index\.html$/, ''), root);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const target = new URL(href.replaceAll('&amp;', '&'), current);
    if (target.origin !== root.origin) continue;
    assert.ok(target.pathname.startsWith(root.pathname), `${file}: link outside blog: ${href}`);
    const path = target.pathname.slice(root.pathname.length);
    const local = join(dist, path, target.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(local), `${file}: missing ${href}`);
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      assert.ok(readFileSync(local, 'utf8').includes(`id="${id}"`), `${file}: missing anchor ${href}`);
    }
  }
}

for (const feed of readdirSync(dist, { recursive: true }).filter(file => file.endsWith('rss.xml'))) {
  const links = [...readFileSync(join(dist, feed), 'utf8').matchAll(/<link>([^<]+)<\/link>/g)];
  const home = new URL('.', new URL(feed, root));
  assert.equal(links[0]?.[1], home.href, `${feed}: wrong journal homepage`);
  for (const [, article] of links.slice(1)) {
    assert.ok(article.startsWith(home.href), `${feed}: wrong article language: ${article}`);
    assert.ok(existsSync(join(dist, new URL(article).pathname.slice(root.pathname.length), 'index.html')), article);
  }
}
console.log(`Checked internal links on ${pages.length} pages and all RSS feeds.`);

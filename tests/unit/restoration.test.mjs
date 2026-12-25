import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { createServer } from 'vite';
import { buildSeoDescriptor } from '../../src/lib/seo.js';

const read = async name => JSON.parse(await readFile(new URL(`../../public/content/${name}.json`, import.meta.url), 'utf8'));
const pages = await read('pages');
const contacts = await read('contacts');
const bundle = { pages, contacts, icons: [], articles: [], videos: [], aliases: {} };

test('the published restoration route describes the icon service and keeps its canonical URL', () => {
  const seo = buildSeoDescriptor('/restoration', bundle);
  assert.match(seo.title, /^Реставрация икон \| /u);
  assert.equal(seo.canonical, 'https://iconamaster.ru/restoration');
  assert.equal(seo.structuredData['@graph'].find(item => item['@type'] === 'Service').url, seo.canonical);
  assert.ok(buildSeoDescriptor('/restoration', { pages: [] }).robots.includes('noindex'));
});

test('the icon comparison, full photos and restoration contacts render separately from murals', async t => {
  const vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  t.after(() => vite.close());
  const { renderApp } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { html } = renderApp('/restoration', bundle);
  const main = html.match(/<main\b.*?<\/main>/su)[0];
  assert.match(main, /<h1>Реставрация икон<\/h1>/u);
  assert.match(main, /До реставрации.*После реставрации/su);
  assert.match(main, /href="\/raschistka-hramovyh-rospisey"/u);
  assert.match(main, /href="tel:\+/u);
  assert.doesNotMatch(main, /Ватцап/u);
  const photos = [...main.matchAll(/href="(\/assets\/restoration\/[^"]+)"/gu)];
  assert.equal(new Set(photos.map(match => match[1])).size, 5);
  for (const [, path] of photos) {
    assert.ok(main.includes(`src="${path}"`));
    await access(new URL(`../../public${path}`, import.meta.url));
  }
  const sections = pages.find(page => page.slug === 'restoration').sections;
  for (const image of sections.flatMap(section => section.images || (section.image ? [section.image] : []))) {
    assert.ok(main.includes(image.src), image.src);
  }
  for (const [prefix, field] of [['https://wa.me/', 'text'], ['mailto:', 'body']]) {
    const links = [...html.matchAll(/href="([^"]+)"/gu)].map(match => match[1]).filter(href => href.startsWith(prefix));
    assert.ok(links.length >= 2);
    for (const href of links) {
      const params = new URL(href.replaceAll('&amp;', '&')).searchParams;
      assert.match(params.get(field), /реставрацию иконы/u);
      if (field === 'body') assert.equal(params.get('subject'), 'Реставрация иконы');
    }
  }
});

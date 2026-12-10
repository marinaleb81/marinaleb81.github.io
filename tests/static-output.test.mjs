import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);

const routes = [
  { path: '', locale: 'en', alternate: 'ru', alternatePath: '/ru/', label: 'Русский', heading: 'Engineering &amp; AI', title: 'Engineering &amp; AI' },
  { path: 'ru/', locale: 'ru', alternate: 'en', alternatePath: '/', label: 'English', heading: 'Инженерия и ИИ', title: 'Инженерия и ИИ' },
];

for (const { path, locale, alternate, alternatePath, label, heading, title } of routes) {
  test('/' + path + ' is static, localized, and links to the other language without JS', async () => {
    const html = await readFile(new URL(path + 'index.html', dist), 'utf8');
    assert.match(html, new RegExp('<html[^>]+lang="' + locale + '"'));
    assert.match(html, /<h1(?:\s[^>]*)?>Marina Lebedeva<\/h1>/u);
    assert.match(html, /<main\b/u);
    assert.ok(html.includes('>' + heading + '</p>'), 'localized heading is missing');
    assert.ok(html.includes('<title>Marina Lebedeva | ' + title + '</title>'), 'localized title is missing');
    assert.match(html, new RegExp('hreflang="' + alternate + '"[^>]+href="https://marinaleb81\\.github\\.io' + alternatePath + '"'));
    assert.match(html, new RegExp('rel="canonical"[^>]+href="https://marinaleb81\\.github\\.io/' + path + '"'));
    assert.match(html, new RegExp('href="' + alternatePath + '"[^>]*>\\s*' + label + '\\s*</a>', 'u'));
    assert.doesNotMatch(html, /<script\b|<astro-island\b/u);
  });
}

test('/health.json is emitted as a static readiness check', async () => {
  const raw = await readFile(new URL('health.json', dist), 'utf8');
  assert.deepEqual(JSON.parse(raw), { status: 'ok' });
});

test('the foundation emits only the expected public routes and hashed CSS', async () => {
  const entries = await readdir(dist, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    assert.ok(entry.isFile() || entry.isDirectory(), 'dist contains a special file');
  }
  const names = (await readdir(dist, { recursive: true }))
    .map((path) => path.replaceAll('\\', '/')).sort();
  const routesAndFolders = names.filter((path) => path !== '_astro' && !path.startsWith('_astro/'));
  assert.deepEqual(routesAndFolders, ['health.json', 'index.html', 'ru', 'ru/index.html']);
  const assets = names.filter((path) => path.startsWith('_astro/'));
  assert.ok(assets.every((path) => /^_astro\/[\w.-]+\.css$/u.test(path)), 'unexpected generated asset');
});

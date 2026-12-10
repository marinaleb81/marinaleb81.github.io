import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'astro';

test('MDX content with the same slug in EN and RU coexists and renders', async () => {
  // The entire fixture, including its own dist, lives in ignored dependency storage.
  const cache = fileURLToPath(new URL('../node_modules/.cache/', import.meta.url));
  await mkdir(cache, { recursive: true });
  const fixture = await mkdtemp(join(await realpath(cache), 'portfolio-mdx-'));

  try {
    for (const dir of ['src/pages', 'src/content/projects/en', 'src/content/projects/ru']) {
      await mkdir(join(fixture, dir), { recursive: true });
    }
    for (const file of ['astro.config.mjs', 'src/content.config.ts', 'src/content/categories.json']) {
      await copyFile(new URL('../' + file, import.meta.url), join(fixture, file));
    }
    for (const [locale, text] of [['en', 'Build fixture'], ['ru', 'Проверка сборки']]) {
      await writeFile(join(fixture, 'src/content/projects', locale, 'smoke.mdx'), [
        '---', 'id: smoke', 'slug: smoke', 'locale: ' + locale,
        'title: Fixture', 'summary: Not portfolio content', '---',
        '', '**' + text + '**', '',
      ].join('\n'), 'utf8');
    }
    await writeFile(join(fixture, 'src/pages/index.astro'), [
      '---',
      "import { getCollection, render } from 'astro:content';",
      "const entries = await getCollection('projects');",
      "const rendered = await Promise.all(entries.map(async (entry) => (await render(entry)).Content));",
      '---',
      '{rendered.map((Content) => <Content />)}',
    ].join('\n'), 'utf8');

    await build({ root: fixture, logLevel: 'silent' });
    const output = await readFile(join(fixture, 'dist/index.html'), 'utf8');
    assert.match(output, /<strong>Build fixture<\/strong>/u);
    assert.match(output, /<strong>Проверка сборки<\/strong>/u);
  } finally {
    const target = await realpath(fixture);
    assert.equal(dirname(target), await realpath(cache));
    await rm(target, { recursive: true, force: true });
  }
});

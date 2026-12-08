import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { localeRoute, alternates } from '../src/i18n/routes.ts';

test('every published news translation switches to the same news in both directions', () => {
  const directory = new URL('../src/content/news-en/', import.meta.url);
  for (const filename of readdirSync(directory).filter(name => name.endsWith('.md'))) {
    const text = readFileSync(new URL(filename, directory), 'utf8');
    if (/^draft:\s*true\s*$/m.test(text) || /^externalUrl:/m.test(text)) continue;
    assert(existsSync(new URL('../src/content/news/' + filename, import.meta.url)));
    const slug = filename.slice(0, -3);
    const ru = `/news/${slug}/`;
    const en = `/en/news/${slug}/`;
    assert.equal(localeRoute(ru, 'ru'), en, filename);
    assert.equal(localeRoute(en, 'en'), ru, filename);
    assert.equal(localeRoute(en.slice(0, -1), 'en'), ru);
    assert.deepEqual(alternates(ru), { ru, en });
    assert.deepEqual(alternates(en), { ru, en });
  }
});

test('news indexes switch to each other', () => {
  assert.equal(localeRoute('/news/', 'ru'), '/en/news/');
  assert.equal(localeRoute('/en/news/', 'en'), '/news/');
});

test('untranslated Russian news falls back to the English news index without a fake alternate', () => {
  assert.equal(localeRoute('/news/2026-09-19-vscode-macos/', 'ru'), '/en/news/');
  assert.equal(alternates('/news/2026-09-19-vscode-macos/'), null);
});

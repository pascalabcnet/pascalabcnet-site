import test from 'node:test';
import assert from 'node:assert/strict';
import { localeRoute, alternates } from '../src/i18n/routes.ts';

const ru = '/ssyilki-dlya-skachivaniya/';
const en = '/en/downloads/';

test('download language switch uses the real Russian page in both directions', () => {
  assert.equal(localeRoute(ru, 'ru'), en);
  assert.equal(localeRoute(en, 'en'), ru);
  assert.equal(localeRoute('/en/downloads', 'en'), ru);
  assert.equal(localeRoute('/ssyilki-dlya-skachivaniya', 'ru'), en);
});

test('download hreflang points to existing pages, not the binary downloads directory', () => {
  assert.deepEqual(alternates(ru), { ru, en });
  assert.deepEqual(alternates(en), { ru, en });
});

test('legacy downloads alias never becomes the Russian language-switch destination', () => {
  assert.equal(localeRoute('/downloads/', 'ru'), en);
  assert.equal(alternates('/downloads/'), null);
  assert.notEqual(localeRoute(en, 'en'), '/downloads/');
});

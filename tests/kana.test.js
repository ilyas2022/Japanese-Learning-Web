const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { ROOT } = require('./helpers');

global.window = globalThis;
require(path.join(ROOT, 'js/romaji.js'));
require(path.join(ROOT, 'data/kana.js'));
const { toKana, norm } = globalThis.Romaji;

test('palabras en katakana: el romaji coincide con el kana (para el modo Escribir)', () => {
  const bad = window.KATAKANA_WORDS.filter(([jp, r]) => norm(toKana(r)) !== norm(jp)).map(([jp, r]) => `${jp} ≠ ${r} (${toKana(r)})`);
  assert.deepEqual(bad, []);
});

test('kana confundibles', () => {
  assert.deepEqual(window.kanaConfusables('シ', 'k'), ['ツ']);
  assert.ok(window.kanaConfusables('ぬ', 'h').includes('め'));
  assert.ok(window.kanaConfusables('ね', 'h').includes('れ'));
  // solo kana dentro de los grupos
  for (const sc of ['h', 'k']) {
    const all = new Set(window.allKana(sc).map((k) => k.ch));
    for (const g of window.KANA_CONFUSE[sc]) for (const ch of g) assert.ok(all.has(ch), `${sc}: ${ch}`);
  }
});

test('leer palabras: solo con los kana que ya conoces', () => {
  const known = new Set(['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ']);
  assert.ok(window.kanaReadable('あき', known));
  assert.ok(!window.kanaReadable('すし', known));
  assert.ok(window.kanaReadable('かっこいい', known), 'っ no cuenta');
  const kk = new Set(['コ', 'ヒ']);
  assert.ok(window.kanaReadable('コーヒー', kk), 'ー no cuenta');
});

test('todos los kana tienen truco', () => {
  for (const sc of ['h', 'k']) {
    const basic = window.allKana(sc).filter((k) => ['a', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w'].includes(k.row));
    const missing = basic.filter((k) => !window.KANA_MNEMO[sc][k.ch]).map((k) => k.ch);
    assert.deepEqual(missing, []);
  }
});

require(path.join(ROOT, 'data/strokes.js'));
const BASIC = window.KANA_ROWS.filter((r) => !r.extra).flatMap((r) => [...r.kana]).filter((c) => c !== '・');

test('la ruta de hiragana enseña cada kana básico una sola vez, con truco, diferencia y trazos', () => {
  const taught = window.KANA_LESSONS.filter((L) => !L.rule).flatMap((L) => [...L.kana]);
  assert.deepEqual([...taught].sort(), [...BASIC].sort());
  for (const ch of taught) {
    assert.ok(window.KANA_MNEMO.h[ch], `truco de ${ch}`);
    assert.ok(window.KANA_DIFF[ch], `diferencia de ${ch}`);
    assert.ok(window.KANA_STROKES[ch], `trazos de ${ch}`);
  }
  const ids = window.KANA_LESSONS.map((L) => L.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const L of window.KANA_LESSONS) {
    if (L.rule) assert.ok(window.KANA_RULES[L.rule], L.id);
    assert.ok(L.key, `idea clave de ${L.id}`);
    assert.equal(L.day, undefined, `${L.id} no se ata a un día`);
  }
});

test('palabras en hiragana: el romaji coincide con el kana (は final = wa)', () => {
  const bad = window.HIRAGANA_WORDS.filter(([jp, r]) => norm(toKana(r)) !== norm(jp) && norm(toKana(r.replace(/wa$/, 'ha'))) !== norm(jp)).map(([jp, r]) => `${jp} ≠ ${r}`);
  assert.deepEqual(bad, []);
});

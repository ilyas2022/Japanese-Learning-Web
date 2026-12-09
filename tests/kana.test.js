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

test('ambas rutas (hiragana y katakana) siguen el orden lógico del gojūon con ejemplo y reglas', () => {
  const expectedRows = ['a', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w'];
  for (const sc of ['h', 'k']) {
    const ls = window.kanaLessons(sc);
    const basics = ls.filter((L) => !L.rule);
    assert.deepEqual(basics.map((L) => L.row), expectedRows, `${sc}: orden gojūon`);
    const taught = basics.flatMap((L) => [...L.kana]);
    const want = BASIC.map((c) => (sc === 'k' ? window.toKatakana(c) : c));
    assert.deepEqual(taught, want, `${sc}: las 46 letras en orden`);
    for (const ch of taught) {
      assert.ok(window.KANA_MNEMO[sc][ch], `${sc} truco de ${ch}`);
      assert.ok(window.KANA_EXAMPLE[sc][ch] && window.KANA_EXAMPLE[sc][ch].length === 3, `${sc} ejemplo de ${ch}`);
    }
    for (const L of ls.filter((x) => x.rule)) {
      assert.ok(window.kanaRules(sc, L.rule).length >= 2, `${sc} reglas de ${L.rule}`);
    }
  }
});

test('contrastes por pareja: solo compara con letras ya conocidas y explica confusiones concretas', () => {
  // Sin conocer お todavía, あ no menciona a お
  assert.equal(window.kanaDiffFor('h', 'あ', new Set(['あ', 'い'])), '');
  // En cuanto conoces お, sí aparece la diferencia
  assert.ok(window.kanaDiffFor('h', 'あ', new Set(['あ', 'お'])).includes('お'));
  // Contraste directo en cualquier orden de argumentos (hiragana y katakana)
  assert.ok(window.kanaPairDiff('h', 'め', 'ぬ').includes('rizo'));
  assert.equal(window.kanaPairDiff('h', 'ぬ', 'め'), window.kanaPairDiff('h', 'め', 'ぬ'));
  assert.ok(window.kanaPairDiff('k', 'シ', 'ツ').includes('ARRIBA'));
  assert.ok(window.kanaPairDiff('k', 'ン', 'ソ').includes('ABAJO'));
});

test('migración de lecciones antiguas (h1..h16) a filas lógicas (h-a..h-read)', () => {
  // h1 era いりこに: no debe dar por hecha la fila あいうえお si faltan あうえお
  const onlyOldH1 = { 'h:い': { c: 2 }, 'h:り': { c: 2 }, 'h:こ': { c: 2 }, 'h:に': { c: 2 } };
  assert.deepEqual(window.migrateKanaLessons(['h1'], onlyOldH1), []);
  // Si ya practicó las 5 vocales y completó reglas antiguas, se conservan
  const vowels = Object.fromEntries([...'あいうえお'].map((c) => ['h:' + c, { c: 1 }]));
  const mig = window.migrateKanaLessons(['h1', 'h14', 'h16'], vowels);
  assert.deepEqual(mig.sort(), ['h-a', 'h-dakuten', 'h-read']);
});

test('stepKanaFSRS: un kana nuevo siempre vuelve mañana y no se infla al repetirlo el mismo día', () => {
  require(path.join(ROOT, 'js/fsrs.js'));
  const t = 100;
  // Día 0, primer acierto: vuelve mañana (due = t + 1)
  const f1 = window.stepKanaFSRS(null, true, false, t, 0.9, globalThis.FSRS);
  assert.equal(f1.due, t + 1);
  // Día 0, 2º y 3º acierto el mismo día: NO empuja due ni infla estabilidad
  const f2 = window.stepKanaFSRS(f1, true, false, t, 0.9, globalThis.FSRS);
  const f3 = window.stepKanaFSRS(f2, true, false, t, 0.9, globalThis.FSRS);
  assert.equal(f2.due, t + 1);
  assert.equal(f3.s, f1.s);
  // Fallar lo deja pendiente hoy; acertar después lo pasa a mañana
  const fFail = window.stepKanaFSRS(f1, false, false, t, 0.9, globalThis.FSRS);
  assert.equal(fFail.due, t);
  const fRecover = window.stepKanaFSRS(fFail, true, false, t, 0.9, globalThis.FSRS);
  assert.equal(fRecover.due, t + 1);
  // Al día siguiente (t + 1), acertarlo sí aumenta la estabilidad y el intervalo (> 1 día)
  const fNextDay = window.stepKanaFSRS(f1, true, false, t + 1, 0.9, globalThis.FSRS);
  assert.ok(fNextDay.s > f1.s, 'estabilidad crece tras dormir');
  assert.ok(fNextDay.due > t + 2, 'intervalo crece tras recordar al día siguiente');
});

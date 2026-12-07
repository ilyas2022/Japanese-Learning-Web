const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { ROOT } = require('./helpers');

global.window = globalThis;
require(path.join(ROOT, 'data/strokes.js'));
require(path.join(ROOT, 'js/draw.js'));
const { compare, refStrokes } = globalThis.Draw;

// "Dibujo" a partir del modelo: desplazado, más pequeño y con un temblor fijo (determinista)
function drawn(ch, { scale = 0.8, dx = 8, dy = 5, wobble = 1.2 } = {}) {
  return refStrokes(ch).map((s) => s.map(([x, y], i) => [x * scale + dx + Math.sin(i * 1.7) * wobble, y * scale + dy + Math.cos(i * 2.3) * wobble]));
}
const KANA = Object.keys(window.KANA_STROKES).filter((c) => !/[ゃゅょっ]/.test(c));

test('cada kana dibujado como el modelo se da por bueno', () => {
  const bad = KANA.filter((ch) => compare(drawn(ch), ch).reason !== 'ok');
  assert.deepEqual(bad, []);
});

test('un kana no pasa por otro con los mismos trazos (ぬ/ね, れ/わ, さ/ち…)', () => {
  for (const [a, b] of [['ぬ', 'ね'], ['ね', 'ぬ'], ['れ', 'わ'], ['わ', 'れ'], ['さ', 'ち']]) {
    const r = compare(drawn(a), b);
    assert.equal(r.ok, false, `${a} dibujado no vale como ${b}`);
  }
  const cross = [];
  for (const a of KANA) for (const b of KANA) if (a !== b && compare(drawn(a), b).ok) cross.push(a + '→' + b);
  assert.deepEqual(cross, []);
});

test('número de trazos, dirección y orden', () => {
  const ka = drawn('か');
  assert.equal(compare(ka.slice(0, 2), 'か').reason, 'count');
  assert.equal(compare([], 'か').reason, 'empty');
  const rev = ka.map((s, i) => (i === 0 ? [...s].reverse() : s));
  const r = compare(rev, 'か');
  assert.equal(r.reason, 'dir'); assert.ok(r.ok && r.near); assert.deepEqual(r.bad, [0]);
  const swapped = [ka[1], ka[0], ka[2]];
  const o = compare(swapped, 'か');
  assert.equal(o.reason, 'order'); assert.ok(o.ok && o.near);
});

test('si dibujas otra letra de la familia, te dice cuál has dibujado', () => {
  const r = compare(drawn('い'), 'こ');
  assert.equal(r.reason, 'like'); assert.equal(r.like, 'い');
});

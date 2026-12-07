// Dibujar kana: un lienzo para el dedo y una corrección que compara tus trazos con los de KanjiVG
// (data/strokes.js): número de trazos, forma de cada uno, orden y dirección. Todo en una caja de 109 × 109.
(function (root) {
  const N = 24;        // puntos por trazo al comparar
  const MAX_SCORE = 0.6; // por encima, el trazo no se parece a nada

  // --- geometría pura (se prueba en tests/draw.test.js)
  // Ruta SVG (M, L, C, S, absolutos o relativos) → lista de puntos
  function pathPoints(d, steps = 10) {
    const tk = d.match(/[MmLlCcSsZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || [];
    const pts = []; let i = 0, cmd = '', x = 0, y = 0, cx = 0, cy = 0;
    const num = () => parseFloat(tk[i++]);
    const cubic = (x1, y1, x2, y2, x3, y3) => {
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, u = 1 - t;
        pts.push([u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
      }
      cx = x2; cy = y2; x = x3; y = y3;
    };
    while (i < tk.length) {
      if (/[a-z]/i.test(tk[i])) cmd = tk[i++];
      const rel = cmd === cmd.toLowerCase(); const ox = rel ? x : 0, oy = rel ? y : 0;
      switch (cmd.toLowerCase()) {
        case 'm': x = ox + num(); y = oy + num(); pts.push([x, y]); cx = x; cy = y; cmd = rel ? 'l' : 'L'; break;
        case 'l': x = ox + num(); y = oy + num(); pts.push([x, y]); cx = x; cy = y; break;
        case 'c': { const a = [num(), num(), num(), num(), num(), num()]; cubic(ox + a[0], oy + a[1], ox + a[2], oy + a[3], ox + a[4], oy + a[5]); break; }
        case 's': { const a = [num(), num(), num(), num()]; cubic(2 * x - cx, 2 * y - cy, ox + a[0], oy + a[1], ox + a[2], oy + a[3]); break; }
        case 'z': i++; break;
        default: i++;
      }
    }
    return pts;
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function length(p) { let l = 0; for (let i = 1; i < p.length; i++) l += dist(p[i - 1], p[i]); return l; }
  // n puntos repartidos a la misma distancia a lo largo del trazo
  function resample(p, n = N) {
    if (!p.length) return [];
    const total = length(p);
    if (total === 0) return Array.from({ length: n }, () => [...p[0]]);
    const step = total / (n - 1), out = [[...p[0]]];
    let acc = 0, prev = p[0];
    for (let i = 1; i < p.length && out.length < n; i++) {
      let cur = p[i], d = dist(prev, cur);
      while (acc + d >= step && out.length < n) {
        const t = (step - acc) / d;
        const q = [prev[0] + t * (cur[0] - prev[0]), prev[1] + t * (cur[1] - prev[1])];
        out.push(q); prev = q; d = dist(prev, cur); acc = 0;
      }
      acc += d; prev = cur;
    }
    while (out.length < n) out.push([...p[p.length - 1]]);
    return out;
  }
  // Escala el carácter entero a una caja de 1 × 1 centrada (sin deformarlo): da igual dónde y cómo de grande dibujes
  function normalize(strokes) {
    const all = strokes.flat();
    const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.max(x1 - x0, y1 - y0) || 1, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    return strokes.map((st) => st.map(([x, y]) => [(x - mx) / s, (y - my) / s]));
  }
  const meanDist = (a, b) => a.reduce((t, q, i) => t + dist(q, b[i]), 0) / a.length;
  // Diferencia de dirección punto a punto (0 = igual, 1 = opuesta): distingue finales que se curvan (れ/わ, ぬ/ね)
  function turnDiff(a, b) {
    let t = 0;
    for (let i = 1; i < a.length; i++) {
      let d = Math.abs(Math.atan2(a[i][1] - a[i - 1][1], a[i][0] - a[i - 1][0]) - Math.atan2(b[i][1] - b[i - 1][1], b[i][0] - b[i - 1][0]));
      if (d > Math.PI) d = 2 * Math.PI - d;
      t += d;
    }
    return t / (a.length - 1) / Math.PI;
  }
  // Parecido de un trazo con otro del modelo: posición + dirección (la dirección pesa menos en trazos cortos, como ゛)
  const strokeScore = (u, r) => meanDist(u, r) + turnDiff(u, r) * Math.min(1, length(r) / 0.35);
  const prep = (strokes) => normalize(strokes.map((s) => resample(s)));
  const rev = (s) => [...s].reverse();
  // Nota del dibujo frente a un kana (el peor trazo manda) y qué trazos irían al revés
  function fit(U, R) {
    const per = U.map((u, i) => { const f = strokeScore(u, R[i]), b = strokeScore(u, rev(R[i])); return { s: Math.min(f, b), back: b + 0.2 < f }; });
    return { score: Math.max(...per.map((x) => x.s)), back: per.map((x, i) => (x.back ? i : -1)).filter((i) => i >= 0), per };
  }
  // Trazos bien hechos pero en otro orden: empareja cada trazo tuyo con el que más se le parece del modelo
  function reorder(U, R) {
    const used = new Set(), order = [];
    for (const u of U) {
      let best = -1, bs = Infinity;
      R.forEach((r, j) => { if (used.has(j)) return; const s = Math.min(strokeScore(u, r), strokeScore(u, rev(r))); if (s < bs) { bs = s; best = j; } });
      used.add(best); order.push(best);
    }
    const out = []; order.forEach((j, i) => { out[j] = U[i]; });
    return out;
  }

  // Corrige un dibujo de `ch`. user: lista de trazos (listas de puntos [x, y] en la caja 109).
  // Además de parecerse al modelo, tiene que parecerse más a `ch` que a cualquier otro kana con los mismos trazos
  // (así れ no pasa por わ). → { ok, near, reason, got, want, bad: [nº de trazo desde 0], like: kana al que se parece }
  // reason: 'ok' | 'empty' | 'count' (otro nº de trazos) | 'shape' | 'like' (es otro kana) | 'dir' (al revés) | 'order'
  function compare(user, ch, refs = root.KANA_STROKES || {}) {
    user = user.filter((s) => s.length);
    const R = prep(refStrokes(ch, refs));
    const got = user.length, want = R.length;
    const res = (reason, extra = {}) => ({ ok: false, near: false, reason, got, want, bad: [], like: null, ...extra });
    if (!got) return res('empty');
    if (got !== want) return res('count');
    let U = prep(user), f = fit(U, R), reason = f.back.length ? 'dir' : 'ok';
    if (f.score >= MAX_SCORE) {
      const U2 = reorder(U, R), f2 = fit(U2, R);
      if (f2.score >= MAX_SCORE * 0.8) {
        const o = closest(user, ch, refs, want, MAX_SCORE, true); // no es `ch`, pero quizá es otro kana (dibujaste い por こ)
        return o ? res('like', { like: o }) : res('shape', { bad: f.per.map((x, i) => (x.s >= MAX_SCORE ? i : -1)).filter((i) => i >= 0) });
      }
      U = U2; f = f2; reason = 'order';
    }
    // ¿Se parece más a otro kana?
    const like = closest(user, ch, refs, want, f.score, reason === 'order');
    if (like) return res('like', { like });
    return { ok: true, near: reason !== 'ok', reason, got, want, bad: reason === 'dir' ? f.back : [], like: null };
  }

  // Kana (con `want` trazos, distinto de `ch`) al que más se parece el dibujo, si su nota baja de `below`
  function closest(user, ch, refs, want, below, withOrder) {
    let like = null, ls = below;
    const U0 = prep(user);
    Object.keys(refs).forEach((o) => {
      if (o === ch || /[ゃゅょっ]/.test(o) || refs[o].length !== want) return;
      const Ro = prep(refStrokes(o, refs));
      const s = Math.min(fit(U0, Ro).score, withOrder ? fit(reorder(U0, Ro), Ro).score : Infinity);
      if (s < ls) { ls = s; like = o; }
    });
    return like;
  }

  const cache = {};
  function refStrokes(ch, refs = root.KANA_STROKES || {}) {
    if (!cache[ch]) cache[ch] = (refs[ch] || []).map((d) => pathPoints(d));
    return cache[ch];
  }
  const startOf = (d) => { const m = d.match(/M\s*(-?[\d.]+)[,\s]+(-?[\d.]+)/); return m ? [+m[1], +m[2]] : [0, 0]; };

  // SVG del kana con sus trazos: anim = se dibuja trazo a trazo; nums = número y punto de inicio de cada trazo
  function svg(ch, { anim = false, nums = false, cls = '' } = {}) {
    const ps = (root.KANA_STROKES || {})[ch] || [];
    const lines = ps.map((d, i) => `<path d="${d}"${anim ? ` pathLength="1" style="animation-delay:${(i * 0.75).toFixed(2)}s"` : ''}/>`).join('');
    const marks = nums ? ps.map((d, i) => { const [x, y] = startOf(d); return `<circle cx="${x}" cy="${y}" r="3.2"/><text x="${x - 5}" y="${y - 4}">${i + 1}</text>`; }).join('') : '';
    return `<svg class="kstroke ${anim ? 'anim' : ''} ${cls}" viewBox="0 0 109 109" aria-hidden="true"><g class="ks-lines">${lines}</g>${marks ? `<g class="ks-marks">${marks}</g>` : ''}</svg>`;
  }

  // Lienzo para dibujar con el dedo. box: contenedor cuadrado; strokes: trazos ya hechos (se siguen guardando ahí,
  // así el dibujo sobrevive a repintar la pantalla). Devuelve { strokes (en caja 109), undo, clear }
  function pad(box, { onChange, strokes = [] } = {}) {
    const cv = document.createElement('canvas');
    box.appendChild(cv);
    const size = box.clientWidth || 260, dpr = root.devicePixelRatio || 1;
    cv.width = size * dpr; cv.height = size * dpr;
    cv.style.width = cv.style.height = size + 'px';
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(5, size * 0.04);
    const ink = getComputedStyle(box).color || '#222';
    let cur = null;
    const at = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 109, ((e.clientY - r.top) / r.height) * 109]; };
    const k = size / 109;
    function line(a, b) { ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(a[0] * k, a[1] * k); ctx.lineTo(b[0] * k, b[1] * k); ctx.stroke(); }
    function redraw() {
      ctx.clearRect(0, 0, size, size);
      strokes.forEach((s) => { if (s.length === 1) line(s[0], s[0]); for (let i = 1; i < s.length; i++) line(s[i - 1], s[i]); });
    }
    redraw();
    cv.addEventListener('pointerdown', (e) => {
      if (box.classList.contains('locked')) return;
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      cur = [at(e)]; strokes.push(cur); line(cur[0], cur[0]);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!cur) return; e.preventDefault();
      const p = at(e), last = cur[cur.length - 1];
      if (dist(p, last) < 0.6) return;
      cur.push(p); line(last, p);
    });
    const end = () => { if (!cur) return; cur = null; if (onChange) onChange(strokes.length); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    return {
      strokes,
      undo() { strokes.pop(); redraw(); if (onChange) onChange(strokes.length); },
      clear() { strokes.length = 0; redraw(); if (onChange) onChange(0); },
    };
  }

  root.Draw = { pathPoints, resample, normalize, compare, refStrokes, svg, pad };
})(typeof window !== 'undefined' ? window : globalThis);

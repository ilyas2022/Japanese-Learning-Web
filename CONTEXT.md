# CONTEXT — Japanese-Learning-Web

Vanilla JS PWA (no build). Scripts load in order from `index.html`; offline via `sw.js` (bump `VERSION` after every change; now `nihongo-v14`). State in `Store.s` (localStorage, cloud sync replaces the whole state: new fields only need defaults in `js/storage.js`). Tests: `node --test tests/*.test.js`.

## Kana (updated 2026-12-09)
- Both Hiragana and Katakana follow a logical 13-lesson Gojūon row route (`kanaLessons(sc)` in `data/kana.js`): 10 rows (`a, k, s, t, n, h, m, y, r, w`) + 3 rule lessons (`dakuten`, `combo`, `read`). Lesson IDs: `h-a`..`h-read`, `k-a`..`k-read` (old `h1`..`h16` IDs auto-migrate via `migrateKanaLessons` only for rows whose kana already have progress).
- Drawing (`settings.kanaDraw`) is **OFF by default** and strictly enforced everywhere (lessons, intro trace pad, Mixto, due/weak reviews). Toggleable from Kana (`Aprender` & `Practicar`), Perfil (`Dibujar kana con el dedo`), and live in the focus bar (`qz-draw`, immediately converting/removing unanswered `draw` items). Only `Dibújala` in the reference `Tabla` forces a single drawing practice (`forceDraw: true`).
- Every basic Hiragana & Katakana has a concise 1-line Spanish mnemonic (`KANA_MNEMO`), a real word anchor (`KANA_EXAMPLE`), and pairwise look-alike contrasts (`KANA_PAIRS` → `kanaDiffFor` only warns against already-known letters; `kanaPairDiff` explains exact mistakes when you confuse two letters).
- Lesson flow: 5-letter rows split into 2+3 micro-chunks (intro with row strip + immediate recall using ONLY already-seen options) → opposite-direction consolidation + up to 3 weakest old kana → optional drawing (only if `kanaDraw === true`) → up to 3 real readable words.
- FSRS Day-0 fix (`stepKanaFSRS` in `data/kana.js`): a brand-new kana answered right schedules for tomorrow (`due = today + 1`), and same-day repeats never inflate stability/interval; only next-day recall grows intervals. Pending kana also show a quick reminder link on `Hoy` (`#/kana/repaso`).
- Drawing grader (`js/draw.js`) still grades against KanjiVG strokes with 0 cross-accepts (`tests/draw.test.js`).
- Voice (`settings.voice === false`) mutes auto speech and converts listening questions to reading; retries in all quizzes (Kana, Hoy/Repaso/Libre/Construir, Números) are capped at 1 so every test finishes.

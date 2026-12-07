# CONTEXT — Japanese-Learning-Web

Vanilla JS PWA (no build). Scripts load in order from `index.html`; offline via `sw.js` (bump `VERSION` after every change; now `nihongo-v13`). State in `Store.s` (localStorage, cloud sync replaces the whole state: new fields only need defaults in `js/storage.js`). Tests: `node --test tests/*.test.js`.

## Kana (decided 2026-12-07)
- Hiragana is taught by a 16-lesson route grouped by look-alike families, not by gojūon rows (`KANA_LESSONS` in `data/kana.js`). No days or deadlines in the app (the pace is the user's choice). Lessons h14–h16 are rules (dakuten, combos, reading っ/long vowels/は=wa) from `KANA_RULES`.
- Every basic hiragana needs `KANA_MNEMO.h` (shape↔sound trick, no nonsense phrases), `KANA_DIFF` (how it differs from look-alikes) and strokes in `data/strokes.js` — enforced by `tests/kana.test.js`.
- Drawing: `js/draw.js` grades against KanjiVG strokes (CC BY-SA 3.0, credited in README). Rule: a drawing must match its kana better than any other kana with the same stroke count; `tests/draw.test.js` checks there are 0 cross-accepts. Order/direction mistakes pass as "near".
- Memory: `S().kana` (recognise, FSRS) and `S().kanaDraw` (write from memory, FSRS). Finished lessons in `S().kanaLess`. Hiragana practice chips are lesson ids in `kanaSel.h` (old row ids migrate automatically).
- Lesson flow: each new letter is shown, then asked right away (k2r) plus the previous one (r2k); then a mixed block with the 4 weakest old kana, drawing from memory, and up to 3 readable words. A failed question comes back once only (`retry`), so every test ends.
- Voice: `settings.voice === false` mutes automatic speech (`Speech.speak`), switchable from the speaker button in any test bar or in Perfil. Tapping a speaker still plays (`force`). With voice off, listening questions become reading ones (kana oír→r2k, repaso listen→meaning, números oír→leer).
- Katakana still uses rows; doing it by families is the next step (see PLAN.md Fase 2e).

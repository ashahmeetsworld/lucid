# Main menu v1.2 · three looks, one menu

His call, 26 Dec 2026: "maybe go live and make a small button allow u to switch the 3 different menu tpyes witihn the game", and "ill try to choose overtime". Don't press for a pick.

1. **Fault line**, the default (his pick). 2. **Skyline**, as in the v1.0 mock-up with the real logo as a roof sign. 3. **The one between them** (draft, ours): the splits are the glowing streets, the words are the blocks standing on them, and the chosen street breaks its own block in two.

**Put it in:** `python3 weld.py <in.html> <out.html> [2 or 3 looks, default 3]`. Works on the old menu or on a toy that already has Fault line, and gives the same file either way. It adds a button left of the gear (mouse, or Right then Left on keys and controller, Space changes it), saved under `ff.menu`. Targets, keys and actions are otherwise the game's own. It stops if a hook has moved.

**One toy test changes:** `tests/mouse.js` expects 4 title targets; it is now 5 (three words, gear, menu look).

**Review page:** `python3 page/build.py` makes `main-menu-v1.2.html`, published at https://claude.ai/artifact/4DwLyKDxMh9L6GGGkHQFBV. Answers save in its db: `ratings/a` (Fault line), `ratings/b` (Skyline), `ratings/d` (between), `picks/menu`.

**Check it:** `node test.js <before.html> <after.html> <looks> [one look, from 0]`, 24 checks a look. `node shot.js <after.html> <dir> <look 0-2>` for stills and ms a frame.

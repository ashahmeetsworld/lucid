# Main menu v1.1 · Fault line, for the game

Picked 26 Dec 2026, 2:12 am ("fualt line for sure ... no dobut"). The default menu, no switch yet. The picture is the approved v1.0 mock-up; only the logo changed, to the site and deck artwork used as it is.

**Put it in:** `python3 weld.py <toy in.html> <toy out.html>` (tested on 0.2.44). It swaps the drawing inside `drawTitle` only. Same four targets, keys, mouse and actions. It stops if a hook has moved. The module sits between `/*MENU>*/` and `/*<MENU*/`, so the three-menu version can replace it in place.

**Check it:** `node test.js <before.html> <after.html>` (19 checks), `node shot.js <after.html> <dir>` (stills and ms a frame).

On 0.2.44: own checks 19/19, mouse 20/20, rules 17/17, look 19/19, keys 27/28. The one keys miss is its frame-rate line (53, limit 55). Five back-to-back fights on each build ran at 60 with and without the new menu.

Files: `fault-line.js` (drawing), `logo.png` (byte for byte `decks/fatal-frenzy/img/title.png`), `city.png` (approved city), `held-breath-parked/` (dropped).

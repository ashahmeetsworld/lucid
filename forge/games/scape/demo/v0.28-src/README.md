# v0.28 src (M1 fixes of the 8-milestone rebuild)
New since v0.27.7: src/k30.js (dream slip: Q toggle, forced at the dam, refills in the mound when hurt), src/k31.js (day 3 outing chain with the dog + invisible-wall fixes).
Rebuild: restore /tmp/v21 per ../v0.27-src/REBUILD.md, then copy these files over /tmp/v21 (k*.js into src/, build21.sh, make_r21.py, bot21.js at the root) and run build21.sh.
Tests: qa/d3c.js (day 3, real keys), qa/slip.js (dam), qa/d12.js (D1/D2 slip), qa/iw.js + spot.js (invisible-wall sweep), qa/edge.js.

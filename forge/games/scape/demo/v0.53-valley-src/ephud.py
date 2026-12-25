#!/usr/bin/env python3
"""ephud.py <in.html> <out.html>: the clock in the top left is gone; the act and episode number sit there instead (Ashah, 25 Dec).
Only the display changed: the game's own hour runs on. The number is worked out from the story's own flags, so it's right after a jump, on Continue
and on older saves, and the words are only written when the number changes. Safe to run twice."""
import sys
s = open(sys.argv[1], encoding='utf-8').read(); MARK = '// ACT AND EPISODE'
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
if MARK not in s:
    r('<div id="clockbox"><span id="clock">16:30</span><span id="phase">late afternoon</span></div>', '<div id="clockbox"><span id="clock"></span></div>')
    r("#clock{color:var(--amber);font-size:22px;font-weight:600}\n#phase{color:var(--ink);margin-left:10px}\n",
      "#clockbox{z-index:4;font:600 clamp(17px,1.45vw,26px)/1 \"Pixelify Sans\",sans-serif;color:#ffd9a0;background:#161a30ee;border:2px solid #080a14;border-radius:5px;box-shadow:inset 0 1px 0 #4a5488,inset 0 -2px 0 #0e1122;padding:.24em .55em .3em;text-shadow:0 2px 0 #080a14}\n#clock canvas{all:unset;display:inline-block;image-rendering:pixelated;vertical-align:-.16em;margin-left:.3em}\nbody.hudfight #clockbox{top:clamp(60px,5.6vw,112px)}\nbody #quest{top:clamp(50px,3.5vw,68px)}body.hud23 #quest{top:clamp(100px,9.9vw,140px)}\n")
    r("document.getElementById('clockbox').style.display = FIGHTSC.has(scene) ? 'none' : '';", "document.body.classList.toggle('hudfight', FIGHTSC.has(scene)); epShow();")
    a = s.index("  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);\n  clockEl.textContent = "); b = s.index("[scene] || '';\n", a) + len("[scene] || '';\n"); assert b - a < 1500
    s = s[:a] + "  epShow();\n" + s[b:]
    r("const clockEl = document.getElementById('clock'), phaseEl = document.getElementById('phase');\n", MARK + """: from the story's own flags, newest first
const clockEl = document.getElementById('clock'); let epWas = 0;
function epNow() { const S = story, s = S.s17 || {}, v = s.v37 || {}, a = s.r3 || {}, b = s.r4 || {}, c = s.r5 || {}, d = s.r6 || {}, e = s.r7 || {}, f = s.r8 || {};
  if (!S.dogGone || !s.keep) return S.dogGone || (S.day || 1) >= 3 ? 3 : S.chasing || S.chased || S.dungeon1Done || S.chunk1 || scene === 'circle' || scene === 'dungeon' ? 2 : 1;
  if (S.ranger || s.vouched && !v.done5) { let n = 9; [35, 36, 37, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48].forEach((k, i) => { const q = s['e' + k]; if (q && Object.keys(q).length) n = Math.min(21, 9 + i + (q.done ? 1 : 0)); }); return n; }   // a save from before Act 1 was rebuilt
  return f.done20 ? 21 : e.done19 ? 20 : e.done18 ? 19 : e.done17 ? 18 : d.done16 ? 17 : d.done15 ? 16 : d.done14 ? 15 : c.done13 ? 14 : c.done12 ? 13 : b.done11 ? 12 : b.done10 ? 11 : b.done9 ? 10 : a.done8 ? 9 : a.done7 || a.s7 >= 4 && a.a1 && a.a2 ? 8 : a.done6 ? 7 : v.done5 ? 6 : v.done4 ? 5 : 4; }
function epShow() { const n = epNow(); if (n !== epWas) { epWas = n; 
  clockEl.textContent = 'Act 1 \\u00b7 Episode '; clockEl.dataset.n = n; const t = String(n), c = document.createElement('canvas'), q = c.getContext('2d'); c.width = t.length * 7 - 1; c.height = 10;   // the lettering's own 2, 5 and 8 look alike, so the number is drawn
  [...t].forEach((k, i) => EPDIG[k].forEach((r, y) => { for (let x = 0; x < 6; x++) if (r[x] === '#') { q.fillStyle = '#080a14'; q.fillRect(i * 7 + x, y + 1, 1, 1); } })); [...t].forEach((k, i) => EPDIG[k].forEach((r, y) => { for (let x = 0; x < 6; x++) if (r[x] === '#') { q.fillStyle = '#ffe9b8'; q.fillRect(i * 7 + x, y, 1, 1); } })); c.style.height = c.height / 9 + 'em'; c.style.width = c.width / 9 + 'em'; clockEl.appendChild(c); } }
const EPDIG = Object.fromEntries(['.####. ##..## ##..## ##..## ##..## ##..## ##..## ##..## .####.', '..##.. .###.. ####.. ..##.. ..##.. ..##.. ..##.. ..##.. ######', '.####. ##..## ....## ....## ...##. ..##.. .##... ##.... ######', '.####. ##..## ....## ....## ..###. ....## ....## ##..## .####.', '....## ...### ..#### .##.## ##..## ###### ....## ....## ....##', '###### ##.... ##.... #####. ....## ....## ....## ##..## .####.', '.####. ##..## ##.... ##.... #####. ##..## ##..## ##..## .####.', '###### ....## ....## ...##. ...##. ..##.. ..##.. .##... .##...', '.####. ##..## ##..## ##..## .####. ##..## ##..## ##..## .####.', '.####. ##..## ##..## ##..## .##### ....## ....## ##..## .####.'].map((r, k) => [k, r.split(' ')]));
""")
    r("'clamp(76px,8vw,100px)' : 'clamp(34px,3.4vw,46px)'", "'clamp(76px,8vw,100px)' : 'clamp(40px,3.8vw,54px)'")
    assert 'phaseEl' not in s and s.count('clockEl') == 4, (s.count('phaseEl'), s.count('clockEl'))
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('act and episode in')

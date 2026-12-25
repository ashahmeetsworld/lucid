# two picture faults in cliff country (25 Dec 2026). python3 weldX.py <in.html> <out.html>
# 1. GROUND FIX X: after loading a save the ground can be a blank for a moment while it is painted (lagfix2b's HOLD). The cliffs' own ground pieces (K39.cv) were
#    built on top of that blank and kept, so a flat dark block stayed for good at the foot of ep 9's stair. A piece built on a blank is no longer kept.
# 2. CLOUD FIX X: the first cloud in the valley view's picture runs off its left side, so it had a straight cut edge. It is rounded off once, with the same dither.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'GROUND FIX X' not in s
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("BLANK.width = BLANK.height = 256;", "BLANK.width = BLANK.height = 256; BLANK.blank = 1;")
rep("if (holes) { const u = document.createElement('canvas'); u.width = u.height = 256; const q = u.getContext('2d'); q.drawImage(w0(ci, cj, m), 0, 0); q.drawImage(c, 0, 0); c = u; }\n    K39.cv.set(k, c);",
    "/* GROUND FIX X */ if (holes) { const u = document.createElement('canvas'); u.width = u.height = 256; const q = u.getContext('2d'), under = w0(ci, cj, m); q.drawImage(under, 0, 0); q.drawImage(c, 0, 0); c = u; if (under.blank) return c; }\n    K39.cv.set(k, c);")
rep("  if (!FS8.sh) { const c = FS8.sh = document.createElement('canvas');", """  if (!FS8.cl) { const c = FS8.cl = document.createElement('canvas'); c.width = FI8[4].width; c.height = FI8[4].height; const u = c.getContext('2d'); u.drawImage(FI8[4], 0, 0);   // CLOUD FIX X
    const I = u.getImageData(0, 0, 13, c.height), d = I.data; for (let x = 0; x < 13; x++) { let y0 = 99, y1 = -1; for (let y = 0; y < c.height; y++) if (d[(y * 13 + x) * 4 + 3]) { y0 = Math.min(y0, y); y1 = y; } if (y1 < 0) continue;
      const m = 38.5, r = 9.5 * Math.sqrt(1 - Math.pow((12 - x) / 12.5, 2)) - .5; for (let y = y0; y <= y1; y++) { const e = Math.abs(y - m) - r; if (e > 1 || e > -1.2 && (x + y) % 2) d[(y * 13 + x) * 4 + 3] = 0; } } u.putImageData(I, 0, 0); }
  if (!FS8.sh) { const c = FS8.sh = document.createElement('canvas');""")
rep("u.drawImage(FI8[4], 0, 0); u.globalCompositeOperation = 'source-in'; u.fillStyle = '#1a2a44';", "u.drawImage(FS8.cl, 0, 0); u.globalCompositeOperation = 'source-in'; u.fillStyle = '#1a2a44';")
rep("const C = FI8[4], cw = C.width, sx", "const C = FS8.cl, cw = C.width, sx")
open(sys.argv[2], 'w', encoding='utf-8').write(s)

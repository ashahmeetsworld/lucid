// ks11.js: daylight that moves (25 Dec, first small step on "day scenes could use a lift in ambience and vibe").
// By day the open country was lit evenly from edge to edge. Now clouds go over: soft cool shade slides across the fields with warm sun in the gaps between, all outlands, every day.
// Same colours as before, only a little deeper in the shade and a little warmer in the sun. One stored picture, drawn at most eight times a frame. The cliff country keeps its own light.
// The morning after he's gone, Grandma's valley gets the shade and not the sun.
const SUN93 = {sh: null, li: null};
function make93() { const a = cv83(640, 480), b = cv83(640, 480), P = [[90, 80, 118, 58], [250, 300, 132, 62], [420, 110, 104, 52], [560, 390, 122, 60]], Q = [[255, 90, 92, 44], [85, 285, 96, 46], [420, 310, 88, 42], [600, 180, 90, 44]]; a[1].fillStyle = '#fff'; a[1].fillRect(0, 0, 640, 480);   // multiplied in, so shaded grass stays green instead of going grey
  for (const ox of [-640, 0, 640]) for (const oy of [-480, 0, 480]) { P.forEach(([x, y, w, h], i) => { for (let j = 0; j < 6; j++) pool83(a[1], x + ox + (hash85(i, j) - .5) * w * 1.7, y + oy + (hash85(j, i + 4) - .5) * h * 1.5, w, h, '34,92,150', .13); });
    Q.forEach(([x, y, w, h], i) => { for (let j = 0; j < 4; j++) pool83(b[1], x + ox + (hash85(i + 9, j) - .5) * w * 1.6, y + oy + (hash85(j + 9, i) - .5) * h * 1.5, w, h, '255,196,40', .075); }); }
  SUN93.sh = a[0]; SUN93.li = b[0]; }
const sun93 = n => scene !== 'wild' || TITLE || hour < 6.3 || hour > 18.2 ? 0 : Math.min(1, Math.max(0, (.45 - n) / .3)) * Math.min(1, Math.max(0, (hero.y - 1990) / 140)) * (1 - S84.m);
cloud85 = function () {};                                                                     // the ranch's own thin shade is part of this now
{ const dw0 = drawWorld; drawWorld = function (a, b, t, n, cx, cy) { dw0(a, b, t, n, cx, cy); const k = sun93(n); if (k < .02) return; if (!SUN93.sh) make93();
    const T = anim, ox = -((((Math.round(cx) - T * 11) % 640) + 640) % 640), oy = -((((Math.round(cy) - T * 3.5) % 480) + 480) % 480), quiet = story.dogGone && hero.x < 2450 && hero.y > 2820;
    const lay = (im, al) => { g.globalAlpha = al; for (const p of [0, 640]) for (const q of [0, 480]) if (ox + p < W && oy + q < H) g.drawImage(im, Math.round(ox + p), Math.round(oy + q)); };
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; lay(SUN93.sh, k); g.globalCompositeOperation = 'source-over'; if (!quiet) { g.globalCompositeOperation = 'lighter'; lay(SUN93.li, k); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = 1; }; }

// folk-draw.js · draws one person from a people-kit sheet (cells 24x34, feet on the bottom row, side views face left), lit like every other
// sprite at night. Paste after drawFolk's last wrapper. K = Image, col/row = cell, flip = true when he faces right.
const FK_CV = document.createElement('canvas'), FK_G = FK_CV.getContext('2d', {willReadFrequently: true}); FK_CV.width = 26; FK_CV.height = 36; FK_G.imageSmoothingEnabled = false;
const FK_LIT = new Map();
function folkKit(K, col, row, f, a, b, t, flip) {
  const x = Math.round(f.x), y = Math.round(f.y) - (f.hop > 0 ? Math.round(Math.sin(f.hop / .2 * Math.PI) * 2) : 0), n = a === 'in' ? 0 : NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 1, Math.round(f.y) + 1, 7, 2, 0, 0, 7); g.fill();
  const W = n > .05 ? n18Warmth(x, y, n) : null, key = [K.src.length, col, row, flip ? 1 : 0, Math.round(n * 20), ...(W || []).filter(l => l[2] > .02).map(l => (l[0] < x ? 'l' : 'r') + Math.round(l[2] * 10)).sort()].join();
  let c = FK_LIT.get(key);
  if (!c) { FK_G.clearRect(0, 0, 26, 36); FK_G.save(); if (flip) { FK_G.translate(24, 0); FK_G.scale(-1, 1); FK_G.drawImage(K, col * 24, row * 34, 24, 34, 0, 1, 24, 34); } else FK_G.drawImage(K, col * 24, row * 34, 24, 34, 1, 1, 24, 34); FK_G.restore();
    if (n > .05) rampSprite(FK_G, 26, 36, Math.min(1, n * 1.05), W, x);
    c = document.createElement('canvas'); c.width = 26; c.height = 36; c.getContext('2d').drawImage(FK_CV, 0, 0); if (FK_LIT.size > 900) FK_LIT.clear(); FK_LIT.set(key, c); }
  g.drawImage(c, x - 12, y - 34);
}

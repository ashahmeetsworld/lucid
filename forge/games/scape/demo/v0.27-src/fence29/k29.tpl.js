// ===== k29.js · v0.27.7 · the ranch fence (his 12 Dec ask: the two tracks are the only ways in or out, no invisible walls) =====
// A post-and-rail fence in the ranch gate's own palette (one layer per look, drawn y-sorted with everyone), plus the ground it closes:
// behind the house (north), the west side down to the side gate, the east side down into the trees, and under the vegetable patch.
// The thick woods (bottom row, east) are solid where you can't see a way through. Art: /tmp/fence/gen.py (copy in v0.27-src/fence29/).
const FENCE29 = __FENCE__;
const fence29Img = {}; for (const L in FENCE29.img) { const im = new Image(); im.src = FENCE29.img[L]; fence29Img[L] = im; }
const FENCE29_BLOCK = [[0, 0, 416, 20], [0, 20, 12, 248], [466, 24, 480, 300], [446, 150, 480, 300], [224, 284, 384, 300], [40, 276, 224, 300], [384, 276, 470, 300]];
const fence29Block = (px, py) => FENCE29_BLOCK.some(([a, b, c, d]) => px >= a && px <= c && py >= b && py <= d);
{ const lb = liveBlock; liveBlock = function (px, py) { if (scene === 'out' && fence29Block(px, py)) return true; return lb(px, py); }; }
{ const li = liveItems; liveItems = function () { const r = li(); if (scene === 'out') for (const [x, y, w, h, fy] of FENCE29.items) r.push({y: fy, d: (a, b, t) => layer(fence29Img, a, b, t, im => g.drawImage(im, x, y, w, h, x, y, w, h))}); return r; }; }
window.__k29 = {ev: s => eval(s)};

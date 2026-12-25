
// ks10.js: days 2 and 3 with every word hidden (25 Dec). He already leads the way with no words on the jam errand, up to the haven and west on day 3; on four walks nothing did.
// Same habit there: he trots ahead, looks back, waits. Up to the bread stall and back out, home from the stones, home from the shed, down to the dam for the swim.
// If the boy strays off the way he just walks with him again, no barking. The dam scene and the night after it are untouched: this ends on the bank.
const RT92 = {stall: polyOf([[318, 588], [330, 408], [402, 366], [492, 360]]), town: polyOf([[492, 360], [402, 366], [330, 408], [320, 586]]), loaf: polyOf([[912, 2864], [1016, 3024]]),
  south: polyOf([[912, 2864], [930, 2935], [1032, 3040], [1064, 3064], [1064, 3120], [1088, 3160], [1288, 3352], [1344, 3424]]), stones: polyOf([[2664, 2696], [2368, 2864], [2110, 2932], [1950, 2992], [1328, 3112], [1320, 3176], [1344, 3424]]),
  shed: polyOf([[352, 3640], [610, 3680], [650, 3686], [720, 3716], [784, 3726], [880, 3722], [906, 3728]]), yard: polyOf([[258, 198], [294, 174], [348, 156], [354, 150], [366, 120], [366, 108], [390, 84], [420, 66], [426, 60], [438, 42], [446, 26]]), dusk: polyOf([[262, 3978], [300, 3975], [330, 3962], [380, 3950], [500, 3906], [612, 3868], [660, 3850], [780, 3780], [880, 3726], [906, 3728]]), dam: polyOf([[1360, 3432], [1400, 3440], [1560, 3424], [1664, 3410]])};
const LD92 = {tag: '', wait: false, bk: 0};
function way92() { const S = story; if (!dogC.on || dogC.dead || S.dogGone || cut || convo || pending || chase.on || S.chasing || stick.on || dam.swim || TITLE) return '';
  if (S.day === 1 && S.jamDone && !S.glimmer) return scene === 'wild' ? 'dusk' : '';   // the end of day 1: the same way home, before dark
  if (S.day === 2 && S.eggs) { if (scene === 'haven') return S.haven1 ? S.dungeon1Done ? '' : 'town' : 'stall';
    if (scene === 'wild' && S.haven1) return S.dungeon1Done ? S.home2 ? '' : 'stones' : S.chased ? '' : items.has('loaf01') ? 'loaf' : 'south'; return ''; }
  if (S.day === 3 && scene === 'wild' && d3s31() === 2) return D3C.rollT >= 0 || D3C.joke > 0 ? '' : 'shed';
  if (S.day === 3 && S.d3talk && !S.ambush) return scene === 'out' ? 'yard' : scene === 'wild' ? 'dam' : ''; return ''; }
{ const o0 = dogOwn13; dogOwn13 = function (dt, hd) { if (o0(dt, hd)) return true; const w = way92(), D = LD92; if (!w) { D.tag = ''; return false; }
    const R = RT92[w], hp = polyProj(R, hero.x, hero.y), ds = polyProj(R, dogC.x, dogC.y); if (hp.d > 90 || hd > 150) { D.tag = ''; return false; }   // off exploring: he comes along
    if (D.tag !== w) { D.tag = w; D.wait = false; D.bk = 0; } D.bk += dt; lead.bang = Math.max(0, lead.bang - dt); dogC.st = 'lead';
    const far = ds.s - hp.s, end = R.L - 2; if (ds.d < 14 && (far > (D.wait ? 46 : 84) || ds.s >= end - 6)) { D.wait = true; dogC.moving = false; dogC.face = hero.x > dogC.x ? 1 : -1; if (D.bk > 4.5 && hd > 40) { D.bk = 0; woof(); } return true; }
    D.wait = false; const [x, y] = polyPt(R, ds.d < 14 ? Math.min(end, ds.s + 16) : Math.min(end, Math.max(ds.s, hp.s + 20))); dogMove(x, y, keys.run && hero.moving ? 128 : far < 30 ? 96 : 78, dt); return true; }; }
// and the glint on what those walks end at: the man at the car who's waiting on his loaf, the oil on the grocer's counter, and the way in to bed
{ const a0 = at88; at88 = function () { const P = a0(), S = story, s = S.s17 ? S17() : null; if (!s || S.dogGone) return P;
    if (scene === 'wild' && items.has('loaf01')) P.push(over88(scavF)); if (scene === 'wild' && d3s31() === 1 && !s.oil1 && !items.has('oil01') && lamp1St() === 'hand') P.push(over88(grocer));
    if (scene === 'out' && sleepOK13() && !lamp1Bed()) P.push([207, 100]); return P; }; }

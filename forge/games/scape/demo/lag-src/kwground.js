// ===== LAG FIX 5 · KINDLEWICK'S GROUND, STORED (ranch thread, 25 Dec) =====
// The whole town's ground (1400 x 1560, day and night) was painted pixel by pixel the first time it came into view in a session: one freeze of about 4 seconds.
// The finished pictures now sit in the build, lossless, taken from the same code (kwground/grab.js). They unpack off the main thread while the title shows. The lines of the river's banks come with them (twGround used to leave them behind). If they
// aren't ready, the old painting still runs. Anyone who changes the town's streets or houses must take the pictures again; KWB.stamp guards that.
const KWB = {day: null, night: null, stamp: '__STAMP__', banks: __BANKS__};
for (const k of ['day', 'night']) { const im = new Image(); im.src = 'data:image/webp;base64,' + document.getElementById('kwb-' + k).textContent.trim(); im.decode().then(() => { KWB[k] = im; }).catch(() => {}); }
const kwbStamp = () => [KWV.x0, KWV.y0, KWV.x1, KWV.y1, KWV_INF.length, KWV_BLD.length, KWV_PAVE.length, KWV_BLD.reduce((a, b) => a + b.x * 3 + b.y * 7 + b.L + b.R + b.D, 0) | 0].join(',');
{ const b0 = kwvGroundBuild; kwvGroundBuild = function () { kwvInfill(); kwvPrep();
    if (!KWB.day || !KWB.night || KWB.stamp !== kwbStamp()) { KWB.slow = (KWB.slow || 0) + 1; return b0.apply(this, arguments); }
    const mk = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; };
    KWV_GCV = mk(KWB.day); KWV_GCV.night = mk(KWB.night); KWV_GCV.k53 = 1; KWV_GCV.tw = 1; TWG.up = KWB.banks.up; TWG.lo = KWB.banks.lo; twTrees(); }; }

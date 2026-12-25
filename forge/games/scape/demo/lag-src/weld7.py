# LAG FIX 7 (ranch thread, 25 Dec 2026): the first frame after loading or walking outside. python3 weld7.py <in.html> <out.html> [ver]
# Same answers, cheaper order: iw31Fix looks at the grid before the land; the crowd sweep looks at positions before the story; the wall's
# light copies (init53) are painted a piece at a time behind the title instead of all on the first frame outdoors.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX 7 ' not in s
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
sub("    if (koAt(x, y) || pgAt(x, y) || inHole(x, y)) continue;\n    if (!(wlForest(",
    "    { const i = (y >> 2) * CGW + (x >> 2); if (!(WL_CG[i] && !solid[i] || WL_CG[i - 1] && !solid[i - 1] || WL_CG[i - CGW] && !solid[i - CGW] || WL_CG[i - CGW - 1] && !solid[i - CGW - 1])) continue; }   // LAG FIX 7 : nothing here to clear\n"
    "    if (koAt(x, y) || pgAt(x, y) || inHole(x, y)) continue;\n    if (!(wlForest(")
sub("const bad = p => FOLK.some(o => o !== f && o.scene === 'wild' && Math.abs(o.x - p[0]) < 16 && Math.abs(o.y - p[1]) < 12)",
    "const bad = p => FOLK.some(o => Math.abs(o.x - p[0]) < 16 && Math.abs(o.y - p[1]) < 12 && o !== f && o.scene === 'wild')")
sub("for (const k of ['wall53', 'slip53', 'cart53']) { const day = cv(C53.img[k])",
    "for (const k of ['wall53', 'slip53', 'cart53']) { if (C53.pre && C53.pre[k] && C53.pre[k].night) { C53.S[k] = C53.pre[k]; continue; } const day = cv(C53.img[k])")
sub("{ const st = story13After; story13After = function (dt) { st(dt); if (scene === 'wild' || scene === 'haven') { init53();",
    """{ C53.pre = {}; const jobs = []; const go = () => { if (C53.ready) return; if (!C53.loaded) return void setTimeout(go, 300);
    if (!jobs.length) for (const k of ['wall53', 'slip53', 'cart53']) { let id; jobs.push(() => { const im = C53.img[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0); id = x.getImageData(0, 0, c.width, c.height); C53.pre[k] = {day: c, glow: C53.img[k + '_glow']}; }); for (const m of STATES) if (m !== 'day') jobs.push(() => { C53.pre[k][m] = toCanvas(wlGrade(id, m, true)); }); }
    const f = jobs.shift(); f(); if (jobs.length) setTimeout(go, 40); }; setTimeout(go, 300); }
{ const st = story13After; story13After = function (dt) { st(dt); if (scene === 'wild' || scene === 'haven') { init53();""")
sub("{ const ve1 = v17Every; v17Every = function (dt) { iw31Fix(); return ve1(dt); }; }",
    "{ const ve1 = v17Every; v17Every = function (dt) { iw31Fix(); return ve1(dt); }; }\n{ const q = setInterval(() => { if (IW31.done) return clearInterval(q); if (typeof WL_READY !== 'undefined' && WL_READY && document.readyState === 'complete' && TITLE) { iw31Fix(); clearInterval(q); } }, 200); }   // behind the title: same land from all 65 starts")
open(sys.argv[2], 'w', encoding='utf-8').write(s)

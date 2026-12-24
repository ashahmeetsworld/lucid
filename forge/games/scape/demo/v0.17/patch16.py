# v0.16 patches (one style): v16.js redefines the ground, the road classes, the paving and the old gate; the v0.15 ones are renamed
# out of the way here, the fence loop is handed to v16Fences(), the atlas grows a v16 strip, and painted shadows replace the blobs.
import re as _re16
def rep_first(a, b, n=2):
    global js
    c = js.count(a); assert c == n, f'anchor x{c}: {a[:90]!r}'
    js = js.replace(a, b, 1)
rep_first('function wlClass(x, y, segs) {', 'function wlClass15(x, y, segs) {')
rep_first('function wlChunkDay(ci, cj) {', 'function wlChunkDay15(ci, cj) {')
rep_first('function cityFlag(x, y) {', 'function cityFlag15(x, y) {')
rep_first('function drawGate(a, b, t) {', 'function drawGate15(a, b, t) {')
m = _re16.search(r"  // fences: a post every 12 px, rails between; the gaps stay open\n.*?(?=  // hedgerows\n)", js, _re16.S); assert m
rep(m.group(0), "  v16Fences();   // v0.16: every fence run in 3/4 (v16.js)\n")
rep("const idx = A.wspr.idx; const extraH = 130 + V15_ATLAS_H,", "const idx = A.wspr.idx; const extraH = 180 + V15_ATLAS_H + V16_ATLAS_H + 8,")
rep("  Object.assign(WL_IDX, v15Paint(x_, 0, base.height + 172, Wd));\n",
    "  Object.assign(WL_IDX, v15Paint(x_, 0, base.height + 172, Wd));\n  Object.assign(WL_IDX, v16Paint(x_, 0, base.height + 172 + V15_ATLAS_H + 4, Wd)); v16Alias();   // v0.16: 3/4 fences, gates, pickets; old flat props aliased\n")
rep("  for (const o of vis) { const s = o.I.s; if (o.tag === 'grass'", "  for (const o of vis) { const s = o.I.s; if (o.I.noSh) continue; if (o.tag === 'grass'")
rep("Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(wlHooks()));",
    "Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(wlHooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v16Hooks()));")
rep("  v15Recolour(x_);", "  v15Recolour(x_); v16Recolour(x_);")
print('patch16 ok')

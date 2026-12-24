# v0.17 patches (the Climb + Act 1 rebuild). Every anchor must match exactly once (rep), as before.
# ---- the world: brook, highway class, cliffs in the ground, step colours, trees, keep-outs, blocking, region names
rep("  for (const [P, hw] of [[WL_CREEK, WL_CREEK_HW], [WL_RIVER, 20]]) {", "  for (const [P, hw] of [[WL_CREEK, WL_CREEK_HW], [WL_RIVER, 20], [WL_BROOK, 11]]) {")
rep("""  let road = 99, water = 99;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { if (d < water) water = d; } else if (d < road) road = d; }""",
    """  let road = 99, water = 99, rk = null;
  if (x > 7600 && y < V17_SEA(x)) return 2;                                                   // v0.17: the sea, along the top of the plateau
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { if (d < water) water = d; } else if (d < road) { road = d; rk = s.k; } }""")
rep("""  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = 1 +""",
    """  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return rk === 'hwy' ? 11 : 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = 1 +""")
rep("  const rsegs = segs.filter(s => s.k === 'road' || s.k === 'track');\n  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {\n    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;\n    if (c === 5) { d[o + 3] = 0; continue; }",
    "  const rsegs = segs.filter(s => s.k === 'road' || s.k === 'track'), CL17 = V17_ON ? v17CliffsNear(x0 - 2, y0 - 2, x0 + S_ + 2, y0 + S_ + 2) : [];\n  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {\n    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;\n    if (c === 5) { d[o + 3] = 0; continue; }")
rep("      const pal = wlPal16(t), deep = false;", "      const pal = V17_ON ? v17Pal(x, y, t) : wlPal16(t), deep = false;")
rep("      const sp = sprig16(x, y); if (sp) col = sp === 1 ? (deep ? pal[2] : pal[1]) : pal[2];", "      const sp = sprig16(x, y); if (sp) col = sp === 1 ? (deep ? pal[2] : pal[1]) : pal[2]; if (sp && V17_ON) col = v17Sprig(x, y, v17Lv(x, y), col, pal);")
rep("      const hard = q => q === 1 || q === 9 || q === 10;", "      const hard = q => q === 1 || q === 9 || q === 10 || q === 11;")
rep("""    } else if (c === 3) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : WL_SOIL[1];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3]; }""",
    """    } else if (c === 11) { col = v17Hwy(x, y, C, i, j, V17_ON ? v17Pal(x, y, t) : wlPal16(t));
    } else if (c === 3) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : WL_SOIL[1];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3]; }""")
rep("""    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- fences in 3/4""", """    if (CL17.length) col = v17Ground(x, y, col, CL17);
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- fences in 3/4""")
rep("  if (x > 3300 && x < 6200 && y < 1640) f += .12; if (x > 4300 && y > 1640 && y < 3300) f += .1;                      // behind the old fences\n  return f - th;",
    "  if (x > 3300 && x < 6200 && y < 1640) f += .12; if (x > 4300 && y > 1640 && y < 3300) f += .1;                      // behind the old fences\n  if (V17_ON) f -= v17Forest(x, y);\n  return f - th;")
rep("function wlTreeKind(t, x, y) {\n", "function wlTreeKind(t, x, y) {\n  const k17 = V17_ON && v17TreeKind(x, y); if (k17 && WL_IDX[k17]) return k17;\n")
rep("function wlGen() {\n", "function wlGen() {\n  v17KeepOut();\n")
rep("  if (px < 0 || py < 0 || px >= WL.w || py >= WL.h) return true;\n  if (WL_CG[(py >> 2) * CGW + (px >> 2)]) return true;\n  if (!story.called && px > OLDGATE[0] - 28",
    "  if (px < 0 || py < 0 || px >= WL.w || py >= WL.h) return true;\n  if (WL_CG[(py >> 2) * CGW + (px >> 2)]) return true;\n  if (V17_ON && v17Block(px, py)) return true;\n  if (typeof v17GateBlock === 'function' && v17GateBlock(px, py)) return true;\n  if (!story.chased && px > OLDGATE[0] - 28")
rep("function wlRegion(x, y) {\n", "function wlRegion(x, y) {\n  const r17 = V17_ON ? v17Region(x, y) : null; if (r17) return r17;\n")
rep("  return t < 1.3 ? 'The paddocks' : t < 2.6 ? 'Long grass country' : t < 3.5 ? 'The east woods' : 'The old country';",
    "  const lv = v17Lv(x, y); return ['The Low Plains', x > 3300 ? 'The Hollow' : 'The Cherry Terraces', 'Pond Country', x > 7300 ? 'The Orchard Step' : 'The Heath', 'The High Plateau', 'The sea edge'][lv];")
rep("const idx = A.wspr.idx; const extraH = 180 + V15_ATLAS_H + V16_ATLAS_H + 8,", "const idx = A.wspr.idx; const extraH = 180 + V15_ATLAS_H + V16_ATLAS_H + 8 + V17_ATLAS_H + 4,")
rep("  Object.assign(WL_IDX, v16Paint(x_, 0, base.height + 172 + V15_ATLAS_H + 4, Wd)); v16Alias();",
    "  Object.assign(WL_IDX, v16Paint(x_, 0, base.height + 172 + V15_ATLAS_H + 4, Wd)); v16Alias();\n  Object.assign(WL_IDX, v17Paint(x_, 0, base.height + 172 + V15_ATLAS_H + V16_ATLAS_H + 8, Wd));   // v0.17: the ruins kit, blossom, the bus, the shed")
print('patch17 world ok')
# ---- the story hooks
rep("  if (id === 'h2done') S.h2done = true;\n}", "  if (id === 'h2done') S.h2done = true;\n  beat17(id);\n}")
rep("function newGame13() { ix13New(); chores14New();", "function newGame13() { v17New(); ix13New(); chores14New();")
rep("function loadGame13() { ix13Load();", "function loadGame13() { v17Load(); ix13Load();")
rep("function questText() {\n  const S = story;\n  if (!S.dogGone) {", "function questText13() {\n  const S = story;\n  if (!S.dogGone) {")
rep("  roadSay(); ix13Step();\n}", "  roadSay(); ix13Step(); v17Step(dt);\n}")
rep("  if (S.day >= 3 && S.d3talk && !S.dogGone && !S.ambush && dogC.on && dam.n >= 2 && !dam.swim && !cut && !convo && Math.hypot(hero.x - DAM.x, hero.y - DAM.y) < 220) ambStart();\n", "")
rep("  if (scene === 'dungeon') { spirits = spiritsD1; FIRE_ = DG_.fire; }\n}", "  if (scene === 'dungeon') { spirits = spiritsD1; FIRE_ = DG_.fire; }\n  sceneEntered17(from);\n}")
rep("  if (uiOpen()) return true;\n", "  if (uiOpen() || v17UiStep(rdt)) return true;\n  if (v17Frozen(dt)) return true;\n")
rep("function items13(out, a, b, t) {\n", "function items13(out, a, b, t) {\n  v17OutItems(out, a, b, t);\n")
rep("  wlLiveItems(items, a, b, t, n); if (scene === 'ambush') ambItems(items); else ix13Items(items);", "  wlLiveItems(items, a, b, t, n); if (scene === 'ambush') ambItems(items); else ix13Items(items); v17WildItems(items, a, b, t, n); v17CrossItems(items);")
rep("  wlCityLights(n, cx, cy);\n  if (lead.bang > 0", "  wlCityLights(n, cx, cy);\n  v17Over(n, cx, cy);\n  if (lead.bang > 0")
m = re.search(r"    \{at: 10\.6, fn: \(\) => \{ dogC\.dead = false; hero\.inv = 0; hearts = HMAX; FIRE_ = DG_\.fire; spirits = spiritsD1; beat\('dogGone'\);.*?\n  \]\);\n\}", js, re.S); assert m
rep(m.group(0), """    {at: 10.6, fn: () => { dogC.dead = false; hero.inv = 0; hearts = HMAX; carryStart(); questSync(); }},
    {at: 10.7, dur: 1.8, during: k => { blackout = 1 - k; }},
    {at: 12.6, fn: () => { blackout = 0; vignette = .3; document.body.classList.remove('carding'); }},
  ]);
}""")
rep("    const k = (ix && iy) ? .7071 : 1, sp = (keys.run ? 72 : 44) * dt;", "    const k = (ix && iy) ? .7071 : 1, sp = (CARRY.on ? 21 : keys.run ? 72 : 44) * dt;")
rep("  if (talk.on || convo || cut) return null; const q = interactNear(); if (!q) return null;", "  if (talk.on || convo || cut || CARRY.on || CH17) return null; const q = interactNear(); if (!q) return null;")
rep("  if (FIGHTSC.has(scene)) drawHUD(); else if", "  if (FIGHTSC.has(scene) || v17Hud()) drawHUD(); else if")
rep("when: () => !story.ranger && story.called,\n  act() { say2([['ranger', 'Easy. I heard you coming a mile off.']", "when: () => false,\n  act() { say2([['ranger', 'Easy. I heard you coming a mile off.']")
rep("tip('pass', 'In a fight, press <b>E</b> mid-combo: the Ranger finishes it', 5);", "kcHint17('pass');")
rep("  if (scene === 'wild' && story.called && !story.ranger) out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawRangerSitting(a, b, t)});", "")
rep("label: () => story.called ? 'to go through' : 'to look', badge: [FK.gate[0], FK.gate[1] - 30], when: () => !story.called,\n  act: lineTo('gatep', 'An old gate, wired shut, a sign hung on it with no words left. The wire is newer than the gate.')",
    "label: 'to look', badge: [FK.gate[0], FK.gate[1] - 30], when: () => true,\n  act: () => story.chased ? say2([['boy', 'The old gate. The wire on it has snapped, and it hangs open now.']]) : say2([['gatep', 'An old gate, wired shut, a sign hung on it with no words left. The wire is newer than the gate.']])")
rep("  q.to === 'hear' ? () => story.ranger ? null : 'The dark door hums. You do not want to go in there alone.'\n  : q.to === 'sacral' ? () => !story.ranger ? 'The road east is long. You would rather not walk it alone.' : !story.d2room1 ? 'The Ranger shakes his head. \"That hum first. It\\'ll only follow us.\"' : null",
    "  q.to === 'hear' ? () => story.ranger && S17().humGo ? null : 'A dark door in the mound, bowls and flowers left at it. The hum comes out of it like breath.'\n  : q.to === 'sacral' ? () => v17SacralGate()")
print('patch17 story ok')
rep("  post(gx - 16);\n  if (!story.called) {", "  post(gx - 16);\n  if (!story.chased) {")

# ---- v0.17 rooms, the hall door, the witch's frame size, the v15 stop re-tone, the hooks
rep("ROOMS12.includes(scene)) drawRoom2(cx, cy);", "ROOMS12.includes(scene) || ROOMS17.includes(scene)) drawRoom2(cx, cy);")
rep("  const near = (D_.lights || []).map(([x, y, r, k]) => [x, y, k * .5 * fl", "  roomOver17(cx, cy);\n  const near = (D_.lights || []).map(([x, y, r, k]) => [x, y, k * .5 * fl")
rep("if (id === 'door') { talkOpen(", "if (id === 'door') { if (v17HallDoor()) return; talkOpen(")
rep("rcv.width = 28; rcv.height = 34;", "rcv.width = 40; rcv.height = 50;")
rep("for (const [road, s, side, k, off] of V15_PLAN) v15Stop(road, s, side, k, K15[k], off);",
    "for (const [road0, s0, side, k0, off] of V15_PLAN) { const [road, s, k] = v17Remap(road0, s0, k0); if (road) v15Stop(road, s, side, k, v17K15(k) || K15[k], off); }")
rep("Object.getOwnPropertyDescriptors(v16Hooks()));", "Object.getOwnPropertyDescriptors(v16Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v17Hooks()));")
print('patch17 rooms ok')
rep("function ambArena(x, y) { return ((x - AMB.x) / 124) ** 2 + ((y - AMB.y - 6) / 80) ** 2 < 1; }", "function ambArena(x, y) { const k = typeof ambShrink === 'function' ? ambShrink() : 1; return ((x - AMB.x) / (124 * k)) ** 2 + ((y - AMB.y - 6) / (80 * k)) ** 2 < 1; }")

# ---- v0.19 s2: the creek crossing under the cherry stair: the road runs square over the creek, the old crooked posts go (drawn now by v17CrossItems)
rep("[2680, 3600], [2622, 3500],\n    [2590, 3400], [2480, 3330],", "[2680, 3600], [2624, 3548], [2622, 3462],\n    [2596, 3404], [2592, 3352], [2540, 3330], [2480, 3318],")
rep("  for (let k = 0; k < 5; k++) { wlAdd('bpost', 2608 + k * 0, 3478 + k * 11); wlAdd('bpost', 2636, 3478 + k * 11); }\n", "")
print('patch17 s2 ok')

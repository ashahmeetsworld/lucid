# v0.15 patches on the assembled js (rep() checks each anchor matches exactly once)
# ---- one dog at night: the kennel dog is not there (no draw, no punch, Grandma doesn't step round him) while he sleeps by the fire
rep("      if (!hero.hitDone && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14) { hero.hitDone = true; dogS.sit = 1; dogS.wt = 1.2; }",
    "      if (!hero.hitDone && !story.hasDog && !story.dogGone && !story.dogFire && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14) { hero.hitDone = true; dogS.sit = 1; dogS.wt = 1.2; }")
rep("      || Math.hypot(dogS.x - nx, dogS.y - ny) < 12;\n    gran.dir = dir8(dx, dy);",
    "      || (!story.hasDog && !story.dogGone && !story.dogFire && Math.hypot(dogS.x - nx, dogS.y - ny) < 12);\n    gran.dir = dir8(dx, dy);")
# ---- v0.15: the roadside stops come alive (v15.js) and the stepping stones open after the map is built
rep("  pickItems(items_, a, b, t);\n  if (inv.quests.hen", "  pickItems(items_, a, b, t); v15Items(items_, a, b, t, n);\n  if (inv.quests.hen")
rep("  wlCritStep(dt); pickStep();", "  wlCritStep(dt); pickStep(); v15Step(dt);")
rep("wlBuildAtlas(a_, b_); wlGen(); wlCritters(); }", "wlBuildAtlas(a_, b_); wlGen(); wlCritters(); v15AfterGen(); }")
rep("Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(chores14Hooks()));", "Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(chores14Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v15Hooks()));")
rep("  g.globalAlpha = sal * (1 - n * .3) + .04; g.drawImage(wsh, 0, 0); g.globalAlpha = 1;\n  g.setTransform(1, 0, 0, 1, -cx, -cy);",
    "  g.globalAlpha = sal * (1 - n * .3) + .04; g.drawImage(wsh, 0, 0); g.globalAlpha = 1;\n  g.setTransform(1, 0, 0, 1, -cx, -cy); v15Pools(n, cx, cy);")
# ---- saves from before v0.15: broken things and look counters are kept by object number, and v0.15 adds objects to the map, so
# they are cleared once (the story itself is kept)
rep("function ixInit() { if (!story.broken || typeof story.broken !== 'object') story.broken = {}; if (!story.mem || typeof story.mem !== 'object') story.mem = {}; }",
    "function ixInit() { if (!story.broken || typeof story.broken !== 'object') story.broken = {}; if (!story.mem || typeof story.mem !== 'object') story.mem = {};\n  if (!story.mem.v15map) { story.broken = {}; for (const k in story.mem) if (/^l\\d+$/.test(k)) delete story.mem[k]; story.mem.v15map = 1; } }   // v0.15")

# v0.14 patches on the assembled js (rep() checks each anchor matches exactly once)
# ---- sound effects gone for real: the WebAudio blips are deleted; sfx is an empty object, so every `sfx.x && sfx.x()` is nothing
import re as _re14
m = _re14.search(r"// v0\.9\.1 · tiny WebAudio blips.*?get muted\(\) \{ return mute; \}, set muted\(v\) \{ mute = !!v; \} \}; \}\)\(\);", js, _re14.S); assert m
rep(m.group(0), "// v0.14: no sound effects (his call). Nothing here touches WebAudio; the calls that remain are guarded no-ops.\nconst sfx = {tick() {}, clink() {}, muted: true};")
assert 'AudioContext' not in js, 'WebAudio left'
# ---- one open world: the haven and the stones hand over with no fade
rep("function go(d) { if (pending) return; pending = d; }", "function go(d) { if (pending) return; if (seamGo(d)) return; pending = d; }")
rep("function camT() { const s = S();", "function camT() { if (SEAM[scene]) return seamCamT(); const s = S();")
rep("  if (scene === 'circle') drawCircle(a, b, t, n, cx, cy, nearRune);", "  if (scene === 'circle') seamDraw('circle', a, b, t, n, cx, cy, () => drawCircle(a, b, t, n, cx, cy, nearRune));")
rep("  else if (scene === 'haven') drawHaven(a, b, t, n, cx, cy);\n  else if (scene === 'wild' || scene === 'ambush')", "  else if (scene === 'haven') seamDraw('haven', a, b, t, n, cx, cy, () => drawHaven(a, b, t, n, cx, cy));\n  else if (scene === 'wild' || scene === 'ambush')")
rep("  layer(H_.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));", "  layer(H_.bg, a, b, t, im => g.drawImage(im, -cx, -cy)); seamFeather('haven', a, b, t, -cx, -cy);")
rep("  layer(C.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));\n  if (rune.bgK > 0) layerA(C.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));",
    "  layer(C.bg, a, b, t, im => g.drawImage(im, -cx, -cy));\n  if (rune.bgK > 0) layerA(C.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, -cx, -cy)); seamFeather('circle', a, b, t, -cx, -cy);")
rep("  if (CAT.blink > 0) { CAT.blink -= 1 / 60; }\n  g.setTransform(1, 0, 0, 1, 0, 0);\n  motes.forEach(m => {", "  if (CAT.blink > 0) { CAT.blink -= 1 / 60; }\n  worldMotes(n, cx, cy, .3); g.setTransform(1, 0, 0, 1, 0, 0);\n  if (0) motes.forEach(m => {")
rep("    g.setTransform(1, 0, 0, 1, 0, 0);\n    motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);",
    "    motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);   // v0.14: in the yard's own space")
rep("      g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });\n  } else {",
    "      g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });\n    g.setTransform(1, 0, 0, 1, 0, 0);\n  } else {")
# the circle's own motes: in its own space too
rep("  motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);\n    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });\n}\n// the fox by the dais",
    "  g.setTransform(1, 0, 0, 1, -cx, -cy); worldMotes(n, cx, cy, .3); g.setTransform(1, 0, 0, 1, 0, 0);\n}\n// the fox by the dais")
# wild pickups still show while the haven / stones scene draws the outlands round itself
rep("  for (const p of PICKS) { if (p.scene !== scene || !pickLive(p)) continue; if (Math.abs(p.x - hero.x) > 340 || Math.abs(p.y - hero.y) > 220) continue;",
    "  for (const p of PICKS) { if (p.scene !== (SEAM_SKIP ? 'wild' : scene) || !pickLive(p)) continue; if (!SEAM_SKIP && (Math.abs(p.x - hero.x) > 340 || Math.abs(p.y - hero.y) > 220)) continue;")
# ---- per frame: the dream depth, the followers' heading and trail, the haven folk seen from the road
rep("  storyAfter(wdt);\n  partsStep(wdt, rdt);", "  storyAfter(wdt);\n  dreamStep(rdt); f14Heading(dt); seamAnim(wdt);\n  partsStep(wdt, rdt);")
# ---- followers
rep("    let sp = followerSpot(p, i);\n    if (!sp) { p.moving = false; keepClear(p, i); return; }", "    return fol14Member(p, i, dt);   // v0.14 (follow14.js)\n    let sp = followerSpot(p, i);\n    if (!sp) { p.moving = false; keepClear(p, i); return; }")
rep("  if (hd > (dogLeading() ? 320 : 140)) { const sp = dogSpot();", "  if (hd > (dogLeading() ? 320 : 140) && (SCENES[scene].fight || !f14OnScreen(dogC.x, dogC.y))) { const sp = dogSpot();")
rep("    if (dogLead(dt, hd)) {} else {", "    if ((() => { const f0 = dogC.face, r = dogLead(dt, hd); if (r) { dogC.wantF = dogC.face; dogC.face = f0; } return r; })()) {} else if (fol14DogHeel(dt, hd)) {} else {")
rep("  // crossing to his other side: round his front (below his feet), never through his legs\n", "  if (!fight) return fol14DogMove(dt);   // v0.14: the smooth mover (follow14.js)\n  // crossing to his other side: round his front (below his feet), never through his legs\n")
rep("  if (dogC.st === 'sniff') return 5;", "  if (dogC.st === 'sniff') return 5;\n  if (dogC.st === 'sit') return 7;   // v0.14: lies down for a bit")
rep("if (typeof ix13Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(ix13Hooks()));",
    "if (typeof ix13Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(ix13Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v14Hooks()));")

# ---- day 1's chores teach the hands (chores14.js): the stuck crate, the feed, the rooster, the knotty round; keycap badges
rep("return scene === 'out' && (granBlock(px, py) ||", "return scene === 'out' && (granBlock(px, py) || roundBlock(px, py) ||")
rep("      if (!hero.hitDone && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14)", "      choreHit(P);\n      if (!hero.hitDone && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14)")
rep("  out.push({y: crate.y, d: (a, b, t) => {", "  for (const o of choreItems()) out.push(o);\n  out.push({y: crate.y, d: (a, b, t) => {")
rep("  dreamStep(rdt); f14Heading(dt); seamAnim(wdt);", "  dreamStep(rdt); f14Heading(dt); seamAnim(wdt); choresStep(wdt, rdt);")
rep("  moveLog.push(m); if (moveLog.length > 40) moveLog.shift();", "  moveLog.push(m); if (moveLog.length > 40) moveLog.shift(); cuUse(m === 'heavy' ? 'heavy' : 'punch');")
rep("hero.dodge = {t: 0, dur: .3, dx: ix / m, dy: iy / m}; hero.inv = Math.max(hero.inv || 0, .32); hero.trail = [];", "hero.dodge = {t: 0, dur: .3, dx: ix / m, dy: iy / m}; hero.inv = Math.max(hero.inv || 0, .32); hero.trail = []; cuUse('dodge');")
rep("sat.open = on; satEl.classList.toggle('on', on); if (on) {", "sat.open = on; satEl.classList.toggle('on', on); if (on) { cuUse('bag');")
rep("Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v14Hooks()));", "Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v14Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(chores14Hooks()));")

s=open('act.js').read()
def rep(a,b,n=1):
    global s; c=s.count(a); assert c==n,(c,a[:80]); s=s.replace(a,b)
rep("const press = pTap || (keys.punch && !pWas); pWas = !!keys.punch; pTap = false;","const press = IN.tap || (IN.punch && !IN.was); IN.was = !!IN.punch; IN.tap = false;")
rep("keys.punch","IN.punch",4)
rep("  hearts = Math.max(0, hearts - hitCost()); hero.inv = 1.0; hero.flash = .16; shakeT = Math.max(shakeT, .16); stats.hurt++;",
    "  hero.hearts = Math.max(0, hero.hearts - hitCost()); hero.inv = 1.0; hero.flash = .16; if (hero === units[lead]) shakeT = Math.max(shakeT, .16); stats.hurt++;")
rep("  const d = Math.hypot(hero.x - fromX, hero.y - fromY) || 1; hero.kx = (hero.x - fromX) / d * 150; hero.ky = (hero.y - fromY) / d * 110;\n  hero.punch = 0; hero.charge = null; hero.charged = false; hero.combo = 0; hero.comboT = 0; hero.dodge = null;",
    "  const d = Math.hypot(hero.x - fromX, hero.y - fromY) || 1, nf = hero.alt && hero.alt.on && hero.id === 'breaker';   // Beast mode: nothing makes him flinch\n  if (!nf) { hero.kx = (hero.x - fromX) / d * 150; hero.ky = (hero.y - fromY) / d * 110;\n  hero.punch = 0; hero.charge = null; hero.charged = false; hero.combo = 0; hero.comboT = 0; hero.dodge = null; hero.atk = null; hero.chg = null; }")
rep("  if (hearts === 0) { hero.down = .9; stats.deaths++; }","  if (hero.hearts === 0) { hero.down = 1; stats.deaths++; if (hero.alt) hero.alt.on = false; downed(hero); }")
rep("  const hx = hero.x, hy = hero.y;\n  stats.t","  let hx = hero.x, hy = hero.y;\n  stats.t")
rep("    if (s.state === 'rise') { s.t -= dt;","    hero = targetFor(s); hx = hero.x; hy = hero.y;\n    if (s.state === 'rise') { s.t -= dt;")
rep("  // the hero's hit lands on a spirit","  hero = BOY;\n  // the hero's hit lands on a spirit")
a=s.index("    const od = Math.hypot(o.x - hero.x, o.y - hero.y), E = o.from")
b=s.index("    else if (!hero.down) nearMiss(o, od, 7, false);\n")+len("    else if (!hero.down) nearMiss(o, od, 7, false);\n")
s=s[:a]+"    for (const u of units) { if (u.down || o.life <= 0) continue; hero = u;\n"+s[a:b]+"    }\n    hero = BOY;\n"+s[b:]
rep("    if (o.t > .6 && Math.hypot(o.x - hero.x, o.y - hero.y) < 10 && !hero.down) { o.taken = true;",
    "    const taker = o.t > .6 && units.find(u => !u.down && Math.hypot(o.x - u.x, o.y - u.y) < 10); if (taker) { o.taken = true; hero = taker;")
rep("hearts = Math.min(HMAX, hearts + 1); heartPulse = .6;","hero.hearts = Math.min(hero.hmax, hero.hearts + 1); if (hero === units[lead]) heartPulse = .6;")
rep("  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && mode === 'play') { mode = 'ending'; later(1.2, gameOver); } }\n","  hero = BOY;\n")
rep("const c = slip.cfg, can = mode === 'play' && !hero.down;","const c = slip.cfg, can = mode === 'play' && !BOY.down && units[lead] === BOY;")
rep("  if (slip.perfCd > 0) return; const c = slip.cfg;","  if (hero !== BOY || slip.perfCd > 0) return; const c = slip.cfg;")
rep("v = 200 * (1 - k) ** 1.4 + 26;","v = (200 * (1 - k) ** 1.4 + 26) * (hero.dodgeK || 1);")
rep("  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);\n  if (!ix && !iy) [ix, iy] = DIRV[hero.dir];",
    "  let ix = ix0 != null ? ix0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = ix0 != null ? iy0 : (keys.down ? 1 : 0) - (keys.up ? 1 : 0);\n  if (!ix && !iy) [ix, iy] = DIRV[hero.dir];")
rep("function startDodge() {","function startDodge(ix0, iy0) {")
rep("hero.combo = 0; hero.comboT = 0; }   // v0.9: a dodge cancels any attack","hero.combo = 0; hero.comboT = 0; }   // v0.9: a dodge cancels any attack\n  hero.atk = null; hero.chg = null;")
open('act2.js','w').write(s); print('ok')

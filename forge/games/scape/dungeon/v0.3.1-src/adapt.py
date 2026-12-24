import re,sys
s=open('act_raw.js').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)
def repre(pat,b):
    global s
    s2,c=re.subn(pat,b,s,flags=re.S)
    assert c==1,(c,pat[:80]); s=s2
rep("if (scene === 'dungeon') for (const s of spirits)","for (const s of spirits)")
rep("  else if (stats.hurt >= 2 && slip.meter >= .5) tip('slip', 'Hold <b>Q</b>: every spirit opens up');\n","")
rep("  if (hearts === 0) { hero.down = .9; stats.deaths++; }","  if (hearts === 0) { hero.down = .9; stats.deaths++; downAll(); }")
# hurt: elites and the boss hit for 2 at later waves
rep("hearts = Math.max(0, hearts - 1); hero.inv = 1.0;","hearts = Math.max(0, hearts - hitCost()); hero.inv = 1.0;")
# calm: float up and fade where it is (no fire to circle); sometimes drop a heart
repre(r"    if \(s\.state === 'calm'\) \{  .*?      continue; \}\n",
"""    if (s.state === 'calm') {                                                          // horde: it drifts up, warms and fades where it was calmed
      s.calmK = Math.min(1, s.calmK + dt * .8); s.z += (K.float + 16 - s.z) * Math.min(1, dt * 1.2);
      if (s.calmT > 0) { s.calmT -= dt; if (s.calmT <= 0 && !s.orbOut) { s.orbOut = true; dropFrom(s); } }
      s.fade = (s.fade || 0) + (s.calmK >= 1 ? dt : 0);
      continue; }
""")
rep("if (dist < K.notice && !hero.down) { s.state = 'notice';","if (!hero.down) { s.state = 'notice';")
rep("if (dist > K.notice * 1.9 || hero.down) { s.state = 'idle'; s.t = 0; }","if (hero.down) { s.state = 'idle'; s.t = 0; }")
# several attackers at once in later waves (Act 1 had exactly one)
rep("  if (atkTok && !['windup', 'attack', 'recover'].includes(atkTok.state)) { atkTok = null; tokCd = Math.max(tokCd, ENCOUNTERS.spiritWood.tokenGap); }",
    "  for (const t of [...toks]) if (!spirits.includes(t) || !['windup', 'attack', 'recover'].includes(t.state)) { toks.delete(t); tokCd = Math.max(tokCd, tokGap()); }")
rep("const free_ = !E || atkTok === s || (!atkTok && tokCd <= 0)","const free_ = !E || toks.has(s) || (toks.size < maxToks() && tokCd <= 0)")
rep("if (E) atkTok = s;","if (E) toks.add(s);")
rep("if (atkTok === s) { atkTok = null; tokCd = Math.max(tokCd, .3); }","if (toks.delete(s)) tokCd = Math.max(tokCd, .3);")
rep("if (atkTok === s) atkTok = null;","toks.delete(s);")
# the boss: a wider fan, and every third attack it calls two little ones up from the glyph ring
rep("const n = kind === 'fan' ? 3 : 1;","const n = kind === 'fan' ? (s.boss ? 7 : 3) : 1;")
rep("+ (k - (n - 1) / 2) * .38;","+ (k - (n - 1) / 2) * (n > 3 ? .27 : .38);")
rep("        if (s.t <= 0) { s.state = 'recover'; s.t = Math.max(E ? E.minRecover : 0, K.recover); s.vx *= .2; s.vy *= .2; }",
    "        if (s.t <= 0) { s.state = 'recover'; s.t = Math.max(E ? E.minRecover : 0, K.recover); s.vx *= .2; s.vy *= .2; if (s.boss && ++s.sum % 3 === 0) summon(s); }")
# shots leave the hall at its walls / columns
rep("!inClearing(o.x, o.y) && o.life < 3","!walkable(o.x, o.y) && o.life < 3.2")
# no tutorial text in dungeon mode (keycaps only); no story flags; down = run over
repre(r"  // first-time hints, when each move becomes relevant\n.*?  if \(hero\.down\) \{ hero\.down -= dt;.*?\n",
"  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && mode === 'play') { mode = 'ending'; later(1.2, gameOver); } }\n")
rep("const c = slip.cfg, can = !!SCENES[scene].dodge && !pending && !hero.down;","const c = slip.cfg, can = mode === 'play' && !hero.down;")
rep("  hint('counter', 'Dream counter. Punch!', 1.8);\n","")
s=re.sub(r"\n    tip\('heavy', [^\n]*\);","",s)
rep("\n    if (stats.rages >= 3 && slip.meter >= .5) tip('slip', 'Hold <b>Q</b>: every spirit opens up');","")
rep("\n    if (C) hint('calm', `${K.name} is calm.`, 2.4); }"," }")
rep("if (hero.dodge || pending || hero.down || (hero.dodgeCd || 0) > 0 || !SCENES[scene].dodge || hitstop > 0) return;","if (hero.dodge || mode !== 'play' || hero.down || (hero.dodgeCd || 0) > 0 || hitstop > 0) return;")
rep("  if (pending || hero.down) { hero.charge = null; return; }","  if (mode !== 'play' || hero.down) { hero.charge = null; return; }")
rep("if (s.state !== 'idle' && scene === 'dungeon') sfx.tick();","if (s.state !== 'idle') sfx.tick();")
# per-spirit calm table (elites / the boss carry their own)
rep("return E && E.rule === 'calm' ? [E, E.kinds[s.kind]] : [null, null]; };","return E && E.rule === 'calm' ? [E, s.C || E.kinds[s.kind]] : [null, null]; };")
# knockback: elites budge less, the boss barely; the boss shakes off a daze fast
rep("const push = pw => { s.vx = ddx / m * pw; s.vy = ddy / m * pw * .7; };","const push = pw => { pw *= s.boss ? .15 : s.elite ? .6 : 1; s.vx = ddx / m * pw; s.vy = ddy / m * pw * .7; };")
rep("const was = s.state === 'dazed' ? s.t : 0; s.state = 'dazed';","if (s.boss) t *= .4; const was = s.state === 'dazed' ? s.t : 0; s.state = 'dazed';")
# counter glow used Act 1's gradient glow
rep("glow(hero.x, hero.y - 12, 16, 'rgba(190,150,255,A)', .4 + .15 * Math.sin(p));","stepGlow(hero.x, hero.y - 12, 16, 10, '190,150,255', .3 + .1 * Math.sin(p));")
# bigger buffer for the boss sprite
rep("spc.width = 40; spc.height = 40;","spc.width = 64; spc.height = 64;")
rep("c.clearRect(0, 0, 40, 40);","c.clearRect(0, 0, 64, 64);")
rep("const PIPT = {","const PIPT = {boss: {o: '#d8c4ff', e: '#3a2c6e', g: '#ffffff'}, ")
# elites: a gold rim on the outline
rep("const outline = live && s.rflash > 0 ? '#ff2a4a' :","const outline = live && s.rflash > 0 ? '#ff2a4a' : s.elite && s.calmK <= 0 ? '#f2b45a' :")
open('act.js','w').write(s)
print('ok')
s=open('act.js').read()
def rep2(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep2("hearts = Math.min(HMAX, hearts + 2)","hearts = Math.min(HMAX, hearts + 1)")
rep2("    const K = s.K, [E, C] = calmCfg(s); s.bob +=","    if (s.state === 'rise') { s.t -= dt; s.bob += dt * 4; const k = 1 - Math.max(0, s.t) / .9; s.z = s.K.float * k - (s.rise ? 6 * (1 - k) : 0); s.ra = k;\n      if (s.t <= 0) { s.state = 'notice'; s.alert = .55; s.cd = .5 + Math.random(); s.ra = 1; } continue; }\n    const K = s.K, [E, C] = calmCfg(s); s.bob +=")
open('act.js','w').write(s); print('ok2')

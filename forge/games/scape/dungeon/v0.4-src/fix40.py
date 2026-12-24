import sys
def rep(s,a,b,n=1):
    assert s.count(a)==n,(a[:70],s.count(a)); return s.replace(a,b)
c=open('crew.js').read(); p=open('post2.js').read(); a=open('act2.js').read(); h=open('/tmp/dg/src3/page.html').read()
# --- strike: tag-in kinds always land as open, fixed damage; the lead's target becomes the team's focus
c=rep(c,"  if (s.state === 'calm' || s.state === 'rise') return false;\n  const [E, C] = calmCfg(s), prev = hero; hero = u;",
"""  if (s.state === 'calm' || s.state === 'rise') return false;
  const TAGN = {tag: 2, tagfin: 3, bowl: 1, barge: 1}[kind]; if (TAGN) kind = kind === 'tagfin' ? 'fin' : 'light';
  if (isLead(u)) { focusS = s; focusT = 3; }
  const [E, C] = calmCfg(s), prev = hero; hero = u;""")
c=rep(c,"const open = s.openK > .4 || s.state === 'dazed' || slipOpen() || beast,","const open = s.openK > .4 || s.state === 'dazed' || slipOpen() || beast || !!TAGN,")
c=rep(c,"const n = isLead(u) ? (kind === 'light' || kind === 'arrow' ? 1 : 2) : 1;","const n = TAGN || (isLead(u) ? (kind === 'light' || kind === 'arrow' ? 1 : 2) : 1);")
# pinning shot
c=rep(c,"if (hit) { strike(o.from, hit, o.kind); arrows.splice(i, 1); continue; }","if (hit) { strike(o.from, hit, o.kind); if (o.pin) pinIt(o.from, hit); arrows.splice(i, 1); continue; }")
c=rep(c,"g.fillStyle = o.home ? '#ffce78'","g.fillStyle = o.gold || o.pin ? '#fff0c0' : o.home ? '#ffce78'")
# --- friends on their own: shared focus, melee clump, ranged long leash
old=c[c.index("  const t = nearestSpirit(u.x, u.y, 1e9);"):c.index("    // a spirit winding up close by")]
new='''  const t = focusTarget(u); A.hopCd = (A.hopCd || 0) - dt;
  let gx, gy, want;
  const L = units[lead], dl = hyp(u.x - L.x, u.y - L.y), i_ = units.indexOf(u);
  if (!t) { const a = i_ * 2.2 + 1, r = u.id === 'ranger' ? 34 : 20; gx = L.x + Math.cos(a) * r; gy = L.y + 8 + Math.sin(a) * r * .5; want = 8; }
  else { const d = hyp(t.x - u.x, (t.y - u.y) * 1.2), open = openLook(t) > .5;
    if (u.id === 'ranger') {                                                                // long leash: covers the fight from range, flanking your side
      if (d < 44 && A.hopCd <= 0 && !u.dodge && u.chg == null) { startHop(u); A.hopCd = rnd(1.8, 2.6); }
      const side = (i_ % 2 ? 1 : -1) * .75, ang = Math.atan2(L.y - t.y, L.x - t.x) + side;
      gx = t.x + Math.cos(ang) * 100; gy = t.y + Math.sin(ang) * 72; want = 16;
      if (dl > 170) { gx = L.x; gy = L.y; want = 110; }
      if (A.cd <= 0 && d < 170 && open) { u.dir = dirOf(t.x - u.x, (t.y - u.y) * 1.2); I.tap = true; A.cd = rnd(.6, .95); }
    } else {                                                                                 // melee: shoulder to shoulder with you, between you and it
      const ex = L.x - t.x, ey = L.y - t.y, n_ = hyp(ex, ey) || 1, side = u === BOY ? -1 : 1;
      gx = t.x + ex / n_ * 11 - ey / n_ * 10 * side; gy = t.y + ey / n_ * 8 + ex / n_ * 7 * side; want = 4;
      if (dl > 64) { gx = (L.x * 2 + t.x) / 3; gy = (L.y * 2 + t.y) / 3; want = 10; }
      const nearN = living().filter(s => hyp(s.x - u.x, (s.y - u.y) * 1.3) < 46).length;
      if (u.id === 'breaker' && A.cd2 <= 0 && nearN >= 3) { A.hold = B_CHARGE + .2; A.cd2 = rnd(7, 10); }
      else if (A.cd <= 0 && d < 22 && (open || (u === BOY && A.cd2 <= 0))) {
        if (open) { I.tap = true; A.cd = u === BOY ? rnd(.5, .8) : rnd(1.0, 1.4); } else { A.hold = .6; A.cd2 = rnd(4, 6); A.cd = 1; } } }
'''
c=c.replace(old,new)
c=rep(c,"  let gx, gy, want;\n  const L = units[lead];\n  const t = focusTarget(u);","  const t = focusTarget(u);") if "  let gx, gy, want;\n  const L = units[lead];\n  const t = focusTarget(u);" in c else c
open('crew.js','w').write(c)
# --- act2: the boy's dodge-through leaves OPEN
a=rep(a,"  daze(s, E ? E.overext : 1.5);\n","  daze(s, E ? E.overext : 1.5); if (hero === BOY) setMark(s, 'open', BOY);\n")
open('act2.js','w').write(a)
# --- post2: own Shift per body, Tab takes the pass, no scroll, team step + drawing
p=rep(p,"hero = units[lead]; startDodge(); hero = BOY; e.preventDefault(); }","crewShift(units[lead]); hero = BOY; e.preventDefault(); }")
p=rep(p,"if (e.code === 'Tab') { e.preventDefault(); swapTo(e.shiftKey ? -1 : 1); }","if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat && !doPass()) swapTo(e.shiftKey ? -1 : 1); }")
i=p.index("addEventListener('wheel'"); j=p.index("\n",i); p=p[:i]+"// v0.4: scroll no longer swaps (his call: it felt like abandoning a friend)"+p[j:]
p=rep(p,"  arrowStep(wdt);\n","  arrowStep(wdt); teamStep(rdt, wdt);\n")
p=rep(p,"  for (const s of spirits) items.push({y: s.y, d: () =>","  for (const s of spirits) if (s.mark && s.state !== 'calm') items.push({y: s.y - .5, d: () => drawMark(s)});\n  for (const s of spirits) items.push({y: s.y, d: () =>")
p=rep(p,"txt('Scroll', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a);","txt('1 2 3', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a);")
p=rep(p,"  // body swap, as keycaps only,","  drawPass(); drawChainPop();\n  // body swap, as keycaps only,")
p=rep(p,"slip.ghosts = []; hitstop = 0;","slip.ghosts = []; hitstop = 0; pass = null; focusS = null; chain.n = 0; chain.used.clear();")
open('post2.js','w').write(p)
h=h.replace("<span><kbd>Shift</kbd>tap dodge, hold run</span>","<span><kbd>Shift</kbd>own move (dodge through · barge · hop back), hold run</span>")
h=h.replace("<span><kbd>Scroll</kbd>or<kbd>Tab</kbd>swap body</span>","<span><kbd>Tab</kbd>take the pass / swap</span><span><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd>pick a body</span>")
h=h.replace("v0.3.1","v0.4")
open('/tmp/dg/src3/page.html','w').write(h)
print('ok')

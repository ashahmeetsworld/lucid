import re,sys
c=open('crew.js').read(); p=open('post2.js').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(a[:60],s.count(a)); return s.replace(a,b)
c=rep(c,"B_CHARGE = 1.0, R_CHARGE = .7","B_CHARGE = .95, R_CHARGE = .6")
# fizzle on early release
c=rep(c,"function calmIt(s)","function fizzle(x, y) { for (let k = 0; k < 5; k++) puff(x + rnd(-3, 3), y, rnd(-16, 16), rnd(-18, -4), 'rgba(206,196,180,A)', 0, 0, .35, 1); }\nfunction calmIt(s)")
# breaker: press queue, charge measured from press
c=rep(c,"u.comboT = Math.max(0, u.comboT - dt); u.buf = Math.max(0, u.buf - dt);\n  if (press) u.buf = .3;",
 "u.comboT = Math.max(0, u.comboT - dt); u.buf = Math.max(0, u.buf - dt); if (u.buf <= 0) u.bufN = 0;\n  if (press) { u.buf = .45; u.bufN = Math.min(2, (u.bufN || 0) + 1); }")
c=rep(c,"if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) startB(u, 'slam'); }\n    return; }",
 "if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) startB(u, 'slam'); else fizzle(u.x, u.y - 40); }\n    return; }")
c=rep(c,"if (M.step && t < .5)","if (u.bufN && (u.atk.m === 'jab1' || u.atk.m === 'jab2') && u.atk.hit && t > M.live[1] + .08) u.atk.t = 1;\n    if (M.step && t < .5)")
c=rep(c,"if (down_ && u.held > .15 && !u.broke) { u.chg = 0; u.charged = false; return; }","if (down_ && u.held > .15 && !u.broke && !u.bufN) { u.chg = u.held; u.charged = false; return; }")
c=rep(c,"if (u.buf > 0 && u.combo) startB(u, B_COMBO[u.combo]); }","if (u.buf > 0 && u.bufN && u.combo) startB(u, B_COMBO[u.combo]); }")
c=rep(c,"if (u.buf > 0) { const i = u.comboT","if (u.buf > 0 && u.bufN && !(down_ && u.held > .22)) { const i = u.comboT")
c=rep(c,"else if (down_ && u.held > .22) { u.chg = 0; u.charged = false; }\n}\nfunction startB","else if (down_ && u.held > .22) { u.chg = u.held; u.charged = false; u.bufN = 0; u.buf = 0; }\n}\nfunction startB")
c=rep(c,"function startB(u, m) { u.atk = {m, t: 0, hit: false}; u.buf = 0; u.broke = false;","function startB(u, m) { u.atk = {m, t: 0, hit: false}; u.bufN = Math.max(0, (u.bufN || 0) - 1); if (!u.bufN) u.buf = 0; u.broke = false;")
c=rep(c,"ring(u.x, u.y - 44, 8, '255,236,190', 1); }","ring(u.x, u.y - 56, 8, '255,236,190', 1); }")
# ranger: buffered tap, charge from press, fizzle
c=rep(c,"if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) loose(u, 3); } return; }\n  if (press && u.cd <= 0) { loose(u, 1); u.cd = isLead(u) ? .16 : .9; }\n  else if (down_ && u.held > .2) { u.chg = 0; u.charged = false; }",
 "if (!down_) { const go = u.charged; u.chg = null; u.charged = false; if (go) loose(u, 3); else fizzle(u.x + DIRV[u.dir][0] * 8, u.y - 16); } return; }\n  if (press) u.rbuf = .25; else u.rbuf = Math.max(0, (u.rbuf || 0) - dt);\n  if (u.rbuf > 0 && u.cd <= 0) { loose(u, 1); u.rbuf = 0; u.cd = isLead(u) ? .12 : .9; }\n  else if (down_ && u.held > .2) { u.chg = u.held; u.charged = false; u.rbuf = 0; }")
# swap while holding Q: lock the new body's state until Q is let go
c=rep(c,"lead = i; const p = units[lead]; CAM.glide = .3; p.ain.punch = false;","lead = i; const p = units[lead]; CAM.glide = .3; p.ain.punch = false;\n  if (keys.slip) { if (p.alt) p.alt.lock = true; if (p === BOY) slip.lock = true; }")
# ranger target mode = amber rim, not a milky overlay
c=rep(c,"    g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_);\n    if (u.alt.on) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .25 + .1 * Math.sin(anim * 12); g.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_); g.globalCompositeOperation = 'source-over'; }",
 "    if (u.alt.on) { crewG.clearRect(0, 0, 40, 52); crewG.drawImage(wsheet, col * W_, u.dir * H_, W_, H_, 0, 0, W_, H_); crewG.globalCompositeOperation = 'source-in';\n      crewG.fillStyle = Math.floor(anim * 6) % 2 ? 'rgb(255,190,90)' : 'rgb(255,222,150)'; crewG.fillRect(0, 0, 40, 52); crewG.globalCompositeOperation = 'source-over';\n      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(crewC, x - ox + a, y - oy + b); }\n    g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, x - ox, y - oy, W_, H_);")
# breaker poses: centre the door over him when raised, slam lands flat with squash
old=c[c.index("  let fx_ = 0, fy_ = 0, bx = 0, by = 0, raised = false;"):c.index("  if (u.alt.on) {                                                                            // Beast mode")]
new='''  let fx_ = 0, fy_ = 0, bx = 0, by = 0, raised = false, cen = 0, flat = 0, sq = 0;
  if (u.chg != null) { const k = Math.min(1, u.chg / .22); fy_ = -24 * k; cen = k; raised = k > .3; if (u.charged) fy_ -= Math.floor(anim * 30) % 2; }
  else if (u.atk) { const t = u.atk.t, m = u.atk.m;
    if (m === 'slam') { if (t < .3) { const k = t / .3; fy_ = -24 - 4 * Math.sin(k * 3.1) + 30 * k * k; cen = 1 - k * .5; raised = k < .75; by = k > .7 ? 1 : 0; }
      else { flat = 1; cen = .5; sq = t < .45 ? 2 : t < .6 ? 1 : 0; by = sq; } }
    else { const L0 = B_MOVES[m].live[0], k = t < L0 ? -.35 * (t / L0) : t < .62 ? 1 : 1 - (t - .62) / .38, dist = m === 'shove' ? 9 : 7;
      fx_ = Math.round(dx * dist * k); fy_ = Math.round(dy * dist * .7 * k); if (m === 'shove' && k > 0) { bx = dx * 2; by = dy; } } }
  const col = u.moving ? Math.floor(u.walk) % 4 : 0, bxp = x - ox + bx, byp = y - oy + by - (u.dodge ? 2 : 0);
  const cxp = x - Math.round(dimg.width / 2) - ox, dxp = Math.round((x - ox + D.x) * (1 - cen) + (cxp + ox) * cen + fx_), dyp = y - oy + D.y + Math.round(fy_);
  const under = D.under && !raised && !u.atk && u.chg == null;
'''
c=c.replace(old,new)
# draw: flat door on the floor for the slam; arms up to the raised door
c=rep(c,"  if (under) g.drawImage(fl ? dW : dimg, dxp, dyp);\n  g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp, byp, W_, H_);\n  if (!under) g.drawImage(fl ? dW : dimg, dxp, dyp);",
'''  if (flat) { const fw = Math.max(dimg.width, 14) + 2, fxp = x - (fw >> 1) + dx * 9, fyp = Math.round(u.y) + dy * 6 - 3;
    g.fillStyle = 'rgba(4,6,10,.4)'; g.fillRect(fxp, fyp + 4, fw, 2); g.drawImage(fl ? IMG.door_faceW : IMG.door_face, 0, 0, 14, 13, fxp, fyp, fw, 5); }
  else if (under) g.drawImage(fl ? dW : dimg, dxp, dyp);
  if (sq) { g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp - 1, byp + sq, W_ + 2, H_ - sq); }
  else g.drawImage(fl ? wsheet : sheet, col * W_, u.dir * H_, W_, H_, bxp, byp, W_, H_);
  if (raised && !flat) { const sy = byp + 22, dl = dxp + 1, dr = dxp + dimg.width - 2, dby = dyp + dimg.height - 2;
    for (const [sx, ex] of [[x - 7, dl], [x + 6, dr]]) { pixLine(sx, sy, ex, dby, '#14101a'); pixLine(sx + (sx < x ? 1 : -1), sy, ex + (sx < x ? 1 : -1), dby, '#c8403c'); } }
  if (!under && !flat) g.drawImage(fl ? dW : dimg, dxp, dyp);''')
open('crew.js','w').write(c)
# post2: friends don't move during hitstop; clearer target mark; lighter tunnel overlay
p=rep(p,"    hero = u;\n    if (u === BOY) { IN","    if (!me && ws === 0) continue;\n    hero = u;\n    if (u === BOY) { IN")
p=rep(p,"g.fillStyle = '#ffce78'; for (const [a, c] of [[-5 - b, 0], [4 + b, 0], [0, -2], [0, 2]]) g.fillRect(x + a, y + c, a ? 2 : 1, 1); } }",
 "pixEllipse(x, y, 6 + b, 2, '#ffce78'); g.globalAlpha = .5; pixEllipse(x, y, 3, 1, '#ffce78'); g.globalAlpha = 1; } }")
p=rep(p,"g.fillStyle = red ? 'rgba(120,20,10,.16)' : 'rgba(10,8,4,.3)';\n  for (const b of red ? [1.1, .95] : [.95, .8, .66])",
 "g.fillStyle = red ? 'rgba(120,20,10,.16)' : 'rgba(10,8,4,.16)';\n  for (const b of red ? [1.1, .95] : [1.0, .92, .85, .78])")
open('post2.js','w').write(p)
print('ok')

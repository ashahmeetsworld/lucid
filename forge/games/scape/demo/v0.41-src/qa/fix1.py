def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
ed('kr6a.js',
 ("for (const [x, y, R, a] of kwntLights()) hole(x, y, R * 1.35, a, 26);","const allOut = (X6t.blow && X6t.blow.all) || (ep15On() && s15() === 2);   // in the blackout only a lamp you've lit is a light\n  for (const [x, y, R, a] of kwntLights()) if (!allOut || R === 50) hole(x, y, R * 1.35, a, 26);"),
 ("if (!out6(x, y) && in_(x, y)) { moths6(","if (!out6(x, y) && in_(x, y) && !(y > 1590 && y < 1660)) { moths6("),
 ("() => has6() && F6[id].x > 0 && calm6()","() => has6() && F6[id].x > 0 && !(X6t.qt > 0) && calm6()"),
 ("if (X6t.paper) paper6(X6t.paper); }}); }; }","""if (X6t.paper) paper6(X6t.paper); if (X6t.mk > 0) full6(X6t.mk, X6t.mt || 0); }});
    // the blue house at the foot of the square stands in front of everything: it thins out when somebody's behind it
    const bh = items_.find(q => q.hw > 30 && q.hw < 200 && q.hh > 40 && Math.abs(q.x - 4548) < 40 && q.y > 780 && q.y < 850); if (bh) { const R = RG40(), beh = p => p && p.x > 4488 && p.x < 4612 && p.y > 730 && p.y < bh.y; const want = (beh(hero) || beh(R) || (X39.busy && hero.y > 700 && hero.y < 815 && hero.x > 4400 && hero.x < 4620)) ? .38 : 1; X6t.hf = (X6t.hf == null ? 1 : X6t.hf) + Math.max(-.05, Math.min(.05, want - (X6t.hf == null ? 1 : X6t.hf))); const d0 = bh.d, al = X6t.hf; if (al < .99) bh.d = () => { g.save(); g.globalAlpha = al; d0(); g.restore(); }; } }; }"""),
)
ed('kr6b.js',
 ("[[196, 104], [252, 104], [196, 150]]","[[207, 104], [259, 104], [200, 150]]"),
 ("X6t.inPin = s14() === 4 ? [112, 156, 0] : null; X39.rsit = false;","X6t.inPin = s14() === 4 ? [160, 163, 0] : null; X39.rsit = s14() === 4;"),
 ("const night = s14() === 4 || X6t.nite;","const night = s14() === 4 || X6t.nite; door14();"),
 ("function lampIn6(","""// the way in, seen from inside: a shut plank door in the near wall, and a mat
function door14() { const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; R(60, 92, 92, 52, '#4a2230'); R(62, 94, 88, 48, '#6a3038'); R(66, 98, 80, 40, '#7c3e40'); for (let i = 0; i < 11; i++) { R(61 + i * 8, 90, 3, 2, '#b88a5a'); R(61 + i * 8, 144, 3, 2, '#b88a5a'); } for (let i = 0; i < 5; i++) { R(76 + i * 14, 112, 6, 12, '#a86a48'); R(78 + i * 14, 115, 2, 6, '#e0b078'); }
  R(141, 146, 38, 27, '#1c100a'); R(143, 148, 34, 25, '#5a3218'); for (let i = 0; i < 5; i++) { R(144 + i * 7, 149, 5, 23, i % 2 ? '#7a4826' : '#6e4020'); R(144 + i * 7, 149, 1, 23, '#8e5a34'); } R(143, 153, 34, 3, '#2e2420'); R(143, 165, 34, 3, '#2e2420'); R(171, 159, 3, 4, '#d8a850'); R(138, 173, 44, 3, '#3a2014'); }
function lampIn6("""),
 ("INTERACT.cottage.push({x: 112, y: 156, r: 30, pri39: 1, label: 'to sit with him', badge: [112, 118]","INTERACT.cottage.push({x: 160, y: 160, r: 32, pri39: 1, label: 'to sit with him', badge: [160, 122]"),
 ("g.rect(4410, 590, 140, 98); g.clip();","g.rect(4410, 590, 140, 91); g.clip();"),
 ("{at: 1.1, fn: () => { v17Audio('crate'); }}, {at: 1.2, dur: 2.2, during: () => {","{at: 1, dur: .6, during: k => { X6t.mk = k; }}, {at: 2.1, fn: () => { v17Audio('crate'); }}, {at: 2.2, dur: 2.4, during: k => { X6t.mt = k;"),
 ("{at: 2, fn: () => v17Audio('dust')}, {at: 4, fn: () => say2([['boy', 'Moths.","{at: 3, fn: () => v17Audio('dust')}, {at: 5.2, fn: () => say2([['boy', 'Moths."),
 ("X6t.full = 2; r.pile = 1; runCut([{at: 0, dur: .6, during: home6()}","X6t.full = 2; r.pile = 1; runCut([{at: 0, dur: .5, during: k => { X6t.mk = 1 - k; }}, {at: 0, dur: .6, during: home6()}"),
 ("function pile6() {","""// the glass, up close: packed to the top; then the little door's open and they all come down
function full6(k, t) { const k3 = E3(k), X = Math.round(cam.x + W - 150), Y = Math.round(cam.y + H - 226 * k3 + 6), R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(X + x, Y + y, w, h); }; g.fillStyle = `rgba(5,7,18,${.6 * k})`; g.fillRect(cam.x - 20, cam.y - 20, W + 40, H + 40);
  R(52, 0, 8, 8, '#16141c'); R(30, 8, 52, 6, '#16141c'); R(18, 14, 76, 10, '#16141c'); R(22, 15, 68, 3, '#3c3a48'); R(14, 24, 84, 6, '#16141c'); R(18, 30, 76, 112, '#0e0d14'); R(22, 32, 68, 108, '#2a2420');
  const lv = 34 + Math.round(t * 104); g.save(); g.beginPath(); g.rect(X + 22, Y + 32, 68, 108); g.clip(); for (let i = 0; i < 150; i++) { const x = X + 24 + (i * 37) % 64, y0 = 34 + (i * 53) % 104, y = Y + y0 + Math.round(t * 60); if (y0 + t * 60 < lv - 6) continue; const s = i % 3; g.fillStyle = ['#7a6346', '#9a7f58', '#65503a'][s]; g.fillRect(x - 5, y, 5, 4); g.fillRect(x + 2, y - (i % 2), 5, 4); g.fillStyle = ['#b89c70', '#cdb58a', '#94795a'][s]; g.fillRect(x - 5, y, 4, 1); g.fillRect(x + 3, y - (i % 2), 4, 1); g.fillStyle = '#3a2a1e'; g.fillRect(x, y - 1, 2, 6); } g.restore();
  R(22, 32, 2, 108, '#4a4858'); R(88, 32, 2, 108, '#4a4858'); R(54, 32, 3, 108, '#16141c'); R(28, 36, 3, 60, 'rgba(220,230,255,.16)'); R(62, 36, 2, 44, 'rgba(220,230,255,.12)'); R(14, 140, 84, 7, '#16141c'); R(18, 141, 76, 2, '#3c3a48'); if (t > 0) R(40, 146, 32, 3, '#0a0910'); R(46, 149, 20, 90, '#16141c'); R(48, 149, 3, 90, '#34323e');
  if (t > 0) for (let i = 0; i < 46; i++) { const u = (t * 3.2 + i * .37) % 1.3; if (t > .96 && u > .5) continue; const x = X + 56 + Math.round(Math.sin(i * 2.1) * (8 + u * 34)), y = Y + 148 + Math.round(u * 76); g.fillStyle = i % 2 ? '#9a7f58' : '#cdb58a'; g.fillRect(x - 3, y, 3, 2); g.fillRect(x + 1, y + (i % 3 ? 0 : 1), 3, 2); g.fillStyle = '#3a2a1e'; g.fillRect(x, y, 1, 3); } }
function pile6() {"""),
 ("for (let i = 0; i < 16; i++) { g.fillStyle = MOTH6[(i * 7) % 3]; g.fillRect(x - 11 + (i * 13 % 22), y + 2 - (i * 5 % 4), 2, 1); } }","for (let j = 0; j < 6; j++) { const w = 13 - j * 2; g.fillStyle = j ? '#6a563e' : '#2e2420'; g.fillRect(x - w, y + 4 - j, w * 2, 1); } for (let i = 0; i < 44; i++) { const h = i * 5 % 6, w = 12 - h * 2; g.fillStyle = ['#9a7f58', '#cdb58a', '#4a3828'][i % 3]; g.fillRect(x - w + (i * 13 % (w * 2)), y + 3 - h, 2, 1); } }"),
)
s=open('kr6c.js').read()
s=s.replace("X6t.lookT = 0; }}, {at: .9","X6t.lookT = 0; }}, {at: .9",1)
a="for (const f of X6t.crowd) f.pool = 24;"; assert s.count(a)==1
s=s.replace(a,"for (const f of X6t.crowd) f.pool = 15;")
a="bloom6(x, y); v17Audio('crate');"; assert s.count(a)==1
s=s.replace(a,"bloom6(x, y); X6t.qt = 5; v17Audio('crate');")
a="[(f.x + x) / 2, y + 16]"; assert s.count(a)==1
s=s.replace(a,"[x + (hero.x > x ? -20 : 20), y + 14]")
a="glowT6 = Math.max(0, glowT6 - dt);"; assert s.count(a)==1
s=s.replace(a,a+" if (X6t.qt > 0) X6t.qt -= dt;")
open('kr6c.js','w').write(s)
ed('kr6d.js',
 ("RGp(4486, 772, 2); for (const f of X6t.crowd) { f.clap = 0; f.hop = 0; }","RGp(4460, 776, 0); X39.rsit = true; for (const f of X6t.crowd) { f.clap = 0; f.hop = 0; const dx = f.x - 4460, dy = f.y - 776, d = Math.hypot(dx, dy) || 1; if (d < 38) go6(f, [[4460 + dx / d * 40, 776 + dy / d * 30]], 70); }"),
 ("X6t.aim = true; RGp","X6t.aim = false; RGp"),
 ("[['host6', 4470, 772], ['bun6', 4498, 776], ['lamp6', 4484, 788]]","[['host6', 4446, 784], ['bun6', 4476, 780], ['lamp6', 4462, 790]]"),
 ("[[4484 + Math.cos(i * .7) * (24 + i), 774 + Math.sin(i * .7) * 14]]","[[4460 + Math.cos(i * .7) * (24 + i), 776 + Math.sin(i * .7) * 14]]"),
 ("{ RGp(-900, -900, 0); }}","{ X39.rsit = false; RGp(-900, -900, 0); }}"),
 ("There are too many backs.","There are too many people."),
 ("pan6(4484, 758)","pan6(4470, 752)"),
 ("{at: 1.6, fn: () => say2([['boy', 'You\\'ve seen those hats.","{at: 1.5, fn: () => { X6t.hat = {x: R.x - 10, y: Math.max(STALL16[1] + 10, R.y - 12), vx: 0, vy: 0, t: 0}; v17Audio('dust'); }}, {at: 1.9, fn: () => say2([['boy', 'You\\'ve seen those hats."),
 ("if (X6t.stars > 0) { for","if (X6t.stars > 0) { const sk = g.createLinearGradient(0, cam.y, 0, cam.y + 128); sk.addColorStop(0, `rgba(9,11,34,${.96 * X6t.stars})`); sk.addColorStop(.6, `rgba(9,11,34,${.7 * X6t.stars})`); sk.addColorStop(1, 'rgba(9,11,34,0)'); g.fillStyle = sk; g.fillRect(cam.x - 20, cam.y - 20, W + 40, 150); for"),
 ("function top16(n, in_) {","""// the morning after: paper all over the stones, and a broom each
function sweep6(items_, in_) { for (let i = 0; i < 90; i++) { const q = i % 2, x = q ? 4380 + (i * 47) % 190 : 4400 + (i * 61) % 150, y = q ? 1290 + (i * 83) % 270 : 700 + (i * 29) % 100; if (!in_(x, y, 4) || (q && x > 4416 && x < 4430)) continue; g.fillStyle = ['#d8503c', '#f4c84a', '#f4f0e0', '#5a8ac0', '#6a9a44'][i % 5]; g.fillRect(x, y, 2 + i % 2, i % 3 ? 1 : 2); }
  for (const k of ['host6', 'bun6', 'ma6', 'lamp6']) { const f = F6[k]; if (!f || !(f.x > 0) || !in_(f.x, f.y)) continue; items_.push({x: f.x, y: f.y + .6, hw: 14, hh: 30, d: () => { const s = Math.round(Math.sin(anim * 2.4 + f.y) * 4), x = Math.round(f.x) + 9, y = Math.round(f.y); for (let j = 0; j < 20; j++) { g.fillStyle = '#3a2418'; g.fillRect(x + Math.round(s * j / 20), y - 20 + j, 2, 1); g.fillStyle = '#a87c48'; g.fillRect(x + Math.round(s * j / 20), y - 20 + j, 1, 1); } g.fillStyle = '#3a2418'; g.fillRect(x + s - 4, y - 1, 9, 6); g.fillStyle = '#d8a850'; g.fillRect(x + s - 3, y, 7, 4); g.fillStyle = '#a87830'; for (let j = 0; j < 3; j++) g.fillRect(x + s - 2 + j * 2, y + 1, 1, 3); }}); } }
function top16(n, in_) {"""),
 ("if (!on && !done) return; if (in_(GL16","if (!on && !done) return; if (done) sweep6(items_, in_); if (in_(GL16"),
)
w=open('weld.py').read()
a="MARK = '\\n// ====="; assert w.count(a)==1
w=w.replace(a,"swap(\"cottage: 'inside, an orchard cottage'\", \"cottage: 'inside, a room for travellers'\")\n"+a)
open('weld.py','w').write(w)

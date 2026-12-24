# Scape v0.16: as v0.15 (make_r15.py) plus v16.js (one style) and patch16.py. Restore /tmp/hero/{r19.js,r4_tail.html} from this folder and
# /tmp/v14/ranch14_assets.json (the __ASSETS__ json, unchanged since v0.15) before building.
# Scape v0.12: the v0.11.2 chain (unchanged below), then world.js + story.js + systems.js spliced in, then the v0.12 patches at the end.
# Scape v0.11.2 (built as v0.11.1 was): r19.js (v0.10.10, locked) -> r20.js. Every change is a checked string patch (each anchor must match
# exactly once), plus story.js spliced in before the asset loader. Then the page is assembled:
#   r20_head.html + r20.js (with __ASSETS__ = ranch20_assets.json) + r4_tail.html -> the-ranch-v0.11.html
# Usage: python3 make_r20.py [out.html]
import sys, os, json
SRC = os.path.dirname(os.path.abspath(__file__))
js = open('/tmp/hero/r19.js').read()
V17_FILES = [f for f in ('paint17.js', 'world17.js', 'witch17_png.js', 'rooms17.js', 'story17.js', 'haven17.js', 'night17.js', 'stubs17.js', 'fix18.js', 'night18.js', 'g19.js', 'w21.js', 'a21.js', 'o22.js', 'm23.js', 'e23.js', 'd23.js', 'g23.js', 'r24.js', 'k25.js','k26.js','k27.js','k28.js','k29.js','k30.js','k31.js','k32.js','k33.js','k34.js','k35.js','k36.js','k37.js','k38.js','kfix29.js','k40.js','k41.js','k42.js','k43.js','k44.js','k45.js','k46.js','k47.js','k48.js','kw2sq.js','kw2nt.js', 's19.js') if os.path.exists(os.path.join(SRC, f))]
def _rd(f):
    t = open(os.path.join(SRC, f)).read()
    if f == 'world.js':   # v0.17: the Climb's data goes in before the geometry helpers, so v16's road smoothing sees it
        a = '// ---- geometry helpers'; assert t.count(a) == 1; t = t.replace(a, open(os.path.join(SRC, 'world17a.js')).read() + '\n' + a)
    return t
story = ''.join(_rd(f) + '\n' for f in ('world.js', 'story.js', 'systems.js', 'story13.js', 'hear13.js', 'interact13.js', 'follow14.js', 'chores14.js', 'v14.js', 'v15.js', 'v16.js', *V17_FILES))

SKIP = []
def rep(a, b, n=1):
    global js
    c = js.count(a)
    if c == 0 and n == 1: SKIP.append(a[:160]); return
    assert c == n, f'anchor x{c}: {a[:90]!r}'
    js = js.replace(a, b)
def repall(a, b):
    global js
    assert js.count(a) > 0, f'anchor x0: {a[:90]!r}'
    js = js.replace(a, b)

# ---- the title screen holds the loop; the world only steps once a game is running
rep("  if (!SIM) update(rdt);\n  draw(lastDoor, lastNear); requestAnimationFrame(step);",
    "  if (TITLE) { drawTitle(); anim += rdt; requestAnimationFrame(step); return; }\n  if (!SIM) update(rdt);\n  draw(lastDoor, lastNear); requestAnimationFrame(step);")
# ---- update: story first (talks, cutscenes freeze him), new scenes step, doors know sides and gates
rep("""    hero.dodge = null; hero.z = 0; hero.kx = hero.ky = 0; hero.punch = 0; hero.charge = null; hero.combo = 0; hero.grace = null; hero.trail = []; if (scene !== was) parts.length = 0; if (d.respawn) respawn(); uiSync(); fit(); snapCam(); } }""",
    """    hero.dodge = null; hero.z = 0; hero.kx = hero.ky = 0; hero.punch = 0; hero.charge = null; hero.combo = 0; hero.grace = null; hero.trail = []; if (scene !== was) parts.length = 0; if (d.respawn) respawn(); uiSync(); fit(); snapCam();
    unstick(); if (scene !== was || d.respawn) { placeCompanions(true); sceneEntered(was); } } }""")
rep("""  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  attackStep(rdt, dt, ix, iy); graceStep(dt);""",
    """  const frozen = storyUpdate(rdt, dt);
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (frozen) ix = iy = 0; else attackStep(rdt, dt, ix, iy); graceStep(dt);""")
rep("  if (scene === 'dungeon') spiritStep(wdt);\n  if (scene === 'haven') havenStep(wdt, rdt);\n  partsStep(wdt, rdt);",
    "  if (scene === 'dungeon' || scene === 'hear') spiritStep(wdt);\n  if (scene === 'haven') havenStep(wdt, rdt);\n  storyAfter(wdt);\n  partsStep(wdt, rdt);")
rep("""  if (d && d.kind === 'auto' && (d.up ? iy < 0 : iy > 0)) go(d);   // open doorways, cave mouths and stairs: walk straight through
  if (d && d.kind === 'press' && keys.a && !aWas) go(d);        // doors: press Enter""",
    """  if (d && d.kind === 'auto' && !frozen && doorWants(d, ix, iy)) tryDoor(d);   // open doorways, cave mouths, stairs, zone edges: walk straight through
  if (d && d.kind === 'press' && !frozen && ((keys.a && !aWas) || aTap)) tryDoor(d);        // doors: press Enter (a quick tap counts too)""")
rep("function go(d) { if (pending) return; pending = d; }",
    """function go(d) { if (pending) return; pending = d; }
// v0.11: an edge exit goes the way he walks it (side n/s/e/w); a gated one says why not and nudges him back a step
function doorWants(d, ix, iy) { return d.side ? {n: iy < 0, s: iy > 0, e: ix > 0, w: ix < 0}[d.side] : (d.up ? iy < 0 : iy > 0); }
let denyT = 0;
function tryDoor(d) { const why = d.gate && d.gate(); if (!why) { go(d); return; }
  if (denyT <= 0) { say(why, 3.2); denyT = 1.2; }
  const [bx, by] = {n: [0, 4], s: [0, -4], e: [-4, 0], w: [4, 0]}[d.side || 's']; if (free(hero.x + bx, hero.y + by)) { hero.x += bx; hero.y += by; } }""")
rep("  lastDoor = d; lastNear = nearRune; tipStep(rdt);", "  lastDoor = d; lastNear = nearRune; tipStep(rdt); denyT -= rdt;")
# ---- collisions: zone walk grids, townsfolk; the grandmother is gone after the dog's beat
rep("function liveBlock(px, py) { if (scene === 'haven') return havenBlock(px, py);",
    "function liveBlock(px, py) { if (zoneBlock(px, py) || folkBlock(px, py)) return true; if (scene === 'haven') return havenBlock(px, py);")
rep("function granNear() { if (scene !== 'out' || pending) return false;", "function granNear() { if (story.granGone || scene !== 'out' || pending) return false;")
rep("function granBlock(px, py) { if (granIn(hero.x, hero.y)) return false;", "function granBlock(px, py) { if (story.granGone || granIn(hero.x, hero.y)) return false;")
rep("function granStep(dt, rdt) {\n", "function granStep(dt, rdt) {\n  if (story.granGone) { if (talk.who === 'gran') talkClose(); return; }\n")
rep("function granItem(a, b, t, n, fk, f2, fl) { return {y: gran.y, d: () => {", "function granItem(a, b, t, n, fk, f2, fl) { return {y: gran.y, d: () => { if (story.granGone) return;")
rep("    else if (granNear()) { talkOpen(GRAN_LINES[gran.line++ % GRAN_LINES.length], 'gran'); gran.hop = .15; } }",
    """    else if (granNear()) { gran.hop = .15; if (!story.talkedGran) { say2(GRAN_SEND, () => beat('granTalk')); aWas = true; aTap = false; }
      else if (!story.haven1) talkOpen(GRAN_AFTER[gran.line++ % GRAN_AFTER.length], 'gran'); else talkOpen(GRAN_LINES[gran.line++ % GRAN_LINES.length], 'gran'); } }""")
rep("  out.push({y: dogS.y, d: (a, b, t) => { const fr =", "  out.push({y: dogS.y, d: (a, b, t) => { if (story.hasDog || story.dogGone || story.dogFire) return; const fr =")
# ---- the haven's grocer takes the eggs
rep("function talkTo(id) { if (id === 'door') {",
    "function talkTo(id) { if (id === 'vendor' && story.eggs && !story.haven1) { say2(NPC_LINES.vendorEggs, () => beat('haven1')); aWas = true; aTap = false; return; }\n  if (id === 'door') {")
# ---- the talk box knows every speaker (story.js SPK), else it sits over the boy
rep("""    : (n_ => n_ ? [n_.x, n_.y, n_.y - 31] : null)(NPCS.find(q => q.id === talk.who));
  if (!sp) return;""",
    """    : (n_ => n_ ? [n_.x, n_.y, n_.y - 31] : SPK[talk.who] ? SPK[talk.who]() : [hero.x, hero.y, hero.y - 30])(scene === 'haven' ? NPCS.find(q => q.id === talk.who) : null);""")
# ---- the spirit fight, generalised to the hearing ruin (its own clearing, its own stair); remember his target
rep("const FIRE_ = DG_.fire;", "let FIRE_ = DG_.fire;")
rep("function inClearing(x, y) { return", "function inClearing(x, y) { if (scene === 'hear') return hearClear(x, y); return")
rep("  if (spirits.every(s => s.state === 'calm')) story.dungeon1Done = true;", "  if (scene === 'dungeon' && spirits.every(s => s.state === 'calm')) story.dungeon1Done = true;")
rep("  if (!quietShown && spirits.every(s => s.state === 'calm')", "  if (scene === 'dungeon' && !quietShown && spirits.every(s => s.state === 'calm')")
rep("  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && !pending) go({to: 'dungeon', at: ENTRY, dir: 1, respawn: true}); }\n}",
    "  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && !pending) go(scene === 'hear' ? {to: 'hear', at: [HEAR.stair[0], HEAR.stair[1] - 10], dir: 1, respawn: true} : {to: 'dungeon', at: ENTRY, dir: 1, respawn: true}); }\n}")
rep("  if (scene === 'dungeon') for (const s of spirits) { if (s.state === 'calm') continue;", "  if (scene === 'dungeon' || scene === 'hear') for (const s of spirits) { if (s.state === 'calm') continue;")
rep("function landOnSpirit(s, P) {\n", "function landOnSpirit(s, P) {\n  lastTarget = s; lastTargetT = 3;\n")
# ---- drawing: the companions in every depth sort; the new scenes; HUD; prompts; overlays
rep("function drawSorted(items, occl, atl, a, b, t) {\n", "function drawSorted(items, occl, atl, a, b, t) {\n  items = items.concat(actorItems(a, b, t));\n")
rep("    const LI = liveItems(); LI.push(granItem(a, b, t, n, fk, f2, fl));",
    "    const LI = liveItems(); LI.push(granItem(a, b, t, n, fk, f2, fl)); for (const o of actorItems(a, b, t)) LI.push({y: o.y, d: () => o.d()});")
rep("  else if (scene === 'haven') drawHaven(a, b, t, n, cx, cy);\n  else if (scene === 'out') {",
    "  else if (scene === 'haven') drawHaven(a, b, t, n, cx, cy);\n  else if (scene === 'wild') drawWorld(a, b, t, n, cx, cy);\n  else if (isZone(scene) || scene === 'sacral') drawZone(a, b, t, n, cx, cy);\n  else if (scene === 'bar' || scene === 'curio' || ROOMS12.includes(scene)) drawRoom2(cx, cy);\n  else if (scene === 'hear') drawHear(cx, cy);\n  else if (scene === 'out') {")
rep("  if (scene === 'dungeon') drawHUD(); else if", "  if (scene === 'dungeon' || scene === 'hear') drawHUD(); else if")
import re
m = re.search(r"  bubble\(scene === 'out' && !pending \? .*?\n", js); assert m
rep(m.group(0), """  bubble(pending || cut ? null : scene === 'out' ? (door && door.kind === 'press' ? door : granPrompt() || interactPrompt()) : scene === 'circle' ? (nearRune ? RUNE_PROMPT : interactPrompt())
    : scene === 'haven' ? havenPrompt() || interactPrompt() : door && door.kind === 'press' ? door : interactPrompt(), cx, cy);
  if (talk.on && scene !== 'out' && scene !== 'haven') placeTalk(cx, cy);\n""")
rep("  if (fade > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,6,12,${fade.toFixed(3)})`; g.fillRect(0, 0, W, H); }",
    "  if (fade > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,6,12,${fade.toFixed(3)})`; g.fillRect(0, 0, W, H); }\n  storyOverlay();")
rep("phaseEl.textContent = scene === 'out' || scene === 'circle' || scene === 'haven' ? PHASE(hour) : (scene === 'house' ? 'inside, home' : 'inside, the barn');",
    "phaseEl.textContent = scene === 'out' || scene === 'circle' || scene === 'haven' || SCENES[scene].zone ? PHASE(hour) : ({house: 'inside, home', barn: 'inside, the barn', bar: 'inside, the bar', curio: 'inside, the curio shop', cafe: 'inside, the Lantern cafe', store: 'inside, the general store', library: 'inside, the library', inn: 'inside, the inn'})[scene] || '';")
rep("document.getElementById('clockbox').style.display = scene === 'dungeon' ? 'none' : '';", "document.getElementById('clockbox').style.display = scene === 'dungeon' || scene === 'hear' ? 'none' : '';")
rep("  const el = document.getElementById('lookname'); if (el) el.textContent = LOOK_NAMES[inCircle ? 'circle' : scene === 'haven' ? 'haven' : LOOK];",
    "  const el = document.getElementById('lookname'); if (el) el.textContent = LOOK_NAMES[inCircle ? 'circle' : scene === 'haven' ? 'haven' : LOOK_NAMES[scene] ? scene : LOOK];")
rep("  if (scene !== 'haven' && !(scene === 'out' && talk.who === 'gran')) talkClose();", "  if (scene !== 'haven' && !(scene === 'out' && talk.who === 'gran') && !(typeof convo !== 'undefined' && convo)) talkClose();")
rep("  const big = scene === 'circle' || scene === 'dungeon' || scene === 'haven';", "  const big = scene === 'circle' || scene === 'dungeon' || scene === 'haven' || scene === 'hear' || !!sc.zone;")
# debug keys 1-4 still work, and leave a new scene for the ranch too
rep("  if (scene === 'circle' || scene === 'dungeon' || scene === 'haven') go({to: 'out', at: [190, 140], dir: 0});",
    "  if (scene !== 'out') go({to: 'out', at: [190, 140], dir: 0});")
# ---- v0.11.1: the perfect-slip hint says less
rep("hint('counter', 'Dream counter. Punch!', 1.8);", "hint('counter', 'There. An opening.', 1.8);")
# ---- v0.11.2: a narration plate never shares the screen with a talk box (held back until the talk ends); a talk spaces him beside the speaker
rep("function say(text, dur = 4) { sayEl.textContent = text;", "function say(text, dur = 4) { if (talk.on || (typeof convo !== 'undefined' && convo)) { sayQ = [text, dur]; return; } sayEl.textContent = text;")
rep("function talkOpen(text, who) { talk.on = true;", "function talkOpen(text, who) { sayEl.classList.remove('on'); sayT = 0; talkSpace(who); talk.on = true;")
# ---- v0.11.2: canopies in the outlands and the town cut through to him (the ranch's see-through hero, reused) as soon as
# they cover any of him, not only his head; in a fight he is drawn solid and on top of anything that overlaps him
rep("""    list.push({k: k - .01, d: () => layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)), tall: overHero && oy < hy - 20 && h > 30 && hy < k});""",
    """    list.push({k: k - .01, d: () => layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)), tall: overHero && oy < hy - ((SCENES[scene] && SCENES[scene].zone) ? 3 : 20) && h > ((SCENES[scene] && SCENES[scene].zone) ? 22 : 30) && hy < k});""")
rep("""  for (const e of list) { e.d(); if (e.tall) ghost = true; }
  if (ghost && !hero.down) { g.globalAlpha = .38; blitHero(hx, hy - (hero.z || 0)); g.globalAlpha = 1; }""",
    """  const FIGHT = SCENES[scene] && SCENES[scene].fight; let heroDone = false, over = false;
  for (const e of list) { e.d(); if (e.tall) ghost = true; if (e.hero) heroDone = true; else if (FIGHT && heroDone && e.it && !e.it.occ && boxHit(e.it.x, e.it.y, e.it.hw * 2, e.it.hh, hx, hy, 16, 28)) over = true; }
  if (FIGHT && (over || ghost) && !hero.down) blitHero(hx, hy - (hero.z || 0));
  else if (ghost && !hero.down) { g.globalAlpha = .38; blitHero(hx, hy - (hero.z || 0)); g.globalAlpha = 1; }""")   # v0.15: the ranch's see-through everywhere (at .9 he read as standing ON roofs and canopies)
rep("""  const list = items.map(o => ({k: o.y, d: o.d, hero: o.hero,""", """  const list = items.map(o => ({k: o.y, d: o.d, hero: o.hero, it: o,""")
# invulnerable blink: in a fight he stays solid (a bright flicker instead of see-through)
rep("""  if (blink) g.globalAlpha = .45;
  if (!(hero.punch || hero.charge != null) || !PSHEET[a]) { pcLive = false; g.drawImage(hc, hx - 8, hy - 27); g.globalAlpha = 1; return; }""",
    """  const solid = SCENES[scene] && SCENES[scene].fight;
  if (blink && !solid) g.globalAlpha = .45;
  if (!(hero.punch || hero.charge != null) || !PSHEET[a]) { pcLive = false; g.drawImage(hc, hx - 8, hy - 27); if (blink && solid) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28; g.drawImage(hc, hx - 8, hy - 27); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = 1; return; }""")
rep("""  g.drawImage(cc, hx - CF.ox, hy - CF.oy);
  if (hero.charge != null) chargeFx(P, false);""", """  g.drawImage(cc, hx - CF.ox, hy - CF.oy);
  if (blink && solid) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28; g.drawImage(cc, hx - CF.ox, hy - CF.oy); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
  if (hero.charge != null) chargeFx(P, false);""")
# ---- v0.11.2: whole-number scale in DEVICE pixels (a 125% / 150% screen no longer resamples the art soft)
rep("  const vw = window.innerWidth, vh = window.innerHeight;\n  const k0 = Math.max(1, Math.round(vh / 270));",
    "  const dpr = window.devicePixelRatio || 1, vw = window.innerWidth * dpr, vh = window.innerHeight * dpr;   // v0.11.2: device pixels, so the scale is whole on any screen\n  const k0 = Math.max(1, Math.round(vh / 270));")
rep("  cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px';\n  cv.style.left = Math.floor((vw - W * k) / 2) + 'px'; cv.style.top = Math.floor((vh - H * k) / 2) + 'px';",
    "  cv.style.width = W * k / dpr + 'px'; cv.style.height = H * k / dpr + 'px';\n  cv.style.left = Math.floor((vw - W * k) / 2) / dpr + 'px'; cv.style.top = Math.floor((vh - H * k) / 2) / dpr + 'px';")
rep("document.body.style.setProperty('--hudk', k + 'px');", "document.body.style.setProperty('--hudk', k / dpr + 'px');")
# ---- story.js, then the loader learns the new pictures; the bot hooks grow
rep("const jobs = [];\n", story + "\nconst jobs = [];\n")
rep("Promise.all(jobs).then(", """jobs.push(Promise.all([load(A.wspr.img), load(A.wspr.glow)]).then(([a_, b_]) => { wlBuildAtlas(a_, b_); wlGen(); wlCritters(); }));
for (const z of ['sacral']) { img[z] = {bg: {}, atlas: {}}; for (const m of STATES) jobs.push(load(A[z].bg[m]).then(i => img[z].bg[m] = i), load(A[z].atlas[m]).then(i => img[z].atlas[m] = i)); }
for (const r of ['bar', 'curio', 'hear', ...ROOMS12]) { img[r] = {}; jobs.push(load(A[r].bg).then(i => img[r].bg = i), load(A[r].atlas).then(i => img[r].atlas = i)); }
for (const m of [...STATES, 'in']) jobs.push(load(A.ranger[m]).then(i => PARTY_IMG.ranger[m] = i), load(A.folk[m]).then(i => FOLKIMG[m] = i));
for (const m of STATES) jobs.push(load(A.dogRun[m]).then(i => DOGIMG[m] = i));
Promise.all(jobs).then(""")
rep("havenPrompt}; requestAnimationFrame(t => { last = t; step(t); }); });",
    "havenPrompt}; Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(storyHooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(wlHooks())); requestAnimationFrame(t => { last = t; step(t); }); });")
rep("  setScene(name, x, y, dir = 0) { scene = name;", "  setScene(name, x, y, dir = 0) { const was = scene; scene = name;")
rep("hero.dir = dir; pending = null; fade = 0; parts.length = 0; uiSync(); fit(); snapCam(); },", "hero.dir = dir; pending = null; fade = 0; parts.length = 0; uiSync(); fit(); snapCam(); placeCompanions(true); if (was !== name) sceneEntered(was); },")
# ---- v0.12 patches
exec(open(os.path.join(SRC, 'patch12.py')).read())
exec(open(os.path.join(SRC, 'patch13.py')).read())
exec(open(os.path.join(SRC, 'patch14.py')).read())
exec(open(os.path.join(SRC, 'patch15.py')).read())
exec(open(os.path.join(SRC, 'patch16.py')).read())
exec(open(os.path.join(SRC, 'patch17.py')).read())
if os.path.exists(os.path.join(SRC, 'patch18.py')): exec(open(os.path.join(SRC, 'patch18.py')).read())
for _p in ('patch_g19.py', 'patch_s19.py'):
    if os.path.exists(os.path.join(SRC, _p)): exec(open(os.path.join(SRC, _p)).read())
open('/tmp/v21/r.js', 'w').write(js)
open('/tmp/v21/skipped.txt', 'w').write('\n----\n'.join(SKIP)); print('SKIPPED', len(SKIP))
head = open(os.path.join(SRC, 'r20_head.html')).read()
import re as _re
head = _re.sub(r'<title>.*?</title>', '<title>Scape · Act 1 (demo v0.17)</title>', head)
tail = open('/tmp/hero/r4_tail.html').read()
assets = open('/tmp/v14/ranch14_assets.json').read()
page = head + js + tail
def prep(a, b):
    global page
    c = page.count(a); assert c == 1, f'page anchor x{c}: {a[:90]!r}'
    page = page.replace(a, b)
prep('Act 1 · demo v0.11.2', 'Act 1 · demo v0.17')
prep('<span class="note">Scape · the ranch · v0.10.10', '<span class="note" hidden>Scape · Act 1 · v0.17 · the Climb: the world rebuilt as steps (the plains, the cherry terraces and the Hollow, Pond Country, the heath, the high plateau), Act 1 Parts A to E playable, the road east and Kindlewick stubbed · v0.16 · one style: the outlands drawn the way the ranch and the haven are (calm grass, clean paths, 3/4 fences) · v0.15 · the outlands filled in (people and things to find along every road), props redrawn in 3/4, the dream only deepens where it should, warmer nights, steadier companions · v0.14 · one open world (walk straight into the haven and the old stones), the outlands redrawn, calmer companions, the dream deepens the further you go, no sound effects · v0.13 · three days at the ranch, the dog, the walls of the havens, Kindlewick, the deeper dungeon, a world you can poke at · v0.12 · the outlands as one joined-up map (ranch, haven and the old stones in one walk), the dog leads the way, Lantern Lane and its rooms, coins, the satchel (I) and the general store · v0.10.10')
prep('<div><kbd>G</kbd> hide the quest line', '<div><kbd>I</kbd> the satchel: items, key items, coins</div>\n    <div><kbd>G</kbd> hide the quest line')
# the parallel colour grade (grade.js, /tmp/grade/README.txt): included through its documented hook when it is there
GRADE = os.path.join(SRC, 'grade15.js')
grade = open(GRADE).read()
prep('<script>\n{\nconst CYCLE_MINUTES', '<script>\n' + grade + '\n</script>\n<script>\n{\nconst CYCLE_MINUTES')
# gameplay: ungraded, except the Dream take blended in by the world's dream depth (V: a hidden dev override)
prep("  if (pipQ.length) { g.setTransform(1, 0, 0, 1, -cx, -cy);",
     "  if (window.ScapeGrade) ScapeGrade.apply(cv, g, gradeNight(), DREAM.k);   // v0.14: the dream depth; everything drawn after this stays ungraded\n  if (pipQ.length) { g.setTransform(1, 0, 0, 1, -cx, -cy);")
# the title / menu screen only: the measured TV look
prep("  drawWordmark(W / 2, Math.round(H * .14), s);", "  drawWordmark(W / 2, Math.round(H * .14), s);\n  if (window.ScapeGrade) ScapeGrade.applyTV(cv, g);")
prep("function go(d) { if (pending) return;",
     "function gradeNight() { const s = SCENES[scene]; if (s && s.timed) { const [a, b, t] = mixAt(hour); return NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; } return .45; }\nfunction go(d) { if (pending) return;")
# the volume slider goes (no sound); the setting reads off
prep('<div class="row"><span>Volume</span><input id="vol" type="range" min="0" max="100" step="5"><span id="volv">70</span></div>\n    <div class="small">Volume is a placeholder for now: only the hearing ruin\'s footsteps use it.</div>',
     '<div class="row"><span>Sound effects</span><span>Off</span></div>')
print('grade15.js included')
page = page.replace('__ASSETS__', assets, 1)
prep('<script>\n{\nconst CYCLE_MINUTES', '<script type="text/plain" id="land21">' + open('/tmp/v21/land21.rle.b64').read() + '</script>\n<script>\n{\nconst CYCLE_MINUTES')
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/v17/out/the-ranch-v0.17.html'
open(out, 'w').write(page)
print('ok', out, len(page))

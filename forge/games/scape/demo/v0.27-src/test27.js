// v0.27 fix tests, real key presses for every player action (teleports only to set up a scene). node test27.js PAGE
const {chromium} = require('playwright');
const PAGE = process.argv[2], OUT = '/tmp/qa27/shots/'; require('fs').mkdirSync(OUT, {recursive: true});
const only = process.argv[3] || 'all';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.evaluate(() => { localStorage.clear(); window.ScapeGrade && (ScapeGrade.apply = () => false); });
  const S = (fn, a) => p.evaluate(fn, a), E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms);
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const until = async (s, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await E(s)) return true; await wait(100); } return false; };
  const drain = async () => { for (let i = 0; i < 30; i++) { if (!(await E('!!convo'))) return; await p.keyboard.press('Enter'); await wait(250); } };
  const res = []; const check = (n, ok, x) => { res.push([n, !!ok]); console.log((ok ? 'OK   ' : 'FAIL ') + n + (ok ? '' : ' ' + JSON.stringify(x || '').slice(0, 300))); };
  const shot = n => p.screenshot({path: OUT + n + '.png'});
  // the black gate, then New game
  await p.keyboard.press('Enter'); await wait(800); await p.keyboard.press('Enter'); await wait(5000);
  check('new game starts', await E("scene === 'house' && story.day === 1"), await E('scene'));
  // ---- the title menu has Dungeon Mode
  check('Dungeon Mode on the title menu', await S(() => !!document.querySelector('[data-m=dng]')));

  if (only === 'all' || only === 'slip') {
    await p.keyboard.down('KeyQ'); await wait(400); const on0 = await E('slip.on'); await p.keyboard.up('KeyQ');
    check('dream slip locked on day 1 (Q does nothing)', !on0 && !(await E('slipOK27()')));
  }
  if (only === 'all' || only === 'rooster') {
    await E("story.awake = true; story.talkedGran = true; items.add('feed'); story.feedGot = true; __scape.setScene('out', 230, 168, 3); hour = 8; 1");
    await wait(600);
    // walk toward the hens with real keys until the moment starts
    let qte = false; for (let i = 0; i < 20 && !qte; i++) { await hold('ArrowRight', 150); qte = await E('QTE27.on || roo.st === "puff"'); }
    check('rooster: the wind-up starts near the hens', qte, await E('[hero.x, hero.y, roo.st]'));
    // miss it first: no Shift
    await until('roo.st === "back" || story.rooster', 6000); await drain();
    check('rooster: no Shift = not done, he goes back and tries again', !(await E('story.rooster')), await E('[roo.st, roo.knocks]'));
    // second go: wait for the quick-time moment, then Shift
    await E("say0 = 0; 1"); let on = false; for (let i = 0; i < 40 && !on; i++) { await hold('ArrowLeft', 60); await hold('ArrowRight', 60); on = await E('QTE27.on'); }
    await wait(80); await shot('r1-rooster-qte');
    const kc = await S(() => { const k = document.getElementById('kc'); return {on: k.classList.contains('on'), q: k.classList.contains('qte27'), txt: k.textContent}; });
    check('rooster: quick-time moment shows Shift + "to dodge"', on && kc.on && kc.q && /Shift/.test(kc.txt) && /to dodge/.test(kc.txt), kc);
    const slow = await E('slipStep(0)[0] < .5'); check('rooster: the world slows during the moment', slow);
    await p.keyboard.press('ShiftLeft'); await until('story.rooster', 5000);
    check('rooster: Shift in time = done', await E('story.rooster'), await E('[roo.st, roo.dodged]'));
  }
  if (only === 'all' || only === 'say') {
    await E("say('The air goes cold.', 2.4); 1"); const d1 = await E('sayT'); check('scenic line stays 3x as long', d1 > 7, d1);
    await p.keyboard.press('Enter'); await wait(150); check('Enter clears a scenic line', !(await S(() => document.getElementById('say').classList.contains('on'))));
    await E("say('That\\'s the chores. Grandma will want to know.', 3); 1"); await wait(9000);
    check('plot line still up after 9 s, Enter keycap shown', await S(() => { const s = document.getElementById('say'); return s.classList.contains('on') && !!s.querySelector('.k27'); }));
    await shot('s1-plot-line'); await p.keyboard.press('Enter'); await wait(150);
    check('Enter clears a plot line', !(await S(() => document.getElementById('say').classList.contains('on'))));
  }
  if (only === 'all' || only === 'shed') {
    await E("Object.assign(story, {day: 3, talkedGran: true, eggs: true, haven1: true, chased: true, dungeon1Done: true, home2: true, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true, jamDone: true}); dogC.on = false;" +
      "Object.assign(S17(), {keep: 'shawl17', held: true, stones: true, atGate: true, vouched: true, chair: true, shedOK: true, shedSeen: true, hd: 1, boards: 1, boardHd: 0}); __scape.setScene('shed17', 114, 130, 1); hour = 9.5; 1");
    await wait(600); await drain(); await E("sayEl.classList.remove('on'); 1"); const lab = await E("(q => q ? (typeof q.label === 'function' ? q.label() : q.label) : null)(interactNear())");
    check('day in the shed: the cot offers "to rest till dark"', lab === 'to rest till dark', lab);
    const qt = await E('questText()'); check('quest line says come dark, the shed', /dark/i.test(qt), qt);
    await p.keyboard.press('Enter'); await wait(1200); await until('!cut', 12000); await wait(800);
    check('rested till dusk', await E('hour >= 18.5 && hour < 20'), await E('hour'));
    // walk to the loose board with real keys
    for (let i = 0; i < 40; i++) { const l = await E("(q => q ? (typeof q.label === 'function' ? q.label() : q.label) : null)(interactNear())"); if (l === 'to listen') break; const [hx, hy] = await E('[hero.x, hero.y]'); await hold(hy > 88 && hx < 164 ? 'ArrowRight' : hy > 84 ? 'ArrowUp' : hx > 130 ? 'ArrowLeft' : 'ArrowUp', 120); }
    const l2 = await E("(q => q ? (typeof q.label === 'function' ? q.label() : q.label) : null)(interactNear())"); await shot('h1-board-dusk');
    check('the board says "to listen" at dusk', l2 === 'to listen', [l2, await E('[hero.x, hero.y]')]);
    await p.keyboard.press('Enter'); await wait(400); await drain();
    check('night 2 talk: "Out the gate, then. Morning."', await E('S17().boards === 2 && S17().joinNext'), await E('S17()'));
    const lab3 = await E("__scape.setScene('shed17', 114, 130, 1); 1") && await wait(400) || await E("(q => q ? (typeof q.label === 'function' ? q.label() : q.label) : null)(interactNear())");
    check('then the cot says "to sleep"', lab3 === 'to sleep', lab3);
  }
  if (only === 'all' || only === 'packs') {
    await E("story.ranger = true; 1");
    const pk = await E('PK22.packs.find(q => !q.done && !q.bad)'); 
    await E("PK22.packs.forEach(q => { q.list = null; q.snapped = false; q.done = false; q.bad = false; }); 1"); await E(`__scape.setScene('wild', ${pk.x + 40}, ${pk.y}, 2); hour = 12; 1`); await wait(1500);
    check('day: no pack wakes or shows near a pack spot', await E('!PK22.cur && !SCENES.wild.fight && !PK22.packs.some(q => q.list)'));
    await E('hour = 22; 1'); await hold('ArrowLeft', 500); await wait(1200);
    check('night: the pack is there', await E('!!PK22.cur || PK22.packs.some(q => q.list)'), await E('[!!PK22.cur]'));
    await E('if (PK22.cur) pk22End(false); hour = 12; 1');
  }
  if (only === 'all' || only === 'dam') {
    await E("Object.assign(story, {day: 3, d3talk: true, ambush: false, dogGone: false, granGone: false, hasDog: true}); dogC.on = true; dogC.st = 'heel'; story.s17.damT = 0; 1");
    const D = await E('[DAM.edge[0], DAM.edge[1], AMB.x, AMB.y]');
    await E(`__scape.setScene('wild', ${D[0] - 20}, ${D[1] + 10}, 1); hour = 10; SIGNS17.sat = true; S17().damT = 200; S17().signs = 2; 1`); await wait(1200);
    check('dam: the signs are in, the light starts going', await E('DAM27.ready'), await E('[S17().damT, S17().signs, scene]'));
    // walk well away from the bank with real keys
    await hold('ArrowLeft', 4500); await hold('ArrowUp', 2500); const away = await E('[hero.x, hero.y]'); console.log('DAM', D, 'away', away, await E('ambArena(hero.x, hero.y)'));
    await until('hour >= 18.25', 70000); await wait(1500);
    const st = await E('[scene, hero.x, hero.y, questText()]');
    check('dusk while away: no snap back, no fight', st[0] === 'wild' && Math.hypot(st[1] - away[0], st[2] - away[1]) < 80, {st, away});
    check('dusk while away: the line points back to the dam', /dam/.test(st[3]), st[3]);
    await shot('d1-dusk-away');
    // walk back to the bank
    for (let i = 0; i < 40 && (await E("scene === 'wild'")); i++) { const [hx, hy] = await E('[hero.x, hero.y]'); await hold(Math.abs(hx - D[2]) > 30 ? (hx < D[2] ? 'ArrowRight' : 'ArrowLeft') : (hy < D[3] ? 'ArrowDown' : 'ArrowUp'), 200); }
    const st2 = await E('[scene, hero.x, hero.y]'); await shot('d2-ambush');
    check('back at the bank: the danger comes (no teleport)', st2[0] === 'ambush', st2);
  }
  if (only === 'all' || only === 'slip2') {
    await E("Object.assign(story, {day: 2, chased: true, dungeon1Done: false, ambush: false, dogGone: false, slip27: false}); 1");
    const ok0 = await E('slipOK27()'); check('slip still locked before the spirit wood', !ok0);
    await E("__scape.setScene('dungeon', 200, 200, 1); 1"); await wait(1200); await drain(); await wait(300);
    await E("const s = spirits[0]; s.x = hero.x + 30; s.y = hero.y; s.state = 'windup'; s.t = 1; 1"); await wait(600);
    check('spirit wood: the first wind-up slows the world (slip arrives)', await E('story.slip27'), await E('[spirits.map(s=>s.state)]'));
    await shot('e1-slip-arrives'); await wait(2600);
    await p.keyboard.down('KeyQ'); await wait(300); const on1 = await E('slip.on'); await p.keyboard.up('KeyQ');
    check('then Q holds the dream slip', on1);
  }
  check('zero console errors', errs.length === 0, errs.slice(0, 3));
  console.log(JSON.stringify({n: res.length, fails: res.filter(r => !r[1]).length})); await b.close(); })();

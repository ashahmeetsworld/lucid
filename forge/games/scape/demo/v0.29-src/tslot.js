const {chromium} = require('playwright'); const fs = require('fs');
const PAGE = 'file:///tmp/slot/FINAL.html', OUT = '/tmp/slottest/';
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: 1280, height: 800}}); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const wait = ms => p.waitForTimeout(ms); const E = s => p.evaluate(s => __slot.ev(s), s);
  const L = (...a) => console.log(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '));
  const boot = async () => { await p.goto(PAGE, {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__slot, null, {timeout: 180000}); await wait(800); await p.keyboard.press('Enter'); await wait(1200); };
  const menuTo = async target => { // real arrow keys until the selected row's data-m is target
    for (let i = 0; i < 30; i++) { const m = await E('MENU[menuI] && MENU[menuI].dataset.m'); if (m === target) return true; await p.keyboard.press('ArrowDown'); await wait(80); } return false; };
  const ok = (name, v) => { L((v ? 'PASS ' : 'FAIL ') + name); if (!v) process.exitCode = 1; };
  await boot();
  // his situation now: he jumped with the OLD menu, so the live save is the jump game and his own run sits aside
  const J = await E('JUMP27.map(j => j[2])');
  await p.evaluate(([own, jumped]) => { localStorage.clear(); localStorage.setItem('scape.save.mine27', own); localStorage.setItem('scape.jump27.active', '1'); localStorage.setItem('scape.save.v013', jumped); }, [J[0], J[2]]);
  await boot();
  ok('migration: old live save stays slot 1', JSON.parse(await E('localStorage.getItem(slotKey(1))')).scene === 'haven');
  ok('migration: kept-aside save -> slot 2', JSON.parse(await E('localStorage.getItem(slotKey(2))')).scene === 'out');
  ok('migration: old aside keys gone', await E('!localStorage.getItem(MINE27) && !localStorage.getItem(ACT27)'));
  ok('title menu unchanged', JSON.stringify(await E('MENU.map(b => b.textContent)')) === JSON.stringify(['New game', 'Continue', 'Dungeon Mode', 'Jump to a story beat', 'Settings', 'Controls']));
  await p.screenshot({path: OUT + '1-title.png'});
  // jump to Day 3 morning into slot 3, real keys
  await menuTo('jump'); await p.keyboard.press('Enter'); await wait(300);
  ok('no "Back to my own save" row', !(await E('MENU.some(b => b.dataset.m === "jmine")')));
  await menuTo('j4'); await p.screenshot({path: OUT + '2-jump-list.png'}); await p.keyboard.press('Enter'); await wait(300);
  L('slot picker:', await E('MENU.map(b => b.textContent)'));
  await menuTo('s49_3'); await p.screenshot({path: OUT + '3-slot-pick.png'}); await p.keyboard.press('Enter');
  await wait(6000);
  ok('jump started day 3 in slot 3', await E('!TITLE && story.day === 3 && slotCur() === 3'));
  ok('jump already saved in slot 3', JSON.parse(await E('localStorage.getItem(slotKey(3))')).story.day === 3);
  ok('slots 1 and 2 untouched', JSON.parse(await E('localStorage.getItem(slotKey(1))')).scene === 'haven' && JSON.parse(await E('localStorage.getItem(slotKey(2))')).scene === 'out');
  // play a little with real keys: walk, then pause (which saves)
  await p.keyboard.down('ArrowDown'); await wait(900); await p.keyboard.up('ArrowDown'); await p.keyboard.down('ArrowRight'); await wait(700); await p.keyboard.up('ArrowRight'); await wait(300);
  await E('inv.coins = (inv.coins || 0) + 7; story.slotTest49 = true; 1');
  const before = await E('({scene, x: Math.round(hero.x), y: Math.round(hero.y), coins: inv.coins, day: story.day, hour: +hour.toFixed(2)})'); L('before save:', before);
  await p.keyboard.press('Escape'); await wait(500);
  const sv = JSON.parse(await E('localStorage.getItem(slotKey(3))'));
  ok('pause saved progress into slot 3', sv.x === before.x && sv.y === before.y && sv.story.slotTest49 === true);
  // close the tab and come back
  await boot();
  ok('after reload: Continue enabled', await E('!titleEl.querySelector("[data-m=cont]").disabled'));
  await menuTo('cont'); await p.keyboard.press('Enter'); await wait(300);
  await p.screenshot({path: OUT + '4-continue-pick.png'});
  ok('continue picker preselects slot 3 (last played)', (await E('MENU[menuI].dataset.m')) === 's49_3');
  await p.keyboard.press('Enter'); await wait(6000);
  const after = await E('({scene, x: Math.round(hero.x), y: Math.round(hero.y), coins: inv.coins, day: story.day, hour: +hour.toFixed(2)})'); L('after continue:', after);
  ok('Continue lands where he left (scene, spot, day, coins, flag)', after.scene === before.scene && Math.abs(after.x - before.x) < 12 && Math.abs(after.y - before.y) < 12 && after.day === 3 && after.coins === before.coins && await E('story.slotTest49 === true'));
  await p.screenshot({path: OUT + '5-continued.png'});
  // switch to slot 2 (his old run) from the pause menu
  await p.keyboard.press('Escape'); await wait(500); await menuTo('cont'); await p.keyboard.press('Enter'); await wait(300); await menuTo('s49_2'); await p.keyboard.press('Enter'); await wait(6000);
  ok('slot 2 loads day 1 run, no day-3 flag leaks', await E('!TITLE && story.day === 1 && slotCur() === 2 && story.slotTest49 !== true'));
  // and back to slot 3
  await p.keyboard.press('Escape'); await wait(500); await menuTo('cont'); await p.keyboard.press('Enter'); await wait(300); await menuTo('s49_3'); await p.keyboard.press('Enter'); await wait(6000);
  ok('back on slot 3: day 3 + flag', await E('story.day === 3 && slotCur() === 3 && story.slotTest49 === true'));
  // New game into a full slot asks once more
  await p.keyboard.press('Escape'); await wait(500); await menuTo('new'); await p.keyboard.press('Enter'); await wait(300); await menuTo('s49_1'); await p.keyboard.press('Enter'); await wait(300);
  ok('full slot asks to confirm', /overwrite/.test(await E('MENU[menuI].textContent')) && await E('TITLE'));
  await p.screenshot({path: OUT + '6-overwrite.png'});
  await p.keyboard.press('Enter'); await wait(6000);
  ok('new game in slot 1, others kept', await E('!TITLE && story.day === 1 && scene === "house" && slotCur() === 1 && !!localStorage.getItem(slotKey(2)) && !!localStorage.getItem(slotKey(3))'));
  // Back from the jump slot picker returns to the beat list
  await p.keyboard.press('Escape'); await wait(500); await menuTo('jump'); await p.keyboard.press('Enter'); await wait(200); await menuTo('j5'); await p.keyboard.press('Enter'); await wait(200); await menuTo('s49_back'); await p.keyboard.press('Enter'); await wait(200);
  ok('Back returns to the beat list', await E('!!jump27.saved && MENU.some(b => b.dataset.m === "j5")'));
  await menuTo('jback'); await p.keyboard.press('Enter'); await wait(200);
  ok('Back again: title menu', JSON.stringify(await E('MENU.map(b => b.dataset.m)')) === JSON.stringify(['new', 'cont', 'dng', 'jump', 'set', 'ctl']));
  const total = await E('Object.keys(localStorage).filter(k => k.startsWith("scape.")).reduce((n, k) => n + localStorage.getItem(k).length, 0)'); L('scape.* bytes:', total);
  L('page errors:', errs.slice(0, 5)); ok('no page errors', errs.length === 0);
  await b.close(); })();

const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; p.on('pageerror', e => errs.push(e.message));
 const boot = async () => { await p.goto('file:///tmp/qa30/J.html', {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__slot, null, {timeout: 180000}); await p.waitForTimeout(600); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); };
 await boot(); await p.evaluate(() => localStorage.clear()); await boot();
 const E = s => p.evaluate(s => __slot.ev(s), s), w = ms => p.waitForTimeout(ms);
 const menuTo = async t => { for (let i = 0; i < 60; i++) { if (await E('MENU[menuI] && MENU[menuI].dataset.m') === t) return true; await p.keyboard.press('ArrowDown'); await w(60); } return false; };
 const n = await E('JUMP27.length'); console.log('entries', n, JSON.stringify(await E('JUMP27.map(j => j[1])')));
 await menuTo('jump'); await p.keyboard.press('Enter'); await w(300); await p.screenshot({path: '/tmp/qa30/menu.png'}); console.log('rows', JSON.stringify(await E('[...jump27.el.querySelectorAll(".mh28,.eh28,button")].map(x => x.textContent)')));
 await menuTo('jback'); await p.keyboard.press('Enter'); await w(300);
 const bad = [];
 for (let k = 0; k < n; k++) {
  const real = k === n - 1 || k === 6 || k === 11;   // real keys through the menu for these; the rest via the same menu calls
  if (real) { await menuTo('jump'); await p.keyboard.press('Enter'); await w(300); await menuTo('j' + k); await p.keyboard.press('Enter'); await w(300); await menuTo('s49_1'); await p.keyboard.press('Enter'); await w(250); if (await E('TITLE')) { await p.keyboard.press('Enter'); } }
  else { await E(`menuGo('jump'); menuGo('j${k}'); 1`); await w(200); await E(`menuGo('s49_1'); if (TITLE && SLOT.saved) menuGo('s49_1'); 1`); }
  await w(5200); for (let i = 0; i < 6 && await E('!!(convo || cut)'); i++) { await p.keyboard.press('Enter'); await w(400); }
  await p.keyboard.down('ArrowLeft'); await w(300); await p.keyboard.up('ArrowLeft'); await w(200);
  const r = JSON.parse(await E(`JSON.stringify({t: JUMP27[${k}][1], TITLE, scene, x: hero.x|0, y: hero.y|0, free: free(hero.x, hero.y), quest: questText(), party: party.map(q => q.id), slot: slotCur(), saved: !!localStorage.getItem(SAVE_KEY)})`));
  const ok = !r.TITLE && r.free && r.saved; if (!ok) bad.push(r.t); console.log(ok ? 'OK  ' : 'FAIL', JSON.stringify(r)); await p.screenshot({path: `/tmp/qa30/j${String(k).padStart(2,'0')}.png`});
  // pause and Continue (one save -> straight in)
  if (real) { const before = await E('[scene, hero.x|0, hero.y|0]'); await p.keyboard.press('Escape'); await w(500); await menuTo('cont'); await p.keyboard.press('Enter'); await w(300); if (await E('TITLE && !!SLOT.saved')) { await p.keyboard.press('Enter'); } await w(5000);
    const after = await E('[scene, hero.x|0, hero.y|0, TITLE]'); console.log('  continue:', JSON.stringify(before), '->', JSON.stringify(after)); if (after[0] !== before[0] || Math.abs(after[1]-before[1]) > 24 || after[3]) bad.push('continue ' + r.t); }
  await p.keyboard.press('Escape'); await w(500);
 }
 console.log('BAD', bad); console.log('errs', errs.slice(0,5)); await b.close(); })();

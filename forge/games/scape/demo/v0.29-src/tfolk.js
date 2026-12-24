const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; p.on('pageerror', e => errs.push(e.message));
 await p.goto('file:///tmp/inv/FIX.html', {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__folk35, null, {timeout: 180000});
 await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
 const E = s => p.evaluate(s => __slot.ev(s), s), w = ms => p.waitForTimeout(ms);
 const hold = async (k, ms) => { await p.keyboard.down(k); await w(ms); await p.keyboard.up(k); };
 // real keys: title > Jump > Day 3 morning > slot
 const menuTo = async t => { for (let i = 0; i < 30; i++) { if (await E('MENU[menuI] && MENU[menuI].dataset.m') === t) return; await p.keyboard.press('ArrowDown'); await w(80); } };
 await menuTo('jump'); await p.keyboard.press('Enter'); await w(300); await menuTo('j4'); await p.keyboard.press('Enter'); await w(300); await p.keyboard.press('Enter'); await w(6000);
 console.log('day', await E('story.day'), 'TITLE', await E('TITLE'));
 await E(`__scape.setScene('wild', 310, 3690, 2); 1`); await w(800);
 await hold('ArrowUp', 900); await w(400);
 console.log('by the farm door:', await E('JSON.stringify([hero.x|0, hero.y|0, (q => q ? q.label : "none")(interactPrompt())])'));
 await p.screenshot({path: '/tmp/inv/after-door.png'});
 await E(`__scape.setScene('wild', 262, 3666, 0); 1`); await w(800);
 await p.screenshot({path: '/tmp/inv/after-sign-front.png'});
 console.log('errs', errs.slice(0,3)); await b.close(); })();

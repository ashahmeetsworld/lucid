const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1280,height:800}}); const errs=[]; p.on('pageerror', e => errs.push(e.message));
 await p.goto('file:///tmp/inv/' + (process.argv[2]||'FIX.html'), {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__folk35, null, {timeout: 180000});
 await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
 const {w, E, goTo, drain, S} = require('./lib.js')(p);
 await E(`localStorage.setItem(SAVE_KEY, JUMP27[4][2]); menuGo('cont'); 1`); await w(5000);
 await E(`story.d3am = true; story.d3s31 = 1; story.hasDog = true; dogC.on = true; __scape.setScene('wild', HEN17.x + 40, HEN17.y + 20, 3); 1`); await w(1200);
 console.log(await E('JSON.stringify([HEN17, S17().hen, free(HEN17.x, HEN17.y)])')); await p.screenshot({path: '/tmp/inv/h0.png'});
 for (let i = 0; i < 4; i++) { const [hx, hy] = await E('[HEN17.x, HEN17.y]'); await goTo(hx + 8, hy + 6, 10, 40); await S('near hen ' + i); await p.keyboard.press('Enter'); await w(700); await drain(); await w(300);
   console.log(await E('JSON.stringify([HEN17.x|0, HEN17.y|0, HEN17.n, S17().hen])')); await p.screenshot({path: `/tmp/inv/h${i+1}.png`}); }
 console.log(errs.slice(0,3)); await b.close(); })();

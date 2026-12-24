// Dungeon Mode list, real keys: title -> Dungeon Mode -> entry N -> walk around. node weldtest.js build.html outdir N
const {chromium} = require('playwright'); const [,, F, O, N] = process.argv;
(async () => { const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1280, height: 720}}), E = []; p.on('pageerror', e => E.push(e.message));
  await p.goto(/^http/.test(F) ? F : 'file://' + F, {waitUntil: 'load'}); await p.waitForTimeout(1500); await p.keyboard.press('Enter'); await p.waitForTimeout(2500); await p.screenshot({path: `${O}/w${N}-title.png`});
  const t = p.getByText(/dungeon mode/i).first(); if (await t.count()) await t.click({timeout: 5000}).catch(e => E.push('click ' + e.message.slice(0, 80))); await p.waitForTimeout(600);
  const list = await p.evaluate(() => [...document.querySelectorAll('#dngPick button')].map(b => b.textContent)); await p.screenshot({path: `${O}/w${N}-list.png`});
  for (let i = 0; i < +N; i++) await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(3500);
  for (const k of ['KeyW', 'KeyA', 'KeyD', 'KeyW']) { await p.keyboard.down(k); await p.waitForTimeout(k === 'KeyW' ? 1600 : 250); await p.keyboard.up(k); } await p.keyboard.press('Space'); await p.waitForTimeout(500); await p.screenshot({path: `${O}/w${N}-play.png`});
  const f = p.frames().find(f => f !== p.mainFrame()); const st = f ? await f.evaluate(() => { try { return {title: document.title, ent: window.__entOn, mode, at: [BOY.x | 0, BOY.y | 0]}; } catch (e) { return {title: document.title}; } }) : 'NO FRAME';
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); const back = f ? await f.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /title/i.test(b.textContent) && b.offsetParent); if (b) b.click(); return b ? b.textContent : null; }) : null; await p.waitForTimeout(1200);
  console.log(JSON.stringify({N, list, st, back, frameGone: !(await p.$('#dngFrame')), errors: E.slice(0, 4)})); await b.close(); })();

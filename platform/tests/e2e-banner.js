const { chromium } = require('playwright');
const API = process.env.LUCID_API || 'http://localhost:8787';
const email = `ban+${Date.now()}@example.com`, password = 'banner horse battery';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const res = []; const check = (n, ok, d = '') => { res.push({ n, ok, d }); console.log(ok ? 'PASS' : 'FAIL', '·', n, d ? '· ' + d : ''); };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const w = await ctx.newPage();
  await w.goto(API + '/');
  await w.click('[data-tab="create"]'); await w.fill('#f-email', email); await w.fill('#f-handle', 'ban' + String(Date.now()).slice(-5)); await w.fill('#f-pass', password);
  await w.click('#go'); await w.waitForSelector('#code', { timeout: 60000 }); await w.click('#cont'); await w.waitForSelector('.tiles');
  const title = () => w.textContent('.hero h1');
  const games = await w.$$eval('.tile', t => t.map(x => x.dataset.open));
  // 1. twitch: count full-screen repaints while idle (no mouse over tiles) and pause the slideshow by hovering the hero
  await w.mouse.move(700, 300);
  await w.evaluate(() => { window.__repaints = 0; new MutationObserver(m => { for (const r of m) if ([...r.addedNodes].some(n => n.classList && n.classList.contains('shell'))) window.__repaints++; }).observe(document.querySelector('#app') || document.body, { childList: true }); });
  // hover a tile to stop the slideshow during the idle count
  await w.hover(`.tile[data-open="${games[0]}"]`);
  await sleep(Number(process.env.IDLE || 75000));
  const rp = await w.evaluate(() => window.__repaints);
  check('idle on the library: no full-screen repaints (no twitch)', rp === 0, `${rp} repaints in ${(Number(process.env.IDLE || 75000) / 1000)} s`);
  // 2. hover follows
  const want = await w.$eval(`.tile[data-open="${games[1]}"] .tile-name`, e => e.textContent.trim());
  await w.hover(`.tile[data-open="${games[1]}"]`); await sleep(900);
  check('banner shows the game you hover', (await title()).trim().toLowerCase() === want.toLowerCase(), `${await title()}`);
  await w.screenshot({ path: '/tmp/bantest/hover.png' });
  await sleep(9000);
  check('banner stays while you hover (no slideshow)', (await title()).trim().toLowerCase() === want.toLowerCase());
  // 3. slideshow
  await w.mouse.move(1000, 150); const t0 = await title(); await sleep(8500);
  const t1 = await title();
  check('not hovering: banner slides to the next game on its own', t1 !== t0, `${t0} -> ${t1}`);
  await sleep(7500); const t2 = await title();
  check('and keeps going', t2 !== t1, `${t1} -> ${t2}`);
  await w.screenshot({ path: '/tmp/bantest/slide.png' });
  // 4. banner buttons still work after a swap
  await w.click('.hero [data-open]'); await sleep(600);
  check('Game page button on the swapped banner works', await w.evaluate(() => !!document.querySelector('.detail')));
  const f = res.filter(r => !r.ok).length; console.log(`RESULT: ${f ? 'FAIL' : 'PASS'} (${res.length - f}/${res.length})`);
  require('fs').writeFileSync('/tmp/bantest/results.json', JSON.stringify({ at: new Date().toISOString(), api: API, results: res }, null, 2));
  await b.close();
})().catch(e => { console.error('ERROR', e.message); process.exit(1); });

const { chromium } = require('playwright');
const API = process.env.LUCID_API || 'http://localhost:8787';
const email = `dl+${Date.now()}@example.com`, password = 'download horse battery';
const GAME = process.env.GAME || 'sync-test';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); const w = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await w.goto(API + '/');
  await w.click('[data-tab="create"]'); await w.fill('#f-email', email); await w.fill('#f-handle', 'dl' + String(Date.now()).slice(-5)); await w.fill('#f-pass', password);
  await w.click('#go'); await w.waitForSelector('#code', { timeout: 60000 }); await w.click('#cont'); await w.waitForSelector('.tiles');
  await w.click(`[data-open="${GAME}"]`); await sleep(800);
  await w.evaluate(() => { window.__anim = 0; window.__shell = 0; document.addEventListener('animationstart', e => { if (/fade|hero/i.test(e.animationName) || e.target.classList.contains('fade-in')) window.__anim++; }, true);
    new MutationObserver(m => { for (const r of m) if ([...r.addedNodes].some(n => n.classList && n.classList.contains('shell'))) window.__shell++; }).observe(document.querySelector('#app'), { childList: true }); });
  await w.click(`[data-playnew="${GAME}"]`);
  await w.waitForSelector('.player iframe', { timeout: 120000 });
  console.log(JSON.stringify(await w.evaluate(() => ({ entryAnimations: window.__anim, fullRepaints: window.__shell }))));
  await b.close();
})();

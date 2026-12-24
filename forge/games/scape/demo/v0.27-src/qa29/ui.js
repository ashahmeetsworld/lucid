const {chromium} = require('playwright');
(async () => { const b = await chromium.launch();
  // A: platform mode on the final page
  { const p = await b.newPage({viewport: {width: 1280, height: 720}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.lucidPlatform = {saveNow() {}}; });
    await p.goto('file:///tmp/v21/FINAL.html', {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000}); await p.waitForTimeout(1500);
    const s0 = await p.evaluate(() => ({gate: !!document.getElementById('gate20') && getComputedStyle(document.getElementById('gate20')).display !== 'none', fs: !!document.getElementById('fsbtn') && getComputedStyle(document.getElementById('fsbtn')).display !== 'none', title: __scape.TITLE, audio: window.S20 ? JSON.stringify((({cur, want}) => ({cur, want}))(S20.state())) : 'none'}));
    await p.screenshot({path: '/tmp/clips/platform-title.png'});
    await p.keyboard.press('Enter'); await p.waitForTimeout(800);
    const s1 = await p.evaluate(() => ({title: __scape.TITLE, audio: window.S20 ? JSON.stringify((({cur, want}) => ({cur, want}))(S20.state())) : 'none'}));
    await p.keyboard.press('Enter'); await p.waitForTimeout(6000);
    const s2 = await p.evaluate(() => ({title: __scape.TITLE, scene: __scape.scene}));
    console.log('PLATFORM before key', JSON.stringify(s0), '| after 1st Enter', JSON.stringify(s1), '| after 2nd Enter', JSON.stringify(s2), 'errs', errs.slice(0, 2)); await p.close(); }
  // B: plain link keeps the gate
  { const p = await b.newPage({viewport: {width: 1280, height: 720}});
    await p.goto('file:///tmp/v21/FINAL.html', {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000}); await p.waitForTimeout(2500);
    console.log('PLAIN gate shown', await p.evaluate(() => !!document.getElementById('gate20') && getComputedStyle(document.getElementById('gate20')).display !== 'none'), 'fs shown', await p.evaluate(() => !!document.getElementById('fsbtn') && getComputedStyle(document.getElementById('fsbtn')).display !== 'none')); await p.close(); }
  // C: jump menu grouped, keyboard to a beat
  { const p = await b.newPage({viewport: {width: 1280, height: 900}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000}); await p.waitForTimeout(1500);
    const labels = await p.evaluate(() => [...document.querySelectorAll('#menu button, .menu button, button')].map(b => b.textContent.trim()).filter(Boolean).slice(0, 10));
    await p.evaluate(() => __k28.ev("menuGo('jump')")); await p.waitForTimeout(500); await p.screenshot({path: '/tmp/clips/jump-menu.png'});
    const tree = await p.evaluate(() => [...document.querySelectorAll('#jump27 .box > *')].map(e => (e.tagName === 'BUTTON' ? '   - ' : e.className === 'eh28' ? '  ' : '') + e.textContent));
    for (let i = 0; i < 5; i++) { await p.keyboard.press('ArrowDown'); await p.waitForTimeout(120); }
    const sel = await p.evaluate(() => document.querySelector('#jump27 button.sel')?.textContent);
    await p.keyboard.press('Enter'); await p.waitForTimeout(7000);
    console.log('MENU', labels.join(' | ')); console.log(tree.join('\n')); console.log('selected', sel, '-> scene', await p.evaluate(() => __scape.scene), 'day', await p.evaluate(() => __scape.story.day), 'errs', errs.slice(0, 2)); await p.close(); }
  await b.close(); })();

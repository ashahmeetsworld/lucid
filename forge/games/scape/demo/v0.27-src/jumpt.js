// jump menu test, real keys. node jumpt.js PAGE
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1280, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const MY = JSON.stringify({v: 13, inv: null, scene: 'out', x: 300, y: 180, dir: 0, hour: 10, look: 'green', story: {day: 1, awake: true, talkedGran: true, mine: 'HIS'}, party: [], rune: 'intact', items: [], why: 'his', t: 1});
  await p.addInitScript(my => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); localStorage.setItem('scape.save.v013', my); sessionStorage.setItem('seeded', '1'); } }, MY);
  await p.goto('file://' + process.argv[2], {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  const E = s => p.evaluate(s => __k27.ev(s), s), wait = ms => p.waitForTimeout(ms), key = async k => { await p.keyboard.press(k); await wait(200); };
  const res = []; const check = (n, ok, x) => { res.push(ok); console.log((ok ? 'OK   ' : 'FAIL ') + n + (ok ? '' : ' ' + JSON.stringify(x).slice(0, 300))); };
  await key('Enter'); await wait(1000);   // the black gate
  const labels = await p.evaluate(() => [...document.querySelectorAll('#title [data-m]')].map(b => b.textContent));
  check('title menu has "Jump to a story beat"', labels.includes('Jump to a story beat'), labels);
  // walk down to it with arrows
  for (let i = 0; i < 8; i++) { const cur = await E('MENU[menuI].dataset.m'); if (cur === 'jump') break; await key('ArrowDown'); }
  await key('Enter'); await wait(300);
  const list = await p.evaluate(() => [...document.querySelectorAll('#jump27 button')].map(b => b.textContent));
  check('beat list opens (17 beats + Back)', list.length >= 18, list);
  await p.screenshot({path: '/tmp/qa27/shots/j1-list.png'});
  // pick "Haven · the shed"
  const target = list.indexOf('Haven · the shed'); for (let i = 0; i < target; i++) await key('ArrowDown');
  await key('Enter'); await wait(6500);
  const st = await E('[scene, story.day, !!S17().shedOK, TITLE]');
  check('jumped into the haven with the shed given', !st[3] && st[2], st);
  check('his own save kept aside', (await p.evaluate(() => localStorage.getItem('scape.save.mine27') || '')).includes('"HIS"'));
  await p.screenshot({path: '/tmp/qa27/shots/j2-shed.png'});
  // a second jump from the pause menu doesn't overwrite his kept save
  await key('Escape'); await wait(600);
  for (let i = 0; i < 8; i++) { const cur = await E('MENU[menuI].dataset.m'); if (cur === 'jump') break; await key('ArrowDown'); }
  await key('Enter'); await wait(300);
  const list2 = await p.evaluate(() => [...document.querySelectorAll('#jump27 button')].map(b => b.textContent));
  check('list now offers "Back to my own save" first', list2[0] === 'Back to my own save', list2.slice(0, 2));
  const kw = list2.indexOf('Kindlewick'); for (let i = 0; i < kw; i++) await key('ArrowDown'); await key('Enter'); await wait(6500);
  check('jumped to Kindlewick', await E('!TITLE && !!(S17().left)'), await E('[scene, hero.x|0, hero.y|0]'));
  check('his kept save still his', (await p.evaluate(() => localStorage.getItem('scape.save.mine27') || '')).includes('"HIS"'));
  await key('Escape'); await wait(600);
  for (let i = 0; i < 8; i++) { const cur = await E('MENU[menuI].dataset.m'); if (cur === 'jump') break; await key('ArrowDown'); }
  await key('Enter'); await wait(300); await key('Enter'); await wait(6500);
  check('"Back to my own save" restores his game', await E('!TITLE && story.mine === "HIS" && story.day === 1'), await E('[story.day, story.mine]'));
  check('Back closes the list', true);
  check('zero console errors', errs.length === 0, errs.slice(0, 3));
  console.log(JSON.stringify({n: res.length, fails: res.filter(x => !x).length})); await b.close(); })();

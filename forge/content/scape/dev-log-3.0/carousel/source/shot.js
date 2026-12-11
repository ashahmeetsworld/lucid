// Render the end state of every slide as PNG (and the hook's logo-free cover)
const {chromium} = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1080, height: 1350}});
  fs.mkdirSync('png', {recursive: true});
  const files = fs.readdirSync('.').filter(f => /^s\d\d\.html$/.test(f)).sort();
  for (const f of files) {
    await p.goto('file://' + process.cwd() + '/' + f);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.evaluate(() => { for (const a of document.getAnimations()) a.finish(); });
    await p.waitForTimeout(100);
    const k = f.slice(1, 3);
    if (k === '01') {
      await p.evaluate(() => document.querySelector('.logo').style.visibility = 'hidden');
      await p.screenshot({path: 'png/slide-01-cover.png'});
      await p.evaluate(() => document.querySelector('.logo').style.visibility = 'visible');
    }
    await p.screenshot({path: `png/slide-${k}.png`});
  }
  await b.close();
})();

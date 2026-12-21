// Renders the Catalyst share image: node web/og/render.js -> web/og.jpg (1200x630)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'og.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, '..', 'og.jpg'), type: 'jpeg', quality: 90 }); await b.close(); console.log('web/og.jpg');
})();

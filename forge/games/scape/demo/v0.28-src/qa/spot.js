const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 960, height: 600}});
  await p.goto('file:///tmp/v21/PAGE.html', {waitUntil: 'domcontentloaded', timeout: 180000});
  await p.waitForFunction(() => window.__scape && window.__scape.wlReady, null, {timeout: 180000});
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
  const E = s => p.evaluate(s => __k31.ev(s), s);
  const pts = JSON.parse(process.argv[2]);
  console.log('cleared', await E('IW31.done + " " + IW31.cleared').catch(()=>'?'));
  for (const [x, y, name] of pts) {
    await E(`story.day = 3; hour = 11; dogC.on = false; __scape.setScene('wild', ${x}, ${y}, 0); 1`); await p.waitForTimeout(900); if (name === pts[0][2]) console.log('cleared', await E('IW31.done + " " + IW31.cleared'));
    await p.screenshot({path: '/tmp/qa30/sp-' + name + '.png'});
    // overlay blocked cells in red
    await E(`(() => { const c = document.querySelector('canvas'); window.__ov && __ov.remove(); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; o.style.cssText = getComputedStyle(c).cssText; const r = c.getBoundingClientRect(); Object.assign(o.style, {position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', pointerEvents: 'none', zIndex: 99}); document.body.appendChild(o); window.__ov = o; const q = o.getContext('2d'); q.fillStyle = 'rgba(255,0,0,.35)'; const sx = c.width / W, sy = c.height / H;
      for (let Y = 0; Y < H; Y += 4) for (let X = 0; X < W; X += 4) { const wx = cam.x + X, wy = cam.y + Y; if (!free(wx, wy)) q.fillRect(X * sx, Y * sy, 4 * sx, 4 * sy); } return 1; })()`).catch(e => console.log('ov err', e.message.slice(0, 120)));
    await p.waitForTimeout(200); await p.screenshot({path: '/tmp/qa30/sp-' + name + '-blk.png'}); await E('window.__ov && __ov.remove(); 1');
  }
  await b.close(); })();

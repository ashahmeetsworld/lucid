// Record each slide as 30 fps frames (true in-game speed for live clips), then encode MP4 1080x1350.
// Hook: opens on the finished card with no logo (hold .6s, .3s crossfade), like Dev Log 1.0/2.0.
// usage: node rec.js [slide keys...]
const {chromium} = require('playwright');
const fs = require('fs'), {execSync} = require('child_process');
const DUR = JSON.parse(fs.readFileSync('dur.json'));
const keys = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DUR).sort();
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1080, height: 1350}});
  fs.mkdirSync('out', {recursive: true});
  for (const k of keys) {
    const dir = `fr/${k}`; fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
    await p.goto('file://' + process.cwd() + `/s${k}.html`);
    await p.evaluate(() => document.fonts.ready); await p.evaluate(() => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = 0; } }); await p.waitForTimeout(300);
    const n = Math.round(DUR[k] * 30);
    for (let i = 0; i < n; i++) {
      await p.evaluate(async t => {
        for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; }
        const ps = [];
        document.querySelectorAll('[data-clip]').forEach(el => {
          const f = Math.min(Math.floor(t * 30) + (+el.dataset.off || 0) + 1, +el.dataset.max || 1e9);
          const s = `clips/${el.dataset.clip}/f${String(f).padStart(4, '0')}.jpg`;
          if (el.getAttribute('src') !== s) { el.src = s; ps.push(el.decode().catch(() => {})); }
        });
        await Promise.all(ps);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      }, i / 30);
      if (i === 0) await p.waitForTimeout(80);
      await p.screenshot({path: `${dir}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95});
    }
    let src = dir;
    if (k === '01') { // cover: finished card, no logo, then crossfade into the sequence
      await p.evaluate(() => { for (const a of document.getAnimations()) a.finish(); document.querySelector('.logo').style.visibility = 'hidden'; });
      await p.screenshot({path: 'out/cover-01.jpg', type: 'jpeg', quality: 95});
      execSync(`python3 cover.py ${k}`, {stdio: 'inherit'}); src = `fr/${k}_cv`;
      execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${src}/c%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/${k}.mp4`);
    } else {
      execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${dir}/f%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/${k}.mp4`);
    }
    console.log(k, n);
  }
  await b.close();
})();

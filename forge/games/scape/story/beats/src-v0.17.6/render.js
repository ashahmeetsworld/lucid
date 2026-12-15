// node render.js [pages to screenshot: 1,5,12 or all]  -> build/story-beats-v0.17.6.pdf + layout checks
const { chromium } = require('playwright'); const path = require('path');
const B = path.join(__dirname, '..', 'build');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto('file://' + B + '/story-beats-v0.17.6.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const rep = await p.evaluate(() => {
    const out = []; const pages = [...document.querySelectorAll('.page')];
    if (![...document.fonts].some(f => f.family.includes('Pixelify') && f.status === 'loaded')) out.push('PIXEL FONT NOT LOADED');
    document.querySelectorAll('.fit').forEach(f => {
      let fs = parseFloat(getComputedStyle(f).fontSize); const st = fs;
      while (f.scrollHeight > f.clientHeight + 1 && fs > 10.5) { fs -= .25; f.style.fontSize = fs + 'px'; }
      const pg = pages.indexOf(f.closest('.page')) + 1; const t = (f.querySelector('h3') || {}).textContent;
      if (fs < st - 1.5) out.push(`p${pg} shrink ${st}->${fs} ${t}`);
      if (f.scrollHeight > f.clientHeight + 1) out.push(`p${pg} STILL OVERFLOW ${t}`);
    });
    pages.forEach((pg, i) => {
      const r = pg.getBoundingClientRect();
      pg.querySelectorAll('*').forEach(el => {
        if (el.classList.contains('cov-bg') || el.classList.contains('cov-shade')) return;
        const e = el.getBoundingClientRect(); if (!e.width || !e.height) return;
        if (e.bottom > r.bottom - 10 || e.right > r.right - 10 || e.left < r.left + 10 || e.top < r.top + 10)
          out.push(`p${i+1} edge <${el.tagName.toLowerCase()} ${typeof el.className === 'string' ? el.className : ''}> ${(el.textContent||'').slice(0,30)} b=${Math.round(e.bottom-r.top)} r=${Math.round(e.right-r.left)}`);
      });
      pg.querySelectorAll('.crew,.gc,.wn,.nw,.ib,.nc,.dg,.actc,.lean,.mininote').forEach(el => {
        if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) out.push(`p${i+1} CLIPPED .${el.className.split(' ')[0]} ${(el.textContent||'').slice(0,40)}`);
      });
      pg.querySelectorAll('.sl, .sr, .spr').forEach(el => {
        if (el.scrollHeight > el.clientHeight + 2) out.push(`p${i+1} COLUMN OVERFLOW .${el.className.split(' ')[0]} ${el.scrollHeight}>${el.clientHeight}`);
      });
    });
    return out;
  });
  console.log(rep.join('\n') || 'no issues');
  await p.pdf({ path: B + '/story-beats-v0.17.6.pdf', width: '1280px', height: '720px', printBackground: true, preferCSSPageSize: true });
  const els = await p.$$('.page'); console.log('pages', els.length);
  let shots = (process.argv[2] || ''); shots = shots === 'all' ? els.map((_, i) => i + 1) : shots.split(',').filter(Boolean).map(Number);
  for (const n of shots) await els[n - 1].screenshot({ path: `${B}/shots/p${String(n).padStart(2, '0')}.png` });
  await b.close();
})();

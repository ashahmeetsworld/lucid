// real-key driver: node drv.js <page.html> <port>. POST a JS snippet, it runs with p, E, wait, walk, talk... in scope.
const {chromium} = require('playwright'); const http = require('http');
const PAGE = process.argv[2], PORT = +process.argv[3];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: +(process.env.VW||960), height: +(process.env.VH||540)}}); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('c:' + m.text()); });
  const wait = ms => p.waitForTimeout(ms), E = s => p.evaluate(s => __slot.ev(s), s);
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); require('fs').appendFileSync('/tmp/k/log' + PORT + '.txt', s + '\n'); };
  const boot = async (keep) => { await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__slot, null, {timeout: 180000}); if (!keep) { await p.evaluate(() => localStorage.clear()); return boot(true); } await p.evaluate(MON); await wait(500); };

  const MON = `(() => { if (window.__mon) return 0; window.__mon = {n: 0, bad: [], st: {}}; const see = el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el); return r.width > 4 && r.bottom <= innerHeight + 2 && r.top >= -2 && r.left >= -2 && r.right <= innerWidth + 2 && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; };
    const q = s => { try { return __slot.ev(s); } catch (e) { return undefined; } }, T = {}; setInterval(() => { const S = {title: q('TITLE'), ui: q('uiOpen()'), convo: q('!!convo'), cut: q('!!cut'), busy: q('X39.busy||X8.busy'), pend: q('!!pending'), bk: q('blackout'), mine: q('!!X40.mine||!!Xt7.sml||!!document.querySelector("iframe")'), game: q('!!X6t.game')};
      const flag = (k, on, lim) => { if (!on) { T[k] = 0; return; } T[k] = (T[k] || 0) + .25; if (Math.abs(T[k] - lim) < .13) window.__mon.bad.push([k, q('scene'), q('hero.x|0'), q('hero.y|0'), q('questText()'), q('convo&&convo.lines[convo.i]&&convo.lines[convo.i][1].slice(0,40)')]); };
      const el = q('talkEl'); if (S.title || S.mine) { for (const k in T) T[k] = 0; return; } flag('talk not visible', S.convo && !S.ui && !(S.bk > .9) && !see(el), .75); flag('held, nothing playing', !S.convo && !S.cut && S.busy && !S.game, 6); flag('one cut over 45s', S.cut && !S.convo, 45); flag('dark with nothing playing', S.bk > .8 && !S.cut && !S.convo, 5);
      const p = q('interactPrompt()'), tip = document.getElementById('tip'); }, 250); return 1; })()`;
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const press = async (k, ms = 250) => { await p.keyboard.press(k); await wait(ms); };
  const st = () => E(`({scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), q: questText(), day: story.day, convo: !!convo, cut: !!cut, near: (() => { const q = interactNear(); return q ? (typeof q.label === 'function' ? q.label() : q.label) : null; })()})`);
  const drain = async () => { let n = 0; for (let i = 0; i < 120 && await E('!!(convo || cut)'); i++) { if (await E('!!cut')) await wait(500); else { await p.keyboard.press('Enter'); n++; await wait(220); } } return n; };
  const path = async (tx, ty, pad) => JSON.parse(await E(`(() => { const S = 4, x0 = Math.floor(Math.min(hero.x, ${tx}) - ${pad}), y0 = Math.floor(Math.min(hero.y, ${ty}) - ${pad}), W = ((Math.abs(hero.x - ${tx}) + ${pad * 2}) / S) | 0, H = ((Math.abs(hero.y - ${ty}) + ${pad * 2}) / S) | 0;
    const memo = new Int8Array(W * H), rep = (SCENES[scene].doors || []).filter(d => d.kind === 'auto' && !(hero.x > d.x0 - 30 && hero.x < d.x1 + 30 && hero.y > d.y0 - 30 && hero.y < d.y1 + 30));
    const ok = (i, j) => { if (i < 1 || j < 1 || i >= W - 1 || j >= H - 1) return false; const k = j * W + i; if (memo[k]) return memo[k] === 1; const x = x0 + i * S, y = y0 + j * S; const r = Math.hypot(x - hero.x, y - hero.y) < 9 || free(x, y) && free(x + 3, y) && free(x - 3, y) && free(x, y + 2) && free(x, y - 2) && !(Math.hypot(x - ${tx}, y - ${ty}) > 48 && rep.some(d => x > d.x0 - 6 && x < d.x1 + 6 && y > d.y0 - 6 && y < d.y1 + 6)); memo[k] = r ? 1 : 2; return r; };
    const s = [Math.round((hero.x - x0) / S), Math.round((hero.y - y0) / S)], en = [Math.round((${tx} - x0) / S), Math.round((${ty} - y0) / S)];
    const prev = new Int32Array(W * H).fill(-2), q = [s[1] * W + s[0]]; prev[q[0]] = -1; let found = q[0], best = 1e9, h = 0;
    while (h < q.length) { const c = q[h++], i = c % W, j = (c / W) | 0, dd = Math.hypot(i - en[0], j - en[1]); if (dd < best) { best = dd; found = c; } if (dd < 1) break;
      for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const n = (j + b) * W + i + a; if (i + a < 0 || j + b < 0 || i + a >= W || j + b >= H || prev[n] !== -2 || !ok(i + a, j + b)) continue; prev[n] = c; q.push(n); } }
    const P = []; for (let c = found; c >= 0; c = prev[c]) P.unshift([x0 + (c % W) * S, y0 + ((c / W) | 0) * S]); return JSON.stringify({best: best * S, P}); })()`));
  // hold keys toward a point ~5 cells ahead on the path; returns how it ended
  const walk = async (tx, ty, o = {}) => { const {r = 6, max = 90000, until, onConvo = 'drain', every} = o; const sc0 = await E('scene'); let pad = 200, R = await path(tx, ty, pad); if (R.best > 12) { R = await path(tx, ty, pad = 900); }
    if (R.best > 24) L('  path short by', R.best | 0, 'to', [tx, ty]);
    const down = new Set(); const set = async ks => { for (const k of [...down]) if (!ks.includes(k)) { await p.keyboard.up(k); down.delete(k); } for (const k of ks) if (!down.has(k)) { await p.keyboard.down(k); down.add(k); } };
    let wi = 0, still = 0, lx = 0, ly = 0, stuck = 0; const t0 = Date.now(); let res = 'timeout';
    while (Date.now() - t0 < max) {
      const s = JSON.parse(await E('JSON.stringify([hero.x, hero.y, scene, !!convo, !!cut])')); const [x, y, sc, cv, ct] = s;
      if (sc !== sc0) { res = 'scene:' + sc; break; } if (until && await E(until)) { res = 'until'; break; } if (every) await every();
      if (cv || ct) { await set([]); if (onConvo === 'stop') { res = 'convo'; break; } await drain(); continue; }
      if (Math.hypot(x - tx, y - ty) < r) { res = 'ok'; break; }
      let bi = wi, bd = 1e9; for (let k = wi; k < Math.min(R.P.length, wi + 30); k++) { const d = Math.hypot(R.P[k][0] - x, R.P[k][1] - y); if (d < bd) { bd = d; bi = k; } } wi = bi;
      if (wi >= R.P.length - 1 && Math.hypot(x - R.P[R.P.length-1][0], y - R.P[R.P.length-1][1]) < 5) { res = 'end ' + (R.best | 0); break; }
      const T = R.P[Math.min(R.P.length - 1, wi + 3)], dx = T[0] - x, dy = T[1] - y, ks = []; if (Math.abs(dx) > 2.5) ks.push(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); if (Math.abs(dy) > 2.5) ks.push(dy > 0 ? 'ArrowDown' : 'ArrowUp'); await set(ks);
      if (Math.hypot(x - lx, y - ly) < .6) still++; else still = 0; lx = x; ly = y;
      if (still > 14) { stuck++; still = 0; if (stuck > 6) { res = 'STUCK at ' + [x | 0, y | 0]; break; } await set([]); await hold(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'][stuck % 4], 250); R = await path(tx, ty, pad); wi = 0; }
      await wait(30); }
    await set([]); return res + (stuck ? ' (stuck x' + stuck + ')' : ''); };
  const shot = async n => p.screenshot({path: '/tmp/k/shots/' + n + (n.endsWith('.jpg') ? '' : '.png'), ...(n.endsWith('.jpg') ? {type: 'jpeg', quality: 85} : {})});
  // go to a target that may move and press Enter when the prompt shows
  const use = async (xy, label) => { for (let k = 0; k < 6; k++) { const [x, y] = JSON.parse(await E(`JSON.stringify(${xy})`)); await walk(x, y, {r: 6, max: 20000, until: label ? `(() => { const q = interactNear(); return q && (typeof q.label === 'function' ? q.label() : q.label) === ${JSON.stringify(label)}; })()` : undefined}); const s = await st(); if (!label || s.near === label) { await press('Enter', 350); return s.near; } } return 'NOT FOUND ' + JSON.stringify(await st()); };
  setInterval(async () => { try { const b = await p.evaluate(() => { const m = window.__mon; if (!m) return []; const b = m.bad; m.bad = []; return b; }); for (const x of b) { require('fs').appendFileSync('/tmp/k/traps' + PORT + '.txt', JSON.stringify(x) + '\n'); await p.screenshot({path: '/tmp/k/trap' + PORT + '_' + Date.now() + '.png'}); } } catch (e) {} }, 1000);
  const S = {}; const AF = Object.getPrototypeOf(async function () {}).constructor;
  http.createServer((q, r) => { let d = ''; q.on('data', c => d += c); q.on('end', async () => { log.length = 0; try { const v = await new AF('p', 'E', 'wait', 'L', 'boot', 'hold', 'press', 'st', 'drain', 'path', 'walk', 'shot', 'use', 'S', 'errs', 'ctx', d)(p, E, wait, L, boot, hold, press, st, drain, path, walk, shot, use, S, errs, ctx); r.end(log.join('\n') + (v !== undefined ? '\n=> ' + JSON.stringify(v) : '') + '\n'); } catch (e) { r.end(log.join('\n') + '\nERR ' + e.message.slice(0, 1500) + '\n'); } }); }).listen(PORT, () => console.log('up'));
})();

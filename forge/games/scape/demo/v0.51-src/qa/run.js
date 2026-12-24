// Takes the beats book's pictures out of the live game, with every bit of on-screen text hidden.
// node run.js <game.html> <out folder> <chain> [chain ...]   (chains are the files in jobs/, one browser each run)
// Each chain plays an episode with real keys. Named pictures are <chain>-<step>-<name>.jpg, and one is taken every second: <chain>~<step>~<count>.jpg
const {chromium} = require('playwright'), fs = require('fs'), path_ = require('path');
const [,, PAGE, OUT, ...CHAINS] = process.argv; let NAME = '', STEP = '', T0 = Date.now(); fs.mkdirSync('/tmp/beatshots', {recursive: true}); fs.mkdirSync(OUT, {recursive: true});
const HIDE = process.env.HIDE ? 'body>*:not(canvas):not(:has(iframe)):not(iframe){opacity:0!important}' : '/**/';
(async () => {
  const b = await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}); const ctx = await b.newContext({viewport: {width: 1280, height: 720}}); const p = await ctx.newPage();
  await p.addInitScript(css => { if (window.top !== window) return; const f = () => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); }; document.documentElement ? f() : addEventListener('DOMContentLoaded', f); }, HIDE);
  await p.addInitScript(() => { if (window.top !== window) return; window.__rec = []; const oc = AudioNode.prototype.connect; AudioNode.prototype.connect = function (d, ...a) { const v = oc.call(this, d, ...a); if (d instanceof AudioDestinationNode) { let q = window.__rec.find(q => q.ac === d.context); if (!q) { const m = d.context.createMediaStreamDestination(); const mr = new MediaRecorder(m.stream, {audioBitsPerSecond: 96000}); q = {ac: d.context, m, mr, c: [], t: performance.now()}; mr.ondataavailable = e => q.c.push(e.data); mr.start(5000); window.__rec.push(q); } oc.call(this, q.m); } return v; }; });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const wait = ms => p.waitForTimeout(ms), E = s => p.evaluate(s => __slot.ev(s), s);
  const log = []; const L = (...a) => { const s = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); log.push(s); console.log(NAME, ((Date.now() - T0) / 1000) | 0, s); };
  const boot = async (keep) => { await p.goto('file://' + PAGE, {waitUntil: 'domcontentloaded', timeout: 180000}); await p.waitForFunction(() => window.__scape && window.__scape.wlReady && window.__slot, null, {timeout: 180000}); if (!keep) { await p.evaluate(() => localStorage.clear()); return boot(true); } await wait(500); };
  const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); };
  const press = async (k, ms = 250) => { await p.keyboard.press(k); await wait(ms); };
  const st = () => E(`({scene, x: hero.x|0, y: hero.y|0, h: +hour.toFixed(2), q: questText(), day: story.day, convo: !!convo, cut: !!cut, near: (() => { const q = interactNear(); return q ? (typeof q.label === 'function' ? q.label() : q.label) : null; })()})`);
  const drain = async () => { let n = 0; for (let i = 0; i < 120 && await E('!!(convo || cut)'); i++) { if (await E('!!cut')) await wait(500); else { await p.keyboard.press('Enter'); n++; await wait(+process.env.READ || 220); } } return n; };
  // cheapest way there: open ground costs 1 a step, a squeeze past an edge costs 6, so it walks like a person and only squeezes when it has to
  const path = async (tx, ty, pad) => JSON.parse(await E(`(() => { const S = 4, x0 = Math.floor(Math.min(hero.x, ${tx}) - ${pad}), y0 = Math.floor(Math.min(hero.y, ${ty}) - ${pad}), W = ((Math.abs(hero.x - ${tx}) + ${pad * 2}) / S) | 0, H = ((Math.abs(hero.y - ${ty}) + ${pad * 2}) / S) | 0;
    const memo = new Int8Array(W * H), rep = (SCENES[scene].doors || []).filter(d => d.kind === 'auto' && !(hero.x > d.x0 - 30 && hero.x < d.x1 + 30 && hero.y > d.y0 - 30 && hero.y < d.y1 + 30));
    const cost = (i, j) => { if (i < 1 || j < 1 || i >= W - 1 || j >= H - 1) return 0; const k = j * W + i; if (memo[k]) return Math.max(0, memo[k]); const x = x0 + i * S, y = y0 + j * S; let r = -1;
      if (!(Math.hypot(x - ${tx}, y - ${ty}) > 48 && rep.some(d => x > d.x0 - 6 && x < d.x1 + 6 && y > d.y0 - 6 && y < d.y1 + 6))) { if (free(x, y) && free(x + 2, y) && free(x - 2, y)) r = free(x + 6, y) && free(x - 6, y) && free(x, y + 5) && free(x, y - 5) ? 1 : 6; else if (Math.hypot(x - hero.x, y - hero.y) < 9) r = 9; } memo[k] = r; return Math.max(0, r); };
    const s = [Math.round((hero.x - x0) / S), Math.round((hero.y - y0) / S)], en = [Math.round((${tx} - x0) / S), Math.round((${ty} - y0) / S)];
    const prev = new Int32Array(W * H).fill(-2), D = new Int32Array(W * H).fill(1e9), B = [[s[1] * W + s[0]]]; D[B[0][0]] = 0; prev[B[0][0]] = -1; let found = B[0][0], best = 1e9, done = false;
    for (let c0 = 0; c0 < B.length && !done; c0++) { const q = B[c0]; if (!q) continue; for (let h = 0; h < q.length; h++) { const c = q[h]; if (D[c] !== c0) continue; const i = c % W, j = (c / W) | 0, dd = Math.hypot(i - en[0], j - en[1]); if (dd < best) { best = dd; found = c; } if (dd < 1) { done = true; break; }
      for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const w = cost(i + a, j + b); if (!w) continue; const n = (j + b) * W + i + a, nd = c0 + w; if (nd < D[n]) { D[n] = nd; prev[n] = c; (B[nd] = B[nd] || []).push(n); } } } }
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
  const shot = async n => p.screenshot({path: `${OUT}/${NAME}-${STEP}-${n.replace(/\.\w+$/, '')}.jpg`, type: 'jpeg', quality: 92});
  // go to a target that may move and press Enter when the prompt shows
  const use = async (xy, label) => { for (let k = 0; k < 6; k++) { const [x, y] = JSON.parse(await E(`JSON.stringify(${xy})`)); await walk(x, y, {r: 6, max: 20000, until: label ? `(() => { const q = interactNear(); return q && (typeof q.label === 'function' ? q.label() : q.label) === ${JSON.stringify(label)}; })()` : undefined}); const s = await st(); if (!label || s.near === label) { await press('Enter', 350); return s.near; } } return 'NOT FOUND ' + JSON.stringify(await st()); };
  const S = {}; const AF = Object.getPrototypeOf(async function () {}).constructor, keys = ['p', 'E', 'wait', 'L', 'boot', 'hold', 'press', 'st', 'drain', 'path', 'walk', 'shot', 'use', 'S', 'errs', 'ctx', 'OUT'], vals = [p, E, wait, L, boot, hold, press, st, drain, path, walk, shot, use, S, errs, ctx, OUT];
  const PRE = fs.readFileSync(path_.join(__dirname, 'pre.txt'), 'utf8'), left = (q, ms) => Promise.race([q, new Promise(r => setTimeout(() => r('TOO LONG'), ms))]);
  for (NAME of CHAINS) { T0 = Date.now(); errs.length = 0; STEP = '0'; let n = 0, on = true; await boot(); await new AF(...keys, PRE)(...vals);
    let lq = ''; const mon = (async () => { while (on) { try { const s = JSON.parse(await E('JSON.stringify([scene, +hour.toFixed(1), hearts, questText(), convo ? "C" : cut ? "X" : ""])')); const k = s[0] + s[3]; if (k !== lq) { lq = k; console.log(NAME, ((Date.now() - T0) / 1000) | 0, '  >>', JSON.stringify(s)); } } catch (e) {} await new Promise(r => setTimeout(r, 400)); } })();
    const tick = (async () => { while (on) { const t = Date.now(); if (STEP !== '0') await p.screenshot({path: `${OUT}/${NAME}~${STEP}~${String(n++).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 92}).catch(() => 0); await new Promise(r => setTimeout(r, Math.max(50, 2000 - Date.now() + t))); } })();
    for (const part of fs.readFileSync(path_.join(__dirname, 'jobs', NAME + '.txt'), 'utf8').split(/^#### /m).slice(1)) { const k = part.indexOf('\n'); STEP = part.slice(0, k).trim(); n = 0; try { const v = await left(new AF(...keys, part.slice(k + 1))(...vals), 900000); if (v === 'TOO LONG') { L(STEP, v); break; } } catch (e) { L(STEP, 'ERR', e.message.slice(0, 200)); } const sv = await E('localStorage.getItem(SAVE_KEY)').catch(() => null); if (sv) fs.writeFileSync(`${OUT}/${NAME}~${STEP}.save.json`, sv); }
    on = false; await tick;
    const A = await p.evaluate(async () => { const out = []; for (const q of window.__rec || []) { q.mr.stop(); await new Promise(r => setTimeout(r, 400)); const b = new Uint8Array(await new Blob(q.c).arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); out.push([q.t, btoa(s)]); } return out; }).catch(e => { console.log('audio', e.message); return []; }); A.forEach((a, i) => { fs.writeFileSync(`${OUT}/${NAME}-audio${i}.webm`, Buffer.from(a[1], 'base64')); console.log('audio', i, a[0] | 0); }); for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Enter', 'Space']) await p.keyboard.up(k); L('done', errs.slice(0, 3)); }
  await b.close(); process.exit(0);
})();

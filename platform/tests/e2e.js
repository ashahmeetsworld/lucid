// Lucid platform · end-to-end check v0.1
// Two "computers" (separate data folders + device ids), one account, the real service (local or live).
// Run:  LUCID_API=http://localhost:8787 xvfb-run -a node tests/e2e.js
const { _electron: electron } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const OUT = process.env.SHOTS || '/tmp/lucid-e2e';
const API = process.env.LUCID_API || 'http://localhost:8787';
const GAME = process.env.TEST_GAME || 'sync-test';
fs.mkdirSync(OUT, { recursive: true });
const email = `tester+${Date.now()}@example.com`; const password = 'correct horse battery';
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(ok ? 'PASS' : 'FAIL', '·', name, detail ? '· ' + detail : ''); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function open(computer, api = API) {
  const dir = path.join('/tmp/lucid-computers', computer);
  const app = await electron.launch({ executablePath: require(path.join(ROOT, 'launcher/node_modules/electron')), args: [path.join(ROOT, 'launcher'), '--no-sandbox'],
    env: { ...process.env, LUCID_DATA_DIR: dir, LUCID_API: api } });
  const win = await app.firstWindow();
  await win.setViewportSize({ width: 1440, height: 900 }).catch(() => {});
  await win.waitForLoadState('domcontentloaded');
  return { app, win };
}
async function shot(win, name) { await sleep(400); await win.screenshot({ path: path.join(OUT, name + '.png') }); }
async function apiHead() {
  const tokenless = await fetch(`${API}/v1/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password_key: require('crypto').pbkdf2Sync(password, 'lucid-platform:v1:' + email, 310000, 32, 'sha256').toString('hex'), device: { id: 'checker', name: 'Checker' } }) }).then(r => r.json());
  const h = await fetch(`${API}/v1/saves/${GAME}/main`, { headers: { authorization: 'Bearer ' + tokenless.token } }).then(r => r.json());
  return h.head;
}
async function playAndClick(app, win, clicks, { expectStart, pick } = {}) {
  await win.click('[data-go="library"]').catch(() => {});
  await win.click(`[data-open="${GAME}"]`);
  const before = new Set(app.windows());
  await win.click(`[data-play="${GAME}"]`);
  if (pick) {
    await win.waitForSelector('.choices', { timeout: 20000 });
    await shot(win, 'conflict-dialog');
    await win.click(`[data-pick="${pick}"]`);
  }
  let g = null;
  for (let t = 0; t < 120 && !g; t++) {
    for (const w of app.windows()) { const u = w.url(); if (w !== win && /^lucid-game:\/\/[^/]+\/$/.test(u)) g = w; }
    if (!g) await sleep(250);
  }
  if (!g) throw new Error('game window did not open');
  await g.waitForSelector('#n');
  const start = Number(await g.textContent('#n'));
  if (expectStart !== undefined) check(`game opened with progress ${expectStart}`, start === expectStart, `saw ${start}`);
  for (let i = 0; i < clicks; i++) await g.click('#up');
  const end = Number(await g.textContent('#n'));
  await g.close();
  await sleep(2500);
  return { start, end };
}

(async () => {
  try { fs.rmSync('/tmp/lucid-computers', { recursive: true, force: true }); } catch {}
  // ---- Computer A: make the account, install, play ----
  let A = await open('A');
  await A.win.waitForSelector('[data-tab="create"]');
  await shot(A.win, '01-sign-in');
  await A.win.click('[data-tab="create"]');
  await A.win.fill('#f-email', email); await A.win.fill('#f-handle', 'tester' + String(Date.now()).slice(-5)); await A.win.fill('#f-pass', password);
  await shot(A.win, '02-create-account');
  await A.win.click('#go');
  await A.win.waitForSelector('#code');
  const code = (await A.win.textContent('#code')).trim();
  check('account created, recovery code shown', /^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/.test(code), code.replace(/./g, (c, i) => i < 4 ? c : (c === '-' ? '-' : '•')));
  await shot(A.win, '03-recovery-code');
  await A.win.click('#cont');
  await A.win.waitForSelector('.tiles');
  await shot(A.win, '04-library');
  check('library lists the games', (await A.win.$$('.tile')).length >= 2);
  await A.win.click(`[data-open="${GAME}"]`);
  await A.win.click(`[data-install="${GAME}"]`);
  await A.win.waitForSelector(`[data-play="${GAME}"]`, { timeout: 60000 });
  check('install downloaded + verified', true);
  let r = await playAndClick(A.app, A.win, 3, { expectStart: 0 });
  let head = await apiHead();
  check('A: progress uploaded when the game closed', head && head.version === 1, head ? `cloud save v${head.version}` : 'none');
  await A.win.click(`[data-open="${GAME}"]`).catch(() => {});
  await shot(A.win, '05-game-page-synced');
  await A.app.close();

  // ---- Computer B: sign in, continue ----
  let B = await open('B');
  await B.win.waitForSelector('#f-email');
  await B.win.fill('#f-email', email); await B.win.fill('#f-pass', password); await B.win.click('#go');
  await B.win.waitForSelector('.tiles');
  await B.win.click(`[data-open="${GAME}"]`); await B.win.click(`[data-install="${GAME}"]`);
  await B.win.waitForSelector(`[data-play="${GAME}"]`, { timeout: 60000 });
  r = await playAndClick(B.app, B.win, 2, { expectStart: 3 });
  head = await apiHead();
  check('B: picked up A\'s save and uploaded its own', head && head.version === 2 && r.end === 5, `cloud v${head && head.version}, progress ${r.end}`);
  await B.win.click('[data-go="downloads"]'); await shot(B.win, '06-downloads');
  await B.win.click('.me-dot'); await B.win.waitForSelector('#signout'); await shot(B.win, '07-account');
  await B.app.close();

  // ---- A again: gets B's progress ----
  A = await open('A');
  await A.win.waitForSelector('.tiles');
  r = await playAndClick(A.app, A.win, 1, { expectStart: 5 });
  head = await apiHead();
  check('A: continued from B\'s save', head && head.version === 3, `cloud v${head && head.version}`);
  await A.app.close();

  // ---- A offline: plays, can't upload ----
  A = await open('A', 'http://127.0.0.1:9'); // nothing listens there
  await A.win.waitForSelector('.tiles', { timeout: 30000 });
  await shot(A.win, '08-offline-library');
  r = await playAndClick(A.app, A.win, 4, { expectStart: 6 });
  head = await apiHead();
  check('offline play works, nothing overwritten in the cloud', head && head.version === 3 && r.end === 10, `local ${r.end}, cloud v${head && head.version}`);
  await A.app.close();

  // ---- B plays meanwhile: cloud moves on ----
  B = await open('B');
  await B.win.waitForSelector('.tiles');
  r = await playAndClick(B.app, B.win, 1, { expectStart: 6 });
  head = await apiHead();
  check('B: plays on while A is offline', head && head.version === 4, `cloud v${head && head.version}`);
  await B.app.close();

  // ---- A back online: both moved -> must ask, never overwrite ----
  A = await open('A');
  await A.win.waitForSelector('.tiles');
  await sleep(1500);
  head = await apiHead();
  check('A online again: its offline save did NOT overwrite the newer cloud save', head && head.version === 4, `cloud v${head && head.version}`);
  await shot(A.win, '09-conflict-notice');
  r = await playAndClick(A.app, A.win, 0, { pick: 'local', expectStart: 10 });
  head = await apiHead();
  check('conflict: player picked this computer, it became the new cloud save (old one kept in history)', head && head.version === 5, `cloud v${head && head.version}`);
  const backups = (() => { const b = '/tmp/lucid-computers/A/saves'; const u = fs.readdirSync(b).find(x => fs.existsSync(path.join(b, x, GAME, 'backups'))); return fs.readdirSync(path.join(b, u, GAME, 'backups')); })();
  check('local backups kept', backups.length >= 3, backups.length + ' files');
  await A.app.close();

  // ---- B: takes the chosen save ----
  B = await open('B');
  await B.win.waitForSelector('.tiles');
  r = await playAndClick(B.app, B.win, 0, { expectStart: 10 });
  await B.win.click('[data-go="library"]'); await B.win.click(`[data-open="${GAME}"]`); await shot(B.win, '10-game-page');
  // ---- a second person on computer B: their own account must never see or take the first person's save ----
  await B.win.click('.me-dot'); await B.win.waitForSelector('#signout'); await B.win.click('#signout');
  await B.win.waitForSelector('[data-tab="create"]'); await B.win.click('[data-tab="create"]');
  await B.win.fill('#f-email', 'second+' + email); await B.win.fill('#f-handle', 'second' + String(Date.now()).slice(-5)); await B.win.fill('#f-pass', password);
  await B.win.click('#go'); await B.win.waitForSelector('#cont'); await B.win.click('#cont'); await B.win.waitForSelector('.tiles');
  r = await playAndClick(B.app, B.win, 1, { expectStart: 0 });
  head = await apiHead();
  check('second account on the same computer starts fresh; first account untouched', r.end === 1 && head && head.version === 5, `second ${r.end}, first cloud v${head && head.version}`);
  await B.app.close();

  const bad = results.filter(x => !x.ok);
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
  console.log(`\nRESULT: ${bad.length ? 'FAIL' : 'PASS'} (${results.length - bad.length}/${results.length})`);
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });

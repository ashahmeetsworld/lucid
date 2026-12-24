// API smoke test for Catalyst v0.2 (local). Usage: node api.js <ownerSetupDone?>
const crypto = require('crypto'); const { execSync } = require('child_process');
const API = process.env.LUCID_API || 'http://localhost:8787';
const res = []; const check = (n, ok, d = '') => { res.push({ n, ok, d }); console.log(ok ? 'PASS' : 'FAIL', '·', n, d ? '· ' + d : ''); };
const key = (email, pw) => crypto.pbkdf2Sync(pw, 'lucid-platform:v1:' + email.toLowerCase(), 310000, 32, 'sha256').toString('hex');
const call = async (m, p, body, tok, headers = {}) => { const r = await fetch(API + p, { method: m, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.json(); } catch {} return { status: r.status, j, res: r }; };
const d1 = sql => execSync(`cd /home/user/lucid/platform/service && npx wrangler d1 execute lucid-platform --local --command ${JSON.stringify(sql)}`, { stdio: 'pipe' }).toString();
(async () => {
  const st = Date.now(); const mk = async (h) => { const email = `${h}${st}@example.com`; const r = await call('POST', '/v1/auth/register', { email, handle: h + String(st).slice(-5), password_key: key(email, 'long password here'), device: { id: 'dev-' + h, name: 'Test ' + h } }); return { ...r.j, email }; };
  const A = await mk('owner'), B = await mk('friend');
  check('two accounts made', !!(A.token && B.token));
  let r = await call('GET', '/v1/me/medals', null, A.token);
  const got = r.j.medals.filter(m => m.earned_at).map(m => m.id);
  check('medals captured straight away for an existing account', got.includes('platform:first-light') && got.includes('medal:first-wave'), got.join(', '));
  check('cross-game medal listed, not yet earned', r.j.medals.some(m => m.id === 'cross:lucid-dreamer' && !m.earned_at));
  // a game medal + cross-game
  d1(`INSERT OR IGNORE INTO achievements (id,scope,title,tier,updated_at) VALUES ('scape:first-steps','scape','First steps','common',0),('fatal-frenzy:first-blood','fatal-frenzy','First blood','common',0)`);
  r = await call('POST', '/v1/games/scape/medals/first-steps', {}, A.token); check('a game can award its medal', r.status === 200 && r.j.new.includes('scape:first-steps'));
  r = await call('POST', '/v1/games/scape/medals/nope', {}, A.token); check('unknown medal refused', r.status === 404);
  r = await call('POST', '/v1/games/scape/medals/first-blood', {}, A.token); check('a game cannot award another game\'s medal', r.status === 404);
  r = await call('POST', '/v1/games/fatal-frenzy/medals/first-blood', {}, A.token); check('an achievement in a second world does not unlock Lucid dreamer on its own', !r.j.new.includes('cross:lucid-dreamer'), JSON.stringify(r.j.new));
  d1(`INSERT OR REPLACE INTO library (user_id,game_id,added_at,play_seconds) VALUES ('${A.user.id}','scape',0,200000),('${A.user.id}','fatal-frenzy',0,170000)`);
  r = await call('GET', '/v1/me/medals', null, A.token); check('100 hours across worlds unlocks Lucid dreamer', r.j.new.includes('cross:lucid-dreamer') && r.j.medals.some(m => m.id === 'medal:first-wave' && m.scope_title === 'Medals'), JSON.stringify(r.j.new));
  // ranks (his 21 Dec): below VIP, Community is "coming soon" until 15 Jan 2027; Store stays locked; own page still opens
  r = await call('GET', '/v1/me', null, B.token); check('a new player is Verified with Community and Store locked', r.j.user.access.rank === 'verified' && !r.j.user.access.store && (r.j.user.access.community === (Date.now() >= Date.parse('2027-01-15T00:00:00+11:00'))), JSON.stringify(r.j.user.access));
  if (!r.j.user.access.community) { r = await call('GET', '/v1/leaderboard', null, B.token); check('Community answers "coming soon" before 15 Jan', r.status === 403 && r.j.error === 'locked' || r.j.code === 'locked', JSON.stringify(r.j)); }
  r = await call('GET', '/v1/store', null, B.token); check('Store is locked below VIP', r.status === 404);
  r = await call('GET', '/v1/players/' + B.user.handle, null, B.token); check('your own page still opens', r.status === 200);
  d1(`INSERT INTO app_roles (user_id,app,role,granted_by,created_at) VALUES ('${A.user.id}','catalyst','vip','setup',0),('${B.user.id}','catalyst','vip','setup',0)`);
  r = await call('GET', '/v1/me', null, B.token); check('VIP gets Community and Store early', r.j.user.access.rank === 'vip' && r.j.user.access.community && r.j.user.access.store);
  // profiles + presence
  r = await call('GET', '/v1/players/' + A.user.handle, null, B.token); check('any player page opens for others, with public points', r.status === 200 && typeof r.j.player.points === 'number', String(r.j.player && r.j.player.points));
  r = await call('GET', '/v1/leaderboard', null, B.token); check('top players board ranks by points, max 15', r.j.players.length <= 15 && r.j.players.every((p, i, a) => !i || a[i - 1].points >= p.points) && r.j.players[0].rank === 1, r.j.players.slice(0, 3).map(p => p.handle + ':' + p.points).join(' '));
  await call('POST', '/v1/presence', { game: 'scape' }, A.token);
  r = await call('GET', '/v1/players/' + A.user.handle, null, B.token);
  check('another player sees the public profile + medals + playing now', r.status === 200 && r.j.player.medals >= 4 && r.j.player.playing === 'Scape' && r.j.medals.every(m => m.earned_at), `${r.j.player.medals} medals, playing ${r.j.player.playing}`);
  r = await call('GET', '/v1/players?q=' + A.user.handle.slice(0, 6), null, B.token); check('player search finds them', r.j.players.some(p => p.handle === A.user.handle));
  r = await call('GET', '/v1/players?q=' + B.user.handle.slice(0, 7), null, A.token); check('search finds any player name', r.j.players.some(p => p.handle === B.user.handle));
  { const em = `real${st}@lucidcheck.dev`; const R = (await call('POST', '/v1/auth/register', { email: em, handle: 'real' + String(st).slice(-5), password_key: key(em, 'long password here'), device: { id: 'dev-real', name: 'Real' } })).j; d1(`INSERT INTO app_roles (user_id,app,role,granted_by,created_at) VALUES ('${R.user.id}','catalyst','vip','setup',0)`);
    r = await call('GET', '/v1/leaderboard', null, R.token); check('test accounts never show on the board to real players', r.j.players.every(p => p.handle !== A.user.handle && p.handle !== B.user.handle));
    r = await call('GET', '/v1/players?q=' + A.user.handle.slice(0, 6), null, R.token); check('test accounts never show in search to real players', !r.j.players.some(p => p.handle === A.user.handle));
    r = await call('GET', '/v1/players/' + A.user.handle, null, R.token); check('a test account page is hidden from real players', r.status === 404); }


  // store hidden
  d1(`INSERT INTO app_roles (user_id,app,role,granted_by,created_at) VALUES ('${A.user.id}','catalyst','owner','setup',0),('${A.user.id}','zeitgeist-hub','owner','setup',0)`);
  r = await call('GET', '/v1/me', null, A.token); check('owner role shows on the account', r.j.user.roles.includes('owner'));
  d1(`INSERT OR REPLACE INTO store_items (id,data,sort,updated_at) VALUES ('test-tee','{"id":"test-tee","title":"Test tee","kind":"Apparel","status":"concept"}',1,0)`);
  r = await call('GET', '/v1/store', null, A.token); check('owner sees the early store', r.status === 200 && r.j.items.length >= 1);
  r = await call('POST', '/v1/store/test-tee/want', {}, A.token); check('owner can mark "want it"', r.j.items.find(i => i.id === 'test-tee').wanted);
  // wishlist (his 21 Dec)
  r = await call('POST', '/v1/wishlist/scape', { email_ok: true }, B.token); check('wishlist a world with emails on', r.status === 200 && r.j.wishlist.some(w => w.game === 'scape' && w.email_ok));
  r = await call('POST', '/v1/wishlist/fatal-frenzy', {}, B.token); check('Fatal Frenzy (out first) has no wishlist', r.status === 409);
  r = await call('POST', '/v1/wishlist/scape', {}, B.token); check('wishlist without emails is the default', r.j.wishlist.some(w => w.game === 'scape' && !w.email_ok));
  r = await call('POST', '/v1/wishlist/scape', { email_ok: true }, B.token);
  r = await call('POST', '/v1/wishlist/no-such-world', {}, B.token); check('unknown world refused', r.status === 404);
  r = await call('DELETE', '/v1/wishlist/scape', null, A.token); check('removing works (empty list for someone else)', r.status === 200 && !r.j.wishlist.length);
  r = await call('GET', '/v1/me/wishlist', null, B.token); check('wishlist reads back (same list for site + Catalyst)', r.j.wishlist.length === 1 && r.j.wishlist[0].game === 'scape' && r.j.wishlist[0].email_ok);
  r = await call('GET', '/v1/admin/room', null, B.token); check('Players room is hidden from everyone but the owner', r.status === 404);
  r = await call('GET', '/v1/admin/room', null, A.token); check('owner sees the Players room with real and test totals', r.status === 200 && r.j.players.some(p => p.handle === A.user.handle && p.kind === 'test') && typeof r.j.totals.real === 'number', JSON.stringify(r.j.totals));
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/kind', { kind: 'player' }, A.token); check('owner can mark an account real', r.status === 200 && r.j.players.find(p => p.handle === B.user.handle).kind === 'player');
  r = await call('GET', '/v1/admin/audience', null, A.token); check('Brevo list holds real players only, EMAIL first', r.status === 200 && r.j.csv.startsWith('EMAIL,LUCID_HANDLE') && r.j.csv.includes(B.user.handle) && !r.j.csv.includes(A.user.handle) && r.j.csv.includes('LUCID_WISHLIST_EMAILS') && /,scape\n/.test(r.j.csv), r.j.rows + ' rows');
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'unverified' }, A.token); check('owner sets a player Unverified', r.status === 200 && r.j.players.find(p => p.handle === B.user.handle).rank === 'unverified');
  r = await call('GET', '/v1/me', null, B.token); check('...and their access follows (play only)', r.j.user.access.rank === 'unverified' && !r.j.user.access.store);
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'vip' }, A.token); check('owner sets VIP', r.j.players.find(p => p.handle === B.user.handle).rank === 'vip');
  r = await call('GET', '/v1/me', null, B.token); check('...VIP gets Community + Store', r.j.user.access.rank === 'vip' && r.j.user.access.store && r.j.user.access.community);
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'verified' }, A.token); check('owner sets Verified (VIP taken off)', r.j.players.find(p => p.handle === B.user.handle).rank === 'verified');
  r = await call('POST', '/v1/admin/room/' + A.user.handle + '/rank', { rank: 'bot' }, A.token); check('the Moderator keeps their spot', r.status === 409);
  r = await call('POST', '/v1/admin/room/' + A.user.handle + '/rank', { rank: 'vip' }, B.token); check('only the Moderator can set spots', r.status === 404);
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'bot' }, A.token); check('owner sets Bot', r.j.players.find(p => p.handle === B.user.handle).rank === 'bot');
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'vip' }, A.token);
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/kind', { kind: 'test' }, A.token); check('…and back to test', r.j.players.find(p => p.handle === B.user.handle).kind === 'test');
  r = await call('POST', '/v1/id/apps/catalyst/roles', { handle: B.user.handle, role: 'store' }, A.token); check('owner grants store access to a friend', r.status === 200);
  r = await call('GET', '/v1/store', null, B.token); check('friend now sees the store', r.status === 200);
  r = await call('POST', '/v1/id/apps/catalyst/roles', { handle: A.user.handle, role: 'admin' }, B.token); check('friend cannot grant roles', r.status === 403);
  d1(`INSERT INTO app_roles (user_id,app,role,granted_by,created_at) VALUES ('${A.user.id}','solo-${st}','owner','setup',0)`);
  r = await call('DELETE', `/v1/id/apps/solo-${st}/roles`, { handle: A.user.handle, role: 'owner' }, A.token); check('last owner cannot be removed', r.status === 409);
  // Lucid ID hand-off to another app
  const secret = 'hub-secret-' + st; const sh = crypto.createHash('sha256').update(secret).digest('hex');
  d1(`INSERT OR REPLACE INTO apps (id,name,return_urls,secret_hash,created_at) VALUES ('zeitgeist-hub','Zeitgeist Hub','["https://hub.example.test/auth/lucid"]','${sh}',0)`);
  r = await call('POST', '/v1/id/authorize', { app: 'zeitgeist-hub', return_url: 'https://evil.example/steal' }, A.token); check('return address not on the list is refused', r.status === 400);
  r = await call('POST', '/v1/id/authorize', { app: 'zeitgeist-hub', return_url: 'https://hub.example.test/auth/lucid' }, A.token);
  const code = new URL(r.j.redirect).searchParams.get('code'); check('sign-in hands back a one-time code', !!code);
  r = await call('POST', '/v1/id/token', { app: 'zeitgeist-hub', code }, null, { 'x-app-secret': 'wrong' }); check('wrong app secret refused', r.status === 401);
  r = await call('POST', '/v1/id/token', { app: 'zeitgeist-hub', code }, null, { 'x-app-secret': secret });
  check('the Hub swaps the code for the player + their Hub roles', r.status === 200 && r.j.user.id === A.user.id && r.j.roles.includes('owner'), JSON.stringify(r.j && r.j.roles));
  r = await call('POST', '/v1/id/token', { app: 'zeitgeist-hub', code }, null, { 'x-app-secret': secret }); check('a code works once only', r.status === 400);
  r = await call('GET', `/v1/id/apps/zeitgeist-hub/users/${B.user.id}`, null, null, { 'x-app-secret': secret }); check('the Hub can re-check a player', r.status === 200 && r.j.user.handle === B.user.handle);
  // backup + restore
  r = await call('POST', '/v1/admin/backups/now', {}, A.token); check('nightly backup runs', r.status === 200 && r.j.users >= 2, JSON.stringify(r.j));
  const day = r.j.day;
  d1(`DELETE FROM earned WHERE user_id='${A.user.id}'`); // simulate losing medals (only possible by hand; no route deletes)
  r = await call('POST', '/v1/admin/restore', { handle: A.user.handle, day }, A.token); check('lost medals come back from the backup', r.status === 200 && r.j.restored >= 4, JSON.stringify(r.j));
  r = await call('GET', '/v1/me/medals', null, A.token); check('…and show on the account again', r.j.medals.filter(m => m.earned_at).length >= 5);
  r = await call('GET', '/v1/admin/backups', null, B.token); check('only admins see backups', r.status === 403);
  // doors
  r = await call('GET', '/v1/me/doors', null, A.token); check('sign-in doors listed (password on, Google/Discord waiting for keys)', r.j.password === true && r.j.available.google === false);
  r = await call('POST', '/v1/auth/oauth/google/start', {}, null); check('Google door says "not switched on yet" until its keys are set', r.status === 404);
  // Arcade gifts (24 Dec): the Scape story beats booklet, earned by finishing Scape; VIP + Moderator have it now
  r = await call('GET', '/v1/arcade/gifts', null, A.token); const bk = (r.j.gifts || []).find(g => g.id === 'scape-story-beats');
  check('Moderator sees the booklet unlocked, newest version', r.status === 200 && bk && bk.unlocked && bk.ready && /^0\./.test(bk.version || ''), bk && bk.version);
  r = await call('POST', '/v1/admin/room/' + B.user.handle + '/rank', { rank: 'verified' }, A.token);
  r = await call('GET', '/v1/arcade/gifts', null, B.token); check('a Verified player sees it locked behind "Finish Scape"', r.j.gifts.find(g => g.id === 'scape-story-beats').unlocked === false);
  let fr = await fetch(API + '/v1/arcade/gifts/scape-story-beats/file', { headers: { authorization: 'Bearer ' + B.token } }); let fb = await fr.text();
  check('...and the file is never sent while locked', fr.status === 403 && fb.length < 500 && !fb.startsWith('%PDF'), fr.status + ' ' + fb.length + ' bytes');
  d1(`INSERT OR IGNORE INTO earned (user_id,achievement_id,earned_at,source,device_id) VALUES ('${B.user.id}','scape:finished',0,'test','')`);
  fr = await fetch(API + '/v1/arcade/gifts/scape-story-beats/file', { headers: { authorization: 'Bearer ' + B.token } }); const head = new Uint8Array(await fr.arrayBuffer());
  check('finishing Scape unlocks it: the whole PDF arrives', fr.status === 200 && fr.headers.get('content-type') === 'application/pdf' && String.fromCharCode(...head.slice(0, 4)) === '%PDF' && head.length === bk.size, head.length + ' bytes');
  // delete your own Lucid ID (23 Dec)
  r = await call('DELETE', '/v1/me', { handle: 'nope' }, B.token); check('delete needs your exact name', r.status === 400);
  r = await call('DELETE', '/v1/me', { handle: A.user.handle }, A.token); check('the Moderator account can not be deleted here', r.status === 409);
  r = await call('DELETE', '/v1/me', { handle: B.user.handle.toUpperCase() }, B.token); check('a player deletes their Lucid ID', r.status === 200 && r.j.deleted === B.user.handle);
  r = await call('GET', '/v1/me', null, B.token); check('...their session is gone', r.status === 401);
  r = await call('GET', '/v1/players/' + B.user.handle, null, A.token); check('...and so is their profile', r.status === 404);
  r = await call('GET', '/', null, null); check('security headers on every answer', !!r.res && r.res.headers.get('x-content-type-options') === 'nosniff' && /frame-ancestors 'none'/.test(r.res.headers.get('content-security-policy') || ''));
  const f = res.filter(x => !x.ok).length; console.log(`RESULT: ${f ? 'FAIL' : 'PASS'} (${res.length - f}/${res.length})`);
  require('fs').writeFileSync('/tmp/idtest/api-results.json', JSON.stringify({ at: new Date().toISOString(), api: API, results: res }, null, 2));
})().catch(e => { console.error('ERROR', e); process.exit(1); });

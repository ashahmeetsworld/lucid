import { giftsList, giftFile } from './gifts.js';
// Catalyst · Lucid ID, sign-in doors, achievements, profiles, early store, backups · v0.2
// One account (the Lucid ID) that Catalyst, the Zeitgeist Hub and a future Lucid hub all trust.
// Our own database holds the account. Google and Discord are only doors into it.

const enc = new TextEncoder();
const now = () => Date.now();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const rand = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; };
const sha256 = async data => hex(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? enc.encode(data) : data));
const newId = () => hex(rand(12));
const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
const fail = (status, code, message) => json({ error: code, message }, status);
async function body(req) { try { return await req.json(); } catch { return {}; } }
function safeEq(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const TIERS = ['common', 'rare', 'epic', 'legendary'];

// ---------- one-time codes (OAuth state, OAuth finish, app hand-off) ----------
async function oneTime(env, kind, { user_id = '', app = '', data = {} } = {}, ttlMs = 10 * 60e3) {
  const code = hex(rand(24));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM one_time WHERE expires_at<?').bind(now()),
    env.DB.prepare('INSERT INTO one_time (code_hash,kind,user_id,app,data,expires_at) VALUES (?,?,?,?,?,?)').bind(await sha256(code), kind, user_id, app, JSON.stringify(data), now() + ttlMs),
  ]);
  return code;
}
async function takeOneTime(env, kind, code) {
  if (!/^[0-9a-f]{48}$/.test(String(code || ''))) return null;
  const h = await sha256(code);
  const row = await env.DB.prepare('SELECT * FROM one_time WHERE code_hash=? AND kind=?').bind(h, kind).first();
  if (!row) return null;
  await env.DB.prepare('DELETE FROM one_time WHERE code_hash=?').bind(h).run(); // single use
  if (row.expires_at < now()) return null;
  return { ...row, data: JSON.parse(row.data || '{}') };
}

// ---------- roles ----------
export async function rolesOf(env, userId, app) {
  const r = await env.DB.prepare('SELECT role FROM app_roles WHERE user_id=? AND app=?').bind(userId, app).all();
  return r.results.map(x => x.role);
}
const canManage = roles => roles.includes('owner') || roles.includes('admin');
export async function catalystRoles(env, userId) { return rolesOf(env, userId, 'catalyst'); }

async function listRoles(env, s, app) {
  const mine = await rolesOf(env, s.user_id, app);
  if (!canManage(mine)) return fail(403, 'not_allowed', 'Only an owner or admin of this app can see its roles.');
  const r = await env.DB.prepare(`SELECT a.role, a.created_at, u.handle, u.display_name, u.id AS user_id FROM app_roles a JOIN users u ON u.id=a.user_id WHERE a.app=? ORDER BY a.role, u.handle`).bind(app).all();
  return json({ app, your_roles: mine, roles: r.results });
}
async function changeRole(req, env, s, app, grant) {
  const b = await body(req);
  const role = String(b.role || '').toLowerCase();
  if (!/^[a-z][a-z0-9-]{1,23}$/.test(role)) return fail(400, 'bad_role', 'Role: 2 to 24 lowercase letters.');
  const mine = await rolesOf(env, s.user_id, app);
  if (!canManage(mine)) return fail(403, 'not_allowed', 'Only an owner or admin of this app can change roles.');
  if ((role === 'owner' || role === 'admin') && !mine.includes('owner')) return fail(403, 'owner_only', 'Only an owner can grant or remove owner and admin.');
  const u = await env.DB.prepare('SELECT id, handle FROM users WHERE lower(handle)=lower(?) OR id=?').bind(String(b.handle || ''), String(b.user_id || '')).first();
  if (!u) return fail(404, 'no_player', 'No player with that name.');
  if (!grant && role === 'owner') {
    const owners = await env.DB.prepare("SELECT COUNT(*) AS n FROM app_roles WHERE app=? AND role='owner'").bind(app).first();
    if (owners.n <= 1) return fail(409, 'last_owner', 'An app always keeps at least one owner.');
  }
  await env.DB.batch([
    grant ? env.DB.prepare('INSERT OR IGNORE INTO app_roles (user_id,app,role,granted_by,created_at) VALUES (?,?,?,?,?)').bind(u.id, app, role, s.user_id, now())
          : env.DB.prepare('DELETE FROM app_roles WHERE user_id=? AND app=? AND role=?').bind(u.id, app, role),
    env.DB.prepare('INSERT INTO role_log (at,actor,user_id,app,role,action) VALUES (?,?,?,?,?,?)').bind(now(), s.user_id, u.id, app, role, grant ? 'grant' : 'revoke'),
  ]);
  return listRoles(env, s, app);
}

// ---------- Lucid ID for other apps ----------
// 1. The app sends the player to Catalyst:  https://<catalyst>/?app=<app id>&return=<exact allow-listed URL>
// 2. After sign-in Catalyst calls POST /v1/id/authorize and sends the player back to return?code=<one-time code>
// 3. The app's server swaps the code: POST /v1/id/token {app, code} with header x-app-secret  -> user + roles
async function authorize(req, env, s) {
  const b = await body(req);
  const app = await env.DB.prepare('SELECT * FROM apps WHERE id=?').bind(String(b.app || '')).first();
  if (!app || app.id === 'catalyst') return fail(404, 'no_app', 'Unknown app.');
  const ret = String(b.return_url || '');
  if (!JSON.parse(app.return_urls || '[]').includes(ret)) return fail(400, 'bad_return', 'That return address is not on the app\'s list.');
  const code = await oneTime(env, 'app_code', { user_id: s.user_id, app: app.id, data: { ret } }, 120e3);
  return json({ redirect: ret + (ret.includes('?') ? '&' : '?') + 'code=' + code, app: { id: app.id, name: app.name } });
}
async function appFromSecret(req, env, appId) {
  const app = await env.DB.prepare('SELECT * FROM apps WHERE id=?').bind(String(appId || '')).first();
  const secret = req.headers.get('x-app-secret') || '';
  if (!app || !app.secret_hash || !secret || !safeEq(await sha256(secret), app.secret_hash)) return null;
  return app;
}
async function idUser(env, userId, app) {
  const u = await env.DB.prepare('SELECT id, email, handle, display_name, avatar, created_at FROM users WHERE id=?').bind(userId).first();
  if (!u) return null;
  return { user: { id: u.id, email: u.email, handle: u.handle, display_name: u.display_name, avatar: u.avatar, created_at: u.created_at }, roles: await rolesOf(env, u.id, app) };
}
async function token(req, env) {
  const b = await body(req);
  const app = await appFromSecret(req, env, b.app);
  if (!app) return fail(401, 'bad_app', 'Unknown app or wrong app secret.');
  const c = await takeOneTime(env, 'app_code', b.code);
  if (!c || c.app !== app.id) return fail(400, 'bad_code', 'Code is wrong, used or expired.');
  return json(await idUser(env, c.user_id, app.id));
}
async function idLookup(req, env, appId, userId) {
  const app = await appFromSecret(req, env, appId);
  if (!app) return fail(401, 'bad_app', 'Unknown app or wrong app secret.');
  const r = await idUser(env, userId, app.id);
  return r ? json(r) : fail(404, 'no_player', 'No such player.');
}

// ---------- sign-in doors: Google + Discord ----------
const PROVIDERS = {
  google: {
    auth: 'https://accounts.google.com/o/oauth2/v2/auth', token: 'https://oauth2.googleapis.com/token', scope: 'openid email profile',
    id: env => env.GOOGLE_CLIENT_ID, secret: env => env.GOOGLE_CLIENT_SECRET,
    async who(tok) { const r = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { authorization: 'Bearer ' + tok } }); const j = await r.json(); return { subject: j.sub, email: (j.email || '').toLowerCase(), verified: !!j.email_verified, name: j.name || j.given_name || '' }; },
  },
  discord: {
    auth: 'https://discord.com/oauth2/authorize', token: 'https://discord.com/api/oauth2/token', scope: 'identify email',
    id: env => env.DISCORD_CLIENT_ID, secret: env => env.DISCORD_CLIENT_SECRET,
    async who(tok) { const r = await fetch('https://discord.com/api/users/@me', { headers: { authorization: 'Bearer ' + tok } }); const j = await r.json(); return { subject: j.id, email: (j.email || '').toLowerCase(), verified: !!j.verified, name: j.global_name || j.username || '' }; },
  },
};
export const doorsOn = env => Object.fromEntries(Object.entries(PROVIDERS).map(([k, p]) => [k, !!(p.id(env) && p.secret(env))]));
const callbackUrl = (req, provider) => new URL(req.url).origin + `/v1/auth/oauth/${provider}/callback`;

async function oauthStart(req, env, s, provider) {
  const p = PROVIDERS[provider];
  if (!p || !p.id(env)) return fail(404, 'door_off', 'That sign-in option is not switched on yet.');
  const b = await body(req);
  const state = await oneTime(env, 'oauth_state', { user_id: s ? s.user_id : '', data: { provider, app: String(b.app || ''), ret: String(b.return_url || '') } });
  const q = new URLSearchParams({ client_id: p.id(env), redirect_uri: callbackUrl(req, provider), response_type: 'code', scope: p.scope, state, prompt: provider === 'google' ? 'select_account' : 'consent' });
  return json({ url: `${p.auth}?${q}` });
}
function cleanHandle(name) { const h = String(name || '').normalize('NFKD').replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 18); return h.length >= 3 ? h : 'player'; }
async function oauthCallback(req, env, provider, recoveryCode, normCode) {
  const url = new URL(req.url); const p = PROVIDERS[provider];
  const back = (q) => Response.redirect(url.origin + '/?' + new URLSearchParams(q), 302);
  if (!p || !p.id(env)) return back({ oauth_error: 'That sign-in option is not switched on yet.' });
  const st = await takeOneTime(env, 'oauth_state', url.searchParams.get('state'));
  if (!st || st.data.provider !== provider) return back({ oauth_error: 'Sign-in took too long. Try again.' });
  if (!url.searchParams.get('code')) return back({ oauth_error: 'Sign-in was cancelled.' });
  const tr = await fetch(p.token, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: p.id(env), client_secret: p.secret(env), code: url.searchParams.get('code'), grant_type: 'authorization_code', redirect_uri: callbackUrl(req, provider) }) });
  const tj = await tr.json().catch(() => ({}));
  if (!tj.access_token) return back({ oauth_error: 'The sign-in service said no. Try again.' });
  const who = await p.who(tj.access_token);
  if (!who.subject) return back({ oauth_error: 'Could not read your account from ' + provider + '.' });
  const t = now();
  const link = await env.DB.prepare('SELECT * FROM auth_links WHERE provider=? AND subject=?').bind(provider, who.subject).first();
  let userId, created = false, code = null;
  if (st.user_id) { // linking a new door to a signed-in account
    if (link && link.user_id !== st.user_id) return back({ oauth_error: 'That ' + provider + ' account already opens a different Lucid ID.' });
    userId = st.user_id;
  } else if (link) userId = link.user_id;
  else {
    const byEmail = who.email && who.verified ? await env.DB.prepare('SELECT id FROM users WHERE email=?').bind(who.email).first() : null;
    if (byEmail) userId = byEmail.id; // same verified email = same person: the new door opens their existing account
    else {
      if (env.SIGNUP_OPEN !== '1') return back({ oauth_error: 'New Lucid IDs open soon. Already have one? Sign in.' });
      if (!who.email) return back({ oauth_error: 'Your ' + provider + ' account has no email. Use email sign-up instead.' });
      let handle = cleanHandle(who.name || who.email.split('@')[0]);
      for (let i = 0; i < 5 && await env.DB.prepare('SELECT 1 FROM users WHERE lower(handle)=lower(?)').bind(handle).first(); i++) handle = handle.slice(0, 18) + String(rand(2)[0] * 7 % 1000);
      userId = newId(); code = recoveryCode(); created = true;
      await env.DB.prepare('INSERT INTO users (id,email,handle,display_name,pw_hash,pw_salt,pw_iter,recovery_hash,settings,created_at,email_verified,kind) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
        .bind(userId, who.email, handle, (who.name || handle).slice(0, 40), '', '', 0, await sha256(normCode(code)), '{}', t, who.verified ? 1 : 0, KIND_FOR(who.email)).run();
      await env.DB.prepare("INSERT OR IGNORE INTO library (user_id,game_id,added_at) SELECT ?, id, ? FROM games WHERE access='free'").bind(userId, t).run();
    }
  }
  await env.DB.prepare(`INSERT INTO auth_links (provider,subject,user_id,email,name,created_at,last_used) VALUES (?,?,?,?,?,?,?)
    ON CONFLICT(provider,subject) DO UPDATE SET email=excluded.email, name=excluded.name, last_used=excluded.last_used`).bind(provider, who.subject, userId, who.email, who.name.slice(0, 60), t, t).run();
  if (who.verified && who.email) await env.DB.prepare('UPDATE users SET email_verified=1 WHERE id=? AND email=?').bind(userId, who.email).run();
  const done = await oneTime(env, 'oauth_done', { user_id: userId, data: { created, recovery_code: code, linked: !!st.user_id, provider, app: st.data.app, ret: st.data.ret } }, 5 * 60e3);
  return back({ oauth: done });
}
async function oauthFinish(req, env, newSession, cleanDevice, profile) {
  const b = await body(req);
  const d = await takeOneTime(env, 'oauth_done', b.code);
  if (!d) return fail(400, 'bad_code', 'Sign-in link expired. Try again.');
  const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(d.user_id).first();
  const tok = await newSession(env, u.id, cleanDevice(b.device));
  return json({ token: tok, user: profile(u), created: d.data.created, recovery_code: d.data.recovery_code, linked: d.data.linked, provider: d.data.provider, app: d.data.app, return_url: d.data.ret });
}
async function doors(env, s) {
  const u = await env.DB.prepare('SELECT pw_hash, email, email_verified FROM users WHERE id=?').bind(s.user_id).first();
  const r = await env.DB.prepare('SELECT provider, email, name, created_at, last_used FROM auth_links WHERE user_id=?').bind(s.user_id).all();
  return json({ password: !!u.pw_hash, email: u.email, email_verified: !!u.email_verified, links: r.results, available: doorsOn(env) });
}
async function unlinkDoor(env, s, provider) {
  const u = await env.DB.prepare('SELECT pw_hash FROM users WHERE id=?').bind(s.user_id).first();
  const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM auth_links WHERE user_id=?').bind(s.user_id).first();
  if (!u.pw_hash && n.n <= 1) return fail(409, 'last_door', 'This is your only way in. Set a password or connect another sign-in first.');
  await env.DB.prepare('DELETE FROM auth_links WHERE user_id=? AND provider=?').bind(s.user_id, provider).run();
  return doors(env, s);
}

// ---------- achievements (medals) ----------
// Platform medals are earned from what the account already did, so existing players get theirs straight away.
const PLATFORM = [
  { id: 'platform:first-light', title: 'First light', description: 'Made a Lucid ID.', tier: 'common', sort: 1 },
  { id: 'platform:cloud-keeper', title: 'Cloud keeper', description: 'Your first save went to the cloud.', tier: 'common', sort: 3 },
  { id: 'platform:far-traveller', title: 'Far traveller', description: 'Played on two different computers.', tier: 'rare', sort: 4 },
  { id: 'platform:two-worlds', title: 'Two worlds', description: 'Played two different Lucid games.', tier: 'rare', sort: 5 },
  { id: 'platform:devoted', title: 'Devoted', description: 'Ten hours across Lucid worlds.', tier: 'epic', sort: 6 },
];
// Cross-game medals: line up feats in several games. "any:<game>" = any medal from that game.
// Medals (his 21 Dec): Catalyst's own honours, earned through tournaments, alpha testing, patronage and the like.
// Game rewards are achievements. First wave is the only automatic medal so far; tournament and patron medals come later.
const MEDALS = [
  { id: 'medal:first-wave', title: 'First wave', description: 'Joined Catalyst in its first season, while it was still being built.', tier: 'epic', sort: 1 },
];
const DREAMER_SECS = 100 * 3600; // Lucid dreamer: 100 hours across all Lucid worlds (number open to his call)
const CROSS = [
  { id: 'cross:lucid-dreamer', title: 'Lucid dreamer', description: '100 hours played across all Lucid worlds.', tier: 'legendary', requires: [], sort: 1 },
];
const FIRST_SEASON_END = Date.UTC(2027, 5, 30); // first wave: accounts made before 1 July 2027

export async function syncDefs(env, catalog) {
  const t = now(); const st = [];
  const up = (a, scope) => env.DB.prepare(`INSERT INTO achievements (id,scope,title,description,tier,secret,requires,sort,retired,updated_at) VALUES (?,?,?,?,?,?,?,?,0,?)
    ON CONFLICT(id) DO UPDATE SET title=excluded.title, description=excluded.description, tier=excluded.tier, secret=excluded.secret, requires=excluded.requires, sort=excluded.sort, retired=0, updated_at=excluded.updated_at`)
    .bind(a.id, scope, String(a.title).slice(0, 60), String(a.description || '').slice(0, 200), TIERS.includes(a.tier) ? a.tier : 'common', a.secret ? 1 : 0, JSON.stringify(a.requires || []), Number(a.sort) || 100, t);
  for (const a of PLATFORM) st.push(up(a, 'platform'));
  for (const a of MEDALS) st.push(up(a, 'medal'));
  // 21 Dec: First wave moved from Catalyst achievements to Medals; carry anyone's earned date across, then erase the old entry.
  st.push(env.DB.prepare("INSERT OR IGNORE INTO earned (user_id,achievement_id,earned_at,source,device_id) SELECT user_id,'medal:first-wave',earned_at,source,device_id FROM earned WHERE achievement_id='platform:first-wave'"));
  st.push(env.DB.prepare("DELETE FROM earned WHERE achievement_id='platform:first-wave'"));
  st.push(env.DB.prepare("DELETE FROM achievements WHERE id='platform:first-wave'"));
  for (const a of [...CROSS, ...((catalog && catalog.cross_achievements) || [])]) if (/^cross:[a-z0-9-]{2,40}$/.test(a.id)) st.push(up(a, 'cross'));
  for (const g of (catalog && catalog.games) || []) for (const a of g.achievements || []) {
    const slug = String(a.id || '').replace(/^.*:/, '');
    if (/^[a-z0-9-]{2,40}$/.test(slug) && a.title) st.push(up({ ...a, id: `${g.id}:${slug}` }, g.id));
  }
  if (st.length) await env.DB.batch(st);
}
async function ensureDefs(env) {
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM achievements WHERE scope='platform'").first();
  if (!n.n) await syncDefs(env, null);
}
async function award(env, userId, achId, source, deviceId = '') {
  const r = await env.DB.prepare('INSERT OR IGNORE INTO earned (user_id,achievement_id,earned_at,source,device_id) VALUES (?,?,?,?,?)').bind(userId, achId, now(), source, deviceId).run();
  return r.meta && r.meta.changes > 0;
}
async function checkPlatform(env, userId) {
  await ensureDefs(env);
  const q = await env.DB.prepare(`SELECT u.created_at,
      (SELECT COUNT(*) FROM saves s WHERE s.user_id=u.id) AS saves,
      (SELECT COUNT(*) FROM devices d WHERE d.user_id=u.id) AS devices,
      (SELECT COUNT(*) FROM library l WHERE l.user_id=u.id AND l.play_seconds>0) AS played,
      (SELECT COALESCE(SUM(play_seconds),0) FROM library l WHERE l.user_id=u.id) AS secs
    FROM users u WHERE u.id=?`).bind(userId).first();
  if (!q) return [];
  const want = ['platform:first-light'];
  if (q.created_at < FIRST_SEASON_END) want.push('medal:first-wave');
  if (q.saves > 0) want.push('platform:cloud-keeper');
  if (q.devices > 1) want.push('platform:far-traveller');
  if (q.played > 1) want.push('platform:two-worlds');
  if (q.secs >= 36000) want.push('platform:devoted');
  if (q.secs >= DREAMER_SECS) want.push('cross:lucid-dreamer');
  const fresh = [];
  for (const a of want) if (await award(env, userId, a, 'platform')) fresh.push(a);
  return fresh.concat(await checkCross(env, userId));
}
async function checkCross(env, userId) {
  const defs = (await env.DB.prepare("SELECT id, requires FROM achievements WHERE scope='cross' AND retired=0").all()).results;
  if (!defs.length) return [];
  const have = new Set((await env.DB.prepare('SELECT achievement_id FROM earned WHERE user_id=?').bind(userId).all()).results.map(r => r.achievement_id));
  const fresh = [];
  for (const d of defs) {
    if (have.has(d.id)) continue;
    const req = JSON.parse(d.requires || '[]');
    const ok = req.length && req.every(x => x.startsWith('any:') ? [...have].some(h => h.startsWith(x.slice(4) + ':')) : have.has(x));
    if (ok && await award(env, userId, d.id, 'cross')) fresh.push(d.id);
  }
  return fresh;
}
async function medals(env, userId, viewerIsOwner) {
  const all = (await env.DB.prepare(`SELECT a.*, (SELECT COUNT(*) FROM earned e WHERE e.achievement_id=a.id) AS earners FROM achievements a ORDER BY CASE a.scope WHEN 'medal' THEN 0 WHEN 'cross' THEN 1 WHEN 'platform' THEN 2 ELSE 3 END, a.scope, a.sort`).all()).results;
  const players = (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE kind=\'player\'').first()).n || 1;
  const mine = new Map((await env.DB.prepare('SELECT achievement_id, earned_at FROM earned WHERE user_id=?').bind(userId).all()).results.map(r => [r.achievement_id, r.earned_at]));
  const titles = new Map((await env.DB.prepare('SELECT id, title FROM games').all()).results.map(g => [g.id, g.title]));
  return all.filter(a => mine.has(a.id) || (!a.retired && (!a.secret || viewerIsOwner)) )
    .filter(a => viewerIsOwner || mine.has(a.id))
    .map(a => ({ id: a.id, scope: a.scope, scope_title: a.scope === 'medal' ? 'Medals' : a.scope === 'platform' ? 'Catalyst' : a.scope === 'cross' ? 'Across worlds' : (titles.get(a.scope) || a.scope),
      title: a.secret && !mine.has(a.id) ? 'Secret medal' : a.title, description: a.secret && !mine.has(a.id) ? 'Keep playing to find it.' : a.description,
      tier: a.tier, requires: JSON.parse(a.requires || '[]'), earned_at: mine.get(a.id) || null, rarity: Math.round(1000 * a.earners / players) / 10, retired: !!a.retired }));
}
async function gameAward(req, env, s, gameId, slug) {
  const a = await env.DB.prepare('SELECT id, scope, retired FROM achievements WHERE id=?').bind(`${gameId}:${slug}`).first();
  if (!a || a.scope !== gameId || a.retired) return fail(404, 'no_medal', 'That medal is not in the catalogue yet.');
  const fresh = (await award(env, s.user_id, a.id, 'game', s.device_id)) ? [a.id] : [];
  return json({ ok: true, new: fresh.concat(await checkCross(env, s.user_id)) });
}


// ---------- ranks + locks (his 21 Dec): Moderator (him: everything + Players room), VIP (beta testers: Community + Store/Arcade early),
// Verified (basic: play; Community opens 15 Jan 2027; Store + Arcade "coming soon"), Unverified (play only, never Community or Store).
// Verification is not switched on yet (needs the sender domain): until VERIFY_ON=1, every account counts as verified.
// No set date any more (his 23 Dec: Lucid opens in February, date can move): Community opens for Verified players only when COMMUNITY_OPEN=1
const communityOpen = env => env.COMMUNITY_OPEN === '1';
// one rule for every place a rank is shown: the Moderator's hand-set spot wins, otherwise verification decides
const isVerified = (env, u) => u.verified_set === 0 || u.verified_set === 1 ? u.verified_set === 1 : (env.VERIFY_ON !== '1' || !!u.email_verified);
const rankOf = (env, roles, u) => roles.includes('owner') ? 'moderator' : roles.some(r => r === 'vip' || r === 'admin') ? 'vip' : isVerified(env, u) ? 'verified' : 'unverified';
export async function accessOf(env, userId, roles) {
  roles = roles || await catalystRoles(env, userId);
  const u = await env.DB.prepare('SELECT email_verified, verified_set FROM users WHERE id=?').bind(userId).first();
  const rank = rankOf(env, roles, u || {});
  const vipUp = rank === 'moderator' || rank === 'vip';
  return { rank, community: vipUp || (rank === 'verified' && communityOpen(env)), store: vipUp, room: rank === 'moderator', community_opens: null };
}
const locked = a => fail(403, 'locked', a.rank === 'unverified' ? 'Verify your Lucid ID to unlock this.' : 'Coming soon.');

// ---------- profiles + presence ----------
const PRESENCE_MS = 15 * 60e3;
// Lucid points (his 21 Dec: public, the board shows the champions). Lifetime points EARNED, never a spendable balance.
// Draft weights: achievements by tier, medals (tournaments, alpha testing, patronage) 250 each, 1 per hour played.
const POINTS_SQL = `((SELECT COALESCE(SUM(CASE a.tier WHEN 'common' THEN 10 WHEN 'rare' THEN 25 WHEN 'epic' THEN 50 WHEN 'legendary' THEN 100 ELSE 0 END),0) FROM earned e JOIN achievements a ON a.id=e.achievement_id WHERE e.user_id=u.id AND a.scope!='medal')
  + (SELECT COUNT(*) * 250 FROM earned e WHERE e.user_id=u.id AND e.achievement_id LIKE 'medal:%')
  + (SELECT COALESCE(SUM(play_seconds),0) / 3600 FROM library l WHERE l.user_id=u.id))`;
// his 21 Dec: test accounts stay but never show to real players; a test account still sees other tests (so our checks run)
async function seesTests(env, s) { const v = s && await env.DB.prepare('SELECT kind FROM users WHERE id=?').bind(s.user_id).first(); return v && v.kind === 'test' ? 1 : 0; }
const KIND_FOR = email => /@example\.com$/i.test(String(email || '')) ? 'test' : 'player';
async function pointsOf(env, userId) { const r = await env.DB.prepare(`SELECT ${POINTS_SQL} AS points FROM users u WHERE u.id=?`).bind(userId).first(); return r ? r.points : 0; }
async function leaderboard(env, s) {
  const r = await env.DB.prepare(`SELECT u.*, ${POINTS_SQL} AS points FROM users u WHERE (u.kind='player' OR ?=1) ORDER BY points DESC, u.created_at ASC LIMIT 15`).bind(await seesTests(env, s)).all();
  return json({ players: await Promise.all(r.results.map(async (u, i) => ({ rank: i + 1, ...(await playerCard(env, u)) }))) });
}
async function playerCard(env, u) {
  const games = (await env.DB.prepare('SELECT g.id, g.title, l.play_seconds, l.last_played FROM library l JOIN games g ON g.id=l.game_id WHERE l.user_id=? AND l.play_seconds>0 ORDER BY l.last_played DESC').bind(u.id).all()).results;
  const count = (await env.DB.prepare('SELECT COUNT(*) AS n FROM earned WHERE user_id=?').bind(u.id).first()).n;
  const playing = u.presence_game && now() - u.presence_at < PRESENCE_MS ? (await env.DB.prepare('SELECT title FROM games WHERE id=?').bind(u.presence_game).first()) : null;
  return { handle: u.handle, display_name: u.display_name, avatar: u.avatar, joined: u.created_at, medals: count, points: u.points != null ? u.points : await pointsOf(env, u.id), playing: playing ? playing.title : null, games };
}
async function players(env, s, q) {
  q = String(q || '').trim().slice(0, 24);
  const r = await env.DB.prepare(`SELECT * FROM users WHERE (kind='player' OR ?=1) ${q ? 'AND (lower(handle) LIKE lower(?) OR lower(display_name) LIKE lower(?))' : ''} ORDER BY presence_at DESC, created_at DESC LIMIT 40`)
    .bind(await seesTests(env, s), ...(q ? [`%${q}%`, `%${q}%`] : [])).all();
  return json({ players: await Promise.all(r.results.map(u => playerCard(env, u))) });
}
async function player(env, s, handle) {
  const u = await env.DB.prepare('SELECT * FROM users WHERE lower(handle)=lower(?)').bind(handle).first();
  if (!u || (u.kind === 'test' && u.id !== s.user_id && !(await seesTests(env, s)))) return fail(404, 'no_player', 'No player with that name.'); // his 21 Dec: every player's public page can be opened
  if (u.id === s.user_id) await checkPlatform(env, u.id);
  return json({ player: await playerCard(env, u), medals: await medals(env, u.id, u.id === s.user_id), you: u.id === s.user_id });
}
async function presence(req, env, s) {
  const b = await body(req);
  const g = /^[a-z0-9-]{2,40}$/.test(String(b.game || '')) ? b.game : '';
  await env.DB.prepare('UPDATE users SET presence_game=?, presence_at=? WHERE id=?').bind(g, g ? now() : 0, s.user_id).run();
  return json({ ok: true });
}



// ---------- wishlist (his 21 Dec): one list on your Lucid ID; the site's button and Catalyst share it.
// Adding asks one explicit question: email me when it drops + news from that world, or just the wishlist. Removing stops that world's emails.
async function wishlist(env, s) {
  const r = (await env.DB.prepare('SELECT w.game_id, w.email_ok, w.created_at, w.release_seen, g.title, g.release FROM wishlist w JOIN games g ON g.id=w.game_id WHERE w.user_id=? ORDER BY w.created_at').bind(s.user_id).all()).results;
  return json({ wishlist: r.map(x => ({ game: x.game_id, title: x.title, email_ok: !!x.email_ok, added: x.created_at, out_now: x.release !== 'upcoming' && !x.release_seen })) });
}
async function wish(req, env, s, gameId) {
  const g = await env.DB.prepare('SELECT id, release FROM games WHERE id=?').bind(gameId).first();
  if (!g) return fail(404, 'no_game', 'No world with that name.');
  if (g.release !== 'upcoming') return fail(409, 'not_upcoming', 'That world is already out: play it in your library.');
  const b = await req.json().catch(() => ({})); const ok = b.email_ok === true ? 1 : 0, t = now();
  await env.DB.prepare('INSERT INTO wishlist (user_id,game_id,created_at,email_ok,email_at) VALUES (?,?,?,?,?) ON CONFLICT(user_id,game_id) DO UPDATE SET email_ok=excluded.email_ok, email_at=excluded.email_at')
    .bind(s.user_id, gameId, t, ok, ok ? t : null).run();
  return wishlist(env, s);
}
async function wishSeen(env, s, gameId) { await env.DB.prepare('UPDATE wishlist SET release_seen=1 WHERE user_id=? AND game_id=?').bind(s.user_id, gameId).run(); return wishlist(env, s); }
async function unwish(env, s, gameId) { await env.DB.prepare('DELETE FROM wishlist WHERE user_id=? AND game_id=?').bind(s.user_id, gameId).run(); return wishlist(env, s); }

// ---------- Players room (his 21 Dec): his private source of truth for real vs test accounts + the owned audience ----------
const isOwnerOf = async (env, s) => (await catalystRoles(env, s.user_id)).includes('owner');
const ROOM_SQL = `SELECT u.id, u.kind, u.handle, u.display_name, u.email, u.email_verified, u.verified_set, u.created_at, ${POINTS_SQL} AS points,
      (SELECT GROUP_CONCAT(role) FROM app_roles ar WHERE ar.user_id=u.id AND ar.app='catalyst') AS roles,
      (SELECT MAX(last_seen) FROM devices d WHERE d.user_id=u.id) AS last_seen,
      (SELECT COUNT(*) FROM devices d WHERE d.user_id=u.id) AS devices,
      (SELECT GROUP_CONCAT(provider) FROM auth_links a WHERE a.user_id=u.id) AS doors, u.pw_hash != '' AS has_pw,
      (SELECT COUNT(*) FROM earned e WHERE e.user_id=u.id AND e.achievement_id NOT LIKE 'medal:%') AS achievements,
      (SELECT COUNT(*) FROM earned e WHERE e.user_id=u.id AND e.achievement_id LIKE 'medal:%') AS medals,
      (SELECT COALESCE(SUM(play_seconds),0) FROM library l WHERE l.user_id=u.id) AS secs,
      (SELECT MAX(last_played) FROM library l WHERE l.user_id=u.id) AS last_played,
      (SELECT GROUP_CONCAT(game_id) FROM library l WHERE l.user_id=u.id AND l.play_seconds>0) AS worlds,
      (SELECT GROUP_CONCAT(game_id) FROM wishlist w WHERE w.user_id=u.id AND w.email_ok=1) AS wish_mail
    FROM users u ORDER BY u.created_at`;
const roomRow = env => r => ({ kind: r.kind, rank: (r.roles || '').split(',').includes('owner') ? 'moderator' : r.kind === 'test' ? 'bot' : rankOf(env, r.roles ? r.roles.split(',') : [], r), handle: r.handle, display_name: r.display_name, email: r.email, verified: !!r.email_verified, joined: r.created_at,
  last_seen: r.last_seen, devices: r.devices, doors: [r.has_pw ? 'email' : '', ...(r.doors ? r.doors.split(',') : [])].filter(Boolean),
  achievements: r.achievements, medals: r.medals, hours: Math.round(r.secs / 360) / 10, last_played: r.last_played, worlds: r.worlds ? r.worlds.split(',') : [], wish_mail: r.wish_mail ? r.wish_mail.split(',') : [], points: r.points });
async function room(env, s) {
  if (!(await isOwnerOf(env, s))) return fail(404, 'not_found', 'No such route.');
  const rows = (await env.DB.prepare(ROOM_SQL).all()).results.map(roomRow(env));
  const week = now() - 7 * 864e5, real = rows.filter(r => r.kind === 'player');
  const wl = (await env.DB.prepare("SELECT g.title, COUNT(*) AS n, SUM(w.email_ok) AS mail FROM wishlist w JOIN games g ON g.id=w.game_id JOIN users u ON u.id=w.user_id WHERE u.kind='player' GROUP BY w.game_id ORDER BY n DESC").all()).results;
  return json({ wishlists: wl.map(x => ({ title: x.title, players: x.n, email: x.mail || 0 })), players: rows, totals: { real: real.length, test: rows.length - real.length, verified: real.filter(r => r.rank !== 'unverified').length, vip: real.filter(r => r.rank === 'vip').length, active_week: real.filter(r => r.last_seen && r.last_seen > week).length } });
}
async function roomKind(req, env, s, handle) {
  if (!(await isOwnerOf(env, s))) return fail(404, 'not_found', 'No such route.');
  const b = await req.json().catch(() => ({})); const kind = b.kind === 'test' ? 'test' : 'player';
  const u = await env.DB.prepare('SELECT id FROM users WHERE lower(handle)=lower(?)').bind(handle).first();
  if (!u) return fail(404, 'no_player', 'No player with that name.');
  await env.DB.batch([env.DB.prepare('UPDATE users SET kind=? WHERE id=?').bind(kind, u.id),
    env.DB.prepare('INSERT INTO role_log (at,actor,user_id,app,role,action) VALUES (?,?,?,?,?,?)').bind(now(), s.user_id, u.id, 'catalyst', 'kind:' + kind, 'set')]);
  return room(env, s);
}
// his 21 Dec: find anyone and set their spot: Bot, Unverified, Verified or VIP (Moderator is his alone and can't be set here)
const SPOTS = ['bot', 'unverified', 'verified', 'vip'];
async function roomRank(req, env, s, handle) {
  if (!(await isOwnerOf(env, s))) return fail(404, 'not_found', 'No such route.');
  const b = await req.json().catch(() => ({})); const spot = String(b.rank || '');
  if (!SPOTS.includes(spot)) return fail(400, 'bad_rank', 'Pick Bot, Unverified, Verified or VIP.');
  const u = await env.DB.prepare('SELECT id FROM users WHERE lower(handle)=lower(?)').bind(handle).first();
  if (!u) return fail(404, 'no_player', 'No player with that name.');
  if ((await catalystRoles(env, u.id)).includes('owner')) return fail(409, 'moderator', 'The Moderator keeps their spot.');
  const log = (role, action) => env.DB.prepare('INSERT INTO role_log (at,actor,user_id,app,role,action) VALUES (?,?,?,?,?,?)').bind(now(), s.user_id, u.id, 'catalyst', role, action);
  const st = [env.DB.prepare('UPDATE users SET kind=?, verified_set=? WHERE id=?').bind(spot === 'bot' ? 'test' : 'player', spot === 'unverified' ? 0 : spot === 'bot' ? null : 1, u.id),
    spot === 'vip' ? env.DB.prepare('INSERT OR IGNORE INTO app_roles (user_id,app,role,granted_by,created_at) VALUES (?,?,?,?,?)').bind(u.id, 'catalyst', 'vip', s.user_id, now())
                   : env.DB.prepare("DELETE FROM app_roles WHERE user_id=? AND app='catalyst' AND role='vip'").bind(u.id),
    log('rank:' + spot, 'set')];
  await env.DB.batch(st);
  return room(env, s);
}
// Brevo import file: real players only, one row each, attributes named for Brevo (EMAIL first). Opt-in choices come with verification.
async function audienceCsv(env, s) {
  if (!(await isOwnerOf(env, s))) return fail(404, 'not_found', 'No such route.');
  const rows = (await env.DB.prepare(ROOM_SQL).all()).results.map(roomRow(env)).filter(r => r.kind === 'player' && r.email);
  const day = t => t ? new Date(t).toISOString().slice(0, 10) : '';
  const q = v => { const x = String(v == null ? '' : v); return /[",\n;]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
  const head = ['EMAIL', 'LUCID_HANDLE', 'LUCID_JOINED', 'LUCID_VERIFIED', 'LUCID_DOOR', 'LUCID_POINTS', 'LUCID_HOURS', 'LUCID_WORLDS', 'LUCID_ACHIEVEMENTS', 'LUCID_MEDALS', 'LUCID_LAST_PLAYED', 'LUCID_WISHLIST_EMAILS'];
  const lines = [head.join(',')].concat(rows.map(r => [r.email, r.handle, day(r.joined), r.rank === 'unverified' ? 'no' : 'yes', r.doors.join('+'), r.points, r.hours, r.worlds.join('+'), r.achievements, r.medals, day(r.last_played), r.wish_mail.join('+')].map(q).join(',')));
  return json({ rows: rows.length, csv: lines.join('\n') + '\n' });
}

// ---------- early store (not public) ----------
const STORE_ROLES = ['owner', 'admin', 'vip'];
async function store(env, s) {
  const roles = await catalystRoles(env, s.user_id);
  if (!roles.some(r => STORE_ROLES.includes(r))) return fail(404, 'not_found', 'No such route.');
  const items = (await env.DB.prepare('SELECT data FROM store_items ORDER BY sort, id').all()).results.map(r => JSON.parse(r.data));
  const want = new Set((await env.DB.prepare('SELECT item_id FROM store_interest WHERE user_id=?').bind(s.user_id).all()).results.map(r => r.item_id));
  const counts = new Map((await env.DB.prepare('SELECT item_id, COUNT(*) AS n FROM store_interest GROUP BY item_id').all()).results.map(r => [r.item_id, r.n]));
  return json({ items: items.map(i => ({ ...i, wanted: want.has(i.id), interest: counts.get(i.id) || 0 })) });
}
async function storeWant(env, s, itemId) {
  const roles = await catalystRoles(env, s.user_id);
  if (!roles.some(r => STORE_ROLES.includes(r))) return fail(404, 'not_found', 'No such route.');
  const had = await env.DB.prepare('DELETE FROM store_interest WHERE user_id=? AND item_id=?').bind(s.user_id, itemId).run();
  if (!(had.meta && had.meta.changes)) await env.DB.prepare('INSERT OR IGNORE INTO store_interest (user_id,item_id,created_at) VALUES (?,?,?)').bind(s.user_id, itemId, now()).run();
  return store(env, s);
}
export async function syncStore(env, items) {
  if (!Array.isArray(items)) return;
  const t = now();
  const st = items.filter(i => /^[a-z0-9-]{2,40}$/.test(String(i.id || '')) && i.title).slice(0, 200)
    .map((i, n) => env.DB.prepare('INSERT INTO store_items (id,data,sort,updated_at) VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data, sort=excluded.sort, updated_at=excluded.updated_at')
      .bind(i.id, JSON.stringify({ id: i.id, title: String(i.title).slice(0, 80), kind: String(i.kind || '').slice(0, 30), world: String(i.world || '').slice(0, 40), blurb: String(i.blurb || '').slice(0, 300), status: String(i.status || 'concept').slice(0, 30), art: i.art || null, price_hint: String(i.price_hint || '').slice(0, 30), arcade: i.arcade && typeof i.arcade === 'object' ? { tickets: Number(i.arcade.tickets) || 0, needs: String(i.arcade.needs || '').slice(0, 60) } : null }), Number(i.sort) || n, t));
  if (st.length) await env.DB.batch(st);
}

// ---------- backups: accounts + medals can never be lost ----------
// Every night: a full copy of accounts, sign-in doors, roles, medals, libraries and the newest save of every slot,
// gzipped into KV for 35 days. On top: D1 Time Travel (any minute of the last 7 days). Medals are append-only.
const BACKUP_TABLES = ['users', 'auth_links', 'apps', 'app_roles', 'role_log', 'earned', 'library', 'devices', 'store_interest'];
export async function backup(env) {
  const day = new Date().toISOString().slice(0, 10);
  const out = { format: 'catalyst-backup/1', at: now(), tables: {} };
  for (const t of BACKUP_TABLES) out.tables[t] = (await env.DB.prepare(`SELECT * FROM ${t}`).all()).results;
  out.tables.saves_latest = (await env.DB.prepare('SELECT s.* FROM saves s WHERE s.version=(SELECT MAX(version) FROM saves x WHERE x.user_id=s.user_id AND x.game_id=s.game_id AND x.slot=s.slot)').all()).results;
  const gz = await new Response(new Blob([JSON.stringify(out)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  await env.FILES.put(`backup/${day}.json.gz`, gz, { expirationTtl: 35 * 86400, metadata: { at: out.at, bytes: gz.byteLength, users: out.tables.users.length, medals: out.tables.earned.length } });
  return { day, bytes: gz.byteLength, users: out.tables.users.length, medals: out.tables.earned.length };
}
async function readBackup(env, day) {
  const r = await env.FILES.get(`backup/${day}.json.gz`, 'stream');
  if (!r) return null;
  return JSON.parse(await new Response(r.pipeThrough(new DecompressionStream('gzip'))).text());
}
async function backups(env, s) {
  if (!canManage(await catalystRoles(env, s.user_id))) return fail(403, 'not_allowed', 'Catalyst admins only.');
  const l = await env.FILES.list({ prefix: 'backup/' });
  return json({ backups: l.keys.map(k => ({ day: k.name.slice(7, 17), ...(k.metadata || {}) })).reverse(), time_travel_days: 7 });
}
// Put a player's medals (and sign-in doors / roles if lost) back from a nightly copy. Only ever adds, never removes.
async function restore(req, env, s) {
  if (!canManage(await catalystRoles(env, s.user_id))) return fail(403, 'not_allowed', 'Catalyst admins only.');
  const b = await body(req);
  const copy = await readBackup(env, String(b.day || ''));
  if (!copy) return fail(404, 'no_backup', 'No backup for that day.');
  const u = await env.DB.prepare('SELECT id FROM users WHERE lower(handle)=lower(?)').bind(String(b.handle || '')).first();
  if (!u) return fail(404, 'no_player', 'No player with that name.');
  const st = [];
  for (const e of copy.tables.earned.filter(x => x.user_id === u.id))
    st.push(env.DB.prepare('INSERT OR IGNORE INTO earned (user_id,achievement_id,earned_at,source,device_id) VALUES (?,?,?,?,?)').bind(e.user_id, e.achievement_id, e.earned_at, 'restore', e.device_id));
  for (const a of copy.tables.app_roles.filter(x => x.user_id === u.id))
    st.push(env.DB.prepare('INSERT OR IGNORE INTO app_roles (user_id,app,role,granted_by,created_at) VALUES (?,?,?,?,?)').bind(a.user_id, a.app, a.role, a.granted_by, a.created_at));
  let n = 0; for (let i = 0; i < st.length; i += 50) { const r = await env.DB.batch(st.slice(i, i + 50)); n += r.reduce((x, y) => x + ((y.meta && y.meta.changes) || 0), 0); }
  return json({ ok: true, restored: n });
}

// ---------- router (called from index.js) ----------
export async function publicRoute(req, env, p, m, h) {
  let r;
  if (m === 'GET' && p === '/v1/admin/accounts.csv') return accountsCsv(req, env);
  if (m === 'GET' && p === '/v1/config') return json({ doors: doorsOn(env), discord_invite: env.DISCORD_INVITE || '', id_apps: true });
  if (m === 'POST' && (r = p.match(/^\/v1\/auth\/oauth\/(google|discord)\/start$/))) return oauthStart(req, env, await h.auth(req, env), r[1]);
  if (m === 'GET' && (r = p.match(/^\/v1\/auth\/oauth\/(google|discord)\/callback$/))) return oauthCallback(req, env, r[1], h.recoveryCode, h.normCode);
  if (m === 'POST' && p === '/v1/auth/oauth/finish') return oauthFinish(req, env, h.newSession, h.cleanDevice, h.profile);
  if (m === 'POST' && p === '/v1/id/token') return token(req, env);
  if (m === 'GET' && (r = p.match(/^\/v1\/id\/apps\/([a-z0-9-]+)\/users\/([0-9a-f]{24})$/))) return idLookup(req, env, r[1], r[2]);
  if (m === 'GET' && (r = p.match(/^\/v1\/id\/apps\/([a-z0-9-]+)$/))) { const a = await env.DB.prepare('SELECT id, name FROM apps WHERE id=?').bind(r[1]).first(); return a ? json({ app: a }) : fail(404, 'no_app', 'Unknown app.'); }
  return null;
}
// A player deletes their own Lucid ID (23 Dec, outside security check): typed name to confirm; everything tied to them goes.
// The Moderator can't delete theirs here (an app always keeps its owner). Nightly backups roll off within 35 days.
const USER_TABLES = ['sessions', 'devices', 'library', 'saves', 'auth_links', 'one_time', 'app_roles', 'role_log', 'earned', 'store_interest', 'wishlist'];
async function deleteMe(req, env, s) {
  const b = await req.json().catch(() => ({}));
  const u = await env.DB.prepare('SELECT id, handle FROM users WHERE id=?').bind(s.user_id).first();
  if (!u) return fail(404, 'no_player', 'No account.');
  if (String(b.handle || '').trim().toLowerCase() !== u.handle.toLowerCase()) return fail(400, 'confirm', 'Type your player name exactly to confirm.');
  if ((await catalystRoles(env, u.id)).includes('owner')) return fail(409, 'moderator', 'The Moderator account can\'t be deleted here.');
  await env.DB.batch([...USER_TABLES.map(t => env.DB.prepare(`DELETE FROM ${t} WHERE user_id=?`).bind(u.id)), env.DB.prepare('DELETE FROM users WHERE id=?').bind(u.id)]);
  return json({ ok: true, deleted: u.handle });
}
export async function signedInRoute(req, env, s, p, m, url) {
  let r;
  if (m === 'GET' && p === '/v1/me/doors') return doors(env, s);
  if (m === 'DELETE' && (r = p.match(/^\/v1\/me\/doors\/(google|discord)$/))) return unlinkDoor(env, s, r[1]);
  if (m === 'GET' && p === '/v1/me/medals') { const fresh = await checkPlatform(env, s.user_id); return json({ medals: await medals(env, s.user_id, true), new: fresh }); }
  if (m === 'POST' && (r = p.match(/^\/v1\/games\/([a-z0-9-]+)\/medals\/([a-z0-9-]{2,40})$/))) return gameAward(req, env, s, r[1], r[2]);
  if (m === 'GET' && (p === '/v1/players' || p === '/v1/leaderboard' || p.startsWith('/v1/players/'))) {
    const a = await accessOf(env, s.user_id);
    if (!a.community && !(p.startsWith('/v1/players/') && decodeURIComponent(p.slice(12)).toLowerCase() === String(s.handle || '').toLowerCase())) return locked(a);
  }
  if (m === 'GET' && p === '/v1/players') return players(env, s, url.searchParams.get('q'));
  if (m === 'GET' && p === '/v1/leaderboard') return leaderboard(env, s);
  if (m === 'GET' && (r = p.match(/^\/v1\/players\/([A-Za-z0-9_.-]{3,24})$/))) return player(env, s, r[1]);
  if (m === 'POST' && p === '/v1/presence') return presence(req, env, s);
  if (m === 'POST' && p === '/v1/id/authorize') return authorize(req, env, s);
  if ((r = p.match(/^\/v1\/id\/apps\/([a-z0-9-]+)\/roles$/))) {
    if (m === 'GET') return listRoles(env, s, r[1]);
    if (m === 'POST') return changeRole(req, env, s, r[1], true);
    if (m === 'DELETE') return changeRole(req, env, s, r[1], false);
  }
  if (m === 'GET' && p === '/v1/store') return store(env, s);
  if (m === 'POST' && (r = p.match(/^\/v1\/store\/([a-z0-9-]{2,40})\/want$/))) return storeWant(env, s, r[1]);
  if (m === 'GET' && p === '/v1/me/wishlist') return wishlist(env, s);
  if (m === 'POST' && (r = p.match(/^\/v1\/wishlist\/([a-z0-9-]{2,40})\/seen$/))) return wishSeen(env, s, r[1]);
  if ((m === 'POST' || m === 'DELETE') && (r = p.match(/^\/v1\/wishlist\/([a-z0-9-]{2,40})$/))) return m === 'POST' ? wish(req, env, s, r[1]) : unwish(env, s, r[1]);
  if (m === 'GET' && p === '/v1/admin/room') return room(env, s);
  if (m === 'DELETE' && p === '/v1/me') return deleteMe(req, env, s);
  if (m === 'GET' && p === '/v1/arcade/gifts') return giftsList(env, s, await catalystRoles(env, s.user_id), json);
  if (m === 'GET' && (r = p.match(/^\/v1\/arcade\/gifts\/([a-z0-9-]{2,40})\/file$/))) return giftFile(env, s, await catalystRoles(env, s.user_id), r[1], fail);
  if (m === 'POST' && (r = p.match(/^\/v1\/admin\/room\/([A-Za-z0-9_.-]{3,24})\/kind$/))) return roomKind(req, env, s, r[1]);
  if (m === 'POST' && (r = p.match(/^\/v1\/admin\/room\/([A-Za-z0-9_.-]{3,24})\/rank$/))) return roomRank(req, env, s, r[1]);
  if (m === 'GET' && p === '/v1/admin/audience') return audienceCsv(env, s);
  if (m === 'GET' && p === '/v1/admin/backups') return backups(env, s);
  if (m === 'POST' && p === '/v1/admin/backups/now') { if (!canManage(await catalystRoles(env, s.user_id))) return fail(403, 'not_allowed', 'Catalyst admins only.'); return json(await backup(env)); }
  if (m === 'POST' && p === '/v1/admin/restore') return restore(req, env, s);
  return null;
}

// ---------- accounts sheet (his 21 Dec): a simple read-only mirror he can watch fill up in a Google Sheet ----------
// No emails, no passwords, no saves: handle, name, dates, sign-in doors and counts only. Off unless the Worker secret SHEET_KEY is set.
async function accountsCsv(req, env) {
  const key = new URL(req.url).searchParams.get('key') || '';
  if (!env.SHEET_KEY || !safeEq(key, env.SHEET_KEY)) return fail(404, 'not_found', 'No such route.');
  const rows = (await env.DB.prepare(`SELECT u.kind, u.handle, u.display_name, u.created_at, u.profile_public,
      (SELECT MAX(last_seen) FROM devices d WHERE d.user_id=u.id) AS last_seen,
      (SELECT COUNT(*) FROM devices d WHERE d.user_id=u.id) AS devices,
      (SELECT GROUP_CONCAT(provider) FROM auth_links a WHERE a.user_id=u.id) AS doors,
      (SELECT COUNT(*) FROM earned e WHERE e.user_id=u.id AND e.achievement_id NOT LIKE 'medal:%') AS achievements,
      (SELECT COUNT(*) FROM earned e WHERE e.user_id=u.id AND e.achievement_id LIKE 'medal:%') AS medals,
      (SELECT COALESCE(SUM(play_seconds),0) FROM library l WHERE l.user_id=u.id) AS secs,
      (SELECT GROUP_CONCAT(game_id) FROM library l WHERE l.user_id=u.id AND l.play_seconds>0) AS games,
      u.pw_hash != '' AS has_pw
    FROM users u ORDER BY u.created_at`).all()).results;
  const d = t => t ? new Date(t).toISOString().replace('T', ' ').slice(0, 16) + ' UTC' : '';
  const q = v => { const x = String(v == null ? '' : v); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
  const lines = [['Account', 'Player name', 'Display name', 'Joined', 'Last seen', 'Sign-in doors', 'Profile', 'Devices', 'Achievements', 'Medals', 'Hours played', 'Worlds played'].join(',')];
  for (const r of rows) lines.push([r.kind === 'test' ? 'test' : 'player', r.handle, r.display_name, d(r.created_at), d(r.last_seen), [r.has_pw ? 'email' : '', ...(r.doors ? r.doors.split(',') : [])].filter(Boolean).join(' + '), r.profile_public ? 'public' : 'private', r.devices, r.achievements, r.medals, (r.secs / 3600).toFixed(1), (r.games || '').split(',').join(' + ')].map(q).join(','));
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8', 'cache-control': 'no-store' } });
}

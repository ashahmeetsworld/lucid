// Catalyst (Lucid platform) service · v0.2.0
import { publicRoute, signedInRoute, syncDefs, backup, catalystRoles, accessOf } from './id.js';
import { syncGifts } from './gifts.js';
// One Worker, logical service boundaries:
//   Platform Core   : /v1/auth/*, /v1/me, /v1/devices
//   Distribution    : /v1/library, /v1/games/*, /v1/publish/*
//   Player Services : /v1/saves/*
// Storage: D1 (accounts, catalogue, saves), KV (game build chunks + artwork).

const CHUNK = 20 * 1024 * 1024;          // build chunk size (KV values max 25 MiB)
const SESSION_DAYS = 90;
// Passwords: the launcher stretches the password first (PBKDF2-SHA256, 310k rounds, salted with the email),
// so the Worker stays inside the free plan's CPU budget. The server then salts + hashes that key again.
const KEY_RE = /^[0-9a-f]{64}$/;
const SAVE_MAX = 1024 * 1024;            // one save snapshot, in bytes (D1 row limit is 2 MB; keeps CPU low)
const SAVE_KEEP = 20;                    // versions kept per save slot
const BACKUP_CRON = '17 16 * * *';     // 3:17am Melbourne/Sydney (summer time)
const LOCK_AFTER = 10, LOCK_MS = 15 * 60 * 1000;

const enc = new TextEncoder();
const now = () => Date.now();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const rand = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; };
const sha256 = async data => hex(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? enc.encode(data) : data));
const id = () => hex(rand(12));

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
}
const fail = (status, code, message, more = {}) => json({ error: code, message, ...more }, status);

async function pwHash(passwordKey, saltB64) { return sha256(saltB64 + ':' + passwordKey); }
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function recoveryCode() { // 4 groups of 4, no look-alike letters
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = rand(16);
  return [...r].map(x => abc[x % abc.length]).join('').match(/.{4}/g).join('-');
}
const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

async function body(req) { try { return await req.json(); } catch { return {}; } }

function cleanDevice(d) {
  d = d || {};
  return {
    id: String(d.id || '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64) || 'unknown',
    name: String(d.name || 'Computer').slice(0, 60),
    platform: String(d.platform || '').slice(0, 30),
  };
}

async function newSession(env, userId, device) {
  const token = hex(rand(32));
  const t = now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (token_hash,user_id,device_id,created_at,last_seen,expires_at) VALUES (?,?,?,?,?,?)')
      .bind(await sha256(token), userId, device.id, t, t, t + SESSION_DAYS * 864e5),
    env.DB.prepare(`INSERT INTO devices (id,user_id,name,platform,first_seen,last_seen) VALUES (?,?,?,?,?,?)
      ON CONFLICT(user_id,id) DO UPDATE SET name=excluded.name, platform=excluded.platform, last_seen=excluded.last_seen`)
      .bind(device.id, userId, device.name, device.platform, t, t),
  ]);
  return token;
}

async function auth(req, env) {
  const h = req.headers.get('authorization') || '';
  const token = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const th = await sha256(token);
  const s = await env.DB.prepare('SELECT s.*, u.email, u.handle, u.display_name, u.settings, u.profile_public, u.created_at AS user_created FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?').bind(th).first();
  if (!s || s.expires_at < now()) return null;
  const t = now();
  if (t - s.last_seen > 60e3) { // slide the session + device "last seen", at most once a minute
    await env.DB.batch([
      env.DB.prepare('UPDATE sessions SET last_seen=?, expires_at=? WHERE token_hash=?').bind(t, t + SESSION_DAYS * 864e5, th),
      env.DB.prepare('UPDATE devices SET last_seen=? WHERE user_id=? AND id=?').bind(t, s.user_id, s.device_id),
    ]);
  }
  return { ...s, token_hash: th };
}

const shownEmail = e => /\.invalid$/.test(e || '') ? '' : e; // Steam gives no email: those accounts hold a placeholder ending .invalid
const profile = u => ({ id: u.user_id || u.id, email: shownEmail(u.email), handle: u.handle, display_name: u.display_name, settings: JSON.parse(u.settings || '{}'), created_at: u.user_created || u.created_at, profile_public: !!u.profile_public, has_password: u.pw_hash === undefined ? undefined : !!u.pw_hash });

// ---------- Platform Core ----------
// New Lucid IDs are paused until launch (his 23 Dec: legal + security first). SIGNUP_OPEN=1 opens them again; signing in is unaffected.
const signupOpen = env => env.SIGNUP_OPEN === '1';
// His 27 Dec: new Lucid IDs are made through Discord, Google or Steam only, so Catalyst holds no new passwords.
// Email + password stays only for accounts made before that. This route now makes test bots (@example.com) for
// the local test suite, and only when TEST_SIGNUP=1, which is never set on the live Worker.
async function register(req, env) {
  const b = await body(req);
  const email = String(b.email || '').trim().toLowerCase();
  if (env.TEST_SIGNUP !== '1' || !/@example\.com$/.test(email)) return fail(403, 'doors_only', 'New Lucid IDs are made with Discord, Google or Steam.');
  const handle = String(b.handle || '').trim();
  const password = String(b.password_key || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return fail(400, 'bad_email', 'Enter a real email address.');
  if (!/^[A-Za-z0-9_.-]{3,24}$/.test(handle)) return fail(400, 'bad_handle', 'Player name: 3 to 24 letters, numbers, dot, dash or underscore.');
  if (!KEY_RE.test(password)) return fail(400, 'weak_password', 'Password needs at least 10 characters.');
  const taken = await env.DB.prepare('SELECT email, handle FROM users WHERE email=? OR lower(handle)=lower(?)').bind(email, handle).first();
  if (taken) return fail(409, taken.email === email ? 'email_taken' : 'handle_taken', taken.email === email ? 'That email already has an account. Sign in instead.' : 'That player name is taken.');
  const salt = b64(rand(16));
  const code = recoveryCode();
  const uid = id(); const t = now();
  await env.DB.prepare('INSERT INTO users (id,email,handle,display_name,pw_hash,pw_salt,pw_iter,recovery_hash,settings,created_at,kind) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
    .bind(uid, email, handle, handle, await pwHash(password, salt), salt, 1, await sha256(normCode(code)), '{}', t, /@example\.com$/i.test(email) ? 'test' : 'player').run();
  // every free game goes straight into a new player's library
  await env.DB.prepare("INSERT OR IGNORE INTO library (user_id,game_id,added_at) SELECT ?, id, ? FROM games WHERE access='free'").bind(uid, t).run();
  const token = await newSession(env, uid, cleanDevice(b.device));
  return json({ token, recovery_code: code, user: { id: uid, email, handle, display_name: handle, settings: {}, created_at: t } }, 201);
}

async function login(req, env) {
  const b = await body(req);
  const who = String(b.email || '').trim().toLowerCase();
  const u = await env.DB.prepare('SELECT * FROM users WHERE email=?').bind(who).first();
  const generic = () => fail(401, 'bad_login', 'Email or password is wrong.');
  if (!u) { await pwHash(String(b.password_key || 'x'), b64(rand(16))); return generic(); } // same cost either way
  if (!u.pw_hash) return fail(401, 'no_password', 'This account signs in with Discord, Google or Steam. Use that button.');
  if (u.locked_until > now()) return fail(429, 'locked', 'Too many tries. Wait 15 minutes, or reset your password with your recovery code.');
  const ok = safeEq(await pwHash(String(b.password_key || ''), u.pw_salt), u.pw_hash);
  if (!ok) {
    const f = u.failed_logins + 1;
    await env.DB.prepare('UPDATE users SET failed_logins=?, locked_until=? WHERE id=?').bind(f >= LOCK_AFTER ? 0 : f, f >= LOCK_AFTER ? now() + LOCK_MS : 0, u.id).run();
    return generic();
  }
  await env.DB.prepare('UPDATE users SET failed_logins=0, locked_until=0 WHERE id=?').bind(u.id).run();
  const token = await newSession(env, u.id, cleanDevice(b.device));
  return json({ token, user: profile(u) });
}

async function recover(req, env) {
  const b = await body(req);
  const email = String(b.email || '').trim().toLowerCase();
  const password = String(b.new_password_key || '');
  if (!KEY_RE.test(password)) return fail(400, 'weak_password', 'Password needs at least 10 characters.');
  const u = await env.DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first();
  if (!u || !u.pw_hash || !safeEq(await sha256(normCode(b.recovery_code)), u.recovery_hash)) return fail(401, 'bad_recovery', 'Email or recovery code is wrong.'); // door-only accounts never get a password
  const salt = b64(rand(16)); const code = recoveryCode();
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=?, pw_iter=?, recovery_hash=?, failed_logins=0, locked_until=0 WHERE id=?')
      .bind(await pwHash(password, salt), salt, 1, await sha256(normCode(code)), u.id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(u.id), // sign out everywhere
  ]);
  const token = await newSession(env, u.id, cleanDevice(b.device));
  return json({ token, recovery_code: code, user: profile(u) });
}

async function changePassword(req, env, s) {
  const b = await body(req);
  const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(s.user_id).first();
  if (!safeEq(await pwHash(String(b.current_password_key || ''), u.pw_salt), u.pw_hash)) return fail(401, 'bad_password', 'Current password is wrong.');
  if (!KEY_RE.test(String(b.new_password_key || ''))) return fail(400, 'weak_password', 'Password needs at least 10 characters.');
  const salt = b64(rand(16));
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=?, pw_iter=? WHERE id=?').bind(await pwHash(b.new_password_key, salt), salt, 1, u.id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(u.id, s.token_hash), // other computers sign in again
  ]);
  return json({ ok: true });
}

async function updateMe(req, env, s) {
  const b = await body(req);
  const name = b.display_name != null ? String(b.display_name).trim().slice(0, 40) : s.display_name;
  let settings = s.settings;
  if (b.settings && typeof b.settings === 'object') { settings = JSON.stringify(b.settings); if (settings.length > 8000) return fail(413, 'too_big', 'Settings are too big.'); }
  const pub = b.profile_public === undefined ? s.profile_public : (b.profile_public ? 1 : 0);
  await env.DB.prepare('UPDATE users SET display_name=?, settings=?, profile_public=? WHERE id=?').bind(name || s.handle, settings, pub, s.user_id).run();
  return json({ user: profile({ ...s, display_name: name || s.handle, settings, profile_public: pub }) });
}

async function devices(env, s) {
  const r = await env.DB.prepare(`SELECT d.*, (SELECT COUNT(*) FROM sessions x WHERE x.user_id=d.user_id AND x.device_id=d.id AND x.expires_at>?) AS signed_in
    FROM devices d WHERE d.user_id=? ORDER BY d.last_seen DESC`).bind(now(), s.user_id).all();
  return json({ devices: r.results.map(d => ({ id: d.id, name: d.name, platform: d.platform, first_seen: d.first_seen, last_seen: d.last_seen, signed_in: d.signed_in > 0, this_device: d.id === s.device_id })) });
}

// ---------- Distribution ----------
async function latestBuilds(env) {
  const r = await env.DB.prepare(`SELECT b.* FROM builds b WHERE b.ready=1 AND b.channel='live' AND b.created_at=(SELECT MAX(created_at) FROM builds x WHERE x.game_id=b.game_id AND x.ready=1 AND x.channel='live')`).all();
  return Object.fromEntries(r.results.map(b => [b.game_id, b]));
}
const gameOut = (g, build, row, head) => ({
  id: g.id, title: g.title, ticket: g.ticket, tagline: g.tagline, description: g.description, genre: g.genre,
  status: g.status, release: g.release || 'out', runtime: g.runtime, save_adapter: JSON.parse(g.save_adapter || '{}'), art: JSON.parse(g.art || '{}'),
  build: build ? { version: build.version, size: build.size, sha256: build.sha256, chunks: build.chunks, entry: build.entry, notes: build.notes, released_at: build.created_at } : null,
  last_played: row ? row.last_played : 0, play_seconds: row ? row.play_seconds : 0, last_device: row ? row.last_device : '',
  cloud_save: head || null,
});

async function library(env, s) {
  await env.DB.prepare("INSERT OR IGNORE INTO library (user_id,game_id,added_at) SELECT ?, id, ? FROM games WHERE access='free'").bind(s.user_id, now()).run();
  const games = (await env.DB.prepare('SELECT g.* FROM games g JOIN library l ON l.game_id=g.id AND l.user_id=? ORDER BY g.sort, g.title').bind(s.user_id).all()).results;
  const rows = Object.fromEntries((await env.DB.prepare('SELECT * FROM library WHERE user_id=?').bind(s.user_id).all()).results.map(r => [r.game_id, r]));
  const heads = (await env.DB.prepare(`SELECT game_id, slot, version, sha256, size, device_id, device_name, game_version, created_at FROM saves s
     WHERE user_id=? AND version=(SELECT MAX(version) FROM saves x WHERE x.user_id=s.user_id AND x.game_id=s.game_id AND x.slot=s.slot)`).bind(s.user_id).all()).results;
  const headBy = {}; for (const h of heads) if (h.slot === 'main') headBy[h.game_id] = h;
  const builds = await latestBuilds(env);
  return json({ games: games.map(g => gameOut(g, builds[g.id], rows[g.id], headBy[g.id])) });
}

async function played(req, env, s, gameId) {
  const b = await body(req);
  const secs = Math.max(0, Math.min(86400, Number(b.seconds) || 0));
  await env.DB.prepare('UPDATE library SET last_played=?, play_seconds=play_seconds+?, last_device=? WHERE user_id=? AND game_id=?')
    .bind(now(), Math.round(secs), s.device_id, s.user_id, gameId).run();
  return json({ ok: true });
}

async function owns(env, s, gameId) {
  return !!(await env.DB.prepare('SELECT 1 FROM library WHERE user_id=? AND game_id=?').bind(s.user_id, gameId).first());
}

async function buildChunk(env, s, gameId, version, n) {
  if (!(await owns(env, s, gameId))) return fail(403, 'not_owned', 'This game is not in your library.');
  const b = await env.DB.prepare('SELECT * FROM builds WHERE game_id=? AND version=? AND ready=1').bind(gameId, version).first();
  if (!b || n < 0 || n >= b.chunks) return fail(404, 'no_build', 'Build not found.');
  const data = await env.FILES.get(`build/${gameId}/${version}/${n}`, 'arrayBuffer');
  if (!data) return fail(404, 'no_chunk', 'Build part missing.');
  return new Response(data, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'private, max-age=86400' } });
}

// art loops ship as video (his 23 Dec crash fix: huge animated WebPs froze and crashed weaker computers)
const ART_TYPE = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', mp4: 'video/mp4', webm: 'video/webm' };
async function asset(env, key, req) {
  if (!/^[a-z0-9-]+\/[a-z0-9._-]+$/.test(key)) return fail(404, 'no_asset', 'Not found.');
  const r = await env.FILES.getWithMetadata(`asset/${key}`, 'arrayBuffer');
  if (!r.value) return fail(404, 'no_asset', 'Not found.');
  const type = (r.metadata && r.metadata.type) || 'application/octet-stream', size = r.value.byteLength;
  const head = { 'content-type': type, 'cache-control': 'public, max-age=3600', 'accept-ranges': 'bytes' };
  const m = req && /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || ''); // videos ask for byte ranges (Safari needs it)
  if (m && (m[1] || m[2])) {
    let a = m[1] ? +m[1] : Math.max(0, size - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (a >= size || a > b) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
    return new Response(r.value.slice(a, b + 1), { status: 206, headers: { ...head, 'content-range': `bytes ${a}-${b}/${size}` } });
  }
  return new Response(r.value, { headers: head });
}

// ---------- Publishing (game projects push builds here) ----------
async function publisher(req, env) {
  const h = req.headers.get('authorization') || '';
  if (!env.PUBLISH_KEY_SHA256 || !h.startsWith('Bearer ')) return false;
  return safeEq(await sha256(h.slice(7).trim()), String(env.PUBLISH_KEY_SHA256).trim().toLowerCase());
}

async function upsertGame(req, env, gameId) {
  const b = await body(req);
  if (!/^[a-z0-9-]{2,40}$/.test(gameId)) return fail(400, 'bad_id', 'Game id: lowercase letters, numbers, dashes.');
  const t = now();
  const g = {
    title: String(b.title || gameId), ticket: String(b.ticket || ''), tagline: String(b.tagline || ''), description: String(b.description || ''),
    genre: String(b.genre || ''), status: b.status === 'in-development' ? 'in-development' : 'playable', access: b.access === 'owned' ? 'owned' : 'free',
    runtime: b.runtime === 'native' ? 'native' : 'web', release: b.release === 'upcoming' ? 'upcoming' : 'out', save_adapter: JSON.stringify(b.save_adapter || {}), art: JSON.stringify(b.art || {}), sort: Number(b.sort) || 100,
  };
  await env.DB.prepare(`INSERT INTO games (id,title,ticket,tagline,description,genre,status,access,runtime,save_adapter,art,sort,created_at,updated_at,release)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET release=excluded.release, title=excluded.title, ticket=excluded.ticket, tagline=excluded.tagline,
    description=excluded.description, genre=excluded.genre, status=excluded.status, access=excluded.access, runtime=excluded.runtime,
    save_adapter=excluded.save_adapter, art=excluded.art, sort=excluded.sort, updated_at=excluded.updated_at`)
    .bind(gameId, g.title, g.ticket, g.tagline, g.description, g.genre, g.status, g.access, g.runtime, g.save_adapter, g.art, g.sort, t, t, g.release).run();
  return json({ ok: true, id: gameId });
}

async function putAsset(req, env, key) {
  if (!/^[a-z0-9-]+\/[a-z0-9._-]+$/.test(key)) return fail(400, 'bad_key', 'Asset key: <game>/<file>.');
  const data = await req.arrayBuffer();
  if (data.byteLength > 20 * 1024 * 1024) return fail(413, 'too_big', 'Asset over 20 MB.');
  await env.FILES.put(`asset/${key}`, data, { metadata: { type: req.headers.get('content-type') || 'application/octet-stream' } });
  return json({ ok: true, key });
}

async function startBuild(req, env, gameId, version) {
  const b = await body(req);
  if (!/^[0-9A-Za-z._-]{1,32}$/.test(version)) return fail(400, 'bad_version', 'Version: letters, numbers, dots.');
  if (!(await env.DB.prepare('SELECT 1 FROM games WHERE id=?').bind(gameId).first())) return fail(404, 'no_game', 'Register the game first.');
  const size = Number(b.size); const sha = String(b.sha256 || '').toLowerCase();
  if (b.entry && !/^[\w.-]{1,64}$/.test(b.entry)) return fail(400, 'bad_entry', 'Entry file name only, no folders.');
  if (!(size > 0) || !/^[0-9a-f]{64}$/.test(sha)) return fail(400, 'bad_build', 'Send size and sha256.');
  const chunks = Math.ceil(size / CHUNK);
  await env.DB.prepare(`INSERT INTO builds (game_id,version,channel,entry,size,sha256,chunks,notes,ready,created_at) VALUES (?,?,?,?,?,?,?,?,0,?)
    ON CONFLICT(game_id,version) DO UPDATE SET size=excluded.size, sha256=excluded.sha256, chunks=excluded.chunks, entry=excluded.entry, notes=excluded.notes, channel=excluded.channel, ready=0`)
    .bind(gameId, version, String(b.channel || 'live'), String(b.entry || 'index.html'), size, sha, chunks, String(b.notes || '').slice(0, 2000), now()).run();
  return json({ ok: true, chunks, chunk_size: CHUNK });
}

async function putChunk(req, env, gameId, version, n) {
  const b = await env.DB.prepare('SELECT * FROM builds WHERE game_id=? AND version=?').bind(gameId, version).first();
  if (!b || n < 0 || n >= b.chunks) return fail(404, 'no_build', 'Start the build first.');
  const data = await req.arrayBuffer();
  if (data.byteLength > CHUNK) return fail(413, 'too_big', 'Chunk too big.');
  await env.FILES.put(`build/${gameId}/${version}/${n}`, data);
  return json({ ok: true, n, size: data.byteLength });
}

async function finishBuild(env, gameId, version) {
  const b = await env.DB.prepare('SELECT * FROM builds WHERE game_id=? AND version=?').bind(gameId, version).first();
  if (!b) return fail(404, 'no_build', 'Build not found.');
  let size = 0;
  for (let i = 0; i < b.chunks; i++) { // every part arrived? (the launcher checks the sha256 of the whole build on every install)
    const p = await env.FILES.get(`build/${gameId}/${version}/${i}`, 'arrayBuffer');
    if (!p) return fail(409, 'missing_chunk', `Part ${i} missing.`);
    size += p.byteLength;
  }
  if (size !== b.size) return fail(409, 'size_mismatch', 'Upload size does not match.', { size });
  await env.DB.prepare('UPDATE builds SET ready=1, created_at=? WHERE game_id=? AND version=?').bind(now(), gameId, version).run();
  return json({ ok: true, version, sha256: b.sha256, size });
}

// ---------- Publishing from the forge shelf (no keys needed by game projects) ----------
// Game projects push a build + catalog entry to the public lucid repo, branch forge, folder forge/platform/.
// Every 30 minutes (and on POST /v1/publish/pull) the service reads catalog.json and takes in anything new.
async function pullCatalog(env) {
  const base = (env.FORGE_RAW || 'https://raw.githubusercontent.com/ashahmeetsworld/lucid/forge').replace(/\/$/, '');
  const r = await fetch(`${base}/forge/platform/catalog.json?t=${now()}`, { headers: { 'cache-control': 'no-cache' } });
  if (!r.ok) return { ok: false, error: 'catalog ' + r.status };
  const cat = await r.json();
  const log = [];
  await syncDefs(env, cat).catch(e => log.push('medals: ' + e.message));
  const gr = await fetch(`${base}/forge/platform/gifts.json?t=${now()}`).catch(() => null);
  const gj = gr && gr.ok ? await gr.json().catch(() => ({})) : null;
  if (gj) await syncGifts(env, base, gj.gifts, log).catch(e => log.push('gifts: ' + e.message));
  for (const g of cat.games || []) {
    if (!/^[a-z0-9-]{2,40}$/.test(g.id || '')) continue;
    const art = {};
    for (const [k, v] of Object.entries(g.art || {})) {
      if (typeof v === 'string' && /\.(png|jpe?g|webp|mp4|webm)$/i.test(v)) {
        const key = `${g.id}/${k}-${(await sha256(v + (g.art_rev || ''))).slice(0, 10)}.${v.split('.').pop().toLowerCase()}`;
        if (!(await env.FILES.get(`asset/${key}`, 'stream'))) {
          const a = await fetch(`${base}/${v.replace(/^\//, '')}`);
          if (a.ok) await env.FILES.put(`asset/${key}`, a.body, { metadata: { type: ART_TYPE[v.split('.').pop().toLowerCase()] || 'application/octet-stream' } });
        }
        art[k] = key;
      } else art[k] = v;
    }
    await upsertGame(new Request('http://x', { method: 'PUT', body: JSON.stringify({ ...g, art }) }), env, g.id);
    for (const b of g.builds || []) {
      const have = await env.DB.prepare('SELECT ready, sha256 FROM builds WHERE game_id=? AND version=?').bind(g.id, String(b.version)).first();
      if (have && have.ready && have.sha256 === b.sha256) continue;
      const res = await ingestBuild(env, base, g.id, b);
      log.push(`${g.id} ${b.version}: ${res}`);
    }
  }
  return { ok: true, log };
}

async function ingestBuild(env, base, gameId, b) {
  const version = String(b.version);
  if (!/^[0-9A-Za-z._-]{1,32}$/.test(version) || !/^[0-9a-f]{64}$/.test(b.sha256 || '') || !(b.size > 0)) return 'skipped (needs version, sha256, size)';
  if (b.entry && !/^[\w.-]{1,64}$/.test(b.entry)) return 'skipped (entry must be a file name)';
  const failKey = `pullfail/${gameId}/${version}/${b.sha256}`;
  if (await env.FILES.get(failKey)) return 'skipped (failed before; change the build to retry)';
  const r = await fetch(`${base}/${String(b.path).replace(/^\//, '')}`);
  if (!r.ok) { await env.FILES.put(failKey, 'fetch ' + r.status, { expirationTtl: 86400 }); return 'fetch failed ' + r.status; }
  const chunks = Math.ceil(b.size / CHUNK);
  await env.DB.prepare(`INSERT INTO builds (game_id,version,channel,entry,size,sha256,chunks,notes,ready,created_at) VALUES (?,?,?,?,?,?,?,?,0,?)
    ON CONFLICT(game_id,version) DO UPDATE SET size=excluded.size, sha256=excluded.sha256, chunks=excluded.chunks, notes=excluded.notes, ready=0`)
    .bind(gameId, version, b.channel || 'live', b.entry || 'index.html', b.size, b.sha256, chunks, String(b.notes || '').slice(0, 2000), now()).run();
  const reader = r.body.getReader();
  let buf = new Uint8Array(CHUNK), fill = 0, n = 0, total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (value) {
      let off = 0;
      while (off < value.length) {
        const take = Math.min(CHUNK - fill, value.length - off);
        buf.set(value.subarray(off, off + take), fill); fill += take; off += take; total += take;
        if (fill === CHUNK) { await env.FILES.put(`build/${gameId}/${version}/${n++}`, buf); buf = new Uint8Array(CHUNK); fill = 0; }
      }
    }
    if (done) break;
  }
  if (fill) await env.FILES.put(`build/${gameId}/${version}/${n++}`, buf.slice(0, fill));
  if (total !== b.size || n !== chunks) { await env.FILES.put(failKey, 'size ' + total); return `size mismatch (${total})`; }
  await env.DB.prepare('UPDATE builds SET ready=1, created_at=? WHERE game_id=? AND version=?').bind(now(), gameId, version).run();
  return 'live';
}

// ---------- Player Services: cloud saves ----------
const headOf = (env, s, gameId, slot) => env.DB.prepare('SELECT version, sha256, size, device_id, device_name, game_version, created_at FROM saves WHERE user_id=? AND game_id=? AND slot=? ORDER BY version DESC LIMIT 1').bind(s.user_id, gameId, slot).first();

async function saveHead(env, s, gameId, slot) { return json({ head: (await headOf(env, s, gameId, slot)) || null }); }

async function saveData(env, s, gameId, slot, version) {
  const r = version
    ? await env.DB.prepare('SELECT * FROM saves WHERE user_id=? AND game_id=? AND slot=? AND version=?').bind(s.user_id, gameId, slot, version).first()
    : await env.DB.prepare('SELECT * FROM saves WHERE user_id=? AND game_id=? AND slot=? ORDER BY version DESC LIMIT 1').bind(s.user_id, gameId, slot).first();
  if (!r) return fail(404, 'no_save', 'No cloud save yet.');
  return json({ version: r.version, sha256: r.sha256, size: r.size, device_id: r.device_id, device_name: r.device_name, game_version: r.game_version, created_at: r.created_at, data: r.data });
}

async function saveHistory(env, s, gameId, slot) {
  const r = await env.DB.prepare('SELECT version, sha256, size, device_name, game_version, created_at FROM saves WHERE user_id=? AND game_id=? AND slot=? ORDER BY version DESC').bind(s.user_id, gameId, slot).all();
  return json({ versions: r.results });
}

// Upload rule: the client says which cloud version its save grew from (base_version).
// If the cloud has moved on since then, the upload is refused with 409 and nothing is overwritten.
async function putSave(req, env, s, gameId, slot) {
  if (!(await owns(env, s, gameId))) return fail(403, 'not_owned', 'This game is not in your library.');
  const b = await body(req);
  const data = typeof b.data === 'string' ? b.data : '';
  if (!data) return fail(400, 'no_data', 'Empty save.');
  const bytes = enc.encode(data);
  if (bytes.byteLength > SAVE_MAX) return fail(413, 'too_big', 'Save is over 1 MB.');
  const sha = await sha256(bytes);
  if (b.sha256 && b.sha256 !== sha) return fail(400, 'hash_mismatch', 'Save arrived damaged. Try again.');
  const head = await headOf(env, s, gameId, slot);
  const headV = head ? head.version : 0;
  const base = Number(b.base_version) || 0;
  if (head && head.sha256 === sha) return json({ ok: true, version: headV, unchanged: true, head });
  if (base !== headV && !b.force) return fail(409, 'conflict', 'The cloud has a different save from another computer.', { head });
  const dev = await env.DB.prepare('SELECT name FROM devices WHERE user_id=? AND id=?').bind(s.user_id, s.device_id).first();
  const v = headV + 1; const t = now();
  try {
    await env.DB.prepare('INSERT INTO saves (user_id,game_id,slot,version,sha256,size,data,device_id,device_name,game_version,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
      .bind(s.user_id, gameId, slot, v, sha, bytes.byteLength, data, s.device_id, dev ? dev.name : 'Computer', String(b.game_version || '').slice(0, 32), t).run();
  } catch (e) {
    if (!/UNIQUE|PRIMARY/i.test(String(e && e.message))) throw e;
    // another computer wrote version v at the same moment
    return fail(409, 'conflict', 'The cloud has a different save from another computer.', { head: await headOf(env, s, gameId, slot) });
  }
  await env.DB.prepare('DELETE FROM saves WHERE user_id=? AND game_id=? AND slot=? AND version<=?').bind(s.user_id, gameId, slot, v - SAVE_KEEP).run();
  return json({ ok: true, version: v, head: { version: v, sha256: sha, size: bytes.byteLength, device_id: s.device_id, device_name: dev ? dev.name : 'Computer', created_at: t } }, 201);
}

// ---------- router ----------
const SECURITY_HEADERS = {
  'strict-transport-security': 'max-age=31536000',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'content-security-policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
};
export default {
  async scheduled(event, env, ctx) {
    if (event.cron === BACKUP_CRON) ctx.waitUntil(backup(env).catch(() => null)); // nightly account + medal backup
    else ctx.waitUntil(pullCatalog(env).catch(() => null));
  },
  // Front door (23 Dec, outside security check): http goes to https, pages come from the assets, every answer carries the security headers
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname);
    if (url.protocol === 'http:' && !local) { url.protocol = 'https:'; return new Response(null, { status: 301, headers: { location: url.toString() } }); }
    const api = url.pathname.startsWith('/v1/') || url.pathname === '/health';
    const res = api || !env.ASSETS ? await this.route(req, env, ctx) : await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!out.headers.has(k)) out.headers.set(k, v);
    if (local) out.headers.delete('strict-transport-security');
    return out;
  },
  async route(req, env) {
    const url = new URL(req.url);
    const p = url.pathname.replace(/\/+$/, '') || '/';
    const m = req.method;
    try {
      if (p === '/' || p === '/health') return json({ service: 'lucid-platform', version: env.SERVICE_VERSION || '0.1.0', ok: true, signup: signupOpen(env) });
      if (m === 'POST' && p === '/v1/auth/register') return register(req, env);
      if (m === 'POST' && p === '/v1/auth/login') return login(req, env);
      if (m === 'POST' && p === '/v1/auth/recover') return recover(req, env);
      let r;
      if (m === 'GET' && (r = p.match(/^\/v1\/assets\/(.+)$/))) return asset(env, r[1], req);
      const pr = await publicRoute(req, env, p, m, { auth, recoveryCode, normCode, newSession, cleanDevice, profile });
      if (pr) return pr;

      if (m === 'POST' && p === '/v1/publish/pull') { // open: only reads the public forge shelf; at most once a minute
        const last = Number(await env.FILES.get('pull:last')) || 0;
        if (now() - last < 60e3) return fail(429, 'too_soon', 'Pulled less than a minute ago.');
        await env.FILES.put('pull:last', String(now()), { expirationTtl: 3600 });
        return json(await pullCatalog(env));
      }
      if (p.startsWith('/v1/publish/')) {
        if (!(await publisher(req, env))) return fail(401, 'not_publisher', 'Publisher key needed.');
        if (m === 'PUT' && (r = p.match(/^\/v1\/publish\/games\/([a-z0-9-]+)$/))) return upsertGame(req, env, r[1]);
        if (m === 'PUT' && (r = p.match(/^\/v1\/publish\/assets\/(.+)$/))) return putAsset(req, env, r[1]);
        if (m === 'POST' && (r = p.match(/^\/v1\/publish\/games\/([a-z0-9-]+)\/builds\/([^/]+)$/))) return startBuild(req, env, r[1], r[2]);
        if (m === 'PUT' && (r = p.match(/^\/v1\/publish\/games\/([a-z0-9-]+)\/builds\/([^/]+)\/chunks\/(\d+)$/))) return putChunk(req, env, r[1], r[2], +r[3]);
        if (m === 'POST' && (r = p.match(/^\/v1\/publish\/games\/([a-z0-9-]+)\/builds\/([^/]+)\/finish$/))) return finishBuild(env, r[1], r[2]);
        return fail(404, 'not_found', 'No such route.');
      }

      const s = await auth(req, env);
      if (!s) return fail(401, 'signed_out', 'Please sign in.');
      if (m === 'POST' && p === '/v1/auth/logout') { await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(s.token_hash).run(); return json({ ok: true }); }
      if (m === 'GET' && p === '/v1/me') { const roles = await catalystRoles(env, s.user_id); return json({ user: { ...profile(s), roles, access: await accessOf(env, s.user_id, roles) }, device_id: s.device_id }); }
      const sr = await signedInRoute(req, env, s, p, m, url);
      if (sr) return sr;
      if (m === 'PATCH' && p === '/v1/me') return updateMe(req, env, s);
      if (m === 'POST' && p === '/v1/me/password') return changePassword(req, env, s);
      if (m === 'GET' && p === '/v1/devices') return devices(env, s);
      if (m === 'DELETE' && (r = p.match(/^\/v1\/devices\/([a-zA-Z0-9-]+)$/))) {
        await env.DB.batch([
          env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND device_id=?').bind(s.user_id, r[1]),
          env.DB.prepare('DELETE FROM devices WHERE user_id=? AND id=? AND id<>?').bind(s.user_id, r[1], s.device_id),
        ]);
        return json({ ok: true });
      }
      if (m === 'GET' && p === '/v1/library') return library(env, s);
      if (m === 'POST' && (r = p.match(/^\/v1\/library\/([a-z0-9-]+)\/played$/))) return played(req, env, s, r[1]);
      if (m === 'GET' && (r = p.match(/^\/v1\/games\/([a-z0-9-]+)\/builds\/([^/]+)\/chunks\/(\d+)$/))) return buildChunk(env, s, r[1], r[2], +r[3]);
      if ((r = p.match(/^\/v1\/saves\/([a-z0-9-]+)\/([a-z0-9-]{1,24})(\/data|\/history)?$/))) {
        const [, g, slot, sub] = r;
        if (m === 'GET' && !sub) return saveHead(env, s, g, slot);
        if (m === 'GET' && sub === '/data') return saveData(env, s, g, slot, Number(url.searchParams.get('version')) || 0);
        if (m === 'GET' && sub === '/history') return saveHistory(env, s, g, slot);
        if (m === 'PUT' && !sub) return putSave(req, env, s, g, slot);
      }
      return fail(404, 'not_found', 'No such route.');
    } catch (e) {
      return fail(500, 'server_error', 'Something went wrong on our side.', { detail: String(e && e.message || e).slice(0, 200) });
    }
  },
};

#!/usr/bin/env node
// Lucid platform · publish tool v0.1
// Puts a game (its page in the library) and a playable build on the platform.
//   LUCID_API=https://lucid-platform.<account>.workers.dev LUCID_PUBLISH_KEY=... \
//   node publish.mjs --game games/scape.json [--build path/to/index.html --version 0.27 --notes "..."]
// The key is read from the env (or a file named in LUCID_PUBLISH_KEY_FILE). Never put it in git.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const args = Object.fromEntries(process.argv.slice(2).join(' ').split(/\s--/).map(s => s.replace(/^--/, '')).filter(Boolean).map(s => { const i = s.indexOf(' '); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1).replace(/^"|"$/g, '')]; }));
const API = (process.env.LUCID_API || '').replace(/\/$/, '');
const KEY = (process.env.LUCID_PUBLISH_KEY || (process.env.LUCID_PUBLISH_KEY_FILE ? fs.readFileSync(process.env.LUCID_PUBLISH_KEY_FILE, 'utf8') : '')).trim();
if (!API || !KEY || !args.game) { console.error('Need LUCID_API, LUCID_PUBLISH_KEY and --game <manifest.json>'); process.exit(2); }
const H = { authorization: 'Bearer ' + KEY };
async function call(method, p, body, type) {
  for (let a = 1; ; a++) {
    try {
      const r = await fetch(API + p, { method, headers: { ...H, ...(type ? { 'content-type': type } : body ? { 'content-type': 'application/json' } : {}) }, body: type ? body : body ? JSON.stringify(body) : undefined });
      const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = { raw: t }; }
      if (!r.ok) { if (r.status >= 500 && a < 4) throw new Error(t); console.error(method, p, r.status, t); process.exit(1); }
      return j;
    } catch (e) { if (a >= 4) throw e; await new Promise(r => setTimeout(r, 1500 * a)); }
  }
}
const manPath = path.resolve(args.game); const man = JSON.parse(fs.readFileSync(manPath, 'utf8')); const dir = path.dirname(manPath);
const art = {}; // upload artwork files named in the manifest
for (const [k, v] of Object.entries(man.art || {})) {
  if (typeof v === 'string' && /\.(png|jpe?g|webp)$/i.test(v)) {
    const file = path.resolve(dir, v); const ext = path.extname(file).slice(1).toLowerCase();
    const key = `${man.id}/${k}-${crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 10)}.${ext}`;
    await call('PUT', '/v1/publish/assets/' + key, fs.readFileSync(file), ext === 'jpg' ? 'image/jpeg' : 'image/' + ext);
    art[k] = key; console.log('art', k, '->', key);
  } else art[k] = v;
}
await call('PUT', '/v1/publish/games/' + man.id, { ...man, art });
console.log('game', man.id, 'listed');
if (args.build) {
  const buf = fs.readFileSync(path.resolve(args.build)); const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const version = String(args.version || man.version || '0.1');
  const s = await call('POST', `/v1/publish/games/${man.id}/builds/${version}`, { size: buf.length, sha256: sha, entry: 'index.html', notes: args.notes || '' });
  for (let i = 0; i < s.chunks; i++) {
    await call('PUT', `/v1/publish/games/${man.id}/builds/${version}/chunks/${i}`, buf.subarray(i * s.chunk_size, (i + 1) * s.chunk_size), 'application/octet-stream');
    console.log(`part ${i + 1}/${s.chunks}`);
  }
  const f = await call('POST', `/v1/publish/games/${man.id}/builds/${version}/finish`);
  console.log('build', version, 'live', f.size, 'bytes', f.sha256);
}

// Arcade gifts (his 24 Dec): rewards you can't buy, only earn. First one: the Scape story beats booklet, unlocked by finishing Scape.
// The booklet always follows the newest story beats the Scape project ships on the forge shelf (story-beats-vX.pdf): the 30-minute
// shelf pull spots a newer version and copies it in. The file is only ever sent to a player who has unlocked it.
// Gifts are listed in forge/platform/store.json under "gifts": { id, title, world, kind, blurb, art, unlock, needs, source: { dir, pattern } }.

const PART = 20 * 1024 * 1024; // KV values max 25 MiB, so big files are kept in parts
const verOf = name => (/v(\d+(?:\.\d+)*)\.[a-z]+$/i.exec(name) || [])[1] || '';
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
const toRe = pattern => new RegExp('^' + pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[0-9.]+') + '$', 'i');

async function listDir(base, dir) {
  const gh = /^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(base);
  if (gh) {
    const r = await fetch(`https://api.github.com/repos/${gh[1]}/${gh[2]}/contents/${dir}?ref=${gh[3]}`, { headers: { 'user-agent': 'lucid-catalyst', accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('list ' + r.status);
    return (await r.json()).filter(f => f.type === 'file').map(f => f.name);
  }
  const r = await fetch(`${base}/${dir}/`); if (!r.ok) throw new Error('list ' + r.status); // local shelf: a plain folder listing
  return [...(await r.text()).matchAll(/href="([^"/?#]+)"/g)].map(m => decodeURIComponent(m[1]));
}

// next likely versions after v (patch, minor, major), followed a few steps
async function probe(base, dir, pattern, v) {
  const found = []; let cur = v;
  for (let step = 0; step < 6; step++) {
    const p = cur.split('.').map(Number); while (p.length < 2) p.push(0);
    const next = [[...p.slice(0, 2), (p[2] || 0) + 1].join('.'), [p[0], p[1] + 1].join('.'), [p[0] + 1, 0].join('.')];
    let hit = '';
    for (const c of next) { const name = pattern.replace('*', c); const r = await fetch(`${base}/${dir}/${encodeURIComponent(name)}`, { method: 'HEAD' }).catch(() => null); if (r && r.ok) { hit = c; found.push(name); break; } }
    if (!hit) break; cur = hit;
  }
  return found;
}
const clean = g => ({ id: g.id, title: String(g.title || '').slice(0, 80), world: String(g.world || '').slice(0, 40), kind: String(g.kind || 'Read').slice(0, 30),
  blurb: String(g.blurb || '').slice(0, 300), art: typeof g.art === 'string' ? g.art : null, unlock: String(g.unlock || ''), needs: String(g.needs || '').slice(0, 60), source: g.source || null });

export async function syncGifts(env, base, gifts, log) {
  if (!Array.isArray(gifts)) return;
  const list = gifts.filter(g => /^[a-z0-9-]{2,40}$/.test(String(g.id || '')) && g.title).map(clean);
  await env.FILES.put('gifts/list', JSON.stringify(list));
  for (const g of list) {
    if (!g.source || !/^[a-z0-9/_.-]+$/i.test(g.source.dir || '') || !g.source.pattern) continue;
    try {
      const re = toRe(g.source.pattern);
      const have = await env.FILES.get(`gift/${g.id}/meta`, 'json');
      let names;
      try { names = (await listDir(base, g.source.dir)).filter(n => re.test(n)); }
      catch (e) { if (!have) throw e; names = [have.file, ...(await probe(base, g.source.dir, g.source.pattern, have.version))]; } // listing refused (GitHub rate limit): look for the next versions by name instead
      const best = names.reduce((a, n) => (!a || newer(verOf(n), verOf(a)) ? n : a), '');
      if (!best) continue;
      if (have && have.file === best) continue;
      const r = await fetch(`${base}/${g.source.dir}/${encodeURIComponent(best)}`);
      if (!r.ok) { log.push(`gift ${g.id}: ${r.status}`); continue; }
      const buf = await r.arrayBuffer(), parts = Math.ceil(buf.byteLength / PART) || 1, stamp = Date.now();
      for (let n = 0; n < parts; n++) await env.FILES.put(`gift/${g.id}/${stamp}/${n}`, buf.slice(n * PART, (n + 1) * PART));
      await env.FILES.put(`gift/${g.id}/meta`, JSON.stringify({ file: best, version: verOf(best), size: buf.byteLength, parts, stamp, type: /\.pdf$/i.test(best) ? 'application/pdf' : 'application/octet-stream', at: stamp }));
      if (have && have.stamp) for (let n = 0; n < have.parts; n++) await env.FILES.delete(`gift/${g.id}/${have.stamp}/${n}`);
      log.push(`gift ${g.id}: ${best}`);
    } catch (e) { log.push(`gift ${g.id}: ${e.message}`); }
  }
}

// VIP and the Moderator have every gift unlocked for now (his 24 Dec: "so i can feel it out"); everyone else earns it.
const EARLY = ['owner', 'admin', 'vip'];
async function unlockedFor(env, userId, roles, g) {
  if (roles.some(r => EARLY.includes(r))) return true;
  if (!g.unlock) return false;
  return !!(await env.DB.prepare('SELECT 1 FROM earned WHERE user_id=? AND achievement_id=?').bind(userId, g.unlock).first());
}

export async function giftsList(env, s, roles, json) {
  const list = (await env.FILES.get('gifts/list', 'json')) || [];
  const out = [];
  for (const g of list) {
    const meta = await env.FILES.get(`gift/${g.id}/meta`, 'json');
    out.push({ id: g.id, title: g.title, world: g.world, kind: g.kind, blurb: g.blurb, art: g.art, needs: g.needs, unlocked: await unlockedFor(env, s.user_id, roles, g),
      ready: !!meta, version: meta ? meta.version : null, updated_at: meta ? meta.at : null, size: meta ? meta.size : null });
  }
  return json({ gifts: out });
}

export async function giftFile(env, s, roles, id, fail) {
  const g = ((await env.FILES.get('gifts/list', 'json')) || []).find(x => x.id === id);
  if (!g) return fail(404, 'no_gift', 'No such gift.');
  if (!(await unlockedFor(env, s.user_id, roles, g))) return fail(403, 'locked', g.needs ? `${g.needs} to unlock this.` : 'Locked.'); // the content never leaves the server while locked
  const meta = await env.FILES.get(`gift/${g.id}/meta`, 'json');
  if (!meta) return fail(404, 'not_ready', 'Not ready yet. Check back soon.');
  const { readable, writable } = new FixedLengthStream(meta.size);
  (async () => { const w = writable.getWriter(); for (let n = 0; n < meta.parts; n++) await w.write(new Uint8Array(await env.FILES.get(`gift/${g.id}/${meta.stamp}/${n}`, 'arrayBuffer'))); await w.close(); })();
  return new Response(readable, { headers: { 'content-type': meta.type, 'content-length': String(meta.size), 'cache-control': 'private, no-store', 'content-disposition': `inline; filename="${meta.file}"` } });
}

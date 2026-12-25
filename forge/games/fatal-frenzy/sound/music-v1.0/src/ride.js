// ride.js <dir of tracks> <outdir> <track> [plan]: plays a track through the real player, offline, and saves what you'd hear
// SET=<dir with score.json and .ogg files> plays the small game files instead
// plan: JSON list of [bar, 'heat'|'frenzy'|'end', value]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const [dir, out, track, planArg] = process.argv.slice(2);
const plan = planArg ? JSON.parse(planArg) : [[16, 'heat', .5], [32, 'heat', 1], ...(track === 'menu' ? [] : [[48, 'frenzy', 1], [56, 'frenzy', 0]]), [track === 'menu' ? 48 : 60, 'end']];
const name = process.argv[6] || track;
(async () => {
  const srv = http.createServer((q, r) => { const f = q.url === '/' ? null : q.url === '/music.js' ? path.join(__dirname, '../music.js') : path.join(process.env.SET || path.join(dir, track), q.url); r.end(f ? fs.readFileSync(f) : '<!DOCTYPE html><script src="/music.js"></script>'); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', e => { console.error('PAGE', e); process.exitCode = 1; });
  await p.goto(`http://localhost:${srv.address().port}/`);
  const b64 = await p.evaluate(async ([track, plan, ext]) => {
    const score = await (await fetch('/score.json')).json(), bar = score[track].beat * 4, end = plan.find(x => x[1] === 'end')[0] * bar + .1;
    const ctx = new OfflineAudioContext(2, Math.ceil((end + 2.5) * 48000), 48000);
    const m = FFMusic(ctx, ctx.destination, score, async n => (await fetch(`/${n}.${ext}`)).arrayBuffer());
    await m.load(track); m.play(track, { when: .1 });
    for (const [b, what, v] of plan) { const t = .1 + b * bar; if (what === 'end') m.stop(2.2, t); else m[what](v, t - bar * .9); }
    const o = await ctx.startRendering(), L = o.getChannelData(0), R = o.getChannelData(1), f = new Float32Array(L.length * 2);
    for (let i = 0; i < L.length; i++) { f[2 * i] = L[i]; f[2 * i + 1] = R[i]; }
    const u = new Uint8Array(f.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(0, u.subarray(i, i + 32768)); return btoa(s);
  }, [track, plan, process.env.SET ? 'ogg' : 'mp3']);
  await b.close(); srv.close();
  const raw = path.join(out, name + '.f32'); fs.writeFileSync(raw, Buffer.from(b64, 'base64'));
  require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', raw, '-c:a', 'pcm_s16le', path.join(out, name + '.wav')]);
  fs.unlinkSync(raw);
})();

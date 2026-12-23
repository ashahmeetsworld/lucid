// Catalyst screens (Lucid platform) · v0.2
// Open platform -> Sign in -> Library -> Game -> Play.
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
const WEB = !!window.LUCID_WEB;
const S = { boot: null, user: null, view: 'library', game: null, games: [], online: true, downloads: { queue: [], installed: {} }, authTab: 'signin' };

async function call(name, ...args) {
  const r = await window.lucid.call(name, ...args);
  if (!r.ok) { const e = new Error(r.error); e.code = r.code; e.status = r.status; throw e; }
  return r.data;
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').append(t); setTimeout(() => t.remove(), 4200); }

// ---------- formatting ----------
const mb = b => b ? (b / 1048576).toFixed(b > 104857600 ? 0 : 1) + ' MB' : '—';
function ago(t) {
  if (!t) return 'Never';
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'Just now';
  if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 86400) return Math.round(s / 3600) + ' h ago';
  const d = new Date(t); return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' });
}
const hrs = s => !s ? '0 h' : s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min' : (s / 3600).toFixed(1) + ' h';
const initial = u => esc(((u && (u.display_name || u.handle)) || '?').slice(0, 1).toUpperCase());

function syncView(g) {
  const s = g.sync || {};
  if (g.status === 'in-development') return { dot: '', orb: 'off', text: 'Not playable yet', long: 'This world is still being built.' };
  if (S.boot && S.boot.settings && S.boot.settings.cloudSaves === false) return { dot: '', orb: 'off', text: 'Cloud saves off', long: 'Cloud saves are switched off on this computer (Account).' };
  switch (s.status) {
    case 'checking': return { dot: 'busy', orb: '', text: 'Checking cloud', long: 'Checking the cloud for your newest save.' };
    case 'uploading': return { dot: 'busy', orb: '', text: 'Uploading save', long: 'Uploading your progress.' };
    case 'conflict': return { dot: 'warn', orb: 'warn', text: 'Pick a save', long: 'Two computers played since the last sync. You choose which save to keep next time you press Play. Nothing is lost.' };
    case 'offline': return { dot: 'warn', orb: 'warn', text: s.pending ? 'Waiting to upload' : 'Offline', long: s.lastError || 'Offline.' };
    case 'error': return { dot: 'bad', orb: 'warn', text: 'Sync problem', long: s.lastError || 'Sync problem.' };
    case 'pending': return { dot: 'busy', orb: '', text: 'Saving soon', long: 'New progress on this computer. It uploads within a minute.' };
  }
  if (g.cloud_save || s.syncedVersion) return { dot: 'ok', orb: '', text: 'Cloud save up to date', long: g.cloud_save ? `Save ${g.cloud_save.version} from ${g.cloud_save.device_name}, ${ago(g.cloud_save.created_at)}.` : 'Up to date.' };
  return { dot: 'ok', orb: '', text: 'Ready for cloud saves', long: 'No save yet. Your first save uploads automatically.' };
}

// ---------- icons ----------
const I = {
  lib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v12m0 0-5-5m5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 5l-7 7 7 7"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18Z"/></svg>',
};

// ---------- shell ----------
let lastShell = { key: null, html: null };
function shell(inner) {
  // Background events (sync, downloads, library refresh) re-render often. Repainting the same screen made it twitch:
  // skip identical renders, and only play the entry animation when the view actually changes.
  const key = S.view + ':' + (S.view === 'game' ? S.game : '');
  if (key === lastShell.key) { if (inner === lastShell.html && $('#main')) return false; inner = inner.replace(/ fade-in\b/g, ''); }
  lastShell = { key, html: inner };
  const scroll = $('#main') ? $('#main').scrollTop : 0;
  const active = S.downloads.queue.filter(j => ['queued', 'downloading', 'verifying'].includes(j.state)).length;
  app.innerHTML = `<div class="shell">
    <aside class="rail">
      <div class="mark">LUC<span class="beam"></span>D</div>
      <button class="nav ${S.view === 'library' || S.view === 'game' ? 'on' : ''}" data-go="library" title="Library">${I.lib}</button><div class="nav-label">Library</div>
      <button class="nav ${S.view === 'downloads' ? 'on' : ''}" data-go="downloads" title="Downloads">${I.dl}${active ? `<span class="count">${active}</span>` : ''}</button><div class="nav-label">Downloads</div>
      ${window.CATALYST ? window.CATALYST.nav() : ''}
      <div class="grow"></div>
      <button class="me-dot" data-go="account" title="Account">${initial(S.user)}</button>
    </aside>
    <main class="main" id="main">${inner}</main></div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  if (key === lastShell.key && scroll) $('#main').scrollTop = scroll;
  return true;
}
function go(view, game) { S.view = view; if (game) S.game = game; render(); const m = $('#main'); if (m) m.scrollTop = 0; }

// ---------- auth ----------
// Sign-in screen (his 21 Dec): one Lucid ID gate, high-tech and secure but open. Log in = the vault, centred in front of the orb;
// sign up = the orb takes the stage on the left (it's your arrival). Subtle VHS from Lucid's 2am post; the CRT powers on once.
const AUTH_KEYS = `<div class="a2-keys mono"><span><i class="kc">Enter</i>Continue</span><span><i class="kc">Tab</i>Next</span><span><i class="kc">F</i>Full screen</span></div>`;
function authShell() {
  if ($('#a2')) return $('#a2');
  const wave = [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M0 ${230 + i * 6} C 300 ${120 + i * 14}, 560 ${330 - i * 10}, 820 ${220 + i * 5} S 1350 ${110 + i * 16}, 1600 ${210 + i * 7}" stroke="url(#a2w)" stroke-width="${i == 3 ? 1.6 : .7}" opacity="${(1 - Math.abs(i - 3) * .22).toFixed(2)}"/>`).join('');
  const cols = ['#7CF7FF', '#8F7BFF', '#FF6BD6', '#9BFF9B'];
  const blocks = Array.from({ length: 9 }, (_, i) => `<div class="a2-blk" style="--x:${(i * 37 + 11) % 92}%;--y:${(i * 53 + 7) % 90}%;--w:${18 + (i * 29) % 70}px;--h:${3 + (i * 7) % 9}px;--c:${cols[i % 4]};--t:${5 + (i * 3) % 7}s;--d:${(i * 1.3).toFixed(1)}s"></div>`).join('');
  app.innerHTML = `<div class="a2" id="a2">
    <svg class="a2-wave" viewBox="0 0 1600 400" preserveAspectRatio="none" fill="none"><defs><linearGradient id="a2w" x1="0" x2="1"><stop offset="0" stop-color="#7CF7FF" stop-opacity="0"/><stop offset=".3" stop-color="#7CF7FF"/><stop offset=".6" stop-color="#8F7BFF"/><stop offset="1" stop-color="#FF6BD6" stop-opacity="0"/></linearGradient></defs>${wave}</svg>
    <div class="a2-orb"><div class="a2-core"></div><div class="a2-ring"></div></div><div class="a2-divide"></div>${blocks}
    <div class="a2-bar"><div class="mark">LUC<span class="beam"></span>D</div><span class="mono">Lucid ID · <b>Secure connection</b></span></div>
    <div class="a2-stage"><div class="a2-vault" id="a2v"></div></div>
    <div class="a2-tag mono">Watch · Play · Use<br>${esc(S.boot.device.name)}</div>
    ${AUTH_KEYS}<div class="a2-foot mono">Encrypted in transit · Backed up nightly · Never sold</div>
    <div class="a2-grain"></div><div class="a2-roll"></div><div class="a2-scan"></div><div class="a2-vig"></div></div>`;
  return $('#a2');
}
// Sign-up is paused until launch (his 23 Dec): the server says whether it's open; until it answers, it counts as closed
S.signup = false;
if (WEB) fetch('/health').then(r => r.json()).then(j => { S.signup = j.signup === true; if (S.signup && S.authTab === 'create' && !S.user) renderAuth('create'); }).catch(() => {});
function renderAuth(mode = S.authTab, msg = '') {
  S.authTab = mode; lastShell = { key: null, html: null };
  const lockLine = `<div class="a2-lock"><svg width="12" height="14" viewBox="0 0 12 14"><rect x="1" y="6" width="10" height="7.5" rx="1.5"/><path d="M3.3 6V4.2a2.7 2.7 0 0 1 5.4 0V6"/></svg><span><b>Your password never leaves this device.</b> It is scrambled here before anything is sent.</span></div>`;
  const doors = window.CATALYST && mode !== 'recover' ? window.CATALYST.doorsHtml() : '';
  const forms = {
    signin: `<h1>Sign in to Catalyst</h1><p class="a2-sub">One Lucid ID for every world.</p>${doors}
      <label class="a2-f"><span class="mono">Email</span><input id="f-email" type="email" autocomplete="username" autofocus></label>
      <label class="a2-f"><span class="mono">Password</span><input id="f-pass" type="password" autocomplete="current-password"></label>
      <div class="err" id="err">${esc(msg)}</div>
      <button class="a2-go" id="go">Sign in</button>${lockLine}
      <p class="a2-new"><button class="link" data-tab="recover">Forgot password?</button> · New here? <button class="link a2-cy" data-tab="create">${S.signup ? 'Create your Lucid ID' : 'Lucid IDs coming soon'}</button></p>`,
    closed: `<h1>Lucid IDs open soon</h1><p class="a2-sub">New sign-ups are paused while we get everything ready for you. Already have a Lucid ID? Sign in as usual.</p>
      <button class="a2-go a2-locked" disabled><svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><rect x="1" y="6" width="10" height="7.5" rx="1.5"/><path d="M3.3 6V4.2a2.7 2.7 0 0 1 5.4 0V6"/></svg> Coming soon</button>
      <p class="a2-new">Have a Lucid ID? <button class="link a2-cy" data-tab="signin">Sign in</button></p>`,
    create: `<h1>Create your Lucid ID</h1><p class="a2-sub">One account for Catalyst and every world. Your library, saves and trophies follow you anywhere.</p>${doors}
      <label class="a2-f"><span class="mono">Email</span><input id="f-email" type="email" autocomplete="email" autofocus></label>
      <label class="a2-f"><span class="mono">Player name</span><input id="f-handle" autocomplete="nickname" maxlength="24"></label>
      <label class="a2-f"><span class="mono">Password (10+ characters)</span><input id="f-pass" type="password" autocomplete="new-password"></label>
      <div class="err" id="err">${esc(msg)}</div>
      <button class="a2-go" id="go">Create Lucid ID</button>${lockLine}
      <p class="a2-new">Have a Lucid ID? <button class="link a2-cy" data-tab="signin">Sign in</button></p>`,
    recover: `<h1>Reset your password</h1><p class="a2-sub">Use the recovery code you saved when you made your Lucid ID.</p>
      <label class="a2-f"><span class="mono">Email</span><input id="f-email" type="email" autofocus></label>
      <label class="a2-f"><span class="mono">Recovery code</span><input id="f-code" placeholder="XXXX-XXXX-XXXX-XXXX"></label>
      <label class="a2-f"><span class="mono">New password (10+ characters)</span><input id="f-pass" type="password" autocomplete="new-password"></label>
      <div class="err" id="err">${esc(msg)}</div>
      <button class="a2-go" id="go">Reset and sign in</button>
      <p class="a2-new"><button class="link a2-cy" data-tab="signin">Back to sign in</button></p>`,
  };
  const shell = authShell();
  shell.classList.toggle('split', mode === 'create');
  const v = $('#a2v'); v.innerHTML = forms[mode === 'create' && !S.signup ? 'closed' : mode]; v.classList.remove('swap'); void v.offsetWidth; v.classList.add('swap');
  const f = v.querySelector('[autofocus]'); if (f) setTimeout(() => f.focus(), 30);
  if (window.CATALYST) window.CATALYST.wireDoors();
  v.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => renderAuth(b.dataset.tab));
  const submit = async () => {
    const val = id => ($('#' + id) || {}).value || '';
    const btn = $('#go'); btn.disabled = true; $('#err').textContent = '';
    try {
      if (mode === 'signin') { const r = await call('login', { email: val('f-email'), password: val('f-pass') }); S.user = r.user; await enter(); }
      else if (mode === 'create') { const r = await call('register', { email: val('f-email'), handle: val('f-handle'), password: val('f-pass') }); S.user = r.user; showCode(r.recovery_code, 'Lucid ID made.'); }
      else { const r = await call('recover', { email: val('f-email'), recovery_code: val('f-code'), new_password: val('f-pass') }); S.user = r.user; showCode(r.recovery_code, 'Password reset. Your old recovery code no longer works.'); }
    } catch (e) { $('#err').textContent = e.code === 'offline' ? 'No connection. Check your internet and try again.' : e.message; btn.disabled = false; }
  };
  $('#go').onclick = submit;
  v.querySelectorAll('input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') submit(); });
}
function showCode(code, lead) {
  $('#a2v').innerHTML = `<h1>Save your recovery code</h1><p class="a2-sub">${esc(lead)} This code is the only way back in if you forget your password. Keep it somewhere safe. It won't be shown again.</p>
    <div class="code-box" id="code">${esc(code)}</div>
    <div class="row"><button class="btn btn-line" id="copy">Copy code</button><button class="btn btn-light" id="cont">I've saved it</button></div>`;
  $('#copy').onclick = () => { navigator.clipboard.writeText(code); toast('Recovery code copied.'); };
  $('#cont').onclick = () => enter();
}

// ---------- library ----------
// art loops play as muted video over the still (his 23 Dec crash fix: big animated WebPs froze weaker computers)
const artVid = url => url ? `<video class="art-vid" src="${url}" muted autoplay loop playsinline preload="auto" aria-hidden="true" disablepictureinpicture></video>` : '';
function heroBlock(g, { detail = false } = {}) {
  const sv = syncView(g);
  const art = g.artUrl && g.artUrl.hero ? `style="background-image:url('${g.artUrl.hero}')"` : '';
  return `<section class="hero"><div class="hero-art" ${art}>${artVid(g.artUrl && g.artUrl.hero_video)}</div><div class="orb"></div>
    <div class="hero-body fade-in">
      <div class="ticket"><b>${esc(g.ticket)}</b><span>${esc(g.genre)}</span></div>
      <h1>${esc(g.title)}</h1>
      <p>${esc(detail ? g.tagline : g.tagline)}</p>
      <div class="hero-actions">${primaryAction(g, true)}${window.CATALYST && window.CATALYST.wishBtn ? window.CATALYST.wishBtn(g) : ''}${detail ? '' : `<button class="btn btn-line" data-open="${g.id}">Game page</button>`}<span class="chip"><span class="dot ${sv.dot}"></span>${esc(sv.text)}</span></div>
      <div class="hero-meta">
        <div class="stat"><div class="k">Last played</div><div class="v">${esc(ago(g.last_played))}</div></div>
        <div class="stat"><div class="k">Version</div><div class="v">${esc(g.installed ? 'v' + g.installed.version : g.build ? 'v' + g.build.version : '—')}</div></div>
        <div class="stat"><div class="k">Played</div><div class="v">${esc(hrs(g.play_seconds))}</div></div>
      </div></div></section>`;
}
function job(g) { return S.downloads.queue.find(j => j.game === g.id && ['queued', 'downloading', 'verifying', 'failed'].includes(j.state)); }
function primaryAction(g, big) {
  const cls = 'btn btn-light' + (big ? ' btn-big' : '');
  if (g.status === 'in-development' || !g.build) return `<button class="${cls}" disabled>In development</button>`;
  if (g.running) return `<button class="${cls}" disabled>Playing now</button>`;
  const j = job(g);
  if (j && j.state === 'failed') return `<button class="${cls}" data-retry="${g.id}">Retry download</button>`;
  if (j) return `<button class="${cls}" data-go="downloads">${j.state === 'verifying' ? 'Checking files' : Math.round(100 * j.received / (j.size || 1)) + (WEB ? '% · Loading' : '% · Downloading')}</button>`;
  // Browser: one tap. Play fetches the game (or its update) into this browser, then starts it.
  if (WEB && (!g.installed || g.update)) return `<button class="${cls}" data-playnew="${g.id}">${I.play} Play${g.installed ? ' v' + esc(g.build.version) : ''} · ${mb(g.build.size)}</button>`;
  if (!g.installed) return `<button class="${cls}" data-install="${g.id}">${I.dl} ${WEB ? 'Download' : 'Install'} · ${mb(g.build.size)}</button>`;
  if (g.update) return `<button class="${cls}" data-install="${g.id}">Update to v${esc(g.build.version)}</button>`;
  return `<button class="${cls}" data-play="${g.id}">${I.play} Play</button>`;
}
function renderLibrary() {
  if (!S.games.length) { shell(`<div class="page"><h1 class="page-title">Library</h1><p class="empty">No games on this account yet.</p></div>`); return; }
  const recent = [...S.games].filter(g => g.status !== 'in-development').sort((a, b) => (b.last_played || 0) - (a.last_played || 0))[0] || S.games[0];
  if (!S.featured || !S.games.some(g => g.id === S.featured)) S.featured = recent.id;
  const featured = S.games.find(g => g.id === S.featured);
  const notes = [];
  if (!S.online) notes.push(`<div class="notice"><span class="dot warn"></span><span class="grow"><b>Offline.</b> Installed games still play. Saves upload when you're back online.</span></div>`);
  for (const g of S.games) {
    if (g.update && !job(g)) notes.push(`<div class="notice"><span class="dot busy"></span><span class="grow"><b>${esc(g.title)} v${esc(g.build.version)}</b> is ready.</span><button class="btn btn-quiet" data-install="${g.id}">Update</button></div>`);
    if (g.sync && g.sync.status === 'conflict') notes.push(`<div class="notice"><span class="dot warn"></span><span class="grow"><b>${esc(g.title)}:</b> two computers played since the last sync. Press Play to choose which save to keep.</span></div>`);
  }
  const tiles = S.games.map(g => {
    const sv = syncView(g);
    const st = g.status === 'in-development' ? 'In development' : job(g) ? 'Downloading' : g.installed ? (g.update ? 'Update ready' : (WEB ? 'Ready · v' : 'Installed · v') + g.installed.version) : (WEB ? 'Play in browser' : 'Not installed');
    const art = g.artUrl && g.artUrl.cover ? `style="background-image:url('${g.artUrl.cover}')"` : '';
    return `<button class="tile ${g.status === 'in-development' ? 'dev' : ''}" data-open="${g.id}">
      <div class="tile-art" ${art}>${artVid(g.artUrl && g.artUrl.cover_video)}<span class="tile-ticket">${esc(g.ticket)}</span><span class="tile-name">${esc(g.title)}</span></div>
      <div class="tile-foot"><span>${esc(st)}</span><span class="dot ${sv.dot}" title="${esc(sv.text)}"></span></div></button>`;
  }).join('');
  const drawn = shell(`${heroBlock(featured)}<div class="lib-wrap">${notes.length ? `<div class="notices">${notes.join('')}</div>` : ''}
    <div class="section-head"><h2>Your library</h2><span class="mono dim">${S.games.length} ${S.games.length === 1 ? 'world' : 'worlds'}</span></div>
    <div class="tiles">${tiles}</div></div>`);
  if (drawn === false) return;
  wire();
  app.querySelectorAll('.tile[data-open]').forEach(el => {
    el.onmouseenter = el.onfocus = () => { S.hovering = true; feature(el.dataset.open); };
    el.onmouseleave = el.onblur = () => { S.hovering = false; S.slideAt = Date.now(); };
  });
}
// Banner follows the game you hover; with nothing hovered it slides through the library on its own.
function feature(id) {
  if (S.view !== 'library' || S.featured === id) return;
  const g = S.games.find(x => x.id === id), h = $('.hero');
  if (!g || !h) return;
  S.featured = id; S.slideAt = Date.now();
  h.insertAdjacentHTML('afterend', heroBlock(g).replace('class="hero"', 'class="hero swap"').replace(' fade-in', ''));
  h.remove();
  lastShell.html = null; // next background render redraws quietly (no animation) with this banner
  wire();
}
setInterval(() => {
  if (S.view !== 'library' || S.hovering || document.hidden || $('#modal').innerHTML || S.games.length < 2) return;
  if (Date.now() - (S.slideAt || 0) < 7000) return;
  const i = S.games.findIndex(g => g.id === S.featured);
  feature(S.games[(i + 1) % S.games.length].id);
}, 1000);

// ---------- game page ----------
function renderGame() {
  const g = S.games.find(x => x.id === S.game);
  if (!g) return go('library');
  const sv = syncView(g); const s = g.sync || {};
  const cs = g.cloud_save;
  shell(`<div class="detail">
    <button class="btn btn-quiet back" data-go="library">${I.back} Library</button>
    ${heroBlock(g, { detail: true })}
    <div class="detail-grid">
      <div>
        <p class="desc">${esc(g.description)}</p>
        <div class="facts">
          <div class="fact"><div class="k">${WEB ? 'In this browser' : 'Installed'}</div><div class="v">${g.installed ? 'v' + esc(g.installed.version) : 'Not yet'}</div></div>
          <div class="fact"><div class="k">Latest</div><div class="v">${g.build ? 'v' + esc(g.build.version) : '—'}</div></div>
          <div class="fact"><div class="k">Size</div><div class="v">${g.build ? mb(g.build.size) : '—'}</div></div>
          <div class="fact"><div class="k">Released</div><div class="v">${g.build ? esc(ago(g.build.released_at)) : '—'}</div></div>
          <div class="fact"><div class="k">Last played</div><div class="v">${esc(ago(g.last_played))}</div></div>
          <div class="fact"><div class="k">Time played</div><div class="v">${esc(hrs(g.play_seconds))}</div></div>
        </div>
        ${g.build && g.build.notes ? `<div class="panel" style="margin-top:var(--s4)"><h3>What's new in v${esc(g.build.version)}</h3><p>${esc(g.build.notes)}</p></div>` : ''}
      </div>
      <div>
        <div class="panel"><div class="sync-card"><div class="sync-orb ${sv.orb}"></div><div>
          <h3>${esc(sv.text)}</h3><p>${esc(sv.long)}</p>
          ${cs ? `<p class="mono dim" style="margin-top:var(--s3)">Cloud · save ${cs.version} · ${esc(cs.device_name)} · ${esc(ago(cs.created_at))}</p>` : ''}
          ${s.hasLocal ? `<p class="mono dim">This computer · ${esc(ago(s.localAt))}${s.pending ? ' · not uploaded yet' : ''}</p>` : ''}
          <div class="row" style="margin-top:var(--s4)">
            ${s.pending && s.status !== 'conflict' ? `<button class="btn btn-quiet" data-sync="${g.id}">Upload now</button>` : ''}
            ${s.backups && !WEB ? `<button class="btn btn-quiet" data-backups="${g.id}">Local backups (${s.backups})</button>` : ''}${s.backups && WEB ? `<span class="mono dim">${s.backups} backups kept in this browser</span>` : ''}
          </div></div></div></div>
        <div class="panel"><h3>Manage</h3>
          <p>${g.installed ? (WEB ? 'Kept in this browser, so it also plays offline.' : `Installed in <span class="mono">${esc(g.installed.dir)}</span>`) : (WEB ? 'Press Play to load it. It then stays in this browser, so it also plays offline.' : 'Not installed on this computer.')}</p>
          <div class="row" style="margin-top:var(--s4)">
            ${g.installed ? `<button class="btn btn-quiet btn-danger" data-uninstall="${g.id}">${WEB ? 'Remove download' : 'Uninstall'}</button>` : ''}
            ${g.update ? `<button class="btn btn-quiet" data-install="${g.id}">Update</button>` : ''}
          </div>
          <p class="dim" style="margin-top:var(--s3)">${WEB ? 'Removing the download keeps your saves, here and in the cloud.' : 'Uninstalling keeps your saves, here and in the cloud.'}</p></div>
      </div></div></div>`);
  wire();
}

// ---------- downloads ----------
function renderDownloads() {
  const art = id => { const g = S.games.find(x => x.id === id); return g && g.artUrl && g.artUrl.cover ? `style="background-image:url('${g.artUrl.cover}')"` : ''; };
  const words = { queued: 'Waiting', downloading: 'Downloading', verifying: 'Checking files', done: WEB ? 'Ready to play' : 'Installed', failed: 'Failed', cancelled: 'Cancelled' };
  const q = S.downloads.queue.map(j => `<div class="dl"><div class="dl-art" ${art(j.game)}></div><div>
      <div class="dl-name">${esc(j.title)} <span class="mono dim">v${esc(j.version)} · ${j.kind === 'update' ? 'Update' : 'Install'}</span></div>
      <div class="bar"><i style="width:${Math.round(100 * (j.received || 0) / (j.size || 1))}%"></i></div>
      <div class="mono dim">${words[j.state] || j.state} · ${mb(j.received)} of ${mb(j.size)}${j.error ? ' · ' + esc(j.error) : ''}</div></div>
      <div class="row">${['queued', 'downloading'].includes(j.state) ? `<button class="btn btn-quiet" data-cancel="${j.game}">Cancel</button>` : ''}${j.state === 'failed' ? `<button class="btn btn-quiet" data-retry="${j.game}">Retry</button>` : ''}</div></div>`).join('');
  const inst = Object.entries(S.downloads.installed).map(([id, it]) => { const g = S.games.find(x => x.id === id);
    return `<div class="dl"><div class="dl-art" ${art(id)}></div><div><div class="dl-name">${esc(g ? g.title : id)}</div>
      <div class="mono dim">v${esc(it.version)} · ${mb(it.size)}${WEB ? '' : ' · ' + esc(it.dir)}</div>${g && g.update ? `<div class="mono" style="color:var(--cyan)">v${esc(g.build.version)} available</div>` : ''}</div>
      <div class="row">${g && g.update ? `<button class="btn btn-quiet" data-install="${id}">Update</button>` : ''}<button class="btn btn-quiet btn-danger" data-uninstall="${id}">${WEB ? 'Remove' : 'Uninstall'}</button></div></div>`; }).join('');
  shell(`<div class="page fade-in"><h1 class="page-title">Downloads</h1><p class="page-sub">${WEB ? 'Games and updates downloaded to this browser.' : 'Installs and updates on this computer.'}</p>
    <div class="section-head"><h2>Queue</h2>${S.downloads.queue.some(j => ['done', 'cancelled'].includes(j.state)) ? '<button class="btn btn-quiet" id="clear">Clear finished</button>' : ''}</div>
    ${q || '<p class="empty">Nothing downloading.</p>'}
    <div class="section"><div class="section-head"><h2>${WEB ? 'In this browser' : 'Installed'}</h2></div>${inst || `<p class="empty">${WEB ? 'No games downloaded to this browser yet.' : 'No games installed on this computer yet.'}</p>`}</div></div>`);
  const c = $('#clear'); if (c) c.onclick = async () => { S.downloads = await call('clearDownloads'); render(); };
  wire();
}

// ---------- account ----------
async function renderAccount() {
  shell(`<div class="page"><h1 class="page-title">Account</h1><p class="page-sub">Loading…</p></div>`);
  const [dv, st, set, extra] = await Promise.all([call('devices').catch(() => ({ devices: [] })), call('storage'), call('settings'), window.CATALYST ? window.CATALYST.accountPanels().catch(() => ({})) : {}]);
  const u = S.user || {};
  const devs = dv.devices.map(d => `<div class="list-row"><span><b>${esc(d.name)}</b> <span class="mono dim">${esc(d.platform)} · ${d.this_device ? 'this computer' : 'seen ' + esc(ago(d.last_seen))}</span></span>
    ${d.this_device ? '<span class="chip"><span class="dot ok"></span>Here</span>' : d.signed_in ? `<button class="btn btn-quiet" data-signout="${esc(d.id)}">Sign out</button>` : '<span class="mono dim">Signed out</span>'}</div>`).join('');
  const saves = S.games.filter(g => g.status !== 'in-development').map(g => `<div class="list-row"><span>${esc(g.title)}</span><span class="mono dim">${g.cloud_save ? 'Save ' + g.cloud_save.version + ' · ' + mb(g.cloud_save.size) + ' · ' + esc(ago(g.cloud_save.created_at)) : 'No cloud save yet'}</span></div>`).join('');
  shell(`<div class="page fade-in"><h1 class="page-title">Account</h1><p class="page-sub">One account across every computer.</p>
    <div class="acct-grid">
      <div class="panel"><div class="profile"><div class="me-dot">${initial(u)}</div><div><div class="name">${esc(u.display_name)}</div><div class="mono dim">@${esc(u.handle)} · ${esc(u.email)}</div></div></div>
        <label class="field" style="margin-top:var(--s5)"><span>Display name</span><input id="f-name" value="${esc(u.display_name)}" maxlength="40"></label>
        <button class="btn btn-quiet" id="save-name">Save name</button></div>
      <div class="panel"><h3>Computers</h3>${devs || '<p>None yet.</p>'}</div>
      <div class="panel"><h3>Cloud saves</h3>
        <div class="list-row"><span>Sync saves ${WEB ? 'in this browser' : 'on this computer'}</span><button class="switch ${set.cloudSaves !== false ? 'on' : ''}" id="sw-cloud" aria-label="Cloud saves"></button></div>
        ${saves}</div>
      <div class="panel"><h3>Storage</h3><div class="row" style="gap:var(--s6);margin-bottom:var(--s4)"><div><div class="big-num">${mb(st.installed).replace(' MB', '')}</div><div class="mono dim">MB of games installed</div></div></div>
        ${WEB ? `<div class="list-row"><span class="mono dim">Games are kept in this browser${st.quota ? ' · ' + mb(st.quota - st.usage) + ' free' : ''}</span></div>` : `<div class="list-row"><span class="mono dim">${esc(st.installDir)}</span><button class="btn btn-quiet" id="pick-dir">Change folder</button></div>`}
        <div class="list-row"><span>Install updates automatically</span><button class="switch ${set.autoUpdate !== false ? 'on' : ''}" id="sw-auto" aria-label="Auto update"></button></div></div>
      <div class="panel"><h3>Security</h3>
        <label class="field"><span>Current password</span><input id="f-cur" type="password"></label>
        <label class="field"><span>New password (10+ characters)</span><input id="f-new" type="password"></label>
        <div class="err" id="pw-err"></div>
        <div class="row"><button class="btn btn-quiet" id="save-pw">Change password</button></div>
        <p class="dim" style="margin-top:var(--s3)">Changing it signs out your other computers. Forgot it? Use your recovery code on the sign-in screen.</p></div>
      ${extra.html || ''}
      <div class="panel"><h3>Sign out</h3><p>Your games stay ${WEB ? 'downloaded' : 'installed'} and your saves stay in the cloud.</p><div class="row" style="margin-top:var(--s4)"><button class="btn btn-line" id="signout">Sign out</button></div>
        <p class="mono dim" style="margin-top:var(--s4)">Lucid v${esc(S.boot.version)} · ${esc(S.boot.device.name)}</p></div>
    </div></div>`);
  $('#save-name').onclick = async () => { try { const r = await call('updateMe', { display_name: $('#f-name').value }); S.user = r.user; toast('Name saved.'); renderAccount(); } catch (e) { toast(e.message); } };
  $('#save-pw').onclick = async () => { try { await call('changePassword', { current_password: $('#f-cur').value, new_password: $('#f-new').value }); toast('Password changed.'); renderAccount(); } catch (e) { $('#pw-err').textContent = e.message; } };
  $('#signout').onclick = async () => { await call('logout'); S.user = null; S.games = []; renderAuth('signin'); };
  if ($('#pick-dir')) $('#pick-dir').onclick = async () => { S.boot.settings = await call('chooseInstallDir'); renderAccount(); };
  $('#sw-cloud').onclick = async () => { S.boot.settings = await call('setSettings', { cloudSaves: set.cloudSaves === false }); renderAccount(); };
  $('#sw-auto').onclick = async () => { S.boot.settings = await call('setSettings', { autoUpdate: set.autoUpdate === false }); renderAccount(); };
  app.querySelectorAll('[data-signout]').forEach(b => b.onclick = async () => { await call('signOutDevice', b.dataset.signout); toast('Signed out that computer.'); renderAccount(); });
  if (extra.wire) extra.wire();
}

// ---------- actions ----------
function wire() {
  const on = (attr, fn) => app.querySelectorAll(`[data-${attr}]`).forEach(b => b.onclick = e => { e.stopPropagation(); fn(b.dataset[attr], b); });
  on('open', id => go('game', id));
  on('install', async id => { S.downloads = await call('install', id).catch(e => (toast(e.message), S.downloads)); render(); });
  on('retry', async id => { S.downloads = await call('retry', id); render(); });
  on('cancel', async id => { S.downloads = await call('cancel', id); render(); });
  on('uninstall', async id => { try { S.downloads = await call('uninstall', id); toast(WEB ? 'Removed. Your saves are kept.' : 'Uninstalled. Your saves are kept.'); await refresh(); } catch (e) { toast(e.message); } });
  on('play', id => play(id));
  on('playnew', async id => { S.playAfter = id; S.downloads = await call('install', id).catch(e => (S.playAfter = null, toast(e.message), S.downloads)); render(); });
  on('sync', async id => { await call('syncNow', id); await refresh(); });
  on('backups', id => call('openBackups', id));
  app.querySelectorAll('[data-go]').forEach(b => { if (!b.closest('.rail')) b.onclick = () => go(b.dataset.go); });
}
async function play(id, choice) {
  const g = S.games.find(x => x.id === id);
  toast(choice ? 'Loading the save you picked…' : `Checking your cloud save for ${g.title}…`);
  try {
    const r = await call('play', id, choice);
    if (r.ask) return askConflict(g, r.ask);
    if (r.status === 'offline') toast('Offline: playing the save on this computer. It uploads when you are back online.');
    await refresh();
  } catch (e) { toast(e.message); }
}
function askConflict(g, a) {
  $('#modal').innerHTML = `<div class="dialog fade-in"><h2>Which save do you want to play?</h2>
    <p>${esc(g.title)} was played on another computer and on this one since they last synced. Pick one to continue. The other is kept as a backup, so nothing is lost.</p>
    <div class="choices">
      <button class="choice" data-pick="local"><div class="k">This computer</div><div class="v">${esc(a.local.device)}</div><div class="s">Saved ${esc(ago(a.local.at))}</div></button>
      <button class="choice" data-pick="cloud"><div class="k">Cloud</div><div class="v">${esc(a.cloud.device_name)}</div><div class="s">Save ${a.cloud.version} · ${esc(ago(a.cloud.created_at))}</div></button>
    </div><div class="row" style="margin-top:var(--s5)"><button class="btn btn-quiet" id="later">Not now</button></div></div>`;
  $('#modal').querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { $('#modal').innerHTML = ''; play(g.id, b.dataset.pick); });
  $('#later').onclick = () => { $('#modal').innerHTML = ''; refresh(); };
}

// ---------- data ----------
async function refresh() {
  try { const r = await call('library'); S.games = r.games; S.online = r.online; } catch (e) { if (e.status === 401) return; toast(e.message); }
  S.downloads = await call('downloads');
  render();
  const g = S.playAfter && S.games.find(x => x.id === S.playAfter);
  if (g && g.installed && !g.update && !job(g)) { S.playAfter = null; play(g.id); }
  else if (g && S.downloads.queue.some(j => j.game === g.id && ['failed', 'cancelled'].includes(j.state))) S.playAfter = null;
}
function render() {
  if (!S.user) return renderAuth();
  if (window.CATALYST && window.CATALYST.views[S.view]) return window.CATALYST.views[S.view]();
  if (S.view === 'game') return renderGame();
  if (S.view === 'downloads') return renderDownloads();
  if (S.view === 'account') return renderAccount();
  return renderLibrary();
}
async function enter() { S.view = 'library'; await refresh(); if (window.CATALYST) window.CATALYST.entered(); }

let pend = null; const soon = () => { clearTimeout(pend); pend = setTimeout(() => { if (S.view !== 'account' && !$('#modal').innerHTML) render(); }, 120); };
window.lucid.on('downloads', d => { S.downloads = d; soon(); });
window.lucid.on('installed', () => refresh());
window.lucid.on('running', d => { const g = S.games.find(x => x.id === d.game); if (g) g.running = d.running; soon(); });
window.lucid.on('sync', d => { const g = S.games.find(x => x.id === d.game); if (g) g.sync = d; soon(); });
window.lucid.on('library-changed', () => refresh());
window.lucid.on('notice', d => toast(d.text));
window.lucid.on('signed-out', () => { S.user = null; renderAuth('signin', 'You were signed out. Please sign in again.'); });

(async () => {
  if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r)); // extras (catalyst.js) load first
  S.boot = await call('boot');
  if (window.CATALYST) await window.CATALYST.boot();
  document.documentElement.dataset.platform = S.boot.platform;
  if (S.boot.signedIn) { S.user = S.boot.user; try { const r = await call('me'); S.user = r.user; } catch (e) { if (e.status === 401) S.user = null; } }
  // From the Lucid site's sign-up (his 21 Dec): #create=<email> opens Create your Lucid ID with the email filled in.
  // It rides in the #fragment, which browsers never send to a server, and is wiped from the address bar at once.
  // Link from the site: /?from=lucid&signup=1#email=<encoded email> (agreed with the Lucid site thread); #create=<email> also works.
  const qs = new URLSearchParams(location.search), su = qs.get('signup') === '1';
  const hm = /^#(?:create|email)(?:=(.*))?$/.exec(location.hash || '') || (su ? [] : null); let pre = '';
  if (hm) { try { pre = decodeURIComponent(hm[1] || '').slice(0, 254); } catch {} qs.delete('signup'); history.replaceState(null, '', location.pathname + (qs.toString() ? '?' + qs : '')); }
  if (S.user) await enter();
  else if (hm) { renderAuth('create'); const e = $('#f-email'); if (e && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pre)) { e.value = pre; const h = $('#f-handle'); if (h) setTimeout(() => h.focus(), 60); } }
  else renderAuth('signin');
})();

// F = full screen on the platform's own screens too (his rule, 12 Dec 2026). Never while typing; inside a game the player handles F.
document.addEventListener('keydown', e => {
  if (e.code !== 'KeyF' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  const el = document.activeElement;
  if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
  if (document.querySelector('.player')) return;
  e.preventDefault();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
});

// Full screen button, top right, like the one in-game (his ask, 12 Dec 2026). Browser only; hidden where full screen isn't allowed (e.g. iPhone).
if (WEB && document.fullscreenEnabled) {
  const fsb = document.createElement('button');
  fsb.className = 'fs-btn'; fsb.type = 'button';
  const label = () => { const on = !!document.fullscreenElement; fsb.innerHTML = `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="${on ? 'M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4' : 'M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4'}" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>${on ? 'Exit full screen' : 'Full screen'}</span>`; fsb.title = (on ? 'Exit full screen' : 'Full screen') + ' (F)'; };
  fsb.onclick = () => { fsb.blur(); document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : document.documentElement.requestFullscreen().catch(() => {}); };
  document.addEventListener('fullscreenchange', label); label();
  document.body.append(fsb);
}

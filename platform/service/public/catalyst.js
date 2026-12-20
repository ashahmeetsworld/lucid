// Catalyst extras · v0.2 · Lucid ID doors, achievements + medals, players, early store, access + backups
// Loads after app.js and plugs into its hooks (window.CATALYST). Uses app.js helpers: S, call, shell, go, toast, esc, ago, hrs, initial, render.
(() => {
  const api = (m, p, b) => call('api', m, p, b);
  const C = { config: { doors: {}, discord_invite: '' }, medals: null, playersQ: '', player: null, handoff: null, appName: '' };
  const TIER = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
  const icon = {
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="14" r="6"/><path d="M8.5 3h7l-2 6h-3z"/><path d="M12 11.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 13.6l2-.3z" fill="currentColor" stroke="none"/></svg>',
    players: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6-.2 4.8 1.3 5.5 4.4"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h16l-1.2 11.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>',
    google: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.2a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4"/></svg>',
    discord: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#8C9EFF"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-4.8 0l-.5-1a17 17 0 0 0-4.2 1.3C2.7 9.3 2 13.2 2.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7M9.1 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1m5.8 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1"/></svg>',
  };
  const roles = () => (S.user && S.user.roles) || [];
  const storeOn = () => roles().some(r => ['owner', 'admin', 'store'].includes(r));
  const pct = n => n >= 10 ? Math.round(n) + '%' : n > 0 ? n.toFixed(1) + '%' : '0%';

  // ---------- rail ----------
  function nav() {
    const b = (v, ic, label, on) => `<button class="nav ${on ? 'on' : ''}" data-go="${v}" title="${label}">${ic}</button><div class="nav-label">${label}</div>`;
    return b('medals', icon.medal, 'Achievements', S.view === 'medals') + b('players', icon.players, 'Players', S.view === 'players' || S.view === 'player') + (storeOn() ? b('store', icon.store, 'Store', S.view === 'store') : '');
  }

  // ---------- medals ----------
  function medalCard(m) {
    const req = m.scope === 'cross' && m.requires.length ? `<div class="m-req">${m.requires.map(x => esc(x.startsWith('any:') ? 'Any achievement in ' + titleOf(x.slice(4)) : x)).join(' + ')}</div>` : '';
    return `<div class="medal ${m.earned_at ? 'got' : 'locked'} tier-${esc(m.tier)}">
      <div class="m-badge">${icon.medal}</div>
      <div class="m-body"><div class="m-title">${esc(m.title)}</div><div class="m-desc">${esc(m.description)}</div>${req}
        <div class="m-meta"><span class="m-tier">${esc(TIER[m.tier] || m.tier)}</span><span>${pct(m.rarity)} of players</span>${m.earned_at ? `<span>Earned ${esc(ago(m.earned_at))}</span>` : ''}</div></div></div>`;
  }
  const titleOf = id => { const g = S.games.find(x => x.id === id); return g ? g.title : id; };
  function groupMedals(list) {
    const groups = new Map();
    for (const m of list) { if (!groups.has(m.scope_title)) groups.set(m.scope_title, []); groups.get(m.scope_title).push(m); }
    return [...groups].map(([title, ms]) => `<div class="section-head"><h2>${esc(title)}</h2><span class="mono dim">${ms.filter(m => m.earned_at).length} of ${ms.length}</span></div><div class="medals">${ms.map(medalCard).join('')}</div>`).join('');
  }
  async function loadMedals() { const r = await api('GET', '/v1/me/medals'); C.medals = r.medals; C.medalsAt = Date.now(); announce(r.new); return r; }
  function announce(ids) { for (const id of ids || []) { const m = (C.medals || []).find(x => x.id === id); toast((m && m.scope === 'medal' ? 'Medal earned: ' : 'Achievement unlocked: ') + (m ? m.title : id)); } }
  function renderMedals() {
    if (C.medals && Date.now() - (C.medalsAt || 0) > 30000) { C.medalsAt = Date.now(); loadMedals().then(() => S.view === 'medals' && renderMedals()).catch(() => {}); }
    if (!C.medals) { shell(`<div class="page"><h1 class="page-title">Achievements</h1><p class="page-sub">Loading…</p></div>`); loadMedals().then(() => S.view === 'medals' && renderMedals()).catch(e => toast(e.message)); return; }
    const got = C.medals.filter(m => m.earned_at).length;
    shell(`<div class="page fade-in"><h1 class="page-title">Achievements</h1>
      <p class="page-sub">${got} earned. Achievements come from playing. Medals are Catalyst's own honours, from tournaments, alpha testing and patronage. All of it lives on your Lucid ID, across every world, and is backed up every night.</p>
      ${groupMedals(C.medals)}</div>`);
  }

  // ---------- players ----------
  async function renderPlayers() {
    const draw = (list, loading) => shell(`<div class="page fade-in"><h1 class="page-title">Players</h1><p class="page-sub">See who plays, what they've earned and who's in a world right now.</p>
      <div class="row players-top"><input class="search" id="p-q" placeholder="Find a player" value="${esc(C.playersQ)}" autocomplete="off">
        ${C.config.discord_invite ? `<a class="btn btn-line" href="${esc(C.config.discord_invite)}" target="_blank" rel="noopener">${icon.discord} Join the Lucid Discord</a>` : '<span class="chip"><span class="dot"></span>Discord chat: coming soon</span>'}</div>
      <div class="pl-list">${loading ? '<p class="empty">Loading…</p>' : list.length ? list.map(pCard).join('') : '<p class="empty">No players found.</p>'}</div></div>`);
    draw([], true);
    let t; const hook = () => { const q = $('#p-q'); if (!q) return; q.oninput = () => { clearTimeout(t); t = setTimeout(async () => { C.playersQ = q.value; const pos = q.selectionStart; await load(); const q2 = $('#p-q'); if (q2) { q2.focus(); q2.setSelectionRange(pos, pos); } }, 300); }; app.querySelectorAll('[data-player]').forEach(b => b.onclick = () => openPlayer(b.dataset.player)); };
    const load = async () => { const r = await api('GET', '/v1/players' + (C.playersQ ? '?q=' + encodeURIComponent(C.playersQ) : '')).catch(e => (toast(e.message), { players: [] })); if (S.view === 'players') { draw(r.players); hook(); } };
    hook(); await load();
  }
  const pCard = p => `<button class="pl-card" data-player="${esc(p.handle)}"><div class="me-dot">${initial(p)}</div>
    <div class="pl-main"><div class="pl-name">${esc(p.display_name)} <span class="mono dim">@${esc(p.handle)}</span></div>
    <div class="pl-sub">${p.playing ? `<span class="dot ok"></span>Playing ${esc(p.playing)}` : `Joined ${esc(new Date(p.joined).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' }))}`}</div></div>
    <div class="pl-medals">${icon.medal}<b>${p.medals}</b></div></button>`;
  async function openPlayer(handle) { C.player = { handle, loading: true }; S.view = 'player'; render(); try { C.player = await api('GET', '/v1/players/' + encodeURIComponent(handle)); } catch (e) { toast(e.message); C.player = null; return go('players'); } if (S.view === 'player') render(); }
  function renderPlayer() {
    const d = C.player;
    if (!d || d.loading) { shell(`<div class="page"><p class="page-sub">Loading…</p></div>`); return; }
    const p = d.player;
    shell(`<div class="page fade-in"><button class="btn btn-quiet" data-go="players">← Players</button>
      <div class="pl-hero"><div class="me-dot big">${initial(p)}</div><div><h1 class="page-title">${esc(p.display_name)}</h1>
        <div class="mono dim">@${esc(p.handle)} · joined ${esc(new Date(p.joined).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }))}${p.playing ? ` · <span class="dot ok"></span> playing ${esc(p.playing)}` : ''}</div></div>
        <div class="pl-stat"><b>${p.medals}</b><span>earned</span></div></div>
      ${p.games.length ? `<div class="section-head"><h2>Worlds</h2></div><div class="pl-games">${p.games.map(g => `<div class="panel"><b>${esc(g.title)}</b><div class="mono dim">${esc(hrs(g.play_seconds))} · last ${esc(ago(g.last_played))}</div></div>`).join('')}</div>` : ''}
      ${groupMedals(d.medals) || '<p class="empty">Nothing earned yet.</p>'}</div>`);
    app.querySelectorAll('[data-go]').forEach(b => { if (!b.closest('.rail')) b.onclick = () => go(b.dataset.go); });
  }

  // ---------- early store (only accounts given access) ----------
  async function renderStore() {
    if (!storeOn()) return go('library');
    shell(`<div class="page"><h1 class="page-title">Store</h1><p class="page-sub">Loading…</p></div>`);
    let r; try { r = await api('GET', '/v1/store'); } catch (e) { toast(e.message); return; }
    if (S.view !== 'store') return;
    shell(`<div class="page fade-in"><h1 class="page-title">Store</h1>
      <p class="page-sub">Early look. Only you and the players you choose can see this. Nothing is for sale yet: tap Want it to show demand.</p>
      <div class="store">${r.items.length ? r.items.map(i => `<div class="item">
        <div class="item-art" ${i.art ? `style="background-image:url('${esc(i.art)}')"` : ''}><span class="tile-ticket">${esc(i.kind || 'Item')}</span></div>
        <div class="item-body"><div class="m-title">${esc(i.title)}</div><div class="mono dim">${esc(i.world || 'Lucid')} · ${esc(i.status)}${i.price_hint ? ' · ' + esc(i.price_hint) : ''}</div>
          <p>${esc(i.blurb)}</p>
          <div class="row"><button class="btn ${i.wanted ? 'btn-light' : 'btn-line'}" data-want="${esc(i.id)}">${i.wanted ? 'Wanted' : 'Want it'}</button><span class="mono dim">${i.interest} want${i.interest === 1 ? 's' : ''} it</span></div></div></div>`).join('') : '<p class="empty">No items on the shelf yet.</p>'}</div></div>`);
    app.querySelectorAll('[data-want]').forEach(b => b.onclick = async () => { try { await api('POST', `/v1/store/${b.dataset.want}/want`); renderStore(); } catch (e) { toast(e.message); } });
  }

  // ---------- account: sign-in options, profile, access, backups ----------
  async function accountPanels() {
    const [d, ...apps] = await Promise.all([api('GET', '/v1/me/doors'), ...['catalyst', 'zeitgeist-hub'].map(a => api('GET', `/v1/id/apps/${a}/roles`).catch(() => null))]);
    const bk = roles().some(r => ['owner', 'admin'].includes(r)) ? await api('GET', '/v1/admin/backups').catch(() => null) : null;
    const door = (p, label) => { const l = d.links.find(x => x.provider === p); return `<div class="list-row"><span class="door">${icon[p]} ${label}${l ? ` <span class="mono dim">${esc(l.email || l.name)}</span>` : ''}</span>
      ${l ? `<button class="btn btn-quiet" data-unlink="${p}">Remove</button>` : d.available[p] ? `<button class="btn btn-quiet" data-link="${p}">Connect</button>` : '<span class="mono dim">Coming soon</span>'}</div>`; };
    const u = S.user || {};
    let html = `<div class="panel"><h3>Sign-in options</h3>
        <div class="list-row"><span class="door">✉ Email and password <span class="mono dim">${esc(d.email)}</span></span><span class="mono dim">${d.password ? 'On' : 'Not set'}</span></div>
        ${door('google', 'Google')}${door('discord', 'Discord')}
        <p class="dim" style="margin-top:var(--s3)">One Lucid ID, many doors. Connect more than one so you can always get back in.</p></div>
      <div class="panel"><h3>Your account is protected</h3>
        <div class="list-row"><span>Nightly backup of your account, achievements, medals and newest saves</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Any minute of the last 7 days can be restored</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Achievements and medals are never deleted, only added</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Recovery code for when you forget your password</span><span class="dot ok"></span></div></div>
      <div class="panel"><h3>Profile</h3><div class="list-row"><span>Other players can see my profile, achievements and medals</span><button class="switch ${u.profile_public ? 'on' : ''}" id="sw-public" aria-label="Public profile"></button></div>
        <div class="row" style="margin-top:var(--s3)"><button class="btn btn-quiet" id="my-profile">See my profile</button></div></div>`;
    for (const a of apps.filter(Boolean)) {
      html += `<div class="panel"><h3>Access · ${esc(a.app === 'catalyst' ? 'Catalyst' : 'Zeitgeist Hub')}</h3>
        ${a.roles.map(r => `<div class="list-row"><span>${esc(r.display_name)} <span class="mono dim">@${esc(r.handle)}</span></span><span class="row"><span class="chip">${esc(r.role)}</span>${r.role === 'owner' && a.roles.filter(x => x.role === 'owner').length < 2 ? '' : `<button class="btn btn-quiet" data-revoke="${esc(a.app)}|${esc(r.handle)}|${esc(r.role)}">Remove</button>`}</span></div>`).join('')}
        <div class="row grant"><input id="g-${esc(a.app)}" placeholder="Player name" autocomplete="off"><select id="r-${esc(a.app)}">${(a.app === 'catalyst' ? ['store', 'admin'] : ['member', 'admin', 'owner']).map(r => `<option>${r}</option>`).join('')}</select><button class="btn btn-quiet" data-grant="${esc(a.app)}">Give access</button></div></div>`;
    }
    if (bk) html += `<div class="panel"><h3>Backups</h3>${bk.backups.slice(0, 5).map(b => `<div class="list-row"><span>${esc(b.day)}</span><span class="mono dim">${b.users || 0} accounts · ${b.medals || 0} earned · ${Math.max(1, Math.round((b.bytes || 0) / 1024))} KB</span></div>`).join('') || '<p>First backup runs tonight at 3:17am.</p>'}
      <div class="row" style="margin-top:var(--s3)"><button class="btn btn-quiet" id="bk-now">Back up now</button></div></div>`;
    const wire = () => {
      const again = () => renderAccount();
      app.querySelectorAll('[data-link]').forEach(b => b.onclick = async () => { try { location.href = await call('oauthStart', b.dataset.link); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-unlink]').forEach(b => b.onclick = async () => { try { await api('DELETE', '/v1/me/doors/' + b.dataset.unlink); toast('Removed.'); again(); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-grant]').forEach(b => b.onclick = async () => { const a = b.dataset.grant; try { await api('POST', `/v1/id/apps/${a}/roles`, { handle: $('#g-' + a).value.trim(), role: $('#r-' + a).value }); toast('Access given.'); again(); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-revoke]').forEach(b => b.onclick = async () => { const [a, handle, role] = b.dataset.revoke.split('|'); try { await api('DELETE', `/v1/id/apps/${a}/roles`, { handle, role }); toast('Access removed.'); again(); } catch (e) { toast(e.message); } });
      const sw = $('#sw-public'); if (sw) sw.onclick = async () => { const r = await call('updateMe', { profile_public: !u.profile_public }); S.user = { ...S.user, ...r.user }; again(); };
      const mp = $('#my-profile'); if (mp) mp.onclick = () => openPlayer(u.handle);
      const bn = $('#bk-now'); if (bn) bn.onclick = async () => { bn.disabled = true; try { const r = await api('POST', '/v1/admin/backups/now'); toast(`Backed up ${r.users} accounts and ${r.medals} achievements and medals.`); again(); } catch (e) { toast(e.message); bn.disabled = false; } };
    };
    return { html, wire };
  }

  // ---------- sign-in doors on the sign-in screen ----------
  function doorsHtml() {
    const on = Object.entries(C.config.doors || {}).filter(([, v]) => v);
    const ho = C.handoff ? `<div class="handoff">Signing in to <b>${esc(C.appName || C.handoff.app)}</b> with your Lucid ID</div>` : '';
    if (!on.length) return ho;
    return `<div class="or"><span>or</span></div><div class="doors">${on.map(([p]) => `<button class="btn btn-line door-btn" data-door="${p}">${icon[p]} Continue with ${p === 'google' ? 'Google' : 'Discord'}</button>`).join('')}</div>${ho}`;
  }
  function wireDoors() { app.querySelectorAll('[data-door]').forEach(b => b.onclick = async () => { try { location.href = await call('oauthStart', b.dataset.door, C.handoff ? { app: C.handoff.app, return_url: C.handoff.ret } : {}); } catch (e) { toast(e.message); } }); }

  // ---------- boot: finish Google/Discord sign-in, remember an app hand-off ----------
  async function boot() {
    C.config = await call('config').catch(() => C.config);
    const q = new URLSearchParams(location.search);
    if (q.get('app') && q.get('return')) sessionStorage.setItem('lucid.handoff', JSON.stringify({ app: q.get('app'), ret: q.get('return') }));
    try { C.handoff = JSON.parse(sessionStorage.getItem('lucid.handoff') || 'null'); } catch {}
    if (C.handoff) { const a = await api('GET', '/v1/id/apps/' + encodeURIComponent(C.handoff.app)).catch(() => null); if (a) C.appName = a.app.name; else { C.handoff = null; sessionStorage.removeItem('lucid.handoff'); } }
    const err = q.get('oauth_error'), code = q.get('oauth');
    if (err || code || q.get('app')) history.replaceState(null, '', location.pathname);
    if (err) setTimeout(() => toast(err), 600);
    if (code) {
      try {
        const r = await call('oauthFinish', code);
        S.boot.signedIn = true; S.boot.user = r.user;
        if (r.linked) { C.afterEnter = () => { toast(`${r.provider === 'google' ? 'Google' : 'Discord'} connected.`); go('account'); }; }
        else if (r.created && r.recovery_code) C.newCode = r.recovery_code;
      } catch (e) { setTimeout(() => toast(e.message), 600); }
    }
  }
  function entered() {
    loadMedals().catch(() => {});
    if (C.newCode) { const code = C.newCode; C.newCode = null; showRecovery(code); return; }
    if (C.afterEnter) { const f = C.afterEnter; C.afterEnter = null; f(); return; }
    if (C.handoff) askHandoff();
  }
  function showRecovery(code) {
    $('#modal').innerHTML = `<div class="dialog fade-in"><h2>Save your recovery code</h2><p>Your Lucid ID is made. This code gets you back in if you ever lose access to your sign-in. Keep it somewhere safe. It won't be shown again.</p>
      <div class="code-box" id="code">${esc(code)}</div><div class="row"><button class="btn btn-line" id="copy">Copy code</button><button class="btn btn-light" id="cont">I've saved it</button></div></div>`;
    $('#copy').onclick = () => { navigator.clipboard.writeText(code); toast('Recovery code copied.'); };
    $('#cont').onclick = () => { $('#modal').innerHTML = ''; if (C.handoff) askHandoff(); };
  }
  function askHandoff() {
    const h = C.handoff;
    $('#modal').innerHTML = `<div class="dialog fade-in"><h2>Continue to ${esc(C.appName)}?</h2><p>${esc(C.appName)} will see your player name, display name and email, and the access you have there. Nothing else.</p>
      <div class="row" style="margin-top:var(--s5)"><button class="btn btn-light" id="ho-go">Continue as @${esc(S.user.handle)}</button><button class="btn btn-quiet" id="ho-no">Not now</button></div></div>`;
    $('#ho-no').onclick = () => { sessionStorage.removeItem('lucid.handoff'); C.handoff = null; $('#modal').innerHTML = ''; };
    $('#ho-go').onclick = async () => { try { const r = await api('POST', '/v1/id/authorize', { app: h.app, return_url: h.ret }); sessionStorage.removeItem('lucid.handoff'); location.href = r.redirect; } catch (e) { toast(e.message); } };
  }

  window.lucid.on('medals', ids => { loadMedals().then(() => announce(ids)).catch(() => {}); });
  window.CATALYST = { nav, views: { medals: renderMedals, players: renderPlayers, player: renderPlayer, store: renderStore }, accountPanels, doorsHtml, wireDoors, boot, entered };
})();

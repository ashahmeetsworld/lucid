// Catalyst extras · v0.3 · Lucid ID doors, Community (trophy case, events, players, Discord), players, early store, access + backups
// Loads after app.js and plugs into its hooks (window.CATALYST). Uses app.js helpers: S, call, shell, go, toast, esc, ago, hrs, initial, render.
(() => {
  const api = (m, p, b) => call('api', m, p, b);
  const C = { config: { doors: {}, discord_invite: '' }, medals: null, playersQ: '', player: null, handoff: null, appName: '' };
  const TIER = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
  const icon = {
    wish: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    wished: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    lock: '<svg viewBox="0 0 12 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="6" width="10" height="7.5" rx="1.5"/><path d="M3.3 6V4.2a2.7 2.7 0 0 1 5.4 0V6"/></svg>',
    room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="14" r="6"/><path d="M8.5 3h7l-2 6h-3z"/><path d="M12 11.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 13.6l2-.3z" fill="currentColor" stroke="none"/></svg>',
    players: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6-.2 4.8 1.3 5.5 4.4"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h16l-1.2 11.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>',
    google: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.2a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4"/></svg>',
    discord: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#8C9EFF"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-4.8 0l-.5-1a17 17 0 0 0-4.2 1.3C2.7 9.3 2 13.2 2.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7M9.1 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1m5.8 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1"/></svg>',
  };
  const roles = () => (S.user && S.user.roles) || [];
  // ranks (his 21 Dec): the server decides; the menu shows locked tabs as "coming soon"
  const acc = () => (S.user && S.user.access) || { rank: 'verified', community: false, store: false, room: false, community_opens: null };
  const ownerOn = () => acc().room;
  const storeOn = () => acc().store;
  const communityOn = () => acc().community;
  const pct = n => n >= 10 ? Math.round(n) + '%' : n > 0 ? n.toFixed(1) + '%' : '0%';

  // ---------- rail ----------
  function nav() {
    const b = (v, ic, label, on) => `<button class="nav ${on ? 'on' : ''}" data-go="${v}" title="${label}">${ic}</button><div class="nav-label">${label}</div>`;
    const lk = (v, ic, label, open, on) => open ? b(v, ic, label, on) : `<button class="nav locked ${on ? 'on' : ''}" data-go="${v}" title="${label}: coming soon">${ic}<i class="nav-lock">${icon.lock}</i></button><div class="nav-label">${label}</div>`;
    return lk('community', icon.players, 'Community', communityOn(), ['community', 'player', 'medals', 'players'].includes(S.view)) + lk('store', icon.store, 'Store', storeOn(), S.view === 'store') + (ownerOn() ? b('room', icon.room, 'Players room', S.view === 'room') : '');
  }

  // ---------- medals ----------
  const titleOf = id => { const g = S.games.find(x => x.id === id); return g ? g.title : id; };

  async function loadMedals() { const r = await api('GET', '/v1/me/medals'); C.medals = r.medals; C.medalsAt = Date.now(); announce(r.new); return r; }
  function announce(ids) { for (const id of ids || []) { const m = (C.medals || []).find(x => x.id === id); toast((m && m.scope === 'medal' ? 'Medal earned: ' : 'Achievement unlocked: ') + (m ? m.title : id)); } }


  // ---------- community hub (his 21 Dec): promo banner, events + players on one page, Discord folded in; profile one click away ----------
  const POINTS = { common: 10, rare: 25, epic: 50, legendary: 100 }; // draft rules: earned from play, never bought
  const monthYear = t => new Date(t).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' });
  const code = (p, n) => `${p}—${String(n).padStart(3, '0')}`;
  const sk = (label, cls, attrs = '') => `<button class="sk ${cls}" ${attrs}><span>${label}</span></button>`;
  const heroOf = id => { const g = S.games.find(x => x.id === id); return g && g.artUrl ? (g.artUrl.hero || g.artUrl.cover) : null; };
  const coverOf = id => { const g = S.games.find(x => x.id === id); return g && g.artUrl ? (g.artUrl.cover || g.artUrl.hero) : null; };
  // No real events yet: placeholders in the site's own [bracket] style until the first one is booked.
  const EVENTS = [
    { game: 'fatal-frenzy', type: 'Tournament', title: '[Tournament title]', when: '[Date]', note: 'Winners take a medal.' },
    { game: 'scape', type: 'Challenge', title: '[First to … on launch day]', when: '[Date]', note: 'First player through takes a medal.' },
    { game: 'fatal-frenzy', type: 'Challenge', title: '[Points rush]', when: '[Dates]', note: 'Earn the most points in a week.' },
  ];
  // collectible look: common = beam tile; rare/epic = holo gem; legendary = holo burst; medals = holo coins
  const gem = (m, size = '') => `<div class="cl cl-${esc(m.tier)} ${m.earned_at ? 'got' : 'locked'} ${size}" title="${esc(m.title)} · ${esc(m.description)}${m.earned_at ? '' : ' (locked)'}"><i class="cl-shape"><i class="cl-shine"></i></i>${icon.medal}</div>`;
  const coin = (m, n) => `<div class="coin-wrap"><div class="coin tier-${esc(m.tier)}" title="${esc(m.description)}"><i class="coin-face"></i><i class="cl-shine"></i>${icon.medal}</div>
    <div class="coin-plate"><span class="mono">${code('M', n)}</span><b>${esc(m.title)}</b><span class="mono dim">${esc(monthYear(m.earned_at))}</span></div></div>`;
  const barcode = () => '<div class="bc"></div>';

  function pCard(p) {
    return `<button class="pl-card" data-player="${esc(p.handle)}"><div class="me-dot">${initial(p)}</div>
      <div class="pl-main"><div class="pl-name">${esc(p.display_name)} <span class="mono dim">@${esc(p.handle)}</span></div>
      <div class="pl-sub">${p.playing ? `<span class="dot ok"></span>In ${esc(p.playing)}` : `Since ${esc(monthYear(p.joined))}`}</div></div>
      <div class="pl-medals">${icon.medal}<b>${p.medals}</b></div></button>`;
  }
  const lbRow = p => `<button class="lb-row ${p.rank <= 3 ? 'top' + p.rank : ''}" data-player="${esc(p.handle)}"><span class="lb-rank">${String(p.rank).padStart(2, '0')}</span><div class="me-dot">${initial(p)}</div>
      <div class="pl-main"><div class="pl-name">${esc(p.display_name)} <span class="mono dim">@${esc(p.handle)}</span></div><div class="pl-sub">${p.playing ? `<span class="dot ok"></span>In ${esc(p.playing)}` : `Since ${esc(monthYear(p.joined))}`}</div></div>
      <div class="lb-medals">${icon.medal}<b>${p.medals}</b></div><div class="lb-pts"><b>${Number(p.points || 0).toLocaleString('en-AU')}</b><span>points</span></div></button>`;
  async function renderCommunity() {
    if (S.view !== 'community') S.view = 'community';
    if (!communityOn()) return renderLocked('community');
    const ev = EVENTS[0], hero = heroOf(ev.game);
    const players = C.players || [];
    shell(`<div class="page cm fade-in">
      <div class="cm-top"><h1 class="page-title">Community</h1>${sk('See my profile', 'o', 'id="cm-me"')}</div>
      <section class="cm-hero" ${hero ? `style="background-image:url('${hero}')"` : ''}><div class="cm-hero-in">
        <div class="chips"><span class="chip on">${code('E', 1)}</span><span class="chip">${esc(ev.type)}</span><span class="chip">${esc(titleOf(ev.game))}</span></div>
        <h2 class="cm-title">${esc(ev.title)}</h2><p class="cm-sub">${esc(ev.when)} · ${esc(ev.note)}</p>
        <div class="row">${sk('Enter', 'f', 'disabled title="Opens when the first event is booked"')}${sk('Watch live', 'o', 'disabled title="Opens when the first event is booked"')}</div></div></section>
      <div class="cm-ticker"><div class="cm-run">${Array.from({ length: 3 }, () => EVENTS.map((e, i) => `<span>${code('E', i + 1)} ${esc(e.title)}</span><i>■</i>`).join('') + `<span>${players.filter(p => p.playing).length} in a world now</span><i>■</i>`).join('')}</div></div>
      <div class="section-head cm-head"><h2>Events</h2><div class="chips"><span class="chip on">All</span><span class="chip">Tournaments</span><span class="chip">Challenges</span></div></div>
      <div class="cm-events">${EVENTS.map((e, i) => { const art = coverOf(e.game); return `<div class="tk"><div class="tk-art" ${art ? `style="background-image:url('${art}')"` : ''}></div>
        <div class="stub"><div class="no">${code('E', i + 1)}</div><h4>${esc(e.title)}</h4><div class="gn">${esc(e.type)} · ${esc(titleOf(e.game))} · ${esc(e.when)}</div><p>${esc(e.note)}</p><div class="perf"></div>${barcode()}</div></div>`; }).join('')}</div>
      <div class="section-head cm-head"><h2>Top players</h2><span class="mono dim">Ranked by Lucid points: rare finds, completion and tournament wins count most.</span></div>
      <div class="lb" id="lb">${C.board ? (C.board.length ? C.board.map(lbRow).join('') : '<p class="empty">No players yet.</p>') : '<p class="empty">Loading…</p>'}</div>
      <div class="section-head cm-head"><h2>Find a player</h2><input class="search" id="p-q" placeholder="Search any player name" value="${esc(C.playersQ)}" autocomplete="off"></div>
      <div class="pl-list" id="pl-list">${C.playersQ && C.players ? (players.length ? players.map(pCard).join('') : '<p class="empty">No players found.</p>') : ''}</div>
      <section class="cm-discord">${icon.discord}<div><h3>Lucid Discord</h3><p>Chat, voice and squads with other players.</p></div>
        ${C.config.discord_invite ? `<a class="sk f" href="${esc(C.config.discord_invite)}" target="_blank" rel="noopener"><span>Join the Discord</span></a>` : '<span class="chips"><span class="chip">Opening soon</span></span>'}</section>
    </div>`);
    $('#cm-me').onclick = () => openPlayer(S.user.handle);
    const wire = () => app.querySelectorAll('[data-player]').forEach(b => b.onclick = () => openPlayer(b.dataset.player));
    wire();
    let t; const q = $('#p-q');
    q.oninput = () => { clearTimeout(t); t = setTimeout(async () => { C.playersQ = q.value; await loadPlayers(); }, 300); };
    api('GET', '/v1/leaderboard').then(r => { C.board = r.players; const box = $('#lb'); if (S.view === 'community' && box) { box.innerHTML = C.board.length ? C.board.map(lbRow).join('') : '<p class="empty">No players yet.</p>'; wire(); } }).catch(e => toast(e.message));
    async function loadPlayers() {
      const box0 = $('#pl-list'); if (!C.playersQ) { C.players = null; if (box0) box0.innerHTML = ''; return; }
      const r = await api('GET', '/v1/players?q=' + encodeURIComponent(C.playersQ)).catch(e => (toast(e.message), { players: [] }));
      C.players = r.players; const box = $('#pl-list'); if (S.view !== 'community' || !box) return;
      box.innerHTML = C.players.length ? C.players.map(pCard).join('') : '<p class="empty">No players found.</p>'; wire();
    }
  }
  async function openPlayer(handle) { C.player = { handle, loading: true }; S.view = 'player'; render(); try { if (handle === S.user.handle) await loadMedals(); C.player = await api('GET', '/v1/players/' + encodeURIComponent(handle)); } catch (e) { toast(e.message); C.player = null; return go('community'); } if (S.view === 'player') render(); }
  function renderPlayer() {
    const d = C.player;
    if (!d || d.loading) { shell(`<div class="page"><p class="page-sub">Loading…</p></div>`); return; }
    shell(`<div class="page fade-in">${sk('← Community', 'o', 'id="back-cm"')}${trophyCase(d, !!d.you)}</div>`);
    $('#back-cm').onclick = () => go('community');
  }
  function trophyCase(d, own) {
    const p = d.player, list = d.medals || [];
    const medalsGot = list.filter(m => m.scope === 'medal' && m.earned_at);
    const ach = list.filter(m => m.scope !== 'medal'), got = ach.filter(m => m.earned_at);
    const secs = p.games.reduce((a, g) => a + (g.play_seconds || 0), 0);
    const rarest = got.slice().sort((a, b) => a.rarity - b.rarity)[0];
    const rank = m => m.scope === 'cross' ? 2 : m.scope === 'platform' ? 1 : 0; // games first, then Catalyst, then across worlds
    const groups = new Map(); for (const m of ach) { if (!groups.has(m.scope_title)) groups.set(m.scope_title, []); groups.get(m.scope_title).push(m); }
    const world = ([title, ms]) => {
      const n = ms.filter(m => m.earned_at).length, g = p.games.find(x => x.title === title);
      return `<div class="tc-world"><div class="tc-world-head"><b>${esc(title)}</b><span class="mono dim">${own ? `${n} / ${ms.length}` : `${n} earned`}${g ? ` · ${esc(hrs(g.play_seconds))}` : ''}</span></div>
        ${own ? `<div class="tc-bar"><i style="width:${ms.length ? Math.round(100 * n / ms.length) : 0}%"></i></div>` : ''}<div class="tc-tiles">${ms.map(m => gem(m)).join('')}</div></div>`;
    };
    const pts = Number(p.points || 0);
    return `<div class="tc-hero"><div class="me-dot big">${initial(p)}</div>
        <div class="tc-who"><h2>${esc(p.display_name)}</h2><div class="mono dim">@${esc(p.handle)} · since ${esc(monthYear(p.joined))}${p.playing ? ` · <span class="dot ok"></span> in ${esc(p.playing)}` : ''}</div></div>
        <div class="tc-stats"><div><b>${got.length}</b><span>achievements</span></div><div><b>${medalsGot.length}</b><span>medals</span></div><div><b>${Math.floor(secs / 3600)}</b><span>hours</span></div></div></div>
      <div class="tc-case"><div class="tc-label">Medals</div><div class="tc-shelf">${medalsGot.map((m, i) => coin(m, i + 1)).join('') || `<p class="tc-note">${own ? 'Medals come from tournaments, alpha testing and patronage.' : 'No medals yet.'}</p>`}</div><div class="tc-shelf-edge"></div></div>
      ${`<div class="tc-row"><div class="panel tc-points"><div class="tc-label">Lucid points</div><b>${pts.toLocaleString('en-AU')}</b><span>Earned from play, never bought.</span></div>
        ${rarest ? `<div class="panel tc-rarest"><div class="tc-label">Rarest achievement</div><div class="tc-rare-row">${gem(rarest, 'big')}<div><b>${esc(rarest.title)}</b><span>${pct(rarest.rarity)} of players · ${esc(rarest.scope_title)}</span></div></div></div>` : ''}</div>`}
      <div class="tc-label tc-ach-label">Achievements</div><div class="tc-worlds">${[...groups].sort((x, y) => rank(x[1][0]) - rank(y[1][0])).map(world).join('') || '<p class="empty">Nothing earned yet.</p>'}</div>`;
  }

  // ---------- early store (only accounts given access) ----------
  // Store (his 21 Dec): built like Library. Explore is the default, the four categories are chips, and the Arcade (prize counter) sits further down the same page.
  const CATS = ['Wear', 'Play', 'Display', 'Read'];
  C.cat = 'Explore';
  const myPoints = d => Number(d.player.points || 0);
  const TIERS_DRAFT = [0, 500, 1500, 4000]; // draft thresholds, names still to come from him
  async function renderStore() {
    if (!storeOn()) return renderLocked('store');
    if (!C.store) shell(`<div class="page"><h1 class="page-title">Store</h1><p class="page-sub">Loading…</p></div>`);
    try { const [r, me, gf] = await Promise.all([api('GET', '/v1/store'), C.me ? C.me : api('GET', '/v1/players/' + encodeURIComponent(S.user.handle)), api('GET', '/v1/arcade/gifts').catch(() => ({ gifts: [] }))]); C.store = r.items; C.me = me; C.gifts = gf.gifts; } catch (e) { toast(e.message); return; }
    if (S.view !== 'store') return;
    const shelf = C.store.filter(i => !i.arcade), prizes = C.store.filter(i => i.arcade);
    const show = C.cat === 'Explore' ? shelf : shelf.filter(i => i.kind === C.cat);
    const feat = shelf.find(i => i.art) || shelf[0];
    const pts = myPoints(C.me), tierIx = TIERS_DRAFT.filter(t => pts >= t).length - 1, next = TIERS_DRAFT[tierIx + 1];
    const card = (i, n) => `<div class="tk st-item"><div class="tk-art" ${i.art ? `style="background-image:url('${esc(i.art)}')"` : ''}></div>
      <div class="stub"><div class="no">${code('S', n)}</div><h4>${esc(i.title)}</h4><div class="gn">${esc(i.kind)} · ${esc(i.world || 'Lucid')} · ${esc(i.status)}</div><p>${esc(i.blurb)}</p><div class="perf"></div>
      <div class="st-want"><button class="sk ${i.wanted ? 'f' : 'o dark'}" data-want="${esc(i.id)}"><span>${i.wanted ? 'Wanted' : 'Want it'}</span></button><span class="mono">${i.interest} want${i.interest === 1 ? 's' : ''} it</span></div></div></div>`;
    const prize = (i, n) => { const can = pts >= i.arcade.tickets; return `<div class="ar-prize ${can ? 'near' : ''}"><div class="ar-art" ${i.art ? `style="background-image:url('${esc(i.art)}')"` : ''}><span class="ar-lock">${can ? 'Points ready' : 'Locked'}</span></div>
      <div class="ar-body"><span class="mono">${code('A', n)}</span><b>${esc(i.title)}</b><div class="ar-need"><span>${i.arcade.tickets.toLocaleString('en-AU')} points</span><i>+</i><span>${esc(i.arcade.needs)}</span></div>
      <div class="tc-bar"><i style="width:${Math.min(100, Math.round(100 * pts / Math.max(1, i.arcade.tickets)))}%"></i></div></div></div>`; };
    shell(`<div class="page cm fade-in">
      <div class="cm-top"><h1 class="page-title">Store</h1><button class="sk f" id="to-arcade"><span>Arcade ↓</span></button></div>
      ${feat ? `<section class="cm-hero st-hero" ${feat.art ? `style="background-image:url('${esc(feat.art)}')"` : ''}><div class="cm-hero-in">
        <div class="chips"><span class="chip on">${code('S', 1)}</span><span class="chip">${esc(feat.kind)}</span><span class="chip">${esc(feat.world || 'Lucid')}</span></div>
        <h2 class="cm-title">${esc(feat.title)}</h2><p class="cm-sub">${esc(feat.blurb)}</p>
        <div class="row">${sk(feat.wanted ? 'Wanted' : 'Want it', 'f', `data-want="${esc(feat.id)}"`)}</div></div></section>` : ''}
      <div class="section-head cm-head"><div class="chips st-cats">${['Explore', ...CATS].map(c => `<button class="chip ${C.cat === c ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('')}</div>
        <span class="mono dim">Early look: only you and the players you choose see this. Nothing is for sale.</span></div>
      <div class="cm-events st-grid">${show.map((i, n) => card(i, shelf.indexOf(i) + 1)).join('') || '<p class="empty">Nothing here yet.</p>'}</div>
      <section class="arcade" id="arcade">
        <div class="ar-sign"><span>ARCADE</span></div>
        <p class="ar-lead">The prize counter. Play earns points, never money. Points plus a rare achievement or medal unlock scarce collector pieces.</p>
        <div class="ar-top"><div class="ar-tickets"><div class="tc-label">Lucid points</div><b>${pts.toLocaleString('en-AU')}</b><span>Earned from play, never bought.</span></div>
          <div class="ar-tier"><div class="tc-label">Membership</div><b>[Tier ${tierIx + 1}]</b><div class="tc-bar"><i style="width:${next ? Math.round(100 * (pts - TIERS_DRAFT[tierIx]) / (next - TIERS_DRAFT[tierIx])) : 100}%"></i></div>
            <span>${next ? `${(next - pts).toLocaleString('en-AU')} lifetime points to [Tier ${tierIx + 2}]. Your tier never drops.` : 'Top tier.'}</span></div></div>
        ${(C.gifts || []).length ? `<div class="ar-gifts"><div class="tc-label">Gifts · earned, never bought</div>${C.gifts.map((g, n) => `<div class="ar-gift ${g.unlocked ? 'open' : ''}">
          <div class="ar-art" ${g.art ? `style="background-image:url('${esc(g.art)}')"` : ''}><span class="ar-lock">${g.unlocked ? 'Unlocked' : 'Locked'}</span></div>
          <div class="ar-body"><span class="mono">${code('G', n + 1)}</span><b>${esc(g.title)}</b><p>${esc(g.blurb)}</p>
            <div class="ar-need"><span>${esc(g.needs)}</span>${g.version ? `<i>·</i><span>v${esc(g.version)}, always the newest</span>` : ''}</div>
            ${g.unlocked ? (g.ready ? `<button class="sk f" data-gift="${esc(g.id)}"><span>Open the booklet</span></button>` : '<span class="mono dim">Arriving with the next shelf update.</span>') : `<span class="mono dim">${esc(g.needs)} to unlock it.</span>`}</div></div>`).join('')}</div>` : ''}
        <div class="ar-counter">${prizes.map((i, n) => prize(i, n + 1)).join('') || '<p class="empty">No prizes on the counter yet.</p>'}</div>
        <p class="mono dim ar-draft">Draft: point amounts, tier names and how spending works are still being shaped.</p>
      </section></div>`);
    app.querySelectorAll('[data-want]').forEach(b => b.onclick = async () => { try { await api('POST', `/v1/store/${b.dataset.want}/want`); renderStore(); } catch (e) { toast(e.message); } });
    app.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { C.cat = b.dataset.cat; renderStore(); });
    $('#to-arcade').onclick = () => $('#arcade').scrollIntoView({ behavior: 'smooth', block: 'start' });
    // gifts open in a reader inside Catalyst; the file comes from the server only once it's unlocked
    app.querySelectorAll('[data-gift]').forEach(b => b.onclick = async () => {
      const g = (C.gifts || []).find(x => x.id === b.dataset.gift) || {}; b.disabled = true; const lbl = b.querySelector('span'), was = lbl.textContent; lbl.textContent = 'Opening…';
      try {
        const u = URL.createObjectURL(await call('giftFile', b.dataset.gift));
        const rd = document.createElement('div'); rd.className = 'reader fade-in';
        rd.innerHTML = `<div class="rd-bar"><span class="mono">${code('G', 1)}</span><b>${esc(g.title || 'Booklet')}</b><span class="mono dim">${g.version ? 'v' + esc(g.version) : ''}</span><span class="grow"></span>
          <a class="btn btn-quiet" href="${u}" target="_blank" rel="noopener">New tab</a><button class="btn btn-quiet" id="rd-close">Close</button></div><iframe title="${esc(g.title || 'Booklet')}" src="${u}"></iframe>`;
        document.body.append(rd);
        const shut = () => { rd.remove(); URL.revokeObjectURL(u); removeEventListener('keydown', esc_); };
        const esc_ = e => { if (e.key === 'Escape') shut(); }; addEventListener('keydown', esc_);
        rd.querySelector('#rd-close').onclick = shut;
      } catch (e) { toast(e.message); }
      b.disabled = false; lbl.textContent = was;
    });
  }



  // locked tabs (his 21 Dec): Community opens 15 Jan for verified players; Store + Arcade stay "coming soon" below VIP; unverified never get either
  function renderLocked(which) {
    const a = acc(), unv = a.rank === 'unverified';
    const t = which === 'store' ? { title: 'Store', no: 'S—000', when: 'Coming soon', line: 'Collector pieces, and the Arcade where points earned from play turn into prizes.' }
      : { title: 'Community', no: 'C—000', when: 'Opening soon', line: 'Top players, events, tournaments and every player\'s trophy case.' };
    shell(`<div class="page lockpage fade-in"><h1 class="page-title">${esc(t.title)}</h1>
      <div class="lk-banner"><div class="lk-in"><div class="lk-when">${unv ? 'Verify your Lucid ID to unlock' : esc(t.when)}</div><p>${esc(t.line)}</p></div></div></div>`);
  }


  // ---------- wishlist (his 21 Dec): every rank can wishlist; one explicit email choice per world; synced with the Lucid site's button ----------
  C.wish = new Map();
  const gameTitle = id => { const g = S.games.find(x => x.id === id); return g ? g.title : id; };
  async function loadWish() { try { const r = await api('GET', '/v1/me/wishlist'); C.wish = new Map(r.wishlist.map(w => [w.game, w.email_ok])); C.outNow = r.wishlist.filter(w => w.out_now); } catch {} }
  function wishBtn(g) {
    if (g.release !== 'upcoming') return ''; // only upcoming worlds (Scape); Fatal Frenzy comes out first
    const on = C.wish.has(g.id);
    return `<button class="btn btn-line wish-btn ${on ? 'on' : ''}" data-wish="${esc(g.id)}">${on ? icon.wished + ' On your wishlist' : icon.wish + ' Wishlist'}</button>`;
  }
  function closeModal() { $('#modal').innerHTML = ''; }
  // his 21 Dec: "YES" or "Not now", with one tick box (never pre-ticked) for the emails
  function askWish(id) {
    const t = gameTitle(id), on = C.wish.has(id), mail = !!C.wish.get(id);
    $('#modal').innerHTML = `<div class="dialog wish-dlg fade-in"><div class="wish-beam"></div>
      <div class="wish-k mono">${on ? 'On your wishlist' : 'Wishlist'}</div>
      <h2>${on ? esc(t) : `Wishlist ${esc(t)}?`}</h2>
      <label class="wish-tick"><input type="checkbox" id="wish-mail" ${on && mail ? 'checked' : ''}><i></i><span><b>Be first to know when it drops.</b> Plus news from the world, by email.</span></label>
      <div class="wish-row">${on ? `<button class="sk f" data-wc="save"><span>Save</span></button><button class="link" data-wc="remove">Remove from wishlist</button>`
        : `<button class="sk f" data-wc="yes"><span>Yes</span></button><button class="link" data-wc="cancel">Not now</button>`}</div></div>`;
    $('#modal').querySelectorAll('[data-wc]').forEach(b => b.onclick = async () => {
      const c = b.dataset.wc, ok = !!($('#wish-mail') || {}).checked; closeModal(); if (c === 'cancel') return;
      try {
        const r = c === 'remove' ? await api('DELETE', `/v1/wishlist/${id}`) : await api('POST', `/v1/wishlist/${id}`, { email_ok: ok });
        C.wish = new Map(r.wishlist.map(w => [w.game, w.email_ok]));
        toast(c === 'remove' ? `${t} is off your wishlist.` : ok ? `${t} is on your wishlist. You'll be first to know.` : `${t} is on your wishlist.`);
        render();
      } catch (e) { toast(e.message); }
    });
  }
  // his 21 Dec: when a wishlisted world comes out, the next time you open Catalyst: "<WORLD> OUT NOW" + Play, once
  function outNow(w) {
    const g = S.games.find(x => x.id === w.game), hero = g && g.artUrl ? (g.artUrl.hero || g.artUrl.cover) : '';
    $('#modal').innerHTML = `<div class="dialog out-dlg fade-in"><div class="out-art" ${hero ? `style="background-image:url('${esc(hero)}')"` : ''}></div>
      <div class="out-in"><div class="wish-k mono">From your wishlist</div><h2 class="out-t">${esc(w.title)} out now</h2>
      <div class="wish-row"><button class="sk f" id="out-play"><span>Play</span></button><button class="link" id="out-later">Later</button></div></div></div>`;
    const seen = () => w.demo ? 0 : api('POST', `/v1/wishlist/${w.game}/seen`).catch(() => {});
    $('#out-later').onclick = () => { closeModal(); seen(); };
    $('#out-play').onclick = () => { closeModal(); seen(); S.game = w.game; go('game');
      setTimeout(() => { const b = document.querySelector(`.detail .hero [data-play="${w.game}"], .detail .hero [data-playnew="${w.game}"]`); if (b) b.click(); }, 250); };
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-wish]'); if (b) { e.stopPropagation(); askWish(b.dataset.wish); } }, true);
  // from the Lucid site: ?wishlist=<game id> (agreed with the site thread); held until you're signed in, then asked once
  { const q = new URLSearchParams(location.search), w = q.get('wishlist');
    if (w && /^[a-z0-9-]{2,40}$/.test(w)) { sessionStorage.setItem('lucid.wish', w); q.delete('wishlist'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } }

  // ---------- Players room (owner only, his 21 Dec): real vs test accounts, the owned audience, ready for Brevo ----------
  async function renderRoom() {
    if (!ownerOn()) return go('library');
    if (!C.room) shell(`<div class="page"><h1 class="page-title">Players room</h1><p class="page-sub">Loading…</p></div>`);
    try { C.room = await api('GET', '/v1/admin/room'); } catch (e) { toast(e.message); return; }
    if (S.view !== 'room') return;
    const r = C.room, f = C.roomShow || 'player', t = r.totals, q = (C.roomQ || '').toLowerCase();
    const rows = r.players.filter(p => f === 'all' || (f === 'player' ? p.kind === 'player' : f === 'vip' ? p.rank === 'vip' || p.rank === 'moderator' : p.rank === f));
    const SPOT = { bot: 'Bot', unverified: 'Unverified', verified: 'Verified', vip: 'VIP', moderator: 'Moderator' };
    const when = x => x ? ago(x) : 'never';
    const stat = (n, label, cls = '') => `<div class="rm-stat ${cls}"><b>${n}</b><span class="mono">${label}</span></div>`;
    shell(`<div class="page room">
      <div class="rm-head"><div><h1 class="cm-title">Players room</h1><p class="page-sub">Only you can see this. Every Lucid ID, players and bots, and the audience you own. Find anyone and set their spot.</p></div>
        ${sk('Brevo list (CSV)', 'f', 'id="rm-csv"')}</div>
      <div class="rm-stats">${stat(t.real, 'Real players', 'on')}${stat(t.verified, 'Verified')}${stat(t.vip, 'VIP')}${stat(t.test, 'Bots', 'dim')}</div>
      ${(r.wishlists || []).length ? `<div class="rm-wish">${r.wishlists.map(w => `<div class="rm-wl">${icon.wished}<b>${esc(w.title)}</b><span class="mono">${w.players} wishlisted · ${w.email} want emails</span></div>`).join('')}</div>` : ''}
      <div class="rm-find"><input id="rm-q" class="search" type="search" placeholder="Find a player: name, @handle or email" value="${esc(C.roomQ || '')}" autocomplete="off" spellcheck="false"></div>
      <div class="chips">${[['player', 'All players'], ['unverified', 'Unverified'], ['verified', 'Verified'], ['vip', 'VIP and up'], ['bot', 'Bots'], ['all', 'Everyone']].map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" data-show="${k}">${l}</button>`).join('')}</div>
      <div class="rm-list">${rows.map((p, i) => `<div class="rm-row k-${p.kind}" data-find="${esc([p.display_name, p.handle, p.email].join(' ').toLowerCase())}" ${q && ![p.display_name, p.handle, p.email].join(' ').toLowerCase().includes(q) ? 'hidden' : ''}>
        <span class="mono rm-no">${code('P', r.players.indexOf(p) + 1)}</span><div class="me-dot">${initial(p)}</div>
        <div class="pl-main"><div class="pl-name">${esc(p.display_name)} <span class="mono dim">@${esc(p.handle)}</span> <span class="rm-tag s-${p.rank}">${SPOT[p.rank]}</span></div>
          <div class="pl-sub">${esc(p.email || '')} · ${esc(p.doors.join(' + ') || 'no door')} · joined ${esc(monthYear(p.joined))} · seen ${esc(when(p.last_seen))}</div></div>
        <div class="rm-nums"><span><b>${Number(p.points || 0).toLocaleString('en-AU')}</b> points</span><span><b>${p.hours}</b> h</span><span><b>${p.achievements}</b> ach</span><span><b>${p.medals}</b> medal${p.medals === 1 ? '' : 's'}</span></div>
        ${p.rank === 'moderator' ? '<span class="rm-spots mono dim">Moderator</span>' : `<div class="rm-spots" role="group" aria-label="Spot for @${esc(p.handle)}">${['bot', 'unverified', 'verified', 'vip'].map(k => `<button class="rm-spot ${p.rank === k ? 'on' : ''}" data-spot="${esc(p.handle)}|${k}">${SPOT[k]}</button>`).join('')}</div>`}</div>`).join('') || '<p class="empty">Nobody here yet.</p>'}</div>
      <p class="dim rm-foot">Bots never show in Community. Every account is in the nightly backup (3:17am). The Brevo list holds real players only; update choices arrive with sign-up verification.</p></div>`);
    app.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { C.roomShow = b.dataset.show; renderRoom(); });
    app.querySelectorAll('[data-spot]').forEach(b => b.onclick = async () => { const [h, k] = b.dataset.spot.split('|'); if (b.classList.contains('on')) return; try { C.room = await api('POST', `/v1/admin/room/${encodeURIComponent(h)}/rank`, { rank: k }); toast(`@${h} is now ${SPOT[k]}.`); renderRoom(); } catch (e) { toast(e.message); } });
    $('#rm-q').oninput = e => { C.roomQ = e.target.value; const v = C.roomQ.toLowerCase(); app.querySelectorAll('.rm-row').forEach(x => { x.hidden = !!v && !x.dataset.find.includes(v); }); };
    $('#rm-csv').onclick = async () => {
      try { const { csv, rows } = await api('GET', '/v1/admin/audience'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `lucid-audience-${new Date().toLocaleDateString('en-CA')}.csv`; a.click(); toast(`Brevo list downloaded: ${rows} real player${rows === 1 ? '' : 's'}.`); } catch (e) { toast(e.message); }
    };
  }

  // ---------- account: sign-in options, profile, access, backups ----------
  async function accountPanels() {
    const [d, ...apps] = await Promise.all([api('GET', '/v1/me/doors'), ...['catalyst', 'zeitgeist-hub'].map(a => api('GET', `/v1/id/apps/${a}/roles`).catch(() => null))]);
    const bk = roles().some(r => ['owner', 'admin'].includes(r)) ? await api('GET', '/v1/admin/backups').catch(() => null) : null;
    const door = (p, label) => { const l = d.links.find(x => x.provider === p); return `<div class="list-row"><span class="door">${icon[p]} ${label}${l ? ` <span class="mono dim">${esc(l.email || l.name)}</span>` : ''}</span>
      ${l ? `<button class="btn btn-quiet" data-unlink="${p}">Remove</button>` : d.available[p] ? `<button class="btn btn-quiet" data-link="${p}">Connect</button>` : '<span class="mono dim">Coming soon</span>'}</div>`; };
    const u = S.user || {};
    const RANK = { moderator: ['Moderator', 'Everything, including the Players room.'], vip: ['VIP', 'Early access: Community, Store and the Arcade.'], verified: ['Verified', 'Play every world. Community opens soon.'], unverified: ['Unverified', 'Play every world. Verify your Lucid ID to unlock Community and the Store.'] }[acc().rank] || ['Player', ''];
    let html = `<div class="panel"><h3>Your rank</h3><div class="list-row"><span><span class="rank-chip r-${esc(acc().rank)}">${RANK[0]}</span></span><span class="dim">${RANK[1]}</span></div></div>
      <div class="panel"><h3>Sign-in options</h3>
        <div class="list-row"><span class="door">✉ Email and password <span class="mono dim">${esc(d.email)}</span></span><span class="mono dim">${d.password ? 'On' : 'Not set'}</span></div>
        ${door('google', 'Google')}${door('discord', 'Discord')}
        <p class="dim" style="margin-top:var(--s3)">One Lucid ID, many doors. Connect more than one so you can always get back in.</p></div>
      <div class="panel"><h3>Your account is protected</h3>
        <div class="list-row"><span>Nightly backup of your account, achievements, medals and newest saves</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Any minute of the last 7 days can be restored</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Achievements and medals are never deleted, only added</span><span class="dot ok"></span></div>
        <div class="list-row"><span>Recovery code for when you forget your password</span><span class="dot ok"></span></div></div>
      <div class="panel"><h3>Profile</h3><div class="list-row"><span>Your profile, points, achievements and medals are visible to other players.</span></div>
        <div class="row" style="margin-top:var(--s3)"><button class="btn btn-quiet" id="my-profile">See my profile</button></div></div>`;
    if (acc().rank !== 'moderator') html += `<div class="panel"><h3>Delete your Lucid ID</h3><div class="list-row"><span>Removes your account, saves, achievements, medals and wishlist for good. Backups roll off within 35 days.</span></div>
        <div class="row" style="margin-top:var(--s3)"><button class="btn btn-quiet" id="del-me">Delete my Lucid ID</button></div></div>`;
    for (const a of apps.filter(Boolean)) {
      html += `<div class="panel"><h3>Access · ${esc(a.app === 'catalyst' ? 'Catalyst' : 'Zeitgeist Hub')}</h3>
        ${a.roles.map(r => `<div class="list-row"><span>${esc(r.display_name)} <span class="mono dim">@${esc(r.handle)}</span></span><span class="row"><span class="chip">${esc(r.role)}</span>${r.role === 'owner' && a.roles.filter(x => x.role === 'owner').length < 2 ? '' : `<button class="btn btn-quiet" data-revoke="${esc(a.app)}|${esc(r.handle)}|${esc(r.role)}">Remove</button>`}</span></div>`).join('')}
        <div class="row grant"><input id="g-${esc(a.app)}" placeholder="Player name" autocomplete="off"><select id="r-${esc(a.app)}">${(a.app === 'catalyst' ? ['vip'] : ['member', 'admin', 'owner']).map(r => `<option>${r}</option>`).join('')}</select><button class="btn btn-quiet" data-grant="${esc(a.app)}">Give access</button></div></div>`;
    }
    if (bk) html += `<div class="panel"><h3>Backups</h3>${bk.backups.slice(0, 5).map(b => `<div class="list-row"><span>${esc(b.day)}</span><span class="mono dim">${b.users || 0} accounts · ${b.medals || 0} earned · ${Math.max(1, Math.round((b.bytes || 0) / 1024))} KB</span></div>`).join('') || '<p>First backup runs tonight at 3:17am.</p>'}
      <div class="row" style="margin-top:var(--s3)"><button class="btn btn-quiet" id="bk-now">Back up now</button></div></div>`;
    const wire = () => {
      const again = () => renderAccount();
      const del = $('#del-me'); if (del) del.onclick = () => {
        const me = (S.user || {}).handle || '';
        $('#modal').innerHTML = `<div class="dialog fade-in"><h2>Delete your Lucid ID?</h2><p>This can't be undone. Your saves, achievements, medals and wishlist go with it. Type <b>${esc(me)}</b> to confirm.</p>
          <input id="del-h" autocomplete="off" spellcheck="false" placeholder="${esc(me)}"><div class="row" style="margin-top:var(--s4)"><button class="btn btn-quiet" id="del-no">Keep it</button><button class="btn btn-quiet btn-danger" id="del-yes">Delete for good</button></div></div>`;
        $('#del-no').onclick = closeModal;
        $('#del-yes').onclick = async () => { try { await api('DELETE', '/v1/me', { handle: $('#del-h').value }); ['lucid.session', 'lucid.user'].forEach(k => localStorage.removeItem(k)); location.replace('/'); } catch (e) { toast(e.message); } };
      };
      app.querySelectorAll('[data-link]').forEach(b => b.onclick = async () => { try { location.href = await call('oauthStart', b.dataset.link); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-unlink]').forEach(b => b.onclick = async () => { try { await api('DELETE', '/v1/me/doors/' + b.dataset.unlink); toast('Removed.'); again(); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-grant]').forEach(b => b.onclick = async () => { const a = b.dataset.grant; try { await api('POST', `/v1/id/apps/${a}/roles`, { handle: $('#g-' + a).value.trim(), role: $('#r-' + a).value }); toast('Access given.'); again(); } catch (e) { toast(e.message); } });
      app.querySelectorAll('[data-revoke]').forEach(b => b.onclick = async () => { const [a, handle, role] = b.dataset.revoke.split('|'); try { await api('DELETE', `/v1/id/apps/${a}/roles`, { handle, role }); toast('Access removed.'); again(); } catch (e) { toast(e.message); } });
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
    loadWish().then(() => { const w = sessionStorage.getItem('lucid.wish'); if (w) { sessionStorage.removeItem('lucid.wish'); if (S.games.some(g => g.id === w && g.release === 'upcoming')) askWish(w); } else if ((C.outNow || []).length && S.games.some(g => g.id === C.outNow[0].game)) outNow(C.outNow[0]);
      else if (acc().rank === 'vip' && S.games.some(g => g.release === 'upcoming')) { const g = S.games.find(x => x.release === 'upcoming'); outNow({ game: g.id, title: g.title, demo: true }); } /* his 21 Dec: VIPs see it on every open for now, to feel the mechanism */ else if (S.view === 'library' || S.view === 'game') render(); });
    call('me').then(r => { const had = JSON.stringify((S.user || {}).access); S.user = r.user; if (JSON.stringify(r.user.access) !== had) render(); }).catch(() => {});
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
  window.CATALYST = { nav, views: { community: renderCommunity, medals: renderCommunity, players: renderCommunity, player: renderPlayer, store: renderStore, room: renderRoom }, accountPanels, doorsHtml, wireDoors, boot, entered, wishBtn };
})();

// Entry gate (his 21 Dec): opening Catalyst feels like a special place. Browsers only allow full screen after a tap,
// so the first screen is one big Enter: it opens Catalyst full screen and shows a short "F to exit" pop-up.
(() => {
  const fromSite = new URLSearchParams(location.search).get('from') === 'lucid'; // his 21 Dec: only when you come through the site, not every visit
  if (fromSite) { const u = new URL(location.href); u.searchParams.delete('from'); history.replaceState(null, '', u.pathname + (u.search || '') + u.hash); }
  // his 21 Dec: also when you open the link signed out; signed in (auto log-in) skips it, unless you came through the site
  const signedOut = (() => { try { return !localStorage.getItem('lucid.session'); } catch { return true; } })();
  // his 21 Dec: signed in through a direct link = no Enter screen, so a short "Press F for full screen" prompt at the top instead
  const prompt = () => { if (document.fullscreenElement) return; const t = document.createElement('div'); t.className = 'fs-hint'; t.innerHTML = 'Press <b>F</b> for full screen'; document.body.append(t); setTimeout(() => t.classList.add('out'), 4200); setTimeout(() => t.remove(), 4800); };
  if (!fromSite && !signedOut && document.fullscreenEnabled && !document.fullscreenElement) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => setTimeout(prompt, 900)) : setTimeout(prompt, 900); return; }
  if (!(fromSite || signedOut) || !document.fullscreenEnabled || document.fullscreenElement || navigator.webdriver) return; // e.g. iPhone: no full screen, no gate (automated test browsers skip it too)
  const gate = document.createElement('div');
  gate.className = 'gate';
  gate.innerHTML = `<div class="gate-beam"></div><div class="gate-in"><div class="gate-kicker">Lucid</div><h1 class="gate-title">Catalyst</h1>
    <p class="gate-sub">Every world, one home.</p><button class="sk f gate-go" id="gate-go"><span>Enter</span></button>
    <div class="gate-hint">Opens full screen · press F to exit · <button id="gate-skip">stay windowed</button></div></div>`;
  const hint = () => { const t = document.createElement('div'); t.className = 'fs-hint'; t.innerHTML = 'Press <b>F</b> to exit full screen'; document.body.append(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3200); };
  const close = () => { gate.classList.add('out'); setTimeout(() => gate.remove(), 450); };
  const enter = async () => { try { await document.documentElement.requestFullscreen(); hint(); } catch {} close(); };
  const start = () => { document.body.append(gate); const b = gate.querySelector('#gate-go'); b.onclick = enter; b.focus(); gate.querySelector('#gate-skip').onclick = close;
    gate.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); enter(); } }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

// The LUCID mark (sign-in screen and rail) goes back to the Lucid site's home page, same tab (his 21 Dec).
document.addEventListener('click', e => { const m = e.target.closest('.mark'); if (m && !document.querySelector('.player')) location.href = 'https://ashahmeetsworld.github.io/lucid/'; });

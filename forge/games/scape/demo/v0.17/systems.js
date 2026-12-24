// =====================================================================================================================
// v0.12 · SYSTEMS (systems.js, spliced after story.js): coins and the satchel (I), pick-ups, the outland folk and their
// small jobs, the general store, the outlands' live step (region name, the dog's beat on the way home, the pond line).
// Placeholder lines: quiet, specific, Australian spelling, role tags only, never naming the theme.
// =====================================================================================================================
// FULL_CIRCLE_SEEDS: small things that mean nothing yet, kept so a later act can pay them off.
//   button  · a brass button with an anchor on it, in the dirt at the old gate's foot (whose coat? the shack keeper's late husband?)
//   photo   · the corner of an old photo at the empty cabin's step: two cups on a table, a hand, part of a dog's ear
//   soldier · a tin toy soldier, paint worn off one arm, pushed into the hedge by the home paddock (Grandma's boy's? the boy's own?)
//   marble  · a blue glass marble at the lookout, with a white swirl that looks like the creek from up there
//   letter  · the post rider's year-old letter for the empty cabin (who wrote it; who never collected it)
const FULL_CIRCLE_SEEDS = ['button', 'photo', 'soldier', 'marble', 'letter'];
const ITEMS = {
  eggs: {name: 'Grandma\'s eggs', key: true, d: 'A dozen, in her good basket. Mind the basket.'},
  bell: {name: 'Little brass bell', key: true, d: 'It rang once on its own. It hasn\'t since.'},
  hen: {name: 'A runaway hen', key: true, d: 'Warm, cross, and heavier than she looks.'},
  letter: {name: 'Letter for the cabin', key: true, d: 'Addressed in pencil. The stamp is older than you are.'},
  smoker: {name: 'Bee smoker', key: true, d: 'Still smells of smoke and wax.'},
  button: {name: 'Brass button', key: true, d: 'An anchor on it. Off a good coat, once.'},
  photo: {name: 'Photo corner', key: true, d: 'Two cups on a table, a hand, the tip of a dog\'s ear.'},
  soldier: {name: 'Toy soldier', key: true, d: 'Tin. The paint is worn off one arm, like someone held it there.'},
  marble: {name: 'Blue marble', key: true, d: 'A white swirl inside, like the creek from up high.'},
  shroom: {name: 'Field mushroom', v: 2, d: 'Brown cap, pink gills. The store will take them.'},
  berry: {name: 'Blackberries', v: 2, d: 'From the hedge. Your fingers are purple now.'},
  bloom: {name: 'Wildflowers', v: 1, d: 'A little bunch. They\'ll last a day in a jar.'},
  feather: {name: 'Magpie feather', v: 1, d: 'Black and white, with a blue shine.'},
  apple: {name: 'Windfall apple', v: 1, d: 'One bruise. Still good.'},
  honey: {name: 'Jar of honey', v: 6, d: 'Dark, from the orchard hives.'},
  biscuit: {name: 'Ginger biscuit', v: 2, buy: 3, d: 'Wrapped in paper. A bit soft.'},
  treat: {name: 'Dog biscuit', v: 1, buy: 2, d: 'Shaped like a bone, because of course it is.'},
  twine: {name: 'Ball of twine', v: 1, buy: 3, d: 'Useful for everything, eventually.'},
  oil: {name: 'Lamp oil', v: 3, buy: 5, d: 'A small tin. Smells like Grandma\'s porch.'},
  pencil: {name: 'Stub of pencil', v: 1, buy: 1, d: 'Sharpened with a knife.'},
};
// 10 x 10 icons: '.' clear
const ICONS = {
  coin: [{o: '5a3c10', y: 'f2c848', l: 'fff0a0', d: 'c8902a'}, ['...oooo...', '..oyyyyo..', '.oyllyydo.', 'oylyyyyydo', 'oyyyddyydo', 'oyyyddyydo', 'oyyyyyyddo', '.oyyyyddo.', '..oddddo..', '...oooo...']],
  eggs: [{o: '3a2418', b: 'ab7644', d: '8e5c34', w: 'f6f2e2', s: 'd8ccb8'}, ['..........', '...ww.ww..', '..wwswwsw.', '.oooooooo.', '.obdbdbdbo', '.odbdbdbdo', '.obdbdbdbo', '..odbdbdo.', '...oooooo.', '..........']],
  bell: [{o: '5a3c10', y: 'f2c848', l: 'fff0a0', r: 'd84a3a'}, ['....rr....', '...r..r...', '....oo....', '...oyyo...', '..oylyyo..', '..oylyyo..', '.oylyyyyo.', 'oooooooooo', '....oo....', '..........']],
  hen: [{o: '2a1a14', w: 'f6f2e2', s: 'c8c0a8', r: 'd84a3a', y: 'f2c848'}, ['..r.......', '.rr.......', '.owo......', 'yowwo.....', '.owwwwwoo.', '.owswwwwwo', '.owwsswwo.', '..owwwwo..', '...y..y...', '..yy.yy...']],
  letter: [{o: '3a2a20', w: 'f4ecdc', s: 'd8ccb8', r: 'c8443a'}, ['..........', 'oooooooooo', 'owswwwwsro', 'owwswwswro', 'owwwsswwwo', 'owwwwwwwwo', 'owsswwwwwo', 'oooooooooo', '..........', '..........']],
  smoker: [{o: '2a2226', m: '8a8e96', l: 'c8ccd8', b: '8a5c34', s: 'b8b6c0'}, ['.....s.s..', '......s...', '....omo...', '...omlmo..', '..omlmmo..', '..omlmmobb', '..ommmmobb', '..omlmmo..', '...oooo...', '..........']],
  button: [{o: '5a3c10', y: 'c8902a', l: 'f2c848', d: '7a5420'}, ['..........', '...oooo...', '..olllyo..', '.olyldyyo.', '.olddddyo.', '.oyydyyyo.', '.oyddddyo.', '..oyyyyo..', '...oooo...', '..........']],
  photo: [{o: '2a2226', w: 'e8dcc0', p: '8a7a68', d: '5a4a40', b: 'b8a888'}, ['oooooooo..', 'owwwwwwo..', 'owpbppo...', 'owbdpo....', 'owpdo.....', 'owpo......', 'owo.......', 'oo........', '..........', '..........']],
  soldier: [{o: '1a1418', r: 'c8443a', b: '3a4a8a', s: 'e8c8a0', k: '2a2a2a', g: 'a8a8b0'}, ['...ooo....', '...oko....', '...oso....', '..orrro...', '.gorrrro..', '.g.orbo...', '...obbo...', '...ob.bo..', '...ok.ko..', '...oo.oo..']],
  marble: [{o: '1a2a4a', b: '3a6ad0', l: '8ab8f8', w: 'f4f8ff'}, ['..........', '...oooo...', '..obbbbo..', '.obwlbbbo.', '.obbwwbbo.', '.obbblwbo.', '.obbbbbbo.', '..obbbbo..', '...oooo...', '..........']],
  shroom: [{o: '2a1a14', r: 'c87a3a', l: 'e8a860', w: 'f4ecdc'}, ['..........', '...oooo...', '..orrlro..', '.orllrrro.', 'oooooooooo', '....ww....', '....ww....', '...owwo...', '...oooo...', '..........']],
  berry: [{o: '1a1428', g: '3b7c3a', b: '4a2a6a', l: '8a6ac0'}, ['....gg....', '...gg.....', '..oooo....', '.oblbbo...', '.obbbbo...', '.obbblboo.', '..oobbblo.', '...obbbbo.', '....oooo..', '..........']],
  bloom: [{o: '2a3a1a', g: '58994a', p: 'c6a2ea', w: 'f6eefc', y: 'f2c848'}, ['.p...w....', 'pyp.wyw...', '.p.g.w.p..', '..g.g.pyp.', '...ggg.p..', '....g.g...', '....gg....', '....g.....', '...ooo....', '..........']],
  feather: [{o: '1a1a22', w: 'f4ecdc', k: '2a2a34', b: '4a6ac8'}, ['.......kk.', '......kkb.', '.....kkb..', '....wkb...', '...wwk....', '..wwk.....', '..wk......', '.ok.......', 'o.........', '..........']],
  apple: [{o: '3a1410', r: 'd8402e', d: 'a82a22', l: 'ff8a6a', g: '58994a', b: '6c4026'}, ['.....b....', '....bgg...', '..oooooo..', '.orlrrrdo.', '.orlrrrdo.', '.orrrrrdo.', '.orrrrddo.', '..orrddo..', '...oooo...', '..........']],
  honey: [{o: '3a2418', y: 'e8a830', l: 'f8d070', w: 'f4ecdc', c: 'c8a06a'}, ['..oooooo..', '..occcco..', '.oooooooo.', '.olyyyyyo.', '.olywwyyo.', '.olywwyyo.', '.olyyyyyo.', '.oyyyyyyo.', '..oooooo..', '..........']],
  biscuit: [{o: '5a3418', b: 'c88a4a', l: 'e8b070', d: 'a06a34'}, ['..........', '..oooooo..', '.oblbblbo.', '.obbdbbbo.', '.olbbbdbo.', '.obbdbblo.', '.obbbbbbo.', '..oooooo..', '..........', '..........']],
  treat: [{o: '5a3418', b: 'e8c890', d: 'c8a070'}, ['..........', '.oo....oo.', 'obbo..obbo', 'obbboobbbo', '.obbbbbbo.', '.obbbbbdo.', 'obbdoobbbo', 'obbo..obbo', '.oo....oo.', '..........']],
  twine: [{o: '4a3a20', t: 'c8b070', d: 'a08850', l: 'e8d8a0'}, ['..........', '...oooo...', '..otltdo..', '.otdtltdo.', '.oltdtdlo.', '.otdltdto.', '.odtdtlto.', '..otdtdo..', '...oooo..t', '.......ttt']],
  oil: [{o: '2a2226', m: '6a7a8a', l: 'a8b8c8', r: 'c8443a'}, ['....oo....', '....om....', '..oooooo..', '.ommmmmmo.', '.olrrrrmo.', '.olrrrrmo.', '.olmmmmmo.', '.ommmmmmo.', '..oooooo..', '..........']],
  pencil: [{o: '2a1a14', y: 'f2c848', d: 'c8902a', w: 'e8c8a0', k: '2a2a2a'}, ['..........', '........k.', '.......wk.', '......ywo.', '.....yyo..', '....ydo...', '...ydo....', '..ooo.....', '..........', '..........']],
};
function iconURL(id) {
  const I = ICONS[id] || ICONS.coin; const c = document.createElement('canvas'); c.width = c.height = 10; const x = c.getContext('2d');
  I[1].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && I[0][ch]) { x.fillStyle = '#' + I[0][ch]; x.fillRect(i, j, 1, 1); } })); return c.toDataURL();
}
const ICON_URL = {}; for (const k in ICONS) ICON_URL[k] = iconURL(k);
// ---- the satchel --------------------------------------------------------------------------------------------------------------
const inv = {coins: 0, bag: {}, picked: {}, quests: {}};
function invReset() { inv.coins = 0; inv.bag = {}; inv.picked = {}; inv.quests = {}; coinSync(); }
function invSave() { return {coins: inv.coins, bag: {...inv.bag}, picked: {...inv.picked}, quests: {...inv.quests}}; }
function invLoad(d) { invReset(); if (!d) return; inv.coins = d.coins || 0; Object.assign(inv.bag, d.bag || {}); Object.assign(inv.picked, d.picked || {}); Object.assign(inv.quests, d.quests || {}); coinSync(); }
function invAdd(id, n = 1) { if (id === 'coin') { inv.coins += n; coinSync(true); return; } inv.bag[id] = (inv.bag[id] || 0) + n; }
function invTake(id, n = 1) { if (!inv.bag[id] || inv.bag[id] < n) return false; inv.bag[id] -= n; if (!inv.bag[id]) delete inv.bag[id]; return true; }
const invHas = id => (inv.bag[id] || 0) > 0 || items.has(id);
// ---- DOM: a coin chip by the clock, the satchel, the store -------------------------------------------------------------------
const UI_CSS = `
#coins{position:fixed;right:18px;top:12px;z-index:4;pointer-events:none;display:none;align-items:center;gap:8px;font:600 clamp(15px,1.3vw,20px)/1 "Pixelify Sans",sans-serif;color:#fff3dc;
  background:#161a30dd;border:2px solid #080a14;border-radius:8px;padding:5px 10px 4px 6px;box-shadow:inset 0 1px 0 #9aa6e0,inset 0 3px 0 #4a5488,0 3px 0 #080a14}
#coins.on{display:flex}#coins img,.sat img{image-rendering:pixelated}#coins img{width:20px;height:20px}#coins.pop{animation:cpop .35s}
@keyframes cpop{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}
body.titling #coins,body.carding #coins,body.fight #coins{display:none!important}
.sat{position:fixed;inset:0;z-index:15;display:none;align-items:center;justify-content:center;background:#05040ab0}
.sat.on{display:flex}
.sat .box{min-width:min(92vw,640px);max-width:min(94vw,760px);background:#161a30f4;border:3px solid #080a14;border-radius:12px;padding:18px 22px 16px;color:#fff3dc;
  font:600 clamp(15px,1.3vw,19px)/1.35 "Pixelify Sans",sans-serif;box-shadow:inset 0 1px 0 #9aa6e0,inset 0 3px 0 #4a5488,inset 0 -5px 0 #0e1122,0 6px 0 #080a14}
.sat .hd{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px}
.sat .hd h2{margin:0;font-size:1.25em;color:#f4ecdc}
.sat .purse{display:flex;align-items:center;gap:8px;background:#0e1122;border:2px solid #2c3254;border-radius:8px;padding:4px 10px}
.sat .purse img{width:22px;height:22px}
.sat .tabs{display:flex;gap:8px;margin-bottom:10px}
.sat .tabs span{padding:4px 12px 3px;border:2px solid #080a14;border-radius:7px;background:#0e1122;color:#9a94b4;cursor:pointer}
.sat .tabs span.sel{background:#f4ecdc;color:#3a2618;box-shadow:inset 0 -3px 0 #c8b490}
.sat .grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.sat .slot{position:relative;aspect-ratio:1;background:#0e1122;border:2px solid #2c3254;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer}
.sat .slot img{width:70%;height:70%}
.sat .slot.sel{border-color:#f2b45a;box-shadow:0 0 0 2px #f2b45a55}
.sat .slot b{position:absolute;right:4px;bottom:1px;font-size:.8em;color:#fff3dc;text-shadow:0 2px 0 #000}
.sat .desc{min-height:3.1em;margin-top:12px;padding:8px 12px;background:#0e1122;border-radius:8px;color:#e9e4f2}
.sat .desc i{display:block;font-style:normal;color:#f2b45a}
.sat .foot{margin-top:10px;font-size:.78em;color:#9a94b4}
.sat .foot kbd{font:13px system-ui,sans-serif}
.sat .cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sat .col h3{margin:0 0 6px;font-size:.95em;color:#9a94b4}
.sat .row{display:flex;align-items:center;gap:10px;padding:5px 8px;border:2px solid transparent;border-radius:7px;cursor:pointer}
.sat .row img{width:26px;height:26px}
.sat .row .p{margin-left:auto;display:flex;align-items:center;gap:4px;color:#f2c848}
.sat .row .p img{width:16px;height:16px}
.sat .row.sel{border-color:#f2b45a;background:#0e1122}
.sat .row.off{opacity:.45}
`;
{ const st = document.createElement('style'); st.textContent = UI_CSS; document.head.appendChild(st); }
const coinEl = document.createElement('div'); coinEl.id = 'coins'; coinEl.innerHTML = `<img src="${ICON_URL.coin}" alt=""><span>0</span>`; document.body.appendChild(coinEl);
function coinSync(pop) { coinEl.querySelector('span').textContent = inv.coins; coinEl.classList.toggle('on', inv.coins > 0 || Object.keys(inv.bag).length > 0);
  if (pop) { coinEl.classList.remove('pop'); void coinEl.offsetWidth; coinEl.classList.add('pop'); } }
const satEl = document.createElement('div'); satEl.className = 'sat'; satEl.id = 'satchel'; document.body.appendChild(satEl);
const shopEl = document.createElement('div'); shopEl.className = 'sat'; shopEl.id = 'shop'; document.body.appendChild(shopEl);
const sat = {open: false, tab: 0, i: 0}, shop = {open: false, col: 0, i: 0, msg: ''};
const uiOpen = () => sat.open || shop.open;
function satList() {
  if (sat.tab === 0) return Object.keys(inv.bag).filter(k => ITEMS[k] && !ITEMS[k].key).map(k => [k, inv.bag[k]]);
  const keys = [...items].filter(k => ITEMS[k]).map(k => [k, 1]); for (const k of Object.keys(inv.bag)) if (ITEMS[k] && ITEMS[k].key && !keys.some(q => q[0] === k)) keys.push([k, inv.bag[k]]);
  return keys;
}
function satDraw() {
  const L = satList(); sat.i = Math.max(0, Math.min(sat.i, 17));
  const slots = []; for (let i = 0; i < 18; i++) { const it = L[i]; slots.push(`<div class="slot${i === sat.i ? ' sel' : ''}" data-i="${i}">${it ? `<img src="${ICON_URL[it[0]] || ICON_URL.coin}" alt="">${it[1] > 1 ? `<b>${it[1]}</b>` : ''}` : ''}</div>`); }
  const cur = L[sat.i], I = cur && ITEMS[cur[0]];
  satEl.innerHTML = `<div class="box"><div class="hd"><h2>Satchel</h2><div class="purse"><img src="${ICON_URL.coin}" alt=""><span>${inv.coins} coins</span></div></div>
    <div class="tabs"><span data-t="0" class="${sat.tab === 0 ? 'sel' : ''}">Items</span><span data-t="1" class="${sat.tab === 1 ? 'sel' : ''}">Key items</span></div>
    <div class="grid">${slots.join('')}</div>
    <div class="desc">${I ? `<i>${I.name}${I.v ? ` · worth ${I.v}` : ''}</i>${I.d}` : sat.tab === 0 ? 'Things you find and buy go here. The store in the haven lane buys forage.' : 'Things that matter, or might one day.'}</div>
    <div class="foot"><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> look · <kbd>Tab</kbd>/<kbd>Q</kbd> switch pocket · <kbd>I</kbd> or <kbd>Esc</kbd> close</div></div>`;
  satEl.querySelectorAll('.slot').forEach(e => e.addEventListener('click', () => { sat.i = +e.dataset.i; satDraw(); }));
  satEl.querySelectorAll('.tabs span').forEach(e => e.addEventListener('click', () => { sat.tab = +e.dataset.t; sat.i = 0; satDraw(); }));
}
function satOpen(on) { if (on && (TITLE || cut || convo || talk.on || shop.open || scene === 'dungeon' || scene === 'hear')) return; sat.open = on; satEl.classList.toggle('on', on); if (on) { for (const k in keys) keys[k] = false; satDraw(); } }
// ---- the store: buys forage and odds, sells a few things -------------------------------------------------------------------------
const STOCK = ['biscuit', 'treat', 'twine', 'oil', 'pencil'];
function shopRows() { const buy = STOCK.map(k => ({k, p: ITEMS[k].buy, ok: inv.coins >= ITEMS[k].buy}));
  const sell = Object.keys(inv.bag).filter(k => ITEMS[k] && !ITEMS[k].key && ITEMS[k].v).map(k => ({k, p: ITEMS[k].v, n: inv.bag[k], ok: true})); return [buy, sell]; }
function shopDraw() {
  const [buy, sell] = shopRows(), cols = [buy, sell]; shop.i = Math.max(0, Math.min(shop.i, Math.max(0, cols[shop.col].length - 1)));
  const row = (r, c, i) => `<div class="row${shop.col === c && shop.i === i ? ' sel' : ''}${r.ok ? '' : ' off'}" data-c="${c}" data-i="${i}"><img src="${ICON_URL[r.k]}" alt=""><span>${ITEMS[r.k].name}${r.n > 1 ? ' ×' + r.n : ''}</span><span class="p"><img src="${ICON_URL.coin}" alt="">${r.p}</span></div>`;
  const cur = cols[shop.col][shop.i];
  shopEl.innerHTML = `<div class="box"><div class="hd"><h2>General store</h2><div class="purse"><img src="${ICON_URL.coin}" alt=""><span>${inv.coins} coins</span></div></div>
    <div class="cols"><div class="col"><h3>Buy</h3>${buy.map((r, i) => row(r, 0, i)).join('')}</div><div class="col"><h3>Sell</h3>${sell.length ? sell.map((r, i) => row(r, 1, i)).join('') : '<div class="row off">Nothing they want, yet. Mushrooms, berries, flowers...</div>'}</div></div>
    <div class="desc">${shop.msg ? `<i>${shop.msg}</i>` : ''}${cur ? ITEMS[cur.k].d : ''}</div>
    <div class="foot"><kbd>↑</kbd><kbd>↓</kbd> choose · <kbd>←</kbd><kbd>→</kbd> buy / sell · <kbd>Enter</kbd> trade · <kbd>Esc</kbd> done</div></div>`;
  shopEl.querySelectorAll('.row[data-c]').forEach(e => e.addEventListener('click', () => { shop.col = +e.dataset.c; shop.i = +e.dataset.i; shopAct(); }));
}
function shopAct() {
  const [buy, sell] = shopRows(), r = (shop.col ? sell : buy)[shop.i]; if (!r) return;
  if (shop.col === 0) { if (inv.coins < r.p) { shop.msg = 'Not enough coins.'; } else { inv.coins -= r.p; invAdd(r.k); shop.msg = 'Bought: ' + ITEMS[r.k].name + '.'; coinSync(true); } }
  else { invTake(r.k); inv.coins += r.p; shop.msg = 'Sold: ' + ITEMS[r.k].name + '. Ta.'; coinSync(true); }
  shopDraw();
}
function shopOpen(on) { shopHook13(on); shop.open = on; shop.msg = ''; shopEl.classList.toggle('on', on); if (on) { for (const k in keys) keys[k] = false; shopDraw(); } else saveGame('shop'); }
addEventListener('keydown', e => {
  if (TITLE) return;
  if (e.code === 'KeyI' && !e.repeat && !shop.open) { satOpen(!sat.open); e.preventDefault(); e.stopImmediatePropagation(); return; }
  if (sat.open) { e.stopImmediatePropagation(); e.preventDefault();
    if (e.code === 'Escape') satOpen(false);
    else if (e.code === 'Tab' || e.code === 'KeyQ') { sat.tab = 1 - sat.tab; sat.i = 0; }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') sat.i = (sat.i + 1) % 18; else if (e.code === 'ArrowLeft' || e.code === 'KeyA') sat.i = (sat.i + 17) % 18;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') sat.i = (sat.i + 6) % 18; else if (e.code === 'ArrowUp' || e.code === 'KeyW') { if (sat.i < 6) { sat.tab = 1 - sat.tab; sat.i = 0; } else sat.i -= 6; }
    if (sat.open) satDraw(); return; }
  if (shop.open) { e.stopImmediatePropagation(); e.preventDefault();
    const [buy, sell] = shopRows(), n = (shop.col ? sell : buy).length;
    if (e.code === 'Escape' || e.code === 'Backspace') shopOpen(false);
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') shop.i = n ? (shop.i + 1) % n : 0; else if (e.code === 'ArrowUp' || e.code === 'KeyW') shop.i = n ? (shop.i + n - 1) % n : 0;
    else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'KeyA' || e.code === 'KeyD') { shop.col = 1 - shop.col; shop.i = 0; shop.msg = ''; }
    else if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) shopAct();
    if (shop.open) shopDraw(); }
}, true);
// ---- pick-ups ---------------------------------------------------------------------------------------------------------------
// [id, item, n, scene, x, y]
const PICKS = [
  ['c1', 'coin', 1, 'wild', 2486, 3792], ['c2', 'coin', 1, 'wild', 1884, 3946], ['c3', 'coin', 1, 'wild', 2150, 2946], ['c4', 'coin', 1, 'wild', 3050, 2876], ['c5', 'coin', 1, 'wild', 1340, 2240],
  ['c6', 'coin', 1, 'wild', 2604, 1716], ['c7', 'coin', 1, 'wild', 960, 4720], ['c8', 'coin', 1, 'wild', 4166, 1990], ['c9', 'coin', 1, 'wild', 2210, 1610], ['c10', 'coin', 1, 'wild', 3780, 3226],
  ['p1', 'coin', 3, 'wild', 486, 3448, 'purse'], ['p2', 'coin', 3, 'wild', 1704, 1556, 'purse'], ['p3', 'coin', 2, 'wild', 3330, 2846, 'purse'],
  ['s1', 'shroom', 1, 'wild', 3310, 2960], ['s2', 'shroom', 1, 'wild', 3624, 2850], ['s3', 'shroom', 1, 'wild', 3948, 2604], ['s4', 'shroom', 1, 'wild', 4106, 2096], ['s5', 'shroom', 1, 'wild', 2920, 2800],
  ['b1', 'berry', 1, 'wild', 1700, 3892], ['b2', 'berry', 1, 'wild', 2700, 4040], ['b3', 'berry', 1, 'wild', 2250, 3800], ['b4', 'berry', 1, 'wild', 1630, 4822],
  ['f1', 'bloom', 1, 'wild', 1600, 2800], ['f2', 'bloom', 1, 'wild', 2104, 2220], ['f3', 'bloom', 1, 'wild', 1206, 2630], ['f4', 'bloom', 1, 'wild', 2340, 1250],
  ['e1', 'feather', 1, 'wild', 1060, 2420], ['e2', 'feather', 1, 'wild', 2560, 4310],
  ['a1', 'apple', 1, 'wild', 2762, 1812], ['a2', 'apple', 1, 'wild', 2846, 1846], ['a3', 'apple', 1, 'wild', 2904, 1784],
  ['t1', 'button', 1, 'wild', 4196, 1656], ['t2', 'photo', 1, 'wild', 1290, 2214], ['t3', 'soldier', 1, 'wild', 2244, 3726], ['t4', 'marble', 1, 'wild', 1004, 2468],
  ['k1', 'smoker', 1, 'wild', 926, 2474, null, () => inv.quests.smoker === 'asked'],
].map(([id, item, n, sc, x, y, spr, when]) => ({id, item, n, scene: sc, x, y, spr: spr || ({coin: 'coin', shroom: 'shroom', berry: 'berry', bloom: 'bloom', feather: 'feather', apple: 'berry'})[item] || 'trinket', when}));
const pickLive = p => !inv.picked[p.id] && (!p.when || p.when());
for (const p of PICKS) if (p.item !== 'coin') INTERACT[p.scene].push({x: p.x, y: p.y + 2, r: 16, label: 'to pick up', badge: [p.x, p.y - 20], when: () => pickLive(p),
  act() { inv.picked[p.id] = true; invAdd(p.item, p.n); const I = ITEMS[p.item];
    puff(p.x, p.y - 4, 0, -20, 'rgba(255,240,180,A)', 0, 0, .5, 1);
    say2([['boy', FIRSTS[p.item] || ('You pick up: ' + I.name.toLowerCase() + '.')]], () => { if (!inv.quests.tipI) { inv.quests.tipI = 1; tip('inv', 'Press <b>I</b> to look in your satchel', 4); } saveGame('pick'); }); }});
const FIRSTS = {button: 'A brass button in the dirt by the gatepost. An anchor on it.', photo: 'Under the step: the torn corner of a photo. Two cups, a hand, the tip of an ear.',
  soldier: 'Pushed deep in the hedge: a tin soldier. Someone held his arm so long the paint wore off.', marble: 'A blue marble in a crack in the rock. The swirl inside looks like the creek.',
  smoker: 'The beekeeper\'s smoker, tucked under the bench. Still smells of smoke and wax.', shroom: 'A field mushroom. Brown cap, pink underneath.', berry: 'Blackberries. Most of them make it into the satchel.',
  bloom: 'A little bunch of wildflowers.', feather: 'A magpie feather, blue in the light.', apple: 'A windfall apple. One bruise.'};
function pickStep() {
  for (const p of PICKS) { if (p.scene !== scene || p.item !== 'coin' || !pickLive(p)) continue;
    if (Math.abs(hero.x - p.x) < 9 && hero.y - p.y > -6 && hero.y - p.y < 8) { inv.picked[p.id] = true; invAdd('coin', p.n); sfx.coin && sfx.coin();
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; puff(p.x, p.y - 3, Math.cos(a) * 30, Math.sin(a) * 18 - 10, 'rgba(255,230,120,A)', 0, 0, .45, 1); }
      if (!inv.quests.tipC) { inv.quests.tipC = 1; say(p.n > 1 ? 'A little purse with ' + p.n + ' coins in it.' : 'A coin, half in the dirt.', 2.6); } } }
}
function pickItems(items_, a, b, t) {
  for (const p of PICKS) { if (p.scene !== scene || !pickLive(p)) continue; if (Math.abs(p.x - hero.x) > 340 || Math.abs(p.y - hero.y) > 220) continue;
    items_.push({x: p.x, y: p.y, hw: 3, hh: 6, d: () => { const bob = p.item === 'coin' ? Math.round(Math.sin(anim * 3 + p.x) * 1) : 0; wlSprAt(p.spr, p.x, p.y + bob, a, b, t);
      if ((Math.floor(anim * 2 + p.x * .01) % 4) === 0) { g.fillStyle = 'rgba(255,250,220,.9)'; g.fillRect(p.x + 2, p.y - 6 + bob, 1, 1); g.fillRect(p.x + 1, p.y - 5 + bob, 3, 1); g.fillRect(p.x + 2, p.y - 4 + bob, 1, 1); } }}); }
}
// ---- the outland folk (role tags; reused townsfolk sheets as placeholders) -------------------------------------------------------
Object.assign(ROLES, {farmer: 'Neighbour', postie: 'Post rider', beekeeper: 'Beekeeper', fisher: 'Fisher', woodcutter: 'Woodcutter', birder: 'Birdwatcher', shack: 'Shack keeper', drover: 'Drover',
  storekeeper: 'Storekeeper', librarian: 'Librarian', innkeeper: 'Innkeeper', barista: 'Cafe owner', reader: 'Reader', traveller: 'Traveller', laner: 'Lane local', child: 'Kid', hen: '', offering: '', mound: ''});
function quester(id, x, y, row, talk_, opt) { const f = folk(id, 'wild', x, y, row, [], opt); INTERACT.wild.push({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; talk_(f); }}); return f; }
const pay = (n, why) => { invAdd('coin', n); say(`+${n} coins`, 2); saveGame(why); };
quester('farmer', 1206, 4730, 4, f => {
  if (!inv.quests.hen) { inv.quests.hen = 'asked'; say2([['farmer', 'Morning! You\'re Grandma\'s young one, aren\'t you. Look at you, all legs.'], ['farmer', 'One of my hens got out again. She always heads for the old creek bridge, silly thing.'],
    ['farmer', 'Bring her back and there\'s a few coins in it for you.']], () => saveGame('quest')); }
  else if (inv.quests.hen === 'asked' && invHas('hen')) { invTake('hen'); inv.quests.hen = 'done'; say2([['farmer', 'There she is. Look at the state of her. Ta, love.'], ['farmer', 'Here. Don\'t spend it all on biscuits.']], () => pay(8, 'hen')); }
  else if (inv.quests.hen === 'asked') say2([['farmer', 'Down the lane, past the paddock, to where the bridge used to be. She\'ll be fussing about in the reeds.']]);
  else say2([['farmer', ['That bridge went two winters back. Council keeps saying spring.', 'Tell your Gran the ewes are fat as butter this year.', 'Shut the gate behind you. Every gate, every time.'][f.line++ % 3]]]);
});
quester('postie', 2268, 2944, 5, f => {
  if (!inv.quests.letter) { inv.quests.letter = 'asked'; invAdd('letter'); say2([['postie', 'Can\'t get the bike up the cabin trail. Not with this knee.'], ['postie', 'Letter for the old cabin, up past the lookout path. Been carrying it near a year.'],
    ['postie', 'Pop it in their box for me? Nobody\'s home. Never is.'], ['boy', 'You take the letter.']], () => saveGame('quest')); }
  else if (inv.quests.letter === 'posted') { inv.quests.letter = 'done'; say2([['postie', 'Delivered? Good. That\'s off my conscience, anyway.']], () => pay(3, 'letter')); }
  else if (inv.quests.letter === 'asked') say2([['postie', 'West at the crossroads, then up the right fork. The box with the flag up.']]);
  else say2([['postie', ['Every road out here, I\'ve worn a rut in it.', 'Your gran writes to her sister every week. Same joke on every envelope.', 'The haven\'s got a proper post office. Well. A box in the store.'][f.line++ % 3]]]);
}, {r: 26});
quester('beekeeper', 3226, 1626, 3, f => {
  if (!inv.quests.smoker) { inv.quests.smoker = 'asked'; say2([['beekeeper', 'Stand still. They\'re cranky today. So am I.'], ['beekeeper', 'Lost my smoker. Left it up the lookout when I went for a sit, I reckon.'],
    ['beekeeper', 'Fetch it and you can have a jar. Best honey this side of the creek.']], () => saveGame('quest')); }
  else if (inv.quests.smoker === 'asked' && invHas('smoker')) { invTake('smoker'); inv.quests.smoker = 'done'; invAdd('honey'); say2([['beekeeper', 'That\'s the one. Here, a jar for Grandma. And a bit for your pocket.']], () => pay(5, 'smoker')); }
  else if (inv.quests.smoker === 'asked') say2([['beekeeper', 'The lookout. West off the crossroads, up the rocks. Under the bench, probably.']]);
  else say2([['beekeeper', ['Bees are cranky in the wind. Same as me.', 'Apples are early. Take a windfall if you see one.', 'Honey\'s a week off. Come back with a jar and I\'ll fill it.'][f.line++ % 3]]]);
});
folk('fisher', 'wild', 1668, 1496, 2, ['Swimming hole\'s cold till Christmas. After that it\'s only freezing.', 'The old bridge went in the big wet, two winters back. Took the lot.', 'Fish don\'t bite when the wind\'s from the east. Never have.']);
folk('woodcutter', 'wild', 3902, 2872, 6, ['Ironbark. Splits like it\'s got a grudge.', 'Smoko\'s at ten. And eleven. And whenever the billy boils.', 'My dad cut this patch, and his dad. Same axe, three new handles.', 'Tea\'s in the billy if you want it. It\'s stewed, mind.']);
folk('birder', 'wild', 1036, 2474, 9, ['Clear day, you can see the haven roofs from here.', 'Those old stones out past the woods? We used to picnic there when I was little. Ants, mostly.', 'Magpies nest by the creek. They\'ll have a go at you in spring.']);
folk('shack', 'wild', 4040, 1096, 0, ['That mound\'s hummed since my nan\'s day.', 'I trim the lanterns on the mound. Somebody ought to.', 'Someone sat on that log by the water every morning this week. Quiet type.']);
folk('drover', 'wild', 2366, 4036, 8, ['Mind the gates. Leave them how you found them.', 'Your Gran\'s dog\'s a good worker. Better than mine.', 'Road\'s long to the haven, but it\'s a good road.']);
for (const id of ['fisher', 'woodcutter', 'birder', 'shack', 'drover']) { const f = FOLK.find(q => q.id === id); INTERACT.wild.push({x: () => f.x, y: () => f.y, r: f.r, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); }
// the haven's rooms: the cafe, the store (the storekeeper opens the counter), the library, the inn; and the lane's own sign
function roomFolk(id, sc, x, y, row, lines, opt = {}) { const f = folk(id, sc, x, y, row, lines, opt);
  INTERACT[sc].push({x: () => f.x, y: () => f.y + (opt.reach || 0), r: opt.r || 24, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; if (opt.act) opt.act(f); else say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); return f; }
roomFolk('barista', 'cafe', 238, 72, 1, ['Sit anywhere. The window table gets the morning.', 'Lemon slice is yesterday\'s. Still the best thing on the bench.', 'We open when the lanterns go out, and close when they come back on.'], {r: 30, reach: 26});
roomFolk('reader', 'cafe', 120, 168, 7, ['Shh. I\'m at the good part.', 'Third time through this one. It ends different if you read it slow.', 'Chess? I only know how the horse moves.']);
roomFolk('storekeeper', 'store', 206, 76, 3, ['Have a look. If we haven\'t got it, you don\'t need it.', 'Back again? Good. Shelves don\'t dust themselves, but customers help.', 'Letters for the outlands go in the tin by the till.'], {r: 30, reach: 30,
  act(f) { say2([['storekeeper', f.lines[f.line++ % f.lines.length]]], () => shopOpen(true)); }});
roomFolk('child', 'store', 252, 152, 5, ['Mum says I can have one lolly if I don\'t touch the jar.', 'I\'m minding the stove. It\'s a very important job.', 'Have you been past the grey fence? Me neither.']);
roomFolk('librarian', 'library', 262, 84, 4, ['Quiet voices, kind hands. Returns go in the box by the door.', 'The old maps are on the left. The older maps are in my head.', 'Somebody keeps borrowing the bird book and leaving feathers in it.'], {r: 30, reach: 30});
roomFolk('laner', 'library', 58, 120, 9, ['I come in for the warm. The reading\'s a bonus.', 'The window seat\'s mine from two till four. Everyone knows.', 'There\'s a book in here about the road out your way. Nobody\'s ever borrowed it.']);
roomFolk('innkeeper', 'inn', 254, 76, 2, ['Rooms are full of hay-carters till Sunday. The fire\'s free, though.', 'Boots off the hearth, please. Last fella melted his.', 'Kettle\'s always on.'], {r: 30, reach: 30});
roomFolk('traveller', 'inn', 92, 108, 6, ['Walked up from the coast. Took me a fortnight and a pair of soles.', 'Good fire. I\'ve been talking to it all afternoon.', 'Every town\'s got one road in. This one\'s got a few more than it lets on.']);
INTERACT.wild.push({x: 3197, y: 522, r: 18, label: 'to read', badge: [3197, 482], act: lineTo('sign', 'Lantern Lane. Down: the orchard and the hives, the long way round. Back: the market.')});
// the runaway hen by the washed-out bridge; the cabin's mailbox takes the letter; the offerings stay where they are
const HEN = {x: 470, y: 3456, hx: 470, hy: 3456, t: 0, face: 1};
INTERACT.wild.push({x: () => HEN.x, y: () => HEN.y, r: 18, label: 'to pick up', badge: () => [HEN.x, HEN.y - 16], when: () => inv.quests.hen === 'asked' && !invHas('hen'),
  act() { invAdd('hen'); say2([['hen', 'You scoop up the hen. She complains the whole time.']], () => saveGame('hen')); }});
INTERACT.wild.unshift({x: FK.mailbox[0], y: FK.mailbox[1] + 2, r: 16, label: 'to post the letter', badge: [FK.mailbox[0], FK.mailbox[1] - 28], when: () => inv.quests.letter === 'asked' && invHas('letter'),
  act() { invTake('letter'); inv.quests.letter = 'posted'; say2([['mailbox', 'You slip the letter in. The flag was already up. You leave it up.']], () => saveGame('letter')); }});
INTERACT.wild.push({x: 4986, y: 3036, r: 16, label: 'to look', badge: [4986, 3010], act: lineTo('offering', 'A bowl of old coins on a stump, and flowers, some fresh. You leave them where they are.')});
INTERACT.wild.push({x: 4300, y: 1034, r: 16, label: 'to look', badge: [4300, 1006], when: () => !story.ranger, act: lineTo('mound', 'Bowls and flowers at the door. Somebody keeps the lanterns trimmed.')});
INTERACT.wild.push({x: 4340, y: 2979, r: 16, label: 'to read', badge: [4340, 2941], act: lineTo('sign', 'A post with no board left on it. Someone has tied a strip of red cloth round it, faded pink.')});
INTERACT.wild.push({x: 466, y: 3426, r: 16, label: 'to read', badge: [466, 3392], act: lineTo('sign', 'BRIDGE OUT. Go round by the road. (Someone has added: "which road?")')});
INTERACT.wild.push({x: 3366, y: 4060, r: 18, label: 'to read', badge: [3366, 4024], act: lineTo('sign', 'Private. Gate locked. Stock about. (The padlock is newer than the gate.)')});
INTERACT.wild.push({x: 3270, y: 1602, r: 16, label: 'to read', badge: [3270, 1566], act: lineTo('sign', 'HIVES. Walk slow. Talk nice.')});
INTERACT.wild.push({x: 2353, y: 4014, r: 18, label: 'to read', badge: [2353, 3974], act: lineTo('sign', 'Up: the crossroads and the haven. Left: back paddocks, the neighbour\'s. Right: the dam paddock. Down: home.')});
INTERACT.wild.push({x: 2291, y: 1668, r: 18, label: 'to read', badge: [2291, 1628], act: lineTo('sign', 'Up: the haven. Left: the swimming hole. Right: the orchard and the hives.')});
INTERACT.wild.push({x: 3885, y: 2848, r: 18, label: 'to read', badge: [3885, 2808], act: lineTo('sign', 'Back: the crossroads. Up: the old gate. Down: the woodcutter\'s camp. The fourth arm has come off and been propped against the post.')});
INTERACT.wild.push({x: 1181, y: 4748, r: 18, label: 'to read', badge: [1181, 4708], act: lineTo('sign', 'Up: the back paddock track. Left: the creek (bridge out). Right: Grandma\'s.')});
INTERACT.wild.push({x: 2264, y: 2934, r: 14, label: 'to sit', badge: [2264, 2904], when: () => inv.quests.letter, act: lineTo('boy', 'You sit a minute. A lizard on the warm board looks at you, then doesn\'t.')});
INTERACT.wild.push({x: 952, y: 2452, r: 14, label: 'to sit', badge: [952, 2422], act: lineTo('boy', 'From up here the whole country is laid out: the paddocks, the creek like a shoelace, the haven roofs. East, the woods go dark.')});
INTERACT.wild.push({x: 1050, y: 4744, r: 16, label: 'to look', badge: [1050, 4708], act: lineTo('boy', 'The trough is full and green at the edges. A water spider skates across.')});
function wlNpcBlock(px, py) { if (Math.abs(px - HEN.x) < 4 && Math.abs(py - HEN.y) < 3 && inv.quests.hen === 'asked' && !invHas('hen')) return true; return false; }
function wlLiveItems(items_, a, b, t, n) {
  pickItems(items_, a, b, t);
  if (inv.quests.hen === 'asked' && !invHas('hen')) items_.push({x: HEN.x, y: HEN.y, hw: 4, hh: 7, d: () => wlSprAt('hen', Math.round(HEN.x), Math.round(HEN.y), a, b, t, HEN.face > 0)});
}
// ---- the outlands' live step ----------------------------------------------------------------------------------------------------
let wlRegionNow = '', wlPondSaid = false;
function wlStep(dt) {
  wlCritStep(dt); pickStep();
  HEN.t += dt; if (Math.random() < dt * .5) { const nx = HEN.hx + (Math.random() - .5) * 30, ny = HEN.hy + (Math.random() - .5) * 14; if (!wlBlock(nx | 0, ny | 0)) { HEN.face = nx > HEN.x ? 1 : -1; HEN.x = nx; HEN.y = ny; } }
  const r = wlRegion(hero.x, hero.y); if (r !== wlRegionNow) { wlRegionNow = r; const el = document.getElementById('lookname'); if (el) el.textContent = r; }
  // the dog's beat: on the way home, at the crossroads, once both errands are done
  wlStep13(dt);                                                                            // v0.13: the days, the chase, the dam (story13.js)
  if (story.called && !story.ranger && !wlPondSaid && Math.hypot(hero.x - 4180, hero.y - 1300) < 200) { wlPondSaid = true; say('Someone is sitting by the water.', 3); }
}
// the coin and the bark
// v0.14: no sound effects (his call): the coin and the bark are seen, not heard
// an old save from before the big map: reset with a notice
{ let old = false; try { old = OLD_SAVE_KEYS.some(k => localStorage.getItem(k)) && !localStorage.getItem(SAVE_KEY); if (old) OLD_SAVE_KEYS.forEach(k => localStorage.removeItem(k)); } catch (e) {}
  if (old) { const n_ = document.createElement('div'); n_.id = 'oldsave'; n_.textContent = 'The outlands have been redrawn since your last visit, so your old save was reset. Sorry about that.';
    n_.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:30;font:600 16px "Pixelify Sans",sans-serif;color:#fff3dc;background:#161a30ee;border:2px solid #080a14;border-radius:8px;padding:8px 14px';
    document.body.appendChild(n_); setTimeout(() => n_.remove(), 9000); } }
// ---- hooks for the playtest bot and the map renderer -------------------------------------------------------------------------
function wlMap(sc) {   // the whole outlands, day, at 1/sc: ground, the three holes, every prop
  const c = document.createElement('canvas'); c.width = Math.ceil(WL.w / sc); c.height = Math.ceil(WL.h / sc); const x = c.getContext('2d'); x.imageSmoothingEnabled = true;
  for (let j = 0; j < WL.h / 256; j++) for (let i = 0; i < WL.w / 256; i++) x.drawImage(wlChunk(i, j, 'day'), Math.floor(i * 256 / sc), Math.floor(j * 256 / sc), Math.ceil(256 / sc) + 1, Math.ceil(256 / sc) + 1);   // v0.14: no hairline gaps between chunks on the map
  const HI = {ranch: img.out[LOOK].bg.day, haven: img.haven.bg.day, circle: img.circle.bg.day};
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; x.drawImage(HI[k], H_.x / sc, H_.y / sc, H_.w / sc, H_.h / sc); }
  for (const o of [...WL_OBJ].sort((p, q) => p.y - q.y)) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; x.drawImage(WATL.day, sx, sy, w, h, (o.x - ax) / sc, (o.y - ay) / sc, w / sc, h / sc); }
  return c.toDataURL('image/png');
}
function wlHooks() { return {FK, WD, OLDGATE, RANGER_SPOT, LANE, LANE_DOORS, CAFE_DOOR, WL_ENTRY, WL, WL_HOLES, WL_GATES, WL_ROADS, wlBlock, LEAD_W, LEAD_STOPS, lead, inv, PICKS, satOpen, shopOpen, get sat() { return sat; }, get shopS() { return shop; }, wlRegion, J1, J2, J3, J4,
  WL_OBJ, WL_CRIT, FULL_CIRCLE_SEEDS, ITEMS, wlMap, polyPt, invAdd, keys, LEAD_OUT, get wlReady() { return WL_READY; }, dogLeading, HEN, uiOpen, free, unstick}; }

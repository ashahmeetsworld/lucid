// ===== ka2.js · ACT 1 CARRIES ON INTO ACT 2'S CITY PIER (Ashah's ask 25 Dec 2026) =================================================
// The black after "End of Act 1" opens on the city's black water and skyline instead of fading back up on the deck. The city is a DRAFT
// (games/scape/havens-act2), packed on its own as #cityA2Src. It is only read once the boat sails off, runs in its own frame with everything
// out here paused, and is thrown away after. It never touches a Scape save: Act 1 is finished and saved before it opens. Where he's standing
// in the city sits in its own key, one per save slot, so a reload puts him back there. The older look isn't drawn yet: today's boy walks it.
const A2 = {on: '', fr: null, ready: false, want: null, t0: 0};
const mark2 = v => { const k = 'scape.act2.at.' + SAVE_KEY; try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) {} return null; };
const done2 = () => { try { return scene === 'sea8' && !!rr8().done21; } catch (e) { return false; } };
function load2() { if (A2.fr) return; const src = document.getElementById('cityA2Src'); if (!src) return; const fr = A2.fr = document.createElement('iframe'); A2.ready = false; fr.id = 'cityFrame'; fr.title = 'The city'; fr.allow = 'autoplay';
  fr.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;background:#05060e;z-index:99999;visibility:hidden;pointer-events:none'; fr.srcdoc = src.textContent.replace(/@@\/script/g, '</' + 'script'); document.body.appendChild(fr); }
function drop2() { if (A2.fr) A2.fr.remove(); A2.fr = null; A2.ready = false; A2.on = ''; A2.want = null; }
// black out here, and stay black till the city's up. If it can't come up, the deck comes back as it always did
function city2(at) { if (A2.on) return; load2(); A2.on = 'wait'; A2.want = at || {}; A2.t0 = performance.now(); X39.busy = true; hero.moving = false; blackout = 1; for (const k in keys) keys[k] = false; }
function open2() { const w = A2.fr.contentWindow; A2.on = 'city'; for (const k in keys) keys[k] = false; try { if (window.S20 && S20.hold) S20.hold(true); } catch (e) {} mark2({t: Date.now(), ...A2.want}); A2.fr.style.visibility = ''; A2.fr.style.pointerEvents = ''; w.focus(); w.HAVEN_GO(A2.want.x ? [A2.want.x, A2.want.y, A2.want.d] : null); }
function spot2() { if (A2.on !== 'city') return; try { const h = A2.fr.contentWindow.__h; if (h.id === 'city' && !h.going) mark2({x: Math.round(h.hero.x), y: Math.round(h.hero.y), d: h.hero.dir, t: Date.now()}); } catch (e) {} }
setInterval(spot2, 1500); addEventListener('pagehide', spot2); document.addEventListener('visibilitychange', () => { if (document.hidden) spot2(); });
function deck2() { blackout = 1; cardDim = 0; cardText = ''; document.body.classList.remove('carding'); X39.busy = true; hero.moving = false; runCut([{at: .2, dur: 1.4, during: k => { blackout = 1 - k; }}, {at: 1.7, fn: () => { blackout = 0; X39.busy = false; questSync(); uiSync(); }}]); }
addEventListener('message', e => { if (e.data !== 'scape-haven-out' || A2.on !== 'city' || !A2.fr || e.source !== A2.fr.contentWindow) return; mark2(null); drop2(); last = performance.now(); for (const k in keys) keys[k] = false; focus(); try { if (window.S20 && S20.hold) S20.hold(false, 1.6); } catch (er) {} deck2(); });
{ const s0 = step; step = function (t) {
    if (A2.on === 'city') { last = performance.now(); return void requestAnimationFrame(step); }                        // nothing out here moves while he's in the city
    if (A2.on === 'wait') { if (TITLE) drop2(); else { blackout = 1; if (A2.ready) { if (cut) cut = null; blackout = 1; if (A2.want.save) { delete A2.want.save; X39.save = null; saveGame('r8-end'); } open2(); last = performance.now(); return void requestAnimationFrame(step); }
      if (performance.now() - A2.t0 > 20000) { console.warn('city page did not open'); drop2(); deck2(); rest6('r8-end'); } } }
    return s0(t); }; }
addEventListener('message', e => { if (e.data === 'scape-haven-ready' && A2.fr && e.source === A2.fr.contentWindow) A2.ready = true; });
// the end of the crossing: called in the black, once Act 1 is finished and he's put on the deck. true = the city takes it from here
function end2() { if (!document.getElementById('cityA2Src')) return false; S17().lastRest = {sc: scene, x: hero.x, y: hero.y}; cardDim = 0; cardText = ''; document.body.classList.remove('carding'); city2({save: 1}); return true; }
// from a save that's already past the end: up at the front of the boat
for (const q of INTERACT.sea8) if (q.x === BOW8[0] && q.y === BOW8[1]) { const l0 = q.label, a0 = q.act, L = v => typeof v === 'function' ? v() : v; q.label = () => done2() ? 'to go ashore' : L(l0); q.act = () => { if (!done2()) return a0(); X39.busy = true; load2(); runCut([{at: 0, dur: .8, during: k => { blackout = k; }}, {at: .85, fn: () => { blackout = 1; city2(); }}]); }; }
{ const q0 = quest21; quest21 = function () { return s21_() >= 4 && rr8().done21 ? 'That\'s the end of Act 1. You can go ashore from the front of the boat.' : q0(); }; }   // DRAFT wording, Ashah's to change
// Continue: if he was in the city, back to the same spot; the jump starts there too
{ const l0 = loadGame; loadGame = function () { drop2(); let d = null; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {} const m = d && d.act2 ? {} : mark2(), o = l0.apply(this, arguments); if (d && d.act2) { mark2(null); delete d.act2; try { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) {} } if (o && m && done2()) city2({x: m.x, y: m.y, d: m.d}); else if (m) mark2(null); return o; }; const n0 = newGame; newGame = function () { drop2(); mark2(null); return n0.apply(this, arguments); }; }
// the jump
{ const i = JUMP27.findIndex(j => j[1] === 'Ep 21 · The look back'); if (i >= 0) { const d = JSON.parse(JUMP27[i][2]), s = d.story.s17; for (const o of [s, ...Object.values(s)]) if (o && typeof o === 'object' && o.s21 === 3) { o.s21 = 4; o.done21 = 1; o.sick = 1; } Object.assign(d, {x: 330, y: 254, dir: 3, act2: 1}); JUMP27.push(['act2city', 'Act 2 · The city pier', JSON.stringify(d)]); JG28.push([9, 'Act 2, first drafts', [['act2', 'The city', [JUMP27.length - 1]]]]); }
  // the headings had slipped one row (Ep 14 · The show sat under episode 15): every start goes back under its own episode, and empty headings go
  const ix = f => JUMP27.map((j, k) => f(j[1]) ? k : -1).filter(k => k >= 0);
  for (const m of JG28) for (const e of m[2]) { if (typeof e[0] === 'number') e[2] = ix(t => t.startsWith('Ep ' + e[0] + ' ·')); else if (e[0] === 'old') e[2] = ix(t => t === 'Older ep · ' + e[1]); }
  for (const m of JG28) m[2] = m[2].filter(e => e[2].length); for (let k = JG28.length - 1; k >= 0; k--) if (!JG28[k][2].length) JG28.splice(k, 1); }
// a save that's only in slot 2, 3 or 4 left Continue greyed out after a reload, until the menu was moved
if (TITLE && !SLOT.saved && !jump27.saved) menuSync();

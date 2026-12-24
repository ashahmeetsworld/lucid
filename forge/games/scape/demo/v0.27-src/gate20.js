// BROWSER GATE (his ask 8 Dec 2026): browsers block sound until the first key or click, so the page opens on pure black with one
// small "Press [Enter]" prompt. Only Enter opens it (his ask); it unlocks the audio and opens the title menu with its theme already playing.
// BROWSER BUILDS ONLY: leave this out of any desktop/app build later (his words: "if we get some sort of file to play thats not in browser later, then dont include it").
// Injected right after <body> so its capture listeners run before the game's menu keys.
(() => {
  const css = document.createElement('style'); css.textContent = '#gate20{position:fixed;inset:0;z-index:2147483647;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .5s}' +
    '#gate20 i{display:flex;align-items:center;gap:.45em;font:600 14px/1 "Pixelify Sans",sans-serif;font-style:normal;color:#fff3dc;text-shadow:0 2px 0 #1a0f0a,1px 0 0 #1a0f0a,-1px 0 0 #1a0f0a}' +
    '#gate20 b{font-weight:600;background:#f4ecdc;color:#3a2618;text-shadow:none;padding:5px 10px 4px;border:2px solid #1a0f0a;border-radius:6px;box-shadow:inset 0 -4px 0 #c8b490,0 3px 0 #1a0f0a}' +
    'body:has(#gate20:not(.go)) #fsbtn{z-index:2147483647!important;opacity:1!important}' +
    '#gate20.go{opacity:0;pointer-events:none}';
  document.head.appendChild(css);
  const d = document.createElement('div'); d.id = 'gate20'; d.innerHTML = '<i><span>Press</span><b>Enter</b></i>'; document.body.appendChild(d);   // same look as the in-game prompts
  let eatUp = false;
  const kick = () => { if (window.S20 && S20.kick) S20.kick(); else setTimeout(kick, 100); };
  const fsOK = e => e.target && e.target.closest && e.target.closest('#fsbtn');   // the full screen button works on the black screen too (his ask)
  const fs = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); };
  const eat = e => { e.stopImmediatePropagation(); e.preventDefault(); };
  const up = e => { if (eatUp && e.key === 'Enter') { eat(e); eatUp = false; } };
  const open = e => {
    if (d.classList.contains('go')) return;
    if (fsOK(e)) return;
    eat(e);
    if (e.type === 'keydown' && e.code === 'KeyF' && !e.repeat) { fs(); return; }
    if (e.type !== 'keydown' || e.key !== 'Enter') return;   // his ask: only Enter opens it
    eatUp = true;
    d.classList.add('go'); setTimeout(() => d.remove(), 600); kick();
    removeEventListener('keydown', open, true); removeEventListener('pointerdown', open, true); 
    setTimeout(() => removeEventListener('click', block, true), 400);
    setTimeout(() => removeEventListener('keyup', up, true), 1500);
  };
  const block = e => { if (!fsOK(e) && !d.classList.contains('go')) eat(e); };
  addEventListener('keydown', open, true); addEventListener('pointerdown', open, true); addEventListener('click', block, true); addEventListener('keyup', up, true);
  window.__gate20 = true;
})();

// ---- ON THE LUCID PLATFORM (his call 12 Dec 2026: keep Press Enter; only the full screen button changes): Lucid's own
// full screen button covers ours, so ours is hidden there. Everything else stays the same.
(() => {
  const onLucid = () => { try { if (window.lucidPlatform) return true; } catch (e) {}
    const anc = location.ancestorOrigins ? [...location.ancestorOrigins].join(' ') : '';
    return /lucid-platform/i.test(anc + ' ' + document.referrer + ' ' + location.hostname); };
  const go = () => { if (window.__lucid20) return; window.__lucid20 = true;
    const st = document.createElement('style'); st.textContent = '#fsbtn{display:none!important}'; document.head.appendChild(st); };
  if (onLucid()) go(); else { let n = 0; const t = setInterval(() => { if (onLucid()) { clearInterval(t); go(); } if (++n > 20) clearInterval(t); }, 150); }
})();

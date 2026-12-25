// ===== CATALYST QUIET (ranch thread, 25 Dec) =====
// Catalyst opens the game in a frame on top of its own library page, and that page kept going underneath: its videos looped, the banner swapped to a new video every 7 s,
// and each cloud save redrew it. While a game is open the page is not displayed. The rule only matches while the game's frame exists, so closing the game brings it straight back.
(() => { try { if (parent === window || !parent.lucid || !parent.document.querySelector('body > .player')) return; const d = parent.document; if (d.getElementById('quiet-behind-game')) return;
  const s = d.createElement('style'); s.id = 'quiet-behind-game'; s.textContent = 'body:has(> .player) > #app { display: none !important; }'; d.head.appendChild(s); } catch (e) {} })();

// ===== kfolk.js · v0.35.1 · NO INVISIBLE PEOPLE (his catch 13 Dec 2026: "Invisible people") ====================================
// Some folk have two "to talk" spots (their first one, plus a later quest's). The old v0.18 pass tied only the FIRST spot to the
// person's visibility, so when a person is away (e.g. the farmer on day 3) the second spot still said "Enter to talk" to thin air.
// Now every "to talk" spot standing on a person follows that person: no person drawn, no prompt. Runs once all spots exist.
function folk35Bind() {
  for (const sc in INTERACT) { const L = INTERACT[sc]; if (!Array.isArray(L)) continue;
    for (const q of L) { if (q.f35 || q.label !== 'to talk' || typeof q.x !== 'function' || typeof q.y !== 'function') continue; let qx, qy; try { qx = q.x(); qy = q.y(); } catch (e) { continue; }
      const fs = FOLK.filter(f_ => f_.scene === sc && Math.abs(f_.x - qx) < .01 && qy - f_.y >= -.01 && qy - f_.y <= 40); if (!fs.length) continue;
      const w0 = q.when; q.f35 = true; q.w035 = w0;
      q.when = () => fs.some(f_ => { try { return !f_.when || f_.when(); } catch (e) { return false; } }) && (!w0 || w0()); } } }
folk35Bind(); setTimeout(folk35Bind, 0); setTimeout(folk35Bind, 3000);
{ const sp35 = startPlay; startPlay = function () { folk35Bind(); return sp35.apply(this, arguments); }; }
window.__folk35 = {folk35Bind};

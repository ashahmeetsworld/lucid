// ===== kd3.js · v0.35.2 · DAY 3 READS AT A GLANCE (his catch 13 Dec 2026: "I can't figure out the hen or the bucket") ===========
// 1. The bucket: at the empty farm's shed the generic "to peek in" won the prompt, so pressing Enter gave a look line and never
//    the bucket. While her bucket is waiting (day 3, step 1) the shed's door spot is the bucket's alone: badge over the door, a
//    wider reach, and the look/peek prompt stays quiet there.
// 2. The hen: the neighbour is gone (the farm is empty), but a stray talk spot let him hand out his hen errand invisibly. A save
//    holding that errand has it quietly put away (the hen goes back where she was), and the hen is never offered while he's away.
{ const i = INTERACT.wild.findIndex(q => q.label === 'to look in the shed');
  if (i >= 0) { const q = INTERACT.wild.splice(i, 1)[0]; Object.assign(q, {x: 326, y: 3614, r: 30, badge: [326, 3574]}); INTERACT.wild.unshift(q); } }
const d3Shed35 = (x, y) => Math.hypot(x - 328, y - 3606) < 44;
for (const q of INTERACT.wild) { if (typeof q.label !== 'function' && q.label !== 'to peek in' && q.label !== 'to look') continue;
  const w0 = q.when; q.when = () => { if (typeof d3s31 === 'function' && d3s31() === 1) { let x, y; try { x = typeof q.x === 'function' ? q.x() : q.x; y = typeof q.y === 'function' ? q.y() : q.y; } catch (e) { x = y = -999; }
      if (d3Shed35(x, y)) return false; } return !w0 || w0(); }; }
const farmerAway35 = () => { const f = FOLK.find(q => q.id === 'farmer'); try { return !!(f && f.when && !f.when()); } catch (e) { return false; } };
function hen35Tidy() { if (!farmerAway35() || !inv || !inv.quests || inv.quests.hen !== 'asked') return; delete inv.quests.hen; if (invHas('hen')) invTake('hen'); }
{ const q = INTERACT.wild.find(o => o.label === 'to pick up' && typeof o.x === 'function' && /HEN/.test(String(o.x)));
  if (q) { const w0 = q.when; q.when = () => !farmerAway35() && (!w0 || w0()); } }
{ const sp35d = startPlay; startPlay = function () { const r = sp35d.apply(this, arguments); try { hen35Tidy(); } catch (e) {} return r; }; }
window.__d335 = {hen35Tidy, farmerAway35};
// 3. The half-wild hen lived under the big trees west of the farm (100, 3730): drawn under the canopy and out of reach. She now
//    lives in the open grass by the farm, and when she dodges she stays in that patch, on open ground, in view.
const HEN35_BOX = [196, 3712, 270, 3776];
{ HEN17.x = 226; HEN17.y = 3744;
  const q = INTERACT.wild.find(o => o.label === 'to catch the hen');
  if (q) { q.r = 26; const a0 = q.act; q.act = function () { const x0 = HEN17.x, y0 = HEN17.y; const r = a0.apply(this, arguments);
      if (HEN17.x !== x0 || HEN17.y !== y0) { const [a, b2, c, d] = HEN35_BOX; let nx = Math.min(c, Math.max(a, HEN17.x)), ny = Math.min(d, Math.max(b2, HEN17.y));
        if (Math.hypot(nx - hero.x, ny - hero.y) < 22) nx = nx < (a + c) / 2 ? c - 6 : a + 6;
        for (let k = 0; k < 12 && !free(nx, ny); k++) { nx = a + Math.random() * (c - a); ny = b2 + Math.random() * (d - b2); }
        HEN17.x = nx; HEN17.y = ny; } return r; }; } }

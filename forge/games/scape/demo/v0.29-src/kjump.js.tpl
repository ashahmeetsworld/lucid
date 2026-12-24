// ===== kjump.js · v0.35.2 · THE JUMP MENU FOLLOWS THE SEASON (his ask 13 Dec 2026: "this menu needs to be updated") ============
// One start per episode, 1 to 21, grouped by milestone. Episodes 1-3 keep the day beats; every later start is a real save taken by
// the season bot as it played the live build through (saveGame at each episode's start), so items, party and flags are right.
// Same flow as before: pick a start, pick a slot; it saves as you play and Continue picks it up.
{ const OLD = JUMP27.slice(), NEW = __NEWJUMPS__;
  const pick = i => OLD[i];
  const L = [
    ['Ep 1 · Day 1 · the chores', pick(0)], ['Ep 1 · Day 2 · eggs for the haven', pick(1)], ['Ep 1 · Day 2 · the first haven', pick(2)],
    ['Ep 2 · The spirit wood', pick(3)],
    ['Ep 3 · Day 3 · morning', pick(4)], ['Ep 3 · Day 3 · the dam', pick(5)]];
  for (const [n, t, save] of NEW) L.push(['Ep ' + n + ' · ' + t, ['ep' + n, '', save]]);
  JUMP27.splice(0, JUMP27.length, ...L.filter(x => x[1]).map(([t, j]) => [j[0], t, j[2]]));
  const at = t => JUMP27.findIndex(j => j[1] === t), ep = n => JUMP27.map((j, i) => j[1].startsWith('Ep ' + n + ' ·') ? i : -1).filter(i => i >= 0);
  const E = (n, t) => [n, t, ep(n)];
  JG28.splice(0, JG28.length,
    [1, 'The ranch', [E(1, 'Three days at the ranch'), E(2, 'The spirit wood'), E(3, 'When things get crazy')]],
    [2, 'Alone', [E(4, 'Visiting Hour'), E(5, 'The Tree on the Line'), E(6, 'The Night Bus')]],
    [3, 'Found', [E(7, 'The Arrow Tree'), E(8, 'The Humming Dark'), E(9, 'The Cut')]],
    [4, 'The road east', [E(10, 'Rain'), E(11, 'Outlander Law'), E(12, 'The Lighthouse')]],
    [5, 'Kindlewick', [E(13, 'The Wax Carts'), E(14, 'Lantern Night')]],
    [6, 'The fells', [E(15, 'The Grey Orchard'), E(16, 'The Old One')]],
    [7, 'Under', [E(17, 'Under the Square'), E(18, 'Bad Papers'), E(19, 'Daylight')]],
    [8, 'The port', [E(20, 'The Port'), E(21, 'Across Anyway')]]);
  for (const m of JG28) m[2] = m[2].filter(e => e[2].length);
  for (let i = JG28.length - 1; i >= 0; i--) if (!JG28[i][2].length) JG28.splice(i, 1); }
// the episode's name comes up as you land, so where you're up to is obvious (only on the jump itself; the first save clears it)
{ const lg35 = loadGame; loadGame = function () { let d = null; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {} const r = lg35.apply(this, arguments);
    if (r && d && d.ep35) setTimeout(() => say(d.ep35 + '. ' + questText(), 5), 2400); return r; }; }

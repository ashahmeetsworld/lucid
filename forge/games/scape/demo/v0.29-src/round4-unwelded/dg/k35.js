// =====================================================================================================================
// v0.29 · EP 9 "THE CUT ROOT" (k35.js, loads after k34). M3 "Found", the last of it. Heavy, quiet; night.
//   He needs stitching and the haven's healer only sees people with papers. At dusk the old button woman from Visiting Hour
//   is packing up outside the gate. After dark, under the old fig on the lonely east side of the wall, a sack over a hole:
//   the way under that nobody keeps. Below, the chamber under the founding tree (SCENES.root17, the same room), dressed with
//   the art-m3 foundroot: every family's arm of the tree comes down through the dirt with a tag on it. His line's is cut clean
//   through, and out of the stump a green shoot. Her sister (art-m3 folk row 1, the old gardener) stitches the Ranger.
//   In passing, the path past the windmill his gran cut every week, until one week she didn't. The button woman turns the
//   cold lamp over: a Kindlewick maker's mark. "There'll never be papers for you here, love." Morning: out the far side.
// Hand-off in: story.h2done && S17().rangerHurt && !S17().mended (k34). Lamp item 'lamp34'.
// Hand-off out: S17().mended = 1, rangerHurt cleared, PK22.limp = false, s.root = s.chairQ = s.left = true (the old road-east
//   content starts), S17().e35 = {done: 1}. Hero in the wild outside the east wall, morning, the Ranger in the party.
// Wraps: drawFolk (sheetM3 flag), v17WildItems, story13After, wlBlock, questText, rootScene, sceneEnteredB, v17Every.
// Never in visible text: the r-word or sense names. Branches, arms, the cut, the shoot.
// =====================================================================================================================
const E35 = () => { const s = S17(); if (!s.e35 || typeof s.e35 !== 'object') s.e35 = {}; return s.e35; };
const on35 = () => !!story.s17 && !!story.h2done && !E35().done && (!!S17().rangerHurt || !!E35().down) && !(S17().left && !E35().down);
const dusk35 = () => hour >= 17 && hour < 20.2, dark35 = () => hour >= 20.2 || hour < 4.6;
// ---- places (laid out by how they work) ------------------------------------------------------------------------------------------
// She sells at the grocer's stall side of the gate road all day and packs up on the outside at dusk, where the guards can't be
// bothered with her. The fig grew against the east wall before the wall did; its arms go under the stones, and the old way under
// is just a hole between two of them with a sack pegged over it. The chamber is under the founding tree; the crawl from the fig
// comes in on its west side (the old crawl from the shed came in the same way), so the room's west exit now leads out to the fig.
const STALL35 = {x: 852, y: 2940};
const BENCH35 = [1004, 2898];            // k32's wall bench by the gate (its own wait is over once he's vouched)
const FIG35 = {x: 1806, y: 2484, hole: [1818, 2490], wait: [1800, 2500], out: [1812, 2512]};
const ROOM35 = {fr: [240, 140], cut: [248, 150], sis: [206, 160], btn: [66, 156], rng: [96, 150]};
PK22_KEEP.push([FIG35.x, FIG35.y, 120], [STALL35.x, STALL35.y, 80]);
// ---- the sister: folk-m3 row 1 (the old gardener: bucket hat, dungarees, a clay pot with a green shoot) ---------------------------
const FOLKM3_B64 = 'iVBORw0KGgoAAAANSUhEUgAAADAAAAA+CAYAAABtCJj3AAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjc4NTg0OTE5LTc2YzAtNDVhMC1hNjczLTExZDM4Zjg1OGZlNgAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoY1FZxTRXp0GMxVa7cQ1PtQAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6YzgzZWEwNDUtMTZlNi00ZjBhLTkyODItOTk4Nzc1NTI2ODEzbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaCeL/ULmEHO0ROeg1TSlNGoAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIF6t4+ktQuFAJZslVLdtofgCyztXe8lG0br663t0QiqzpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2g3An2YLV3kZCSXeSlKA56bAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggiO9s+LL2vn8Oa2USopH7hqaYTVb63v34oB7f0RkTfLNkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo3ODU4NDkxOS03NmMwLTQ1YTAtYTY3My0xMWQzOGY4NThmZTYvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo3YTk3MTgzOS1jMzVkLTQxYjEtODU3My0yM2Y3ZjIwNmIzN2NyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggXq3j6S1C4UAlmyVUt22h+ALLO1d7yUbRuvrre3RCKrOiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYII11qbkk+YLKc1Jx7Oxmz+fTtTHgmAcJraCIr/boK3DiomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYICVgyqUj+aAzEOCkVMVCu9Kvyo8GNAvI4hkTN5Q8JVQvdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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';
const FOLKIMGM3 = new Image(); FOLKIMGM3.src = 'data:image/png;base64,' + FOLKM3_B64;
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheetM3) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMGM3; A.folk2 = A.folk3; const s2 = f.sheet2; f.sheet2 = true;
    try { return df(f, a, b, t); } finally { f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
// ---- the people --------------------------------------------------------------------------------------------------------------------
const btnWild35 = npc32('btn35', 'wild', STALL35.x, STALL35.y, 0, () => on35() && !E35().met && dusk35(), f => stall35(f), {face: -1});
const btnFig35 = npc32('btn35f', 'wild', FIG35.wait[0], FIG35.wait[1], 0, () => on35() && E35().met && !E35().down && dark35(), f => fig35(), {label: 'to follow her'});
const btnRoom35 = npc32('btn35r', 'root17', ROOM35.btn[0], ROOM35.btn[1], 0, () => on35() && !!E35().down, f => btnRoomTalk35(f));
const sis35 = npc17('sis35', 'root17', ROOM35.sis[0], ROOM35.sis[1], 1, true, () => on35() && !!E35().down, f => sisTalk35(f), {face: -1}); sis35.sheetM3 = true;
SPK.btn35 = () => [btnWild35.x, btnWild35.y, btnWild35.y - 31];
SPK.btn35f = () => [btnFig35.x, btnFig35.y, btnFig35.y - 31];
SPK.btn35r = () => [btnRoom35.x, btnRoom35.y, btnRoom35.y - 31];
SPK.sis35 = () => [sis35.x, sis35.y, sis35.y - 31];
Object.assign(ROLES, {btn35: 'Button woman', btn35f: 'Button woman', btn35r: 'Button woman', sis35: 'Her sister'});
// ---- dusk, outside the gate ---------------------------------------------------------------------------------------------------------
function stall35(f) { const e = E35();
  say2([['boy', 'Outside the wall, packing up by the grocer\'s stall: the button woman. Her tray, a folding stool, a tin of pins.'],
    ['btn35', 'You again.'], ['btn35', 'And who\'s this, bleeding on my good tray?'], ['ranger', 'Not on it. Near it.'],
    ['btn35', '(She lifts his hand off his side and looks. Then she puts it back, gently, like returning something she borrowed.)'],
    ['btn35', 'The one in there wants papers. Stamped. Your mother\'s name, and her mother\'s.'], ['boy', 'We haven\'t got any.'],
    ['btn35', 'No. You\'ve got her hands, and they don\'t stamp those.'],
    ['btn35', 'My sister doesn\'t ask for papers. She doesn\'t ask for much of anything.'],
    ['btn35', 'After dark... there\'s a way under that nobody keeps.'],
    ['btn35', 'There\'s an old fig round the east side, where the wall gets lonely. I\'ll be under it.'],
    ['boy', 'She folds the stool and goes off along the wall. Not through the gate.']],
    () => { e.met = 1; questSync(); saveGame('ep9-met'); }); }
INTERACT.wild.push({x: BENCH35[0], y: BENCH35[1], r: 18, label: 'to wait for dusk', badge: [BENCH35[0], BENCH35[1] - 22],
  when: () => on35() && !E35().met && !dusk35(),
  act() { const late = hour >= 20.2; card32(late ? 'He sleeps sitting up against the wall with his hand on his side. You don\'t. In the morning the gate opens and shuts all day, and nobody in it looks at him.' : 'You sit against the wall by the gate. He sits down very carefully. The shadows go long, then longer.',
    () => { if (late) S17().hd = (S17().hd || 0) + 1; hour = 17.15; }, () => say('Outside the gate, someone\'s packing up a tray.', 3)); }});
// ---- night, the fig by the east wall --------------------------------------------------------------------------------------------
INTERACT.wild.push({x: FIG35.hole[0], y: FIG35.hole[1] + 4, r: 20, label: () => E35().down ? 'to go under' : 'to wait for dark', badge: [FIG35.hole[0], FIG35.hole[1] - 20],
  when: () => on35() && E35().met && (E35().down || !dark35()),
  act() { if (E35().down) return under35(false);
    card32('You sit under the fig with your backs to the wall. He sleeps sitting up. The stars come out one at a time, then all at once.', () => { hour = 20.6; }, () => say('Somebody\'s there, under the fig. Sitting on an upturned bucket.', 3)); }});
function fig35() {
  say2([['btn35f', 'There you are. The watch changes at nine and they all go and look at the soup.'],
    ['boy', 'Between two of the fig\'s big arms there\'s a sack pegged down flat over a hole. She unpegs it.'],
    ['btn35f', 'Mind your heads. Mind his side. Mind my knees, while you\'re at it.']], () => under35(true)); }
function under35(first) { const e = E35();
  card32(first ? 'Down on your hands and knees, in the dark, wet dirt under your palms. His breath going short behind you. Her knees cracking ahead. Then a light.' : 'Back down the hole, under the wall.',
    () => { e.down = 1; __scape.setScene('root17', 40, 134, 1); const p = party.find(q => q.id === 'ranger'); if (p) { p.x = 30; p.y = 140; } }); }
// ---- under the tree ------------------------------------------------------------------------------------------------------------------
function intro35() { const e = E35(); if (e.in || cut || convo) return; e.in = 1;
  say2([['boy', 'A room dug out under the tree. Its arms come down through the ceiling and into the floor, thick as horses.'],
    ['boy', 'A lamp. And somebody sitting by it, with a pot on her knee and a little green thing in the pot.'],
    ['sis35', '(Without looking up.) You\'ve brought me one with a hole in him.'], ['btn35r', 'Two of them. One\'s quieter about it.'],
    ['sis35', 'Lie him down by the lamp, then. Not on my seedlings.'], ['ranger', 'I\'m fine.'], ['sis35', 'Course you are, love. Shirt off.']],
    () => mend35()); }
function mend35() { const e = E35(), s = S17(), p = party.find(q => q.id === 'ranger');
  card32('She works by the lamp with a curved needle and boiled thread. He doesn\'t make a sound. You hold the lamp up for her. Your hands don\'t shake until after.',
    () => { s.mended = 1; s.rangerHurt = 0; PK22.limp = false; s.hurt23 = 4; HURT23.was = true; e.mend = 1; if (p) { p.hurt34 = 0; p.flinch = 0; p.x = ROOM35.rng[0]; p.y = ROOM35.rng[1]; } },
    () => say2([['sis35', 'There. He\'ll be sore a week and cranky a fortnight.'], ['ranger', '...Thanks.'], ['sis35', 'Don\'t. Makes me itchy.'],
      ['boy', 'Past the lamp, one of the big arms in the wall has been cut clean through.']], () => { questSync(); saveGame('ep9-mended'); })); }
INTERACT.root17.push({x: ROOM35.cut[0], y: ROOM35.cut[1], r: 22, label: 'to look', badge: [ROOM35.cut[0], ROOM35.cut[1] - 44],
  when: () => on35() && !!E35().mend,
  act() { const e = E35(); if (e.look) return say2([['boy', ['The shoot. Two leaves. Still there.', 'The cut face is pale, like it was done yesterday. It wasn\'t.'][(e.lk = (e.lk || 0) + 1) % 2]]]);
    say2([['boy', 'Every arm that comes down through the dirt has a little tag nailed on, worn smooth. Five of them.'],
      ['boy', 'Four go on down into the floor. This one stops.'], ['boy', 'Cut. Flat and pale. A saw did that, a long time ago.'],
      ['sis35', 'Every family on the hill\'s got one down here. Their name on the tag.'], ['sis35', 'That one\'s your gran\'s lot.'],
      ['boy', 'Who cut it?'], ['boy', 'She doesn\'t answer that. She lifts the lamp a bit higher.'],
      ['boy', 'Below the cut, the stump. And out of the stump, a shoot. Green. Two leaves, no bigger than your thumbnail.'],
      ['sis35', 'Nobody planted that. Nobody waters it. It came up on its own, the spring before last.'], ['sis35', 'I keep the snails off it. That\'s all I do.'],
      ['sis35', 'She came through here once, your gran. Didn\'t say boo. Just stood there a good while.'],
      ['sis35', 'Same as she cut the path past the windmill every week, years and years, with a hook, like the grass owed her money. Then one week she didn\'t.'],
      ['boy', 'You put one finger next to the shoot. Not on it.']], () => { e.look = 1; questSync(); saveGame('ep9-look'); }); }});
function sisTalk35(f) { const e = E35();
  if (!e.mend) return say2([['sis35', 'Lamp. Hold it up. Higher.']]);
  say2([['sis35', ['Sleep, if you can. I\'ll wake you if he dies. He won\'t.', 'Tea\'s stewed. Have it anyway.', 'The shoot\'s fine. I\'ve been looking at it for two years. It\'s fine.'][f.line++ % 3]]]); }
function btnRoomTalk35(f) { const e = E35();
  if (!e.mend) return say2([['btn35r', 'Shh. She\'s counting.']]);
  if (!e.look) return say2([['btn35r', ['(She\'s threading a needle off her sister\'s lamp without looking at it.)', 'Sit, love. You\'re wearing a groove in her floor.'][f.line++ % 2]]]);
  if (!items.has('lamp34')) return say2([['btn35r', 'Sit, love.']]);
  say2([['btn35r', 'What\'s that you\'ve been hugging all night?'], ['boy', 'Hers. Off the kitchen hook. It was down in the dark, by the water.'],
    ['boy', 'She turns it over in her strong cold hands, the way she turned yours.'],
    ['btn35r', 'There. On the foot. See that? A little lamp with a star in its glass, stamped in.'],
    ['btn35r', 'That\'s a Kindlewick mark. Far east, up past the fells. They make light over there. Lamps, wicks, candles. Nothing else.'],
    ['btn35r', 'Nobody round here buys Kindlewick. It\'s a long way to go for a lamp.'], ['boy', 'She never said.'],
    ['boy', 'She gives it back. She keeps hold of it a second longer than she needs to.'],
    ['btn35r', 'There\'ll never be papers for you here, love.']],
    () => { e.lamp = 1; ITEMS.lamp34.d = 'Brass, off the kitchen hook. Cold, the wick trimmed short. On the foot, a little lamp with a star in its glass: a Kindlewick mark.'; saveGame('ep9-lamp'); end35(); }); }
function end35() { const e = E35(), s = S17();
  card32('You sleep on sacks between the arms of the tree. Some time in the night somebody puts a blanket over you. In the morning they walk you out the long way, under the wall, into the scrub on the far side.',
    () => { e.done = 1; s.mended = 1; s.rangerHurt = 0; s.root = true; s.chairQ = true; s.left = true; PK22.limp = false; RNG17.st = 'off';
      hour = 6.4; s.hd = (s.hd || 0) + 1; s.lastRest = {sc: 'wild', x: FIG35.out[0], y: FIG35.out[1]};
      __scape.setScene('wild', FIG35.out[0], FIG35.out[1], 0);
      if (!party.some(q => q.id === 'ranger')) addParty('ranger', true);
      const p = party.find(q => q.id === 'ranger'); if (p) { p.x = FIG35.out[0] - 16; p.y = FIG35.out[1] + 6; p.hurt34 = 0; p.flinch = 0; } },
    () => say2([['boy', 'He stands up straight, for the first time in two days, and looks east.'], ['ranger', 'East, then. I know the road. Mostly.'],
      ['boy', 'Behind you, the wall. You don\'t look back at it. Then you do.']], () => { questSync(); saveGame('ep9-done'); })); }
// ---- art: the foundroot backdrop painted into the chamber (k33 already painted the art-m3 props into ART33) ----------------------------
function paint35() { if (paint35.ok) return; const F = typeof ART33 === 'object' && ART33.foundroot, B = img.root17 && img.root17.bg; if (!F || !B) return;
  const q = B.getContext('2d'); q.imageSmoothingEnabled = false; const [x, y] = ROOM35.fr;
  q.drawImage(F.c, x - F.ax, y - F.ay); paint35.ok = true;
  A.root17.block.push([[x - 58, y - 70], [x + 60, y - 70], [x + 60, y - 6], [x - 58, y - 6]]); }
paint35();
// the fig: a big dark tree against the wall, a sack pegged over the hole between two of its arms
function fig35Draw(a, b, t) { wlSprAt('oak_deep_2', FIG35.x, FIG35.y, a, b, t); }
// v0.36 (dungeons-v3, n61 / n34): the way under is a mouth between two of the fig's arms: the roots arch over it, stones are set round it,
// and the sack is pegged with rope; at night a faint warm breath comes out round its edges.
function figMouth35(x, y) { const F = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
  for (const s of [-1, 1]) for (let k = 0; k < 14; k++) { const a = k / 13, rx = Math.round(s * (12 - a * 4) + s * Math.sin(a * 3) * 2), ry = Math.round(-10 + a * 11 - Math.sin(a * 3.1) * 4);
    F(rx - 2, ry, 4, 3, '#3a2a22'); F(rx - 1, ry, 2, 1, '#6a5240'); }
  F(-12, -12, 24, 3, '#3a2a22'); F(-10, -12, 20, 1, '#6a5240');
  for (const [a, b] of [[-13, 2], [-8, 4], [9, 4], [13, 1]]) { F(a - 1, b - 1, 4, 3, '#4e4a46'); F(a - 1, b - 1, 4, 1, '#8a867e'); } }
const sack35 = nt24(function () { const [x, y] = FIG35.hole, open = E35().down && !E35().done; figMouth35(x, y);
  if (!open && chNight() > .4) { g.fillStyle = 'rgba(255,200,130,.35)'; g.fillRect(x - 7, y - 4, 14, 1); g.fillRect(x - 7, y + 1, 14, 1); }
  g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 6, y + 1, 13, 2);
  if (open) { g.fillStyle = '#0a0608'; g.fillRect(x - 5, y - 3, 10, 4); g.fillStyle = '#7a6a4a'; g.fillRect(x + 6, y - 2, 6, 3); g.fillStyle = '#9a8a62'; g.fillRect(x + 6, y - 2, 6, 1); return; }
  g.fillStyle = '#6e5e40'; g.fillRect(x - 6, y - 3, 12, 4); g.fillStyle = '#8e7c56'; g.fillRect(x - 6, y - 3, 12, 1); g.fillStyle = '#4a3e2a'; g.fillRect(x - 6, y, 12, 1);
  g.fillStyle = '#d8cfb0'; g.fillRect(x - 7, y - 3, 1, 2); g.fillRect(x + 6, y - 3, 1, 2); g.fillStyle = '#a89870'; g.fillRect(x - 7, y - 1, 2, 1); g.fillRect(x + 5, y - 1, 2, 1); g.fillRect(x - 1, y - 4, 1, 5); });
// ---- hooks ------------------------------------------------------------------------------------------------------------------------
if (!window.__k35) {
  { const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return;
      if (Math.abs(FIG35.x - hero.x) < 700 && Math.abs(FIG35.y - hero.y) < 500) { items_.push({x: FIG35.x, y: FIG35.y, hw: 30, hh: 80, d: () => fig35Draw(a, b, t)});
        items_.push({x: FIG35.hole[0], y: FIG35.hole[1] - 4, hw: 8, hh: 4, d: () => sack35()}); } }; }
  { const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && x >= FIG35.x - 7 && x <= FIG35.x + 7 && y >= FIG35.y - 4 && y <= FIG35.y + 1) return true; return wb(x, y); }; }
  // the old Chair scene in the chamber stays out of the way while this runs; she isn't down here tonight
  { const rs = rootScene; rootScene = function () { if (on35() || E35().done) return; return rs(); }; }
  { const cw = chairRoot.when; chairRoot.when = () => !on35() && !E35().done && cw(); }
  { const se = sceneEnteredB; sceneEnteredB = function (from) { se(from); if (scene === 'root17' && on35() && E35().down && !E35().in) setTimeout(() => intro35(), 700); }; }
  // the Ranger comes down with you (the haven rooms normally send him off to camp)
  { const ve = v17Every; v17Every = function (dt) { if (scene === 'root17' && on35()) { const s = S17(), l = s.left; s.left = true; try { return ve(dt); } finally { s.left = l; } } return ve(dt); }; }
  // v0.33 (dungeons-v1, n45 + n31): under the tree the air has the old side in it: pale green sprigs and crosses lifting off the roots, slow
  { const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (scene !== 'root17' || !(on35() || E35().down)) return;
      for (let i = 0; i < 16; i++) { const t_ = (anim * .06 + i / 16) % 1, x = 30 + ((i * 83) % 260) + Math.round(Math.sin(anim * .8 + i) * 3), y = 150 - t_ * 120, a = Math.sin(t_ * Math.PI) * .55;
        g.fillStyle = `rgba(170,230,170,${a.toFixed(2)})`; if (i % 3) { g.fillRect(x, y - 1, 1, 3); g.fillRect(x - 1, y, 3, 1); } else { g.fillRect(x, y, 1, 3); g.fillRect(x - 1, y - 1, 1, 1); g.fillRect(x + 1, y - 2, 1, 1); } } 
      // v0.35 (dungeons-v2, n45): the corners cool to teal-green, and three pale kneeling spirits with antler sprigs keep watch on the roots, breathing
      for (const [qx, qy] of [[0, 0], [320, 0], [0, 180], [320, 180]]) { const gr = g.createRadialGradient(qx, qy, 0, qx, qy, 120); gr.addColorStop(0, 'rgba(20,70,64,.42)'); gr.addColorStop(1, 'rgba(20,70,64,0)'); g.fillStyle = gr; g.fillRect(qx - 120, qy - 120, 240, 240); }
      for (let k = 0; k < 3; k++) { const fx = [40, 160, 280][k], fy = 78, br = .22 + .1 * Math.sin(anim * .9 + k * 2), A = n => `rgba(${k === 1 ? '214,240,190' : '150,210,150'},${(br * n).toFixed(3)})`;
        for (let y = 0; y < FIG35N.length; y++) for (let x = 0; x < FIG35N[y].length; x++) { const ch = FIG35N[y][x]; if (ch === '.') continue; g.fillStyle = A(ch === 'w' ? 1.6 : ch === 'd' ? .6 : 1); g.fillRect(fx - 8 + x, fy - FIG35N.length + y + Math.round(Math.sin(anim * .7 + k)), 1, 1); } } }; }
const FIG35N = ['.w...w.w...w....', '..w.w...w.w.....', '...ww...ww......', '....w...w.......', '.....wwww.......', '....wllllw......', '...wlddddlw.....', '...wlddddlw.....', '...wllllllw.....', '..wllllllllw....', '..wlldllldlw....', '..wllddddllw....', '..wllllllllw....', '..wlllllllw.....', '...wllllllw.....', '...wlll.llw.....', '..wllll.lllw....', '..wllll.lllw....', '..wwwww.wwwww...'];
  { const sa = story13After; story13After = function (dt) { sa(dt); try { step35(dt); } catch (err) { console.error(err); } }; }
  window.__k35 = {E35, ev: s => eval(s)};
}
// the chamber's west crawl goes out to the fig while this runs (and after: the far side, not the shed)
const DOOR35 = SCENES.root17.doors[0], DOOR35_0 = {to: DOOR35.to, at: DOOR35.at.slice(), dir: DOOR35.dir};
function step35() { paint35(); const e = E35(), out = !!(e.down || e.done);
  if (out && DOOR35.to !== 'wild') Object.assign(DOOR35, {to: 'wild', at: FIG35.out.slice(), dir: 0});
  else if (!out && DOOR35.to === 'wild') Object.assign(DOOR35, {to: DOOR35_0.to, at: DOOR35_0.at.slice(), dir: DOOR35_0.dir});
  if (scene === 'root17' && on35() && e.down && !e.in && !cut && !convo) intro35();
  if (scene === 'root17' && on35() && e.down && !e.mend) { const p = party.find(q => q.id === 'ranger'); if (p) p.hurt34 = 1; } }
// ---- quest lines ------------------------------------------------------------------------------------------------------------------
{ const q0 = questText; questText = function () { if (!story.s17) return q0(); const e = E35();
    if (e.done) return S17().e36 && S17().e36.done ? q0() : 'The road east.';
    if (!on35()) return q0();
    if (!e.met) return dusk35() ? 'The button woman, packing up outside the gate.' : 'He needs stitching. The button woman knew her.';
    if (!e.down) return dark35() ? 'The fig on the east side of the wall.' : 'The fig on the east side of the wall. After dark.';
    if (scene !== 'root17') return 'Under the wall, by the fig.';
    if (!e.mend) return 'Under the tree.';
    if (!e.look) return 'One of the arms is cut clean through.';
    return 'Her lamp, still cold in your arms.'; }; }

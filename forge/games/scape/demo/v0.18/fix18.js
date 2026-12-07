// ---- v0.18 story fixes (story checker r1): one grocer, a square that moves with the visits, a quiet Kindlewick until the music comes back
ROLES.vendor = 'Baker';
NPC_LINES.vendor = ['Marked loaves are spoken for. Unmarked at the gate, love.', 'Up before the birds. The birds have opinions about it.', 'Pick whatever looks happy.'];
const visit18 = () => story.h2done ? 3 : S17().vouched ? 2 : 1;
Object.defineProperty(NPC_LINES, 'sweeper', {configurable: true, get() { const v = visit18();
  return v === 1 ? ['Blossom\'s early. Lovely, though.', 'Mind the pile, now.', 'Sweep, sweep. Never quite done.']
    : v === 2 ? ['Out of season. All of it. Look at it.', 'Hall\'s open early for once. Chair\'s not sleeping, they say.', 'Sweep, sweep. It comes down faster than I can.']
    : ['Grey at the edges. Never seen grey petals.', 'Quiet up the hill now. Too quiet, my mum would say.', 'Still sweeping. Something to do with the hands.']; }});
if (NPC_LINES.sitter) { const base = NPC_LINES.sitter.slice(); Object.defineProperty(NPC_LINES, 'sitter', {configurable: true, get() { const v = visit18();
  return v === 1 ? base : v === 2 ? ['Nobody\'s slept since the hum. Look at the queue for tea.', 'You\'re the shed lad. Word gets round.', 'Same seat. Different town, it feels like.'] : ['It stopped. Just like that. I keep listening for it.', 'Tea\'s gone cold. I let it.', 'You look older. That\'s rude. Sorry.']; }}); }
// Kindlewick: nobody plays until the Undercroft is done (1.54)
{ const quiet = {fiddler: ['(She tunes. And tunes. She doesn\'t play.)', 'Not till it comes back up.', 'Four songs. Haven\'t played one since spring.'],
    dancer2: ['Shoes on. No point in shoes off any more.', 'My feet don\'t know what to do with themselves.', 'Used to be everyone danced in Kindlewick.'],
    porter: ['The Tipsy Lantern. Best fire in town, second-best stew.', 'Stage is free. Has been since spring.', 'Kids in by nine, out by nine-thirty. That\'s the rule.'],
    dancer: ['Can\'t remember the last time the band started.', 'Shoes on. That\'s the rule now.', 'The lanterns are up. For what, I couldn\'t tell you.'],
    busker: ['(He holds the whistle. He doesn\'t play it.)', 'My uncle taught me this one. I can\'t get past the first bar.', 'Hums along, doesn\'t it. The whole town used to.'],
    musician: ['(He doesn\'t play. He winks anyway.)', 'Fingers remember. Ears forget.', 'You\'ve got a listener\'s face, kid. Nothing to listen to.'],
    regular: ['Best stool in the house, this. Quiet house.', 'They came for the tune. Now they just come.', 'Ever been dancing? Nor have we, lately.']};
  for (const f of FOLK) if (quiet[f.id]) { const loud = f.lines, q = quiet[f.id]; Object.defineProperty(f, 'lines', {configurable: true, get: () => S17().undercroft ? loud : q}); }
  for (const id of ['musician', 'busker', 'dancer', 'regular']) if (NPC_LINES[id]) { const loud = NPC_LINES[id], q = quiet[id]; Object.defineProperty(NPC_LINES, id, {configurable: true, get: () => S17().undercroft ? loud : q}); }
}

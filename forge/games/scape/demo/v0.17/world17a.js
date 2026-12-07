// =====================================================================================================================
// v0.17 · THE CLIMB (data, spliced into world.js before the geometry helpers so v16's road smoothing sees it).
// The world is rebuilt as steps: the Low Plains (ranch, the old highway, the empty farm) -> a cliff over the creek -> the Cherry
// Terraces and the Hollow (the haven, the stones) -> a cliff -> Pond Country (behind the old gate: the mound, the swallowed mall)
// -> the Heath and the Orchard Step -> the High Plateau (Kindlewick) with the sea along its top edge. The three locked windows
// (ranch, haven, stones) stay exactly where they were; everything round them is re-laid.
// =====================================================================================================================
WL_HW.hwy = 15;
// the old highway: up the west of the plains from the world's edge to the washed-out bridge under the cliff. The back lane
// from the ranch now meets it (the lane's old north half IS the highway)
{ const sw = WL_ROADS.find(r => r.id === 'swlane'); const i = sw.pts.findIndex(p => p[0] === 660); sw.pts = sw.pts.slice(0, i + 1); }
WL_ROADS.push({id: 'hwy', k: 'hwy', pts: [[700, 5130], [694, 4960], [680, 4780], [660, 4600], [600, 4470], [520, 4330], [470, 4180], [452, 4000], [446, 3820], [450, 3640], [452, 3520], [444, 3412]]});
// the bus track: a few metres of dirt off the highway to the bus on its blocks
WL_ROADS.push({id: 'bus', k: 'trail', pts: [[505, 4300], [440, 4318], [392, 4330]]});
// the brook: out of Pond Country's top, down the step at the old fence line (a fall), through the Hollow, down the creek cliff (a fall)
const WL_BROOK = [[4800, -10], [4792, 300], [4744, 700], [4700, 1100], [4752, 1440], [4796, 1700], [4858, 2000], [4918, 2280], [4986, 2440], [5010, 2700], [4994, 2960], [5000, 3186]];
// the neighbour's farm is empty: its crops gone back to grass, its windmill and life taken out (the house, the shed stay, shut up)
for (let i = WL_FIELDS.length - 1; i >= 0; i--) if (WL_FIELDS[i].x0 < 1500 && WL_FIELDS[i].y0 > 4400) WL_FIELDS.splice(i, 1);
for (let i = WL_PLACES.length - 1; i >= 0; i--) { const [k, x, y] = WL_PLACES[i];
  if (x > 900 && x < 1400 && y > 4560 && y < 4900 && /windmill|bale|woodpile|wheelbarrow|bucket|sack|chopblock|pump|scarecrow|trough/.test(k)) WL_PLACES.splice(i, 1);
  else if (/^cairn|^signboard/.test(k) && x > 4100 && x < 5400 && y > 2500 && y < 3150) WL_PLACES.splice(i, 1);   // no warnings and no offerings on the way to the stones: forgotten
  else if (y > 4100 && y < 4700 && x > 380 && x < 620 && k !== 'lantern15') WL_PLACES.splice(i, 1); }
// the old fences along the step edges are gone: the cliffs are the edges now (the old gate stays, at the top of its stair)
for (let i = WL_FENCES.length - 1; i >= 0; i--) { const f = WL_FENCES[i]; if (f.k === 'old' && f.pts.some(p => p[1] === 1640 || p[0] === 3300 || p[0] === 5900)) WL_FENCES.splice(i, 1); }
// Pond Country's water: rain ponds, and the mall's drowned car park
WL_PONDS.push({x: 3760, y: 760, rx: 64, ry: 30}, {x: 5360, y: 470, rx: 92, ry: 40}, {x: 6180, y: 1290, rx: 78, ry: 34}, {x: 5600, y: 1430, rx: 54, ry: 24}, {x: 3910, y: 470, rx: 118, ry: 44});
// the new places (sprites painted by v17Paint): the bus home, the dead power line, the half-buried cars, the swallowed mall,
// signs to towns that aren't there, the lighthouse with no sea, the overpass on the fells, the grocer's shed, the chained gate
const V17_POLES = [[512, 4720], [500, 4630], [470, 4530], [426, 4440], [392, 4350], [372, 4250], [362, 4150], [360, 4050], [366, 3950], [372, 3850], [380, 3752], [386, 3660], [392, 3570]];
WL_PLACES.push(
  ['bus17', 352, 4334], ['tins17', 326, 4352], ['lantern15', 400, 4346], ['bench', 306, 4370],
  ['sign17', 520, 4060], ['sign17', 488, 3560, 1], ['car17_0', 620, 4210], ['car17_1', 760, 3900, 1], ['car17_2', 1420, 4180], ['car17_0', 1700, 4460, 1], ['car17_1', 3020, 3770],
  ['car17_2', 2780, 4700], ['carup17', 2486, 3760], ['tyres17', 2512, 3776], ['car17_1', 1960, 3700],
  ['chaingate17', 1150, 4606], ['hen', 1010, 4830],
  ['mall17', 3910, 380], ['car17_0', 3880, 470], ['car17_2', 3960, 486, 1], ['car17_1', 3830, 500], ['sign17', 4070, 520],
  ['lighthouse17', 6520, 2360], ['overpass17', 10110, 2180],
  ['shedx17', 2958, 128], ['stall15', 2318, 878], ['bench', 2060, 3452], ['cairn_0', 2028, 3446], ['cairn_1', 2096, 3448]);
V17_POLES.forEach(([x, y], i) => WL_PLACES.push(['pole17_' + (i % 4 === 2 ? 1 : 0), x, y]));
const V17_HWY_LOOK = [520, 4060];
var V17_ON = false;   // set once world17.js has run (the cliffs need its constants); earlier callers (v15's stops at load) skip them
const V17_SEA = (P => x => { for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) return P[i][1] + (P[i + 1][1] - P[i][1]) * (x - P[i][0]) / (P[i + 1][0] - P[i][0]); return P[P.length - 1][1]; })([[7600, 236], [8200, 228], [8800, 240], [9400, 232], [10240, 238]]);

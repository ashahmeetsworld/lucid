// =====================================================================================================================
// v0.12 · THE OUTLANDS (world.js). One joined-up, streamed overworld ('wild', 6144 x 5120 px) replaces v0.11's three
// boxed zones. The ranch, the first haven and the stone circle sit INSIDE it as windows onto their own (locked) pictures,
// so you can see the ranch roof from the paddocks and the haven's wall from the road; their gates are the doors.
//   · ground: drawn here per 256 px chunk (calm 2-3 tone grass that drifts with the country, dirt roads with a bank lip,
//     creek and ponds with an earth bank and foam, tilled fields, plank bridges), cached per time of day
//   · props: the python sprite library (wsprites.py: the ranch / green-world trees, bushes, rocks, farm props, cabins),
//     placed by hand for landmarks and by rule for woods, hedgerows and verges; depth-sorted with the actors
//   · time of day: one look-up grade per mode, fitted from the ranch and haven's own day -> gold / dusk / night art, so
//     the colour changes with the clock, never with the zone
// Country, south to north and west to east: Grandma's farmland -> hedgerows and paddocks -> the creek flats -> long grass
// -> the haven's green valley; east of the main road the woods thicken into the old country round the stones.
// =====================================================================================================================
const WL = {w: 10240, h: 5120, CH: 256};
const WL_HOLES = {
  ranch: {x: 2000, y: 4660, w: 480, h: 300}, haven: {x: 2100, y: 140, w: 640, h: 600}, circle: {x: 5300, y: 2500, w: 560, h: 384}};
// ---- noise -----------------------------------------------------------------------------------------------------------------
function wlH(x, y, s) { let h = (x | 0) * 374761393 + (y | 0) * 668265263 + (s | 0) * 2147483647; h = (h ^ (h >>> 13)) * 1274126177; h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function wlN(x, y, sc, s) { const fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
  const a = wlH(ix, iy, s), b = wlH(ix + 1, iy, s), c = wlH(ix, iy + 1, s), d = wlH(ix + 1, iy + 1, s);
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; }
const wlClamp = (v, a, b) => v < a ? a : v > b ? b : v;
// ---- the map --------------------------------------------------------------------------------------------------------------
// roads: k road (22 wide) / track (14) / trail (9) / overgrown (7, grass breaking through)
const WL_HW = {road: 11, track: 7, trail: 4.5, overgrown: 3.5};
const J1 = [2320, 4000], J2 = [2300, 2950], J3 = [2260, 1650], J4 = [3850, 2860];
const WL_ROADS = [
  {id: 'main', k: 'road', pts: [[2448, 4672], [2446, 4560], [2420, 4470], [2350, 4380], [2300, 4250], [2310, 4130], J1, [2400, 3940], [2540, 3900], [2700, 3840], [2800, 3750], [2780, 3660], [2680, 3600], [2622, 3500],
    [2590, 3400], [2480, 3330], [2330, 3290], [2200, 3220], [2160, 3100], [2230, 3010], J2, [2320, 2800], [2420, 2660], [2560, 2540], [2630, 2400], [2580, 2250], [2450, 2140], [2310, 2060], [2210, 1940], [2190, 1800], J3,
    [2350, 1560], [2480, 1480], [2580, 1370], [2560, 1240], [2470, 1150], [2370, 1060], [2330, 960], [2380, 860], [2410, 790], [2420, 732]]},
  {id: 'swlane', k: 'track', pts: [[1990, 4932], [1880, 4930], [1760, 4900], [1620, 4860], [1480, 4820], [1340, 4780], [1210, 4740], [1150, 4720], [980, 4700], [820, 4640], [660, 4560], [540, 4440],
    [470, 4280], [440, 4100], [430, 3920], [440, 3740], [450, 3560], [442, 3410]]},
  {id: 'j1w', k: 'track', pts: [J1, [2200, 3990], [2050, 3960], [1880, 3930], [1700, 3900], [1520, 3880], [1380, 3920], [1260, 4020], [1180, 4180], [1150, 4350], [1150, 4560], [1150, 4720]]},
  {id: 'j1e', k: 'track', pts: [J1, [2480, 4050], [2650, 4080], [2850, 4100], [3050, 4080], [3250, 4060], [3370, 4066]]},
  {id: 'look', k: 'trail', pts: [J2, [2150, 2930], [1980, 2900], [1800, 2860], [1620, 2800], [1450, 2720], [1300, 2640], [1160, 2560], [1040, 2480], [966, 2430]]},
  {id: 'cabin', k: 'trail', pts: [[1450, 2720], [1420, 2560], [1380, 2420], [1340, 2300], [1320, 2206]]},
  {id: 'oldroad', k: 'track', pts: [J2, [2460, 2960], [2650, 2930], [2850, 2880], [3050, 2860], [3250, 2880], [3450, 2900], [3650, 2880], J4]},
  {id: 'gate', k: 'trail', pts: [J4, [3900, 2700], [3960, 2520], [4020, 2340], [4080, 2160], [4120, 1980], [4150, 1800], [4180, 1640], [4210, 1480], [4240, 1320], [4270, 1160], [4300, 1016]]},
  {id: 'stones', k: 'overgrown', pts: [J4, [3940, 2950], [4060, 3060], [4180, 3080], [4260, 3020], [4300, 2982], [4360, 2860], [4400, 2700], [4480, 2600], [4600, 2580], [4680, 2660], [4700, 2800], [4740, 2960],
    [4820, 3060], [4960, 3080], [5060, 3000], [5080, 2860], [5040, 2720], [5100, 2620], [5200, 2600], [5260, 2720], [5250, 2860], [5290, 2960], [5420, 2950], [5520, 2915], [5580, 2906], [5580, 2886]]},   // it winds: nobody keeps it
  {id: 'camp', k: 'track', pts: [J4, [3820, 3000], [3780, 3150], [3762, 3262]]},
  {id: 'swim', k: 'trail', pts: [J3, [2120, 1640], [1960, 1600], [1800, 1560], [1660, 1520]]},
  {id: 'orchard', k: 'track', pts: [J3, [2420, 1680], [2600, 1700], [2800, 1690], [3000, 1660], [3150, 1620], [3250, 1590]]},
  {id: 'east', k: 'track', pts: [[4300, 1016], [4450, 1080], [4650, 1110], [4900, 1130], [5150, 1140], [5450, 1150], [5750, 1150], [6000, 1145], [6250, 1120], [6500, 1060], [6760, 1080], [6980, 1150], [7100, 1160], [7240, 1150], [7500, 1110], [7800, 1100], [8100, 1120], [8300, 1180], [8420, 1320], [8480, 1560], [8520, 1840], [8600, 2120], [8800, 2190], [9050, 2180], [9200, 2120], [9200, 2010]]},
];
// the haven lane: market street runs on east out of the haven (its art ends at x 2740): pavement under the shopfronts, cobbles,
// the south kerb; three public buildings stand on its north side (lane12.py), a trail leaves its east end for the orchard
const ROOMS12 = ['cafe', 'store', 'library', 'inn'];
const LANE = {x0: 2740, x1: 3200, yb: 438, walk: 452, kerb: 499, y1: 504, hx: WL_HOLES.haven.x, hy: WL_HOLES.haven.y,
  bld: [['lane_store', 2796, 'store'], ['lane_library', 2930, 'library'], ['lane_inn', 3080, 'inn']]};
WL_ROADS.push({id: 'lanetrail', k: 'trail', pts: [[3176, 498], [3214, 560], [3236, 680], [3206, 840], [3184, 1000], [3214, 1180], [3236, 1380], [3250, 1590]]});
const WL_CREEK = [[-10, 3330], [300, 3360], [440, 3380], [700, 3420], [1000, 3460], [1300, 3450], [1600, 3470], [1900, 3520], [2200, 3560], [2450, 3560], [2622, 3500], [2800, 3440],
  [3050, 3420], [3300, 3440], [3550, 3400], [3760, 3352], [4000, 3330], [4300, 3300], [4600, 3260], [4900, 3200], [5200, 3140], [5500, 3100], [5800, 3080], [6160, 3060]];
const WL_CREEK_HW = 15;
// v0.13: the creek runs on east under the new country; a river comes down from the north and is forded on the east road
WL_CREEK.push([6600, 3040], [7100, 3000], [7600, 3060], [8200, 3020], [8800, 3080], [9400, 3040], [10260, 3000]);
const WL_RIVER = [[7050, -10], [7020, 300], [6980, 640], [7030, 900], [7050, 1150], [7010, 1500], [7060, 1900], [7000, 2300], [7040, 2700], [7080, 3010]];
const WL_PONDS = [{x: 1500, y: 1490, rx: 110, ry: 58}, {x: 3100, y: 4220, rx: 84, ry: 44}, {x: 4110, y: 1160, rx: 118, ry: 56}];
const WL_PLANKS = [[1610, 1484, 1690, 1496], [431, 3392, 453, 3404], [431, 3352, 453, 3362]];   // the swimming-hole jetty, the washed-out bridge's two stubs
const WL_FIELDS = [{x0: 2050, y0: 4380, x1: 2262, y1: 4560, k: 'veg'}, {x0: 2640, y0: 4300, x1: 2880, y1: 4560, k: 'wheat'}, {x0: 920, y0: 4780, x1: 1110, y1: 4990, k: 'veg'},
  {x0: 1240, y0: 4440, x1: 1440, y1: 4640, k: 'wheat'}, {x0: 2700, y0: 1730, x1: 2960, y1: 1900, k: 'orchard'}];
// fences: rail (farm) or old (grey, sagging wire). gaps: [x, y, half-width]
const WL_FENCES = [
  {k: 'rail', pts: [[2236, 4150], [2600, 4150]], gaps: [[2306, 4150, 16]]}, {k: 'rail', pts: [[2236, 4482], [2600, 4482]], gaps: [[2414, 4482, 16]]},
  {k: 'rail', pts: [[2236, 4150], [2236, 4482]]}, {k: 'rail', pts: [[2600, 4150], [2600, 4482]]},
  {k: 'rail', pts: [[2440, 4116], [3380, 4116]], gaps: [[3100, 4116, 0]]}, {k: 'rail', pts: [[2460, 4030], [2460, 3950]]},
  {k: 'rail', pts: [[3400, 3440], [3400, 5120]], gaps: [[3400, 4066, 13]], gate: [3400, 4066]},
  {k: 'rail', pts: [[880, 4600], [1380, 4600]], gaps: [[1150, 4600, 14]]}, {k: 'rail', pts: [[880, 4600], [880, 5000]], gaps: [[880, 4646, 16]]}, {k: 'rail', pts: [[880, 5000], [1380, 5000]]},
  {k: 'rail', pts: [[2680, 1720], [2980, 1720]], gaps: [[2830, 1720, 14]]},
  {k: 'old', pts: [[3300, 0], [3300, 1640]]}, {k: 'old', pts: [[3300, 1640], [5900, 1640]], gaps: [[4180, 1640, 16]]}, {k: 'old', pts: [[5900, 1640], [5900, 5110]]},
  {k: 'old', pts: [[4300, 1640], [4300, 3300]], gaps: [[4300, 2982, 12]]},
];
// hedgerows: bushes shoulder to shoulder with the odd tree, along the paddock tracks
const WL_HEDGES = [[[1560, 3850], [2270, 3960]], [[2380, 3955], [2420, 3860]], [[2480, 4000], [3360, 4030]], [[2236, 4130], [2236, 3700]], [[2660, 4130], [2660, 3780]],
  [[1240, 3980], [1110, 4560]], [[1600, 4800], [1960, 4880]], [[1500, 4960], [1980, 4990]]];
// hand-placed landmarks: [sprite, x, y, flip?]
const WL_PLACES = [
  // the neighbour's farm (down the south-west lane)
  ['farmhouse', 1100, 4690], ['shed', 1240, 4700], ['windmill', 980, 4590], ['trough', 1030, 4740], ['bale', 1270, 4760], ['bale', 1290, 4772, 1], ['woodpile', 1190, 4610], ['pump', 1060, 4612],
  ['scarecrow', 1010, 4880], ['wheelbarrow', 1130, 4790], ['mailbox', 1196, 4760], ['barrel', 1222, 4706], ['bucket', 1232, 4712], ['sack', 1260, 4716], ['cartwheel', 960, 4710], ['chopblock', 1210, 4640],
  ['signpost3', 1180, 4746],
  // the home paddocks and the dam paddock
  ['trough', 2500, 4300], ['tank', 2550, 4200], ['bale', 2300, 4420], ['bale', 2320, 4430, 1], ['windmill', 3020, 4160], ['trough', 3060, 4180], ['signpost3', 2352, 4012], ['bale', 2700, 4580],
  ['signboard', 3366, 4058], ['mailbox', 2470, 4640], ['sawhorse', 2310, 4560], ['bale', 2780, 4590, 1],
  // the creek bridge and the washed-out one
  ['signboard', 466, 3424], ['stump', 420, 3430], ['log_1', 500, 3440],
  // the crossroads (J2): a bench, the signpost, the post rider's bike spot
  ['signpost3', 2336, 2966], ['bench', 2262, 2930], ['noticeboard', 2370, 2928], ['rock_2', 2370, 2996],
  // the lookout: rocks, a bench facing west, a cairn
  ['boulder_0', 930, 2400], ['boulder_1', 1010, 2390], ['bench', 950, 2450], ['cairn_0', 990, 2470], ['rock_1', 900, 2460], ['rock_3', 1040, 2440],
  // the abandoned cabin (the v0.11 one, moved up the cabin trail into the long grass)
  ['cabin_broken', 1300, 2190], ['mailbox', 1356, 2222], ['fencefrag', 1240, 2230], ['barrel', 1236, 2196], ['bucket', 1376, 2196], ['stump_1', 1400, 2250],
  // J3 and the haven road
  ['signpost3', 2290, 1666], ['well', 2200, 1600], ['bench', 2500, 1300],
  // the swimming hole
  ['log_0', 1560, 1580], ['reeds_0', 1420, 1550], ['reeds_1', 1590, 1440], ['reeds_2', 1380, 1460], ['stump_0', 1700, 1540], ['bucket', 1690, 1500],
  // the orchard and the hives
  ['shed', 3200, 1560], ['crates', 3240, 1610], ['signboard', 3270, 1600], ['barrel', 3160, 1600],
  // the old road east, J4 and the woodcutter's camp
  ['signpost3', 3884, 2846], ['woodpile', 3700, 3240], ['chopblock', 3790, 3236], ['log_2', 3820, 3280], ['stump_2', 3730, 3290], ['sawhorse', 3760, 3214], ['shed', 3680, 3200],
  // the overgrown way to the stones: warning cairns, the sign, offerings
  ['cairn_0', 4156, 3100], ['cairn_1', 4228, 3078], ['signboard', 4340, 2977], ['cairn_0', 4688, 2876], ['cairn_1', 5107, 2880], ['cairn_0', 5224, 2771], ['stump_1', 4985, 3031],
  ['snag_0', 4573, 2528], ['snag_1', 4748, 3078], ['snag_2', 5158, 2683], ['cairn_1', 4446, 2590], ['cairn_0', 5300, 2900],
  // the old gate (drawn live) and the pond country behind it: the mound, lanterns, the shack, the Ranger's log
  ['ruin', 4300, 1000], ['stonelantern', 4258, 1018], ['stonelantern', 4344, 1018], ['cairn_1', 4370, 1060], ['log_1', 4200, 1080], ['shed', 4000, 1060], ['reeds_0', 4010, 1200], ['reeds_2', 4200, 1214],
  ['signpost2', 4470, 1074], ['breadbox', 4140, 1580], ['boulder_0', 4240, 1500],
  // the haven lane: the store, the library, the inn; crates and boards on the pavement; lamps, planters, a bench on the south verge
  ['lane_store', 2796, 438], ['lane_library', 2930, 438], ['lane_inn', 3080, 438],
  ['crate_or', 2758, 451], ['crate_ap', 2770, 452], ['aframe', 2822, 452], ['aframe_book', 2900, 451], ['bikeb', 2986, 451], ['barrelfl', 3006, 450], ['pots', 3150, 450], ['cafetable', 3172, 470],
  ['lamppost', 2780, 520], ['planter', 2846, 514], ['bench', 2900, 522], ['lamppost', 2960, 520], ['planter2', 3016, 514], ['flowercart', 3070, 524], ['lamppost', 3130, 520], ['streettree', 2760, 600],
  ['signpost1', 3196, 520],
  // the haven road verge near the gate
  ['lamppost', 2380, 790], ['lamppost', 2462, 790], ['bench', 2470, 840],
];
// ---- v0.13: THE WALLS. The first haven gets an outer ward (curtain walls round the haven and Lantern Lane, a gatehouse on the
// haven road, a postern for the orchard trail, towers at the corners, guards); far east, past the heath, the ford and the
// poplar mile, KINDLEWICK: the second haven, a walled city of four quarters (the Gate Ward, Lantern Square, Neon Row,
// Orchard End) with the Old Square (the v0.11 lantern square, its bar and curio shop) through an inner arch.
// Walls are drawn here (wlPaintWalls); the city's houses come from the python sprite library (city13.py).
WL_PLACES.splice(WL_PLACES.findIndex(p => p[0] === 'lamppost' && p[1] === 2380), 3, ['lamppost', 2362, 846], ['lamppost', 2482, 846], ['bench', 2530, 856], ['signboard', 2500, 846]);
const HAVEN_W = {x0: 2040, y0: 92, x1: 3270, y1: 800};
const CITY = {x0: 8600, y0: 440, x1: 10000, y1: 2000};
// walls: h (runs east-west, foot line y) or v (runs north-south, line x); gates: open spans along the run
const WALLS = [
  {k: 'h', y: HAVEN_W.y1, x0: HAVEN_W.x0, x1: HAVEN_W.x1, gates: [[2396, 2448], [3194, 3240]]}, {k: 'h', y: HAVEN_W.y0, x0: HAVEN_W.x0, x1: HAVEN_W.x1, gates: []},
  {k: 'v', x: HAVEN_W.x0, y0: HAVEN_W.y0, y1: HAVEN_W.y1}, {k: 'v', x: HAVEN_W.x1, y0: HAVEN_W.y0, y1: HAVEN_W.y1},
  {k: 'h', y: CITY.y1, x0: CITY.x0, x1: CITY.x1, gates: [[9174, 9226]]}, {k: 'h', y: CITY.y0, x0: CITY.x0, x1: CITY.x1, gates: []},
  {k: 'v', x: CITY.x0, y0: CITY.y0, y1: CITY.y1}, {k: 'v', x: CITY.x1, y0: CITY.y0, y1: CITY.y1},
  {k: 'h', y: 700, x0: 9000, x1: 9440, gates: [[9108, 9156]], low: true},
];
const TOWERS = [[2040, 800], [3270, 800], [2040, 92], [3270, 92], [2370, 800], [2474, 800], [3176, 800], [3258, 800], [2660, 92],
  [8600, 2000], [10000, 2000], [8600, 440], [10000, 440], [9150, 2000], [9250, 2000], [8600, 1220], [10000, 1220], [9300, 440]];
const ARCHES = [[2422, 800, 'gatearch'], [3217, 800, 'postern'], [9200, 2000, 'gatearch'], [9132, 700, 'postern']];
// paving inside the walls: cobbled streets, flagged squares
const CITY_PAVE = [
  {x0: 9000, y0: 1800, x1: 9420, y1: 1996, k: 'flag'},   // the Gate Ward
  {x0: 9176, y0: 1180, x1: 9226, y1: 1800, k: 'cob'},    // the high street
  {x0: 9000, y0: 960, x1: 9440, y1: 1180, k: 'flag'},    // Lantern Square
  {x0: 9112, y0: 704, x1: 9152, y1: 960, k: 'cob'},      // the lane to the Old Square
  {x0: 9440, y0: 1040, x1: 9980, y1: 1092, k: 'cob'},    // Neon Row
  {x0: 9440, y0: 1092, x1: 9484, y1: 1432, k: 'cob'},
  {x0: 9440, y0: 1380, x1: 9980, y1: 1432, k: 'cob'},    // Neon Row, the back street
  {x0: 8660, y0: 1480, x1: 9176, y1: 1514, k: 'cob'},    // Orchard End lanes
  {x0: 8660, y0: 1740, x1: 9176, y1: 1772, k: 'cob'},
  {x0: 9226, y0: 1600, x1: 9900, y1: 1634, k: 'cob'},    // the east lane past the duck pond
  {x0: 2760, y0: 640, x1: 3200, y1: 664, k: 'cob'},      // the haven's outer ward lane (south of Lantern Lane)
];
// buildings: [sprite, x, foot y, room or null]; doors are cut from the sprite's own geometry (A.city)
const CITY_BLD = [
  ['c_guard', 9070, 1840, 'guard'], ['c_stable', 9340, 1840, null],
  ['c_house1', 9070, 960, null], ['c_pub', 9220, 960, 'pub'], ['c_house4', 9374, 960, null],
  ['c_hall', 9546, 1040, null], ['c_records', 9684, 1040, 'records'], ['c_tailor', 9800, 1040, null], ['c_house2', 9916, 1040, null],
  ['c_undercroft', 9530, 1380, null], ['c_shop2', 9656, 1380, null], ['c_shop3', 9780, 1380, null], ['c_house3', 9904, 1380, null],
  ['c_cottage', 8740, 1480, 'cottage'], ['c_cottage2', 8880, 1480, null], ['c_bakery', 9060, 1480, 'bakery'],
  ['c_cottage3', 8740, 1740, null], ['c_cottage2', 8900, 1740, null], ['c_house4', 9060, 1740, null],
  ['c_cottage3', 9330, 1600, null], ['c_house2', 9480, 1600, null], ['c_cottage', 9800, 1600, null],
  // the haven's outer ward: houses between Lantern Lane and the wall
  ['c_house3', 2810, 640, null], ['c_cottage3', 2930, 640, null], ['c_house4', 3060, 640, null], ['c_cottage2', 3170, 640, null],
  // farms in the orchard country outside Kindlewick
  ['c_cottage2', 8150, 1640, null], ['c_cottage3', 7740, 940, null], ['c_stable', 8290, 1700, null],
];
for (const [s, x, y] of CITY_BLD) WL_PLACES.push([s, x, y]);
WL_PLACES.push(
  // the Gate Ward
  ['c_stall_fruit', 9030, 1960], ['c_stall_bread', 9080, 1964], ['noticeboard', 9290, 1924], ['well', 9370, 1950], ['barrel', 9126, 1846], ['c_crate_ap', 9140, 1850], ['woodpile', 9420, 1846],
  ['bale', 9400, 1860], ['lamppost', 9160, 1980], ['lamppost', 9240, 1980], ['trough', 9300, 1872], ['wheelbarrow', 9010, 1880],
  // Lantern Square: lamps, tables, stalls, a well for a fountain, planters, benches
  ['lamppost', 9010, 990], ['lamppost', 9420, 990], ['lamppost', 9010, 1170], ['lamppost', 9420, 1170], ['well', 9220, 1080],
  ['cafetable', 9140, 1010], ['cafetable', 9300, 1010], ['cafetable', 9120, 1140], ['cafetable', 9330, 1140], ['c_stall_flower', 9040, 1100], ['c_stall_fruit', 9396, 1100],
  ['planter', 9180, 1170], ['planter2', 9270, 1170], ['bench', 9220, 1150], ['flowercart', 9060, 1040], ['barrelfl', 9160, 966], ['barrelfl', 9284, 966], ['aframe', 9196, 974],
  // the lane to the Old Square
  ['stonelantern', 9102, 716], ['stonelantern', 9164, 716], ['lamppost', 9100, 860], ['planter', 9170, 900],
  // Neon Row
  ['lamppost', 9500, 1100], ['lamppost', 9740, 1100], ['lamppost', 9920, 1100], ['bikeb', 9610, 1048], ['aframe_book', 9716, 1050], ['pots', 9840, 1048], ['crate_or', 9590, 1386], ['c_barrel', 9706, 1388],
  ['bikeb', 9846, 1388], ['lamppost', 9600, 1440], ['lamppost', 9860, 1440], ['cafetable', 9940, 1100], ['signboard', 9470, 1236],
  // Orchard End
  ['picket', 8740, 1528], ['picket', 8880, 1528], ['mailbox', 8780, 1490], ['barrel', 8930, 1490], ['planter', 9010, 1490], ['aframe', 9090, 1492], ['bale', 8690, 1660], ['bale', 8706, 1668, 1],
  ['wheelbarrow', 8820, 1770], ['bucket', 8990, 1756], ['pump', 9010, 1700], ['scarecrow', 9700, 1830], ['tank', 9920, 1720], ['bench', 9560, 1700], ['lamppost', 9300, 1640], ['lamppost', 9700, 1640],
  ['mailbox', 9360, 1612], ['picket', 9800, 1648],
  // the haven's outer ward: guards' brazier, a cart, barrels by the wall, a well, a noticeboard just inside the gate
  ['barrel', 2340, 780], ['c_barrel', 2500, 778], ['noticeboard', 2520, 760], ['woodpile', 2300, 770], ['well', 2860, 720], ['lamppost', 2790, 690], ['lamppost', 3120, 690],
  ['crate_or', 3020, 680], ['c_crate_ap', 3034, 684], ['bench', 2960, 700], ['planter', 2900, 692], ['wheelbarrow', 2700, 760], ['bale', 2640, 770],
  // the long road east: the heath (a waystation's ruin, standing stones, a lone snag), the ford, the poplar mile, the orchard country
  ['ruin', 6420, 1010], ['cairn_1', 6380, 1020], ['boulder_0', 6300, 1180], ['boulder_1', 6560, 1200], ['cairn_0', 6620, 1000], ['snag_1', 6700, 1220], ['signpost2', 6200, 1150],
  ['boulder_1', 6050, 1060], ['cairn_1', 6860, 1010], ['rock_2', 6900, 1210],
  ['signboard', 6930, 1190], ['log_1', 7110, 1206], ['stump_2', 7140, 1100], ['reeds_0', 6996, 1100], ['reeds_1', 7090, 1190],
  ['woodpile', 7380, 1196], ['log_0', 7420, 1206], ['sack', 7440, 1196], ['cartwheel', 7460, 1210], ['bucket', 7400, 1210], ['signpost3', 7820, 1140],
  ['scarecrow', 8000, 1380], ['trough', 8200, 1740], ['bale', 8100, 1760], ['bale', 8120, 1770, 1], ['windmill', 8040, 1660], ['mailbox', 8190, 1660], ['signpost2', 8440, 1240],
);
const WL_POPLARS = []; for (const sd of [-1, 1]) for (let x = 7260 + (sd > 0 ? 17 : 0), k = 0; x < 7800; x += Math.round(34 * (.72 + wlH(k, sd + 5, 104) * .56)), k++) { if (wlH(k, sd, 105) < .08) continue;   // v0.15: never a clone row
  WL_POPLARS.push([x, (x < 7500 ? 1150 - (x - 7260) * .16 : 1112) + sd * 32 + (sd > 0 ? 26 : 0) + Math.round((wlH(k, sd, 106) - .5) * 6)]); }
WL_FIELDS.push({x0: 7880, y0: 1240, x1: 8240, y1: 1480, k: 'wheat'}, {x0: 7700, y0: 1560, x1: 7980, y1: 1780, k: 'veg'}, {x0: 9660, y0: 1760, x1: 9900, y1: 1900, k: 'veg'},
  {x0: 8660, y0: 1560, x1: 8980, y1: 1700, k: 'orchard'}, {x0: 8660, y0: 1250, x1: 8980, y1: 1440, k: 'orchard'}, {x0: 7560, y0: 860, x1: 7900, y1: 1040, k: 'orchard'});
WL_PONDS.push({x: 9620, y: 1720, rx: 70, ry: 34}, {x: 6480, y: 1300, rx: 90, ry: 40});
const inCity = (x, y) => x > CITY.x0 && x < CITY.x1 && y > CITY.y0 && y < CITY.y1;
const inHavenW = (x, y) => x > HAVEN_W.x0 && x < HAVEN_W.x1 && y > HAVEN_W.y0 && y < HAVEN_W.y1;
function paveAt(x, y) { for (const p of CITY_PAVE) if (x >= p.x0 && x < p.x1 && y >= p.y0 && y < p.y1) return p; return null; }
// ---- country: 0 farm, 1 hedge / paddock, 2 long grass, 3 woods, 4 the old country ------------------------------------------------
const WL_CIRC_C = [WL_HOLES.circle.x + 280, WL_HOLES.circle.y + 200];
function wlBiome(x, y) {
  const X = x + (wlN(x, y, 700, 1) - .5) * 260, Y = y + (wlN(x, y, 600, 2) - .5) * 220;
  let tw = Y > 3900 ? 0 : Y > 3250 ? (3900 - Y) / 650 : Y > 2650 ? 1 + (3250 - Y) / 600 : Y > 2000 ? 2 : Y > 1300 ? 2 - (2000 - Y) / 700 * 1.5 : .4;
  if (X > 3000) { const te = 3 + wlClamp((X - 4100) / 900, 0, 1); tw = tw + (te - tw) * wlClamp((X - 3000) / 600, 0, 1); }
  const dc = Math.hypot(x - WL_CIRC_C[0], (y - WL_CIRC_C[1]) * 1.2); tw = tw + (.8 - tw) * wlClamp(1 - (dc - 300) / 170, 0, 1);   // the stones sit in an old sunlit clearing
  const dp = Math.hypot(x - 4110, y - 1160); tw = tw + (2.7 - tw) * wlClamp(1 - (dp - 160) / 300, 0, 1) * .6;                 // the rain pond: softer woods
  if (X > 5600) { const hk = wlClamp((X - 5600) / 800, 0, 1), fk = wlClamp((X - 7300) / 700, 0, 1);       // v0.13: heath, then farmland
    const far = wlClamp((Math.abs(Y - 1200) - 900) / 600, 0, 1);                                                  // away from the road the old woods stay
    tw = tw + (2.35 - tw) * hk * (1 - far); tw = tw + (.7 - tw) * fk * (1 - far * .7); }
  return wlClamp(tw, 0, 4);
}
// forest: where the trees close in (higher = thicker); thresholds per country
function wlForest(x, y, t) {
  let f = wlN(x, y, 300, 5) * .62 + wlN(x, y, 95, 6) * .38;
  const th = t < 1 ? .8 - t * .06 : t < 2 ? .74 + (t - 1) * .02 : t < 3 ? .76 - (t - 2) * .3 : .46 - (t - 3) * .06;
  const edge = Math.min(x, y, WL.w - x, WL.h - y); if (edge < 200) f += (200 - edge) / 200 * .6;            // the world's rim is woods
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k], dx = Math.max(H_.x - x, 0, x - H_.x - H_.w), dy = Math.max(H_.y - y, 0, y - H_.y - H_.h), d = Math.hypot(dx, dy);
    if (d < 90) f += (90 - d) / 90 * .5; }                                                                // the holes are framed by trees
  if (inCity(x, y) || inHavenW(x, y)) f -= 1.2; else if (Math.abs(x - CITY.x0 - 700) < 840 && Math.abs(y - 1220) < 880) f -= .5;
  if (x > 3300 && x < 6200 && y < 1640) f += .12; if (x > 4300 && y > 1640 && y < 3300) f += .1;                      // behind the old fences
  return f - th;
}
const WL_PAL = [   // per country: base, alt, light, shade (forest floor)
  [[0x5a, 0x8e, 0x40], [0x4e, 0x80, 0x3c], [0x6c, 0x9e, 0x46], [0x40, 0x6e, 0x36]],
  [[0x56, 0x88, 0x3e], [0x4a, 0x7a, 0x3a], [0x66, 0x96, 0x44], [0x3c, 0x68, 0x34]],
  [[0x76, 0x80, 0x44], [0x68, 0x72, 0x3c], [0x86, 0x8e, 0x4c], [0x54, 0x5e, 0x32]],
  [[0x4c, 0x7c, 0x44], [0x45, 0x72, 0x40], [0x5a, 0x8c, 0x4a], [0x34, 0x5c, 0x36]],
  [[0x38, 0x5a, 0x40], [0x32, 0x52, 0x3a], [0x44, 0x6a, 0x4a], [0x26, 0x42, 0x32]]];
const WL_PALQ = [];   // v0.13: eighth steps (33 palettes): transitions drift, never band
for (let q = 0; q <= 32; q++) { const t = q / 8, i = Math.min(3, Math.floor(t)), k = t - i; WL_PALQ.push(WL_PAL[0].map((_, j) => WL_PAL[i][j].map((v, c) => Math.round(v + (WL_PAL[i + 1][j][c] - v) * k)))); }
const hexC = h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
const WL_PATH = ['c4a06a', 'b4905c', 'a68250', 'd0ae76'].map(hexC), WL_PATHW = ['8e7e5e', '7e6e52', '6e6048', 'a29272'].map(hexC), WL_LIP = hexC('7a5a36'), WL_LIPW = hexC('4a3e2c');
const WL_WATER = ['5cc4b4', '4ab0a6', '9ee0d0', '3e9a96'].map(hexC), WL_BANK = ['c8742e', 'a2561e', '5a3018'].map(hexC), WL_FOAM = hexC('e6fff4');
const WL_BANKN = ['4a3220', '6e4a2c'].map(hexC), WL_WSH = hexC('3a8e8a'), WL_BANKS = ['a8784a', '7e5432', '553620'].map(hexC), WL_STONEB = ['b4ae9c', '8a8476', '5e5a50'].map(hexC);   // v0.15 banks
const WL_SOIL = ['6b4a2c', '5a3c22', '7d5834', '3b7c3a', '58994a', '8cc462'].map(hexC), WL_WHEAT = ['c8a84a', 'b08e3a', 'dcc068', '8a6e2a'].map(hexC);
const LANE_SS = ['5e4a30', '92784d', 'b79b67', 'd5bd81', 'efdca3'].map(hexC), LANE_CB = ['4f4739', '6c675c', '898171', 'a69c87', 'c3b8a6'].map(hexC), LANE_DK = hexC('3f301d');
function hvH(...a) { let v = 2166136261; for (const x of a) v = Math.imul((v ^ (x | 0)) >>> 0, 16777619) >>> 0; return v; }
const LANE_CUTS = new Map();
function laneFlag(x, y, seed = 7) {
  const row = Math.floor(y / 7), r = y % 7; let cuts = LANE_CUTS.get(row);
  if (!cuts) { cuts = []; let xx = -(hvH(row, seed) % 9), k = 0; while (xx < 2000) { cuts.push(xx); xx += 8 + hvH(row, k, seed) % 9; k++; } LANE_CUTS.set(row, cuts); }
  let a = cuts[0]; for (const c of cuts) { if (c > x) break; a = c; }
  const u = x - a, k = hvH(a, row, seed) % 9;
  if (r === 6 || u === 0) return 1; if (r === 0 && k % 3 === 0) return 4; return k < 6 ? 3 : 2;
}
function laneCobble(x, y) {
  const row = Math.floor(y / 5), r = y % 5, off = (row % 2) * 3 + hvH(row, 9) % 2, u = (x + off) % 7, col = Math.floor((x + off) / 7), k = hvH(col, row, 2) % 7;
  if (r === 4 || u === 6) return (r === 4 && u === 6) ? 'c0' : 'c1';
  if ((r === 0 && (u === 0 || u === 5)) || (r === 3 && (u === 0 || u === 5))) return 'c1';
  const base = k < 4 ? 'c3' : k < 6 ? 'c2' : 's2';
  if (r === 0 || (u === 0 && r < 3)) return base === 'c3' ? 'c4' : 'c3';
  return base;
}
function laneCol(x, y) {
  const hx = x - LANE.hx, hy = y - LANE.hy;
  if (x >= LANE.x1 - 3) return x === LANE.x1 - 1 ? LANE_DK : LANE_SS[x === LANE.x1 - 3 ? 4 : 2];
  if (y < LANE.walk) return y === LANE.yb - 8 ? LANE_DK : LANE_SS[laneFlag(hx, hy)];
  if (y < LANE.kerb) { const c = laneCobble(hx, hy); return c[0] === 'c' ? LANE_CB[+c[1]] : LANE_SS[+c[1]]; }
  return y === LANE.kerb ? LANE_CB[0] : y === LANE.kerb + 1 ? LANE_SS[4] : y === LANE.kerb + 2 ? LANE_SS[2] : LANE_DK;
}
const WL_PLANK = ['8e5c34', '6c4026', 'ab7644', '3a2616'].map(hexC);
const WL_DIRT = ['806a46', '74603e'].map(hexC), WL_HEATH = ['76685a', '6a5e52'].map(hexC);
// a tuft: a little three-blade clump on a jittered 9 px grid (1 = the lit blade tips, 2 = the shade at its foot)
function wlTuft(x, y) { const cx = Math.floor(x / 9), cy = Math.floor(y / 9), h = wlH(cx, cy, 33); if (h > .42) return 0;
  const tx = cx * 9 + 2 + (wlH(cx, cy, 34) * 5 | 0), ty = cy * 9 + 2 + (wlH(cx, cy, 35) * 5 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && (dx === 0 || dx === 2)) return 1; if (dy === -1 && dx === 1) return 1; if (dy === 1 && dx >= 0 && dx <= 2) return 2; return 0; }
// the odd flower: a 3-pixel bloom in small drifts (never single specks)
const WL_FLW = [[0xf2, 0xee, 0xde], [0xe8, 0xcc, 0x5e], [0xc6, 0x98, 0xd8]];
function wlFlower(x, y) { if (wlN(x, y, 60, 36) < .72) return null; const cx = Math.floor(x / 13), cy = Math.floor(y / 11), h = wlH(cx, cy, 37); if (h > .3) return null;
  const tx = cx * 13 + 3 + (wlH(cx, cy, 38) * 7 | 0), ty = cy * 11 + 3 + (wlH(cx, cy, 39) * 5 | 0), dx = x - tx, dy = y - ty;
  if ((dx === 0 && Math.abs(dy) <= 1) || (dy === 0 && Math.abs(dx) <= 1)) return dx === 0 && dy === 0 ? [0xf8, 0xe0, 0x70] : WL_FLW[(h * 10 | 0) % 3]; return null; }
// ---- geometry helpers ------------------------------------------------------------------------------------------------------
function segD(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = ax + dx * t - px, ey = ay + dy * t - py; return Math.sqrt(ex * ex + ey * ey); }
const WL_SEGS = [];   // every road / creek segment: {ax, ay, bx, by, hw, k}
for (const r of WL_ROADS) for (let i = 0; i < r.pts.length - 1; i++) WL_SEGS.push({ax: r.pts[i][0], ay: r.pts[i][1], bx: r.pts[i + 1][0], by: r.pts[i + 1][1], hw: WL_HW[r.k], k: r.k, road: r.id});
for (let i = 0; i < WL_CREEK.length - 1; i++) WL_SEGS.push({ax: WL_CREEK[i][0], ay: WL_CREEK[i][1], bx: WL_CREEK[i + 1][0], by: WL_CREEK[i + 1][1], hw: WL_CREEK_HW, k: 'creek'});
for (let i = 0; i < WL_RIVER.length - 1; i++) WL_SEGS.push({ax: WL_RIVER[i][0], ay: WL_RIVER[i][1], bx: WL_RIVER[i + 1][0], by: WL_RIVER[i + 1][1], hw: 20, k: 'creek'});
function segsNear(x0, y0, x1, y1, pad) { return WL_SEGS.filter(s => Math.max(s.ax, s.bx) + s.hw + pad > x0 && Math.min(s.ax, s.bx) - s.hw - pad < x1 && Math.max(s.ay, s.by) + s.hw + pad > y0 && Math.min(s.ay, s.by) - s.hw - pad < y1); }
function inHole(x, y) { for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; if (x >= H_.x && x < H_.x + H_.w && y >= H_.y && y < H_.y + H_.h) return k; } return null; }
const WASHED = [442, 3378];   // the washed-out bridge: water wins between the two stubs
// the class of one ground pixel: 0 grass, 1 path, 2 water, 3 soil, 4 plank, 5 hole, 6 wheat, 7 orchard grass, 8 the lane's paving
function wlClass(x, y, segs) {
  if (inHole(x, y)) return 5;
  if (x >= LANE.x0 && x < LANE.x1 && y >= LANE.yb - 8 && y < LANE.y1) return 8;
  if ((x > 2700 && x < 3300 && y > 600 && y < 700) || (x > 8900 && x < 10000 && y > 690 && y < 2000)) { const pv = paveAt(x, y); if (pv) return pv.k === 'cob' ? 9 : 10; }
  for (const p of WL_PLANKS) if (x >= p[0] && x <= p[2] && y >= p[1] && y <= p[3]) return 4;
  let road = 99, water = 99, wob = (wlN(x, y, 9, 7) - .5) * 3;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { const dw = d + (wlN(x, y, 23, 8) - .5) * 5; if (dw < water) water = dw; } else if (d + wob < road) { road = d + wob; if (road < 0 && s.k === 'overgrown' && wlN(x, y, 6, 9) > .6) road = 1; } }
  for (const p of WL_PONDS) { const e = Math.sqrt(((x - p.x) / p.rx) ** 2 + ((y - p.y) / p.ry) ** 2); const d = (e - 1) * Math.min(p.rx, p.ry) + (wlN(x, y, 17, 10) - .5) * 6; if (d < water) water = d; }
  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = wlN(x, y, 7, 91) * 7;   // v0.15: a ragged edge, and only the heads show at the back
      if (e < rag - 1) return 0; if (y - f.y0 < 2 && ((x - f.x0 + 1) % 4) !== 2) return 0; return 6; }
    return f.k === 'orchard' ? 7 : 3; }
  return 0;
}
// ---- v0.15 ground helpers -------------------------------------------------------------------------------------------------------
function wheatCol(x, y, F_) {
  const y0 = F_ ? F_.y0 : 0, x0 = F_ ? F_.x0 : 0, k = Math.floor((y - y0) / 7), ry = (y - y0) % 7, off = (k % 2) * 2, m = Math.floor((x - x0 - off) / 4), u = (x - x0 - off) - m * 4;
  const hh = wlH(m, k, 95), lift = hh < .3 ? 1 : 0, r = ry + lift, pop = hh > .985;
  if (F_) { const L = Math.hypot(F_.x1 - F_.x0, F_.y1 - F_.y0), tx = (x - F_.x0) / (F_.x1 - F_.x0), ty = (y - F_.y0) / (F_.y1 - F_.y0);   // the trampled track, corner to corner
    if (Math.abs(tx - ty * .8 - .12) * L < 3 + wlN(x, y, 9, 96) * 2) return wlH(x, y, 97) < .2 ? [0x9a, 0x7e, 0x40] : wlH(x, y, 98) < .5 ? [0xc8, 0xb0, 0x66] : [0xb8, 0x9c, 0x52]; }
  const LIT = [0xf2, 0xda, 0x84], HEAD = [0xdc, 0xbc, 0x5c], BODY = [0xc0, 0x9a, 0x3e], BDK = [0x9c, 0x7a, 0x2e], BASE = [0x6e, 0x52, 0x22], RED = [0xd8, 0x40, 0x2e];
  if (r === 0) return u === 1 ? (pop ? RED : LIT) : BDK; if (r === 1) return u <= 1 ? (pop ? RED : LIT) : u === 2 ? HEAD : BDK;
  if (r === 2) return u === 3 ? BODY : pop && u === 1 ? RED : HEAD; if (r === 3) return u === 3 ? BDK : BODY; if (r === 4) return u === 3 || u === 0 ? BDK : BODY;
  if (r === 5) return BDK; return BASE;
}
function cityFlag(x, y) {
  const row = Math.floor(y / 6), r = y % 6, off = hvH(row, 31) % 7; let a = -off, w = 0, k = 0;
  while (true) { w = 10 + hvH(row, k, 32) % 6; if (a + w > x % 2048) break; a += w; k++; if (k > 400) break; }
  const u = (x % 2048) - a, h = hvH(row, k, 33) % 10, jog = (hvH(row, k, 34) % 3) === 0 ? 1 : 0;
  if (r === 5 || u === 0 || (u === 1 && jog && r < 3)) return LANE_SS[1];
  let c = h < 3 ? LANE_SS[2] : h < 8 ? LANE_SS[3] : LANE_SS[2];
  if ((r === 0 || u === 1) && h % 2 === 0) c = LANE_SS[4];
  if (r === 4 && h % 3 === 0) c = LANE_SS[2];
  if (wlN(x, y, 26, 99) > .72) c = [c[0] * .86 | 0, c[1] * .86 | 0, c[2] * .86 | 0];   // worn, darker patches
  return c;
}
// worn earth: only near a road or a gate, a dithered edge, pebbles, and a puddle in the hollows (never a lone stain in the grass)
function wlWorn(x, y, segs, bare) {
  let dr = 99; for (const s of segs) { if (s.k === 'creek') continue; const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (d < dr) dr = d; }
  if (dr > 22) return null; const k = (bare - .86) / .035 - dr / 30;
  if (k < 1 && wlH(x, y, 100) > k) return null;
  if (bare > .955 && dr < 14) return (y % 3 === 0 && wlH(x, y, 101) < .5) ? [0xb4, 0xcc, 0xd0] : [0x6a, 0x8a, 0x96];
  if (wlH(x, y, 102) < .04) return [0x9a, 0x8c, 0x74]; if (wlH(x, y - 1, 102) < .04) return [0x5a, 0x48, 0x30];
  return WL_DIRT[wlN(x, y, 6, 103) > .55 ? 0 : 1];
}
// ---- one ground chunk (day colours; the grade makes the others) ----------------------------------------------------------------
function wlChunkDay(ci, cj) {
  const S_ = WL.CH, x0 = ci * S_, y0 = cj * S_, P = 10, CW = S_ + 2 * P, CHh = S_ + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S_ + 14, y0 + S_ + 14, 8);
  const cls = new Uint8Array(CW * CHh);
  for (let j = 0; j < CHh; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const C = (i, j) => cls[(j + P) * CW + i + P];
  const id = new ImageData(S_, S_), d = id.data;
  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {
    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;
    const t = wlBiome(x, y), wild = t > 3.2;
    if (c === 5) { d[o + 3] = 0; continue; }
    if (c === 8) { col = laneCol(x, y); d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255; continue; }
    if (c === 0 || c === 7) {
      // v0.13 ground: three tones in soft, broad patches (no speckle), lighter sun patches and darker hollows, tufts drawn
      // in little clusters, bare earth and (on the heath) heather in drifts; the bank under a road keeps its shade lip
      const tq = wlClamp(Math.round((t + (wlN(x, y, 160, 11) - .5) * .35) * 8), 0, 32), pal = WL_PALQ[tq];
      const p = wlN(x, y, 90, 3) * .55 + wlN(x, y, 34, 4) * .3 + wlN(x, y, 17, 23) * .15;
      const hdd = holeDist(x, y), sh = hdd > 70 && wlForest(x, y, t) > -.02;   // v0.14: no forest shade hard against a window
      col = sh ? (p > .62 ? pal[1] : pal[3]) : p < .4 ? pal[1] : p > .66 ? pal[2] : pal[0];
      if (!sh) { const bare = wlN(x, y, 46, 24); const wv = t < 2.6 && bare > .86 ? wlWorn(x, y, segs, bare) : null; if (wv) col = wv;
        else if (t > 1.9 && t < 2.8 && x > 5600 && wlN(x, y, 38, 25) > .74) col = wlN(x, y, 9, 26) > .5 ? WL_HEATH[0] : WL_HEATH[1]; }
      const tc = wlTuft(x, y); if (tc && !sh) col = tc === 1 ? pal[2] : pal[3];
      const up = C(i, j - 1);
      if (up === 1 || up === 3 || up === 6 || up === 9 || up === 10) col = pal[3];
      if (up === 2) col = pal[3];
      if (C(i, j - 2) === 6 && up === 6) col = pal[3]; else if (up === 6 || C(i, j - 2) === 6) col = [Math.max(0, pal[3][0] - 10), Math.max(0, pal[3][1] - 12), Math.max(0, pal[3][2] - 6)];   // the wheat's shadow on the verge
      if (c === 0 && (C(i, j - 1) === 4 || C(i, j - 2) === 4)) col = pal[3];
      if (c === 7 && ((x >> 2) + (y >> 2)) % 9 === 0 && wlH(x >> 2, y >> 2, 3) < .3) col = pal[2];
      if (!sh && t < 3) { const fl = wlFlower(x, y); if (fl) col = fl; }
      col = holeTint(col, pal[0], x, y);   // v0.14: no seam at the windows
    } else if (c === 1) {
      const PP = wild ? WL_PATHW : WL_PATH, p = wlN(x, y, 7, 12);
      col = p < .3 ? PP[1] : p > .78 ? PP[3] : PP[0]; if (wlN(x, y, 19, 13) < .22) col = PP[2];
      if (C(i, j - 1) !== 1 && C(i, j - 1) !== 4) col = wild ? WL_LIPW : WL_LIP;                         // the lip under the grass bank
      else if (C(i, j - 2) !== 1 && C(i, j - 2) !== 4) col = PP[2];
      else if (C(i, j + 1) === 0) col = PP[3];
      if (wlH(x, y, 14) < .004) col = [0x8a, 0x7a, 0x6a];
      if (!wild) { let bd = 99, bs = null; for (const s of segs) { if (s.k !== 'road' && s.k !== 'track') continue; const dd = segD(x, y, s.ax, s.ay, s.bx, s.by); if (dd < bd) { bd = dd; bs = s; } }   // v0.15: two wheel ruts
        if (bs && Math.abs(bd - bs.hw * .45) < .75 && wlN(x, y, 13, 92) > .32 && C(i, j - 1) === 1) col = PP[2]; }
    } else if (c === 2) {
      const a1 = C(i, j - 1) !== 2, a2 = C(i, j - 2) !== 2, a3 = C(i, j - 3) !== 2, a4 = C(i, j - 4) !== 2;
      const W_ = WL_WATER;
      const b1 = C(i, j + 1) !== 2, b2 = C(i, j + 2) !== 2, b3 = C(i, j + 3) !== 2, b4 = C(i, j + 4) !== 2;
      const nearPl = C(i, j - 1) === 4 || C(i, j - 2) === 4 || C(i, j - 3) === 4, shPl = C(i - 1, j) === 4 || C(i - 2, j) === 4 || C(i - 3, j) === 4 || C(i, j - 4) === 4 || C(i, j - 5) === 4 || C(i, j - 6) === 4;
      const st = wlH(x >> 2, (y + (x >> 2)) >> 1, 93) < .45;                                   // stones in the near bank
      col = a1 ? WL_BANKN[0] : a2 ? WL_BANKN[1] : a3 ? WL_WSH : a4 ? (wlH(x >> 1, y, 15) < .55 ? WL_FOAM : W_[0]) : W_[0];
      if (nearPl) col = C(i, j - 1) === 4 ? WL_PLANK[1] : C(i, j - 2) === 4 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x1a, 0x0e];   // the deck's front stringer
      else if (!a1 && !a2 && b1) col = st ? WL_STONEB[2] : WL_BANKS[2];
      else if (!a1 && !a2 && b2) col = st ? WL_STONEB[1] : WL_BANKS[1];
      else if (!a1 && !a2 && b3) col = st ? WL_STONEB[0] : WL_BANKS[0];
      else if (!a1 && !a2 && b4) col = W_[3];
      else if (shPl && !a1) col = WL_WSH;
      if (!a1 && !a2 && !a3 && !a4 && !b1 && !b2 && !b3 && !b4 && !nearPl && !shPl) {
        const side = C(i - 1, j) !== 2 || C(i + 1, j) !== 2 || C(i, j + 1) !== 2;
        if (side) col = C(i - 1, j) !== 2 && C(i - 1, j) !== 4 ? WL_BANKN[1] : wlH(x, y >> 1, 16) < .6 ? WL_FOAM : W_[0];
        else { const deep = C(i, j - 9) === 2 && C(i, j + 6) === 2 && C(i - 8, j) === 2 && C(i + 8, j) === 2; col = deep ? W_[1] : W_[0];
          if ((y % 9 === 0) && wlN(x, y, 11, 17) > .68) col = W_[2]; if (wild && deep) col = W_[3]; }
      }
    } else if (c === 3) {                                                                            // v0.14: furrows (the plants are sprites now)
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : wlH(x, y, 29) < .05 ? WL_SOIL[3] : WL_SOIL[1];
      if (r === 1 && wlH(x >> 1, y, 29) < .4) col = [0x9a, 0x72, 0x48];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {                                                                            // v0.14: rows of wheat recede in 3/4: under each row a dark line, then a soil furrow lit at its far lip
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];   // the kerb's south face, its lit top
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3];
        else if ((!pv(C(i - 3, j)) || !pv(C(i + 3, j)) || !pv(C(i, j - 3))) && col === LANE_SS[1] && wlH(x, y, 94) < .6) col = [0x5e, 0x8a, 0x3e]; }   // grass in the outer joints
      else { const q = laneCobble(ox, oy); col = q[0] === 'c' ? LANE_CB[+q[1]] : LANE_SS[+q[1]]; }
      if (C(i, j - 1) !== c && C(i, j - 1) !== 9 && C(i, j - 1) !== 10) col = LANE_DK;
    } else if (c === 4) {
      const horiz = true, r = horiz ? y % 4 : x % 4; col = r === 3 ? WL_PLANK[3] : r === 0 ? WL_PLANK[2] : (x * 13 + (y >> 2) * 7) % 23 === 0 ? WL_PLANK[1] : WL_PLANK[0];
      if (C(i, j + 1) !== 4) col = WL_PLANK[3];
      if (C(i - 1, j) === 2 || C(i - 1, j) === 0) col = WL_PLANK[3]; else if (C(i - 2, j) === 2) col = WL_PLANK[2];   // v0.15: the stringers
      if (C(i + 1, j) === 2 || C(i + 1, j) === 0) col = WL_PLANK[3]; else if (C(i + 2, j) === 2) col = WL_PLANK[1];
    }
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- the grade: a 16^3 look-up per mode (fitted offline), trilinear, cached per colour ------------------------------------------
const WL_LUT = A.wlut || {};
const WL_GCACHE = {gold: new Map(), dusk: new Map(), night: new Map(), night0: new Map()};
function wlGradeCol(r, g_, b, m, raw) {
  const L = WL_LUT[m]; if (!L) return [r, g_, b];
  const key = (r << 16) | (g_ << 8) | b, M = WL_GCACHE[raw && m === 'night' ? 'night0' : m]; const hit = M.get(key); if (hit) return hit;
  const f = v => { const u = v / 16 - .5; const i = Math.max(0, Math.min(14, Math.floor(u))); return [i, Math.max(0, Math.min(1, u - i))]; };
  const [ri, rt] = f(r), [gi, gt] = f(g_), [bi, bt] = f(b), out = [0, 0, 0];
  for (let dr = 0; dr < 2; dr++) for (let dg = 0; dg < 2; dg++) for (let db = 0; db < 2; db++) {
    const w = (dr ? rt : 1 - rt) * (dg ? gt : 1 - gt) * (db ? bt : 1 - bt); if (!w) continue;
    const k = (((ri + dr) * 16 + gi + dg) * 16 + bi + db) * 3; out[0] += L[k] * w; out[1] += L[k + 1] * w; out[2] += L[k + 2] * w; }
  if (m === 'night' && !raw) {   // v0.15: the night is not one flat navy: a soft moonlit lift on the light ground (paths, water, stone), and a trace of each colour's own hue
    const Ld = .3 * r + .59 * g_ + .11 * b, u = wlClamp((Ld - 100) / 95, 0, 1), lift = .04 + .3 * u * u * (3 - 2 * u), mo = [176, 186, 208], dc = [r - Ld, g_ - Ld, b - Ld], Lo = .3 * out[0] + .59 * out[1] + .11 * out[2];
    for (let i = 0; i < 3; i++) { const o_ = Lo + (out[i] - Lo) * .84; out[i] = wlClamp(o_ * 1.08 + (mo[i] - o_) * lift + dc[i] * .05, 0, 255); } }
  const res = [Math.round(out[0]), Math.round(out[1]), Math.round(out[2])]; M.set(key, res); return res;
}
function wlGrade(id, m, raw) {
  if (m === 'day') return id;
  const o = new ImageData(id.width, id.height), s = id.data, d = o.data;
  for (let i = 0; i < s.length; i += 4) { if (!s[i + 3]) continue; const c = wlGradeCol(s[i], s[i + 1], s[i + 2], m, raw); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = s[i + 3]; }
  return o;
}
const toCanvas = id => { const c = document.createElement('canvas'); c.width = id.width; c.height = id.height; c.getContext('2d').putImageData(id, 0, 0); return c; };
const WL_CDAY = new Map(), WL_CC = new Map();   // chunk day ImageData; graded canvases (LRU)
// v0.15: the night lift fades out as the ground nears a window (the ranch, the haven, the stones keep their own night), so the edge still meets
function wlGradeNearHole(id, ci, cj) {
  const o = new ImageData(id.width, id.height), s = id.data, d = o.data;
  for (let y = 0; y < id.height; y++) for (let x = 0; x < id.width; x++) { const i = (y * id.width + x) * 4; if (!s[i + 3]) continue;
    const hd = holeDist(ci * 256 + x, cj * 256 + y), w = hd >= 220 ? 0 : hd <= 30 ? 1 : 1 - (hd - 30) / 190;
    const c = wlGradeCol(s[i], s[i + 1], s[i + 2], 'night'), c0 = w > 0 ? wlGradeCol(s[i], s[i + 1], s[i + 2], 'night', true) : c;
    d[i] = Math.round(c[0] + (c0[0] - c[0]) * w); d[i + 1] = Math.round(c[1] + (c0[1] - c[1]) * w); d[i + 2] = Math.round(c[2] + (c0[2] - c[2]) * w); d[i + 3] = s[i + 3]; }
  return o;
}
function wlChunk(ci, cj, m) {
  const k = ci + ',' + cj + ',' + m; let c = WL_CC.get(k);
  if (c) { WL_CC.delete(k); WL_CC.set(k, c); return c; }
  if (!HOLE_OK) { holeEdgeBuild(); HOLE_OK = Object.keys(HOLE_EDGE).length >= 3; if (!HOLE_OK) for (const q in HOLE_EDGE) delete HOLE_EDGE[q]; }
  let day = WL_CDAY.get(ci + ',' + cj); if (!day) { day = wlChunkDay(ci, cj); WL_CDAY.set(ci + ',' + cj, day); if (WL_CDAY.size > 140) WL_CDAY.delete(WL_CDAY.keys().next().value); }
  c = toCanvas(m === 'night' && holeDist(ci * 256 + 128, cj * 256 + 128) < 400 ? wlGradeNearHole(day, ci, cj) : wlGrade(day, m)); WL_CC.set(k, c); if (WL_CC.size > 72) WL_CC.delete(WL_CC.keys().next().value);
  return c;
}
// ---- sprites: the python library + a few drawn here (fences, offerings, pickups, critters) ----------------------------------------
// tiny pixel grids: '.' clear, letters from the palette
const WL_PIX = {
  rail: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: '563a22'}, g: ['ooo.........', 'oba.........', 'obaoooooooooo', 'obabbbbbbbbbbo', 'obaaaaaaaaaaao', 'oba.ooooooooo', 'oba..........', 'obaoooooooooo', 'obabbbbbbbbbbo', 'obaaaaaaaaaaao', 'oba.ooooooooo', 'oba..........', 'oca..........', 'ooo..........'], a: [1, 13]},
  railpost: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: '563a22'}, g: ['ooo', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oca', 'ooo'], a: [1, 13]},
  old: {p: {o: '2a2626', a: '5a524e', b: '7e7470', w: '8a8e96', x: '5a5e66'}, g: ['oo...........', 'ob...........', 'ob.w.........', 'obw.ww.......', 'oba...ww.....', 'oba.....ww...', 'oba.......ww.', 'ob.x........w', 'ob.xx........', 'oba..xx......', 'oba....xx....', 'oba......xxx.', 'oba.........x', 'ooo..........'], a: [1, 13]},
  railv: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: 'c8a06a', s: '2a1c12'}, g: ['..b.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', 'ooo.', 'occo', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'oaas', 'ooo.'], a: [1, 24]},
  oldv: {p: {o: '2a2626', a: '5a524e', b: '7e7470', w: '8a8e96', x: '5a5e66'}, g: ['.w..', '.w..', '..w.', '..w.', '.w..', '.x..', '.x..', '..x.', '..x.', 'oo..', 'ob..', 'ob..', 'oba.', 'oba.', 'oba.', 'oba.', 'ob..', 'ob..', 'oba.', 'oba.', 'oba.', 'oba.', 'ooo.'], a: [1, 22]},
  oldpost: {p: {o: '2a2626', a: '5a524e', b: '7e7470'}, g: ['oo.', 'ob.', 'ob.', 'oba', 'oba', 'oba', 'oba', 'ob.', 'ob.', 'oba', 'oba', 'oba', 'oba', 'ooo'], a: [1, 13]},
  ribbons: {p: {r: 'd84a3a', w: 'f4ecdc', y: 'f2c848', b: '6a8ad0', o: '3a2418'}, g: ['oooooooo', '.r.w..y.', '.r.w..y.', '.r..w.y.', 'r...w..y', 'r...w..y', '....w...', '.....w..'], a: [4, 7]},
  offering: {p: {o: '3a2418', c: 'c8742e', d: '8a4a1e', f: 'f2a6b8', y: 'f2c848', w: 'f6f2e2', g: '58994a'}, g: ['..f.y.w..', '.fgfygwg.', 'occccccco', '.oddddddo.', '..ooooo..'], a: [4, 4]},
  bowl: {p: {o: '2a1a14', c: '8a8676', d: '5a5650', y: 'f2c848', l: 'fff0a0'}, g: ['..yly..', 'occccco', '.oddddo', '..ooo..'], a: [3, 3]},
  hen: {p: {o: '2a1a14', w: 'f6f2e2', s: 'c8c0a8', r: 'd84a3a', y: 'f2c848'}, g: ['..r....', '.owo...', 'yoww...', '.owwwwo', '.owswwo', '..owwo.', '...y.y.'], a: [3, 6]},
  coin: {p: {o: '5a3c10', y: 'f2c848', l: 'fff0a0', d: 'c8902a'}, g: ['.ooo.', 'oyldo', 'oyydo', 'oyddo', '.ooo.'], a: [2, 4]},
  purse: {p: {o: '2a1a14', b: '8a5c34', l: 'ab7644', y: 'f2c848'}, g: ['..yy..', '.oyyo.', 'oblllo', 'obbbbo', 'obbbbo', '.oooo.'], a: [3, 5]},
  shroom: {p: {o: '2a1a14', r: 'c87a3a', l: 'e8a860', w: 'f4ecdc'}, g: ['.ooo.', 'orlro', 'ooooo', '..w..', '.ow..'], a: [2, 4]},
  berry: {p: {o: '1a2a14', g: '3b7c3a', b: '4a2a6a', l: '8a6ac0'}, g: ['.gg..', 'gbbg.', 'blbbg', '.bbl.', '..b..'], a: [2, 4]},
  bloom: {p: {o: '2a3a1a', g: '58994a', p: 'c6a2ea', w: 'f6eefc'}, g: ['.p.p.', 'pwpwp', '.pgp.', '..g..', '..g..'], a: [2, 4]},
  feather: {p: {w: 'f4ecdc', s: 'a8a0b8', o: '4a4258'}, g: ['....w', '...ws', '..ws.', '.ws..', 'os...'], a: [1, 4]},
  trinket: {p: {o: '2a1a14', y: 'f2c848', l: 'fff0a0'}, g: ['.l.', 'lyl', '.o.'], a: [1, 2]},
  sheep: {p: {o: '3a3030', w: 'f4ecdc', s: 'd8ccb8', k: '2a2226', e: 'f4ecdc'}, g: ['....oooooo...', '..oowwwwwwoo.', '.owwwwwwwwwwo', 'okkowwwwwwwso', 'okekwwwwwwwso', '.okowswwwwso.', '..oossssssoo.', '...oko..oko..', '...ooo..ooo..'], a: [6, 8]},
  sheep2: {p: {o: '3a3030', w: 'f4ecdc', s: 'd8ccb8', k: '2a2226', e: 'f4ecdc'}, g: ['.............', '....oooooo...', '..oowwwwwwoo.', '.owwwwwwwwwwo', 'owwwwwwwwwwso', 'okkowwwwwwso.', 'okekssssssoo.', '.okoo.ko.ko..', '..oo..oo.oo..'], a: [6, 8]},
  gatepost: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: 'c8a06a'}, g: ['oooo', 'occa', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'oooo'], a: [2, 15]},
  bpost: {p: {o: '3a2616', a: '6c4026', b: '8e5c34'}, g: ['ooo', 'oba', 'oba', 'oba', 'oba', 'ooo'], a: [1, 5]},
  locked: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', m: '8a8e96', l: 'c8ccd8', k: '5a5e66'}, g: ['oo......................oo', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbbbbbbbbbbbbbba', 'obaaaaaaaaaaaaaaaaaaaaaaba', 'ob.o.....o.....o.....o..ba', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbmlbbbbbbbbbbba', 'obaaaaaaaaaamkaaaaaaaaaaba', 'ob.o.....o..ll...o.....oba', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbbbbbbbbbbbbbba', 'obaaaaaaaaaaaaaaaaaaaaaaba', 'ob......................ba', 'oo......................oo'], a: [13, 13]},
};
// ---- v0.13 wall painter: curtain wall runs, towers with slate caps, a gatehouse arch with its portcullis up, a postern,
// banners, apples for the orchard trees. Painted once into the atlas (day colours; the grade does the rest).
const STONE = {o: '#2a2622', m: '#4e4a42', d: '#6a6458', b: '#827c6e', l: '#9c9686', h: '#b8b2a0', moss: '#56743a', mossd: '#3e5a2c', slate: ['#2c3448', '#3c4660', '#526080', '#7080a0'], wood: ['#3e2818', '#6e4a2e', '#9a6e44']};
function wlPaintExtra(x_, X0, Y0) {
  const P = (x, y, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, 1, 1); };
  const R = (x, y, w, h, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, w, h); };
  const out = {}; let cx = 0;
  const face = (ox, oy, w, h, seed) => {                       // stone courses: 8 x 5 blocks, staggered, mortar, the odd moss and a lit top edge per block
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const row = (y / 5) | 0, r = y % 5, off = row % 2 ? 4 : 0, u = (x + off) % 8, k = wlH(((x + off) / 8) | 0, row, seed);
      let c = k < .3 ? STONE.d : k < .8 ? STONE.b : STONE.l; if (r === 4 || u === 7) c = STONE.m; else if (r === 0) c = k < .3 ? STONE.b : STONE.h;
      if (y > h - 6 && wlH(x, y, seed + 1) < .35) c = wlH(x, y, seed + 2) < .5 ? STONE.moss : STONE.mossd;
      P(ox + x, oy + y, c); } };
  const top = (ox, oy, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) P(ox + x, oy + y, (x + y * 3) % 7 === 0 ? STONE.b : y === 0 ? STONE.h : STONE.l); };
  const merlons = (ox, oy, w) => { for (let x = 0; x < w; x++) { const m = (x % 8) < 5; if (!m) continue; for (let y = 0; y < 5; y++) P(ox + x, oy + y, y === 0 ? STONE.h : (x % 8) === 4 ? STONE.d : STONE.l); P(ox + x, oy + 5, STONE.m); } };
  const reg = (name, w, h, ax, ay, extra) => { out[name] = {r: [X0 + cx, Y0, w, h], a: [ax, ay], b: [], s: null, g: false, pix: true, ...(extra || {})}; cx += w + 2; };
  // wallh: 32 wide, merlons, walkway, a 24 px face, a dark foot
  { const o = cx;                                                                                   // v0.15 wallh in 3/4: a low back parapet, a flagged wall-walk (lit),
    R(o, 0, 32, 1, STONE.h); R(o, 1, 32, 1, STONE.d);                                                // the front merlons standing on its front edge, then the face
    for (let y = 2; y < 10; y++) for (let x = 0; x < 32; x++) { const row = (y - 2) >> 2, u = (x + row * 5) % 9; P(o + x, y, (y - 2) % 4 === 3 || u === 8 ? STONE.b : wlH((x + row * 5) / 9 | 0, row, 64) < .3 ? STONE.l : STONE.h); }
    for (let x = 0; x < 32; x++) { const m = (x % 8) < 5; if (m) { P(o + x, 6, STONE.h); for (let y = 7; y < 12; y++) P(o + x, y, (x % 8) === 4 ? STONE.d : y === 7 ? STONE.l : STONE.b); } else { P(o + x, 10, STONE.m); P(o + x, 11, STONE.b); } }
    face(o, 12, 32, 24, 3); R(o, 12, 32, 1, STONE.m); R(o, 36, 32, 1, STONE.o); reg('wallh', 32, 37, 16, 36); }
  // wallv: a run seen from above (a walkway between two rows of merlons), 20 wide, 16 tall; wallvend: the same with a face below
  { const o = cx;                                                                                  // v0.14: wallv in 3/4
    top(o + 4, 0, 12, 16);                                                                            // the walkway
    for (const px of [0, 16]) for (let y = 0; y < 16; y++) { const m = (y % 8) < 5, u = y % 8;        // parapets: merlon blocks (lit top, front face) and crenels
      for (let x = 0; x < 4; x++) { let c; if (m) c = u < 3 ? (x === 0 ? STONE.h : STONE.l) : (x === 3 ? STONE.m : STONE.d); else c = u === 5 ? STONE.m : x < 2 ? STONE.b : STONE.l; P(o + px + x, y, c); } }
    for (let y = 0; y < 16; y++) { P(o, y, STONE.o); P(o + 4, y, STONE.m); P(o + 15, y, STONE.m); }
    for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const row = (y / 5) | 0, r = y % 5, u = (x + (row % 2) * 3) % 6, k = wlH(row, ((x + (row % 2) * 3) / 6) | 0, 61);   // the east face (in shade): stone courses
      P(o + 20 + x, y, x === 7 ? STONE.o : x === 0 ? STONE.o : r === 4 || u === 5 ? '#3a3632' : k < .4 ? STONE.m : STONE.d); }
    for (let y = 0; y < 16; y++) if (wlH(y, 3, 62) < .3) P(o + 21 + (wlH(y, 4, 63) * 5 | 0), y, STONE.mossd);
    x_.fillStyle = 'rgba(20,14,40,.34)'; x_.fillRect(X0 + o + 28, Y0, 5, 16); x_.fillStyle = 'rgba(20,14,40,.16)'; x_.fillRect(X0 + o + 33, Y0, 3, 16);
    reg('wallv', 36, 16, 10, 15); }
  { const o = cx; R(o, 0, 20, 12, STONE.l); top(o + 4, 0, 12, 12); for (let y = 0; y < 12; y++) { P(o, y, STONE.o); P(o + 19, y, STONE.o); P(o + 1, y, STONE.h); P(o + 18, y, STONE.d); } face(o, 12, 20, 24, 5); R(o, 12, 20, 1, STONE.m); R(o, 36, 20, 1, STONE.o); reg('wallvend', 20, 37, 10, 36); }
  // tower: 40 wide, a slate cone, battlements, a slit window, a lit left edge
  { const o = cx, w = 40;
    for (let y = 0; y < 26; y++) { const half = Math.round((y + 1) / 26 * 22); for (let x = 20 - half; x < 20 + half; x++) { const u = x - (20 - half), sl = STONE.slate; P(o + x, y, u < 2 ? sl[3] : (y % 4 === 3) ? sl[0] : u > half * 1.4 ? sl[1] : sl[2]); } }
    P(o + 20, 0, '#d8b048'); P(o + 20, -1 < 0 ? 0 : 0, '#d8b048');
    merlons(o, 26, w); top(o, 32, w, 4); face(o, 36, w, 40, 9); R(o, 36, w, 1, STONE.m);
    for (let y = 46; y < 58; y++) { P(o + 19, y, STONE.o); P(o + 20, y, '#14100e'); } for (let y = 52; y < 62; y++) { P(o + 9, y, '#14100e'); P(o + 30, y, '#14100e'); }
    for (let y = 36; y < 76; y++) { P(o, y, STONE.o); P(o + 1, y, STONE.h); P(o + w - 1, y, STONE.o); P(o + w - 2, y, STONE.d); } R(o, 76, w, 1, STONE.o);
    for (let x = 0; x < 8; x++) { const lift = (x + 1) >> 1;                                       // v0.15: the east side face (in shade), stepping up and back
      for (let y = 30 - lift; y < 77 - lift; y++) { const row = (y / 5) | 0, c = y === 30 - lift ? STONE.b : y < 36 - lift ? STONE.m : (y % 5 === 4 || (x + row) % 6 === 5) ? '#3a3632' : wlH(x >> 2, row, 65) < .5 ? STONE.m : STONE.d; P(o + w + x, y, c); }
      P(o + w + x, 77 - lift, STONE.o); P(o + w + x, 29 - lift, STONE.o); }
    for (let y = 26; y < 77; y++) P(o + w + 8, y - 4, STONE.o);
    reg('tower', w + 9, 77, 20, 76, {tw: true}); }
  // gatearch: 72 wide: a face with a round-topped opening 48 wide x 38 high (see-through), the portcullis teeth drawn up, keystone
  { const o = cx, w = 72, h = 54; merlons(o, 0, w); top(o, 6, w, 5); face(o, 11, w, h - 11, 11); R(o, h - 1, w, 1, STONE.o);
    for (let y = 16; y < h; y++) for (let x = 12; x < 60; x++) { const ry = y - 16, rx = x - 36; const inA = ry > 10 || (rx * rx) / (24 * 24) + ((ry - 10) * (ry - 10)) / (10 * 10) < 1; if (inA) { x_.clearRect(X0 + o + x, Y0 + y, 1, 1); } }
    for (let x = 12; x < 60; x++) for (let y = 13; y < 18; y++) { const ry = y - 16, rx = x - 36; if (Math.abs((rx * rx) / (25 * 25) + ((ry - 10) ** 2) / 121 - 1) < .12) P(o + x, y, STONE.h); }
    for (let x = 14; x < 58; x += 4) { const ry0 = 10 - Math.sqrt(Math.max(0, 1 - ((x - 36) ** 2) / 576)) * 10; for (let y = 16 + Math.ceil(ry0); y < 16 + Math.ceil(ry0) + 4; y++) P(o + x, y, '#3a3632'); P(o + x, 16 + Math.ceil(ry0) + 4, '#5a5650'); }
    R(o + 34, 12, 4, 4, STONE.h); R(o + 34, 15, 4, 1, STONE.d);
    for (let y = 16; y < h; y++) for (let x = 12; x < 60; x++) { const ry = y - 16, rx = x - 36, inA = ry > 10 || (rx * rx) / 576 + ((ry - 10) ** 2) / 100 < 1; if (!inA) continue;   // v0.15: the passage
      const vault = ry < 22, side = x < 17 || x > 54;
      if (side && ry < 34) P(o + x, y, x < 17 ? (x === 12 ? STONE.o : x < 15 ? STONE.wood[1] : STONE.wood[0]) : (x === 59 ? STONE.o : x > 56 ? STONE.wood[0] : STONE.wood[1]));   // the door leaves, swung back
      else if (vault) P(o + x, y, (ry % 5 === 0) ? '#2e2824' : ry < 8 ? '#141010' : '#1e1a18'); }
    for (let x = 17; x < 55; x++) P(o + x, 16 + 22, '#5a5248');
    reg('gatearch', w, h, 36, h - 1, {arch: [12, 60]}); }
  // postern: a smaller arch 40 wide, a 24 px opening
  { const o = cx, w = 40, h = 40; merlons(o, 0, w); top(o, 6, w, 4); face(o, 10, w, h - 10, 13); R(o, h - 1, w, 1, STONE.o);
    for (let y = 16; y < h; y++) for (let x = 8; x < 32; x++) { const ry = y - 16, rx = x - 20; if (ry > 8 || rx * rx / 144 + ((ry - 8) ** 2) / 64 < 1) { x_.clearRect(X0 + o + x, Y0 + y, 1, 1); if (ry < 14) P(o + x, y, ry % 4 === 0 ? '#2e2824' : '#1a1614'); } }
    reg('postern', w, h, 20, h - 1, {arch: [8, 32]}); }
  // a banner on a pole (red with a gold stripe) and a torch bracket
  { const o = cx; R(o + 1, 0, 1, 26, STONE.wood[0]); R(o + 2, 2, 7, 16, '#a83a30'); R(o + 2, 2, 7, 1, '#d85a48'); R(o + 5, 2, 1, 16, '#e8b440'); for (let x = 2; x < 9; x++) if (Math.abs(x - 5) > 1) P(o + x, 18, '#a83a30'); R(o + 8, 3, 1, 14, '#7a2420'); reg('banner', 10, 26, 1, 36); }
  { const o = cx; R(o + 2, 4, 2, 8, STONE.wood[1]); R(o + 1, 3, 4, 2, STONE.wood[0]); P(o + 2, 0, '#ffe070'); P(o + 3, 1, '#ffb040'); P(o + 2, 1, '#ffd060'); P(o + 2, 2, '#e8702c'); P(o + 3, 2, '#ffb040'); reg('torch', 6, 12, 3, 28); }
  // v0.14: a wheat clump (front-on stalks, heads lit from the left, dark at the root) x3, and garden plants: cabbage, carrot tops, beans
  for (let v = 0; v < 3; v++) { const o = cx, w = 14, h = 14;
    for (let i = 0; i < 6; i++) { const sx = 1 + i * 2 + (wlH(i, v, 71) < .5 ? 0 : 1), top_ = 2 + (wlH(i, v, 72) * 4 | 0), lean = wlH(i, v, 73) < .3 ? -1 : wlH(i, v, 73) > .8 ? 1 : 0;
      for (let y = top_ + 3; y < h; y++) P(o + sx + (y < top_ + 6 ? lean : 0), y, y > h - 4 ? '#8a6e2a' : y > h - 7 ? '#b08e3a' : '#c8a84a');
      const hx = sx + lean; P(o + hx, top_, '#f2dc8a'); P(o + hx, top_ + 1, '#dcc068'); P(o + hx + 1, top_ + 1, '#b08e3a'); P(o + hx, top_ + 2, '#dcc068'); P(o + hx + 1, top_ + 2, '#9a7a30'); P(o + hx - 1, top_ + 1, '#f2dc8a'); }
    for (let x = 0; x < w; x++) P(o + x, h - 1, '#5a4420');
    reg('wheat' + v, w, h, 7, h - 1); }
  { const o = cx, L = ['......', '.lLLl..', 'lLMLMl.', 'LMWMMLd', 'lMMMMdd', '.dMMdd.', '..ooo..'];
    const pal = {l: '#9ccc56', L: '#86c650', M: '#58994a', W: '#d4ec9a', d: '#3b7c3a', o: '#2a4a20'};
    L.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) P(o + i, j, pal[ch]); })); reg('cabbage', 7, 7, 3, 6); }
  { const o = cx, L = ['.l.l..', 'lLlLl.', '.LdLd.', 'l.Ld..', '..Ld..', '.oOo..'];
    const pal = {l: '#8cc462', L: '#58994a', d: '#2e6a26', O: '#e07a2a', o: '#a2561e'};
    L.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) P(o + i, j, pal[ch]); })); reg('carrot', 6, 6, 3, 5); }
  // apples: a scatter of red fruit for the orchard trees' canopies
  { const o = cx; const pts = [[3, 4], [9, 2], [15, 6], [6, 10], [12, 12], [18, 11], [2, 14], [10, 7]]; for (const [x, y] of pts) { R(o + x, y, 2, 2, '#c83a2e'); P(o + x, y, '#f06a50'); P(o + x + 1, y + 1, '#8a2420'); } reg('apples', 21, 16, 10, 40); }
  return out;
}

const WL_IDX = {};
let WATL = {}, WGLOW = null, WL_READY = false;
function wlBuildAtlas(base, glowImg) {
  const idx = A.wspr.idx; const extraH = 130 + V15_ATLAS_H, Wd = Math.max(base.width, 600), Hd = base.height + extraH;
  const c = document.createElement('canvas'); c.width = Wd; c.height = Hd; const x_ = c.getContext('2d'); x_.drawImage(base, 0, 0);
  Object.assign(WL_IDX, idx);
  let px = 0; const py = base.height + 1;
  for (const [nm, S_] of Object.entries(WL_PIX)) { const w = Math.max(...S_.g.map(r => r.length)), h = S_.g.length;
    S_.g.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && S_.p[ch]) { x_.fillStyle = '#' + S_.p[ch]; x_.fillRect(px + i, py + j, 1, 1); } }));
    WL_IDX[nm] = {r: [px, py, w, h], a: S_.a, b: [], s: null, g: false, pix: true}; px += w + 1; }
  Object.assign(WL_IDX, wlPaintExtra(x_, 0, base.height + 42));
  Object.assign(WL_IDX, v15Paint(x_, 0, base.height + 172, Wd));
  v15Recolour(x_);   // v0.15: the woods by day are natural greens (the plum and teal oaks become olive and bottle green)   // v0.15 (v15.js): 3/4 rocks, the mound, the roadside things
  const day = x_.getImageData(0, 0, Wd, Hd);
  for (const m of STATES) WATL[m] = toCanvas(wlGrade(day, m, true));   // v0.15: the things that stand keep the locked night; only the ground takes the moon lift
  const gc = document.createElement('canvas'); gc.width = Wd; gc.height = Hd; gc.getContext('2d').drawImage(glowImg, 0, 0); WGLOW = gc;
  WL_READY = true;
}
// ---- objects: placed, hedged, grown -----------------------------------------------------------------------------------------
const WL_OBJ = [], WL_BUCK = new Map(), WL_KO = new Uint8Array((WL.w >> 3) * (WL.h >> 3));
const KOW = WL.w >> 3, WL_PG = new Uint8Array((WL.w >> 3) * (WL.h >> 3));
const pgAt = (x, y) => x < 0 || y < 0 || x >= WL.w || y >= WL.h ? 0 : WL_PG[(y >> 3) * KOW + (x >> 3)];
const koSet = (x, y, r) => { for (let j = Math.max(0, (y - r) >> 3); j <= Math.min((WL.h >> 3) - 1, (y + r) >> 3); j++) for (let i = Math.max(0, (x - r) >> 3); i <= Math.min(KOW - 1, (x + r) >> 3); i++) WL_KO[j * KOW + i] = 1; };
const koAt = (x, y) => x < 0 || y < 0 || x >= WL.w || y >= WL.h ? 1 : WL_KO[(y >> 3) * KOW + (x >> 3)];
function wlAdd(s, x, y, o = {}) { const I = WL_IDX[s]; if (!I) return null; const ob = {s, x: Math.round(x), y: Math.round(y), f: !!o.f, I, k: o.k, tag: o.tag}; WL_OBJ.push(ob); return ob; }
const CGW = WL.w >> 2, CGH = WL.h >> 2, WL_CG = new Uint8Array(CGW * CGH);
const cgSet = (x, y, v = 1) => { const i = x >> 2, j = y >> 2; if (i >= 0 && j >= 0 && i < CGW && j < CGH) WL_CG[j * CGW + i] = v; };
function cgPoly(poly, ox, oy, flip) {
  const pts = poly.map(([x, y]) => [ox + (flip ? -x : x), oy + y]);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  for (let y = (y0 >> 2) << 2; y <= y1; y += 4) for (let x = (x0 >> 2) << 2; x <= x1; x += 4) if (inPoly(x + 2, y + 2, pts)) cgSet(x, y);
}
function cgEll(cx, cy, rx, ry) { for (let y = cy - ry; y <= cy + ry; y += 4) for (let x = cx - rx; x <= cx + rx; x += 4) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) cgSet(x, y); }
function wlTreeKind(t, x, y) {
  const h = wlH(x, y, 41), v = Math.floor(wlH(x, y, 42) * 5);
  if (t < .8) return h < .15 ? 'oak_lime_' + v : 'oak_farm_' + v;
  if (t < 1.6) return h < .12 ? 'pine_spruce_' + (v % 3) : h < .55 ? 'oak_hedge_' + v : 'oak_farm_' + v;
  if (t < 2.5) return h < .2 ? 'pine_scrubpine_' + (v % 3) : h < .55 ? 'oak_scrub_' + v : h < .8 ? 'oak_gold_' + v : 'oak_hedge_' + v;
  if (t < 3.4) return h < .3 ? 'pine_spruce_' + (v % 3) : h < .7 ? 'oak_wood_' + v : 'oak_deep_' + v;
  return h < .35 ? 'pine_wildpine_' + (v % 3) : h < .8 ? 'oak_wild_' + v : h < .92 ? 'oak_deep_' + v : h < .97 ? 'oak_plum_' + v : 'snag_' + (v % 3);
}
const bset = t => t < 1 ? 'farm' : t < 2 ? 'farm' : t < 2.6 ? 'scrub' : t < 3.4 ? 'wood' : 'wild';
const gset = t => t < .9 ? 'farm' : t < 1.7 ? 'hedge' : t < 2.6 ? 'scrub' : t < 3.4 ? 'wood' : 'wild';
function wlGen() {
  // keep-outs: roads, water, holes, fields, landmarks
  for (const s of WL_SEGS) { const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 6); for (let i = 0; i <= n; i++) koSet(Math.round(s.ax + (s.bx - s.ax) * i / n), Math.round(s.ay + (s.by - s.ay) * i / n), Math.round(s.hw + (s.k === 'creek' ? 6 : 12))); }
  for (const s of WL_SEGS) { if (s.k === 'creek') continue; const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 4);
    for (let i = 0; i <= n; i++) { const x = s.ax + (s.bx - s.ax) * i / n, y = s.ay + (s.by - s.ay) * i / n, r = s.hw + 2;
      for (let dy = -r; dy <= r; dy += 4) for (let dx = -r; dx <= r; dx += 4) if (dx * dx + dy * dy <= r * r) { const X = x + dx | 0, Y = y + dy | 0; if (X >= 0 && Y >= 0 && X < WL.w && Y < WL.h) WL_PG[(Y >> 3) * KOW + (X >> 3)] = 1; } } }
  for (const p of WL_PONDS) for (let a = 0; a < 6.3; a += .05) for (let k = 0; k <= 1; k += .25) koSet(Math.round(p.x + Math.cos(a) * p.rx * k), Math.round(p.y + Math.sin(a) * p.ry * k), Math.round(14 + 6 * k));
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; for (let y = H_.y; y < H_.y + H_.h; y += 8) for (let x = H_.x; x < H_.x + H_.w; x += 8) koSet(x, y, 0); }
  for (let y = 320; y < 540; y += 8) for (let x = LANE.x0; x < LANE.x1 + 16; x += 8) koSet(x, y, 0);
  for (const f of WL_FIELDS) for (let y = f.y0 - 8; y < f.y1 + 8; y += 8) for (let x = f.x0 - 8; x < f.x1 + 8; x += 8) koSet(x, y, 0);
  for (const [s, x, y, f] of WL_PLACES) { const o = wlAdd(s, x, y, {f}); if (o) { const r = o.I.r; koSet(x, y - (r[3] >> 2), Math.max(14, (r[2] >> 1) + 6)); } }
  if (typeof V15_CLEAR !== 'undefined') for (const [x, y, r] of V15_CLEAR) koSet(x, y, r);   // v0.15: little clearings round the stops in the wood
  // fences: a post every 12 px, rails between; the gaps stay open
  for (const F of WL_FENCES) for (let i = 0; i < F.pts.length - 1; i++) {
    const [ax, ay] = F.pts[i], [bx, by] = F.pts[i + 1], L = Math.hypot(bx - ax, by - ay), vert = Math.abs(bx - ax) < Math.abs(by - ay), n = Math.round(L / (vert && F.k !== 'old' ? 24 : 12));   // v0.14: N-S posts spaced so their rails show
    for (let k = 0; k < n; k++) { const x = Math.round(ax + (bx - ax) * k / n), y = Math.round(ay + (by - ay) * k / n);
      const inGap = (F.gaps || []).some(([gx, gy, gr]) => Math.hypot(x - gx, y - gy) <= gr + 6);
      if (inGap) { if ((F.gaps || []).some(([gx, gy, gr]) => gr > 0 && Math.abs(Math.hypot(x - gx, y - gy) - gr - 6) < 6)) wlAdd(F.k === 'old' ? 'oldpost' : 'gatepost', x, y); continue; }
      wlAdd(F.k === 'old' ? (vert ? 'oldv' : wlH(x, y, 77) < .2 ? 'oldpost' : 'old') : vert ? 'railv' : 'rail', x, y, {tag: 'fence'}); koSet(x, y, 8);   // v0.14: N-S runs show their rails receding
      for (let q = 0; q < L / n; q += 2) cgSet(Math.round(x + (bx - ax) / L * q), Math.round(y + (by - ay) / L * q)); } }
  // hedgerows
  for (const [[ax, ay], [bx, by]] of WL_HEDGES) { const L = Math.hypot(bx - ax, by - ay), n = Math.round(L / 13);
    for (let k = 0; k <= n; k++) { const x = Math.round(ax + (bx - ax) * k / n + (wlH(k, ax, 3) - .5) * 4), y = Math.round(ay + (by - ay) * k / n + (wlH(k, ay, 4) - .5) * 3);
      if (koAt(x, y)) continue; const t = wlBiome(x, y);
      if (k % 6 === 3 && wlH(x, y, 5) < .7) wlAdd(wlTreeKind(Math.min(t, 1.4), x, y), x, y + 2, {f: wlH(x, y, 6) < .5, tag: 'tree'});
      else wlAdd('bush_' + bset(t) + '_' + (k % 4), x, y, {f: wlH(x, y, 7) < .5, tag: 'bush'}); } }
  // v0.13: the walls (posts every 32 px, collisions along the run, gates left open), towers, arches, banners and torches
  for (const Wl of WALLS) {
    const open_ = v => (Wl.gates || []).some(([a, b]) => v > a - 1 && v < b + 1);
    if (Wl.k === 'h') { for (let x = Wl.x0 + 16; x <= Wl.x1 - 8; x += 32) if (!(Wl.gates || []).some(([a, b]) => x + 16 > a && x - 16 < b)) wlAdd('wallh', x, Wl.y, {tag: 'wall'});
      for (let x = Wl.x0; x <= Wl.x1; x += 2) { if (open_(x)) continue; for (let y = Wl.y - 12; y <= Wl.y; y += 2) cgSet(x, y); if (x % 8 === 0) koSet(x, Wl.y - 10, 16); } }
    else { for (let y = Wl.y0 + 16; y < Wl.y1; y += 16) wlAdd('wallv', Wl.x, y, {tag: 'wall'});
      for (let y = Wl.y0; y <= Wl.y1; y += 2) { for (let x = Wl.x - 12; x <= Wl.x + 18; x += 2) cgSet(x, y); if (y % 8 === 0) koSet(Wl.x, y, 16); } } }
  for (const [x, y] of TOWERS) { wlAdd('tower', x, y + 4, {tag: 'wall'}); for (let yy = y - 14; yy <= y + 4; yy += 2) for (let xx = x - 20; xx <= x + 20; xx += 2) cgSet(xx, yy); koSet(x, y - 10, 30); }
  for (const [x, y, k] of ARCHES) { wlAdd(k, x, y, {tag: 'arch'}); if (k === 'gatearch') { wlAdd('banner', x - 46, y + 1); wlAdd('banner', x + 38, y + 1); wlAdd('torch', x - 30, y + 1); wlAdd('torch', x + 28, y + 1); } }
  for (const [x, y] of WL_POPLARS) if (!koAt(x, y)) { const h = wlH(x, y, 107); wlAdd(h < .12 ? 'oak_hedge_' + (x % 5) : h < .2 ? 'pine_scrubpine_' + (x % 3) : 'pine_spruce_' + (Math.floor(wlH(x, y, 108) * 3)), x, y, {tag: 'tree', f: wlH(x, y, 109) < .5}); }
  // v0.14: the crops stand up: wheat in rows of front-on clumps, the kitchen gardens in rows of cabbages and carrot tops
  for (const f of WL_FIELDS) { if (f.k === 'wheat') { for (let x = f.x0 + 3; x < f.x1 - 3; x += 5) if (wlH(x, f.y1, 85) > .1) wlAdd('wheat' + ((x * 7) % 3), x + Math.round((wlH(x, f.y1, 81) - .5) * 3), f.y1 - 1, {f: wlH(x, f.y1, 82) < .5, tag: 'crop'}); }
    else if (f.k === 'veg') { for (let y = f.y0 + 4, r = 0; y < f.y1 - 4; y += 9, r++) { if (wlH(r, f.x0, 110) < .12) continue; for (let x = f.x0 + 5 + (r % 2) * 4; x < f.x1 - 4; x += 8) if (wlH(x, y, 83) > .08) wlAdd(r % 3 === 1 ? 'carrot' : 'cabbage', x, y, {f: wlH(x, y, 84) < .5, tag: 'crop'}); } } }
  WL_FIELDS.forEach((f, fi) => { if (f.k !== 'orchard' || fi === 4) return; for (let y = f.y0 + 30, r = 0; y < f.y1; y += 34, r++) for (let x = f.x0 + 16 + (r % 2) * 18; x < f.x1 - 8; x += Math.round(38 * (.75 + wlH(x, y, 111) * .5))) {
    if (wlH(x, y, 112) < .07) continue; const jy = y + Math.round((wlH(x, y, 113) - .5) * 8), h = wlH(x, y, 114);   // v0.15: spacing jittered, mixed trees, the odd gap
    const o = wlAdd(h < .1 ? 'oak_farm_' + (x % 5) : 'oak_lime_' + Math.floor(wlH(x, y, 115) * 5), x, jy, {f: wlH(x, y, 116) < .5, tag: 'tree'}); if (o && h >= .1 && h < .8) { const ap = wlAdd('apples', x + (o.f ? 1 : -1), jy); if (ap) ap.y += .2; } } });
  // woods: staggered rows; the denser the country the closer the trunks
  for (let y = 0, row = 0; y < WL.h + 30; row++) {
    const t0 = wlBiome(WL.w / 2, y), sy = 15;
    for (let x = (row % 2) * 13 - 14; x < WL.w + 16; x += 26) {
      const jx = Math.round(x + (wlH(x, y, 31) - .5) * 16), jy = Math.round(y + (wlH(x, y, 32) - .5) * 9);
      if (jx < 0 || jy < 0 || jx >= WL.w || jy >= WL.h) { if (jx > -14 && jy > -10 && jx < WL.w + 14 && jy < WL.h + 30) { const o = wlAdd(wlTreeKind(wlBiome(wlClamp(jx, 0, WL.w - 1), wlClamp(jy, 0, WL.h - 1)), jx, jy), jx, jy, {f: wlH(jx, jy, 33) < .5, tag: 'tree'}); } continue; }
      const t = wlBiome(jx, jy), f = wlForest(jx, jy, t);
      if (f < 0) { if (f > -.07 && wlH(jx, jy, 34) < .22 && !koAt(jx, jy)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 35) * 4), jx, jy, {f: wlH(jx, jy, 36) < .5, tag: 'bush'});
        else if (f > -.16 && f < -.07 && wlH(jx, jy, 37) < .06 && !koAt(jx, jy)) { const k_ = wlTreeKind(t, jx, jy); wlAdd(k_, jx, jy, {f: wlH(jx, jy, 38) < .5, tag: 'tree'});   // a lone tree out in the open: v0.13, in a clump of two or three
          for (const [dx, dy] of [[-14, 7], [12, 9]]) if (wlH(jx + dx, jy, 41) < .7 && !koAt(jx + dx, jy + dy) && !pgAt(jx + dx, jy + dy - 30)) wlAdd(wlTreeKind(t, jx + dx, jy + dy), jx + dx, jy + dy, {f: wlH(jx + dx, jy, 42) < .5, tag: 'tree'});
          if (wlH(jx, jy, 43) < .6 && !koAt(jx + 4, jy + 12)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 44) * 4), jx + 4, jy + 12, {tag: 'bush'}); }
        continue; }
      if (koAt(jx, jy) || koAt(jx, jy - 20) || koAt(jx - 10, jy - 8) || koAt(jx + 10, jy - 8)) continue;
      if (pgAt(jx, jy - 34) || pgAt(jx, jy - 52) || pgAt(jx - 16, jy - 40) || pgAt(jx + 16, jy - 40) || pgAt(jx - 12, jy - 20) || pgAt(jx + 12, jy - 20)) continue;
      const sparse = t >= 1.6 && t < 2.6 ? .35 : 0; if (wlH(jx, jy, 39) < sparse) continue;
      if (f < .16 && wlN(jx, jy, 84, 88) < .3) { if (wlH(jx, jy, 45) < .4 && !koAt(jx, jy)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 46) * 4), jx, jy, {tag: 'bush'}); continue; }   // v0.13: glades and ragged edges
      wlAdd(wlTreeKind(t, jx, jy), jx, jy, {f: wlH(jx, jy, 40) < .5, tag: 'tree', forest: true});
      if (wlForest(jx, jy + 18, wlBiome(jx, jy + 18)) < 0 && !koAt(jx, jy + 9)) { const u = wlH(jx, jy, 123);   // v0.15: the wood's front edge
        if (u < .45) wlAdd('fern15_' + Math.floor(wlH(jx, jy, 124) * 3), jx + Math.round((wlH(jx, jy, 125) - .5) * 14), jy + 7, {f: wlH(jx, jy, 126) < .5, tag: 'under'});
        else if (u < .55) wlAdd(t > 2.6 ? 'mush_' + Math.floor(wlH(jx, jy, 127) * 3) : 'fern15_1', jx + 6, jy + 8, {tag: 'under'});
        else if (u < .6 && !koAt(jx - 10, jy + 12)) wlAdd('log_' + Math.floor(wlH(jx, jy, 128) * 3), jx - 12, jy + 11); }
    }
    y += sy;
  }
  // verges: grass clumps, blooms, rocks, the odd stump or log along every road
  for (const s of WL_SEGS) { if (s.k === 'creek') continue; const L = Math.hypot(s.bx - s.ax, s.by - s.ay), nx = -(s.by - s.ay) / L, ny = (s.bx - s.ax) / L, n = Math.round(L / 9);
    for (let k = 0; k < n; k++) for (const sd of [-1, 1]) { const h = wlH(Math.round(s.ax) + k * 7, Math.round(s.ay) + sd * 3, 51);
      const off = s.hw + 5 + wlH(k, s.ax + sd, 52) * 18, x = Math.round(s.ax + (s.bx - s.ax) * k / n + nx * off * sd), y = Math.round(s.ay + (s.by - s.ay) * k / n + ny * off * sd);
      if (inHole(x, y) || wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) !== 0) continue; const t = wlBiome(x, y);
      if (h < .3) wlAdd('grass_' + gset(t) + '_' + Math.floor(wlH(x, y, 53) * 4), x, y, {f: wlH(x, y, 54) < .5, tag: 'grass'});
      else if (h < .36) wlAdd('bloom', x, y, {tag: 'flower'});
      else if (h < .385) wlAdd('rock15_' + Math.floor(wlH(x, y, 55) * 6), x, y, {f: wlH(x, y, 56) < .5});
      else if (h < .395 && s.k !== 'road') wlAdd(t > 2.5 ? 'mush_' + Math.floor(wlH(x, y, 57) * 3) : 'stump_' + Math.floor(wlH(x, y, 58) * 3), x, y);
      else if (h < .43 && !koAt(x, y + 6)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(x, y, 59) * 4), x, y + 4, {f: wlH(x, y, 60) < .5, tag: 'bush'}); } }
  // creek banks: reeds; open ground: clumps and blooms
  for (let i = 0; i < WL_CREEK.length - 1; i++) { const [ax, ay] = WL_CREEK[i], [bx, by] = WL_CREEK[i + 1], L = Math.hypot(bx - ax, by - ay), n = Math.round(L / 14);
    for (let k = 0; k < n; k++) for (const sd of [-1, 1]) { const x = Math.round(ax + (bx - ax) * k / n), y = Math.round(ay + (by - ay) * k / n + sd * (WL_CREEK_HW + 4 + (sd > 0 ? 5 : 0)));
      if (wlH(x, y, 61) < .2 && wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 40)) === 0 && !inHole(x, y)) for (const [dx, dy] of [[0, 0], [-5, 2], [5, 1], [2, 4]]) if (wlH(x + dx, y, 62) < .8) wlAdd('reeds_' + Math.floor(wlH(x + dx, y + dy, 62) * 3), x + dx, y + dy, {f: dx < 0}); } }
  for (const p of WL_PONDS) for (let a = 0; a < 6.28; a += .16) { const x = Math.round(p.x + Math.cos(a) * (p.rx + 6)), y = Math.round(p.y + Math.sin(a) * (p.ry + 6)) + 4; if (wlH(x, y, 63) < .28 && wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) === 0) for (const [dx, dy] of [[0, 0], [-4, 2], [4, 1]]) wlAdd('reeds_' + Math.floor(wlH(x + dx, y, 64) * 3), x + dx, y + dy, {f: dx < 0}); }
  for (let y = 24; y < WL.h - 16; y += 22) for (let x = 20; x < WL.w - 20; x += 22) {
    const jx = x + Math.round((wlH(x, y, 71) - .5) * 16), jy = y + Math.round((wlH(x, y, 72) - .5) * 12), h = wlH(jx, jy, 73);
    if (h > .3 || inHole(jx, jy)) continue; const t = wlBiome(jx, jy); if (wlForest(jx, jy, t) > -.03) continue;
    if (koAt(jx, jy) && h > .05) continue; if (wlClass(jx, jy, segsNear(jx - 1, jy - 1, jx + 1, jy + 1, 30)) !== 0) continue;
    if (h < .17) wlAdd('grass_' + gset(t) + '_' + Math.floor(wlH(jx, jy, 74) * 4), jx, jy, {f: h < .08, tag: 'grass'});
    else if (h < .22 && t < 3) wlAdd('bloom', jx, jy, {tag: 'flower'});
    else if (h < .235) wlAdd('rock15_' + Math.floor(wlH(jx, jy, 75) * 6), jx, jy, {f: wlH(jx, jy, 79) < .5});
    else if (h < .25 && t > 2.6) wlAdd('mush_' + Math.floor(wlH(jx, jy, 76) * 3), jx, jy);
    else if (h < .262) wlAdd(t > 2.4 ? 'log_' + Math.floor(wlH(jx, jy, 77) * 3) : 'boulder15_' + Math.floor(wlH(jx, jy, 78) * 4), jx, jy, {f: wlH(jx, jy, 80) < .5});
  }
  // the orchard: rows of apple-ish trees (the lime oaks, small)
  for (let y = 1760; y < 1890; y += 34) for (let x = 2720; x < 2950; x += Math.round(40 * (.75 + wlH(x, y, 117) * .5))) { if (wlH(x, y, 118) < .07) continue; const xx = x + ((y / 34) % 2) * 20;
    const o = wlAdd('oak_lime_' + Math.floor(wlH(x, y, 119) * 5), xx, y + Math.round((wlH(x, y, 120) - .5) * 8), {f: wlH(x, y, 121) < .5, tag: 'tree'}); if (o && wlH(x, y, 122) < .7) { const ap = wlAdd('apples', xx + (o.f ? 1 : -1), o.y); if (ap) ap.y += .2; } }
  // ribbons in the trees by the stones' trail; offerings at a stump; bowls at the mound
  wlAdd('ribbons', 4584, 2507); wlAdd('ribbons', 4773, 3082); wlAdd('ribbons', 5184, 2698); wlAdd('offering', 4990, 3028); wlAdd('bowl', 4978, 3037);
  wlAdd('offering', 4280, 1030); wlAdd('bowl', 4322, 1030); wlAdd('bowl', 4334, 1034); wlAdd('offering', 4262, 2994);
  wlAdd('locked', 3400, 4078);
  // the old bridge rails over the creek on the main road
  for (let k = 0; k < 5; k++) { wlAdd('bpost', 2608 + k * 0, 3478 + k * 11); wlAdd('bpost', 2636, 3478 + k * 11); }
  // collisions: the rim, water, holes (their gates left open), solid props, the woods' trunks
  for (let i = 0; i < CGW; i++) { WL_CG[i] = 1; WL_CG[(CGH - 1) * CGW + i] = 1; } for (let j = 0; j < CGH; j++) { WL_CG[j * CGW] = 1; WL_CG[j * CGW + CGW - 1] = 1; }
  for (let j = 0; j < CGH; j++) for (let i = 0; i < CGW; i++) { const x = i * 4 + 2, y = j * 4 + 2;
    if (inHole(x, y)) { WL_CG[j * CGW + i] = 1; continue; }
    const ss = WL_SEGS_NEAR_CELL(x, y); if (!ss) continue; if (wlWet(x, y, ss)) WL_CG[j * CGW + i] = 1; }
  for (const o of WL_OBJ) {
    if (o.I.b && o.I.b.length && !/^grass|^bloom|^reeds/.test(o.s)) for (const p of o.I.b) cgPoly(p, o.x, o.y, o.f);
    if (o.tag === 'tree') { if (o.s.startsWith('pine')) cgEll(o.x, o.y - 2, 7, 4); else cgEll(o.x, o.y - 2, 10, 5); }
    else if (o.tag === 'bush') cgEll(o.x, o.y - 2, 8, 3);
    else if (/^rock|^stump|^log|^boulder|^cairn/.test(o.s) && !(o.I.b && o.I.b.length)) cgEll(o.x, o.y - 2, Math.max(4, o.I.r[2] / 2 - 2 | 0), 3);
  }
  for (const k in WL_HOLES) for (const gt of WL_GATES.filter(q => q.hole === k)) for (let y = gt.y0 - 6; y <= gt.y1 + 2; y += 2) for (let x = gt.x0; x <= gt.x1; x += 2) cgSet(x, y, 0);
  for (const gt of WL_GATES.filter(q => q.pocket)) for (let y = gt.y0; y <= gt.y1; y += 2) for (let x = gt.x0; x <= gt.x1; x += 2) cgSet(x, y, 0);
  for (const Wl of WALLS) if (Wl.k === 'h') for (const [a, b] of Wl.gates || []) for (let y = Wl.y - 16; y <= Wl.y + 4; y += 2) for (let x = a; x <= b; x += 2) cgSet(x, y, 0);
  // the deep woods are solid (you walk round them, on the paths and through the clearings)
  for (let y = 4; y < WL.h; y += 8) for (let x = 4; x < WL.w; x += 8) { if (koAt(x, y) || pgAt(x, y) || inHole(x, y)) continue; const t = wlBiome(x, y);
    if (wlForest(x, y, t) > .07) { cgSet(x - 4, y - 4); cgSet(x, y - 4); cgSet(x - 4, y); cgSet(x, y); } }
  // buckets by chunk (foot point)
  for (const o of WL_OBJ) { const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o); }
}
const WL_SNC = new Map();
const WL_CSEGS = WL_SEGS.filter(s => s.k === 'creek');
function wlWet(x, y, ss) { if (wlClass(x, y, ss) === 2) return true; return false; }
function WL_SEGS_NEAR_CELL(x, y) { const k = (x >> 6) + ',' + (y >> 6); let s = WL_SNC.get(k); if (s === undefined) { const x0 = (x >> 6) * 64, y0 = (y >> 6) * 64; const wet = WL_CSEGS.some(q => Math.max(q.ax, q.bx) + 30 > x0 && Math.min(q.ax, q.bx) - 30 < x0 + 64 && Math.max(q.ay, q.by) + 30 > y0 && Math.min(q.ay, q.by) - 30 < y0 + 64);
      s = segsNear(x0 - 4, y0 - 4, x0 + 68, y0 + 68, 30); s = wet || WL_PONDS.some(p => Math.abs(p.x - x) < p.rx + 80 && Math.abs(p.y - y) < p.ry + 80) ? s : null; WL_SNC.set(k, s); } return s; }
// ---- exits (the holes' gates and the edge of the map) --------------------------------------------------------------------------
const WR = WL_HOLES.ranch, WHv = WL_HOLES.haven, WC = WL_HOLES.circle;
const WL_GATES = [
  {hole: 'ranch', x0: WR.x + 418, x1: WR.x + 478, y0: WR.y, y1: WR.y + 12, to: 'out', at: [448, 26], dir: 0, side: 's'},
  {hole: 'ranch', x0: WR.x, x1: WR.x + 10, y0: WR.y + 250, y1: WR.y + 296, to: 'out', at: [16, 282], dir: 3, side: 'e', sideIn: true},
  {hole: 'haven', x0: WHv.x + 298, x1: WHv.x + 342, y0: WHv.y + WHv.h - 12, y1: WHv.y + WHv.h, to: 'haven', at: [320, 574], dir: 1, side: 'n'},
  {hole: 'haven', x0: WHv.x + WHv.w - 8, x1: WHv.x + WHv.w, y0: WHv.y + 316, y1: WHv.y + 358, to: 'haven', at: [626, 336], dir: 2, side: 'w', sideIn: true},
  {hole: 'circle', x0: WC.x + 264, x1: WC.x + 296, y0: WC.y + WC.h - 12, y1: WC.y + WC.h, to: 'circle', at: [280, 366], dir: 1, side: 'n'},
  {pocket: true, x0: 4288, x1: 4312, y0: 996, y1: 1012, to: 'hear', at: null, dir: 1, side: 'n'},
  {pocket: true, x0: 9114, x1: 9150, y0: 682, y1: 700, to: 'sacral', at: null, dir: 1, side: 'n'},
];
// ---- live world bits: pickups, critters, the region name --------------------------------------------------------------------------
function wlRegion(x, y) {
  const near = (px, py, r) => Math.hypot(x - px, y - py) < r;
  if (near(WR.x + 240, WR.y + 150, 420)) return 'Grandma\'s paddocks';
  if (near(1100, 4720, 360)) return 'The neighbour\'s farm';
  if (near(442, 3400, 260)) return 'The old creek bridge';
  if (near(980, 2440, 260)) return 'The lookout';
  if (near(1310, 2200, 220)) return 'The empty cabin';
  if (near(1500, 1490, 260)) return 'The swimming hole';
  if (near(3000, 1720, 380)) return 'The orchard';
  if (x >= LANE.x0 - 4 && x < LANE.x1 + 40 && y > 330 && y < 560) return 'Lantern Lane, the haven';
  if (inHavenW(x, y)) return 'The haven\'s outer ward';
  if (near(2422, 830, 160)) return 'The haven gate';
  if (inCity(x, y)) return y > 1800 ? 'Kindlewick, the Gate Ward' : y < 960 ? 'Kindlewick, the Old Square lane' : y < 1240 && x < 9440 ? 'Kindlewick, Lantern Square' : x > 9440 && y < 1450 ? 'Kindlewick, Neon Row' : x < 9180 ? 'Kindlewick, Orchard End' : 'Kindlewick, the east lane';
  if (near(9200, 2120, 300)) return 'Before the gates of Kindlewick';
  if (x > 7500 && x < 8600 && Math.abs(y - 1300) < 600) return 'The orchard country';
  if (x > 7220 && x <= 7500 && Math.abs(y - 1140) < 300) return 'The poplar mile';
  if (Math.abs(x - 7040) < 180 && Math.abs(y - 1150) < 300) return 'The ford';
  if (x > 5700 && x < 7000 && Math.abs(y - 1150) < 500) return 'The long heath';
  if (near(WHv.x + 320, WHv.y + 640, 360)) return 'The haven road';
  if (near(J2[0], J2[1], 220)) return 'The crossroads';
  if (near(3760, 3260, 240)) return 'The woodcutter\'s camp';
  if (x > 3300 && y < 1640) return near(4200, 1100, 420) ? 'The rain pond' : 'Behind the old gate';
  if (near(WL_CIRC_C[0], WL_CIRC_C[1], 560)) return 'The old stones';
  if (Math.abs(y - 3420) < 220 && x < 3400) return 'The creek flats';
  const t = wlBiome(x, y);
  return t < 1.3 ? 'The paddocks' : t < 2.6 ? 'Long grass country' : t < 3.5 ? 'The east woods' : 'The old country';
}
// ---- critters out here: sheep in the paddocks, rabbits in the long grass, frogs at the water, bugs in the woods ----------------
const WL_CRIT = [];
function wlCritters() {
  const add = (k, x, y, r) => WL_CRIT.push({k, x, y, hx: x, hy: y, r: r || 60, t: wlH(x, y, 90) * 5, face: wlH(x, y, 91) < .5 ? 1 : -1, tx: x, ty: y, f: 0, jump: 0});
  for (const [x, y] of [[2300, 4220], [2340, 4300], [2520, 4250], [2560, 4380], [2470, 4410], [2280, 4400]]) add('sheep', x, y, 60);
  for (const [x, y] of [[2900, 4200], [2960, 4260], [3180, 4180], [3220, 4290]]) add('sheep', x, y, 70);
  for (const [x, y] of [[960, 4660], [1020, 4790], [1300, 4840]]) add('sheep', x, y, 40);
  for (let i = 0; i < 26; i++) { const x = 600 + wlH(i, 1, 92) * 4600, y = 1200 + wlH(i, 2, 93) * 2900; if (wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) === 0 && !inHole(x, y)) add(wlBiome(x, y) > 2.8 ? 'bug' : 'hop', x, y, 50); }
  for (const p of WL_PONDS) for (let k = 0; k < 3; k++) add('frog', p.x - p.rx * .7 + k * p.rx * .6, p.y + p.ry + 10, 24);
}
function wlCritStep(dt) {
  for (const c of WL_CRIT) { if (Math.abs(c.x - hero.x) > 520 || Math.abs(c.y - hero.y) > 360) continue; c.t += dt;
    if (c.k === 'sheep') {
      const d = Math.hypot(hero.x - c.x, hero.y - c.y), dd = dogC.on ? Math.hypot(dogC.x - c.x, dogC.y - c.y) : 999;
      if ((d < 26 || dd < 24) && !c.flee) { const s_ = d < dd ? hero : dogC, a = Math.atan2(c.y - s_.y, c.x - s_.x); c.tx = c.x + Math.cos(a) * 34; c.ty = c.y + Math.sin(a) * 20; c.flee = .9; }
      if (c.flee > 0) c.flee -= dt; else if (Math.random() < dt * .25) { c.tx = c.hx + (Math.random() - .5) * c.r * 2; c.ty = c.hy + (Math.random() - .5) * c.r; }
      const dx = c.tx - c.x, dy = c.ty - c.y, L = Math.hypot(dx, dy);
      if (L > 1) { const sp = Math.min(L, (c.flee > 0 ? 34 : 9) * dt), nx = c.x + dx / L * sp, ny = c.y + dy / L * sp; if (!wlBlock(nx, ny) && Math.hypot(nx - c.hx, ny - c.hy) < c.r * 1.3) { c.x = nx; c.y = ny; } else { c.tx = c.x; c.ty = c.y; } c.face = dx > 0 ? 1 : -1; c.walk = true; } else c.walk = false;
      continue; }
    const d = Math.hypot(hero.x - c.x, hero.y - c.y);
    if (d < 28 || (dogC.on && Math.hypot(dogC.x - c.x, dogC.y - c.y) < 22)) { const a = Math.atan2(c.y - hero.y, c.x - hero.x); c.vx = Math.cos(a) * 60; c.vy = Math.sin(a) * 30; c.jump = .3; }
    if (c.jump > 0) { c.jump -= dt; const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (!wlBlock(nx, ny)) { c.x = nx; c.y = ny; } }
    else if (Math.hypot(c.hx - c.x, c.hy - c.y) > c.r && Math.random() < dt) { c.jump = .3; c.vx = (c.hx - c.x) * .8; c.vy = (c.hy - c.y) * .8; }
    else if (Math.random() < dt * .4) { c.jump = .25; c.vx = (Math.random() - .5) * 60; c.vy = (Math.random() - .5) * 30; } }
}
// ---- collisions --------------------------------------------------------------------------------------------------------------
const OLDGATE = [4180, 1640];
function wlBlock(px, py) {
  if (px < 0 || py < 0 || px >= WL.w || py >= WL.h) return true;
  if (WL_CG[(py >> 2) * CGW + (px >> 2)]) return true;
  if (!story.called && px > OLDGATE[0] - 28 && px < OLDGATE[0] + 28 && py > OLDGATE[1] - 6 && py < OLDGATE[1] + 4) return true;
  if (px > 3394 && px < 3406 && py > 4040 && py < 4094) return true;                     // the locked gate
  if (typeof wlNpcBlock === 'function' && wlNpcBlock(px, py)) return true;
  return false;
}
// ---- the dog leads (the errand to the haven): ahead on the road, waits at gates and forks, barks the way, fetches strays ---------
function polyOf(P) { const s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return {P, s, L: s[s.length - 1]}; }
function polyProj(R, x, y) { let best = {d: 1e9, s: 0}; for (let i = 0; i < R.P.length - 1; i++) { const [ax, ay] = R.P[i], [bx, by] = R.P[i + 1], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  let t = L2 ? ((x - ax) * dx + (y - ay) * dy) / L2 : 0; t = wlClamp(t, 0, 1); const d = Math.hypot(ax + dx * t - x, ay + dy * t - y); if (d < best.d) best = {d, s: R.s[i] + Math.sqrt(L2) * t}; } return best; }
function polyPt(R, s) { s = wlClamp(s, 0, R.L); for (let i = 0; i < R.P.length - 1; i++) if (s <= R.s[i + 1]) { const k = (s - R.s[i]) / ((R.s[i + 1] - R.s[i]) || 1); return [R.P[i][0] + (R.P[i + 1][0] - R.P[i][0]) * k, R.P[i][1] + (R.P[i + 1][1] - R.P[i][1]) * k]; } return R.P[R.P.length - 1].slice(); }
const LEAD_W = polyOf(WL_ROADS[0].pts.slice(1));
const LEAD_STOPS = [[2420, 4470, 'gate'], [2306, 4140, 'gate'], [J1[0], J1[1], 'fork'], [2622, 3518, 'bridge'], [J2[0], J2[1], 'fork'], [J3[0], J3[1], 'fork'], [2420, 760, 'end']].map(([x, y, k]) => ({x, y, k, s: polyProj(LEAD_W, x, y).s}));
const LEAD_OUT = polyOf([[260, 210], [290, 174], [352, 158], [366, 120], [348, 86], [448, 30]]);   // round the yard's things (a BFS path, string-pulled)
const lead = {s: 0, st: 'go', t: 0, bk: 0, stop: 0, said: false, bang: 0, scene: null};
const dogLeading = () => dogC.on && story.hasDog && !story.haven1 && !story.dogGone && (scene === 'wild' || scene === 'out') && !cut;
function woof(at) { dogC.bark = .55; lead.bang = 1; lead.bk = 0; sfx.woof && sfx.woof(); }
function dogLead0(dt, hd) {
  if (!dogLeading()) return false;
  const R = scene === 'wild' ? LEAD_W : LEAD_OUT, stops = scene === 'wild' ? LEAD_STOPS : [{s: R.L, k: 'end', x: 448, y: 30}];
  if (lead.scene !== scene) { lead.scene = scene; lead.s = polyProj(R, dogC.x, dogC.y).s; lead.st = 'go'; lead.t = 0; lead.stop = 0; const hs = polyProj(R, hero.x, hero.y).s; while (lead.stop < stops.length - 1 && stops[lead.stop].s < hs + 10) lead.stop++; }
  lead.t += dt; lead.bk += dt; lead.bang = Math.max(0, lead.bang - dt);
  const hp = polyProj(R, hero.x, hero.y), next = stops[Math.min(lead.stop, stops.length - 1)];
  while (lead.stop < stops.length - 1 && hp.s > stops[lead.stop].s + 24) lead.stop++;            // he went on past it himself: fine
  const ds = polyProj(R, dogC.x, dogC.y); lead.s = ds.d < 30 ? ds.s : lead.s;
  if (hp.d > 120 && lead.st !== 'fetch') { lead.st = 'fetch'; lead.t = 0; }
  if (lead.st === 'fetch') {
    if (hp.d < 70) { lead.st = 'go'; lead.s = polyProj(R, dogC.x, dogC.y).s; }
    else { const toR = polyPt(R, hp.s), side = hero.x > toR[0] ? -1 : 1;
      dogC.tx = hero.x + side * 18; dogC.ty = hero.y + 4;
      if (hd < 34) { dogC.face = toR[0] > dogC.x ? 1 : -1; if (lead.bk > 2.2) { woof(); if (!lead.said) { lead.said = true; say('The dog barks, and looks back toward the road.', 3); } } }
      dogC.st = 'lead'; return true; }
  }
  const tgt = Math.min(hp.s + 64, next.s);
  if (lead.st === 'wait') {
    const [sx, sy] = polyPt(R, next.s); dogC.tx = sx + 8; dogC.ty = sy + 6; dogC.face = hero.x > dogC.x ? 1 : -1;
    if (Math.hypot(hero.x - sx, hero.y - sy) < 50) { if (next.k !== 'end') { woof(); dogC.face = polyPt(R, next.s + 40)[0] > dogC.x ? 1 : -1; lead.st = 'go'; lead.stop++; lead.t = 0; } }
    else if (lead.bk > 3.2) woof();
    dogC.st = 'lead'; return true;
  }
  // go: trot along the road a little ahead of him (never more than ~90 px), stopping at the next gate or fork
  if (lead.s > hp.s + 96) { const p = polyPt(R, lead.s); dogC.tx = p[0]; dogC.ty = p[1] + 4; dogC.face = hero.x > dogC.x ? 1 : -1; if (lead.bk > 4) woof(); }
  else { const p = polyPt(R, Math.min(lead.s + 26, tgt)); dogC.tx = p[0] + (next.k === 'end' ? 0 : 3); dogC.ty = p[1] + 4; }
  if (lead.s >= next.s - 6 && Math.hypot(dogC.x - polyPt(R, next.s)[0], dogC.y - polyPt(R, next.s)[1]) < 16) { lead.st = 'wait'; lead.bk = 2.6; }
  dogC.st = 'lead'; return true;
}
// ---- drawing ------------------------------------------------------------------------------------------------------------------
let wsh = null;
const SH_K = {day: [3, 1, .24], gold: [8, 1.4, .3], dusk: [5, 1.25, .22], night: [-3, 1, .2]};
function wlVisible(cx, cy) {
  const out = []; const c0 = (cx - 80) >> 8, c1 = (cx + W + 80) >> 8, r0 = (cy - 8) >> 8, r1 = (cy + H + 150) >> 8;
  for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { const [, , w, h] = o.I.r, ax = o.I.a[0], ay = o.I.a[1], x0 = o.f ? o.x - (w - ax) : o.x - ax, y0 = o.y - ay;
      if (x0 > cx + W + 2 || x0 + w < cx - 2 || y0 > cy + H + 2 || y0 + h < cy - 2) continue; out.push(o); } }
  return out;
}
function wlSpr(o, a, b, t, alpha = 1) {
  const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a;
  const one = im => { if (o.f) { g.save(); g.translate(o.x, 0); g.scale(-1, 1); g.drawImage(im, sx, sy, w, h, -ax, o.y - ay, w, h); g.restore(); } else g.drawImage(im, sx, sy, w, h, o.x - ax, o.y - ay, w, h); };
  g.globalAlpha = alpha; one(WATL[a]); if (t > 0) { g.globalAlpha = alpha * t; one(WATL[b]); } g.globalAlpha = 1;
}
function wlSprAt(name, x, y, a, b, t, f) { const I = WL_IDX[name]; if (I) wlSpr({I, x, y, f}, a, b, t); }
const WL_LAMPS = [[2780, 490, 30], [2960, 490, 30], [3130, 490, 30], [2807, 390, 20], [2913, 408, 20], [2947, 408, 20], [3032, 408, 22], [1086, 4660, 30], [1150, 4668, 26], [4010, 1040, 30], [2380, 760, 34], [2462, 760, 34], [3700, 3180, 26]];
for (const [k, x, y] of WL_PLACES) if (k === 'lamppost' && (x > 6000 || inHavenW(x, y) || Math.abs(y - 846) < 4)) WL_LAMPS.push([x, y - 30, 30]);
for (const [x, y, k] of ARCHES) if (k === 'gatearch') WL_LAMPS.push([x - 30, y - 30, 26], [x + 28, y - 30, 26]);
WL_LAMPS.push([9220, 930, 40], [9684, 1010, 30], [9546, 1000, 34], [9060, 1450, 26], [9070, 1810, 26], [7400, 1190, 34]);
// strings of coloured bulbs across Lantern Square, Neon Row and the bakery lane; neon on the hall and the record shop
const CITY_STRINGS = [[9010, 980, 9430, 980, 10], [9010, 1060, 9430, 1060, 12], [9040, 1170, 9400, 1170, 9], [9450, 1100, 9970, 1100, 8], [9450, 1440, 9970, 1440, 8], [8670, 1520, 9170, 1520, 6], [2770, 668, 3190, 668, 7]];
const CITY_NEON = [[9546, 986, '255,90,200', 30], [9684, 1010, '120,230,255', 20], [9530, 1350, '255,200,90', 22], [9800, 1006, '255,140,170', 14]];
function wlCityLights(n, cx, cy) {
  for (const [x0, y0, x1, y1, sag] of CITY_STRINGS) { if (Math.max(x0, x1) < cx - 10 || Math.min(x0, x1) > cx + W + 10 || y0 < cy - 30 || y0 > cy + H + 50) continue;
    const N = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 7);
    g.fillStyle = 'rgba(30,24,28,.7)'; for (let i = 0; i <= N * 2; i++) { const k = i / (N * 2); g.fillRect(Math.round(x0 + (x1 - x0) * k), Math.round(y0 - 34 + Math.sin(k * Math.PI) * sag), 1, 1); }
    for (let i = 1; i < N; i++) { const k = i / N, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 - 34 + Math.sin(k * Math.PI) * sag) + 1;
      const c = ['255,214,120', '255,140,170', '160,220,255', '200,255,160'][i % 4], fk = .65 + .35 * Math.sin(anim * 2 + i * 1.3);
      g.fillStyle = `rgba(${c},${(n > .3 ? fk : .55).toFixed(2)})`; g.fillRect(x, y, 1, 2); if (n > .3) glow(x + .5, y + 1, 5, `rgba(${c},A)`, .22 * n * fk); } }
  if (n > .25) for (const [x, y, c, r] of CITY_NEON) { if (Math.abs(x - cx - W / 2) > W || Math.abs(y - cy - H / 2) > H) continue; const bl = Math.sin(anim * 1.3 + x) > -.85 ? 1 : .35; glow(x, y, r, `rgba(${c},A)`, .25 * n * bl); }
}
function drawWorld(a, b, t, n, cx, cy) {
  if (!SEAM_SKIP) { g.fillStyle = '#20301c'; g.fillRect(0, 0, W, H); }
  if (!WL_READY) return;
  // the holes: the ranch, the haven and the stones, seen from outside
  const holeImg = {ranch: img.out[LOOK].bg, haven: img.haven.bg, circle: img.circle.bg};
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; if (H_.x > cx + W || H_.x + H_.w < cx || H_.y > cy + H || H_.y + H_.h < cy) continue;
    if (SEAM[k]) continue;   // v0.14: the haven and the stones are drawn live, after the ground (below)
    const I = holeImg[k]; if (!I || !I.day) continue;
    layer(I, a, b, t, im => g.drawImage(im, H_.x - cx, H_.y - cy));
    if (k === 'ranch') seamFeather('ranch', a, b, t, H_.x - cx, H_.y - cy);
    if (k === 'circle' && rune.bgK > 0) layerA(img.circle.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, H_.x - cx, H_.y - cy)); }
  // the ground
  const S_ = WL.CH;
  for (let j = Math.max(0, cy >> 8); j <= Math.min((WL.h >> 8) - 1, (cy + H - 1) >> 8); j++) for (let i = Math.max(0, cx >> 8); i <= Math.min((WL.w >> 8) - 1, (cx + W - 1) >> 8); i++) {
    g.globalAlpha = 1; g.drawImage(wlChunk(i, j, a), i * S_ - cx, j * S_ - cy);
    if (t > 0) { g.globalAlpha = t; g.drawImage(wlChunk(i, j, b), i * S_ - cx, j * S_ - cy); g.globalAlpha = 1; } }
  for (const k in SEAM) { const H_ = WL_HOLES[k]; if (H_.x - SEAM_PAD > cx + W || H_.x + H_.w + SEAM_PAD < cx || H_.y - SEAM_PAD > cy + H || H_.y + H_.h + SEAM_PAD < cy) continue; seamHole(k, a, b, t, n, cx, cy); }
  const vis = wlVisible(cx, cy);
  // soft shadows, all on one layer so overlaps never stack
  if (!wsh || wsh.width !== W || wsh.height !== H) { wsh = document.createElement('canvas'); wsh.width = W; wsh.height = H; }
  const sg = wsh.getContext('2d'); sg.setTransform(1, 0, 0, 1, 0, 0); sg.clearRect(0, 0, W, H); sg.fillStyle = '#140e28';
  const [sdx, sk, sal] = SH_K[a];
  for (const o of vis) { const s = o.I.s; if (o.tag === 'grass' || o.tag === 'flower' || o.I.pix && o.tag !== 'fence') continue;
    let ex, ey, rx, ry; if (s && s[0] === 'blob') { ex = o.x + (o.f ? -s[1] : s[1]) + sdx; ey = o.y + s[2] + 1; rx = s[3] * sk; ry = s[4]; }
    else { const w = o.I.r[2]; ex = o.x + sdx * .6; ey = o.y; rx = Math.max(3, w * .42) * (sk * .9); ry = Math.max(2, Math.min(6, w * .12)); }
    sg.beginPath(); sg.ellipse(ex - cx, ey - cy, rx, ry, 0, 0, 7); sg.fill(); }
  g.globalAlpha = sal * (1 - n * .3) + .04; g.drawImage(wsh, 0, 0); g.globalAlpha = 1;
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  const items = [heroItem(sheet, a, b, t, wlLights(n))];
  for (const o of vis) { const [, , w, h] = o.I.r; const tall = o.tag === 'tree' || h > 26;
    items.push({x: o.x, y: o.y + (o.tag === 'grass' ? 1 : 0), hw: tall ? Math.max(6, w * .36) : w / 2, hh: h, occ: tall, d: () => wlSpr(o, a, b, t)}); }
  for (const c of WL_CRIT) { if (Math.abs(c.x - cx - W / 2) > W / 2 + 30 || Math.abs(c.y - cy - H / 2) > H / 2 + 30) continue;
    if (c.k === 'sheep') items.push({x: c.x, y: c.y, hw: 6, hh: 10, d: () => wlSprAt(c.walk && Math.floor(c.t * 4) % 2 ? 'sheep2' : 'sheep', c.x, c.y, a, b, t, c.face > 0)});
    else items.push({x: c.x, y: c.y, hw: 4, hh: 8, d: () => drawCrit(c, n)}); }
  wlLiveItems(items, a, b, t, n); if (scene === 'ambush') ambItems(items); else ix13Items(items);
  fireflyItems(items, n, cx, cy);   // v0.14: in the world, by the water and the wood's edge, in the depth sort
  drawSorted(items, [], {}, a, b, t);
  // night: window glass, lamps, fireflies in the woods
  if (n > .2) { g.globalAlpha = Math.min(1, (n - .2) * 1.6);
    for (const o of vis) if (o.I.g) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; g.drawImage(WGLOW, sx, sy, w, h, o.x - ax, o.y - ay, w, h); }
    g.globalAlpha = 1;
    for (const [x, y, r] of WL_LAMPS) if (Math.abs(x - cx - W / 2) < W && Math.abs(y - cy - H / 2) < H) glow(x, y, r, 'rgba(255,190,100,A)', .3 * n);
  }
  wlCityLights(n, cx, cy);
  if (lead.bang > 0 && dogC.on) drawBang(Math.round(dogC.x), Math.round(dogC.y) - 30, lead.bang);
  if (!story.d2room1) WL_GLYPH.forEach(([x, y], i) => { if ((i + Math.floor(anim * 4)) % 7 === 0) { g.fillStyle = 'rgba(200,190,255,.75)'; g.fillRect(x, y, 1, 1); } });
  if (!SEAM_SKIP) { drawParts(); drawFx(); placeTalk(cx, cy); }
  for (const f of folkHere()) if (f.bang > 0) drawBang(Math.round(f.x), Math.round(f.y) - 40, f.bang);
  worldMotes(n, cx, cy);   // v0.14: the motes drift in the world, not on the glass
  g.setTransform(1, 0, 0, 1, 0, 0);
}
const WL_GLYPH = [[4280, 972], [4284, 980], [4318, 974], [4322, 984], [4276, 990], [4326, 992]];
function wlLights(n) { return WL_LAMPS.map(([lx, ly, r]) => [lx, ly, n * .6 * Math.max(0, 1 - Math.hypot(hero.x - lx, hero.y - 12 - ly) / (r * 1.1))]).filter(l => l[2] > .02); }

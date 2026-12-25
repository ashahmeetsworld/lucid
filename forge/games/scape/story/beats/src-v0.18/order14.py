# v0.12: storybook order (his ask 14 Dec): front > the world > Act 1 (episodes, character pages cut in) > Act 2 > Act 3 > appendix
REN = {"Enemies · dungeon 1": "Act 1 · enemies, the wood", "Enemies · the mine's shadows": "Act 1 · enemies, the shadows", "Enemies · the skull-flames": "Act 1 · enemies, the skull-flames",
       "Enemies · the shrine's spirits": "Act 1 · enemies, the mutated spirits", "Enemies · the skeleton king": "Act 1 · enemies, the skeleton king", "Enemies · the hanging one": "Act 1 · enemies, the hanging one", "Enemies · the thunderhead": "Act 1 · enemies, the thunderhead",
       "Whole game · haven 3": "Act 2 · haven 3, the big city", "Whole game · dungeon 4": "Act 2 · dungeon 4", "Whole game · haven 4": "Act 2 · haven 4, the refuge",
       "Whole game · dungeon 5": "Act 2 · dungeon 5", "Whole game · haven 5": "Act 2 · haven 5, the gorge",
       "Whole game · dungeon 7": "Act 3 · dungeon 7", "Whole game · dungeon 8": "Act 3 · dungeon 8, Memory", "Whole game · still open": "Act 3 · still open",
       "Character · The Ranger": "Act 1 · meet the Ranger", "Character · The witch": "Act 1 · meet the witch", "Character · The hustler": "Act 2 · meet the hustler",
       "Character · The Mender": "Act 2 · meet the Mender", "Character · The Breaker": "Act 3 · meet the Breaker", "Character · The Trickster": "Act 3 · meet the Trickster"}
OLDSPR = {"Act 2 · The big city", "Act 2 · The fourth haven and the fall", "Act 2 · web", "Act 3 · Waking, and the god below", "Act 3 · The memory dungeon, and the bottom"}
def S(x): return [i for i, r in enumerate(RAW) if r[1] == x]
def ep(n): return S(f"Episode {n} in depth")
cover = [i for i, r in enumerate(RAW) if r[2] == 'cover']
order = [cover[0]] + S("Contents") + S("How to read") + S("What's new")
order += S("Whole game · opener") + S("Whole game · the spine") + S("Whole game · the light") + S("Whole game · the rot") + S("Whole game · the map") + S("Whole game · every dive") + S("Whole game · every episode")
NEW_SEASON = S("Act 1 · the season")[-2:]  # v0.18: the re-shaped season; the old season pages are dropped
order += S("Act 1") + NEW_SEASON + S("Act 1 · who they are")
def new(n): return [i for i, r in enumerate(RAW) if r[1].startswith(f"Act 1 · E{n:02d} · ")]
order += ep(1) + ep(2) + S("Enemies · dungeon 1") + ep(3) + S("Act 1 · the ranch, two additions")
order += S("Act 1 · The valley, the country") + S("Act 1 · the valley, how it turns")
for x in ("next pass", "the layout", "the hill", "the family tree", "who came first", "stuck", "drafts"): order += S("Act 1 · haven 1, " + x)
for n in range(4, 9): order += new(n)
order += S("Act 1 · Cliff country, the country")
for n in (9, 10): order += new(n)
order += S("Character · The Ranger") + new(11) + S("Act 1 · the first sleep") + new(12) + new(13)
order += S("Act 1 · dungeon 2, the mine") + S("Act 1 · dungeon 2, room by room") + S("Act 1 · dungeon 2, what it means") + S("Enemies · the mine's shadows") + S("Enemies · the skull-flames") + S("Act 1 · the broken crossing, as built") + S("Act 1 · the great bell, as built") + S("Act 1 · the great choir, as built") + S("Enemies · the hanging one") + S("Act 1 · the hanging one, as built") + S("Act 1 · out of the mine, as built")
order += S("Act 1 · Kindlewick country, the country") + S("Act 1 · Kindlewick, three fires")
for n in (14, 15): order += new(n)
order += S("Act 1 · Kindlewick, the war notice")
for n in (16, 17): order += new(n)
order += S("Character · The witch") + S("Act 1 · dungeon 3, the shrine") + S("Act 1 · dungeon 3, two halves") + S("Act 1 · meeting the witch, as built") + S("Act 1 · dungeon 3, how a room goes") + S("Enemies · the shrine's spirits") + S("Enemies · the thunderhead") + S("Act 1 · the thunderhead, as built") + S("Act 1 · the incense keeper, as built") + S("Enemies · the skeleton king") + S("Act 1 · the skeleton king, as built")
for n in (18, 19): order += new(n)
order += S("Act 1 · the lamp") + S("Act 1 · The port, the country")
for n in (20, 21): order += new(n)
order += S("Act 2") + S("Whole game · haven 3") + S("Character · The hustler") + S("Whole game · dungeon 4") + S("Whole game · haven 4") + S("Character · The Mender") + S("Whole game · dungeon 5") + S("Whole game · haven 5")
order += S("Act 3") + S("Whole game · dungeon 7") + S("Character · The Breaker") + S("Whole game · dungeon 8") + S("Character · The Trickster") + S("Whole game · still open")
order += S("Old build")
for n in range(4, 22):
    order += ep(n); REN[f"Episode {n} in depth"] = f"Old build · E{n:02d} · {EP_DEEP[n-1]["title"]}"
APX0 = len(order)
rest = []  # v0.17: appendix of old working pages dropped (his ask: spare the nitty gritty; kept in v0.16.1)
order += [cover[-1]]
APPENDIX = '''<img class="cov-bg" src="img/map_full.jpg"/><div class="cov-shade"></div><div class="zopen"><div class="zk">APPENDIX</div><h1 class="zh1">The working<br>pages</h1>
<p class="zl">The reference pages: the earlier whole-game plan, combat, day and night, the crew's looks, Act 1 region by region, threads, open questions and checks.</p></div>'''
for k, i in enumerate(order):
    b, s, c, bb = RAW[i]; _render(b, REN.get(s, s), c, bb)
APXSET = set(s for i in rest for s in [RAW[i][1]])
OLDACT1 = set()
GROUPS = [("Start here", lambda s: s in ("How to read", "Contents", "What's new")), ("The world", lambda s: s.startswith("Whole game · ")),
          ("Act 1 · the boy", lambda s: s in ("Act 1", "Act 1 · the season") or s.startswith("Episode ") or (s.startswith("Act 1 · ") and s not in OLDACT1) or s.startswith("Act 1 · haven") or s.startswith("Act 1 · the ranch") or s.startswith("Act 1 · dungeon") or s.startswith("Act 1 · enemies")),
          ("Act 2 · the teen", lambda s: s == "Act 2" or (s.startswith("Act 2 · ") and s not in OLDSPR)), ("Act 3 · the young man", lambda s: s == "Act 3" or (s.startswith("Act 3 · ") and s not in OLDSPR)),
          ("Old build · before the re-shape", lambda s: s.startswith("Old build"))]

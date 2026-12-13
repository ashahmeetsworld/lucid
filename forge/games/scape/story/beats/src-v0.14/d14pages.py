# ---- v0.11: the whole game, image-led slides (his rule 14 Dec: no walls of text; images carry it)
from design14 import HIDDEN_FRAME14
CREWIMG = {k: f"pt_{k}.png" for k in ["ranger", "witch", "hustler", "mender", "breaker", "trickster"]}
def _im(k): return f'img/{k}' if '.' in k else f'img/{k}.jpg'
def _beats(xs): return "".join(f'<div class="zb">{E(x)}</div>' for x in xs)
def hero(sec, kicker, title, lede, beats, pics, crew=None, q=None, st=None, cap=None):
    main = pics[0]; small = pics[1:]
    side = "".join(f'<img src="{_im(k)}"/>' for k in small)
    cw = f'<div class="zq"><img class="pxl" src="img/{CREWIMG[crew]}"/><div><b>{E(q[0])}</b><span>{E(q[1])}</span></div></div>' if crew else ''
    stc = f'<span class="zst">{E(st)}</span>' if st else ''
    capc = f'<div class="zcap">{E(cap)}</div>' if cap else ''
    page(f'''<div class="zimg"><img src="{_im(main)}"/>{f'<div class="zsmall">{side}</div>' if small else ''}{capc}</div>
<div class="ztxt"><div class="zk">{E(kicker)} {stc}</div><h2 class="zt">{E(title)}</h2><p class="zl">{E(lede)}</p>{_beats(beats)}{cw}</div>''', sec, cls="z")

# 1 opener
page(f'''<img class="cov-bg" src="img/d14_n69.jpg" style="image-rendering:pixelated"/><div class="cov-shade"></div><div class="zopen"><div class="zk">THE WHOLE GAME · ONE NIGHT OF DESIGN · 14 DEC</div>
<h1 class="zh1">How it all<br>fits together</h1><p class="zl">The crew, the dungeons and the havens, worked out together. Each one hands on to the next. Nothing here is built yet.</p></div>''', "Whole game · opener", cls="z")

# 2 the spine
page(f'''<h2 class="pt">THE EMOTIONAL SPINE</h2><div class="z3">
<div class="zc"><img src="img/e3_down.jpg"/><div class="zch">Act 1 · Loss</div><div class="zcl">The dog dies. Grandma is gone.</div></div>
<div class="zc"><img src="img/d14_n63.jpg"/><div class="zch">Act 2 · Reunion</div><div class="zcl">The spirit dog comes back. A cutscene, the one time the camera comes in close.</div></div>
<div class="zc"><img src="img/sn007_024.jpg"/><div class="zch">Act 3 · Letting go</div><div class="zcl">Grandma, as a mirage of his old life. He has to admit it isn't real to move on.</div></div></div>
<p class="zfoot">Letting go is what makes the ending earned.</p>''', "Whole game · the spine", cls="z")

# 3 the rot
page(f'''<h2 class="pt">THE ROT · WHERE IT CAME FROM</h2><div class="z3">
<div class="zc"><img src="img/d14_n61.jpg"/><div class="zch">Generations ago</div><div class="zcl">An ancestor opened the door below. The rot spread across the world, so every city is built against it.</div></div>
<div class="zc"><img src="img/e2_stone.jpg"/><div class="zch">Grandma's stones</div><div class="zcl">She sealed the source again and kept it penned in alone for years.</div></div>
<div class="zc"><img src="img/e3_many.jpg"/><div class="zch">The boy</div><div class="zcl">He broke the stones. Over five years it worsens everywhere. Nobody tells him it's his fault.</div></div></div>''', "Whole game · the rot", cls="z")

# 4 the map
HV = [("1", "the first haven"), ("2", "Kindlewick"), ("3", "the big city"), ("4", "the refuge"), ("5", "the echoing gorge"), ("6", "the watchers"), ("7", "open")]
DG = [("1", "spirit wood", None), ("2", "humming dark", "ranger"), ("3", "the Undercroft", "witch"), ("4", "market below", "hustler"), ("5", "the lovers' wall", "mender"), ("6", "alone", None), ("7", "crumbling fortress", "breaker"), ("8", "Memory", "trickster"), ("9", "the bottom", None)]
hv = "".join(f'<div class="zmh" style="--i:{i}"><b>{n}</b>{E(t)}</div>' for i, (n, t) in enumerate(HV))
dg = "".join(f'<div class="zmd" style="--i:{i}"><b>{n}</b>{E(t)}' + (f'<img class="pxl" src="img/{CREWIMG[c]}"/>' if c else '') + '</div>' for i, (n, t, c) in enumerate(DG))
page(f'''<h2 class="pt">HAVENS CLIMB · DUNGEONS GO DOWN</h2><div class="zmap"><div class="zml">HAVENS</div><div class="zmrow up">{hv}</div><div class="zmid">the outlands</div><div class="zml">DUNGEONS · AND WHO EACH ONE IS FOR</div><div class="zmrow down">{dg}</div></div>
<p class="zfoot">Each crew member's dungeon is their proving ground. Every haven has too much of its own gift.</p>
<div class="internal zint"><span class="itag">INTERNAL · NEVER IN THE GAME</span>{E(HIDDEN_FRAME14)}</div>''', "Whole game · the map", cls="z")

# 5 every dive
crew = "".join(f'<img class="pxl" src="img/{CREWIMG[k]}"/>' for k in ["ranger", "witch", "hustler", "mender", "breaker", "trickster"])
page(f'''<h2 class="pt">EVERY DIVE</h2><div class="zcrew">{crew}</div><div class="zrules">
<div><b>Everyone gets a moment</b>A spot that needs their special move.</div>
<div><b>No lock-and-key</b>No wall only the strong one can break. No quick-time events.</div>
<div><b>Nobody gets parked</b>The crew always follows. Only one dungeon splits you up.</div>
<div><b>Scroll to switch</b>A strip of the whole crew, or 1 to 7.</div></div>
<p class="zfoot">Party size is open. Every idea has to play.</p>''', "Whole game · every dive", cls="z")

# dungeons
hero("Whole game · dungeon 2", "DUNGEON 2", "The humming dark", "Fight by ear. The veteran hears everything, and down here that's the advantage.",
     ["A truly pitch-black room. Hit the targets hidden in it and each one sends out a ring of sound that shows the way.", "The ripples have to read at a glance.", "Then an ambush in the dark. The light only comes back once it's cleared."],
     ["sn003_003", "sn003_004", "sn003_007"], "ranger", ("Target mode", "Aims itself at what you can only hear."), "LOCKED")
hero("Whole game · dungeon 3", "DUNGEON 3", "The Undercroft", "The air is the map. The rot hangs in visible fumes that hurt you and seal off whole rooms.",
     ["Foul trails mark where enemies have been; fresher air marks the way through. The boy reads the air the way he once read enemies.", "Deep in the filth, one scent doesn't belong: sharp and clean. Follow it to a spotless room she sealed against the rot.", "The entrance is a golden shrine, ornate and rotten from the very first step."],
     ["sn003_008", "sn004_009", "sn004_011"], "witch", ("Forcefield", "She walks alone through the stench, opens the way, and comes back without a speck on her."), "LOCKED · RESHAPES EP 17")
hero("Whole game · dungeon 4", "DUNGEON 4", "The market below", "Hesitation costs. The first dungeon taught you to wait; this one punishes whoever waits to be sure.",
     ["Windows that close: doors, bridges and shortcuts stay open a few seconds, and only a Rush chain gets you there.", "Deals on the way: at each landing a spirit offers a bigger prize if the next room gets harder.", "Standing still hurts: hang back and the rot creeps in.", "Streaks pay, and between floors you choose: cash out, or push on."],
     ["sn005_014", "sn005_015", "sn005_013"], "hustler", ("Rush", "Built never to hesitate. His moment is still to find."), "LOCKED")
hero("Whole game · dungeon 5", "DUNGEON 5", "The lovers' wall", "The rot tore two spirit lovers apart, and the dungeon splits your crew the same way.",
     ["Press a wall and your handprint glows on the other side. Knock, and it ripples through: a way to talk.", "Some doors only open when both sides press the same spot at once.", "Their old handprints are your map, worn thickest where the wall is thinnest.", "The rot numbs: what nobody touches goes grey and cold. Your hand leaves warmth behind."],
     ["d14_n43", "s5_e15_mender"], "mender", ("Bond", "One group runs a gauntlet while she holds them from the other side."), "LOCKED",
     cap="Stand-in pictures: no refs for this one yet")
page(f'''<div class="zimg"><img src="img/d14_n63.jpg"/></div><div class="ztxt"><div class="zk">DUNGEON 5 · THE MENDER</div><h2 class="zt">Pain becomes healing</h2>
<p class="zl">Her own kind of healer, built on contact.</p><div class="zkit"><div><b>Tap</b>A plain hit that stores life in its own bar.</div><div><b>Hold</b>Pour that life into a friend.</div><div><b>Q · Bond</b>Hits meant for the crew land on her stored life, never her health, and refill it. It drains, and snaps when the store runs dry. Heal now, or save it to shield.</div></div>
<div class="zb">At the last wall, both prints meet. The crew presses from both sides, the wall gives, and her hands let the lovers hold each other. They were the king and queen who founded the refuge, and it softens when you bring that back.</div></div>''', "Whole game · dungeon 5", cls="z")
hero("Whole game · dungeon 7", "DUNGEON 7", "The crumbling fortress", "Rage here means justice. Wounded pride built this place, and it defends itself with perfect stone copies of your own crew.",
     ["Outside, a grand guarded gate: gargoyles, and piles of everything it crushed.", "Inside, a once-magnificent statue garden, overgrown and crumbling.", "The copies roam in mixed groups and combo like a perfect party. Each is beaten by a member's weakness, not a strength.", "Read the mix and switch flaws on the fly. No prompts, no windows."],
     ["sn006_018", "sn006_017", "sn006_019"], "breaker", ("Beast mode", "He stays solid ground where the others stagger and fall."), "VIBE LOCKED · PLAY CLOSE")
hero("Whole game · dungeon 7", "DUNGEON 7 · THE JUDGE", "She can't see. She only weighs.", "At the end of the fortress, a blind judge with scales.",
     ["Weight runs through the whole place: an extra element on top of the fights, never the whole dungeon.", "Nothing is conveniently placed for the strong one.", "Parked: \"we're sort of close\". It needs a test scene to play first."],
     ["sn006_019", "sn006_018"], None, None, "PLAY CLOSE")
hero("Whole game · dungeon 8", "DUNGEON 8", "Memory", "Psychedelic southwestern surrealism. A desert that's really a closed room.",
     ["In through a dry riverbed between cliffs. The air warbles with heat as you pass, then the colours turn.", "No hard walls: the edges loop back on themselves. You know you're going the right way when it stops looping.", "It tests every old lesson together. You can solve it even if you forget, but it rewards everything you've learned."],
     ["sn007_021", "sn007_024", "sn007_023"], "trickster", ("Decoys", "They draw the false memories out."), "LOCKED")
hero("Whole game · dungeon 8", "DUNGEON 8 · THE MIRAGE", "No going back", "Parts of the world the rot wiped out return as fleeting memories, and false ones.",
     ["The fakes give themselves away with tells you can see. You never need to recall details from hours ago.", "His old life appears, Grandma in it. He has to admit it's a mirage to move on.", "That letting go is what makes the ending earned.", "Open: the ranch on the horizon as your guide."],
     ["sn007_024", "sn007_020", "sn007_022"], None, None, "LOCKED")

# havens
hero("Whole game · haven 3", "HAVEN 3", "The big city", "It never sleeps. Heavy neon, restless streets: light is how it holds the rot back.",
     ["The ferry lands at its port. First comes getting by, and surviving.", "The hustler is a guy who knows a guy who knows a guy. Each link is its own slice of city life, two or three links long, and at the end of the chain is a scientist.", "Running gag: every owner has an owner above them, all the way up."],
     ["sn008_025", "sn008_029", "sn008_028"], None, None, "LOCKED")
hero("Whole game · haven 3", "HAVEN 3 · WHAT IT TEACHES", "Nobody's problem", "An interconnected web with no top. Nobody's in charge, so the rot is nobody's problem.",
     ["Everyone holds a piece and nobody puts them together, until the chain circles back to the hustler, who owns it, grinning.", "Real power is owning what's yours, and that quietly mirrors the boy's guilt.", "The scientists explain the rot, and point to the refuge: the first place they know they must reach.", "A long train on a railway lined with lights. It stops where it hits a dark patch, and they go on foot."],
     ["sn008_032", "sn008_033", "sn008_026"], None, None, "LOCKED")
hero("Whole game · haven 4", "HAVEN 4", "The refuge", "The warmest haven, and the most cared for. It fell once, and its ruins and red trees hold a beautiful, quiet melancholy.",
     ["Love that tips into control: never again. Immaculate care that is also a rule.", "Curated grief, and gentle rules for your own good.", "Not wrong, but not quite right either. It feels justified, but there's something to justify. Never evil."],
     ["sn009_035", "sn009_034", "sn009_037"], None, None, "LOCKED")
hero("Whole game · haven 4", "HAVEN 4 · THE FOUNTAIN", "You have to be let in", "On the hilltop, the fountain the whole haven's water flows from. That's why it's guarded.",
     ["Its statue is the king and queen together. They founded it on love, the fall tore them apart, and it rebuilt itself without them.", "She has an important role here, and she trusts him. She takes him somewhere private: access given, not taken.", "Up the stair through the red trees, the dog comes back.", "Open: what made it fall."],
     ["sn009_036", "sn009_035", "sn009_038"], "mender", ("Let in", "You can't break your way in. You have to be let in."), "LOCKED")
hero("Whole game · haven 5", "HAVEN 5", "The echoing gorge", "The world's court and its information hub. Only truths echo; lies don't.",
     ["The city climbs one side of a deep gorge facing a sheer far cliff.", "Dense, cloth-hung lanes below swallow sound. At the top, a white stone terrace gives a true echo.", "Low down, wide rows and short steps. The higher you go, the narrower the rows and the taller the stairs. Up, and a bit sideways.", "Clean white stone above; bone and hazy gold in the cloth-hung parts."],
     ["sn009_040", "sn009_039", "sn009_041"], None, None, "LOCKED · NEEDS A TEST SCENE")
hero("Whole game · haven 5", "HAVEN 5 · HOW IT FEELS", "Noise, then signal", "The culture works like the internet.",
     ["Echo chambers below, where gossip bounces among the same people. Rumours twist by evening, and his own words come back changed.", "Noticeboards ten deep. Personas in the fringes. Rabbit holes in the archive.", "Underneath, the dark corners where the real stuff hides. In the middle rows, what anyone can edit. At the top, the place where you test your sources.", "They arrive in the belly of the bowl, up through an old underpass that's dangerous now."],
     ["sn009_042", "sn009_039"], None, None, "LOCKED")
hero("Whole game · haven 5", "HAVEN 5 · THE TERRACE", "Say it, and listen", "He searches every hall and nothing rings true.",
     ["Frustrated, he says the real thing aloud on the terrace, the thing he wasn't sure of. It's the first thing that echoes.", "The echo points him inward, to the dungeon he goes into alone.", "His crew don't care that it's his fault. The hustler respects him for owning it; the Mender understands. The silence that ran in his family ends here."],
     ["sn009_040", "sn009_041"], None, None, "LOCKED")

# episode test
page(f'''<h2 class="pt">EVERY EPISODE NEEDS ONE</h2><div class="z3">
<div class="zc"><img src="img/d14_n43.jpg"/><div class="zch">A moment</div><div class="zcl">One that lingers, like the lovers' wall.</div></div>
<div class="zc"><img src="img/s5_e10_lighthouse_day.jpg"/><div class="zch">A lesson</div><div class="zcl">One that carries you forward, like the lighthouse.</div></div>
<div class="zc"><img src="img/s5_e13_lamplighter.jpg"/><div class="zch">Care</div><div class="zcl">Small beats that make you care.</div></div></div>
<p class="zfoot">Lingering is earned by time spent and your own hands in it.</p>''', "Whole game · every episode", cls="z")

# still open
page(f'''<img class="cov-bg" src="img/crossroads_night.jpg"/><div class="cov-shade"></div><div class="zopen"><div class="zk">STILL OPEN · START HERE NEXT TIME</div>
<h1 class="zh1">Act 2 needs<br>its mission</h1><div class="zopenl"><span>The in-betweens: the refuge to dungeon 5, the underpass, the end of Act 2</span><span>The watchers and the last haven</span><span>Dungeon 7's test scene</span><span>Party size</span></div></div>''', "Whole game · still open", cls="z")

# ---- character pages (cut in where each one joins; his ask 14 Dec)
def charpage(key, role, joins, lede, lines, pic):
    page(f'''<div class="zchar"><img class="pxl" src="img/{CREWIMG[key]}"/><div class="zrole">{E(role.upper())}</div></div>
<div class="zimg zimg2"><img src="{_im(pic)}"/></div>
<div class="ztxt ztxt2"><div class="zk">A NEW FACE · {E(joins.upper())}</div><h2 class="zt">{E(role)}</h2><p class="zl">{E(lede)}</p>{_beats(lines)}</div>''', f"Character · {role}", cls="z zc2")
charpage("ranger", "The Ranger", "joins in episode 7", "A young veteran, about twenty. He hears everything and flinches at loud noise.",
         ["A rescue for both of them, not a recruit. The town shuts the boy out, and the only one who takes him in is another outcast.", "Ranged, and steady from a distance. Worse alone, though he'd never say so.", "His proving ground is the very next dungeon, the humming dark, where catching every sound is the gift. Target mode finds what he can't see."], "pt_scene_ranger")
charpage("witch", "The witch", "joins in episode 17", "A stuck-up young witch. You find her by following a clean scent to a spotless room she sealed against the rot.",
         ["She got deep on her own, then got stuck. Her wards keep the rot out, but they can't fight.", "She can't stand foul air. Her magic shoves everything away: barriers, repulsion, blue witchfire.", "Her forcefield is about her at first. Whether it grows to cover the crew is open.", "She has to accept help from outlanders she looks down on."], "pt_scene_witch")
charpage("hustler", "The hustler", "joins in the big city", "He sells you something useless with total belief. Wrong about nearly everything, and he never slows down.",
         ["He's a guy who knows a guy who knows a guy, and that's how the boy gets in.", "In a city where nobody owns anything, he owns it. When the chain comes back to him, he takes the job on with a grin. The one who won't look away.", "His proving ground: the market below, where whoever hesitates loses."], "sn008_030")
charpage("mender", "The Mender", "met at the refuge", "An empath shaped by her own pain. She came to the refuge for shelter, stayed, and now tends the grieving.",
         ["She holds an important role there, and something about the boy makes her trust him.", "She lets him in to the fountain where the dog comes back. That moment is hers too, because she opened the door.", "She heals by contact: every hit stores life, and pain becomes healing.", "Her proving ground: the lovers' wall."], "sn009_036")
charpage("breaker", "The Breaker", "joins in Act 3", "A big, loud powerlifter with the softest centre in the room. He holds the door.",
         ["He carries a car door for a shield.", "Heavy and slow, and the one everyone shelters behind.", "In the crumbling fortress, where rage means justice, he stays solid ground while everyone else staggers."], "sn006_017")
charpage("trickster", "The Trickster", "met in Memory", "A girl met in the memory desert. A summoner of decoys, swaps and set-ups. Her personality is still open.",
         ["Her decoys draw out the dungeon's false memories.", "A plot twist, played as a sleight of hand.", "The last of the crew before the bottom."], "sn007_022")

# ---- v0.13: haven 1 next pass (his locks 14 Dec 5:36-6:09am)
hero("Act 1 · haven 1, next pass", "HAVEN 1 · NEXT PASS", "The town that never grows", "A town built on family. You belong by being born into it, and the walls keep everyone else out.",
     ["He's let in, but never given a home: always the outlander kid.", "It's small because it never grows. Empty houses stay empty rather than go to him.", "First haven, first dungeon: kept small on purpose, a first look."],
     ["haven_arrive", "haven_night_art"], None, None, "LOCKED")
hero("Act 1 · haven 1, the hill", "HAVEN 1 · THE LAND", "The hill the tree holds", "The town sits on the one hill a great tree's roots hold steady. The land below is loose and always shifting.",
     ["Slips, washouts and ground that won't stay put, all down where the boy grew up.", "High, firm and closed above; low and wild below. The layout tells the story.", "Open: is the tree alive, dying or gone? Where is the door in relation to its roots?"],
     ["sn002_000", "map_haven"], None, None, "LOCKED · OPEN BITS",
     cap="His notes-doc ref and the current map")
hero("Act 1 · haven 1, who came first", "HAVEN 1 · THE SECRET", "Who was here first", "The founding families have a secret about how they got the hill.",
     ["His family were never founders. They were the people of this land before them, the first keepers of the door.", "The founders took the hill. Kept as subtext, and light this early.", "His family did nothing wrong. Breaking the stones is still the boy's one big mistake."],
     ["sn002_001", "e2_stone"], None, None, "LOCKED")
hero("Act 1 · haven 1, stuck", "HAVEN 1 · DAILY LIFE", "Steady, but stuck", "Stuck in their ways: that's where the town's daily life and its jokes come from.",
     ["A fisherman still fishes in his dad's spot, though the water dried up long ago.", "Still open: who else lives there, which came first (the town, the stones or the ranch), and what lesson he leaves with."],
     ["haven_night_art"], None, None, "LOCKED · OPEN BITS")

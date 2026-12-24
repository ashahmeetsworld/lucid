# ---- v0.11: the whole game, image-led slides (his rule 14 Dec: no walls of text; images carry it)
from design14 import HIDDEN_FRAME14
CREWIMG = {k: f"pt_{k}.png" for k in ["ranger", "witch", "hustler", "mender", "breaker", "trickster"]}
NOTES = {
 "The humming dark": ["Each target sends out a ring of sound; the rings must read at a glance.", "Light only comes back once the dark ambush is cleared.", "Open: midway through, or the climax."],
 "The Undercroft": ["Visible fumes hurt you and seal off whole rooms.", "Foul trails mark enemies; fresher air marks the way. He reads the air like he once read enemies.", "She walks alone through the stench, opens the way, and comes back spotless.", "Open: why she went down there."],
 "The market below": ["Windows that close: only a Rush chain gets you through in time.", "Deals: at each landing a spirit offers more if the next room gets harder.", "Standing still hurts: hang back and the rot creeps in.", "Streaks pay. Cash out or push on between floors."],
 "The lovers' wall": ["Some doors only open when both sides press the same spot at once.", "The rot numbs: untouched things go grey and cold, and your hand leaves warmth.", "A wholesome moment in its own right, careful not to steal the spirit dog's return."],
 "The crumbling fortress": ["Rage here means justice.", "A grand guarded gate: gargoyles and piles of what it crushed.", "Copies combo like a perfect party: read the mix, switch flaws on the fly. No prompts.", "Weight is an extra element, never the whole dungeon. Needs a test scene."],
 "Memory": ["Psychedelic southwestern surrealism.", "No hard walls: edges loop until you're going the right way.", "Tests every old lesson together; solvable even if you forget.", "Fakes have tells you can see. Open: the ranch on the horizon."],
 "The big city": ["The ferry lands at its port; first he just gets by.", "Each link in the chain is its own slice of city life, two or three links long.", "Gag: every owner has an owner above, all the way up.", "Scientists explain the rot and point to the refuge. The light-lined train stops at a dark patch."],
 "The refuge": ["It fell once; ruins and red trees hold a quiet melancholy.", "Immaculate, curated, gentle rules for your own good. It feels justified, but there's something to justify.", "The hilltop fountain feeds the whole haven's water; its statue is the king and queen together.", "Open: what made it fall."],
 "The echoing gorge": ["Echo chambers below; rumours twist by evening and his own words come back changed.", "Noticeboards ten deep, personas in the fringes, rabbit holes in the archive.", "White stone above; bone and hazy gold in the cloth-hung parts.", "They arrive in the belly of the bowl through an old underpass. His crew don't care it's his fault."],
 "The witch": ["She can't stand foul air.", "Her forcefield is about her at first; whether it grows to cover the crew is open."],
 "The hustler": ["In a city where nobody owns anything, he owns it. The one who won't look away."],
 "The Mender": ["She holds an important role at the refuge, and something about the boy makes her trust him.", "The dog's return is her moment too: she opened the door.", "Bond drains, and snaps when her stored life runs dry. Heal now, or save it to shield."],
 "The Ranger": ["Lost his family; the family town shuts the boy out. Two outcasts find each other."],
}
MEANING = {  # his ask 16 Dec: name the hidden meaning on every crew, haven and dungeon slide (internal tag, never in the game)
 "The humming dark": ("Hearing", "Fight by ear", "Fear's ear: what you can't see, you learn to listen for."),
 "The Undercroft": ("Smell", "Follow the clean air", "Disgust as the advantage: fear sees danger, disgust keeps it out."),
 "The market below": ("Taste", "Push your luck", "A taste for something: appetite and ambition. Hesitation costs."),
 "The lovers' wall": ("Touch", "The wall between lovers", "Contact. Two halves held apart, reaching through the wall."),
 "The crumbling fortress": ("Ego", "Your crew, turned to stone", "The self that copies and judges. Rage as justice."),
 "Memory": ("Storehouse", "The mirage desert", "Everything kept. He lets the old life go."),
 "The big city": ("Solar plexus", "The city that never sleeps", "Will and power. Nobody's in charge, so nobody owns the rot."),
 "The refuge": ("Heart", "The caring control freak", "Love and care, held so tight it tips into control."),
 "The echoing gorge": ("Throat", "Where only truths echo", "Voice and truth. Only truths echo."),
 "The town that never grows": ("Root", "The closed family town", "Belonging, safety, family. You belong by being born into it."),
 "The hill the tree holds": ("Root", "The closed family town", "Firm ground above, loose ground below."),
 "Who was here first": ("Root", "The closed family town", "Belonging, and what it cost to claim it."),
 "Steady, but stuck": ("Root", "The closed family town", "Safety that turns into stuckness."),
 "The Ranger": ("Fear", "PTSD veteran", "Grows comfortable with fear: courage."),
 "The witch": ("Disgust", "Stuck-up brat", "Keeps the rot out. Has to let help in."),
 "The hustler": ("Joy", "Delusional optimist", "Appetite and drive. The one who won't look away."),
 "The Mender": ("Sadness", "Empath shaped by pain", "Pain becomes healing."),
 "The Breaker": ("Anger", "Macho powerlifter, big heart", "Rage as justice, and a soft centre."),
 "The Trickster": ("Surprise", "Personality still open", "The twist, played as sleight of hand."),
}
def _mean(title):
    m = MEANING.get(title)
    return f'<div class="zmean"><span>HIDDEN MEANING · NEVER IN THE GAME</span><b>{E(m[0])}</b><em>· {E(m[1])}</em><br>{E(m[2])}</div>' if m else ''
def _im(k): return f'img/{k}' if '.' in k else f'img/{k}.jpg'
def _beats(xs): return "".join(f'<div class="zb">{E(x)}</div>' for x in xs)
def _notes(title):
    n = NOTES.get(title)
    return f'<div class="znotes"><div class="znh">MORE FROM THE NIGHT</div><ul>' + ''.join(f'<li>{E(x)}</li>' for x in n) + '</ul></div>' if n else ''
def hero(sec, kicker, title, lede, beats, pics, crew=None, q=None, st=None, cap=None):
    main = pics[0]; small = pics[1:]
    side = "".join(f'<img src="{_im(k)}"/>' for k in small)
    cw = f'<div class="zq"><img class="pxl" src="img/{CREWIMG[crew]}"/><div><b>{E(q[0])}</b><span>{E(q[1])}</span></div></div>' if crew else ''
    stc = f'<span class="zst">{E(st)}</span>' if st else ''
    capc = f'<div class="zcap">{E(cap)}</div>' if cap else ''
    page(f'''<div class="zimg"><img src="{_im(main)}"/>{f'<div class="zsmall">{side}</div>' if small else ''}{capc}</div>
<div class="ztxt"><div class="zk">{E(kicker)} {stc}</div><h2 class="zt">{E(title)}</h2>{_mean(title)}<p class="zl">{E(lede)}</p>{_beats(beats)}{_notes(title)}{cw}</div>''', sec, cls="z")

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
HVM = [("Root", "closed family town"), ("Sacral", "the town that makes light"), ("Solar plexus", "never sleeps"), ("Heart", "caring control freak"), ("Throat", "only truths echo"), ("Third eye", "the watchers, open"), ("Crown", "open")]
DGM = [("Sight", "read the tell"), ("Hearing", "fight by ear"), ("Smell", "follow clean air"), ("Taste", "push your luck"), ("Touch", "wall between lovers"), ("Thinking", "trust your own read"), ("Ego", "your crew in stone"), ("Storehouse", "the mirage desert"), ("Pure awareness", "face yourself")]
DG = [("1", "spirit wood", None), ("2", "humming dark", "ranger"), ("3", "the Undercroft", "witch"), ("4", "market below", "hustler"), ("5", "the lovers' wall", "mender"), ("6", "alone", None), ("7", "crumbling fortress", "breaker"), ("8", "Memory", "trickster"), ("9", "the bottom", None)]
hv = "".join(f'<div class="zmh" style="--i:{i}"><b>{n}</b>{E(t)}<i class="zmm">{E(HVM[i][0])}<u>{E(HVM[i][1])}</u></i></div>' for i, (n, t) in enumerate(HV))
dg = "".join(f'<div class="zmd" style="--i:{i}"><b>{n}</b>{E(t)}' + f'<i class="zmm">{E(DGM[i][0])}<u>{E(DGM[i][1])}</u></i>' + (f'<img class="pxl" src="img/{CREWIMG[c]}"/>' if c else '') + '</div>' for i, (n, t, c) in enumerate(DG))
page(f'''<h2 class="pt">HAVENS CLIMB · DUNGEONS GO DOWN</h2><div class="zmap"><div class="zml">HAVENS</div><div class="zmrow up">{hv}</div><div class="zmid">the outlands</div><div class="zml">DUNGEONS · AND WHO EACH ONE IS FOR</div><div class="zmrow down">{dg}</div></div>
<p class="zfoot">Each crew member's dungeon is their proving ground. Every haven has too much of its own gift.</p>
<div class="internal zint"><span class="itag">INTERNAL · NEVER IN THE GAME</span>{E(HIDDEN_FRAME14)}</div>''', "Whole game · the map", cls="z")

# 5 every dive
FEEL = {"ranger": ("Fear", "PTSD veteran"), "witch": ("Disgust", "stuck-up brat"), "hustler": ("Joy", "delusional optimist"), "mender": ("Sadness", "empath shaped by pain"), "breaker": ("Anger", "macho, big heart"), "trickster": ("Surprise", "still open")}
crew = "".join(f'<div class="zcf"><img class="pxl" src="img/{CREWIMG[k]}"/><i class="zmm">{FEEL[k][0]}<u>{FEEL[k][1]}</u></i></div>' for k in ["ranger", "witch", "hustler", "mender", "breaker", "trickster"])
page(f'''<h2 class="pt">EVERY DIVE</h2><div class="zcrew">{crew}</div><div class="zrules">
<div><b>Everyone gets a moment</b>A spot that needs their special move.</div>
<div><b>No lock-and-key</b>No wall only the strong one can break. No quick-time events.</div>
<div><b>Nobody gets parked</b>The crew always follows. Only one dungeon splits you up.</div>
<div><b>Scroll to switch</b>A strip of the whole crew, or 1 to 7.</div></div>
<p class="zfoot">Party size is open. Every idea has to play.</p>''', "Whole game · every dive", cls="z")

# dungeons
hero("Whole game · dungeon 2", "DUNGEON 2", "The humming dark", "Fight by ear. The veteran hears everything, and down here that's the advantage.",
     ["A pitch-black room. Hit targets and they ripple sound that shows the way.", "Then an ambush you can't see."],
     ["sn003_003", "sn003_004", "sn003_007"], "ranger", ("Target mode", "Hits what you can only hear."), "LOCKED")
hero("Whole game · dungeon 3", "DUNGEON 3", "The Undercroft", "The air is the map. Follow the clean scent through the stench, and it leads to her.",
     ["A golden shrine, ornate and rotten from the first step.", "Her magic shoves: repulsion, barriers, blue witchfire.", "A stuck-up witch who has to accept help."],
     ["sn003_008", "sn004_009", "sn004_011"], "witch", ("Forcefield", "Carries her across a stench-covered stretch."), "LOCKED · RESHAPES EP 17")
hero("Whole game · dungeon 4", "DUNGEON 4", "The market below", "Hesitation costs. The first dungeon taught you to wait; this one punishes it.",
     ["The neon city's dark underbelly: a spirit market.", "Closing windows, spirit deals, streaks that pay. Cash out or push on.", "One new rule per floor."],
     ["sn005_014", "sn005_015", "sn005_013"], "hustler", ("Rush", "Built to never hesitate. His moment is still to find."), "LOCKED")
hero("Whole game · dungeon 5", "DUNGEON 5", "The lovers' wall", "The rot tore two spirit lovers apart, and the dungeon splits your crew the same way.",
     ["Press a wall and your handprint glows on the other side. Knock to talk.", "Their old handprints are the map, worn thickest where the wall is thinnest.", "They were the king and queen who founded the refuge."],
     ["d14_n43", "s5_e15_mender"], "mender", ("Bond", "Holds the others from across the wall."), "LOCKED",
     cap="Stand-in pictures: no refs for this one yet")
page(f'''<div class="zimg"><img src="img/d14_n63.jpg"/></div><div class="ztxt"><div class="zk">DUNGEON 5 · THE MENDER</div><h2 class="zt">Pain becomes healing</h2>
<p class="zl">A healer who works by contact.</p><div class="zkit"><div><b>Tap</b>A plain hit that stores life.</div><div><b>Hold</b>Pour that life into a friend.</div><div><b>Q · Bond</b>Hits meant for the crew land on her stored life, and refill it.</div></div>
<div class="zb">At the last wall, both sides press. It gives, and she lets the lovers hold each other. The refuge softens when you return.</div></div>''', "Whole game · dungeon 5", cls="z")
hero("Whole game · dungeon 7", "DUNGEON 7", "The crumbling fortress", "It defends itself with perfect stone copies of your own crew.",
     ["Beat them with a member's weakness, not a strength.", "Once a magnificent garden. Now it's crumbling.", "At the end, a blind judge with scales."],
     ["sn006_018", "sn006_017", "sn006_019"], "breaker", ("Beast mode", "He stays standing where the others fall."), "VIBE LOCKED · PLAY CLOSE")
hero("Whole game · dungeon 8", "DUNGEON 8", "Memory", "A desert that's really a closed room. The edges loop until you're going the right way.",
     ["Enter through a dry riverbed. The air warbles, then the colours turn.", "False memories have tells you can see.", "Grandma appears as a mirage. He lets her go."],
     ["sn007_021", "sn007_024", "sn007_023"], "trickster", ("Decoys", "They draw the fakes out."), "LOCKED")

# havens
hero("Whole game · haven 3", "HAVEN 3", "The big city", "It never sleeps. Light is how it holds the rot back.",
     ["A guy who knows a guy who knows a guy, and it ends at a scientist.", "Nobody's in charge, so the rot is nobody's problem.", "The chain circles back to the hustler, who owns it."],
     ["sn008_025", "sn008_029", "sn008_032"], None, None, "LOCKED")
hero("Whole game · haven 4", "HAVEN 4", "The refuge", "The warmest place, so cared for it tips into control. Not wrong, but not quite right.",
     ["It fell once and rebuilt itself without its founders.", "She doesn't sneak you to the fountain: she lets you in.", "Up through the red trees is where the dog comes back."],
     ["sn009_035", "sn009_036", "sn009_034"], "mender", ("Access given", "You can't break in; you have to be let in."), "LOCKED")
hero("Whole game · haven 5", "HAVEN 5", "The echoing gorge", "Only truths echo. Climb to the white terrace, say what you're not sure of, and listen.",
     ["Dense gossip below, clean stone at the top.", "The higher you climb, the taller the stairs and the narrower the rows.", "He says the real thing aloud, and it comes back."],
     ["sn009_040", "sn009_039", "sn009_042"], None, None, "LOCKED · NEEDS A TEST SCENE")

# episode test
page(f'''<h2 class="pt">EVERY EPISODE NEEDS AT LEAST ONE</h2><div class="z3">
<div class="zc"><img src="img/d14_n43.jpg"/><div class="zch">A moment</div><div class="zcl">One that lingers, like the lovers' wall.</div></div>
<div class="zc"><img src="img/s5_e10_lighthouse_day.jpg"/><div class="zch">A lesson</div><div class="zcl">One that carries you forward, like the lighthouse.</div></div>
<div class="zc"><img src="img/s5_e13_lanterns_walk.jpg"/><div class="zch">Care</div><div class="zcl">Small beats that make you care.</div></div></div>
<p class="zfoot">Lingering is earned by time spent and your own hands in it.</p>''', "Whole game · every episode", cls="z")

# still open
page(f'''<img class="cov-bg" src="img/crossroads_night.jpg"/><div class="cov-shade"></div><div class="zopen"><div class="zk">STILL OPEN · START HERE NEXT TIME</div>
<h1 class="zh1">Act 2 needs<br>its mission</h1><div class="zopenl"><span>The in-betweens: the refuge to dungeon 5, the underpass, the end of Act 2</span><span>The watchers and the last haven</span><span>Dungeon 7's test scene</span><span>Party size</span></div></div>''', "Whole game · still open", cls="z")

# ---- character pages (cut in where each one joins; his ask 14 Dec)
def charpage(key, role, joins, lede, lines, pic):
    page(f'''<div class="zchar"><img class="pxl" src="img/{CREWIMG[key]}"/><div class="zrole">{E(role.upper())}</div></div>
<div class="zimg zimg2"><img src="{_im(pic)}"/></div>
<div class="ztxt ztxt2"><div class="zk">A NEW FACE · {E(joins.upper())}</div><h2 class="zt">{E(role)}</h2>{_mean(role)}<p class="zl">{E(lede)}</p>{_beats(lines)}{_notes(role)}</div>''', f"Character · {role}", cls="z zc2")
charpage("ranger", "The Ranger", "joins in episode 7", "A young veteran, about twenty. He hears everything and flinches at loud noise.",
         ["A rescue for both of them, not a recruit. The town shuts the boy out, and the only one who takes him in is another outcast.", "Ranged, and steady from a distance. Worse alone, though he'd never say so.", "His proving ground is the very next dungeon: the humming dark, where catching every sound is the gift."], "pt_scene_ranger")
charpage("witch", "The witch", "joins in episode 17", "A stuck-up young witch. You find her by following a clean scent to a spotless room she sealed against the rot.",
         ["She got deep on her own and got stuck. Her wards keep the rot out but can't fight.", "Her magic shoves things away: barriers, repulsion, blue witchfire.", "She has to accept help from outlanders she looks down on."], "pt_scene_witch")
charpage("hustler", "The hustler", "joins in the big city", "He sells you something useless with total belief. Wrong about nearly everything, and he never slows down.",
         ["He's a guy who knows a guy who knows a guy, and that's how the boy gets in.", "When the chain comes back to him, he takes the job on with a grin. The one who won't look away.", "His proving ground: the market below, where whoever hesitates loses."], "sn008_030")
charpage("mender", "The Mender", "met at the refuge", "An empath shaped by her own pain. She came to the refuge for shelter and stayed to tend the grieving.",
         ["She trusts the boy and lets him in to the fountain, where the dog comes back. She's there before she ever joins.", "She heals by contact: she stores life with every hit, and pain becomes healing.", "Her proving ground: the lovers' wall, where the crew is split and she holds them together."], "sn009_036")
charpage("breaker", "The Breaker", "joins in Act 3", "A big, loud powerlifter with the softest centre in the room. He holds the door.",
         ["He carries a car door for a shield.", "In the crumbling fortress he stays solid ground while everyone else staggers.", "Heavy, slow, and the one everyone shelters behind."], "sn006_017")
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

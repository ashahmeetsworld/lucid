# Scape story beats v0.2 · the ONE source for the .md and the .pdf
# Edit this file after every story change, then run build.sh.
#
# Beat fields: n, tag (MAJOR/MINOR/SIDE), st (HIS/DRAFT/OPEN), b (built: yes/part/no),
#              ic (icon key, see ICONS in make_html.py), t (title), l (one or two short lines), p (plants / pays off, short)
# Web nodes:   (id, col 0-4, row 0-3, kind, text)  kind: p person · k learns · x thing/place · r reward · m main road
# Web edges:   (from, to, label)
# Keep the hidden layer OUT of titles, lines and webs. It lives only in HIDDEN_OVERVIEW (overview page, marked internal).

TITLE = "Scape · Story beats"
VERSION = "v0.5.1"
DATE = "12 Dec 2026"
BUILT_NOTE = "The episode pages show demo v0.27 as it plays (Milestones 1 to 6, plus the 9 Dec playthrough fixes). The region pages later in the book are the earlier plan; where they differ, the episode pages are what is built."

CHANGES = [
    ("Clickable", "v0.5.1: a contents page, and every list in the book jumps to its page: the season, the episode tables, Act 1 at a glance, the dungeon ladder, the threads. Each page's top-left label jumps back to the contents."),
    ("Every built episode has its own page", "Episodes 6 to 16 (Milestones 3 to 6) now have in-depth pages like 1 to 5, each with shots taken from the current build (demo v0.27). From here on the booklet is updated at every milestone."),
    ("Episodes 1 to 5, as they play now", "Re-shot on demo v0.27 and rewritten where your 9 Dec playthrough changed them: the rooster is a quick-time dodge, the dream slip arrives in the spirit wood, the dam waits for dusk, the cot rests you till dark, plot lines wait for Enter."),
    ("Which pages show the build", "The episode pages show demo v0.27 as it plays. The region pages later in the book are the earlier plan; where they differ, the episode pages are what is built."),
    ("Milestones 3 to 6 are playable", "The road and Pond Country (eps 6 to 9), the road east (10 to 12), Kindlewick (13 and 14) and beyond Kindlewick (15 and 16)."),
    ("Episodes 17 to 21 wait for you", "HIS 9 Dec: no new dungeons, havens or milestones without designing them with you first. The Undercroft, bad papers, the coast road, the port and the crossing exist only as early placeholders in the build."),
    ("Open with you", "The petals and sweepers quest (ep 4) is described as built. You want it reworked toward the family-tree mystery; that's being talked through with you before anything changes. Same for other ways to bring in the Ranger."),
]

# ---------------------------------------------------------------- rules this booklet keeps
RULES = [
    ("HIS", "Three acts, one-way doors. You can't go back to a past act's places."),
    ("HIS", "Meaning is intentional but never explicit. Nothing underneath shows in names, lines or mechanics."),
    ("HIS", "The stones are a discovery. Nobody warns him. Nobody talks about them. He finds them."),
    ("HIS", "Chores teach the hands. No 'press X' sentences. A keycap shows once, only when needed."),
    ("HIS", "The dog is a companion, never a party member. He dies on day 3, a brave shock mid-fight."),
    ("HIS", "Many small side quests, a big one here and there. Finishing them pays later: coins, tools, keepsakes."),
    ("HIS", "No nudges back to the plot. Each area runs dry, and the open road is what pulls you on."),
    ("HIS", "Each dungeon teaches one way to fight, beside its spirits' own habits."),
    ("HIS", "Day and night change who's out, what they say, and what you can do."),
    ("DRAFT", "Because you can't go back, payoffs come to you: people travel, things are carried, memory holds places."),
]

# ---------------------------------------------------------------- overview
SPINE = "A boy grows up across three one-way acts. He loses his dog, then his home, walks out into a vast land, gathers a crew of six, goes down through nine dungeons and up through seven havens. At the very bottom he meets the god he has to beat, and it is him."

ACTS = [
    dict(n=1, who="The boy", sub="Home, lost", age="about 13", line="Three slow days at Grandma's ranch, then the shock. Alone into the outlands. The Ranger, the mound, Kindlewick, the witch. The road home closes behind him.",
         havens="2", dungeons="3", crew="Ranger · Controller", enemies="spirits"),
    dict(n=2, who="The teen", sub="The big world", age="about 16", line="The big city: scale, noise, lore. The hustler. The dog comes back as a spirit. Hard truths, hard choices. The crew is stopped; he goes on alone.",
         havens="3", dungeons="3", crew="Striker · Mender", enemies="spirits + dream beasts"),
    dict(n=3, who="The young man", sub="The deep", age="about 19", line="He wakes seeing differently. Loses to the god below. Walks Act 1 again in memory. At the bottom he meets himself, made god-like, and lets that self go.",
         havens="2", dungeons="3", crew="Breaker · Trickster", enemies="spirits + dream beasts + deities"),
]

# whole-game line: (kind, label, act)  H haven (rises) · D dungeon (descends) · C crew joins · E story turn
GAME_LINE = [
    ("H", "the first haven", 1), ("D", "spirit wood", 1), ("E", "dog dies", 1), ("C", "Ranger", 1), ("D", "the mound", 1),
    ("H", "Kindlewick", 1), ("C", "Controller", 1), ("D", "the Undercroft", 1),
    ("H", "the big city", 2), ("C", "Striker", 2), ("D", "the market below", 2), ("E", "the dog returns", 2), ("H", "the fourth haven", 2), ("C", "Mender", 2),
    ("D", "the heavy rooms", 2), ("H", "the fifth haven", 2), ("D", "alone", 2),
    ("H", "the sixth haven", 3), ("D", "the mirror palace", 3), ("C", "Breaker", 3), ("D", "the memory dungeon", 3), ("C", "Trickster", 3),
    ("H", "the last haven", 3), ("D", "the bottom", 3),
]

HIDDEN_OVERVIEW = "Havens rise through seven body centres (Root, Sacral · Solar plexus, Heart, Throat · Third eye, Crown). Dungeons descend nine layers of mind (Sight, Hearing, Smell · Taste, Touch, Thinking · Ego, Storehouse, Pure awareness). Crew = six feelings (Ranger fear, Controller disgust, Striker joy, Mender sadness, Breaker anger, Trickster surprise). Outlands = land, havens = mind, dungeons = dream. The rot = the ego's hold. The ending = ego death. Never explicit."

# ---------------------------------------------------------------- combat: dungeons and families
DUNGEONS = [
    dict(n=1, act=1, place="the spirit wood", lesson="Read it, then hit it", how="Every spirit breathes open and guarded. Watch the tell, strike while it's open.", st="HIS", spirits="wisps, sprouts, antlered sheets: upset, not evil"),
    dict(n=2, act=1, place="the mound", lesson="Listen for the cue", how="Spirits you hear before you see. A sound gives away where and when they'll strike.", st="HIS", spirits="spirits in the dark that hum, drip and knock"),
    dict(n=3, act=1, place="the Undercroft", lesson="Follow the true trail", how="Fog rooms. Some trails lead on, some lure you in. The witch clears and holds space.", st="DRAFT", spirits="fog spirits that copy home comforts"),
    dict(n=4, act=2, place="the market below", lesson="Know the price", how="Power-ups on offer mid-fight. Take them now and pay later. Spend well or run dry.", st="DRAFT", spirits="first dream beasts: hungry, bargaining"),
    dict(n=5, act=2, place="the heavy rooms", lesson="Brace and hold", how="Weight and contact. Some hits must be taken and held, not dodged. The Mender keeps you up.", st="DRAFT", spirits="beasts that cling and press"),
    dict(n=6, act=2, place="alone", lesson="Trust your own read", how="Rooms rearrange and talk back. Cues lie. Only what you've learned holds.", st="DRAFT", spirits="beasts that wear the crew's faces"),
    dict(n=7, act=3, place="the mirror palace", lesson="Turn it back", how="Every attack can be returned if you time it. The god below can't be beaten yet.", st="DRAFT", spirits="the first deities"),
    dict(n=8, act=3, place="the memory dungeon", lesson="Remember", how="Old patterns from every dungeon come back, mixed. Act 1's spirits return.", st="DRAFT", spirits="all three families, remixed"),
    dict(n=9, act=3, place="the bottom", lesson="All of it, on yourself", how="Everything you learned, turned on a fighter who knows every move you know.", st="DRAFT", spirits="one: him"),
]

FAMILIES = [
    ("spirits", 1, "Act 1 leads. Upset, not evil. Calmed, never killed. Carry on into Acts 2 and 3.", "HIS"),
    ("dream beasts", 2, "Arrive in Act 2. Stranger, hungrier, made of the dream. Carry on into Act 3.", "HIS"),
    ("deities", 3, "Act 3. Vast, old, beautiful, and they know him.", "HIS"),
]

# ---------------------------------------------------------------- day and night
DAYNIGHT_RULE = "HIS: day and night must change the world, dialogue, characters, story and quests. Each region below carries a day / night line. How dangerous night is stays OPEN."
NIGHT = [
    ("A · The dream comes up", "At night the dream layer rises into the land. Things the dream slip shows by day are simply there. Spirits wander the roads, calm unless rushed. Paths drift.",
     "Stealth, patience, night-only places and people.", "eerie and beautiful"),
    ("B · Things out after dark", "The rot's creatures hunt in the open. Light matters: lamp oil, campfires, haven gates that shut at dark. Harder fights, no door to leave by.",
     "Plan a route between lights, or camp.", "tense"),
    ("C · Rest or risk", "Night is a choice. Make camp and the crew talks. Or push through the dark for a shortcut, a risk and hidden finds.",
     "A camp scene, or a risky night walk.", "warm, a road trip"),
]
NIGHT_LEAN = "Lean: A in Act 1 (the dream is new and quiet), B grows in Act 2 as the rot spreads, C runs all game. The south forest could be where Act 1's night lives."

# ---------------------------------------------------------------- crew
# crop: (file, panel) panel = A/B/C on the role board; 'ranger' = the ranger board
CREW = [
    dict(role="Ranger", who="A young veteran, about 20, hears everything, flinches at loud noise. 'Worse alone.'", joins="Act 1 · by the rain pond", look="Ranger A (v0.3)", st="HIS", crop=("ranger", None), alts=[]),
    dict(role="Controller", who="A stuck-up young witch. Furious at the cellar, the damp and him. Helps as if it was her idea.", joins="Act 1 · partway into the Undercroft", look="Blazer and Wand · an A/C mix being explored", st="HIS", crop=("controller", "A"), alts=[("controller", "C", "Take C · the mix")]),
    dict(role="Striker", who="A hustler who sells you something useless with total belief. Wrong about nearly everything; never slows down.", joins="Act 2 · the big city", look="Tracksuit and Chain direction · more variations coming", st="HIS", crop=("striker", "A"), alts=[]),
    dict(role="Mender", who="An empath shaped by their own pain. The first person who can see the spirit dog.", joins="Act 2 · the fourth haven", look="Cardigan and Satchel", st="HIS", crop=("mender", "A"), alts=[]),
    dict(role="Breaker", who="A big, loud powerlifter with the softest centre in the room. Holds the door.", joins="Act 3 · after the god below", look="Puffer and Car Door", st="HIS", crop=("breaker", "C"), alts=[]),
    dict(role="Trickster", who="A girl met in the memory dungeon. Summoner: decoys, swaps, set-ups. Personality still open.", joins="Act 3 · the memory dungeon", look="Trying the Parasol Goth look", st="OPEN", crop=("controller", "C"), alts=[]),
]
CREW_SECONDS = [("mender", "B", "Bandaged Hoodie"), ("breaker", "A", "Singlet and Plate")]
CREW_SECONDS_NOTE = "Close seconds he likes as directions (maybe extra characters later), not picks."

# ---------------------------------------------------------------- ACT 1 regions, in play order
# map: key into MAP_REGIONS in make_html.py · shots: (file key, caption)
ACT1 = [
  dict(id="r1", name="The ranch", when="Day 1", map="ranch",
       shots=[("ranch_day", "The ranch, morning (v0.14)"), ("rooster", "The yard, chores under way (v0.14)")],
       day="Day: chores, hens out, the neighbour on his porch. Dusk: a violet light past the windmill, the dog growls. Night: the house only; the porch lamp lit, the scarecrow through the window.",
       dry="By dusk every job is done and Grandma calls supper. Next morning the only new thing is the egg basket.",
       beats=[
    dict(n="1.01", tag="MAJOR", st="HIS", b="yes", ic="house", t="Morning at Grandma's", l="He wakes in the one small bed. Grandma's out in the yard. The gate won't let him out till he's seen her.", p="The porch lamp she always leaves lit."),
    dict(n="1.02", tag="MAJOR", st="HIS", b="yes", ic="fist", t="Chores before smoko", l="Feed the hens, split the last round, fill the trough. A swollen crate lid: punch. A knotty round: a held, heavy hit.", p="Hit, heavy hit and the satchel, all before any dungeon."),
    dict(n="1.03", tag="MINOR", st="HIS", b="yes", ic="eye", t="The rooster has opinions", l="He puffs up, then charges. Read the puff, step aside. Dodge once and he struts off.", p="The whole way of fighting, in one cranky bird."),
    dict(n="1.04", tag="MINOR", st="HIS", b="yes", ic="dog", t="The dog's ways", l="Fetch, then he won't let go of the stick. Beside you, ahead, off after a scent. Flops by the warm stones at dusk.", p="The stick by the kennel (day 3)."),
    dict(n="1.05", tag="MINOR", st="DRAFT", b="part", ic="paint", t="The kennel sign", l="The name over the kennel has faded. Grandma has a tin of paint. 'Go on, then.' The player names the dog.", p="His name on the grave, and the spirit in Act 2."),
    dict(n="1.06", tag="MINOR", st="DRAFT", b="yes", ic="jar", t="Jam next door", l="A jar of plum jam to the neighbour, past the scarecrow. 'Be home before the light goes.'", p="The neighbour: a face that changes each day."),
    dict(n="1.07", tag="SIDE", st="DRAFT", b="yes", ic="coin", t="The neighbour's hen", l="His hen is out again, in the reeds by the washed-out bridge. Carry her back. She complains the whole way.", p="First coins. The bridge (a shortcut, later)."),
    dict(n="1.08", tag="MAJOR", st="DRAFT", b="yes", ic="spark", t="A light at dusk", l="Walking home, the dog goes stiff. Past the windmill, a violet light in the trees. Then nothing. 'Supper, love!'", p="The light over the old road (day 2)."),
    dict(n="1.09", tag="MINOR", st="DRAFT", b="part", ic="moon", t="Supper and bed", l="She talks about tomatoes and the neighbour's eggs. Grandpa's chair. His hat on the scarecrow. Sleep ends the day.", p="Grandpa is gone, but everywhere in small things."),
       ],
       web=dict(title="The home paddocks", note="Met in any order across days 1 to 3. Nothing here is needed to move on.",
         nodes=[("a",0,0,"p","Grandma: 'take the jam next door'"),("b",1,0,"p","The neighbour: 'that hen's out again'"),("c",2,0,"x","A hen in the reeds by the washed-out bridge"),("d",3,0,"r","First coins: dog biscuits at the haven"),
                ("e",0,1,"x","The kennel sign, faded past reading"),("f",1,1,"r","Paint from the shed: the dog gets a name"),("k",2,1,"k","Planks only half there at the bridge"),("l",3,1,"r","A dream-only shortcut, later"),
                ("g",0,2,"x","The scarecrow in an old hat"),("h",1,2,"k","'That was your grandpa's hat.'"),("i",2,2,"x","Stones in the back paddock: BESS. A GOOD MARE."),("j",3,2,"x","A tin soldier in the hedge, one arm worn"),
                ("m",4,3,"m","Day 2: eggs to the haven")],
         edges=[("a","b","on the way"),("b","c","asks"),("c","d","coins"),("e","f","Grandma has paint"),("c","k","you notice"),("k","l","with the dream slip"),("g","h","knock the hat off"),("h","i","'he buried Bess himself'"),("d","m","spend in town"),("l","m",""),("h","e","'he painted the first sign'")])),

  dict(id="r2", name="The haven road", when="Day 2", map="haven",
       shots=[("haven_arrive", "Arriving at the first haven (v0.13)"), ("haven_gate", "The haven gate (v0.16)")],
       day="Day: post rider, beekeeper, drover, market open. Gold hour: lanterns on Lantern Lane. Night: haven gates shut (a guard line); the well fork gets quiet and the well answers louder.",
       dry="The grocer has her eggs, the lookout's been climbed, the cabin's empty. Every road leads back to the crossroads, and something bright is bobbing there.",
       beats=[
    dict(n="1.10", tag="MAJOR", st="HIS", b="yes", ic="egg", t="Eggs to the haven", l="'Take the dog. He knows that road better than you do. And tell the grocer her tomatoes beat mine.'", p="The tomato joke, paid by the grocer."),
    dict(n="1.11", tag="MINOR", st="DRAFT", b="yes", ic="dog", t="The dog leads", l="He runs ahead and waits at the turns, looking back. The drover: 'Your gran's dog's a good worker.'", p="He knows the way. Later, without him, you won't."),
    dict(n="1.12", tag="SIDE", st="DRAFT", b="yes", ic="letter", t="The post rider's letter", l="He can't get his bike up the cabin trail. 'Nobody's home. Never is.' In the box: another letter, same hand. They pile up.", p="The empty cabin. Fixes the two-letter mix-up."),
    dict(n="1.13", tag="SIDE", st="DRAFT", b="yes", ic="eye", t="The beekeeper's smoker", l="She left it up the lookout. From the bench: the whole country, the haven roofs, smoke over the south forest.", p="The view east. A jar of honey for Grandma."),
    dict(n="1.14", tag="MAJOR", st="HIS", b="yes", ic="gate", t="The first haven", l="Walls, a gate, 'You're the egg lad.' The grocer laughs at the tomato line. A plum for the walk home, one for the dog. The hall is shut.", p="The hall opens after the stones."),
       ],
       web=dict(title="The haven road and the first haven", note="Each thread can start anywhere. Pieces make sense of each other in whatever order you find them.",
         nodes=[("a",0,0,"p","The post rider: 'nobody's home'"),("b",1,0,"x","The empty cabin: two cups, a stopped clock"),("c",2,0,"x","On the step: the corner of a photo"),("d",3,0,"k","The hall's photo wall fits it (after the stones)"),
                ("e",0,1,"p","The beekeeper: 'left my smoker up the lookout'"),("f",1,1,"x","The lookout: the smoker, and a cairn to add to"),("g",2,1,"k","Smoke rising over the south forest"),("h",3,1,"r","Bring the smoker down: honey for Grandma"),
                ("i",0,2,"x","The well fork: drop a pebble"),("j",1,2,"k","Drop three: a plink comes back up"),("n",2,2,"x","A frog sits on a coin"),("o",3,2,"r","Come back later: the frog's moved"),
                ("p",0,3,"p","The library: a book nobody borrows"),("q",1,3,"k","'The old road east was the coach road'"),("m",3,3,"m","The crossroads: a light over the old road")],
         edges=[("a","b","carry the letter"),("b","c","look down"),("c","d","later"),("e","f","climb"),("f","g","look south"),("g","h","then"),("i","j","keep asking"),("n","o","patience"),("p","q","read"),("q","m","points east"),("g","m",""),("e","b","'nobody's lived there for years'")])),

  dict(id="r3", name="The old stones", when="Day 2, late", map="stones",
       shots=[("stones", "The old stones (v0.13)"), ("spiritwood", "The spirit wood: read it, then hit it (v0.13)")],
       day="Day: the woodcutter's bowl out for the dog, birds, the stones trail plain and grown over. Night: the clearing glows faintly; the dream is closest here.",
       dry="Once the stones are open and the wood is calm, the woods have told you what they know. The hall in the haven has opened, and Grandma's waiting.",
       beats=[
    dict(n="1.15", tag="MAJOR", st="HIS", b="yes", ic="dog", t="The dog bolts", l="At the crossroads, something small and bright bobs over the old road. The dog's off. You go because he went.", p="The old road: a real road once."),
    dict(n="1.16", tag="MAJOR", st="HIS", b="yes", ic="stone", t="Stumbling on the stones", l="A ring of old stones nobody mentions any more. The dog's at the big one. Your hand goes flat on it: cold, then not. The mark breaks under your palm. You don't pull away straight off.", p="The thing he'll lie about tonight."),
    dict(n="1.17", tag="MAJOR", st="HIS", b="yes", ic="down", t="The spirit wood", l="The ground opens. The dog's already halfway down. He looks a long moment, then goes in. Spirits, upset, not evil. Read the tell, hit while it's open, calm all three.", p="Read it, then hit it. The dream slip."),
    dict(n="1.18", tag="MINOR", st="OPEN", b="part", ic="photo", t="The hall opens", l="Back at the haven, the hall doors are open: a long wall of old photos of outland families. Nobody explains them.", p="See open question: when Grandma's photo is recognised."),
    dict(n="1.19", tag="MINOR", st="DRAFT", b="yes", ic="moon", t="Nothing, is it", l="'Burrs to the knees. He's favouring that back leg. What've you two been into?' 'Nothing.' 'Mm. Nothing, is it.'", p="His first lie. The sore leg."),
       ],
       web=dict(title="The east woods", note="The stones trail itself is forgotten: grown over, no ribbons, no flowers, no warning cairns. The woods around it are lived in.",
         nodes=[("a",0,0,"p","The woodcutter: a bowl of water out for the dog"),("b",1,0,"k","After day 3: the bowl is put away"),("c",2,0,"p","The birder: 'we picnicked out east, once'"),("d",3,0,"k","Then the track grew over: forgotten"),
                ("e",0,1,"x","The signpost's fourth arm, propped on the post"),("f",1,1,"k","Put it back: it points down a grown-over track"),("g",2,1,"x","A stump of old coins by the woodcutter's road"),("h",3,1,"k","Take one: next visit, the coins are fewer"),
                ("i",0,2,"x","A brass bell behind a rock rings once, unshaken"),("j",1,2,"k","It rings once more, much later"),("n",2,2,"x","A bread box on a post: 'back by spring'"),
                ("m",4,3,"m","The stones, then home late")],
         edges=[("a","b","later"),("c","d","listen"),("e","f","fix it"),("f","m","walk it"),("g","h","take one"),("i","j","Act 2"),("d","m",""),("c","f","the same track")])),

  dict(id="r4", name="The dam", when="Day 3", map="ranch",
       shots=[("dam", "The swimming hole by the ranch (v0.16)"), ("ranch_night", "The ranch at night (v0.15)")],
       day="Day: a long, free morning; the sun moves on its own while you play. Late afternoon: the windmill stops. Night: the empty house, the porch lamp lit, a voice in the dark.",
       dry="The house is empty and the quest line says only 'find Grandma'. Nothing in the house answers. The old gate up the east trail is open.",
       beats=[
    dict(n="1.20", tag="MINOR", st="DRAFT", b="part", ic="sun", t="No errands today", l="'Take him down the dam for a swim. He's earned it, the old bugger. Back for tea. I'm doing a roast.' A proper bed for him before winter.", p="The roast. The bed for winter."),
    dict(n="1.20a", tag="MINOR", st="DRAFT", b="no", ic="windmill", t="The long way down", l="The windmill says 'g'day' first go, for once. The dog digs up the day 1 stick by the kennel and carries it all the way.", p="So its silence later is felt."),
    dict(n="1.21", tag="MINOR", st="DRAFT", b="yes", ic="drop", t="Stick, splash, dog", l="He's in before you finish the sentence. Shakes off all over you. On purpose. Throw again. And again.", p="Pure happiness, on the record."),
    dict(n="1.21a", tag="MINOR", st="DRAFT", b="no", ic="dog", t="Head on your boot", l="Sit on the bank. He lies down beside you, head on your boot, favouring the back leg. No words. The light goes gold.", p="The fight waits for this: sitting, or 4 to 6 throws and about 3 minutes."),
    dict(n="1.22", tag="MAJOR", st="HIS", b="yes", ic="fist", t="When things get crazy", l="The windmill stops. The water goes flat as glass. Spirits come up, then too many. The dog goes straight at the big one. A flash. He doesn't get up.", p="The sore leg: he ran on it anyway."),
    dict(n="1.23", tag="MAJOR", st="HIS", b="yes", ic="grave", t="You carried him home", l="Black card: 'You carried him home.' A small mound by his kennel. His collar on a stick. Enter: 'Good boy.'", p="The collar. The stick he wouldn't let go of."),
    dict(n="1.24", tag="MAJOR", st="OPEN", b="yes", ic="house", t="The empty house", l="The porch lamp lit. Her shawl on the hook, boots by the door, the kettle cold. The roast on the bench, prepped, never put in.", p="Where did she go? Never answered here."),
    dict(n="1.25", tag="MAJOR", st="HIS", b="yes", ic="moon", t="Still awake?", l="In the dark: '...still awake?' Then: 'Past the old gate, the water is very still.' Morning. Still empty.", p="The friendly voice. It knows where to send him."),
    dict(n="1.26", tag="MINOR", st="DRAFT", b="no", ic="bag", t="What to take", l="One thing from home: Grandma's shawl, Grandpa's hat, or the collar off the stick. No meter, no reward shown.", p="It turns up again: Act 2 or the memory dungeon."),
       ],
       web=dict(title="The ranch, after", note="The same places as day 1, changed. Nothing is pointed at; it's there if you walk past.",
         nodes=[("a",0,0,"x","The windmill: 'g'day', first go"),("b",1,0,"k","It stops before the fight"),("c",2,0,"k","After: it never quite says it again"),
                ("d",0,1,"x","The stick by the kennel"),("e",1,1,"x","He carries it to the dam"),("f",2,1,"x","The grave: his collar on a stick"),("g",3,1,"r","Take the collar (or the shawl, or the hat)"),
                ("h",0,2,"x","BESS. A GOOD MARE."),("i",1,2,"k","Before: sweet. After: not."),("j",2,2,"p","The neighbour leaves eggs and doesn't knock"),
                ("m",4,3,"m","The old gate is open")],
         edges=[("a","b","day 3"),("b","c","after"),("d","e","day 3"),("e","f","after"),("f","g","choose"),("h","i","walk past again"),("g","m","carried"),("h","f","two graves now")])),

  dict(id="r5", name="The road, alone", when="After day 3", map="road", split=4,
       shots=[("old_gate", "The old gate and the wire fence (v0.16)"), ("crossroads_night", "The crossroads at night (v0.16)")],
       day="Day: travellers, the wary farmer, the kid on the rock. Night: the woodcutter's camp is lit; the road is the same and quieter. The first camp with the Ranger.",
       dry="Everyone's answer about Grandma is kind and no help. The haven has nothing new. Past the old gate, the land opens and someone is sitting by a pond.",
       beats=[
    dict(n="1.27", tag="MAJOR", st="DRAFT", b="no", ic="talk", t="Has anyone seen her?", l="The guards haven't. The grocer still has the plum jar set aside for her. Everyone has a different small answer.", p="The plum jar, carried (Act 3)."),
    dict(n="1.28", tag="MINOR", st="DRAFT", b="yes", ic="road", t="The road, alone", l="Same roads, no dog running ahead. Travellers to the coast: a week, or a fortnight. 'There's a man by the pond. He doesn't talk.'", p="The Ranger. The lost ewes."),
    dict(n="1.29", tag="MINOR", st="DRAFT", b="no", ic="bowl", t="The woodcutter's bowl", l="'Where's your mate?' The boy doesn't answer. Next time, the bowl is put away.", p="Only seen if you walked this way before."),
    dict(n="1.30", tag="MAJOR", st="DRAFT", b="yes", ic="gate", t="The old gate", l="Wired shut for years. Now it hangs open. 'Wasn't me. Wasn't anyone, apparently.' A brass anchor button at its foot.", p="The button: whose coat? (the mound)"),
    dict(n="1.31", tag="MAJOR", st="HIS", b="yes", ic="bow", t="The man by the pond", l="'Easy. I heard you coming a mile off.' 'Me too, for a while now. Since the outpost.' 'I'll walk with you. It's just... worse alone.'", p="The first of the crew. 'Since the outpost.'"),
    dict(n="1.32", tag="MINOR", st="HIS", b="yes", ic="bolt", t="He flinches", l="Loud sounds stop him dead. '...Sorry. Loud.' In fights he staggers, then recovers. You learn to cover him.", p="The boy grows brave by looking after him."),
    dict(n="1.33", tag="SIDE", st="DRAFT", b="no", ic="fire", t="Camp by the pond", l="A small fire. He keeps watch and won't sleep. Ask about the outpost: he talks about the food instead.", p="A new exchange at every camp."),
       ],
       web=dict(title="The road after, and the pond country", note="People notice him differently now. Each of them knows one piece.",
         nodes=[("a",0,0,"p","A kid on a rock: 'a man by the pond'"),("b",1,0,"k","'If you see a blue-tongue, that's Gerald'"),("c",2,0,"x","Gerald, out there somewhere: say hi"),("d",3,0,"k","Gerald turns up in the city (Act 2)"),
                ("e",0,1,"p","The wary farmer: three ewes gone"),("f",1,1,"k","'Not to anything I can find'"),("g",2,1,"k","The grey orchard (the outskirts)"),
                ("h",0,2,"p","A haven local at the photo wall"),("i",1,2,"k","'That's your gran, that one.' (OPEN)"),("j",2,2,"p","The grocer: the plum jar set aside"),("o",3,2,"r","Carry the jar"),
                ("n",0,3,"x","The old gate: a brass anchor button"),("q",1,3,"k","A coat missing a button, at the mound"),("m",3,3,"m","The man by the pond")],
         edges=[("a","b","keep talking"),("b","c","look"),("c","d","later"),("e","f","ask"),("f","g","later"),("h","i","stand with her"),("j","o","take it"),("n","q","later"),("a","m","walk on"),("q","m","")])),

  dict(id="r6", name="The mound", when="With the Ranger", map="mound",
       shots=[("outlands_night", "The deep outlands at night (v0.14); the mound itself is not built yet"), ("ranger_sprite", "The Ranger, v0.3 board")],
       day="Day: the shack keeper trims the mound's lanterns; bowls at the door. Night and after rain: a lantern light shows under the rain pond. The Ranger won't sleep.",
       dry="The mound is quiet, the keeper's said her piece, the pond has shown its light. East, a radio somewhere is playing music.",
       beats=[
    dict(n="1.34", tag="MAJOR", st="HIS", b="yes", ic="note", t="The humming mound", l="Spirals by the door, bowls and flowers left by people who never go in. 'That mound's hummed since my nan's day.' Spirits you hear before you see.", p="Listen for the cue. The Ranger hears them first."),
    dict(n="1.35", tag="MINOR", st="DRAFT", b="yes", ic="key", t="The bell and the key", l="A drip hall, three ways. Follow the dripping. Far north, a bell on a beam; its rope holds the key to the iron door.", p="Following a sound is a way through."),
    dict(n="1.36", tag="MINOR", st="DRAFT", b="yes", ic="whistle", t="The carved whistle", l="Behind a crack you only see half-asleep: a carved whistle, a tiny dog on one side. You blow it. Nothing you can hear. You keep it.", p="Calls the spirit dog home in Act 2."),
    dict(n="1.37", tag="MAJOR", st="DRAFT", b="yes", ic="door", t="Thought it'd be worse up close", l="A low note from a still pool. The Ranger white-knuckled in the doorway. At the edge: nothing. '...Huh. Thought it'd be worse up close.' 'Me too.'", p="Far down in the pool, a door. Not yet."),
       ],
       web=dict(title="Round the mound and the rain pond", note="Lifts the mound off the border: one person who changes, one thing that only shows at night.",
         nodes=[("a",0,0,"p","The shack keeper trims the lanterns"),("b",1,0,"k","Her late husband's coat, missing a button"),("c",2,0,"r","Give her the anchor button: lamp oil, a lantern"),
                ("d",0,1,"x","Bowls at the door, nobody goes in"),("e",1,1,"p","After: 'Quiet as anything now. I don't like it.'"),
                ("f",0,2,"x","The rain pond, after rain, at night"),("g",1,2,"k","A lantern light under the water"),("h",2,2,"k","The door in the pool (much later)"),
                ("i",3,1,"x","A crack you only see half-asleep"),("j",3,2,"r","The carved whistle (Act 2)"),
                ("m",4,3,"m","East: music on a broken-down radio")],
         edges=[("a","b","talk again"),("b","c","the button"),("d","e","clear the mound"),("f","g","wait"),("g","h",""),("i","j","dream slip"),("c","m",""),("e","m",""),("e","f","'the pond's lit up again'")])),

  dict(id="r7", name="The long road east", when="Towards Kindlewick", map="east",
       shots=[("eastroad", "The road east (v0.15)"), ("poplar", "The poplar mile (v0.15)")],
       day="Day: the surveyor on the road, the roadhouse open, swing on the last poplar. Gold hour: orchard light. Night: the ute's radio is louder; the roadhouse is the only light for miles.",
       dry="The surveyor's measured, the tree's traded, the roadhouse cook has told her story. Over the next hill: bells, and lanterns in the orchards.",
       beats=[
    dict(n="1.38", tag="MINOR", st="DRAFT", b="part", ic="road", t="The long road east", l="East from the pond, a long way. Orchard country, a river crossing, landmarks every half-minute or so.", p="Distance. The world opening."),
    dict(n="1.38a", tag="MINOR", st="DRAFT", b="no", ic="radio", t="The ute radio", l="A broken-down ute in a paddock. Its radio plays dance music from somewhere under the ground. Nobody can turn it off.", p="The Undercroft's lost music."),
    dict(n="1.38b", tag="SIDE", st="DRAFT", b="no", ic="wheel", t="The surveyor", l="A measuring wheel, a notebook. 'It was four miles last spring. It's five now. Don't tell anyone.'", p="On every long road, every act."),
    dict(n="1.38c", tag="SIDE", st="DRAFT", b="no", ic="tree", t="The lost-property tree", l="Hung with lost things: a glove, keys, a trumpet. Take one, leave one.", p="What you leave turns up in Kindlewick."),
    dict(n="1.38d", tag="MINOR", st="DRAFT", b="no", ic="fire", t="The halfway roadhouse", l="One cook, one room, one bed. The Ranger says something here he'd never say on the road.", p="The second camp. Rest and save."),
       ],
       web=dict(title="The long road east", note="Fills the longest walk in Act 1: three written beats plus one person or changing thing per landmark.",
         nodes=[("a",0,0,"p","The surveyor: the road's longer"),("b",1,0,"x","The heath ruin's visitors' book"),("c",2,0,"k","Last entry: 'roads longer this year'"),
                ("d",0,1,"x","The ute radio, playing from underground"),("e",1,1,"x","A record with no label (Kindlewick)"),("f",2,1,"k","Same tune: it's from under the square"),
                ("g",0,2,"x","The lost-property tree: leave something"),("h",1,2,"k","Someone in Kindlewick has it now"),("i",2,2,"x","The ford: one stepping stone wobbles"),("j",3,2,"k","The count changes day to day"),
                ("n",0,3,"x","The poplar mile: a swing, the rope new"),("o",1,3,"p","The roadhouse cook: whose swing it is"),("m",3,3,"m","Kindlewick's bells over the hill")],
         edges=[("b","c","read"),("d","e","later"),("e","f","play it"),("g","h","later"),("i","j","come back"),("n","o","ask"),("o","m",""),("f","m",""),("a","b","she signed it too")])),

  dict(id="r8", name="Kindlewick", when="The second haven", map="kindlewick",
       shots=[("kw_square", "Kindlewick, the Old Square (v0.15)"), ("kw_night", "The square at night (v0.15)")],
       day="Day: bakery, record shop, people with jobs. Night: the bells; music in the pub; the cat on the roofs only shows after dark. The Undercroft grille is up one morning.",
       dry="Once the music is back, the town has nothing left to ask of you. Next morning, out past the orchards, something's wrong.",
       beats=[
    dict(n="1.39", tag="MAJOR", st="HIS", b="yes", ic="lamp", t="Kindlewick", l="A lantern town in the orchards. 'State your business. ...Any business.' 'The Undercroft's shut. Grille's been down since spring.'", p="The busker: 'There used to be music every night.'"),
    dict(n="1.40", tag="MINOR", st="DRAFT", b="no", ic="bell", t="The bells", l="First night, the bells ring and the Ranger goes to pieces. The boy finds him on the wall and just sits with him.", p="Paid back in the city, Act 2."),
    dict(n="1.41", tag="SIDE", st="DRAFT", b="part", ic="bed", t="Always a bed", l="An old woman in cottage row: 'There's always a bed here, if you need one.' She asks his name and goes quiet.", p="Points nowhere yet. Not a Grandma clue."),
    dict(n="1.42", tag="MAJOR", st="OPEN", b="no", ic="down", t="Under the square", l="The grille is up and nobody owns to it. Old cider cellars, a dance hall gone quiet. A scent comes up: sweet, then rotten. Toast, wet dog.", p="Follow the true trail. Some trails lie."),
    dict(n="1.43", tag="MAJOR", st="HIS", b="no", ic="wand", t="The witch on the stairs", l="Far too well-dressed for a cellar. Furious at the damp, the stink and him. Won't say she's stuck. Helps, as if it was her idea.", p="Her reason (open). The Ranger's scared of her."),
    dict(n="1.44", tag="MAJOR", st="DRAFT", b="no", ic="note", t="The low note comes back", l="Music comes up through the floor of the square for the first time since spring. The town dances. The witch refuses to. Her foot taps.", p="You can change a place by going under it."),
       ],
       web=dict(title="Kindlewick", note="A town with its own customs. Most threads close when the music comes back.",
         nodes=[("a",0,0,"p","The busker: 'music every night, down there'"),("b",1,0,"x","The record shop: a record with no label"),("c",2,0,"k","The ute's tune"),
                ("d",0,1,"p","The captain: 'the bells get everybody'"),("e",1,1,"x","The bells, the wall, the Ranger"),
                ("f",0,2,"x","A cat on the roofs nobody can find"),("g",1,2,"r","After the music: she comes down to you"),
                ("h",2,1,"x","Your lost-property thing, in a stranger's hands"),("i",3,1,"x","A second pot note, same writing"),
                ("j",2,2,"p","The old woman: a bed, a meal"),("k",3,2,"r","Rest and save, any night"),
                ("m",4,3,"m","The grille is up: the Undercroft")],
         edges=[("a","b","ask around"),("b","c","play it"),("d","e","night"),("f","g","later"),("j","k",""),("c","m",""),("a","m",""),("j","h","'Ask the baker's boy'")])),

  dict(id="r9", name="The outskirts", when="The door closes", map="outskirts",
       shots=[("orchard_gold", "Orchard country at gold hour (v0.15); the grey edge is not built yet"), ("orchard_night", "The orchards at night (v0.15)")],
       day="Day: the grey row plain in daylight; the orchardist at work. Night: the grey edge gives off a faint light, and the road west looks longer.",
       dry="The road west is grey and the travellers have turned back. Everyone who still travels is heading one way: the city.",
       beats=[
    dict(n="1.45", tag="MAJOR", st="DRAFT", b="no", ic="tree", t="The orchard goes grey", l="Next morning a whole row has gone grey overnight. The fruit falls apart in your hand. The orchardist just stands there.", p="The lost ewes. The rot, plainly, by day."),
    dict(n="1.45a", tag="MINOR", st="DRAFT", b="no", ic="drop", t="Someone has to stay", l="She asks you to walk the grey edge with her. She's staying: 'Someone has to water the ones that are left.'", p="A person who stays, so this is a place."),
    dict(n="1.46", tag="MINOR", st="DRAFT", b="no", ic="road", t="Turned back", l="The two travellers, back from the coast road. It's gone, or it goes on forever. They can't agree which. They're off to the city.", p="The city (Act 2), the coast (Act 3)."),
    dict(n="1.47", tag="MAJOR", st="OPEN", b="no", ic="letter", t="The door closes", l="Why he takes the long road to the city. How it happens is his call: see open questions.", p="Act 1 ends on the walk out."),
       ],
       web=dict(title="The outskirts", note="Was three beats and no ground. Now: the grey edge to walk, one person who stays, one who keeps trying.",
         nodes=[("a",0,0,"p","The orchardist at the grey row"),("b",1,0,"x","Walk the grey edge with her"),("c",2,0,"p","She stays to water the rest"),
                ("d",0,1,"p","A fence-mender who keeps fixing one fence"),("e",1,1,"k","The grey keeps reaching it"),("f",2,1,"r","Help: a tool for the road"),
                ("g",0,2,"p","The travellers, turned back"),("h",1,2,"k","'Heading for the city'"),
                ("i",2,2,"x","LOST: one goat, answers to 'Oi'"),("j",3,2,"k","Always just leaving"),
                ("m",4,3,"m","The long road to the city")],
         edges=[("a","b","ask"),("b","c",""),("d","e","watch"),("e","f","help"),("g","h","talk"),("i","j","look"),("h","m",""),("c","m","")])),

  dict(id="r10", name="The south forest", when="Any time in Act 1", map="south",
       shots=[("woods", "The long road through the woods (v0.16); the south forest is not built"), ("woodcutter_night", "The woods at night (v0.15)")],
       day="Day: smoke from the fire tower, the charcoal burner at work. Night: the old stock route wakes; pale cattle that make no sound.",
       dry="Once you've followed the drover and climbed the tower, the forest has nothing more for now. Its edges lead back to the road home.",
       beats=[
    dict(n="1.SF1", tag="SIDE", st="DRAFT", b="no", ic="tower", t="The fire tower", l="Seen from the lookout as a thread of smoke. The keeper watches for something, but not fire. She won't say what.", p="A mystery before it's content."),
    dict(n="1.SF2", tag="SIDE", st="DRAFT", b="no", ic="fire", t="The charcoal burner", l="A camp deep in. 'The creek starts in here, you know. Your dam's water comes from under these trees.'", p="Ties the forest to the dam."),
    dict(n="1.SF3", tag="SIDE", st="DRAFT", b="no", ic="moon", t="The night drover", l="After dark on the old stock route: a drover with pale cattle that make no sound. He tips his hat, never speaks. Follow at a distance.", p="A spring that isn't there by day."),
       ],
       web=dict(title="The south forest", note="DRAFT, waiting on his call about what this forest is for (open question).",
         nodes=[("a",0,0,"x","From the lookout: smoke over the forest"),("b",1,0,"x","The fire tower"),("c",2,0,"p","The keeper watches for something"),
                ("d",0,1,"x","A fence line that goes into the trees"),("e",1,1,"x","The old stock route"),("f",2,1,"p","Night: the drover and his pale cattle"),("g",3,1,"r","A spring that isn't there by day"),
                ("h",0,2,"p","The charcoal burner"),("i",1,2,"k","'The creek starts in here'"),
                ("m",4,3,"m","Back to the road home")],
         edges=[("a","b","walk to it"),("b","c","climb"),("d","e","follow"),("e","f","after dark"),("f","g","follow, at a distance"),("h","i","talk"),("g","m",""),("c","m","")])),
]

# ---------------------------------------------------------------- ACT 2 and 3 (major beats only)
ACT2 = dict(parts=[
  dict(name="The big city", shots=[("scene_haven", "Early style art: a haven corner (not a story place yet)")], beats=[
    dict(n="2.01", tag="MAJOR", st="HIS", b="no", ic="city", t="The big city", l="Older now. Walls you can't see the end of, trams, crowds, spirits in the traffic and nobody blinks. The Ranger hates the noise. The witch loves the shops.", p="Scale. He's small again."),
    dict(n="2.02", tag="MAJOR", st="HIS", b="no", ic="chain", t="The hustler", l="Sells them something useless with total belief. Sure the boy is his big break. He joins.", p="One of his schemes, late on, actually works."),
    dict(n="2.03", tag="MAJOR", st="DRAFT", b="no", ic="list", t="The list of the gone", l="A city custom: names read out at a set hour, a wall people lay a hand on as they pass, a clerk who's kept it forty years. The cabin's owner is on it. Grandma isn't.", p="Not a cover-up: the city has made losing people ordinary."),
    dict(n="2.04", tag="MINOR", st="HIS", b="no", ic="eye", t="A stranger in the crowd", l="A stranger says one true thing in passing and is gone. Later, the same eyes in someone else. He doesn't trust it.", p="The guide, in moments, all act."),
    dict(n="2.05", tag="MAJOR", st="HIS", b="no", ic="coin", t="The market below", l="Everything delicious, everything costs more than it says. Dream beasts arrive. Take power now, pay later.", p="Know the price. The hustler's proving ground."),
    dict(n="2.06", tag="MAJOR", st="HIS", b="no", ic="road", t="The long outlands", l="The most open stretch in the game. The surveyor again. Gerald, somehow. The travellers' food stall.", p="Old faces have travelled too."),
  ]),
  dict(name="The fourth haven and the fall", shots=[("scene_dungeon", "Early style art: a shallow dungeon (not a story place yet)")], beats=[
    dict(n="2.07", tag="MAJOR", st="HIS", b="no", ic="whistle", t="The whistle", l="The brass bell rings once more, unshaken. He blows the whistle. Nothing. Then, far off, a bark. The dog comes back, a spirit, and still knows him.", p="Pays the whistle, the name, the collar."),
    dict(n="2.08", tag="MAJOR", st="HIS", b="no", ic="satchel", t="The Mender", l="Someone who can see the spirit dog when nobody else can. Shaped by their own pain; doesn't want anyone else to feel it.", p="Being understood."),
    dict(n="2.09", tag="MAJOR", st="HIS", b="no", ic="fist", t="The heavy rooms", l="Weight and contact. Some things heal you, some burn. Brace and hold.", p="The Mender's own hurt, glimpsed."),
    dict(n="2.10", tag="MAJOR", st="DRAFT", b="no", ic="talk", t="The haven of hard truths", l="People say exactly what they mean. He has to say what he did at the stones, out loud. Stay and belong, or go further down.", p="The act's biggest choice."),
    dict(n="2.11", tag="MAJOR", st="OPEN", b="no", ic="q", t="Something breaks", l="Something big happens to the crew before the last dungeon of the act. What it is, is open.", p="Why he goes on alone."),
    dict(n="2.12", tag="MAJOR", st="HIS", b="no", ic="down", t="Only he goes on", l="Partway in, only he can continue. Rooms rearrange, doubts talk back. The stranger, plainly: the friendly voice was never his friend.", p="Act 2's one-way door."),
  ]),
], minors=[
    "The Ranger hears the city all night. This time the boy knows what to do (pays the bells).",
    "The witch is recognised by people she'd rather not see.",
    "Gerald in a city fountain. No explanation.",
    "The travellers, still arguing a week or a fortnight, running a food stall.",
    "The surveyor's office: maps of the same road, none agreeing.",
    "A third pot note, same writing.",
    "The cabin's letter writer, met by chance, still waiting for an answer.",
])

ACT2_WEB = dict(title="The big city (Act 2, early draft)", note="Many small threads, one big one: the list. Each feeds the others in any order.",
  nodes=[("a",0,0,"p","The travellers' food stall"),("b",1,0,"k","'We met a man who writes to an empty cabin'"),("c",2,0,"p","The letter writer, still waiting"),("d",3,0,"k","The name on the list"),
         ("e",0,1,"x","Gerald in a fountain"),("f",1,1,"p","A fountain keeper: 'he's always been there'"),
         ("g",0,2,"p","The surveyor's office"),("h",1,2,"k","Maps of the same road, none agreeing"),("i",2,2,"x","The hustler's scheme #4"),("j",3,2,"r","It accidentally works: coins, a shop discount"),
         ("k",2,1,"x","The wall of names at the set hour"),("l",3,1,"p","The clerk, forty years at it"),
         ("m",4,3,"m","The market below")],
  edges=[("a","b","talk"),("b","c","find him"),("c","d","he asks you to look"),("k","l","stay till the hour"),("l","d",""),("e","f","ask"),("g","h","look"),("i","j","help"),("d","m",""),("j","m","")])

ACT3 = dict(parts=[
  dict(name="Waking, and the god below", shots=[("hero_close", "The boy, v0.4. Older looks for Acts 2 and 3 to come.")], beats=[
    dict(n="3.01", tag="MAJOR", st="HIS", b="no", ic="eye", t="Waking changed", l="A young man now. The same world, seen differently. Things he walked past are full of meaning; people he trusted look smaller.", p="The dream slip goes further."),
    dict(n="3.02", tag="MAJOR", st="HIS", b="no", ic="mirror", t="The god below", l="A palace of mirrors. A vast, god-like figure, beautiful, and it knows him. He can't win. Thrown back up.", p="Turn it back. The face he'll know at the end."),
    dict(n="3.03", tag="MAJOR", st="HIS", b="no", ic="door", t="The Breaker", l="A big, loud powerlifter who turns out to be the softest in the room. Joins right after the defeat, to hold the door.", p="Brace for him."),
    dict(n="3.04", tag="MAJOR", st="DRAFT", b="no", ic="house", t="Where the old days are kept", l="He walks Act 1 again, changed: the ranch, the cairn with his stone near the top, the dam flat as glass. Where the rot starts.", p="The shawl, the hat, the collar, the plum jar."),
  ]),
  dict(name="The memory dungeon, and the bottom", shots=[("haven_night_art", "Early style art: a haven corner at night")], beats=[
    dict(n="3.05", tag="MAJOR", st="OPEN", b="no", ic="parasol", t="The Trickster", l="A girl who shouldn't be in the memory dungeon. Summoner: decoys, swaps, set-ups. Personality open.", p="(open)"),
    dict(n="3.06", tag="MAJOR", st="DRAFT", b="no", ic="fire", t="The last haven", l="The highest, quietest haven. The crew's last night together. Each says what they couldn't in Act 1.", p="The Ranger goes first through a door, for once."),
    dict(n="3.07", tag="MAJOR", st="HIS", b="no", ic="door", t="Alone at the bottom", l="The door he saw in the still pool as a boy, from the other side. The god turns round, and it's him. He beats it. It dies.", p="Pays the pool, the voice, 'read it'."),
    dict(n="3.08", tag="MAJOR", st="OPEN", b="no", ic="lamp", t="After", l="He comes up. The land is different. Whether it ends at the ranch with the porch lamp lit is open.", p="The lamp, the surveyor, the coast."),
  ]),
], minors=[
    "The surveyor's numbers come out right again. She doesn't know why. She's delighted.",
    "The kid from the trail rock, grown up, with an elderly Gerald.",
    "The travellers at the coast at last. It was a fortnight. Or a week.",
    "Oi the goat, found at last, in the last place you'd look.",
    "The witch dances, once, when she thinks nobody sees.",
])

# ---------------------------------------------------------------- threads and payoffs  (full circle?, set up, at, pays off, at)
THREADS = [
    (1, "The porch lamp she always leaves lit", "1.01", "Lit in the empty house; lit again at the end?", "1.24 → 3.08"),
    (1, "The carved whistle", "1.36", "Calls the spirit dog home", "2.07"),
    (1, "The dog's name on the kennel", "1.05", "The grave; the spirit answers to it", "1.23 → 2.07"),
    (0, "The sore back leg", "1.19", "He runs on it anyway", "1.22"),
    (0, "The violet light, the bolting dog", "1.08 → 1.15", "Stumbling on the stones", "1.16"),
    (1, "'...still awake?'", "1.25", "The wrong guide; then the god below", "2.12 → 3.07"),
    (1, "Read it, then hit it", "1.03 → 1.17", "Turned on himself", "3.07"),
    (1, "The door in the still pool: 'Not yet.'", "1.37", "Opens at the bottom", "3.07"),
    (1, "The Ranger: 'worse alone', the bells", "1.31 → 1.40", "The boy helps in the city; Ranger goes first", "Act 2 → 3.06"),
    (0, "The ute radio, the busker's lament", "1.38a → 1.39", "The music comes back", "1.44"),
    (1, "The cabin: letters piling up, the photo corner", "1.12", "The list; the letter writer met", "2.03"),
    (0, "The lost ewes", "1.28", "The grey orchard; where the rot starts", "1.45 → 3.04"),
    (1, "Grandma gone", "1.24", "OPEN: how it resolves", "3.04 / 3.08"),
    (1, "One thing taken from home", "1.26", "On the spirit dog, or in the memory dungeon", "2.07 / 3.04"),
    (1, "The roads keep getting longer", "1.38b", "Her numbers come out right", "Act 3"),
    (1, "The travellers: a week or a fortnight", "1.28", "City stall, then the coast", "Act 2 → 3"),
    (1, "Gerald the blue-tongue", "1.28", "A city fountain; old Gerald", "Act 2 → 3"),
    (1, "Your stone on the lookout cairn", "r2 web", "Near the top, in the memory dungeon", "3.04"),
    (0, "The brass bell that rings unshaken", "r3 web", "Rings once more before the whistle", "2.07"),
    (0, "The anchor button", "1.30", "The keeper's late husband's coat", "r6 web"),
    (0, "The blue marble, the tin soldier", "build seeds", "OPEN: no payoff yet", "?"),
    (0, "The covered plate on the bus step", "ep 6", "Waits there every time you pass", "in the build"),
    (1, "His dad's post out east", "ep 6 → 12", "The grey, 'out past Dad's old post'", "ep 15 → later"),
    (1, "Papers from your line", "ep 9", "Kindlewick's clerk and papermaker; the ferry", "ep 13 → 16 → 18"),
    (0, "The chalk mark, then the bottle top", "ep 11", "Outlanders know what it means", "later (OPEN)"),
    (1, "'Tell it I am still here'", "ep 16", "A message carried to the sea", "ep 19 → 20 (OPEN)"),
    (0, "The cracked mark on the carving under the haven", "ep 9", "The stones he broke", "OPEN"),
]

# ---------------------------------------------------------------- open questions (question, options, lean, flag)
OPENQ = [
    ("Grandma's letter: how does Act 1's door close?", ["A · an old letter in her hand, sent from the city to the cabin decades ago, returned to the empty ranch", "B · no letter: Kindlewick has its own gone, the road west is grey, everyone heads for the city", "C · an envelope in her hand, city postmark, nothing inside"], "A, plus the grey road west. It points the way without solving her, and pays off the post rider.", "checker"),
    ("When is Grandma's photo recognised?", ["A · as v0.1: day 2, young Grandma and a dog like his", "B · day 2 the photo is just faces half-turned; after she's gone a local says 'That's your gran, that one.'", "C · cut the photo wall"], "B. Same photo, now it hurts. Drops 'a dog like his'.", "checker"),
    ("What is the south forest for?", ["A · Act 1's night country: the stock route, the night drover, a spring", "B · a daytime mystery first (fire tower, charcoal burner), night later", "C · shrink it"], "A + B: seen by day from the lookout, lived in at night.", "checker"),
    ("How dangerous is night?", ["A · the dream comes up", "B · things out after dark", "C · rest or risk"], "A in Act 1, B grows in Act 2, C all game. (Full page: Day and night.)", "his"),
    ("Does the dog have a name?", ["A · a fixed name", "B · the player paints it on the kennel sign", "C · never named"], "B. It makes the loss the player's own.", ""),
    ("Does Grandma vanish on day 3? (the build says yes)", ["A · gone without a trace, a mystery to the end", "B · she's there and sends him off", "C · taken to a haven, alive but out of reach"], "A. It gives Act 2 its question.", ""),
    ("Why is the witch in the Undercroft?", ["A · came for something that only grows there, too proud to say she's stuck", "B · her apprentice test, and she's failing it", "C · she shut the grille herself and the spell went wrong"], "A, with a hint of C found later.", ""),
    ("Ages across the acts", ["A · boy 12 / 16 / 20, Ranger 20, witch 15", "B · boy 13 / 16 / 19, Ranger 20, witch 16", "C · boy 14 / 17 / 21, Ranger 21, witch 17"], "B.", ""),
    ("What does the guide look like in Act 2?", ["A · a different stranger each time, the same eyes", "B · a creature from below only he sees", "C · a figure in reflections"], "A. In the crowd, never a follower.", ""),
    ("What breaks before the sixth dungeon?", ["A · the crew splits over the haven's choice", "B · one of the crew is badly hurt protecting him", "C · the truth about the stones comes out"], "C, leading into A.", ""),
    ("Does the game end at the ranch?", ["A · an epilogue walk home, porch lamp lit", "B · no, the ranch only in memory", "C · someone else lives there, and it's all right"], "A. Keep what's inside the house open.", ""),
    ("Does the spirit dog fight?", ["A · never: autonomous, beside you", "B · he finds things and distracts, never hits", "C · decide while building"], "C, as he said. B if it needs a nudge.", ""),
]

# ---------------------------------------------------------------- checker r1 → v0.2 (item, what we did, state)
CHECKER = [
    ("Every cairn says BESS", "One horse grave in the back paddocks. One cairn you add a stone to, at the lookout. All other cairns plain, no lines.", "FIXED"),
    ("Stones 'forgotten' vs ribbons, fresh flowers, warning cairns", "Trail grown over and bare. The coin stump moved to the woodcutter's road. The birder remembers picnics there, before the track grew over.", "FIXED"),
    ("Day 3 morning too short", "Two new beats (1.20a, 1.21a). The fight waits for sitting, or 4 to 6 throws and about 3 minutes. The sun moves on its own, no clock jump.", "FIXED"),
    ("Long road east fails the memory test", "Ute radio, surveyor, lost-property tree, heath ruin, ford, poplar swing, halfway roadhouse.", "DRAFT"),
    ("Outskirts: no ground", "The grey edge to walk, the orchardist who stays, the fence-mender, the travellers, the goat.", "DRAFT"),
    ("South forest empty", "Fire tower, charcoal burner, stock route, night drover, the creek's source. Purpose still his call.", "DRAFT"),
    ("Mound borderline", "The shack keeper's changing lines and coat, the anchor button, a light under the pond after rain.", "DRAFT"),
    ("Locals don't change day to day", "Neighbour, drover, woodcutter, grocer each get a line per day and one after the dog.", "DRAFT"),
    ("Two cabin letters", "'Another one, same hand': letters pile up.", "FIXED"),
    ("A sliver of choice at the stones", "'You don't take your hand away straight off.' Curiosity, not rule-breaking.", "FIXED"),
    ("Brass bell reads as dropped", "It rings once more before the whistle, Act 2.", "DRAFT"),
    ("The list of the gone is a cover-up", "Now a city custom: a reading at a set hour, a wall, a clerk.", "DRAFT"),
    ("Old woman goes quiet at Grandma's name", "She goes quiet at his name instead. Points nowhere.", "DRAFT"),
    ("The roast is never paid", "Prepped on the bench, never put in.", "FIXED"),
    ("Haven/dungeon 'either order' vs the chase", "The 7 Dec chase replaces 'either order'.", "FIXED"),
    ("Grandma's letter too neat", "Three options and a lean.", "OPEN"),
    ("Hall photo too early", "Three options and a lean.", "OPEN"),
    ("South forest purpose", "Three options and a lean.", "OPEN"),
    ("Night", "Three options and a lean.", "OPEN"),
]
BUILD_FLAGS = [
    "The ruin's on-screen place name (LOOK_NAMES) names a hidden frame: rename to 'the humming mound'.",
    "Map label on the act1 map names a hidden frame: relabel before it's shown anywhere.",
    "BESS on every cairn (interact13.js): one id for the grave, one for the lookout cairn.",
    "Day 3 fight fires after 2 throws, clock jumps to 17.3 (story13.js).",
    "The Ranger join tip says 'press E': use a keycap at the moment instead.",
    "Gate lines name a feeling ('You would rather not...'): make them physical.",
    "The 'warned' variant is still in story13.js: delete it.",
    "Stones trail props (ribbons, fresh flowers, 'warning cairns', world.js): remove.",
]

# ---------------------------------------------------------------- extra boxes on continuation pages (region id -> title, status, rows)
EXTRAS = {
  "r1": ("Locals, day by day", "DRAFT", [
      ("The neighbour", "Takes the jam: 'All legs, you.'", "Waves from the porch.", "After: leaves eggs on the step, doesn't knock."),
      ("The drover", "Not yet met.", "'Your gran's dog's a good worker.'", "After: takes his hat off as you pass."),
      ("The woodcutter", "A bowl of water out by the road.", "'There he is!' (to the dog)", "After: 'Where's your mate?' Bowl put away."),
      ("The grocer", "Not yet met.", "Laughs at the tomato line.", "After: the plum jar set aside for Grandma."),
      ("The birder", "'Seen a wren? No? Me neither.'", "'We picnicked out east, once.'", "After: lends her field glasses. 'Look at something else a bit.'"),
  ]),
  "r4": ("The day 3 clock (for the build)", "DRAFT", [
      ("Morning", "No errands. 'Back for tea.'", "", ""),
      ("The walk", "Windmill 'g'day' first go. He digs up the stick.", "", ""),
      ("The dam", "Throw, swim, shake-off. The sun moves on its own.", "", ""),
      ("The bank", "Sit. Head on your boot. The light goes gold.", "", ""),
      ("Trigger", "Sitting, or 4 to 6 throws, and about 3 minutes in. No clock jump.", "", ""),
      ("Late afternoon", "The windmill stops. The fight.", "", ""),
      ("Dusk to night", "Carry him home. The empty house. The voice.", "", ""),
  ]),
  "r5": ("Camps, from here on", "DRAFT", [
      ("Camp 1 · the pond", "He won't sleep. Talks about the outpost's food instead.", "", ""),
      ("Camp 2 · the roadhouse", "He says one thing he'd never say on the road.", "", ""),
      ("Camp 3 · Kindlewick wall", "After the bells: nothing said. Then, 'Thanks.'", "", ""),
      ("Every camp after", "One new exchange each night. Skip it and it waits.", "", ""),
  ]),
}

ROUND2 = [
    "Is the drafted ground (long road east, outskirts, south forest, mound) enough for a YES on the memory test?",
    "Do the side-quest webs hold together in any order, and does each region really run dry?",
    "Do the locals' day-by-day lines carry the small-town feeling without over-explaining?",
    "Once he picks: Grandma's letter, the hall photo, the south forest, night.",
]


# ---------------------------------------------------------------- v0.3: Act 1 as a season
# (n, title, kind, milestone, trouble / the turn)
SEASON = [
    (1, "Three days at the ranch", "pilot", 1, "Chores, the bus woman, the jam next door, a light at dusk. Day 2: eggs to the haven, the dog bolts."),
    (2, "The spirit wood", "dungeon", 1, "The stones break under his hand. Something gets out. Read it, then hit it."),
    (3, "When things get crazy", "home", 1, "Day 3. The dog's last fight at the dam. You carry him home. The house is empty."),
    (4, "No papers", "haven 1", 2, "The gate, the cover story, the shed. The petals crisis."),
    (5, "The fire under the wall", "haven 1", 2, "Nights inside. The Ranger turned away at the same gate."),
    (6, "Looking for her", "road", 3, "No trace of her out west. The bus woman's lamp is dry and the letterboxes come up the road at night. Relight it; camp one."),
    (7, "The swallowed mall", "road", 3, "The small people lose stock every night to the trolleys. Wire the old battery into the sign: one letter lights."),
    (8, "The humming mound", "dungeon", 3, "Listen for the cue. The bell, the key, the still pool. The Ranger comes out hurt."),
    (9, "The scratched name", "haven 1", 3, "The carver, the split floor, the Chair's one question. The ferry wants papers from your line."),
    (10, "The open gate", "road", 4, "The gate open since the night of the stones. A lighthouse with no sea and a keeper whose knees gave out."),
    (11, "Outlander law", "road", 4, "The crew under the overpass: three rules on a car door, oil for a debt, a fridge that bites."),
    (12, "The poplar mile", "road", 4, "The swing on the last poplar. The roadhouse, one bed, the Ranger's dad."),
    (13, "Lanterns", "haven 2", 5, "Kindlewick, three days to the fair. Every night the lanterns walk off their hooks."),
    (14, "The music's gone", "haven 2", 5, "The bells, and the Ranger under the wall. A quiet square. The papermaker hasn't named a price."),
    (15, "The grey orchard", "road", 6, "Grey in daylight, a row closer every morning. Three posts with the fence-mender."),
    (16, "The old one on the fells", "format break", 6, "Sit from dusk till dark. It remembers the sea. Then the papermaker names a price."),
    (17, "Under the square", "dungeon", 7, "The witch on the stairs. The low note comes back."),
    (18, "Bad papers", "haven 2", 7, "The forged papers. The town wants him gone."),
    (19, "The coast road", "road", 7, "The land goes pale. The witch and the Ranger don't get on."),
    (20, "The port", "town", 8, "A lawless outlander port. Smugglers' tunnels, the crate yard. Nobody asks for papers except the one boat he needs."),
    (21, "Across anyway", "finale", 8, "The ferry. The last look back at the whole Climb."),
]
# (n, name, what arrives, state)  state: playable / next / waiting
MILESTONES = [
    (1, "The ranch step", "the first danger alert, the pack, the dog's fight", "playable"),
    (2, "Haven 1", "the Ranger, the party trailing and fighting", "playable"),
    (3, "The road and Pond Country", "injuries and limping", "playable"),
    (4, "The road east", "night roads, camps, outlander rules", "playable"),
    (5, "Kindlewick", "notice boards, trade and work", "playable"),
    (6, "Beyond Kindlewick", "the grey, and the old one", "playable"),
    (7, "The way out", "designed with you first", "waiting"),
    (8, "The port", "designed with you first", "waiting"),
]
# episodes in depth, as played in the build. shots: (image key, caption)
EP_DEEP = [
  dict(n=1, title="Three days at the ranch", sub="Days 1 and 2 of the three · pilot", kind="pilot", demo="v0.27",
       shots=[("e1_chores", "Day 1. Grandma's already out in the yard."), ("e1_rooster", "He puffs up. Everything slows. Shift, to dodge."),
              ("e1_bus", "The bus woman and her town names."), ("e1_dusk", "Late in the day. Something on the wind."),
              ("e1_gate", "Day 2. Eggs to the haven."), ("e1_grocer", "Inside the wall: the baker.")],
       beats=["He wakes; Grandma's in the yard. The gate waits till he's seen her.", "Chores: hens, the crate lid (three quick hits), the stump (a held hit). Grandma names what's left, with a small glint on it.",
              "The rooster won't eat. He puffs up and scrapes the dirt; the world slows, Shift shows: dodge in time. Miss, and he'll come again.",
              "The jam next door, past the empty farm. The bus woman stops hard on the bridge.", "Walking home the dog goes stiff. A violet light. Then supper.",
              "Day 2: eggs down the stair to the haven. On the way home the light again. The dog bolts after it."],
       plants="The light, the empty farm, the bus woman's towns, the haven's wall: all come back."),
  dict(n=2, title="The spirit wood", sub="Day 2, late · dungeon", kind="dungeon", demo="v0.27",
       shots=[("e2_chase", "After the dog, up the cliff path."), ("e2_stone", "The stones. He finds the dog there."),
              ("e2_wood", "Below: the spirit wood. Read it, then hit it."), ("e2_home", "Home late. Grandma by the fire.")],
       beats=["He chases the dog to a ring of forgotten stones. Nobody warned him; nobody talks about them.", "A hand on the big stone, held. The mark breaks, almost by accident.",
              "Down into the spirit wood. The first time something swings at him, everything slows: the dream slip is his from here on.", "Spirits guard, then open: read it, then hit it. It goes quiet. Home late, the dog to the fire."],
       plants="Something got out. Down there the dog was too scared to fight. The slip was never his until the wood showed it to him."),
  dict(n=3, title="When things get crazy", sub="Day 3 · home", kind="home", demo="v0.27",
       shots=[("e3_lurk", "He's gone stiff. Staring at the reeds."), ("e3_alert", "Hackles up. They all turn at once."),
              ("e3_many", "It comes in waves. Too many."), ("e3_down", "He went straight at it. He didn't slow down."),
              ("e3_yard", "A small mound by the kennel."), ("e3_keep", "Morning. Still empty.")],
       beats=["A free day at the dam: the stick, the swim, sitting on the bank. The afternoon goes long; the light turns gold, then grey.", "The fight waits for you on the bank. Wander off and he won't settle, he keeps looking back at the dam. No snap back.",
              "Three spirits in the reeds, unaware. Wait or creep close and they all turn at once: the first danger alert. Then waves.", "In the second wave he takes a hit, limps, stays in front of you. The big one comes for the boy. The dog gets there first.",
              "You finish alone. You go to him. You carry him home.", "The house is empty. Her token on the table where she left it. He takes one thing from home."],
       plants="You finish alone. Everything after this is walked without him."),
  dict(n=4, title="No papers", sub="After day 3 · haven 1", kind="haven 1", demo="v0.27",
       shots=[("e4_gate", "Turned away at the gate. So is the young man."), ("e4_crate", "The grocer: he carries."),
              ("e4_wall", "A wall of names. One branch scratched out."), ("e4_form", "The form. Page two is greyed."),
              ("e4_shed", "A cot. A lamp. Tomato stakes."), ("e4_petals", "Morning. Petals under the door again.")],
       beats=["At the gate with her token. No papers, no way in. The young man by the wall gets the same.", "The grocer needs a back. Carry three crates and she vouches: a live-in chit.",
              "The hall: every family on the hill, floor to ceiling. One branch scratched out, a smaller scratch under it.", "The Chair's office: 'Your grandmother chose the outlands, dear.' A form he can only half fill in, into the tray.",
              "The inn won't take him. The grocer's shed will. The cot rests you till dark.", "Petals on every step each morning. Sweep for coins. (As built. You want this one reworked; we talk first.)"],
       plants="The scratched name, the greyed page, the form in the tray: the haven's own trouble starts here."),
  dict(n=5, title="The fire under the wall", sub="Nights inside · haven 1", kind="haven 1", demo="v0.27",
       shots=[("e5_fire", "Night. A small fire right under the wall."), ("e5_watch", "Night. The watchman on the gate."),
              ("e5_wait", "Morning. Out the gate, he said."), ("e5_pack", "They all turn at once. (A v0.22 shot, from before packs went night-only.)"),
              ("e5_fight", "He fights on his own. (v0.22 shot)"), ("e5_after", "They go up like breath. (v0.22 shot)")],
       beats=["Dusk in the shed: through the loose board, someone camps outside, right under the wall. The quest line says where and when.", "The watchman does his round. A small spirit rides on his shoulder; nobody says a thing.",
              "Second night through the boards: 'Out the gate, then. Morning.'", "Outside, the Ranger. Worse alone, he says. He never comes inside.",
              "After dark, small packs wait in the grass (only at night now). Go round them, or they all turn at once.", "He keeps his distance and shoots. He can get hurt, and if anyone goes down, nobody runs till a rest."],
       plants="The Ranger stays outside the walls. Why, comes later."),
  dict(n=6, title="Looking for her", sub="Out west, the first night · road", kind="road", demo="v0.27",
       shots=[("s5_c_01_search_west", "Out west. 'Not a boot print.'"), ("s5_c_02_letterboxes", "'The help took the oil to do the washing.'"),
              ("s5_e6_ranger_paper", "The bus lamp's dry. He has a twist of fat-paper."), ("s5_e6_stew", "'Sit. There's stew. Don't look at it, just eat it.'"),
              ("s5_c_04_camp", "Camp one. 'You sleep. I don't, much.'"), ("s5_c_05_dawn_stalk", "Dawn. 'Stop. Stop looking.'")],
       beats=["Out the gate with the Ranger, west first. The bus woman: 'Haven't seen her.' The Ranger: 'Nothing round here. Not a boot print.'", "The bus woman's own trouble: her lamp is out, 'the help' took the oil to do the washing, and on nights like this the letterboxes come up the road for her bus.",
              "Knock them back and they're letterboxes again. A wheelbarrow, on its own, winds up and charges. 'Don't stand in front of it.'", "Relight the lamp, with your oil or his fat-paper. 'There. Took you long enough.' Stew, and a third plate, covered, a fork laid straight.",
              "Camp one in its light. Ask about his dad: 'Dad held a post out east. For them. Then he didn't.'", "At dawn, a stalk: keep still. From now on a covered plate waits on her step. 'In case.'"],
       plants="The plate on the step. His dad's post out east. People don't go without leaving something."),
  dict(n=7, title="The swallowed mall", sub="Pond Country · road", kind="road", demo="v0.27",
       shots=[("s5_e7_carpark_day", "The car park's under the pond. Roofs like stepping stones."), ("s5_c_06_mall", "Inside: the small people. 'Mind the step.'"),
              ("s5_c_07_price_check", "'Price check, price check.'"), ("s5_e7_trolleys", "Night. The sign's dead. Trolleys roll up out of the water."),
              ("s5_e7_wire", "The battery, wired in. '...Then one letter.'"), ("s5_e7_sign_lit", "One red letter. The trolleys park in a row.")],
       beats=["Half a mall gone into the pond. A hubcap in the reeds; the scavenger will trade for it.", "The small people keep shop among the dark fronts. A lantern, 'comes with oil'. The old battery? 'Not for sale, not for sale. Sign, sign.'",
              "Their trouble: after dark the sign is dead, and the trolleys come up out of the car park and herd anything toward the water, their stock and you. They lose stock every night and keep their prices anyway.", "The turn: the battery from the half-buried car, wired into the sign. A spark, nothing, then one letter.",
              "The trolleys stop at the edge of its light. Prices drop. 'Thank you for shopping.'", "Their last word points on: 'The mound hums at the sign.'"],
       plants="The small people turn up again. A mirror shard for the guard's stern face. The hum, heard from here."),
  dict(n=8, title="The humming mound", sub="Pond Country · dungeon", kind="dungeon", demo="v0.27",
       shots=[("s5_e8_mound_day", "A grassed mound. Bowls and flowers at the door."), ("s5_c_09_the_hum", "'That mound's hummed since my nan's day. Not like this.'"),
              ("s5_d_01_mound_cue_dust", "Grit falls where it's about to land."), ("s5_h_04_bell_key", "An old bell on a beam, still swaying. A key."),
              ("s5_h_06_dream_crack", "This wall hums when you're not looking straight at it."), ("s5_h_07_still_pool_freeze", "The still pool. He stops dead.")],
       beats=["Back at the haven they know him now: 'Shed lad.' The shack keeper: 'That mound's hummed since my nan's day. Not like this, mind.' The Ranger: 'I'm not going in there.' ... '...You're going in there.' ... 'Fine.'", "Inside, the dark is thicker and the spirits come from where you can't see. The lesson: listen for the cue. Grit sifts down and a pale ring tightens where one will land.",
              "Follow the drip to the hidden way. He flinches at every loud sound, staggers, recovers. You learn to cover him.", "Follow the bell to its key; the iron door opens. The dream slip and a punch crack a humming wall: a carved whistle behind it.",
              "At the still pool he stops dead. The closer you walk toward the sound, the quieter it gets, till the water is very still.", "Out in the day he sits down without meaning to. 'It grabbed. I pulled.' He limps till a proper sleep; the guard holds the gate a bit longer."],
       plants="The carved whistle. The still pool. 'Quiet as anything now. I don't like it.'"),
  dict(n=9, title="The scratched name", sub="Haven 1, third visit", kind="haven 1", demo="v0.27",
       shots=[("s5_e_01_shed_split_pie", "First light. A pie on the crate. The floor has split."), ("s5_e_02_carver", "The wall carver, at dawn."),
              ("s5_e9_chamber", "Down the split: the Chair, her hand flat on it."), ("s5_e_04_the_question", "'Where were you, the second evening?'"),
              ("s5_e_05_plum_jar", "'For when you find her. Tell her mine were better.'"), ("s5_e_06_east_then", "'East, then. I know the road. Mostly.'")],
       beats=["First light, a tapping over at the hall. Somebody left a pie on the crate, still warm, no note. The shed floor has split.", "The carver at the wall: 'Nobody chooses to come off the wall, love.' She ran her thumb over that name as a girl, before it went. A chisel, 'don't tell anyone'.",
              "Night: down the split. Dripping, a lamp, something big as a house split down one side, grey inside. The Chair, her hand flat on it. A carved ring of stones behind her, one mark cracked through.", "She turns. The lamp finds you. Neither of you says anything. You go back up.",
              "Next day, the Chair: one question. Tell her or lie; nothing keeps score. 'The wall's a copy. The rolls are kept over the water. The ferry wants papers, dear. From your line.'", "The grocer gives you the plum jar for Grandma. The Ranger at the gate, pack on: 'East, then.'"],
       plants="Papers from a line he hasn't got. The cracked mark. The plum jar, carried."),
  dict(n=10, title="The open gate", sub="The heath · road", kind="road", demo="v0.27",
       shots=[("s5_e10_oldgate", "The old gate. Hanging open since the night of the stones."), ("s5_e10_lighthouse_day", "A lighthouse on the heath. No sea, any way you walk."),
              ("s5_e10_keeper", "'First dark night since my dad's time.'"), ("s5_e10_logbook", "She's lit. 'No ships again. Help came.'")],
       beats=["Through the old gate, open since the night of the stones, and out across the heath.", "A lighthouse, days from any sea. The keeper has lit her every night for forty-one years. Last night his knees said no, and his oil's out too.",
              "'The crew under the overpass had a drum, last I heard. They'll want something for it.' (Episode 11.)", "Carry the oil up, a hundred and twelve steps, at dusk. Salt in the lamp room, which makes no sense at all.",
              "The beam sweeps the heath at night, and night things keep out of it: a safe road in the dark.", "His logbook: forty-one years of 'No ships again.' Tonight's line, shakier: 'No ships again. Help came.'"],
       plants="Salt in the lamp room. A sea that isn't there, yet."),
  dict(n=11, title="Outlander law", sub="Under the overpass · road", kind="road", demo="v0.27",
       shots=[("s5_e11_overpass_day", "A crew camped under the overpass."), ("s5_e11_rules", "Rules on a car door. 'THREE. A debt walks with you.'"),
              ("s5_e11_debt", "'Pay when you can. We'll find you either way.'"), ("s5_e11_fridge_night", "Night. A fridge on their stash, humming.")],
       beats=["'You're not from round here. Nobody's from round here.' Read the rules first, then talk.", "The door: what's on the ground is anyone's; what's in your hand is yours; a debt walks with you. In chalk: 'four. not under the bridge at night'.",
              "They have the oil. Not for coins: for a favour, later. She chalks a mark on the back of your hand. It doesn't rub off. You try.", "Their trouble: at night a fridge stands on their stash, humming, listening. Close in and it creaks open, lunges, bites. The open door is your window.",
              "It shudders, the hum stops, and it's just a fridge. 'With your hands?' Debt's square. She rubs the chalk off; it comes off for her.", "A bottle top on a string. 'Outlanders know what it means. Don't wave it about.'"],
       plants="Crew-marked: the bottle top travels with you. The crew turns up again."),
  dict(n=12, title="The poplar mile", sub="Halfway · road, quiet", kind="road", demo="v0.27",
       shots=[("s5_e12_poplars", "Poplars both sides of the road."), ("s5_e12_swing", "He pushes you, once, carefully."),
              ("s5_e12_cook", "'A fella made that, years back. For his lad.'"), ("s5_e12_dad", "'They wouldn't let Dad back in. After.'")],
       beats=["A quiet one. Poplars both sides of the road, all the way up.", "A rope swing on the last poplar, its seat worn smooth on one side only. He looks at it a long time, then pushes you, once, like it might break. '...It still holds.'",
              "The roadhouse, halfway: one cook, one room, one bed. 'You had a go on the swing? Good. Nobody does.' 'Lad never sat on it while he was looking.' 'Chips?'", "Knock at night. You get the bed; he sleeps by the door.",
              "'They wouldn't let Dad back in. After. Said his papers were from a post that wasn't there any more.'", "'...Anyway. Eat your chips.' Whose swing it was is never said straight."],
       plants="His dad's papers, from a post that isn't there. Papers again."),
  dict(n=13, title="Lanterns", sub="Kindlewick, days · haven 2", kind="haven 2", demo="v0.27",
       shots=[("s5_e13_fair_day", "The fair ground, building, under strings of lanterns."), ("s5_e13_street_day", "Kindlewick by day."),
              ("s5_e13_lamplighter", "'Three days to the fair. Every night they walk off their hooks.'"), ("s5_e13_lanterns_walk", "After dark: lanterns, off their hooks, wandering.")],
       beats=["Up onto the plateau. The gate captain: 'A coin a head. Two heads. Two coins.' Business is business.", "The lantern town, three days to its fair: stalls in rows, lanterns strung over every lane. Stallholders by day. 'Plums. Grew them myself. Well. The tree did. I supervised.'",
              "The booking clerk: 'Ferry? Papers from your line, stamped by your haven.' The papermaker: 'Papers? Easy. Lovely. Costs a bit. Come back tomorrow.'", "The town's own trouble: every night the fair's lanterns walk off their hooks. They don't run from the lamplighter. They just don't come back.",
              "Catch them after dark and bring them to her; she hangs each one. 'Up you go. Stay.' It sulks a bit, then shines.", "The last hook full, first time since spring. A coin each: Kindlewick pays. 'Spend it here, mind. Kindlewick charges, too.'"],
       plants="Papers cost a bit more once she's thought about it. Everything here has a price."),
  dict(n=14, title="The music's gone", sub="Kindlewick, nights · haven 2", kind="haven 2", demo="v0.27",
       shots=[("s5_e14_busker", "A crate with a hat on it, upside down. No busker."), ("s5_e14_cider", "The night market: a spirit pours exactly one cup."),
              ("s5_e14_bells", "The bells. All of them, all at once."), ("s5_e14_bells_wall", "Under the wall, hands flat over his ears."),
              ("s5_e14_thanks", "'...Thanks.'"), ("s5_e14_papermaker", "The papermaker. Still working out a price.")],
       beats=["The square's quiet as a shut shop: no music since spring. The busker's crate, his hat, one coin gone green.", "At night spirits work the market: one pours cider, one carries lanterns on a pole. Nobody thanks them. Nobody blinks.",
              "The first night: the bells, all at once, right over your head. He's gone from beside you.", "You find him under the wall, hands flat over his ears. You stand next to him. You don't say anything. The bells go on a long time, then stop.",
              "'...' '...Thanks.'", "The papermaker keeps putting you off: the price takes as long as it takes. It waits till you've sat with the old one on the fells."],
       plants="The quiet square. The Ranger and loud sounds, now you know. A price that waits on the road east."),
  dict(n=15, title="The grey orchard", sub="Out the east postern · road", kind="road", demo="v0.27",
       shots=[("s5_e15_mender", "'Not dead. Grey. Like it's finished with being anything.'"), ("s5_e15_carry_post", "A post off the pile, to the gap."),
              ("s5_m6_01_orchard", "'There. That's a day.'"), ("s5_e15_orchard_wide", "Green on one side, grey on the other.")],
       beats=["Out the east postern, a door off its hinges, onto the gold field.", "An orchard going grey from the trees' side, a row closer every morning. The fence-mender moves her fence back a row every day.",
              "'Grab a post off the pile, would you? Three gaps.' Carry three posts and set them with her.", "'There. That's a day.' Tomorrow it's a row closer again.",
              "The last red apple off the good side, warm from her pocket. 'Eat it on the road. Not here.'", "A bird on the fence, grey like the trees behind it. It doesn't fly off. It doesn't do anything. The Ranger: 'Seen this before. Out past Dad's old post. Whole streets of it.'"],
       plants="The grey, in daylight, moving. The ewes that went missing. His dad's post again."),
  dict(n=16, title="The old one on the fells", sub="Dusk till dark · format break", kind="format break", demo="v0.27",
       shots=[("s5_e16_old_day", "Something as big as a barn, lying very still."), ("s5_e16_sit1", "You sit in the grass in front of it."),
              ("s5_e16_sit2", "The light goes. A cloud goes over."), ("s5_e16_sea", "'There was a sea here. I lay in it.'"),
              ("s5_e16_tell", "'Go and look. Tell it I am still here.'"), ("s5_e16_ranger", "'Didn't want to interrupt.'")],
       beats=["On the fells by the water: something as big as a barn, moss on its back, breathing very slowly.", "By day it only sleeps. At dusk you can sit with it. It takes a long time for anything to happen.",
              "The light goes. One eye opens. '...small.' It knows where you've come from, and that there was a dog.", "'There was a sea here. I lay in it. Then it went further in. Or I came further out. It is hard to tell, lying still.'",
              "'Go and look. Tell it I am still here.' Its eye closes. It's dark. The Ranger has been sitting behind you the whole time.", "Back in Kindlewick, only now, the papermaker names a price, and talks of a grille jammed half up under the square."],
       plants="The sea, further in: the coast. A message to carry. The way down under the square."),
]

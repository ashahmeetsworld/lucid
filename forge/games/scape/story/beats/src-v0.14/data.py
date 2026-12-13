# Scape story beats v0.2 · the ONE source for the .md and the .pdf
# Edit this file after every story change, then run build.sh.
#
# Beat fields: n, tag (MAJOR/MINOR/SIDE), st (HIS/DRAFT/OPEN), b (built: yes/part/no),
#              ic (icon key, see ICONS in make_html.py), t (title), l (one or two short lines), p (plants / pays off, short)
# Web nodes:   (id, col 0-4, row 0-3, kind, text)  kind: p person · k learns · x thing/place · r reward · m main road
# Web edges:   (from, to, label)
# Keep the hidden layer OUT of titles, lines and webs. It lives only in HIDDEN_OVERVIEW (overview page, marked internal).

TITLE = "Scape · Story beats"
VERSION = "v0.14"
DATE = "14 Dec 2026"
BUILT_NOTE = "Act 1 is built as a season in 8 milestones, and all 8 are playable. The final playthrough pass is done, and the whole season now plays in demo v0.32. Episode pages show the build they were written from: v0.32 where the final pass changed them, otherwise v0.28 (episodes 1 to 3), v0.29, v0.30 or v0.31."

CHANGES = [
    ("The vivid details, back in", "v0.14: every character, haven and dungeon slide now carries the details from the night's talk. The richer ones get a second slide: the big city's lesson, the refuge's fountain, the gorge's culture and its terrace, the fortress's judge, and Memory's mirage."),
    ("The first haven, redesigned", "v0.13: four slides after episode 3 hold the next pass on the first haven: a town that never grows, the hill the tree holds, who was here first, and steady but stuck. The Ranger's page now says it plainly: a rescue for both of them."),
    ("A storybook now", "v0.13: the book reads in story order. The world first (spine, rot, the map, every dive), then Act 1 episode by episode, then Act 2 and Act 3 as one slide per haven and dungeon. Every slide leads with pictures, mostly your notes-doc refs."),
    ("Character pages", "Each crew member gets a page cut in where they join: the Ranger after episode 7, the witch after 17, the hustler in the big city, the Mender at the refuge, the Breaker at dungeon 7, the Trickster in Memory."),
    ("Working pages at the back", "The earlier plan, combat, regions, threads, questions and checks move to an appendix."),
    ("The whole game: one night of design", "v0.13: a new section, The whole game, holds the 14 Dec session: how the crew, dungeons and havens connect, the emotional spine, the rot, the episode test, dungeons 2, 3, 4, 5, 7 and 8 with each member's kit and their special-move moment, havens 3, 4 and 5 (his refs where they're in), and what's still open. Older Act 2 and 3 pages are the earlier plan; where they differ, the new section wins."),
    ("Contents first", "The clickable contents page now comes straight after the cover."),
    ("The final pass: demo v0.32", "v0.10: four whole-season checks ran on demo v0.31, two rounds of fixes followed, and the season now plays in demo v0.32. A new Final pass page near the end lists the checks, the fixes and the scores."),
    ("Settled: what he leaves behind", "His call: the ranch, and his boyhood. The ferry crossing is a long journey, which is why he's five years older in Act 2. It was wrongly listed as an open question in v0.9."),
    ("Visiting Hour, rebuilt (ep 4)", "The hour walks where you can see it: a handbell woman goes once round the fountain, noon to one. The hall doors open for the hour, and there's a wall of family names to search."),
    ("The orchard and the Old One (15, 16)", "The keeper has one thing to say at each stage. The wait on the crates is one short card. At dawn, a hand on the warm stone, and the Ranger's beside it. The Old One's pictures now rise in the pond above its head."),
    ("Bad Papers: a face he knows (ep 18)", "The loud boss from the vats sees him and turns his back. At the south gate the captain reads the name, or the number, out loud."),
    ("The road remembers (6 to 14)", "Once a later episode is done, the bus stop, the arrow tree, the container door, the overpass fire and the lighthouse each show what happened after. The Ranger at the bells plays once, on a Kindlewick night."),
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
    dict(n=1, who="The boy", sub="Home, lost", age="about 13", line="Three slow days at Grandma's ranch, then the shock. Alone into the outlands. The Ranger, the mound, Kindlewick, the witch, the port. A night ferry, and the land goes under the horizon behind him.",
         havens="2", dungeons="3", crew="Ranger · Controller", enemies="spirits"),
    dict(n=2, who="The teen", sub="The big world", age="about 18", line="The big city: scale, noise, lore. The hustler. The dog comes back as a spirit. Hard truths, hard choices. The crew is stopped; he goes on alone.",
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

HIDDEN_OVERVIEW = "Havens rise through seven body centres (Root, Sacral · Solar plexus, Heart, Throat · Third eye, Crown). Dungeons descend nine layers of mind (Sight, Hearing, Smell · Taste, Touch, Thinking · Ego, Memory, Pure awareness). Crew = six feelings (Ranger fear, Controller disgust, Striker joy, Mender sadness, Breaker anger, Trickster surprise). Outlands = land, havens = mind, dungeons = dream. The rot = the ego's hold. The ending = ego death. Never explicit. Act 1, his frame (never said in the game): Grandma held the rot back; it got out when the stones broke under his hand."

# ---------------------------------------------------------------- combat: dungeons and families
DUNGEONS = [
    dict(n=1, act=1, place="the spirit wood", lesson="Read it, then hit it", how="Every spirit breathes open and guarded. Watch the tell, strike while it's open.", st="HIS", spirits="wisps, sprouts, antlered sheets: upset, not evil"),
    dict(n=2, act=1, place="the humming dark", lesson="Fight by ear", how="Total black. A wobbling hum is scared: hold still and it goes. A steady hum that climbs is hunting: step off its line, then hit it. (Built, demo v0.29.)", st="HIS", spirits="hums: scared ones that wobble, hunting ones that climb"),
    dict(n=3, act=1, place="the Undercroft", lesson="Follow the true trail", how="Under the square, every room has two ways on. The warm one glows like her stove and pulls at him: her kitchen, until it goes wrong. The cold, plain one is true. The witch's spark pins a ghost. (Built, demo v0.31.)", st="HIS", spirits="her kitchen, come loose: moths, kettle steam, her cardigan, her stove"),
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
    dict(role="Ranger", who="A young veteran, about 20, hears everything, flinches at loud noise. 'Worse alone.'", joins="Act 1 · under the arrow tree (ep 7)", look="Ranger A (v0.3)", st="HIS", crop=("ranger", None), alts=[]),
    dict(role="Controller", who="A stuck-up young witch. Furious at the cellar, the damp and him. Helps as if it was her idea.", joins="Act 1 · partway under the square", look="Blazer and Wand · an A/C mix being explored", st="HIS", crop=("controller", "A"), alts=[("controller", "C", "Take C · the mix")]),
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

  dict(id="r8", name="Kindlewick", when="The second haven · episodes 13, 14 and 18", map="kindlewick",
       shots=[("s8_kw_gate", "The south gate: papers, or no gate (v0.30)"), ("s8_kw_day", "Candle Square by day, before the boards turn round (v0.30)")],
       day="Day: carts, vats, stalls; the Low Lanes shut. Dusk: a bell, the makers walk home, the boards turn to the stage. Night: the play, then the lanterns walk out.",
       dry="Once the lanterns walk out of the cart gate, the trouble is east of the wall, in the orchard.",
       beats=[
    dict(n="1.39", tag="MAJOR", st="HIS", b="yes", ic="lamp", t="Kindlewick", l="A town that makes light: wax in at the east gate, made in Render Row and Chandlers' Lane, sold in Candle Square, burned at night.", p="Its lights are what he saw from the lighthouse (ep 12)."),
    dict(n="1.40", tag="MAJOR", st="DRAFT", b="yes", ic="gate", t="No papers, no gate", l="The south gate: 'Papers.' Outlanders ride in under a wax cart, past a gate-keeper who counts carts, not people.", p="No papers, ever, from the first haven (ep 9)."),
    dict(n="1.41", tag="MINOR", st="DRAFT", b="yes", ic="fire", t="Making light", l="The vats, the weigher, the presser, the dipper, the wick twisters. Everyone busy, and nobody looks.", p="The presser remembers a woman, every winter."),
    dict(n="1.42", tag="MAJOR", st="HIS", b="yes", ic="star", t="The lampwright", l="A star in the glass, on his sign and on her lamp. 'That's one of mine.' A story of her young, then her usual, waiting on his shelf.", p="He doesn't know she's gone. The boy doesn't tell him."),
    dict(n="1.43", tag="MAJOR", st="DRAFT", b="yes", ic="note", t="The Lantern Stage", l="Market by day, stage by night. A play with no last page, lanterns on the benches, a heckler.", p="The witch, first seen."),
    dict(n="1.44", tag="MINOR", st="DRAFT", b="part", ic="moon", t="The Low Lanes", l="Shuttered all day, curtains lit at night. Only the fronts are built: no rooms yet.", p="The night rooms (not built)."),
       ],
       web=dict(title="Kindlewick", note="As built in demo v0.30. The main road runs right through it; the makers are people to talk to, not quests yet.",
         nodes=[("a",0,0,"p","The gate captain: 'Papers.'"),("b",1,0,"x","A wax cart at the trough"),("c",2,0,"k","Nobody counts what's under a cart"),
                ("d",0,1,"p","The presser: a woman, every winter"),("e",1,1,"x","A star in the glass, on a sign"),("f",2,1,"p","The lampwright"),("g",3,1,"r","Her usual, on his shelf"),
                ("h",0,2,"p","The troupe, one actor short"),("i",1,2,"x","The play with no last page"),("j",2,2,"p","A heckler in the front row"),
                ("k",0,3,"p","The lamplighter, up a ladder"),("l",1,3,"x","Lanterns off their hooks"),("m",4,3,"m","Out the cart gate: the orchard")],
         edges=[("a","b","round the east wall"),("b","c","ride in"),("d","e",""),("e","f","look"),("f","g","show her lamp"),("h","i","take the coat"),("i","j",""),("k","l","night"),("i","l",""),("l","m","walk east")])),

  dict(id="r9", name="The port", when="The end of Act 1 · episodes 20 and 21", map="port",
       shots=[("s9_port_dusk", "The favour house at dusk, haven folk still at its door (v0.31)"), ("s9_port_night", "The jetty at night, the ferry at its end (v0.31)")],
       day="Day: sat out on the cellar step. Dusk: haven folk at the favour house, waiting since noon. Night: jetty lamps one at a time, the kid out of the rope, the ferry sails.",
       dry="Once the chalk is rubbed off and the lines are off, the port is behind him. The ferry is the only way on.",
       beats=[
    dict(n="1.45", tag="MAJOR", st="HIS", b="yes", ic="gate", t="The port", l="One small cove on the bay, where the road runs out at the sand. Nobody's from here. Nobody asks for papers, except the one boat.", p="Being an outlander is a strength here."),
    dict(n="1.46", tag="MINOR", st="DRAFT", b="yes", ic="key", t="The goods shed", l="The tunnels come up under it. A hauler with a crate on his shoulder looks at your hand. 'Overpass mark. Go on through.'", p="The chalk cross (ep 11) opens doors."),
    dict(n="1.47", tag="MAJOR", st="DRAFT", b="yes", ic="door", t="The favour house", l="Its front wall chalked with every debt in town. Haven folk with good coin, waiting since noon. 'Shut.' The doorman knocks for the chalk.", p="The overpass boss holds the port."),
    dict(n="1.48", tag="MINOR", st="DRAFT", b="yes", ic="bowl", t="The cook's fire", l="Fish stew from a pot older than the town. 'Mark like that, you don't pay at my fire.' Haven money's always double.", p="A town that runs on favours."),
    dict(n="1.49", tag="MAJOR", st="DRAFT", b="yes", ic="eye", t="The kid in the rope", l="A coil of rope on the hard, two eyes in the middle, knees up so it won't creak. Out at proper dark, and she holds his sleeve.", p="The way he once was: no papers, ever."),
    dict(n="1.50", tag="MAJOR", st="DRAFT", b="yes", ic="list", t="The booth and the ferry", l="White, the only paint in town: the one door that asks for papers. On deck under the false name, or the hold for the arrow.", p="The crossing (ep 21)."),
       ],
       web=dict(title="The port", note="As built in demo v0.31. One debt runs through the town, and the chalk on his hand opens every door on the way.",
         nodes=[("a",0,0,"x","The goods shed, up from the tunnels"),("b",1,0,"p","The hauler: 'Overpass mark'"),("c",2,0,"p","The cook: no charge for a mark"),
                ("d",0,1,"p","The haven couple, waiting since noon"),("e",1,1,"p","The doorman knocks for the chalk"),("f",2,1,"p","The crew boss: rule three"),("k",3,1,"r","The chalk rubbed off: square"),
                ("g",0,2,"x","A coil of rope on the hard"),("h",1,2,"p","The kid: not till proper dark"),("i",2,2,"x","The booth: 'Papers.'"),("j",3,2,"r","'My sister', or the arrow for the hold"),
                ("l",0,3,"p","The net mender: 'Nobody here's from here'"),("m",4,3,"m","The night ferry")],
         edges=[("a","b","up"),("b","c",""),("d","e","watch"),("e","f","knock"),("f","g","vouch"),("g","h","sit by it"),("h","i","on your sleeve"),("i","j",""),("j","k",""),("k","m","lines off"),("l","i","the list")])),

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
    dict(n="2.01", tag="MAJOR", st="HIS", b="no", ic="city", t="The big city", l="Older now. Walls you can't see the end of, trams, crowds, spirits in the traffic and nobody blinks. The Ranger hates the noise. The witch loves the shops.", p="Settled: the rot is rampant here, and the city is built against it. Scientists understand it; people know, and shrug."),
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
    (1, "The Ranger: 'worse alone'", "1.31", "The boy helps in the city; Ranger goes first", "Act 2 → 3.06"),
    (0, "The ute radio, the busker's lament", "1.38a", "OPEN: the music no longer pays off in Kindlewick (v0.30)", "?"),
    (1, "The cabin: letters piling up, the photo corner", "1.12", "The list; the letter writer met", "2.03"),
    (0, "The lost ewes", "1.28", "The grey orchard; where the rot starts", "ep 15 → 3.04"),
    (1, "Grandma gone", "1.24", "OPEN: how it resolves", "3.04 / 3.08"),
    (1, "One thing taken from home", "1.26", "On the spirit dog, or in the memory dungeon", "2.07 / 3.04"),
    (1, "The roads keep getting longer", "1.38b", "Her numbers come out right", "Act 3"),
    (1, "The travellers: a week or a fortnight", "1.28", "City stall, then the coast", "Act 2 → 3"),
    (1, "Gerald the blue-tongue", "1.28", "A city fountain; old Gerald", "Act 2 → 3"),
    (1, "Your stone on the lookout cairn", "r2 web", "Near the top, in the memory dungeon", "3.04"),
    (0, "The brass bell that rings unshaken", "r3 web", "Rings once more before the whistle", "2.07"),
    (0, "The anchor button", "1.30", "The keeper's late husband's coat", "r6 web"),
    (0, "The blue marble, the tin soldier", "build seeds", "OPEN: no payoff yet", "?"),
    (1, "'You've got her hands'", "ep 4", "The button seller takes them under the wall", "ep 9"),
    (0, "Her long way round, by the old highway", "ep 5", "The dead stop, the night bus", "ep 6"),
    (0, "The woman at the stop: told, or still waiting", "ep 6", "Flowers on the bench, or her, greyer", "ep 6 (later: OPEN)"),
    (1, "An arrow from the tree", "ep 7", "As cargo, it buys the kid's place in the hold", "ep 20"),
    (1, "Her lamp, cold, the wick trimmed short", "ep 8", "A Kindlewick mark; the lampwright made it; lit on the ferry", "ep 9 → 13 → 21"),
    (1, "Her usual, waiting on the lampwright's shelf", "ep 13", "Oil and two wicks; he doesn't know she's gone. No payoff yet", "?"),
    (1, "No papers, ever, from the first haven", "ep 8 → 9", "Papers under a false name, or a number and the hold", "ep 18 → 20 → 21"),
    (0, "The cut, the shoot, the path she stopped cutting", "ep 9", "Never explained in Act 1", "OPEN"),
    (1, "His name on the container door; Mars", "ep 10", "He keeps his name at the crew's fire", "ep 11"),
    (1, "The chalk cross on his hand", "ep 11", "Opens every door in the port; vouch for the kid; rubbed off", "ep 20"),
    (1, "One measure of oil, for your own light", "ep 12", "Her lamp, lit again on the ferry", "ep 21"),
    (0, "A light inland, with no sea", "ep 12", "'We steered by a light inland one night'", "ep 21"),
    (0, "The girl in the front row", "ep 14", "The witch, met properly under the square", "ep 17"),
    (1, "The lanterns walk out, fewer every week", "ep 14", "Sitting with the grey orchard at night", "ep 15"),
    (1, "The grey streaks point up the fells", "ep 15", "The old one looks down at the square", "ep 16 → 17"),
    (0, "Hands setting stones, someone walking away", "ep 16", "Never explained in Act 1", "OPEN"),
    (0, "A ring of little stones round the lid", "ep 17", "The same as the ring that broke on the hill; never explained", "OPEN"),
]

# ---------------------------------------------------------------- open questions (question, options, lean, flag)
OPENQ = [
    ("Grandma's letter: how does Act 1's door close?", ["A · an old letter in her hand, sent from the city to the cabin decades ago, returned to the empty ranch", "B · no letter: Kindlewick has its own gone, the road west is grey, everyone heads for the city", "C · an envelope in her hand, city postmark, nothing inside"], "A, plus the grey road west. It points the way without solving her, and pays off the post rider.", "checker"),
    ("When is Grandma's photo recognised?", ["A · as v0.1: day 2, young Grandma and a dog like his", "B · day 2 the photo is just faces half-turned; after she's gone a local says 'That's your gran, that one.'", "C · cut the photo wall"], "B. Same photo, now it hurts. Drops 'a dog like his'.", "checker"),
    ("What is the south forest for?", ["A · Act 1's night country: the stock route, the night drover, a spring", "B · a daytime mystery first (fire tower, charcoal burner), night later", "C · shrink it"], "A + B: seen by day from the lookout, lived in at night.", "checker"),
    ("How dangerous is night?", ["A · the dream comes up", "B · things out after dark", "C · rest or risk"], "A in Act 1, B grows in Act 2, C all game. (Full page: Day and night.)", "his"),
    ("Does the dog have a name?", ["A · a fixed name", "B · the player paints it on the kennel sign", "C · never named"], "For now A: Mars, a temporary name, said first in Rain (ep 10).", ""),
    ("Does Grandma vanish on day 3? (the build says yes)", ["A · gone without a trace, a mystery to the end", "B · she's there and sends him off", "C · taken to a haven, alive but out of reach"], "A. It gives Act 2 its question.", ""),
    ("Why is the witch in the Undercroft?", ["A · came for something that only grows there, too proud to say she's stuck", "B · her apprentice test, and she's failing it", "C · she shut the grille herself and the spell went wrong"], "A, with a hint of C found later.", ""),
    ("Ages across the acts", ["Settled (his call): Act 2 is five years after Act 1, because the ferry crossing is a long journey. Boy about 13, then about 18", "Still open: his age in Act 3, and the Ranger's and the witch's", "The old lean (13 / 16 / 19) no longer fits Act 2"], "Act 3 and the crew's ages: his call.", ""),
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
    (3, "When things get crazy", "home", 1, "Day 3, a day well spent with the dog. A swim at the dam at dusk. The slip, the big one, the dog. The house is empty."),
    (4, "Visiting Hour", "haven 1", 2, "One hour at noon, for outsiders, walked once round the fountain by a handbell. Nobody knows her; a wall of names, and no way to find hers. An old button seller: 'You've got her hands.' Then the bell."),
    (5, "The Tree on the Line", "funny", 2, "Two old neighbours, forty years of notes on a tree. Carry the insults. Then: 'Tell him to eat something.'"),
    (6, "The Night Bus", "heavy", 2, "A woman waits at a dead stop. The bus comes lit from inside. Her husband: tell her to go home."),
    (7, "The Arrow Tree", "wonder", 3, "A dead tree full of arrows, one for every night outside. The Ranger asleep under it. She fed him for years."),
    (8, "The Humming Dark", "dungeon", 3, "Total black, fought by ear. The slip wakes when it's bad. Her lamp, cold. The Ranger hurt."),
    (9, "The Cut", "heavy", 3, "Under the wall at night: her line's arm of the tree, cut through, a shoot. A Kindlewick mark. No papers, ever."),
    (10, "Rain", "quiet", 4, "One container, a flood, a baby, a marching song. The dog's name, said out loud. His name on the door."),
    (11, "Outlander Law", "road", 4, "The crew under the overpass. Three rules on a car door. Keep your name. Oil for a chalk cross."),
    (12, "The Lighthouse", "heavy", 4, "A lighthouse with no sea. Two nights up the 112 steps. Lights on the fells. One measure of oil."),
    (13, "The Wax Carts", "haven 2", 5, "No papers at the gate, so in under a wax cart. A star in the glass leads to the lampwright who made her lamp."),
    (14, "Lantern Night", "haven 2", 5, "A troupe one actor short, a play with no last page, a crowd of lanterns, a heckler. Then the lanterns walk out."),
    (15, "The Grey Orchard", "road", 6, "Where the wax comes from. Carry the last hive through the dark, and calm it."),
    (16, "The Old One", "format break", 6, "Sit with something huge on the fells, dusk to dark. Pictures, no words. Hands setting stones."),
    (17, "Under the Square", "dungeon", 7, "Under Kindlewick, a dark that's her kitchen. Warm ways pull him wrong. The heckler, stuck in her ring, joins. They shut the leak, for now."),
    (18, "Bad Papers", "haven 2", 7, "The town wants them gone. Wet papers with someone else's name, or a number and the hold. Then every gate shuts, and the witch is put out."),
    (19, "Daylight", "funny", 7, "Tiny smugglers who've never seen the sky. Pay the toll in sky; they argue every answer. Up into a cellar under the port."),
    (20, "The Port", "town", 8, "Nobody asks for papers, except the boat. The chalk debt comes due: vouch for a kid hiding in a coil of rope."),
    (21, "Across Anyway", "finale", 8, "A ferry hand steered by a light inland. Her lamp, lit on the bow. The land goes under the horizon. End of Act 1."),
]
# (n, name, what arrives, state)  state: playable / next / waiting
MILESTONES = [
    (1, "The ranch", "day 3 with the dog, the slip at the dam, the fence", "playable"),
    (2, "Alone", "Visiting Hour, the Tree on the Line, the Night Bus", "playable"),
    (3, "Found", "the Arrow Tree, the Humming Dark, the Cut", "playable"),
    (4, "The road east", "Rain, Outlander Law, the Lighthouse", "playable"),
    (5, "Kindlewick", "the Wax Carts, Lantern Night", "playable"),
    (6, "The fells", "the Grey Orchard, the Old One", "playable"),
    (7, "Under", "Under the Square, Bad Papers, Daylight", "playable"),
    (8, "The port", "the Port, Across Anyway", "playable")
]
SEASON_NOTE = "The whole Act 1 season is built and has had its final pass: all 21 episodes play in demo v0.32."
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
              "Down into the spirit wood. The dog is too scared to follow him in. Spirits swing at him and he learns to wait for the opening.", "Spirits guard, then open: read it, then hit it. It goes quiet. Home late, the dog to the fire."],
       plants="Something got out. Down there the dog was too scared to fight."),
  dict(n=3, title="When things get crazy", sub="Day 3 · home", kind="home", demo="v0.28",
       shots=[("e3_morning", "No errands today. But there's her bucket."), ("e3_magpie", "On the way west he stops at the wreck. A magpie in the steering wheel."),
              ("e3_roll", "Her bucket. And he's found something dead to roll in."), ("e3_q", "Too many. The water goes flat. Q."),
              ("e3_down", "He went straight at it. He didn't slow down."), ("e3_yard", "A small mound by the kennel.")],
       beats=["No errands today. Take him out. And her good bucket's in the empty farm's shed: their girl borrowed it nineteen years ago.", "He sits at the low gate till you come, then leads you west. At the first wreck he stops: a magpie has built in the steering wheel, lined with bus tickets.",
              "The shed: dust, a calendar nobody wrote on, her bucket. Behind you he rolls in something dead, delighted. Home: the stink of him, your grandfather's dog at shearing, the porch all afternoon.", "Light's going gold. A swim at the dam before tea. The light holds at the edge of dusk until you get there.",
              "The pack in the reeds, the alert, the waves. Too many. The water goes flat and something under it comes up. Q: the dream slip, forced on, won't let go. When it runs dry the big one is there. The dog gets there first.", "You finish alone. You go to him. You carry him home. The house is empty. He takes one thing from home."],
       plants="The magpie's bus tickets, the girl from the empty farm, a slip he can't do again. Everything after this is walked without him."),
  dict(n=4, title="Visiting Hour", sub="The day after · haven 1, from outside · noon", kind="haven 1", demo="v0.32",
       shots=[("s7_e4_bench", "Morning at the gate. Without her token he's a visitor: noon, one hour."), ("s10_e4_ringer", "Noon. In for the hour, while the handbell goes once round the fountain."),
              ("s10_e4_wall", "The hall's open to visitors. A wall of family names, and no way to know which branch is hers."),
              ("s7_e4_after", "The bell's gone. 'Same time tomorrow, if you like. It's always the same time.'")],
       beats=["At the gate with her token. 'Token's hers. Where's she?' Without her he's a visitor: noon, one hour, outlanders. 'Nothing personal.'", 'Wait on the bench by the wall till the shadows go short. Nobody moves you on. A cart driver nods, like you live there.', "A handbell, and the gate swings in. A woman walks it once round the fountain, noon to one: how far round she is, is how much hour is left. Talk costs time.", "The hall doors stand open for the hour: family names carved in branches, floor to ceiling. Which branch would be hers? One is scratched right out; he looks at that one longest. Looking costs time too.", "In the last minutes, the button seller's hand on his sleeve. She turns his hands over. 'You've got her hands.'", "He starts to ask how she knew her. The bell, once, twice; people step back into their doorways like it's weather. Outside: farms down the slope take strays."],
       plants='Her look stays open till 9: a branch scratched out here, an arm cut through there. Close to sleep: the two farms.'),
  dict(n=5, title="The Tree on the Line", sub="Just outside the wall · morning and night", kind="funny", demo="v0.29",
       shots=[("s7_e5_tree", "One tree on the line, nailed with forty years of notes."), ("s7_e5_mm", "The morning man: bees, a van, a cot. 'Word for word, mind. Don't soften it.'"),
              ("s7_e5_nm", "Dusk, over the fence: the night man, his fire, his shed."), ("s7_e5_sick", "His fire's cold. Coughing through the shed wall, for a long time.")],
       beats=['Two scrub farms under the wall, one tree on the line, nailed with forty years of notes: YOUR COW. STOP WHISTLING. At the bottom, two names and one word: MINE.', 'Each old man gives a cot if you carry his message over the fence, word for word. One only talks before smoko, one only after dark: you live by their clocks.', "The insults get grander each trip. They take them eyes shut, delighted. 'Why don't you talk to each other?' 'Our dads didn't. Seemed rude to stop.'", "Second trip at dark, the night man's fire is cold. Coughing through the shed wall. 'Not tonight, lad.'", "The morning man, after a long while: '...Tell him to eat something.' Soup, a spoon tied to the lid. 'Don't say it's from me.' Back: 'Tell him it wants salt.' 'Salt. Forty years, and it wants salt.'", "Paid in eggs and terrible advice. 'You're her lad.' She traded here monthly, honey for plums, always the long way: 'by the old highway, past that mad woman at the bus stop.'"],
       plants="Her long way round: the old highway, at dusk. 'If they ever let you in up there... They won't, mind.'"),
  dict(n=6, title="The Night Bus", sub="The old highway · night · a choice", kind="heavy", demo="v0.32",
       shots=[("s7_e6_bus", "The twenty-past. Old-world, lit from inside. She can't see it. He can."), ("s7_e6_arrows", "The bus is gone. Up the highway, things come out of the dark towards him."),
              ("s7_e6_morning", "Morning, after he told her: flowers on the bench. The arrows all point one way.")],
       beats=["A dead stop on the old highway. A woman in her good coat waits for the twenty-past. 'He's on it. He's always on it. He always sits on the left.'", 'Sit at the other end of the bench. Neither of you speaks for a long time. After dark, far down the road, a row of windows comes on.', "It pulls up without a sound, full of people who never quite settle on the seats. She looks straight through it. 'Any minute.'", 'A young man in a good suit at the window, hand flat to the glass. His mouth makes the words slowly: tell her to go home. Tell her, or say nothing.', "Tell her, and she looks at exactly the right seat. 'He always did say I'd catch my death out here.' She does up her top button and walks off west.", 'Pale things come up the highway for him. Arrows from the dark drop every one; he never sees the archer. Morning: flowers where she sat, or her, greyer. The arrows all point one way.'],
       plants='Flowers on the bench, or a woman still waiting. The arrows lead somewhere. After the humming dark: her flowers dried where she left them; or the timetable faded, and she makes room on the bench.'),
  dict(n=7, title="The Arrow Tree", sub="Out in the scrub · morning · a meeting", kind="wonder", demo="v0.32",
       shots=[("s7_e7_tree", "A dead tree out on its own, grey as bone. Arrows in it. Hundreds of them."), ("s7_e7_meet", "Asleep in its lee. Before you can say anything his eyes are open."),
              ("s7_e7_pull", "You pull one out, low down, where they're thickest."), ("s7_e7_post", "Her post at the top of the ranch track. A blue cloth, knotted the way she knots everything.")],
       beats=["The arrows lead across the scrub to a dead tree bristling with them. Low down they're packed close; higher up, further apart, like whoever shot them got taller.", "A man asleep in its lee, boots on, bow at hand. His eyes are open before you speak. 'You were sitting at a dead stop. At night. On your own.'", "'One for every night out here.' The same gate turned him away, years back. 'Could've tried the next haven. Didn't bother. I like it out here.'", "'...You're the ranch kid.' Every few nights, on a post at the top of her track: bread, plums, eggs in a cloth. 'Years of it. She never once asked my name.'", "She's gone, you tell him. Things come up every night out of a mound where the ground hums. 'Last time I saw her lamp, it was out there. Moving.' 'I owe her about a thousand dinners. So I'm coming.'", "You pull one arrow, feathers worn soft as a moth. He doesn't tell you to put it back. 'That one was a cold night.'"],
       plants="An arrow from the tree, one of his nights. Her lamp, last seen moving out on the humming ground. Later, low on the trunk: one small clean hole where yours came out."),
  dict(n=8, title="The Humming Dark", sub="The humming mound · dungeon 2 · fought by ear", kind="dungeon", demo="v0.29",
       shots=[("s7_e8_dark", "Not dark. Black. 'Hear that one? Wobbles.'"), ("s7_e8_hunt", "A hunting hum: its ring tightens, then it comes."),
              ("s7_e8_slip", "At the bottom, the slip wakes on its own."), ("s7_e8_front", "He's already there, in front of you."),
              ("s7_e8_lamp", "Her lamp. Cold, the wick trimmed short and square."), ("s7_e8_out", "Outside: a healer, for people with papers.")],
       beats=["Three steps down and the daylight's gone. A small pool of light round him, then only hums. The Ranger: 'Dad's rule. Shut up and listen.'", 'A wobbling hum is scared: stand still and it goes. Hit it and it shrieks, and brings the hunters.', "A steady hum that climbs is hunting. Its ring tightens; when it stops climbing it lunges along a line. 'Step off the line. Then hit it.'", "Down to the still pool. The water goes flat as a plate and the hum comes up out of it, everywhere at once. When it's truly bad, the slip wakes on its own.", "Its last lunge comes from behind. He's already in front of you. When it goes, it's a little curled thing no bigger than your hand.", "At the water's edge, her brass lamp. Cold, the wick trimmed short and square, the way she did it. '...She was down here.' Outside: the haven's healer only sees people with papers."],
       plants="Her lamp, cold, carried out. The Ranger hurt, and a healer who wants papers."),
  dict(n=9, title="The Cut", sub="Haven 1, outside the wall and under it · night", kind="heavy", demo="v0.29",
       shots=[("s7_e9_tray", "Dusk at the gate. 'And who's this, bleeding on my good tray?'"), ("s7_e9_fig", "After dark, under the old fig on the east side. She's there."),
              ("s7_e9_cut", "Under the founding tree. Every family's arm comes down through the dirt."), ("s7_e9_shoot", "Below the cut, the stump. And out of the stump, a shoot."),
              ("s7_e9_mark", "A little lamp with a star in its glass, stamped in: a Kindlewick mark."), ("s7_e9_east", "Morning, out the far side. 'East, then. I know the road. Mostly.'")],
       beats=["The healer wants papers, stamped. At dusk the button seller is packing up outside the gate. 'You've got her hands, and they don't stamp those.'", "'After dark... there's a way under that nobody keeps.' A sack pegged over a hole between the arms of an old fig, on the lonely east side of the wall.", "Hands and knees in wet dirt, to a room dug out under the founding tree. Her sister stitches the Ranger while you hold the lamp. Your hands don't shake until after.", "Every arm of the tree has a tag. One is cut clean through, long ago. 'That one's your gran's lot.' Out of the stump, a green shoot. Nobody planted it.", "Your gran stood here once, a good while. 'Same as she cut the path past the windmill every week... Then one week she didn't.'", "The button seller turns the cold lamp over: a little lamp with a star in its glass, a Kindlewick mark. 'There'll never be papers for you here, love.' Morning: 'East, then.'"],
       plants='The Kindlewick mark: the road east starts here. No papers, ever, from this haven.'),
  dict(n=10, title="Rain", sub="The low road east · one whole day · no fights", kind="quiet", demo="v0.32",
       shots=[("s7_e10_flood", "The low road east is just water. There's a box up the rise, light in it."), ("s7_e10_in", "Rain like gravel on a tin roof. A stove, a lamp, a woman with a baby."),
              ("s7_e10_baby", "'...Give him here.' Something slow, with a march in it."), ("s7_e10_knife", "His knife, handle first. Put your name on. Everyone does."),
              ("s7_e10_open", "The water goes down the way it came up."), ("s7_e10_over", "Up the broken end of the overpass. It stops in the air.")],
       beats=["The creek's over the road east, and it goes down at dark, 'not a minute before'. On the only high ground, an old container: a lamp, a stove, a drip.", 'A stranger heading west with a baby. Everything you do costs some of the day: the kettle, the water going by (a tree, a plastic chair, then its cushion).', "Thunder, and the baby goes off like a kettle. The Ranger: '...Give him here.' He hums something slow with a march in it. 'My dad's. They sang it walking.'", "Your hand goes down by your knee, to where a head always was in a storm. 'You had a dog.' '...Mars. His name was Mars.' The Ranger, quietly: 'Mars.'", "Everyone who sat out a flood here scratched their name inside the door. His knife. You go over yours twice. Under it he scratches a dog. 'Didn't know how to spell it.'", "At dark the water drops. From the broken overpass: a lighthouse on the heath, no light in it. 'That's always lit.' Smoke under the span. 'I nearly ran with them, once.'"],
       plants='His name on the door. Mars, said out loud. A dark lighthouse, a crew under the bridge. Later: the water gone, and a stranger\'s name under the dog, still pale.'),
  dict(n=11, title="Outlander Law", sub="Under the overpass · evening", kind="road", demo="v0.32",
       shots=[("s7_e11_law", "A red car door, nailed up like a coat of arms. A fire. A mouth, crossed out. A coin in an open hand."), ("s7_e11_offer", "'There's room here. Always was, for him. For you and all.'"),
              ("s7_e11_fridge", "The stash's guard: an old fridge that bites."), ("s7_e11_drum", "A drum of lamp oil. A chalk cross on the lid, the same as the one on your hand.")],
       beats=["Bottle tops on a string rattle. Three round a fire look up; nobody gets up. 'Well. Look what the creek coughed up.'", "Their law on a red car door: share the fire, never ask a name, always pay what you owe. The Ranger: 'I painted the mouth.' It's the neatest of the three.", "Nobody here has a name; they go by what they carry. 'Could be worse. Could be Spoon.' The offer: 'You leave it out on the road, and you come in to the fire.'", "Keep it, or try to leave it: say it out loud a last time, and it won't come out just to be thrown away. 'Thought you might.' 'Sleep outside the ring, then.'", "One drum of lamp oil, for a favour later. She draws a chalk cross on the back of your hand, and one on their board. It doesn't even smudge.", "An old fridge sits on the stash, humming. It bites, then it's just a fridge. 'With your hands?' Roll the drum out. Sleep just past their firelight."],
       plants='The chalk cross: a debt that walks with you, due at the port (episode 20). After the lighthouse: their fire still going, and a new hubcap by the door, shinier than the last.'),
  dict(n=12, title="The Lighthouse", sub="Out on the heath · two nights", kind="heavy", demo="v0.32",
       shots=[("s7_e12_meet", "'...That's a whole drum of oil.'"), ("s7_e12_light", "Night one. The wick takes. The big glass starts to turn, slow, like it remembers how."),
              ("s7_e12_eyes", "Past the light at the foot, things gather and wait."), ("s7_e12_dawn", "First dawn. Nothing out there. No ships. Not one."),
              ("s7_e12_kw", "Second dawn. Far off east, lights on the fells."), ("s7_e12_after", "After: she's lit again, every night.")],
       beats=["Forty-one years he's lit her. Last night his knees said no. 'First dark night since my dad's time.' 'There's no sea.' 'Ships'd think there was nothing here.'", 'Night one: fill the can at the drum, a hundred and twelve steps. He comes up behind you and shows you the wick: square, not too short. The glass starts to turn.', "The flame burns down to a blue bead. Down, the can, up again, three fills. Past the beam, a ring of eyes, closer when the flame is low. They don't come into the light.", "Dawn: the heath, flat and empty. His knees are done. The Ranger: 'There's no ships, mate. Nobody saw it.' 'I know.' He leaves the can where you can reach it.", "Night two, alone. 'It's daft. I know it's daft. My dad lit her for nobody too.'", "Second dawn: far off east on the fells, small as sparks, a whole town of lights. He fills a little bottle from the drum. 'Here. Not for her. For your own light.'"],
       plants="One measure of oil, for his own light (the finale). Kindlewick's lights, east. After Kindlewick: he climbs her every night now, on his hands and knees. In the logbook under your two lines, one shaky word a night."),
  dict(n=13, title="The Wax Carts", sub="Kindlewick by day · haven 2 · the way in", kind="haven 2", demo="v0.30",
       shots=[("s8_e13_smoke", "Render Row. Three copper vats, men in vests, someone shouting kindly."), ("s8_e13_lw", "The lampwright's step on Chandlers' Lane. 'That's one of mine.'"),
              ("s8_e13_night", "Dusk turns the town round. The stall boards face the stage."), ("s8_e13_lanes", "The Low Lanes after dark: shuttered all day, lit now.")],
       beats=["The south gate: 'Papers.' 'I haven't got any.' 'Then you haven't got a gate.' The Ranger: 'Honey. The whole town's honey.'", "Round the east wall, a wax cart waits at the trough. Under the axle, a sling of sacking, worn shiny. Room for two. 'I've done worse.'", "The ride, on a card: the boom goes up, a voice says 'Fourteen'. Nobody counts what's under a cart. Out into Render Row's smoke. 'Toffee.'", "The weigher, the vats, a dipper paid by the coat, two sisters plaiting wick. Nobody looks. The presser: 'There was a woman, every winter, first frost.'", "A star in the glass on a sign, the same as on her lamp. The lampwright: 'That's one of mine.' Every first frost, oil and wicks. A story of her young: she haggled him down, then left the difference in his till.", "'Her usual. Been on the shelf since the first frost. She's late this year.' A tin of oil, two wicks, her writing on the tag. You don't tell him. A bell: dusk. 'Different town.'"],
       plants="Her usual, from his shelf, and a story of her young. He doesn't know she's gone. The stage, the lanterns on their hooks, the night."),
  dict(n=14, title="Lantern Night", sub="Kindlewick by night · the Lantern Stage", kind="haven 2", demo="v0.32",
       shots=[("s8_e14_gather", "The lanterns hop in between the benches and sit, all facing you."), ("s8_e14_heckle", "Front row: 'Go on. Who's there? We're all dying to know.'"),
              ("s8_e14_end", "'...Wrong ending.' She says it quieter than the rest."), ("s8_e14_walk", "'The light's been failing since the bees started dying.'")],
       beats=["The troupe's wagon. 'You. Yes, you, with the face.' Their stranger ran off with a chandler's daughter. Four lines. 'Not tonight' is allowed.", "Nobody knows the last line: the last page went in a fire. Whoever plays the stranger makes it up. 'The crowd's mostly lanterns.'", "The lanterns climb down off their hooks and sit on the benches. A girl in the front row: 'Oh no. They've got a kid doing it.' She heckles every beat.", "Knock on the door, on the Queen, or say 'knock knock'. To the back row or your boots. The line right, swapped, or gone. Loud makes the lanterns brighter.", "Make up the ending: stay till it's lit, carry it home, or just let them look. '...Wrong ending,' she says, quieter. A blue spark off her stick; she's gone.", "The lanterns file out the cart gate to the orchard. 'The light's been failing since the bees started dying.' The Ranger: 'Saw you up there.'"],
       plants="The girl in the front row, first seen (the witch, later). The lanterns walking out to the orchard, fewer every week. Follow them out the cart gate that night and the bells start: the Ranger under the wall, hands flat over his ears. You stand next to him. Once only."),
  dict(n=15, title="The Grey Orchard", sub="East of the wall · day into night · where the wax comes from", kind="road", demo="v0.32",
       shots=[("s8_e15_day", "Full daylight, and it looks like a photo of an orchard someone left out in the sun."), ("s8_e15_night", "The lanterns from town, sitting in the grey rows, every one burning low."),
              ("s8_e15_carry", "Behind you, the Ranger is humming too. Lower, and nowhere near the same note."), ("s8_e15_pan", "Morning. Up the fells, against the sky: something huge, sitting very still.")],
       beats=["Past the wall, half the orchard has gone grey, right through. A row of hives along the bottom. Your ear to a grey one: nothing. Not even the wood ticking.", "The hive-keeper: 'Every candle in that town started out in one of these boxes.' The grey came over from the far trees, a row closer every morning. She has one thing to say at each stage.", "'The lanterns come out of town at night and sit in the grey rows.' A short wait with her on the crates, one card, and it's dark.", "Night: lanterns in the grey rows like people by a hospital bed, burning low. Night things slip through the fence. Every hive is quiet but one.", "Lift it: the scared hum from the humming dark. Run or swing and it panics, and the night things come. Stand still and hum; the Ranger hums too. The keeper watches the box in your arms a long time.", "A stone house in the wall, still warm. 'My nan built that.' At dawn, your hand flat on the warm stone, and then the Ranger's beside it. No words. Every grey streak points up the fells."],
       plants="The last hive, humming in the wall. The grey streaks all point up the fells, to something huge against the sky."),
  dict(n=16, title="The Old One", sub="Up the fells · dusk to dark · format break, no words", kind="format break", demo="v0.32",
       shots=[("s8_e16_dusk", "At dusk it's most there: something as big as the hill it's lying on."), ("s10_e16_eye", "In the pond above its head: a far shore, with lights."),
              ("s10_e16_hands", "In the water, soft at the edges: hands setting the last stone in a ring."), ("s10_e16_town", "Last, in the pond: the town's lights, and the square's going out.")],
       beats=["Up by the water: something vast and see-through, like a great thing from the sea. 'It isn't asleep. It's waiting for the light to go.'", "At dusk you can sit. Thin bars, nothing else on screen. The boy and the Ranger in the grass, dusk to dark. Nothing is said, at all.", "Pictures rise in the pond just above its head, soft-edged and rippling, as if the water's remembering: a tide; something huge under green water. Its eye opens on the boy, one slow blink. A far shore, with lights.", "Hands setting the last stone in a ring. Grass bending behind someone walking away fast. Never explained.", "Its head turns down the hill, towards Kindlewick. A last picture: the town's lights, the square's going out, grey rising from the middle.", "Then you can walk again. Its head stays turned down the hill. 'Under the square. That's where it looked.'"],
       plants="The grey isn't coming down the fells: it's coming up from under the square (episode 17). A ring of stones, and someone walking away."),
  dict(n=17, title="Under the Square", sub="Under Kindlewick · dungeon 3 · the witch joins", kind="dungeon", demo="v0.32",
       shots=[("s9_e17_kitchen", "Through the warm arch: her kitchen. The kettle's on, just starting to tick."), ("s9_e17_ring", "In a ring of chalk: the girl from the front row. 'I was holding a position.'"),
              ("s9_e17_leak", "The bottom. A hole in the floor, the lid tipped off it."), ("s9_e17_flood", "Up again. The square is full of night things. 'Outlanders. I said at the gate.'")],
       beats=["The grille in Candle Square, lifted a hand's width. Down the steps: the wax cellars. Then, from somewhere deeper, her kitchen. Exactly.", "Every room has two arches. One glows like her stove and pulls at him. The other is cold and plain. Nobody says which is true.", "The warm way is her kitchen: the kettle ticks, never boils. The rug by the stove is empty; his hand goes down anyway. Then the cardigan sits up. Moths eat his light, steam dashes. After: a wet cellar wall.", "The cistern: the heckler from the play, stuck in her chalk ring. 'Oh, good. It's the actor.' She joins, insufferable. Her spark pins a ghost.", "A rusted gate on a tunnel east. 'Goes all the way to the coast, they say.' 'Who says?' 'Smugglers.' At the bottom: her stove, pale, house-sized.", "Its oven door opens to be hit. Her ring, his hands on the lid: shut, for now. Little stones round the rim, like the ring on the hill at home. Up top: the square full of night things."],
       plants="The witch, in the party. A ring of stones like the one that broke (never explained). Tunnels to the coast. The town blames the outlanders."),
  dict(n=18, title="Bad Papers", sub="Kindlewick by day · a choice", kind="haven 2", demo="v0.32",
       shots=[("s9_e18_ink", "A whole life on one sheet, still wet. On the top line, a name. The ink's run."), ("s10_e18_boss", "The loud man from the vats, his back to you, stirring like it needs all of him."),
              ("s10_e18_gate", "The south gate. The captain reads it out."), ("s9_e18_postern", "Planks across the gap in the wall. The nails are new.")],
       beats=["The papermaker's yard, wet sheets pegged like washing. A door shuts up the street. 'They're not cruel, love. They're frightened, and you're the newest thing.'", "'Your line's got nothing on paper. I can make you someone else's.' A frame out of the vat. The name on top has run. It isn't yours.", "Take the name: on deck, and answer to it after. Keep your own: cargo, below, no window. The Ranger: 'Dad's papers were real. Didn't help him.'", "Take it: the name comes off on your thumb. Keep your own: a tag, a number where a name would go. Walking off, the loud boss at the vats sees you and turns his back for good.", "At the south gate the captain reads the name aloud; you answer to it a beat late. Or he reads the number. Then a runner: every gate shut till the square's clear.", "A crate in ribbon: her circle has put the witch out for going under alone. 'I'm fine. I'm thorough.' The postern's planked. 'Down, then.' 'Down. Obviously.'"],
       plants="Someone else's name, or a number and the hold: it shapes the port and the ferry. Nobody in the party belongs anywhere now."),
  dict(n=19, title="Daylight", sub="The smugglers' tunnels · underground · funny", kind="funny", demo="v0.31",
       shots=[("s9_e19_lights", "Down at the far end, four little lights come on. About knee high."), ("s9_e19_clouds", "'They're like sheep. Big woolly ones, all drifting the same way.'"),
              ("s9_e19_sky", "The painted sky, with a handle in the middle, and the bits you told, a bit wrong."), ("s9_e19_hand", "The littlest one puts one hand in the daylight. Just the hand.")],
       beats=["Past the fork under the square, four little lights, knee high. Four tiny smugglers, very cross. Five generations in the tunnels, and not one has been up for a look.", "The toll: 'A bit of sky for a bit of tunnel.' Tell them the clouds, rain, the moon, the stars. They argue every answer.", "Clouds, and the witch and the Ranger bicker. 'You've never walked through a cloud.' 'Fog's a cloud that's come down for a sit.' Two of them haul the slab up.", "Their parlour: a teacup bath, matchbox beds, a playing card for a door, the sky painted on its back. The dad paints in what you told, a bit wrong.", "Stars: 'Some of them went out ages ago. The light just hasn't finished getting here.' 'Nah. It's still coming, isn't it.' A barrel end opens like a door.", "A cellar under the port, daylight round the door. 'What's it like? Up there?' The littlest one keeps one hand in it. They go home. You sit the day out on the step."],
       plants="A cellar under the port, at dusk. 'Still say somebody lights them.'"),
  dict(n=20, title="The Port", sub="The cove on the bay · dusk to night · a debt", kind="town", demo="v0.31",
       shots=[("s9_e20_chalk", "The doorman looks down. At your hand. At the chalk."), ("s9_e20_rope", "A coil of rope on the hard. In the middle of it, two eyes."),
              ("s9_e20_arrow", "As cargo, the hold has a price: the arrow from the tree."), ("s9_e20_ferry", "Up the gangplank, all of you, the kid in the middle.")],
       beats=["Up out of the goods shed. Nobody asks for papers. A hauler sees the chalk cross on his hand: 'Overpass mark. Go on through.' At the cook's fire, a mark eats free.", "At the favour house, a haven couple have waited since noon with good coin. 'Shut.' The doorman looks at the chalk and knocks twice.", "The overpass boss: 'The one who kept his name.' Rule three: a kid on the hard, in the rope. Her people went over last winter. 'That boat keeps a list. She's not on it.'", "Two eyes in the coil. 'Are you the one with the cross?' Not till it's proper dark. You sit with your back to the rope, knees up. '...You do it too.'", "Someone else's name: at the booth she's 'my sister', under a name that's neither of yours. Cargo: no papers, so the hand's hold, and the arrow pays for her (or his coins).", "At the jetty foot the boss spits on her thumb and rubs the chalk off. 'Square.' A quiet ta; she won't be thanked. On deck or down the hatch. 'Lines off.'"],
       plants="The kid on the ferry with him. Her lamp in his pack, and the keeper's measure. The ferry leaves at night."),
  dict(n=21, title="Across Anyway", sub="The night ferry · finale · end of Act 1", kind="finale", demo="v0.32",
       shots=[("s9_e21_hold", "As cargo, the land goes by as sounds. The bell on the heads, going by."), ("s10_e21_stern", "From the stern: the whole land, port to ranch, going under the horizon."),
              ("s9_e21_lamp", "Her lamp on the hook at the bow. It swings, and the flame stays put."), ("s9_e21_dawn", "Time at sea, no words. The lamp lit in every panel.")],
       beats=["'The jetty lamps go small.' On deck, or as cargo in the hold till the heads: a dog on the shore, the bell, surf, then only the engine.", "The ferry hand lost the shore one black night and steered by a light inland, up on a rise, that he says was never there. The Ranger looks at you.", "A passenger with a basket of eggs, on the things that come out at night: over there, they know all about that.", "The stern rail. On deck: a slow look back at the whole land, port to ranch, going under the horizon, no words. As cargo: 'Nothing back there now. Just the water.'", "The bow: her lamp, cold since the humming dark. One of her new wicks, if he carried her usual. The keeper's measure. Lit and hung. The kid thinks it's nice. It is.", "Six panels of time at sea: stars, rain, storm, a still dawn, winter, a summer moon. The lamp lit in every one. Black. 'End of Act 1.'"],
       plants="Act 2: the city over the water, built against the rot. The kid, aboard. He leaves behind (his call) the ranch and his boyhood. A long crossing: five years older in Act 2."),
]

# v0.10: pages the final pass changed say v0.32. Episodes 1-3 are Milestone 1 (demo v0.28), 4-12 Milestones 2-4 (demo v0.29), 13-16 Milestones 5-6 (demo v0.30), 17-21 Milestones 7-8 (demo v0.31)
for _e in EP_DEEP:
    if _e["n"] <= 3: _e["demo"] = "v0.28"

# ---------------------------------------------------------------- v0.10: the final pass (qa/final-v0.31: season-run, season-story, world-sweep, m1-regression; fix-r1, fix-r2)
FINAL_CHECKS = [
    ("One unbroken playthrough, eps 4 to 21", "Both papers branches (someone else's name, and cargo) reach End of Act 1 with no page errors. Every save boundary reloads identical. Re-run on v0.32: the same."),
    ("The season read as one story", "Passes as one story. Three continuity breaks and a set of small wording slips, all fixed."),
    ("The world glitch sweep", "Draw order clean almost everywhere. The flood pools and two follower snags, fixed."),
    ("Days 1 to 3 regression", "Pass. The locked opening plays as before; nothing in days 1 to 3 changed."),
]
FINAL_FIXED = [
    ("4", "The hour walks round the fountain with a handbell; the hall's wall of names opens for it."),
    ("4", "Plaza lines that never showed now show (a talk-box bug)."),
    ("4 to 6", "The visiting-hour bell no longer fires after 5; the quest line points to the highway."),
    ("6 to 12", "After-states: the bus stop, the arrow tree, the door, the fire, the lighthouse."),
    ("10", "The flood pools go down that evening and stay gone."),
    ("14 to 17", "The Ranger at the bells plays once, under the wall by the cart gate."),
    ("15", "One keeper line per stage; the sit is one short card; a still dawn at the warm stone."),
    ("16", "The pictures rise in the pond above its head, not in a box."),
    ("17", "The empty rug by the stove."),
    ("18", "A face he knows turns away; the captain reads the name or number aloud."),
    ("13 to 21", "Wording that disagreed with the season, fixed (the grey's date, the square, the far light)."),
    ("21", "One of her new wicks, from the parcel, goes into her lamp."),
    ("All", "Followers no longer stick in walls, a cliff or a ranch shrub."),
    ("Title", "The tagline reads demo v0.32."),
]
# per-episode scores (n, title, round 2, round 1). Round 2 = scores-r2.md (a fresh checker, on v0.32); round 1 = scores-r1.md (on v0.31, before the fixes)
FINAL_SCORE_ROUND = "Round 2 (scores-r2.md): a fresh checker, scoring demo v0.32 after the fixes. Round 1 (v0.31) in grey. The bar is 9.0."
FINAL_SCORES = [(1, "Three days at the ranch", 8.9, 8.8), (2, "The spirit wood", 8.5, 8.5), (3, "When things get crazy", 9.4, 9.4), (4, "Visiting Hour", 9.1, 8.8),
    (5, "The Tree on the Line", 9.2, 9.2), (6, "The Night Bus", 9.3, 9.3), (7, "The Arrow Tree", 9.3, 9.3), (8, "The Humming Dark", 9.0, 9.0), (9, "The Cut", 9.3, 9.3),
    (10, "Rain", 9.5, 9.5), (11, "Outlander Law", 9.1, 9.1), (12, "The Lighthouse", 9.3, 9.2), (13, "The Wax Carts", 9.0, 9.0), (14, "Lantern Night", 9.2, 9.3),
    (15, "The Grey Orchard", 9.0, 8.6), (16, "The Old One", 9.2, 8.9), (17, "Under the Square", 9.2, 9.1), (18, "Bad Papers", 8.9, 8.7), (19, "Daylight", 9.4, 9.4),
    (20, "The Port", 9.1, 9.1), (21, "Across Anyway", 9.2, 9.2)]
FINAL_SCORE_SUM = "Season 8.9 (round 1: 8.8). Mean of the episodes 9.13 (9.07). Under 9.0: eps 1 and 2 (both locked) and 18."

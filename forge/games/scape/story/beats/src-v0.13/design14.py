# v0.11: the whole-game design session (14 Dec 2026, 12:12am to 5:17am AEDT).
# Only his calls and locks. OPEN items are marked open. Ideas he rejected are left out. No dialogue.

D14_INTRO = "One night, start to finish: the crew, the dungeons and the havens worked out together, and how each one hands on to the next. Everything here is his call or locked by him unless it says open. Nothing here is built yet."

# hidden frame: the only place the frame words appear (exempt in check_words, like HIDDEN_OVERVIEW)
HIDDEN_FRAME14 = ("Havens climb the body centres, dungeons go down the senses and layers of mind, the crew are feelings. "
    "Haven 1 Root (the first haven) · 2 Sacral (Kindlewick) · 3 Solar plexus (the big city: inner sun, so light is its defence; personal power = owning what's yours) · "
    "4 Heart (the refuge: love that tips into control) · 5 Throat (the echoing gorge: truth spoken aloud) · 6 Third eye (the watchers, open) · 7 Crown (open). "
    "Dungeon 1 Sight (observe) · 2 Hearing + Ranger, fear (see by sound) · 3 Smell + witch, disgust (keep foulness out) · 4 Taste + hustler, joy (a taste for more: appetite, ambition) · "
    "5 Touch + Mender, sadness (contact across distance) · 6 Thinking (alone) · 7 Ego + Breaker, anger (anger as justice; the ego's fortress) · "
    "8 Memory (his rename of Storehouse) + Trickster, surprise · 9 Pure awareness (the bottom). "
    "Each feeling becomes the advantage in its own dungeon: fear hears what's coming, disgust keeps the rot out, joy never hesitates, sadness reaches across, anger stands its ground. "
    "Every haven has too much of its own gift, which is the disharmony the rot makes.")

D14_LINKS = [
    ("Each member and their dungeon", "A recruit's next dungeon is their proving ground. The dungeon's rule is the thing their nature is built for, so the player learns the member by needing them."),
    ("Each dungeon teaches one new thing", "Dungeons 1 to 7 each teach something new. Dungeon 8 tests the old lessons together: solvable if you forget, but it rewards everything you've learned."),
    ("Dungeon 4 flips dungeon 1", "The first dungeon rewards watching and waiting. The fourth punishes hesitation. The same skill, turned over."),
    ("Every haven has too much of its gift", "The city has too much drive, the refuge too much care, the gorge too much voice. That excess is what the rot does to a place."),
    ("Each haven has a place in the world", "The city is commerce and science. The refuge is where people go for shelter. The gorge is the court and the world's information hub. People would move between them if the land were safe."),
    ("Dungeons are hidden", "A dungeon is never the haven's known neighbour. Some people know where it is; most don't. Usually hidden or hard to reach."),
]

D14_SPINE = [
    ("Act 1 · loss", "The dog dies, and Grandma is gone."),
    ("Act 2 · reunion", "The spirit dog comes back. A huge moment: a cutscene, the one time the camera comes in close."),
    ("Act 3 · letting go", "In the memory dungeon, his old life appears, Grandma in it, and he has to admit it's a mirage to move on. There's no going back. That makes the ending earned, not wish fulfilment."),
]
D14_ROT = [
    "Generations ago an ancestor opened the door below. The rot got out and spread across the world. That's why every city is built against it, and maybe why the refuge once fell.",
    "Grandma's stones sealed the source again, and she alone kept it penned in the outlands for years.",
    "The boy broke the stones and opened the source. Over five years it gets worse everywhere. His guilt is opening it again, not inventing the rot.",
    "Act 1 never says it. He's never told it's his fault, and at first he doesn't know for sure himself.",
]
D14_EPISODE = [
    ("The episode test (his rule)", "No episode should be one you don't care about in the bigger picture. Every episode needs at least one of three things."),
    ("A moment", "A moment that lingers, like the two spirit lovers reunited in dungeon 5."),
    ("A lesson", "A lesson that carries forward, like the lighthouse episode."),
    ("Care", "Smaller beats that make you care, even if you later forget them."),
    ("Lingering is earned", "Time spent, the player's own hands in it, and meaning built into the play. The night bus was a good little moment that didn't linger, because you weren't in it long enough."),
    ("A standalone can be powerful", "An episode can matter without changing the larger plot."),
]
D14_PARTY_RULES = [
    "Every member gets a dungeon moment that needs their special move (Q), so the player learns to use it.",
    "Every dungeon needs at least a switch to the newest member, who uses their special move to get through.",
    "No lock-and-key: never the wall only the strong one can break. No quick-time events. Nothing conveniently placed.",
    "Never make the player park a character: the crew always follows. Only dungeon 5 splits the party, and the dungeon does it.",
    "Switching: scroll to bring up a strip of the whole crew and pick one, or press 1 to 7 to switch directly.",
    "Party size is open. Everyone he's gathered comes along and works together, with no tag-in rotation (\"feels random\"). He'll find the elegant answer.",
    "Every idea must play. If it doesn't turn into real gameplay, it isn't done.",
    "Build method (from Saturday): each dungeon and haven is built as its own scene in a scene switcher and iterated on its own. The in-betweens come after.",
]

# dungeons: (n, name, member, status, idea, play list, member's part)
D14_DUNGEONS = [
    (2, "The humming dark", "Ranger", "LOCKED",
     "Fight by ear. The scared veteran hears everything, and down here that's the advantage.",
     ["A truly pitch-black room. Hit targets in the dark and they send out sound ripples that show the way. The ripples must read clearly.",
      "Then an ambush in the dark: the Ranger's Target mode aims itself at enemies you can't see. The light comes back when it's cleared.",
      "Open: midway through, or the climax."],
     "Q moment: Target mode, hitting what you can only hear."),
    (3, "The Undercroft (to be reshaped)", "the witch", "LOCKED",
     "The air is the map. Before she joins, the boy reads clean trails against the stench; visible fumes block rooms.",
     ["You find her by following a clean scent to her spotless, warded room deep inside. She is the clean scent, and she can't stand foul air.",
      "Her magic: repulsion, barriers and blue witchfire. Every move shoves things back. Q = forcefield.",
      "Her lesson: a stuck-up witch who has to accept help from outlanders.",
      "Entrance: a golden domed shrine, ornate but rotted and overgrown. Corruption from the very first step.",
      "Open: why she went down there. This reshapes the built dungeon (episode 17) when the dungeons are redone."],
     "Q moment: she raises her forcefield to cross a stench-covered stretch and opens the way on."),
    (4, "The market below", "the hustler", "LOCKED",
     "Hesitation costs. Not about food: it's about hunger for more, the appetite and ambition the hustler lives on.",
     ["All five of his picks, brought in one per floor so it never confuses: closing windows, spirit deals, standing still hurts, streaks pay, cash out or push on.",
      "The underbelly of the neon city, its dark ambition: a spirit market, deals at spirit stalls, neon doors that flicker shut."],
     "His Rush and quick decisions are built for it. His Q moment is still to find."),
    (5, "Dungeon 5", "the Mender", "LOCKED",
     "The dungeon pulls the party apart, the way the rot pulled two spirit lovers apart. It's the one dungeon where switching between everyone is essential, each using what only they can do.",
     ["The walls carry contact. Press one and a glowing handprint shows on the other side; knocks ripple through, a way to talk between split groups. Some doors need both sides pressing the same spot at once.",
      "The lovers' old worn handprints on both sides are their longing and your map: thickest where the wall is thinnest.",
      "The rot numbs: untouched things go grey and cold, and your hand leaves warmth behind.",
      "Finale: the last wall where both prints meet. The party presses from both sides, the wall gives, and the Mender reconnects the spirits.",
      "The lovers are the old king and queen who founded the refuge on love. The fall tore them apart. Reuniting them brings the haven back to life: an out-and-back trip, and the haven visibly softens when you return.",
      "A wholesome moment in its own right. It doesn't ripple through the main plot, and it must not steal the spirit embrace's thunder."],
     "Mender kit (locked): tap = a plain melee hit that stores life in its own bar. Hold = release that life onto an ally. Q = Bond: hits meant for the party go to her, draining the stored life first, never her health, and the hits she takes refill it. Bond drains over time and snaps when the store runs dry. Heal now or save it to shield. Q moment: one group runs a gauntlet while she holds them from the other side."),
    (7, "The crumbling fortress", "the Breaker", "VIBE LOCKED · PLAY CLOSE",
     "The fortress of a wounded pride. Rage here means justice.",
     ["Outside: a grand, guarded gothic gate with gargoyles and piles of what it crushed.",
      "Inside: a beautiful, crumbling, overgrown statue garden that was once magnificent.",
      "Boss: a blind judge with scales, who can't see, only weigh.",
      "Core: the fortress defends itself with idealised stone versions of your own crew. They roam in mixed groups and combo off each other like a perfect party.",
      "They're beaten by embracing a member's WEAKNESS, not another member's strength. It works through simple, readable enemy rules, with no prompts or windows. Any approach works; the flaws work best.",
      "Weight is an extra element beyond the fights, not the whole dungeon.",
      "Parked: \"we're sort of close\". It needs a test scene to play before it's locked."],
     "Q moment: in Beast mode he stays solid ground where the others stagger and fall. Nothing is conveniently placed for him."),
    (8, "Memory", "the Trickster", "LOCKED",
     "A dreamy trip into parts of the world the rot has wiped out, full of fleeting memories and false ones.",
     ["Style: psychedelic southwestern surrealism, a desert mysticism.",
      "Entrance: a dry riverbed valley between cliffs. A heat-wave warble starts as you pass and fades as you truly arrive, and the colour shifts.",
      "An open desert that's really a closed dungeon. What you see isn't where you are. It isn't wide, and it has a clear direction.",
      "The edges loop back with no hard walls. You know you're going the right way when it stops looping. Remembering where you've been this run helps.",
      "False memories give themselves away by visible tells. You never need to recall details from hours ago.",
      "Grandma's mirage: his old life, shown to him. He must admit it's a mirage to move on. The Act 3 letting go.",
      "Open: the ranch on the horizon as your guide."],
     "The Trickster's decoys draw out the fakes: a plot-twist sleight of hand turned back on the dungeon."),
]

# havens: (n, name, status, lines, refs key or None, refs caption)
D14_HAVENS = [
    (3, "The big city", "LOCKED", [
        "Light is its defence against the rot. It never sleeps: restless, heavy neon.",
        "The ferry from Act 1 lands at its port. First comes getting by and surviving; he runs into the hustler fairly soon, but not too soon.",
        "The hustler is a guy who knows a guy who knows a guy. Each link is a distinct slice of city life, and the chain stays short (2 or 3 links). The real one at the end is a scientist.",
        "A running gag: the owner always has an owner above, all the way up.",
        "An interconnected web with no top. Nobody is in charge, so the rot is nobody's problem.",
        "The lesson: everyone hustles and nobody takes responsibility. Real power is owning what's yours, which mirrors the boy's unspoken guilt.",
        "Everyone holds a piece, and nobody puts them together until now. The chain circles back to the hustler, who takes it on with optimism. Now they know what needs doing.",
        "The pieces point to the refuge: the first place they know they must reach (Kindlewick was stumbled on). The scientists explain the rot and prepare them for the wilds.",
        "To get there: a long train along a railway lined with lights through harsh outlands. It stops where it hits a dark patch, and they go on foot.",
        "Never hint at the dog's return as a reason to go."],
     None, "Refs in his notes doc (not in this book yet): a neon rainy metropolis, corner shops, a gritty market, a lab and an aquarium."),
    (4, "The refuge (fourth haven)", "LOCKED", [
        "The warmest haven, and highly cared for. It has a history of falling: its ruins and red trees are a beautiful, quiet melancholy.",
        "Love that tips into control: \"never again\". Immaculate care that is also a rule. Curated grief. Gentle rules for your own good.",
        "\"Not wrong, but not quite right either\": it feels justified, but there's something to justify. Never evil.",
        "The king and queen founded it on love. The fall tore them apart, and the haven rebuilt itself without them, held together by control.",
        "The Mender came here for refuge and holds an important role. Before she joins, she shows the boy somewhere private: access given, not taken. You can't break in; you have to be let in.",
        "The hilltop fountain is the source of the haven's arteries, its water running through the whole place, which is why it's guarded. The statue there is of the king and queen together.",
        "Up a stair through the red trees to the fountain: this is where the dog comes back.",
        "Open: what made it fall."],
     None, "Refs in his notes doc (not in this book yet): a red-brick manor, red-tree stair ruins with waterfalls, a hilltop stone fountain, and a dark red temple hall."),
    (5, "The echoing gorge (fifth haven)", "LOCKED · NEEDS A TEST SCENE", [
        "The world's court and information hub: the culture works like the internet.",
        "The city climbs one side of a deep gorge facing a sheer far cliff. The lower tiers are dense, hung with cloth, and swallow sound. The top is a white stone terrace that faces the cliff and gives a real echo.",
        "The rule: only truths echo; lies don't. Say something you're unsure of and you learn whether it's true.",
        "The climb is the theme. The lower tiers have wide rows and short steps; the higher you go, the narrower the rows and the taller the stairs. Up, and a bit sideways. Never boring.",
        "Below is the dark web: anonymous and risky, where the real stuff can be. The middle rows are common knowledge anyone can edit. The terrace is where sources get tested.",
        "Echo chambers below, rumours that twist by evening, noticeboards ten deep, personas in the fringes, rabbit holes in the archive.",
        "Palette: clean white stone at the top, dirtier bone and hazy gold in the cloth-hung parts.",
        "The confession: he searches every hall and nothing rings true. Frustrated, he says the real thing aloud, the thing he wasn't sure of. It's the first thing that echoes, and it points him inward to dungeon 6.",
        "The crew don't care that it's his fault: the hustler respects him owning it, and the Mender understands. It breaks Grandma's way of protecting by silence.",
        "They arrive in the belly of the bowl through an underpass, on an old path that's dangerous now."],
     "d14_h5refs", "His refs: a hazy golden stair street, a spiral tower of stacked rooms, a mossy waterfall gorge with a white temple, a crowded tavern, and a grand archive at night. Read together as one picture."),
]

D14_OPEN = [
    ("Act 2's mission", "Act 2 doesn't have a full mission yet. Start here next session."),
    ("The in-betweens", "How the refuge leads to dungeon 5, why they leave the refuge, the underpass to the gorge, the gorge to dungeon 6, the end of Act 2, and the turn into Act 3."),
    ("A draft spine (one option, not locked)", "What the rot is (the city) > how it was survived (the refuge) > where it comes from (the gorge) > it's in him (dungeon 6)."),
    ("The sixth haven", "\"The watchers\": an observatory of seers who have too much foresight and stopped trying. He likes the look, which matches the fortress. None of the play seeds landed yet."),
    ("The last haven", "Open."),
    ("Dungeon 7", "Needs a test scene. The play is close but not locked."),
    ("Party size", "Open, his to think through."),
    ("Smaller opens", "Why the witch went down; what made the refuge fall; the hustler's Q moment; the ranch on the horizon in Memory; whether the witch's forcefield grows to cover the party (he likes it, not confirmed)."),
]
D14_D7REFS = ["d14_d7a", "d14_d7b", "d14_d7c"]

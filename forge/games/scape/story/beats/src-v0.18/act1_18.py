# ---- v0.18: the new Act 1 (his locks 19-24 Dec). LOCKED = his yes; DRAFT = proposed, buildable, his to judge.
from act1_data import *
def _st(v): return '<i class="lk1">LOCKED</i>' if v else '<i class="dr1">DRAFT</i>'
def tri18(t, small=False):
    rows = "".join(f'<p><u>{l}</u><q>{E(x)}</q>{_st(v)}</p>' for l, (x, v) in zip(("PARABLE", "LEARNS", "PRINCIPLE"), t))
    return f'<div class="zmean tri18"><span>WHAT IT MEANS · NEVER SAID IN THE GAME</span>{rows}</div>'
def _what(xs): return '<div class="wh18">' + "".join(f'<div class="zb{"" if v else " dft"}">{E(x)}{"" if v else _st(v)}</div>' for x, v in xs) + '</div>'
ZN = {z["id"]: z for z in ZONES}
def live18(n, t):   # six moments from the live game, in play order, in the same boxes as episodes 1 to 3
    b = "".join(f'<div class="shotw fr-cream"><img src="{_im(k)}"/><div class="cap">{E(c)}</div></div>' for k, c in live6(n))
    page(f'''<div class="eph"><span class="rn">E{n:02d}</span><div><div class="rnm">{E(t.upper())}</div><div class="rw">In play order · {bchip("yes")} live game {LIVE_BUILD}{" · mine rooms in progress, shown as of v0.88" if n == 13 else ""}</div></div></div><div class="epg lv18">{b}</div>''', f"Act 1 · E{n:02d} · {t}, in the game", cls="epp")
def ep18(e):
    n, z, t, line, pic, cap, tri, what, op = e
    if "L" in LIVE[n]: pic, cap = LIVE[n]["L"]
    page(f'<div class="zimg ep18i"><img src="{_im(pic)}"/><div class="zcap">{E(cap)}</div></div><div class="ztxt ep18t"><div class="zk">EPISODE {n} · {E(ZN[z]["n"].upper())}</div><h2 class="zt zt18">{E(t)}</h2><p class="zl">{E(line)}</p>{tri18(tri)}{_what(what)}{_open(op)}</div>', f"Act 1 · E{n:02d} · {t}", cls="z z18")
def zone18(zid, pics, beats, op=()):
    z = ZN[zid]
    side = "".join(f'<img src="{_im(k)}"/>' for k in pics)
    page(f'<div class="zimg ep18i"><img src="{_im(z["pic"])}"/>{f"<div class=zsmall>{side}</div>" if side else ""}</div><div class="ztxt ep18t"><div class="zk">ACT 1 · EPISODES {z["eps"].upper()}</div><h2 class="zt">{E(z["n"])}</h2><p class="zl">{E(z["place"])}</p>{tri18(z["tri"])}{_beats(beats)}{_open(op)}</div>', f"Act 1 · {z['n']}, the country", cls="z z18")

# the season
cards = "".join(f'<div class="zc zc18"><img src="{_im(z["pic"])}"/><div class="zch">{E(z["n"])}</div><div class="zcl"><b>Episodes {z["eps"]}</b><br>{E(z["feel"])}</div></div>' for z in ZONES)
page(f'<h2 class="pt">ACT 1 · THE WORLD GETTING BIGGER</h2><div class="z3 z5">{cards}</div><p class="zf18">Low valley, dark cliffs, a town of light, then the sea.</p><p class="zf18 sub">Twenty-one episodes. Each is its own small story, and every country gets a few.</p>', "Act 1 · the season", cls="z z18")
# the light theme (Ashah, 24 Dec 6:08pm): forge/games/scape/vision/light-theme-v1.0.md
def _lt(p, who, light, k): return f'<div class="lt18">{p}<b>{E(who)}</b><span>{E(light)}</span>{_st(k)}</div>'
_pt = lambda k: f'<img class="pxl" src="img/{CREWIMG[k]}"/>'
page(f'''<h2 class="pt">EACH WITH THEIR OWN LIGHT</h2><div class="lt18w">{_lt('<img class="pxl" src="img/m_boy0.png"/>', "The boy", "Lamp light", 1)}{_lt(_pt("ranger"), "The Ranger", "No light, or fireflies", 1)}{_lt(_pt("witch"), "The witch", "Fire light", 1)}{_lt(_pt("hustler"), "The hustler", "City lights", 1)}{_lt(_pt("mender"), "The Mender", "An ember", 0)}{_lt(_pt("breaker"), "The Breaker", "Car lights", 1)}{_lt(_pt("trickster"), "The Trickster", "A will-o'-wisp", 0)}</div>
<div class="lt18b">{_beats(["He takes the lamp, follows its light to the runes, and crosses the country of darkness.", "Each of the crew shows him another way to handle the dark.", "Then he has to hang the lamp up to go into the dark. He goes in with none of them."])}</div><p class="zf18">Light is a comfort you eventually let go of.</p>''', "Whole game · the light", cls="z z18")
def _c(z):
    if z["id"] == "ranch": r = [(1, "Three days at the ranch"), (2, "The spirit wood"), (3, "When things get crazy")]
    else: r = [(e[0], e[2]) for e in EPS if e[1] == z["id"]]
    return f'<div class="se18"><div class="zk">{E(z["n"].upper())}</div>' + "".join(f'<a href="#{sid(f"Episode {n} in depth" if n < 4 else f"Act 1 · E{n:02d} · {t}")}"><b>{n}</b>{E(t)}{" <i>dungeon</i>" if n in (2, 13, 17) else ""}</a>' for n, t in r) + '</div>'
page(f'<h2 class="pt">THE 21 EPISODES</h2><div class="se18w">{"".join(_c(z) for z in ZONES)}</div><p class="zf18">Each episode settles three things first: its parable, what the player learns, and its principle. Then its A story, its B, and one moment.</p><p class="zf18 sub">Titles are working titles.</p>', "Act 1 · the season", cls="z z18")
trio18("Act 1 · who they are", "AGES ACROSS THE THREE ACTS", [
    (stage18(["m_boy0"], "f1", 8), "The boy", "10, then 15, then 20. By Act 3 he's the age the Ranger was in Act 1, and his outline looks like his."),
    (stage18(["m_ranger0"], "f2", 8), "The Ranger", "20, then 25, then 30. His dad died when he was the boy's age."),
    (f'<div class="zst18 f3"><img class="pxl" src="img/{CREWIMG["witch"]}" style="height:260px"/></div>', "The witch", "15, then 20, then 25. A teenager who thinks the boy is a nuisance.")],
    "Three outsiders who find each other. Nobody ever says so.")

# the ranch
trio18("Act 1 · the ranch, two additions", "THE RANCH · TWO THINGS TO ADD", [
    (pic18("ranch_night"), "The lamp", "Days 1 to 3: he takes Grandma's lamp out on each adventure. It's his glow at night. Before bed she has him hang it back on its hook."),
    (pic18("haven_arrive"), "Errands to the haven", "They send him up to the haven, and to other parts of the valley. He meets people and leaves threads open. Once she's gone, the haven is a hunch he already has."),
    (pic18("woodcutter_night"), "Then nobody's there", "He never hangs the lamp up again. He takes it with him. In bed he lies awake and hops straight out: only players who try will find it.")],
    "Everything else in episodes 1 to 3 stays exactly as it is.",
    ["Which errands go where on the new land.", "In the live game he now hangs the lamp up on the last night and takes it down in the morning. Does that soften letting it go in dungeon 8?"])

# the valley
zone18("valley", [], ["The home you knew, turned. People and places from the errands come back changed.", "After Grandma, he's lost. Nothing says go to the haven; it's a hunch.", "The boy is never the centre. The town blames outlanders in general.", "Things open up by what you've found, not by a set order. A challenge, never a maze."])
trio18("Act 1 · the valley, how it turns", "THE VALLEY · IT STARTS TO ROT", [
    (pic18("haven_gate"), "First, green", "Lush. The errand days. The rot only starts to show after the dog and Grandma are gone."),
    (pic18("v_turn"), "Then, turning", "Sick tree, cut roots, sick land. Autumn colours and warmth in the decay. When he leaves it's clearly changing, not dead."),
    (pic18("sn007_024"), "Years on, desert", "In Memory he finds the ranch standing in sand, and believes it. He saw it begin.")],
    "He walks out while it's still turning. Did he leave it to ruin?")
trio18("Act 1 · haven 1, the layout", "HAVEN 1 · HOW IT'S LAID OUT", [
    (pic18("square_pond"), "In through the gates", "The market district: stalls, the koi ponds, the town hall."),
    (pic18("haven_arrive"), "Up the steps", "The residential district. The great tree is its centrepiece, with the town built round it."),
    (pic18("haven_gate"), "Under the wall", "On the market side, roots break through the wall. Outlanders shelter there, and so does he. His first rest there is one light moment, not an episode.")],
    "Keep the haven as it's built, and grow it around the tree. He never sleeps by the tree: the town wouldn't allow it.")
hero("Act 1 · haven 1, the family tree", "HAVEN 1 · THE TREE", "The town's living record", "Families carve their names in it, the way lovers do. The more it grows, the more names it holds.",
     ["He knows he isn't on it. He's an outlander, and always was.", "One limb has been sawn off. A family was cut out.", "It has stopped growing. The top is crammed with names.", "Two or three houses stand empty, kept for a name."],
     ["v_tree"], None, None, "LOCKED", cap="Stand-in, from his pins. The real tree isn't drawn yet")
page(f'''<h2 class="pt">HAVEN 1 · DRAFTS TO JUDGE IN PLAY</h2><div class="se18w dr18"><div class="se18"><div class="zk">SIGNBOARDS</div><p>Six founding families. A bold painted board by each door, and the same symbol carved on the tree. Empty houses keep faded ones.</p></div><div class="se18"><div class="zk">TWO STORIES</div><p>The town hall holds the official list of founders. The tree holds the true one.</p></div><div class="se18"><div class="zk">THE OLD MARK</div><p>The mark from the broken stones is carved where the roots break the wall. In plain view. Nobody connects it but the player.</p></div><div class="se18"><div class="zk">THE PHOTO WALL</div><p>One pale square where a picture used to hang. It matches the empty house from episode 4.</p></div></div><p class="zf18">Proposed, not settled. Fine to build. Easy to pull out.</p>''', "Act 1 · haven 1, drafts", cls="z z18")
# cliff country
zone18("cliff", [], ["For the boy it's grief. He's down and out. Nothing here is a bummer for its own sake.", "Arrows, a figure on a cliff, and more and more fireflies: he's less alone the higher he goes.", "Two dangers out here: the spirits he let loose, and what spills from the mine.", "The mine runs from this shadow side to the sunset side. Kindlewick is the light at its end.", "Goats and jokes only come once the Ranger's with him."])
trio18("Act 1 · the first sleep", "HIS FIRST SLEEP SINCE GRANDMA", [
    (pic18("lv_e11_5"), "A spot by the fire", "The cliff folk give him a place outside. Press Enter and he lies down."),
    (stage18(["m_ranger0"], "f2", 8), "The Ranger stays up", "He sits. He keeps looking round, the way he always does. Fade to black."),
    (pic18("lv_e11_6"), "Morning", "The Ranger is still up. He never slept. That's the whole scene.")],
    "Three nights asleep at the ranch, then none, then this. Much later, the Ranger finally sleeps.")
# Kindlewick
zone18("kindlewick", [], ["Fireflies on the cliffs, moths here. You're one of them.", "It welcomes you. The opposite of the first haven, and it stays that way.", "Devoted, not villains. They love the light so much they emptied the mountain for it.", "Keep the town as it's built. Reorganise it, don't redraw it.", "The Ranger and the witch bond over Kindlewick, and make it light for each other. The boy sits in the middle."])
trio18("Act 1 · Kindlewick, three fires", "THREE FIRES", [
    (pic18("kw_night"), "Kindlewick's flame", "Natural. Made by hand from wax and wick. Honest, carried, kept."),
    (pic18("d3_blue"), "The witch's blue", "Pure. It looks cold and burns hottest. The town calls it dangerous, though its dome was built with it."),
    (pic18("d3_fumes"), "The king's green", "Toxic. Blue fire gone rotten. It feeds the stench.")],
    "Fire makes things and unmakes them. All of Kindlewick country turns on that.")
trio18("Act 1 · Kindlewick, the war notice", "AN OLD NOTICE ON A WALL", [
    (pic18("s8_kw_day"), "The recall", "In the war with the cliffs, Kindlewick called every light-keeper home. The outlands were left dark."),
    (stage18(["m_ranger0"], "f2", 8), "The Ranger stops", "He stands there and says nothing. You see how bitter he is, and why."),
    (pic18("ranch_night"), "The note under it", "One outland post still burned after the recall. The light was not theirs.")],
    "Never the lamp, never the ranch by name. A player who remembers Grandma may work it out.")
trio18("Act 1 · the lamp", "THE LAMP · START TO FINISH", [
    (pic18("ranch_night"), "Only the trader knows it", "The haven's market trader spots the maker's mark, and takes it for work from over the mountain."),
    (pic18("kw_night"), "Not one of theirs", "Kindlewick doesn't know the mark. It's old outland work, no more. The dome carries the same star."),
    (pic18("p_lanes"), "Its maker", "A smuggler on the old fire masters' roads. That was Grandma's merchant all along.")],
    "It never draws danger. Nobody else remarks on it. After this he just carries it, for years.")
# the port
zone18("port", ["p_cove"], ["Nobody's from here, so there are no old wounds for the rot to pour into.", "Salt of the earth: humble people helping each other. Salt in the air is a quiet extra. Nobody mentions it.", "Only this port is safe. Others aren't.", "The boy is pulled both ways. What he let out is what tips him onto the boat."])
for e in EPS:
    if e[1] in DONE18: ep18(e); live18(e[0], e[2])
page(f'''<img class="cov-bg" src="img/map_v21.jpg"/><div class="cov-shade"></div><div class="zopen"><div class="zk">THE OLD BUILD · EPISODES 4 TO 21</div><h1 class="zh1">What the new<br>Act 1 replaces</h1>
<p class="zl">These still play in the live game until the new ones ship. Kept so anything worth saving can come across. Never build from these pages.</p></div>''', "Old build", cls="z")

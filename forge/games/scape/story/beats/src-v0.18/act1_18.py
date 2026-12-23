# ---- v0.18: the new Act 1 (his locks 19-24 Dec). LOCKED = his yes; DRAFT = proposed, buildable, his to judge.
from act1_data import *
def _st(v): return '<i class="lk1">LOCKED</i>' if v else '<i class="dr1">DRAFT</i>'
def tri18(t, small=False):
    rows = "".join(f'<p><u>{l}</u><q>{E(x)}</q>{_st(v)}</p>' for l, (x, v) in zip(("PARABLE", "LEARNS", "PRINCIPLE"), t))
    return f'<div class="zmean tri18"><span>WHAT IT MEANS · NEVER SAID IN THE GAME</span>{rows}</div>'
def _what(xs): return '<div class="wh18">' + "".join(f'<div class="zb{"" if v else " dft"}">{E(x)}{"" if v else _st(v)}</div>' for x, v in xs) + '</div>'
ZN = {z["id"]: z for z in ZONES}
def ep18(e):
    n, z, t, line, pic, cap, tri, what, op = e
    page(f'<div class="zimg ep18i"><img src="{_im(pic)}"/><div class="zcap">{E(cap)}</div></div><div class="ztxt ep18t"><div class="zk">EPISODE {n} · {E(ZN[z]["n"].upper())}</div><h2 class="zt zt18">{E(t)}</h2><p class="zl">{E(line)}</p>{tri18(tri)}{_what(what)}{_open(op)}</div>', f"Act 1 · E{n:02d} · {t}", cls="z z18")
def zone18(zid, pics, beats, op=()):
    z = ZN[zid]
    side = "".join(f'<img src="{_im(k)}"/>' for k in pics)
    page(f'<div class="zimg ep18i"><img src="{_im(z["pic"])}"/>{f"<div class=zsmall>{side}</div>" if side else ""}</div><div class="ztxt ep18t"><div class="zk">ACT 1 · EPISODES {z["eps"].upper()}</div><h2 class="zt">{E(z["n"])}</h2><p class="zl">{E(z["place"])}</p>{tri18(z["tri"])}{_beats(beats)}{_open(op)}</div>', f"Act 1 · {z['n']}, the country", cls="z z18")

# the season
cards = "".join(f'<div class="zc zc18"><img src="{_im(z["pic"])}"/><div class="zch">{E(z["n"])}</div><div class="zcl"><b>Episodes {z["eps"]}</b><br>{E(z["feel"])}</div></div>' for z in ZONES)
page(f'<h2 class="pt">ACT 1 · THE WORLD GETTING BIGGER</h2><div class="z3 z5">{cards}</div><p class="zf18">Low valley, dark cliffs, a town of light, then the sea.</p><p class="zf18 sub">Twenty-one episodes. Each is its own small story, and every country gets a few.</p>', "Act 1 · the season", cls="z z18")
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
    ["Which errands go where on the new land."])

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
for e in EPS:
    if e[1] in DONE18: ep18(e)
page(f'''<img class="cov-bg" src="img/map_v21.jpg"/><div class="cov-shade"></div><div class="zopen"><div class="zk">THE OLD BUILD · EPISODES 4 TO 21</div><h1 class="zh1">What the new<br>Act 1 replaces</h1>
<p class="zl">These still play in the live game until the new ones ship. Kept so anything worth saving can come across. Never build from these pages.</p></div>''', "Old build", cls="z")

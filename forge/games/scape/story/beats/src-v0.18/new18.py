# ---- v0.18: dungeons 2 and 3 brought up to his 19-24 Dec locks, plus one page per enemy family (his 19 Dec rule).
# Only his calls are stated as fact. Anything he hasn't settled sits in a STILL OPEN box.
def _open(xs): return f'<div class="znotes zopn"><div class="znh">STILL OPEN</div><ul>' + ''.join(f'<li>{E(x)}</li>' for x in xs) + '</ul></div>' if xs else ''
def _spr(k, px): 
    from PIL import Image as _I
    im = _I.open(os.path.join(HERE, '..', 'build', 'img', k + '.png')); return f'<img class="pxl" src="img/{k}.png" style="width:{im.width*px}px;height:{im.height*px}px"/>'
def trio18(sec, title, cols, foot, openq=()):
    c = "".join(f'<div class="zc zc18">{pic}<div class="zch">{E(h)}</div><div class="zcl">{E(t)}</div></div>' for pic, h, t in cols)
    page(f'<h2 class="pt">{E(title)}</h2><div class="z3">{c}</div><p class="zf18">{E(foot)}</p>{_open(openq)}', sec, cls="z z18")
def pic18(k): return f'<img src="img/{k}.jpg"/>'
def stage18(ks, cls, px=3): return f'<div class="zst18 {cls}">{"".join(_spr(k, px) for k in ks)}</div>'
def family(sec, kicker, title, lede, beats, rows, cls, openq, px=3, scale=("m_boy0", "m_ranger0")):
    out = ""
    for row in rows:
        out += '<div class="frow">' + "".join(f'<div class="fig"><div class="figs">{"".join(_spr(k, px) for k in ks)}</div><b>{E(n)}</b><span class="t{t}">{ {"k":"KEPT","w":"IN WORK","g":"IN THE GAME"}[t] }</span></div>' for n, ks, t in row) + '</div>'
    sc = "".join(_spr(k, px) for k in scale)
    page(f'<div class="fam18 {cls}"><div class="fsc">{sc}<i>for scale</i></div>{out}</div><div class="ztxt"><div class="zk">{E(kicker)}</div><h2 class="zt zt18">{E(title)}</h2><p class="zl">{E(lede)}</p>{_beats(beats)}{_open(openq)}</div>', sec, cls="z z18")

# ---- dungeon 1 family (already in the game)
family("Enemies · dungeon 1", "ENEMY FAMILY · DUNGEON 1", "The wood's spirits", "Upset, not evil. You calm them; you never kill them.",
       ["Every one breathes open and guarded. Wait for the open.", "Pip lunges. Moss throws orbs. Elder fans them out.", "Once the stones break, they're loose. They're the first danger he meets at the dam."],
       [[("Pip", ["m_pip0"], "g"), ("Moss", ["m_moss0"], "g"), ("Elder", ["m_elder0"], "g")]], "f1", ["The big one at the dam still needs its picture here."], px=6)

# ---- dungeon 2: the mine
hero("Act 1 · dungeon 2, the mine", "DUNGEON 2 · CLIFF COUNTRY", "The mine", "An old mine, sealed off, eaten by shadow. The only way through the mountain.",
     ["Kindlewick and the cliff folk dug out its glowing ore. That's why it's pure dark.", "The rot poured into that old wound, and now it spills out.", "Seven to nine rooms. The dark in here is a substance."],
     ["sn003_005", "sn003_004", "d2_rock"], "ranger", ("Target mode", "He plants, and fires at what he hears. The boy covers him."), "LOCKED",
     cap="His refs, for timber and crystal light. The mine itself is far darker.")
trio18("Act 1 · dungeon 2, room by room", "THE MINE · THREE KEY ROOMS · IN PROGRESS", [
    (pic18("sn003_004"), "The first room", "You can't see the floor. The lamp reaches arm's length. A sound comes first, from its own side; its ripple follows a beat later. Shadows only."),
    (stage18(["m_bell0", "m_choir0"], "f2", 2), "Two mini-bosses", "The great bell and the great choir. Both are great skull-flames: they light the room, and their light pulls you toward the shadows."),
    (pic18("ho_heard"), "The boss: the hanging one", "A great shadow where the light seam once glowed brightest. It swings from the roof, and then you're inside its mouth.")],
    "The final blow is the first swing they ever pass. Either one can finish it.",
    ["Draft: the bell comes earlier, the choir deeper. Both are built, as drafts.", "In progress: Ashah played the mine on 25 Dec. Coming: about twice as many rooms, each much shorter, each teaching one new thing."])
trio18("Act 1 · dungeon 2, what it means", "WHY IT HAS TO BE THE MINE", [
    (stage18(["m_ranger0"], "f2", 8), "It's his wound", "The war's grave, tied to his dad. The Ranger faces it here. The spill threatens his country, so he has no choice."),
    (pic18("d2_rock"), "People made this dark", "Kindlewick and the cliff folk took the light out of the mountain. Shadows moved in."),
    (pic18("kw_night"), "Light at the end", "It runs from the mountain's shadow side to the sunset side. Once the boss falls, the tunnel's end glows, and fireflies start to live here again.")],
    "A rite of passage: down into the dark, out into Kindlewick's light.")
family("Enemies · the mine's shadows", "ENEMY FAMILY · THE MINE", "The shadows", "Truly black. Part of the dark, until light catches an edge.",
       ["Heard before seen. Their ripples come first.", "White shows rarely: when one is lit, close, or about to strike.", "Never quite solid. Their edges melt into the floor."],
       [[("Shadow grunt", ["m_grunt0", "m_grunt1"], "k"), ("Masks", ["m_masks0", "m_masks1"], "k")],
        [("Hollow", ["m_hollow0", "m_hollow1"], "k"), ("Watcher", ["m_watcher0", "m_watcher1"], "w")],
        [("Gathering, the wave", ["m_wave0", "m_wave1"], "w"), ("Gathering, the maw", ["m_maw1"], "w")]], "f2",
       ["How each one fights.", "One more shape, tall and spindly, is still in work."], px=3)
family("Enemies · the skull-flames", "ENEMY FAMILY · THE MINE", "The skull-flames", "The only light down there, and it isn't safe.",
       ["They light the scene, and draw you toward the shadows.", "They come after the first room. The two great ones are both mini-bosses.", "The lamp is different: it never lures and never lets you down."],
       [[("Flare-burst", ["m_flare0", "m_flare1"], "k"), ("Wisp", ["m_wisp0", "m_wisp1"], "k"), ("Lantern", ["m_lantern0", "m_lantern1"], "k"), ("Trio", ["m_trio0", "m_trio1"], "k")],
        [("Mini-boss: the great bell", ["m_bell0"], "k"), ("Mini-boss: the great choir", ["m_choir0"], "k")]], "f2",
       ["Where they sit. Draft: the bell earlier, the choir deeper.", "How the bell and the choir attack. Both are built, as drafts."], px=3)

def bstep(imgs, w): return '<div class="bst">' + "".join(f'<div class="bs" style="width:{w}px">{pic}<b>{i}. {E(h)}</b><i class="{"lk1" if k else "dr1"}">{"LOCKED" if k else "DRAFT"}</i><span>{E(t)}</span></div>' for i, (pic, h, t, k) in enumerate(imgs, 1)) + '</div>'
page(f'''<div class="fam18 bosp f2">{bstep([(pic18("ho_seam"), "It arrives", "A flare catches a split in the wall, and one eye. Then it's gone.", 1), (pic18("ho_hang"), "It hangs", "It swings from the roof. You follow it by sound.", 1), (pic18("ho_heard"), "It heard you", "It stops dead and opens its eyes. Move.", 0),
 (pic18("ho_bite"), "It bites", "It lands where the last sound was.", 0), (pic18("ho_in"), "Inside its mouth", "It lets go of the roof. Sound comes from everywhere.", 0), (pic18("ho_end"), "The eye opens", "The first swing they ever pass lands here.", 1)], 226)}</div><div class="ztxt"><div class="zk">BOSS · THE MINE</div><h2 class="zt zt18">The hanging one</h2>
<p class="zl">The great shadow, head down from the roof, where the richest light was dug out.</p>{_beats(["You only ever get it in pieces, when a flare goes off.", "Inside its mouth it throws false sounds. The ones with no ripple are lies.", "The Ranger or the boy can land the last blow: play one, pass to the other.", "Then light shows at the tunnel's end, and fireflies come back."])}{_open(["In progress: Ashah wants it as spirit and shadow, never a physical mouth. This fight is being reworked.", "Steps 3 and 4 were added after Ashah said yes to the rest."])}</div>''', "Enemies · the hanging one", cls="z z18")

trio18("Act 1 · the great bell, as built", "THE GREAT BELL · IN PROGRESS · AS BUILT TO v0.88", [
    (stage18(["m_bell0", "m_bell1"], "f2"), "It takes the bell's shape", "The hoist hall. The shift bell is gone from its yoke. Two tolls in the dark, then a flame lights where it hung."),
    (pic18("r9_bell"), "Toll, snuff, swing", "The dong comes first, and its ring hurts a beat later. Or its flame goes out, it taps three times, and drops on you. Hug it and the skull swings."),
    (pic18("r9_bellend"), "One breath of light", "The flame runs back into every empty socket. The skull drops down the shaft, and the lights go out one by one.")],
    "It sags after each attack. That's the best time to hit.", ["In progress: Ashah played the mine on 25 Dec. The best fight in the mine. It gets twice as long, with new phases."])
trio18("Act 1 · the great choir, as built", "THE GREAT CHOIR · IN PROGRESS · AS BUILT TO v0.88", [
    (pic18("r9_choir"), "Seven voices", "Past the breach, stone grown like organ pipes. Seven small flames sing under it, each with its own note and its own line across the floor."),
    (pic18("r9_voice"), "Find them by ear", "They go quiet and scatter. Each one you put out is a note gone from the chord, and a line of floor that's safe for good."),
    (pic18("r9_choirend"), "The stone lights up", "The seven come home one note at a time, and the stone they sang under takes each one up.")],
    "The mine's second mini-boss, deeper than the bell.", ["In progress: Ashah played the mine on 25 Dec. The weakest fight in the mine. It gets reworked with what makes the bell work."])
trio18("Act 1 · the hanging one, as built", "THE HANGING ONE · IN PROGRESS · AS BUILT TO v0.88", [
    (pic18("r9_heard"), "It hunts by ear", "Your fists go straight through it. Hit an ore cart and get away: the ring shows the whole hall, it bites the iron, and the Ranger shoots."),
    (pic18("r9_eye"), "Lost in its mouth", "Several knocks sound like the Ranger. Only the real one leaves a ripple. Find him three times, and the eye opens."),
    (pic18("r9_dawn"), "Daylight", "The first swing that ever lands is the last one. Fireflies come in, fill the empty sockets, and stay.")],
    "Its own bites and the Ranger's bolts wear it down.", ["In progress: Ashah played the mine on 25 Dec. The mouth is too physical. Its new shape: a shadow only lamp light can show, striking as echoes along the rails, breaking into small shadows and gathering again. Three times as long.", "Open: do the boy and the Ranger land the last blow together?"])

trio18("Act 1 · the broken crossing, as built", "THE BROKEN CROSSING · IN PROGRESS · AS BUILT TO v0.88", [
    (pic18("r9_heart"), "Stay by him", "The Ranger hears them, lifts his bow, and can't. His heartbeat rings out ragged and loud. Stand by him and fight, and it settles."),
    (pic18("r9_hears"), "He hears it", "He shuts his good eye and turns his head. One knock, and its ring draws the whole hall for him."),
    (pic18("r9_him"), "Then you are him", "Stand still and he plants. A sound, a ring, a bolt. Planted, he can't look after himself, so the boy covers him.")],
    "You can't get past without it. It comes after the first room, before the bell.", ["In progress: Ashah played the mine on 25 Dec. Great idea, confusing to play. It gets short and clear, and a room before it teaches playing as the Ranger."])

trio18("Act 1 · out of the mine, as built", "OUT OF THE MINE, DOWN TO KINDLEWICK · AS BUILT, v0.99.28 · DRAFT", [
    (pic18("wk_shelf"), "The far side", "The mine lets go of them on the back of its own hill, at the end of the day. Old rails, an ore cart, a shelf with a view."),
    (pic18("wk_lights"), "The town's lights come up", "The sun goes down as he walks. Across the lake the lamps come on along Kindlewick's wall, and they lie on the water."),
    (pic18("wk_gate"), "Round the lake", "Down the steps and along the shore to the gate. Fireflies come with them. The label top left is new: the act and the episode.")],
    "Only once the mine is done. It joins episode 13 to episode 14.", ["Ashah asked for this walk on 25 Dec. How it plays hasn't been judged yet."])

# ---- dungeon 3: the shrine
hero("Act 1 · dungeon 3, the shrine", "DUNGEON 3 · KINDLEWICK'S OUTSKIRTS", "The golden shrine", "A famous dome, built by the old masters of fire. Beautiful from outside, rotten from the first step.",
     ["The lamp's mark and the town's legend of the dome lead them here. They expect a wonder.", "It's in the outskirts, not under the town. In, then back out."],
     ["sn003_008", "d3_ent", "sn004_009"], "witch", ("Forcefield", "A fume pool too thick to burn. She shields herself and crosses it alone."), "LOCKED",
     cap="His ref, the first build of the entrance, and his shrine room ref")
trio18("Act 1 · dungeon 3, two halves", "THE SHRINE · IT TURNS HALFWAY", [
    (pic18("d3_clear"), "First, follow clean air", "Clean trails and scorch marks are her work. They lead to the witch, deep inside and stuck."),
    (pic18("d3_fumes"), "Then, follow the stench", "Now it's the map. Only she can cross it, so she leads toward the thing that disgusts her most."),
    (stage18(["m_king0"], "f3", 3), "The skeleton king", "An old master of her craft whose blue fire rotted green. He is the source of the stench.")],
    "Beat him and the air clears. His flame turns blue again as he fades.")
trio18("Act 1 · meeting the witch, as built", "MEETING THE WITCH · AS BUILT, v0.47 TO v0.88 · DRAFT", [
    (pic18("r9_wall"), "You meet her by what she does", "A spirit blocks her clean trail, and your fists do nothing. From behind her blue wall she knocks the stench off it."),
    (pic18("r9_burn"), "Letting you in costs her", "The stench follows you in. She shoves, you strike. Then she burns, and can't look after herself. Keep the small ones off her."),
    (pic18("r9_cross"), "Then you are her", "She crosses the thick pool alone inside her field. Every push thins it. She lights the old hearth, and the pool drains away.")],
    "She's warmer to the Ranger than to the boy.", ["Ashah hasn't judged how any of this plays yet."])
hero("Act 1 · dungeon 3, how a room goes", "DUNGEON 3 · THE LOOP", "Shove, strike, burn", "In the fumes the mutated spirits can't be hurt. She changes that.",
     ["She shoves them out of the fumes, and they open up. The crew strikes.", "Then she burns the room clean. She can't burn and fight at once: that's how she got stuck.", "Deep in, she can only hold the stench back.", "Blue is pure fire. Green is toxic fire.", "She came because she couldn't stand seeing her craft's finest work spoiled."],
     ["d3_blue"], None, None, "LOCKED", cap="First room, as built so far")
family("Enemies · the shrine's spirits", "ENEMY FAMILY · THE SHRINE", "The mutated spirits", "Once lovely. The fumes made their ugliness show.",
       ["Stronger, even untouchable, inside the stench.", "Each one you beat turns back into its clean blue self.", "Blue never means hostile."],
       [[("Grinner", ["m_grin0", "m_grin1"], "k"), ("Floating eye", ["m_eye0", "m_eye1"], "k"), ("Turning back", ["m_half0", "m_half1"], "k"), ("Bloom", ["m_bloom0", "m_bloom1"], "k")],
        [("Mourner", ["m_mourner0", "m_mourner1"], "k"), ("Pufflings", ["m_pufflings0", "m_pufflings1"], "k")],
        [("Trail", ["m_trail0", "m_trail1"], "k"), ("Reek", ["m_reek0", "m_reek1"], "k")]], "f3",
       ["The second mini-boss. The incense keeper is built, as a draft. The first is the thunderhead, next page."], px=3)
page(f'''<div class="fam18 bosp f3">{bstep([(_spr("m_th_idle", 2), "It drifts", "A reek grown big, floating over you.", 1), (_spr("m_th_tell", 2), "It fills", "The floor lights up where it will rain. Step off the ring.", 0), (_spr("m_th_rain", 2), "It rains stench", "Wait it out.", 1),
 (_spr("m_th_empty", 2), "It's empty", "It hangs low. Hit it now.", 0), (_spr("m_th_clean", 2), "It heals", "Back to its clean blue self.", 1)], 226)}</div><div class="ztxt"><div class="zk">FIRST MINI-BOSS · THE SHRINE</div><h2 class="zt zt18">The thunderhead</h2>
<p class="zl">The reek, grown into a storm.</p>{_beats(["Ashah's pick for now. It has to stay easy to swap.", "The other five are kept: the gulp, the ring, the keeper, the censer, the font.", "Like the others here, it can't be hurt inside the fumes until she shoves it clear."])}{_open(["Ashah hasn't judged how the fight runs. Next page.", "The second mini-boss. The keeper is built for now."])}</div>''', "Enemies · the thunderhead", cls="z z18")
trio18("Act 1 · the thunderhead, as built", "THE THUNDERHEAD · AS BUILT, v0.45 TO v0.88 · DRAFT", [
    (stage18(["m_th_idle"], "f3"), "It follows you", "Its shadow slides over the worn gold floor. It swells, a ring lights up, it rains, then hangs low and empty."),
    (pic18("r9_rain"), "You choose where it rains", "Rain over a blue flame burns. It's a big hit and a longer opening, and that flame is out for a while."),
    (pic18("r9_calm"), "It goes to sleep", "It turns back into a small cloud, rains the room clean, and lifts away.")],
    "The blue flames hint at the witch's fire before you meet her.", ["Ashah hasn't judged any of this yet."])
trio18("Act 1 · the incense keeper, as built", "THE INCENSE KEEPER · AS BUILT, v0.65 TO v0.88 · DRAFT", [
    (pic18("r9_keeper"), "The smoke is a fuse", "Somebody still walks this hall with a bowl of smoke. It lies where they've been, and near a blue flame it burns."),
    (pic18("r9_flame"), "She has to be the flame", "Halfway through they breathe every flame out. She lights up instead, and can't look after herself while she does."),
    (pic18("r9_keeperend"), "One more round", "The bowl burns clean. They walk the hall once more, the way they used to, and it lights behind them.")],
    "The shrine's second mini-boss, for now. The other options are kept, and it's easy to swap.", ["Ashah hasn't picked this one or judged how it plays."])
page(f'''<div class="fam18 f3 king">{_spr("m_king0", 4)}<div class="kar">▸</div>{_spr("m_king1", 4)}</div><div class="ztxt"><div class="zk">BOSS · THE SHRINE</div><h2 class="zt zt18">The skeleton king</h2>
<p class="zl">What's left of an old fire master, still on his seat.</p>{_beats(["His green fire makes the stench. Everything in here breathes it.", "Once, his fire was the same pure blue as hers.", "What you win is his flame, blue again, as he goes."])}{_open(["Ashah hasn't judged how the fight runs. Next page."])}</div>''', "Enemies · the skeleton king", cls="z z18")
trio18("Act 1 · the skeleton king, as built", "THE SKELETON KING · AS BUILT, v0.48 TO v0.88 · DRAFT", [
    (pic18("r9_seat"), "Walk her to him", "She holds a circle of clean air. Stay in it, and knock his green flames back at him. Off his seat he comes after the boy: lead him into her circle."),
    (pic18("r9_blaze"), "The last breath", "He drags all the stench back in. She has to burn, so keep everything off her until she lights the whole room."),
    (pic18("r9_blue"), "His flame turns blue", "He walks back to his seat and sits. His fire goes blue, then the four bowls. He holds the flame out, and she takes it.")],
    "Then the seat is empty, and the air is clear.", ["Ashah hasn't judged any of this yet. Only who he is, and his flame turning blue, are locked."])

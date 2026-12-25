# v0.17: his ask 16 Dec: simplify the whole deck. Clean, concise, the essence only; no nitty gritty.
# Exec'd right after `from data import *` in make_html.py and make_md.py. Overrides copy only; shots stay.
COVER_SUB = "From a boy at his grandmother's ranch to a young man at the bottom of everything."
EP17 = {
 1: (["Day 1. Grandma in the yard.", "The rooster. Shift to dodge.", "The bus woman.", "Something on the wind.", "Day 2. Eggs to the haven.", "Inside the wall."],
     ["Chores with Grandma teach every control.", "The bus woman, the empty farm, the jam next door.", "Day 2: eggs to the haven. A violet light. The dog bolts after it."],
     "The light, the empty farm, the haven's wall."),
 2: (["After the dog.", "The forgotten stones.", "The spirit wood.", "Home late."],
     ["He follows the dog to a ring of stones nobody talks about.", "His hand on the big stone. The mark breaks.", "The spirit wood: read it, then hit it."],
     "Something got out."),
 3: (["No errands today.", "A magpie in the wreck.", "Her bucket, and a dead thing.", "Too many.", "He didn't slow down.", "A mound by the kennel."],
     ["A whole day with the dog: the wreck, the shed, the stink of him.", "A swim at the dam at dusk. The pack comes.", "The slip, the big one, and the dog gets there first.", "He carries him home. He hangs the lamp up for the night (draft). The house is empty."],
     "Everything after this is walked without him."),
 4: (["A visitor's bench.", "One hour, by the handbell.", "The wall of family names.", "The bell's gone."],
     ["Without Grandma he's a visitor: one hour at noon.", "A wall of family names, one branch scratched out.", "An old button seller knows his hands."],
     "A scratched-out branch. Farms below take strays."),
 5: (["One tree, forty years of notes.", "The morning man.", "The night man.", "A cold fire."],
     ["Two old neighbours who won't speak. He carries their insults.", "One of them falls sick. The other sends soup.", "They knew Grandma: she always took the long way."],
     "Her long way round: the old highway at dusk."),
 6: (["The night bus.", "Things in the dark.", "Flowers on the bench."],
     ["A widow waits at a dead stop for a bus that never comes.", "It comes lit from inside. Her husband has a message.", "Tell her, or say nothing. Arrows from the dark save him."],
     "The arrows all point one way."),
 7: (["The arrow tree.", "Asleep in its lee.", "One arrow, pulled.", "Her post on the track."],
     ["A dead tree full of arrows, one for every night outside.", "The Ranger. The same gate turned him away.", "Grandma fed him for years. He owes her, so he comes."],
     "An arrow from the tree. Her lamp, last seen moving."),
 8: (["Black, not dark.", "A hunting hum.", "The slip wakes.", "He's in front of you.", "Her lamp.", "A healer for people with papers."],
     ["Fought by ear: a wobble is scared, a climbing hum is hunting.", "The slip wakes on its own when it's bad.", "Her lamp at the water, cold. The Ranger is hurt."],
     "Her lamp, carried out. A healer who wants papers."),
 9: (["Bleeding at the gate.", "The fig on the east side.", "Under the founding tree.", "A shoot from the stump.", "A Kindlewick mark.", "East, then."],
     ["No papers, no healer. The button seller shows a way under the wall.", "Her line's arm of the tree, cut through. A green shoot.", "Her lamp carries a Kindlewick mark."],
     "The road east. No papers here, ever."),
 10: (["The road is water.", "A container, a stove.", "A baby and a song.", "Names on the door.", "The water goes down.", "The broken overpass."],
      ["A flood traps them in a container with a stranger and a baby.", "The Ranger's marching song. The dog's name, said out loud.", "His name on the door. A dark lighthouse to the east."],
      "Mars, said out loud. A crew under the bridge."),
 11: (["The law on a car door.", "Room by the fire.", "A fridge that bites.", "A chalk cross."],
      ["The overpass crew: no names, three rules.", "Keep his name, or give it up for the fire.", "Lamp oil now, a debt later."],
      "The chalk cross, due at the port."),
 12: (["A whole drum of oil.", "The glass turns.", "Things wait past the light.", "No ships.", "Lights on the fells.", "Lit again."],
      ["An old keeper's knees give out. The boy lights the lighthouse for him.", "Two nights of climbing. No ships ever come.", "Second dawn: a town of lights to the east."],
      "One measure of oil, for his own light."),
 13: (["Render Row.", "The lampwright's step.", "Dusk turns the town round.", "The Low Lanes."],
      ["No papers, so in under a wax cart.", "A town that makes light, from honey and wax.", "The lampwright still keeps Grandma's order. He doesn't know she's gone."],
      "Her usual, from his shelf."),
 14: (["The lanterns sit.", "A heckler.", "Wrong ending.", "The light is failing."],
      ["A troupe pulls him on stage to finish a play.", "The lanterns come to watch. A girl heckles every line.", "The light is failing because the bees are dying."],
      "The girl in the front row. The lanterns walk out."),
 15: (["A grey orchard.", "Lanterns by the trees.", "Humming home.", "Something huge on the fells."],
      ["Half the orchard has gone grey. The hives are silent.", "One hive still hums. He carries it out by humming too.", "The Ranger hums with him. The grey points up the fells."],
      "The last hive, saved."),
 16: (["As big as the hill.", "A far shore in the pond.", "Hands setting a stone.", "The square goes out."],
      ["No words. A vast see-through creature waits for dark.", "Pictures rise in the pond: stones set, someone walking away.", "It looks down at the town. The square's light goes out."],
      "It's coming from under the square."),
 17: (["Her kitchen, down here.", "The girl, in a chalk ring.", "The hole in the floor.", "The square, overrun."],
      ["Under the square, every room has a warm way and a cold way. Only the cold is true.", "The warm way is Grandma's kitchen, gone wrong.", "The witch joins. A lid shut over the source."],
      "The witch. A ring of stones like the one at home."),
 18: (["Someone else's name.", "The loud man turns away.", "The south gate.", "The wall, planked."],
      ["The town blames outsiders. Every gate shuts.", "A forged name to get out, or keep his own and ride as cargo.", "The witch is thrown out too."],
      "Nobody in the crew belongs anywhere now."),
 19: (["Four little lights.", "Clouds, explained.", "The painted sky.", "One hand in daylight."],
      ["Tiny smugglers who've never seen the sky.", "The toll: tell them what's up there.", "Their tunnel ends under the port."],
      "A cellar door into the port."),
 20: (["The chalk is seen.", "Two eyes in a rope.", "The arrow pays.", "Up the gangplank."],
      ["A lawless port. The chalk cross opens doors.", "A lost kid hiding in a coil of rope. Her people went over without her.", "The debt is paid. The kid comes too."],
      "The kid aboard. The ferry leaves at night."),
 21: (["The land as sounds.", "The land goes under.", "Her lamp at the bow.", "Time at sea."],
      ["The night ferry, on deck or in the hold.", "A hint: over the water, they know about this.", "Her lamp, lit at the bow. Years at sea."],
      "Act 2: the city over the water. Five years older."),
}
for d in EP_DEEP:
    if d["n"] in EP17:
        caps, beats, plants = EP17[d["n"]]
        if d["n"] > 3: d["shots"] = [(k, caps[i]) for i, (k, _) in enumerate(d["shots"])]
        d["beats"] = beats; d["plants"] = plants
# season table: one short line per episode
TURN17 = {1: "Three slow days. A light at dusk.", 2: "The stones break. Something gets out.", 3: "The dam. The dog dies. The house is empty.",
 4: "One hour inside the haven. A wall of names.", 5: "Two feuding neighbours, and soup.", 6: "A widow, a ghost bus, a message.",
 7: "A tree of arrows. The Ranger.", 8: "As built: fought by ear. The mine replaces it.", 9: "Under the wall: her cut branch.", 10: "A flood. The dog's name.",
 11: "The overpass crew. A debt.", 12: "Lighting a lighthouse for no one.", 13: "In under a wax cart. Her usual.", 14: "On stage. The heckler.",
 15: "The grey orchard. The last hive.", 16: "The old one, without words.", 17: "As built: under the square. The shrine replaces it.", 18: "Thrown out. A borrowed name.",
 19: "Tiny smugglers. Telling the sky.", 20: "The port. The debt paid. A lost kid.", 21: "The ferry. The land goes under."}
SEASON = [tuple(e[:4]) + (TURN17.get(e[0], e[4]),) + tuple(e[5:]) for e in SEASON]
SEASON_NOTE = "All 21 episodes play in demo v0.32."

# v0.18: these two episodes describe the old built demo; their dungeons have been replaced
REPLACED = {n: "OLD ACT 1 · STILL IN THE LIVE GAME, REPLACED ON PAPER" for n in range(4, 22)}
REPLACED[8] = "OLD ACT 1 · REPLACED BY THE MINE"; REPLACED[17] = "OLD ACT 1 · REPLACED BY THE GOLDEN SHRINE"

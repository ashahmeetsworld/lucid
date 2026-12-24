# Off-view scenes in live v0.50: close-ups, full-screen pictures, first-person (v1.0, 24 Dec 2026)
Ashah, 24 Dec 9:07pm AEDT: these moments leave the top-down 3/4 view, "subtract from the art style" and feel like "Microsoft paint" inserts he never asked for. Find an elegant solution INSIDE the game view. Lesson: settle how each story point plays in the game view while the brief is written.
Exception, his own lock: the Act 2 spirit embrace is a close-zoom cutscene (his pick 13 Dec). Leave it.

Rule for every fix: game camera, game sprites, game scale. Play first (the player does the act, or the world reacts to it). Restaging the shot comes second. Light, sound, a held pause, a slow camera drift, or other people's sprites reacting all count. A new painting does not.

| # | Where | Scene (code) | Story point it carries | In-view solution (draft) |
|---|---|---|---|---|
| 1 | Ep 3 ranch | Wick trimming close-up (v0.50-src/kp1.js) | Grandma's lamp ritual becomes his; the oil and wick get done right | He trims it himself with a held button by the porch. The flame visibly steadies and the porch glow widens a step, and Grandma nods. |
| 2 | Ep 3 ranch | Lamp put down by the door, no words (kp1.js) | After the loss he can't hang it on the hook | The hook prompt appears, he reaches up, stops, and the lamp goes on the floor below the hook. Its glow now sits low and the hook stays empty in the house from then on. Reviewer 7/8.5: keep the beat, just play it in view. |
| 3 | Ep 14 Kindlewick | Moth-packed lamp inset (kr6b full6) | The lamp won't light because moths fill it (moth to the flame) | His lamp sprite flickers and fails. Tapping it releases a visible burst of moth sprites that swarm the nearest street lamp. |
| 4 | Ep 15-16 Kindlewick | Paper/notice panel (kr6c paper6) | Reading a notice (e.g. the war recall in K2) | Keep the text box. Show the notice as a board on the wall with the Ranger stopped at it (head-turn idle), so his reaction carries it. |
| 5 | Ep 17 Kindlewick | Carved relief panels (kr7b panel17/relief17) | The dome legend and fire masters hint, leading to the shrine | Make the reliefs big in-world carvings (2-3 tiles) along a wall. Walk the row while the lamp lights each one in turn, and the last panel's star matches the dome on screen. |
| 6 | Ep 18 Kindlewick | The door (kr7c doorBig18) | Her family's door and her rejection | Stage it at the real door in view. It opens a crack, light spills out and the door shuts. Hold the camera, and the witch's keep-distance animation does the rest. |
| 7 | Ep 18 Kindlewick | The row of faces (facesBig18) | A kid learns to avoid her: disgust is learned | Played in the street: the kid copies the adult's step back, sprite by sprite, on open ground (R7 lesson: stage on open ground). |
| 8 | Ep 18 Kindlewick | The host snuffing (snuffBig18) | The welcome turns indifferent | The host's lamp dims in view as they turn away, and the room's light drops a step. |
| 9 | Ep 19 Kindlewick | Hands (kr7d handsBig7) | The burnt hand / who has the cellar hatch | The hand is shown through action: she holds it to her chest (pose) and the other person takes the key without touching her. |
| 10 | Ep 20 port | Sea for the first time, full picture (kr8a VIEW8.first) | First sight of the sea, sunrise between the cliffs | Climb the ladder into a real map edge where the cliffs open. The camera eases up to show more sea above him, and the light walks down the water as tiles. |
| 11 | Ep 20 port | Old sailor's hand to where the dog's head would be, then the crate (kr8b dog8, palm80/81, crate8) | The dog is remembered; the empty space | The sailor's sprite crouches and pats the empty air at dog height beside the boy. A short pause, then he hands over the crate (carried at chest height, R8 lesson). |
| 12 | Ep 20 port | Three marks on paper (marks8) | Forged papers: the borrowed name | Each mark is pressed on the paper on a table in view, the clerk sprite stamps three times, and the marks show as a tiny prop. Keep the line in the text box. |
| 13 | Ep 20 port | Supper soup bowl (sit8, soup8) | Belonging: outlanders look after their own | The bowl is passed hand to hand round the seated ring and steam rises in view (also fixes the closing ring, review 2). |
| 14 | Ep 20 port | Names on the washing line (name8, paper8 i) | The cove where nobody is from here | The washing line becomes a real prop. Walk under it, and the prompt on each sheet names it in the text box. |
| 15 | Ep 21 crossing | The egg and its leaflet (kr8c egg8, leaf8) | The one hint toward Act 2 | He holds the egg overhead (item pose). The leaflet's words go in the text box, as items do elsewhere. |
| 16 | Ep 21 crossing | Look back, full picture (VIEW8.back) | Leaving: the land's lamps go out one by one, and one doesn't | Deck view in game: the camera pans to the stern, the coast sprites slide away, and the lamps on the shore go out one by one except one. |
| 17 | Ep 21 crossing | Wide final boat until it's a star (VIEW8.wide) | Season finale image: the boat sails off | Zoom the game camera out over the sea map until the boat is the lamp's glow alone, then fade. It's the same art, just smaller. |
| 18 | Mine | Ranger's Q eye close-up (d2-hearing/keys/plant.js hud, k-eye-*) | The knock crosses his face and his eye opens | Play it on his sprite: he freezes in the head-turn idle, the boy's knock ripple reaches him, his head snaps up and Target mode starts (his amber aim ring). |

Checked: valley eps 4-8 and cliff eps 9-13 have no picture panels (the valley thread checks its own section anyway). Dungeon witch room `full()` is the fume field, not a picture.
Owners: ranch #1-2, Kindlewick #3-9, port/crossing #10-17 and mine #18, each in its pass 2 round.

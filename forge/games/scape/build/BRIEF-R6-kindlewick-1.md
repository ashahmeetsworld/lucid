[TIMEBOX 12m] applies to EACH helper or step: run `date` at the start of each step; before 12 minutes pass, stop, save files, and return what is done + what is left. The build thread carries on step by step until the round is SHIPPED.

# R6 · Kindlewick eps 14-16 (K1-K3). Pass 1, round 6.
Read first: READINESS-4am.md; CALIBRATION.md (apply every earlier lesson); PROGRESS.md; the previous round's notes; story-beats-v0.18.md "The new Act 1" Kindlewick/port pages; memory scape-notes-doc.md IN FULL (Kindlewick 22 Dec 3:11am - 23 Dec 5:30pm; port 23 Dec 11:54am - 1:58pm; 24 Dec 3:12am). Build on the latest shipped base. PASS 1 BAR: no progression-breaking bugs.
Run check_fresh.py <notes time> kindlewick.

R5 NOTES (what round 6 builds on)
- Base 0.40, forge/games/scape/demo/v0.40-src/. Start from S17().r5.done13: the boy and the bandaged Ranger stand at the south gate (4462, 1656), hour 19.2, dusk. at40() is empty again, so the old land is back on.
- The rest of the mine is skipped with one black card; R9 replaces it. Light at the tunnel's end + fireflies returning belong to R9, so ep 14 opens on the town's glow, not on fireflies.
- Everything inside the walls is still the OLD content: old gate folk, old quests ("Older ep 14..."). Retire or rewrite it, check nobody talks as if the boy had been here before.
- The Ranger is a party follower with story.ranger = false; that must hold in town (story.ranger = true switches old land on).
- Frame rate at dusk by the gate is 18 in the test browser (44 in the square): the full-screen warm grade costs most. Measure again after adding moths and crowds; draw only who is in view (kr5e.js has the per-frame lamp list).
- Jump menu: "Ep 14 · Kindlewick, at dusk" exists; keep it as K1's start. kr5e.js shows how the lists find entries by title.
- Useful: tele40/pin40/send40/go40hero (staging), bad40 table (fights), lamps40/shapes40 (the black) are only live while at40() or dark12().
- One unbroken run: qa/full.txt + qa/pre.txt + qa/drv.js. Copy and carry on from the gate.

ZONE (LOCKED): learns "the light has a cost someone else pays"; parable "moth and flame"; principle "what you devote yourself to can consume you, and what you love most deserves the most honest look". Out of the mine's dark into the light = "FINALLY ARRIVED", pure allure. Moths in the light (fireflies > moths = the zone change). Kindlewick is NOT the bad guy: its devotion is tragic, it welcomes the Ranger, and it is INDIFFERENT to his trauma. Three fires: toxic green / pure blue (witch) / natural flame (Kindlewick). REORGANISE the existing Kindlewick and keep its style (nightly Lantern Stage, dusk bell).
- Ep 14 K1: P "a town that welcomes everyone and sees no one" · L "here, everyone is welcome" (LOCKED); Pr DRAFT "being welcomed isn't the same as being seen". Both invitations: the glow after dark (the player = the moth) + the welcome to travellers inside. B = a SMALL dome-legend hint that pays off at the shrine. Moment = DRAFT.
- Ep 15 K2: P "a town that makes light so it never has to face the dark" · L "they love the light because they fear the dark" (LOCKED); Pr DRAFT. "Not one of ours" (the lamp's mark) lands mid/late here. THE WAR NOTICE (LOCKED): a war-era recall of Kindlewick's light-keepers from the outland posts; a note below says one outland post still burned after the recall, its light "not ours". The Ranger stopping at it starts the B thread (his bitterness). A = a real event showing Kindlewick's side (DRAFT, NO errands, no work-loop).
- Ep 16 K3: P "the axe forgets, the tree remembers" · L "the Ranger never left the war" · Pr "indifference can wound deeper than hate" (LOCKED). A = FESTIVAL NIGHT. The confrontation is INTERNAL (welcomed by the people who hurt you). NO kicked-out moment (that's Haven 1's beat). B/moment DRAFT.
- The lamp: recognised only by its maker (found in ep 19), nobody else in town. The boy has NO name yet.
- PLACE refs: refs-all/kindlewick-his-13dec/ (kw1-kw6, his pictures) + art/kindlewick-v4 (the current look).
ALSO: jump menu entries at each episode's natural start (+ a jump past D3 where needed); real-key play INTO each episode from the one before; walk every road to its end; followers never block you or take your prompt; glitch check; reviewer (finish + potential) vs PLACE refs; CALIBRATION line; update the tracker; ship (honest score); PROGRESS NEXT; commit (never main). Report with the DRAFT list; no dialogue shown.

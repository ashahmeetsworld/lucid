[TIMEBOX 12m] applies to EACH helper or step: run `date` at the start of each step; before 12 minutes pass, stop, save files, and return what is done + what is left. The build thread carries on step by step until round 5 is SHIPPED.

# R5 · Cliff eps 12-13 (the spill; into the mine). Pass 1, round 5. Ship at the end.
Read first:
- READINESS-4am.md; CALIBRATION.md (apply R1-R4 lessons); PROGRESS.md
- the top of BRIEF-R4-cliff-start.md + R4's notes
- story-beats-v0.18.md cliff pages
- memory scape-notes-doc.md in full
Then run check_fresh.py <notes time> cliff d2.
Build on the latest shipped base (0.39 = R4). PASS 1 BAR: no progression-breaking bugs.

R4 NOTES (what round 5 builds on)
- Base 0.39. The land north of y 1950 (x < 1610) is one indexed picture: extend it in v0.39-src/art/land39.py + deco39.py (4 light palettes, no photo grading). Rebuild: land39 > kit39 > deco39.
- Start from done11: morning, village shelf (y 200-330), the mushroom mouth of the old workings at (1090, 240) is a ready way toward the sealed mine. East wall x ~1200-1300 is free for the pass.
- Helpers to reuse: pack39 (fights with waves), hush39 (clear a caption), save39 (never save inside a cutscene directly), k39Draw, LT39 lights, fireflies r4().ff (dim them for ep 12), rim39 for dark creatures.
- The Ranger is a party follower here; story.ranger must stay false (it switches the old land back on).
- Key moments: show it on the ground first, captions second. Every caption comes down before the next key pose.
- Check frame rate at night in each new place; floors 24 px wide on any climb.

LOCKS
- Ep 12 · The spill. P "the last lights going out" · L "the dark came from the war, not from nowhere" · Pr "the wound you won't face keeps growing" (ALL LOCKED).
  - The dark thickens around the sealed mine; cliff homes are threatened; FIREFLIES DIMMING (the last lights going out).
  - THE FIREFLY GRAVE: fireflies round a grave in the land. It is the Ranger's dad's, unspoken, just there to walk up to; never a plot item.
  - Old war places: the Ranger's bitterness is seen, never said. The pass is sealed by the spill, so the mine is the only way through.
  - A/B/moment = DRAFT.
- Ep 13 · The mine. P "a man walks back into the place that took his father" · Pr "fear faced together gets smaller" (LOCKED); L = DRAFT.
  - The Ranger confronts his PTSD there, his shadow moment. He won't let a 10-year-old go alone.
  - HOW THE SEALED MINE OPENS = OPEN: build a DRAFT (the goats licking salt at an old ventilation shaft = his way in from his dad's time was a seed, not locked; or the 0.35.5 gap in the boards) and flag it for Ashah.
  - The mine itself = D2. Reuse the 0.35.5 entrance + room 1 (DON'T change them). The rest of the dungeon is R9; the jump menu lets him skip past to Kindlewick.
- Light at the tunnel's end + fireflies returning in the mine come ONLY after the D2 boss (R9).
- Mine entrance PLACE refs: the 0.35.5 entrance, pins n52 + n71, d2-notes-3-walkway. Never "humming".

ALSO
- jump menu entries for eps 12-13 + a jump to "Kindlewick arrival" past D2
- real-key play ep 12 start to the mine room 1
- glitch check; reviewer (finish + potential); CALIBRATION line
- update the tracker; ship (honest score); PROGRESS NEXT = R6; commit (never main)
- report with the DRAFT list; no dialogue shown

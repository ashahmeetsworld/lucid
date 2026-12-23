[TIMEBOX 12m per step] Run `date` at start; before 12 minutes pass, stop, save files, and return what is done + what is left. Work in steps of 12 min or less; commit after each.

# Brief: story beats book v0.18, bring it up to date with every lock since v0.17.8 (15 Dec)
Ashah's red flag (24 Dec 2:50am AEDT): sources of truth must stay current, or builds run off outdated information. This repeats his 14 Dec standing rule ("update the booklet at key moments") and his 19 Dec ask (fold the locks in at a natural wrap point). Those 19-23 Dec locks never went in.

Source: /mnt/project-files/scape/story/beats/src-v0.17.8/ (data.py, d14pages.py, design14.py, simple17.py, order14.py; build.sh). Copy it to src-v0.18/ and edit there. Output: story-beats-v0.18.pdf next to the others, plus a mirror on forge branch forge (never main).

Locks to fold in: memory /channel_private/scape-notes-doc.md, read IN FULL with memory_read (19-23 Dec entries). Also scape-style-standard.md and the monster master sheet (/mnt/project-files/scape/art/enemies/master/, enemies/SOURCE.md). Where entries disagree, his later words win.

ORDER (tonight's builds first; save + commit before 16:55 UTC):
1. Dungeon 2 page (d14pages hero + NOTES + MEANING + DG list; design14 D14_DUNGEONS; data.py n=2 dungeon row; Ranger page "proving ground").
   - It is THE MINE: old mine in the cliff country, the war grave tied to the Ranger's dad, sealed off with rot spilling out. Its glowing ore was mined out, which is why it is pure dark. Consumed by shadow. The way through to Kindlewick. 7-9 rooms. Key rooms: first, mini-boss (great skull-flame), boss.
   - Room 1: you can't see the floor; the lamp reaches arm's length; sound comes first, then its ripple; Target mode. The boss's second phase uses false sounds with no ripple. The first swing ever is the boss's final blow.
   - Remove "humming dark"/"hum" everywhere in design pages: his ABSOLUTE NO. The E08 "as played" pages describe the OLD built demo: keep them, but label them "as built in v0.29, replaced by the mine".
2. Dungeon 3 page: two halves (follow clean air to her, then only she can navigate the stench to the king). She burns rooms clean, and deep in she can only hold the stench. Blue = pure fire, green = toxic. The skeleton king is an old fire master whose blue fire rotted green; he is the stench source, and his flame turns blue as he fades (no crown). The shrine is in Kindlewick's outskirts. Two mini-bosses (the reek is the first).
3. Enemy pages (his 19 Dec rule: one page per enemy FAMILY, sitting with each dungeon's pages): Smell and Hearing families from the master sheet, using his kept verdicts only.
4. Act 1 re-shape (his 19-23 Dec locks):
   - ages 10/15/20, witch 15/20/25, Ranger 20/25/30
   - four countries/zones with their parable/learns/principle
   - episode counts: ranch 3, valley 5, cliff then Kindlewick 6, port + ferry 2
   - valley chain
   - cliff flow + Ranger rescue (the boy becomes the dog) + sleep scene
   - Kindlewick K1-K6 trios (locked lines only)
   - war notice, port (no old wounds, salt of the earth), false name on paper only
   - Haven 1 layout + tree
4b. Anything not locked: mark OPEN.

RULES: add, don't rewrite approved slides (his v0.14 rule). No quoted dialogue anywhere. No person names, no reference game/film names (check_words.py must pass). Keep the v0.17 tight style: image-led, one idea per slide. Dungeon 8 is always "Memory". Bump the title page to v0.18 with an "up to date as of <date>" line.

AFTER: update /mnt/project-files/scape/build/SOURCES.json "beats_book" as_of to the date of the newest lock folded in, and run `python3 /mnt/project-files/scape/build/check_fresh.py <locks-updated-ISO>` (it must pass). Then the deck's Product + World pages (forge/decks/scape/deck.py): the same check, as a separate step. Return: what changed per page, anything left, and the PDF path.

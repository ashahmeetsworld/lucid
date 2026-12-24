# The book's pictures of the live game
Ashah, 24 Dec 2026: every episode shows its key moments from the live game, and after each round only the pictures that changed get swapped.

- `picks.txt` the one list: episode, place on the page, frame, caption.
- `live/` the pictures the book prints. `rooms/` the frames on the dungeon rooms' own pages.
- `run.js` plays the episodes and takes pictures with all on-screen words hidden. `jobs/` has one chain per episode (ep06 plays 6 and 7; ep09 plays 9; ep10 plays 10 and 11).
- `dungeons.sh` plays both dungeons start to finish, from the live build.

## After every round (about 10 minutes for a few episodes)
1. `export NODE_PATH=$(npm root -g)`; `node run.js <newest build index.html> /tmp/run ep04 ep05` for the episodes the round touched. Dungeons: `./dungeons.sh <build> /tmp/run`.
2. `python3 swap.py /tmp/run 4 5` lists what changed and draws `/tmp/run/changed.jpg`, old beside new. Look at it.
3. For each one that really changed: put the new frame's name in `picks.txt`, then `python3 place.py /tmp/run 4.2 5.1`. New key moment? Change its caption too. For a dungeon room's own page, save the frame over `rooms/<name>.jpg`.
4. Set `LIVE_BUILD` and `VERSION` in `../src-v0.18/data.py`, rebuild (`build.sh`), look at the changed pages, copy to both places, commit.

If most of an episode is listed at once, its chain probably stopped early: read the run's log, play it again, or fix the step in `jobs/`. A few false alarms are normal (people wander); only swap what really looks different. No words a character says may be readable in a picture.

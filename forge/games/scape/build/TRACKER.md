# Live build tracker (Ashah's ask 24 Dec 4:05am: "KEEP IT LIVE AND UP TO DATE WITH EACH TIME U SHIP")
Link: https://claude.ai/artifact/9u6Pi9ZGWUwikiSPs5crV5 (slug 480f1ba4-4ca9-4d11-a730-ed813c236638)
How to update:
1. Edit /mnt/project-files/scape/build/tracker.json:
   - "updated" in Melbourne time
   - "now" and its steps (done/doing/todo; split the current round into real steps)
   - "also_now"
   - "done" (version + score)
   - "next"
2. Run `python3 /mnt/project-files/scape/build/tracker.py`, which writes /home/claude/tracker/index.html. If that folder is missing, mkdir it.
3. publish_files with slug 480f1ba4-4ca9-4d11-a730-ed813c236638, base_version = the current version (get_artifact), files [{as: index.html, path: /home/claude/tracker/index.html}].
When: at every step start/finish and every ship. Check it against PROGRESS.md at each ship.

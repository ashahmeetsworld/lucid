# Story beats booklet v0.5 (12 Dec 2026)
Rebuild: copy this folder to a work dir as src/, put ../build/img (from scape/story/beats/build/img) beside it, run `bash build.sh`.
New shots: `ONLY5=1 python3 prep_images.py` reads scape/story/beats/shots-v0.5/ (eps 6-16, plus early/ for eps 1-5).
Shot scripts (Playwright, on the Act 1 PAGE.html without the Enter gate) are kept in shots-v0.5/: shots2.js, extra.js, extra2.js, bells.js, fix2.js. Story bot: scape/demo/v0.27-src/bot21.js.
PER MILESTONE (his rule): add an EP_DEEP entry per new episode (6 shots, demo="vX"), update SEASON/MILESTONES/CHANGES, bump VERSION (sed v0.5 -> next in the .py/.js/.sh files), run check_words, a separate reviewer pass, then publish next to the older versions.

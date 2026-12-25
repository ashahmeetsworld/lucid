# Fighter essence v1.0 (DRAFT, waiting on Ashah's scores)

Review page with 15 moving sketches: three options for the open Twister spot, three for Anchor's pull, three for Hexer's Q, and one change each for the other six. `fighter-essence-v1.0.html` is the page; it saves scores only where it is hosted. Rebuild: put page, engine, demos and data in `src/`, then run `build.py` from the folder above.

Idea to be scored: **Space is who they are.** Each fighter does one thing all the time, and it lives on Space. E or Ctrl cashes it in, Q is the big twist, Tab is the frenzy version. Approved fighter lines are untouched. All names for the new fighter are working labels.

Claude's picks: The Tear (new fighter), the leash (Anchor), the doll (Hexer).

## Measured in toy 0.2.28
- Anchor's Q moves a rival about 95 units from any range, so a rival caught at 450 ends at 355: still out of reach. Pull distance has to grow with range.
- Six fighters' first hits start within two frames of each other, stay out for the same three frames and go straight ahead. Reach and damage are the main differences.

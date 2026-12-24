# k37.js · ep 11 "Outlander Law"
Load after k34.js, k36.js (build21.sh cp list + make_r21.py V17_FILES: ...'k34.js','k36.js','k37.js'). Sandbox: /tmp/ep11.

## Flags
- Start: `S17().e36.done` (on37). Arrival triggers within 90 of the fire, at the bottle string, or at ep 10's overpass drop spot (4108,2680).
- `S17().e37`: arr (bottle tops rattle, crew look up) -> rules (read the car door) -> kept (sit at the fire: the offer; choice "Leave my name on the road" / "Keep it"; leave = he can't say it, falls through to keep; `tried`=1) -> deal (chalk cross on hand + on board; `S17().debt24 = 1`) -> fridge (`S17().fridge24`, r24's fight, awake only after the deal, any hour) -> fr (boss on the fridge) -> oil (roll the drum out: `S17().oil24 = 1`, item `drum37`) -> done (sleep outside their fire: morning 6.4, lastRest, hd+1).
- The debt is NOT squared (no crewTok24): it walks on to the port (ep 20). HUD shows "x chalk on your hand" (r24 marks24, moved under the quest line).
- Quest after done: "A drum of lamp oil, and a lighthouse standing dark on the heath." (until `lh24`; ep 12 should wrap questText after this).

## Wraps / re-staged r24 pieces
- boss24/crewA24/crewB24: same objects and spots, now folk-m4 rows 1/2/3 via k36's `sheet36`; their INTERACT acts are replaced (old act still used if !on37). ROLES crewA24 'The hook', crewB24 'The hubcap'.
- 'to read the door' INTERACT moved to the post by the left pillar (CREW24.door = 4090,2698), new act. door24Draw -> cardoorsign sprite.
- fr24On (deal && !fridge24 when on37), fr24Draw (new 'fridge' sprite while shut/creak), crew24Fire (ash + smoke the morning after), marks24Sync (top), 'to make camp' (off within 260 of the crew fire until done), v17WildItems, wlBlock (post/table/board), story13After, questText. `window.__k37.ev`.
- Art: the ep 11 section of art-m4/m4props.js copied in (chalkboard, bottlestring, cardoortable, cardoorsign, fridge, oildrum).

## Coords (wild)
fire 4026,2740 · sign 4090,2698 · bottle string 4050,2694 · table 3994,2716 · board 3970,2712 · stash/fridge 4128,2684/2694 · drum 4152,2692 · sleep 3968,2796.

## Tests (real keys; ep 10 hand-off set by flags)
`node t11.js /tmp/ep11/PAGE.html leave|keep` -> /mnt/project-files/scape/qa/m4-ep11/ (01..15 png, ep11-run-*.txt). Both paths: done, 0 errors.
Ep 10 regression (t10.js on this build): passes, 0 errors -> qa/m4-ep11/ep10-regress/.

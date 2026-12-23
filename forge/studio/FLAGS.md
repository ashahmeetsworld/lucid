# Studio flag ledger · v1.0 (24 Dec 2026)
Build-process flags (design-talk flags live in games/scape/story/flag-ledger.md). Loop per the A·M·W OS (house README, 22 Dec): a repeat gets ONE row; find the rule or habit that caused it; change or delete it (delete first); watch 14 days; close; reopen if it returns.

## Open rows
Statuses (A·M·W OS): Raised, Logged, Investigating, Root-fixed, Watching (14 days), Closed, Reopened (name the fix that failed). A cause is a rule, habit or tool, never "be more careful". A script check counts as ENFORCED only once seen catching the real miss.

| # | Red flag (his words) | Repeats | Root cause | Root fix | Status / watch till |
|---|---|---|---|---|---|
| R1 | His notes ignored mid-build: "u just wont register until its done" | 7 Dec "pls actually respond" · 12 Dec build+talk · 13 Dec STOP means stop · 23 Dec 11:20pm built dungeons not sprites · 24 Dec 12:05am entrance + SCAPE NOTES notes read 50 min late | The rule existed ("run in background") but the tool made a foreground agent the easy default. A foreground step can't see new messages at all. | DELETE the option: no foreground step over ~15 min, ever. Long work = background command or several short agent jobs. Coordinator interrupts if a note sits unread 5 min. ENFORCED by .claude/hooks/timebox.py (blocks foreground Bash >15 min and any agent job without the [TIMEBOX 12m] stop-and-return contract); loads in sessions started after 24 Dec 1:45am. After any step, read all waiting messages before the next. **TESTED 24 Dec 2:12am in a fresh thread: it did NOT trigger** (an over-limit test command ran 3 times). The script itself denies correctly when fed the command by hand; the thread never loads it, because it starts in /home/user, above the repo, on main, and the guard only exists on branch forge. So this is NOT enforced yet. | 7 Jan |
| R2 | Brief written in words instead of his pictures | 22 Dec walls · 23 Dec r2 shadows · 24 Dec room 1 briefed without SCAPE NOTES images | Making a brief felt like writing. | The image board IS the brief (PLAYBOOK). No maker starts without the board file attached. | 7 Jan |
| R3 | Time named, not scheduled | 23 Dec 4am trigger missing | Scheduling left for "after". | Schedule + verify in the same turn the time is named. | 6 Jan |
| R4 | Pixels taken from his references | 24 Dec pass 2 tiled patches | Speed over the rule "draw FROM, never WITH". | Maker brief states it; reviewer checks for copied patches. | 7 Jan |
| R5 | No playable link, only clips; lessons not reported | 24 Dec "can i play this at all" · "you havent given me what youve learned" | Treated the clip as the deliverable; lesson buried in a progress post. | Every round ends with: playable link + clip + honest score + "learned / changed" lines. | 7 Jan |

| R6 | Entrance "so zoomed in ... the outlands are zoomed out and only does it zoom in when u enter the dungeon" | 5 Dec (his: entering a dungeon gets close) · 24 Dec 1:57am | The camera rule lived in memory/old notes, not in the start gate; the room engine's one scale was reused for the entrance. | Start gate check (1) CAMERA in the 4am prompt + entrance uses the Act 1 outlands formula round(vh/270) (v0.35.4, measured: 270 rows, same as outlands). | Root-fixed · watching till 7 Jan |
| R7 | "on the outside its a shrine on the inside its a cave ... the map logic doesnt apply" (RED FLAG) | 24 Dec 1:57am (first; same family as 7 Dec "every place has a logical reason") | Room 1 was briefed from ONE inside ref (the cave, d3-002) although his Smell inside refs also showed built ruins and a shrine (d3-001/003/004); nothing checked the inside against the outside. | Start gate check (2) MAP LOGIC + (3) DIMENSION. | Logged · watching till 7 Jan |

## Green flags
- 23 Dec 11:21pm-11:53pm: smell monsters "dope af", "snapping": built from his picks shown side by side, judged in the scene, he picked.
- 24 Dec 1:41am: room 1 clip "doesnt look too bad".
- 24 Dec 2:00am: entrance zoom-out "looks good now": fixed from the game's own camera formula, measured, not eyeballed.
- 24 Dec 2:20am: Hearing r4 "actually cooked hard with the fire skull ones", bell + choir "SO PEAK", hollow "huge improvement". 10 min in a separate build thread. KEEP: brief = his picks on the board + one-line idea per piece, each shown lit in the scene beside the boy; every Smell/shadow lesson applied up front.

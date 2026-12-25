# Does the fight go anywhere? turns.js at the full clock (26 Dec 2026, ~05:10 AEDT, toy 0.2.64/0.2.65)

Feel matches (comp, mash, newcomer policies; Easy/Normal/Hard; 3 seeds), now played to the full 5:00 clock (FEEL_CAP=24000). A turning point = a frenzy, a broken guard, a finisher or a life lost. Effects don't count. Number = median longest stretch with none, first 90 s / whole match. Our line (a guess until Ashah marks it): 20 s.

| Rules | comp N | comp H | mash E | mash N | mash H | new E | new N |
|---|---|---|---|---|---|---|---|
| As shipped | 42/42 | 43/43 | 43/43 | 45/46 | 38/42 | 52/56 | 55/61 |
| 1v1 fills faster (draft, existing) | 34/35 | 33/37 | 33/36 | 31/34 | 28/35 | 48/55 | 41/43 |
| Warm start (new draft) | 25/40 | 33/41 | 26/29 | 32/43 | 32/34 | 58/62 | 41/59 |
| Both | 21/27 | 29/34 | 31/34 | 30/35 | 31/35 | 40/47 | 36/49 |
| Damage x1.3 (test only) | 40/41 | 42/42 | 37/37 | 41/41 | 35/38 | 47/54 | 57/57 |
| Warm start + damage x1.3 (test only) | 28/41 | 27/31 | 29/29 | 30/31 | 25/37 | 41/50 | 30/40 |

- The 233 s cut-off didn't change this test (it reads the first 90 s), but whole-match stretches are now real.
- The first turning point comes at a median 42 to 52 s. About 20 turning points per 4-minute match, so the problem is the opening and a few long lulls, not the average.
- More damage alone does almost nothing: the first turning point is usually a frenzy, and frenzy fills from hits taken (about 100 hits to fill).
- Nothing tried gets under 20 s. Best is both frenzy drafts: about a third shorter.
- Shipped in 0.2.65: Settings row 9 is now "DRAFT · FRENZY FILLS FASTER: OFF / IN A 1V1 / UNTIL THE FIRST BIG MOMENT / BOTH". Off by default; the game is unchanged.
- For Ashah (already on the "still to ask" list): how often should a fight turn? The 20 s line is our guess. If he wants it, the bigger lever is the frenzy fill rate itself, which is his call.

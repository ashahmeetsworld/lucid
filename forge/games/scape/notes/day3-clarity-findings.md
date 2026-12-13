# Day 3 clarity findings · 13 Dec 2026 (NOT shipped: his stop until Sat 3am AEDT)

Played day 3 from a fresh "Day 3 · morning" jump on v0.35.1 with real keys.

## What makes day 3 confusing
1. **The bucket can't be found at the shed.** The empty farm's little green shed (by the signpost + mailbox) has a generic "to peek in" prompt on its door that beats "to look in the shed". Pressing Enter at the door gives a look line, never the bucket. "To look in the shed" only shows a few pixels to the right of the door (x≥336), so it reads as already done. (Before v0.35.1 an invisible farmer's "to talk" also sat on top of it.)
2. **The hen errand comes from nobody.** The neighbour (farmer) is retired, but one of his talk spots stayed live until v0.35.1, so an invisible person handed out "find my hen". His save may hold that errand with no one to return the hen to.
3. **The half-wild hen is hidden.** HEN17 ("to catch the hen", west of the farm at 100,3730) sits under the big tree canopy: you can't see her and can't reach her (the boy stops ~48 px short).
4. Smaller: Grandma's morning talk is outside while the quest line says "Grandma's calling." from inside the house; the low gate's west exit isn't obvious; the dog's lead west only kicks in once you're through.

## Fix, built and real-key tested but NOT welded or shipped
forge/games/scape/demo/v0.29-src/kd3-draft.js (insert after the `window.__folk35 = ...` line, tagline bump):
- Bucket prompt owns the shed door while the bucket waits (326,3614, r 30, badge over the door); look/peek quiet there.
- Hen errand: never offered while the neighbour is away; a save holding it gets it put away on load (tested).
- Half-wild hen moved to open grass by the farm (226,3744), dodges stay in an open patch, reach 26. Caught in 3 tries (test then-draft.js).
- Test chain passed: Grandma > low gate > west > shed > "to look in the shed" > "Home. Her bucket..." step.

## Still to do on Saturday (with his notes)
Check every day 1-3 chore the same way; the low gate read; the "Grandma's calling" indoors line. Also his notes: dam fight "didn't hit like the first time", glitches.

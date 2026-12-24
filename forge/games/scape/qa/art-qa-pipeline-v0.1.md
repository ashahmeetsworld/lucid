# Scape · art quality loop v0.1 (6 Dec 2026)

His ask (his words): "pass it through multiple agents to do different parts and have a quality checker to make sure it fits and put it on a loop until it passes... reference the pinterest board and especially my most shortlisted references, and consider if it lives up to the detail, the quality".

## Roles
- **Makers**: one per part (e.g. trees and plants · props and lived-in details · lighting). A maker changes only its part and hands back renders.
- **Checker**: a fresh agent that did not make the work. It sees the renders next to the references and scores them. It never fixes anything.
- **Lead (thread Claude)**: integrates, renders, runs the loop, and only shows him work that passed.

## References the checker always uses (in /mnt/project-files/scape/qa/)
- His 3 keepers: keeper-forest-cottage.png, keeper-dark-dungeon.png, keeper-overgrown-subway.png
- Board: /mnt/project-files/scape/art/reference-read-v0.1.png (+ ref-farm-sim.png, ref-retro-forest.png crops)
- Locked quality bars he approved: bar-haven-corner.png ("now we're fricking talking"), bar-house-interior.png ("i wouldnt change a thing")

## Scorecard (1 to 5 each; pass = every line 4+, no line below 4)
1. Detail: hand-placed detail density equal to the keepers, nothing empty or noisy.
2. Craft: clean pixel clusters, readable silhouettes, no stray pixels, no halftone, no clones.
3. Cohesion: every element looks drawn by one artist in one palette; matches the house + haven corner bar.
4. Depth: clear layers, contact shadows, lit edges, dark undersides; nothing reads as a flat sticker.
5. Charm and lived-in feel: stories in the props, the place feels inhabited.
6. Franchise feel: reads as a proper commercial game screen, not a flash level.

## Loop
Maker > render > checker scores and names each failure with a location > makers fix > re-check. Max 3 rounds. If still failing, tell him what's stuck instead of shipping.

## Locks (never touched by makers)
House interior (interior.py), keycap prompt, Enter key, round-one ground (v0.2 noise ground).

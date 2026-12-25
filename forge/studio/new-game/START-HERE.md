# New Lucid game · start here · v0.3 (24 Dec 2026; v0.2 6 Dec 2026)

## Step 0 · Build your window (24 Dec 2026, Ashah: "the game should have its window built too")
Before anything else: copy new-game/READINESS-TEMPLATE.md to forge/games/<game>/build/READINESS.md and fill sections 1-3. Your window looks onto two shared stores: the house method in forge/house/ (start at its README.md) and the game-making lessons in forge/studio/. Read forge/studio/TRANSFER.md (lessons from every game so far). Copy Scape's check_fresh.py, SOURCES.json shape and tracker (forge/games/scape/build/). Add your game's row to the roll call in forge/studio/TEAM.md section 6. Then start.

For L—003 and every game after. A new game project starts from what Scape and Fatal Frenzy already learned.

## 1. Paste this into the new project's instructions

```
This project builds <GAME> (L—00X), a Lucid Studios game.
READ FIRST, EVERY SESSION: pull branch forge of github ashahmeetsworld/lucid, then read forge/SYNC.md, forge/house/README.md (the house method), forge/studio/TRANSFER.md, forge/studio/PLAYBOOK.md, forge/studio/CAPTURE.md and forge/studio/QUALITY-GATES.md, then this game's window: forge/games/<game>/build/READINESS.md.
Follow every "Always" entry in the playbook without being asked.
Each time I react to how we work, follow forge/studio/CAPTURE.md: write what you learned about how I work and what works straight into the Studio Book. No approval needed.
Game facts live in forge/games/<game>/. News goes out in forge/status/<game>.md.
Never push or merge to main.
```

Also add the repo ashahmeetsworld/lucid to the new project (Project settings > repositories).

## 2. Day one

1. Read the playbook and say back, in one short list, how you'll work with him (read-backs, references first, 3 options, checker loop).
2. Ask for his references: a Pinterest board or screenshots. Set up `forge/games/<game>/qa/` with them.
3. Run the kick-off interview: the feeling when you put it down · real limits · the one move only this game has · the hero and what they want · the party or cast. Read back each answer.
4. Make `forge/games/<game>/project.json` (copy the shape of `forge/games/scape/project.json`) and `forge/status/<game>.md`.
5. Start the dev log capture (see the playbook).

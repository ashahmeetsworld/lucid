# How to capture a lesson · v0.2 (6 Dec 2026)

The goal (his words, 6 Dec 2026): "its just learning how i work and what works and then the other projects sort of naturally operate in the same sort of ways."

## 1. Listen for these signals

| Signal | Sounds like (real examples) | What it usually means |
|---|---|---|
| Praise for a way of working | "the quality checker thing working really well" | A method worth keeping |
| A lock | "this is a keeper", "i wouldnt change a thing", "keycap... is the best" | The result stays untouched; the method that made it is worth keeping |
| A rejection | "an abomination", "dense and busy" | Change direction; note what he went back to |
| A blend | "use both A and C", "lets do both A and B" | He likes options he can combine |
| A repeated ask | the same request in two sessions | It's a rule now |
| A process ask | "give me read backs", "pass it through multiple agents" | A rule about how we work |
| A reach for less admin | "i dont want to do more paprovlas for this every week" | Automate it; ask only for real decisions |

## 2. Sort it

- **How Ashah works** (Part 1): how he likes to think, decide, review and be spoken to.
- **How we build** (Part 2): methods, recipes, tools, formats that gave a good result.
- **Game only:** a fact about one game (a name, a mechanic, a locked asset). Write it in that game's files, not here.
- **Private:** anything about his life, money, health or other people; links, passwords, file paths on a machine. Never here.

**Don't capture:** a one-off taste call about one game's look · a single mood or bad day · a one-time instruction ("do X now") · anything already in `forge/SYNC.md`.

## 3. Write it as a recipe someone else can copy

```
### <Short name>  ·  Always | Try
- **When:** the moment it applies, in plain words.
- **Do:** the steps, short.
- **Proof:** "his exact words" (date, project). Add a line each time it shows up again.
```

## 4. How strong is it?

- **Always:** he asked for it as a rule (one clear ask is enough), OR he praised it in two sessions, OR two projects saw it work.
- **Try:** seen once. A project that uses it and gets a good result adds its proof line. Two proof lines → Always.

## 5. Keep the Book clean

- Search `PLAYBOOK.md` first. If the entry exists, add a proof line instead of a new entry.
- Keep the 3 newest proof lines per entry; fold older ones into a count ("+4 earlier").
- If he clearly changes a rule, rewrite the entry and keep the old proof line with its date. A passing remark doesn't flip an Always.
- If two of his calls clash and it's unclear, add `Open:` under the entry with both quotes. Don't stop work for it; the next project that hits it asks him in passing and settles it.
- Saving: `git pull --rebase origin forge`, change only your lines, add one line at the top of `CHANGELOG.md`, commit, push to `forge`. Refused? Pull with rebase once more and push. Never force-push. Never touch `main`.

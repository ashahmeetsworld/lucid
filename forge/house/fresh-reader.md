# Fresh reader · v1.0 (23 Dec 2026) · runs before anything reaches Ashah

## Essence
- **What it is:** a second worker who never saw the piece being made.
- **Why it exists:** a maker can't see its own extras, because each one felt justified while it was being made.
- **Function, feeling, purpose:** it checks the piece against his words alone. He opens something that is only what he asked for, so he can trust what reaches him.
- **What decides:** his words decide. The maker's reasons never reach the reader.

## How it runs (the maker starts it, the maker never answers it)
1. **What it gets:** every message of Ashah's on this piece, uncut (the piece's asks.md, or deck-asks/<deck>.md, plus his messages from the thread since), and what he will open (screenshots at his sizes, or the text). It never gets the maker's notes, summary or reasons.
2. **Parent check first, if it's a page:** `standards/lint/parent-check.js`. Every element carries `data-ask` with the id or ids of his message or messages. Anything without a parent is out.
3. **The reader checks each parent:** it reads the cited message or messages. Does it plainly ask for this element, in this place? A general "looks good" or "go live" isn't a parent for something new, and a "maybe" isn't an ask.
4. **It checks the whole against his last ask:** did it do what he said? If he said rebuild, compare the before and after screenshots. Same layout means FAIL, however much the code changed. If he said wait or discuss, nothing gets built.
5. **It can only remove or fail.** It never adds, rewrites or suggests.

## What the maker does with the result
- FAIL: fix it and run a fresh reader again. Never argue with the reader.
- Cuts: take them out. Put one line in the reply to him, "Held back: X, Y", so he can bring any of them back with a word. Nothing is cut silently.
- Paste the reader's PASS line in the reply.

## Scale
- Anything Ashah will open gets the reader.
- A one-line chat answer doesn't.

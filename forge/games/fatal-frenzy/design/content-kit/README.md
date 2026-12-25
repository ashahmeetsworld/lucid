# Fatal Frenzy content style kit · v1.0 (26 Dec 2026)

Type a title, get a finished picture or a seamless loop in either look.
His words, 26 Dec 2026: "i think the Skyline menu would look great as the visual style for Fatal Frenzy content...both fo thes ehonestly". Drawn with the main menu's own code, so it matches what he saw.

| Style | What it is | Use it for |
|---|---|---|
| **Skyline** | The word is the city: lit towers, fighters on the roofs, the abyss far below | Titles, announcements, dev log covers |
| **Fault Line** | The frame cracks and the colour comes through | Clips, fighter reveals, match-ups |

The split by use is ours, a draft until he says.

## On a page
https://claude.ai/artifact/R4Gc2srmnQ5HjwDP2aGMGa (slug c2d02cea-f64a-4670-bd31-ff64434068df): type a title, pick the look, save the picture or loop. Built by `node page.js` from `page.html` and `kit.js` into `title-maker.html`; republish that file after any change to the kit.

## From the command line

    node make.js skyline "DEV LOG" --size post --who rush,ward,grap,ass --kicker "FIRST LOOK" --loop --out devlog
    node make.js fault "IT BROKE" --size wide --who grap,ass --loop --out broke
    node make.js fault "FIRST LOOK" --size post --who echo --colour violet --out reveal
    node make.js fault "VS" --versus --who hex,grap --size story --loop --out match
    node make.js fault "IT BROKE" --size wide --capture clip.mp4 --loop --out clip

Always writes a PNG; `--loop` adds an MP4 (30 frames a second, no sound).

| Option | Choices |
|---|---|
| `--size` | `post` 1080 x 1350 · `story` 1080 x 1920 · `wide` 1920 x 1080 |
| `--colour` | `red` (default) · `blue` · `violet`. A match-up uses the two fighters' own colours |
| `--who` | `rush` `grap` `ass` `anch` `boun` `ward` `hex` `echo`. Skyline takes up to four, Fault Line one (a reveal) or two (a fight) |
| `--kicker` | One small line under the title |
| `--capture` | A real picture or clip of the game, shown through the crack in Fault Line. Clips hold their last frame if shorter than the loop |
| `--seconds` | 4, 8 or 12. Skyline runs 8 and Fault Line 4 unless told |
| `--still` | Which moment the PNG shows, 0 to 1 through the loop |
| `--no-logo` | Leaves the logo off |

- Line breaks pick themselves. Put `|` where you want one: `"WHY|WE CHOSE"`.
- Short titles look best: one to three words. It warns when the letters come out small.
- Letters: A to Z, 0 to 9 and `- — . , ' : ! ? / + % # &`. Anything else stops with a message, never a gap.
- Needs Node with Playwright, and ffmpeg for loops and clips.

## Rules
- His logo is laid on untouched, from `decks/fatal-frenzy/img/title.png`. Never spell the game's name in this lettering.
- Real captures and the approved fighters only. Fighter names here are working names: keep them off anything public.
- No names of reference games or films. Nothing gets posted without his OK.
- Stories keep the title, logo and fighters out of the parts a phone covers.

## What's here
- `kit.js` all the drawing. `make.js` the command. `samples.js` and `samples/` the six samples. `deck.js` and `deck/` loose pieces for the project deck, plus `palette.json`. The words need a dark ground; the cream is weak on pale slides.
- Fighters and city come from `../main-menu-v1.0/src/`. The menu owns those files; the drawing code here is its own copy.

## Checked
Three rounds with a separate reviewer, against stills of the two menu mock-ups. Samples 1 to 4 and 6 passed. Its last fix on sample 5 (a foot sunk in the crack) was made after round three and checked by the maker. Loops close: the step from last frame to first is the size of any other step.

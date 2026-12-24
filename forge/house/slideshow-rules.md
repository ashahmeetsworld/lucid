# Slideshow Rules · v1.4

20 Dec 2026 · v1.4 (v1.3 20 Dec 2026, v1.2 19 Dec 2026, v1.1 17 Dec 2026, v1.0 7 Dec 2026) · Owner: Operations (Knowledge desk) · Status: LIVE

The one source of truth for how Ashah's slideshows look, feel and present information. It covers every deck, playbook, resource, workbook, venture deck, game deck, dev log and slide-style carousel, in this project and in every project outside it (Scape, Fatal Frenzy and any new one).

Copies (always the same version):
- Crew copy: /mnt/project-files/standards/slideshow-rules-v1.0.md
- Outside projects: ashahmeetsworld/lucid, branch forge, forge/house/slideshow-rules.md
- The old Notion page (https://app.notion.com/p/42fcc99792cd8153a476cf9b3891aa4a) is a read-only archive at v1.0. Nothing new is written there.

How to read it:
- Text in quote marks is his words exactly as typed, typos kept, with the date.
- Every rule names where it came from.
- "Open" means he has not said yet. Ask him. Never fill the gap with a guess.
- His newest message beats this page. Then update this page the same day (section 16).

---

## 0. Before you build anything

- **The floor.** The Outreach Playbook v1.0 is the minimum for every slideshow. "this is the standard for all presentations, slideshows, resources, all of that. and by standard i mean the floor. this level of flow, intuitiveness, and just aesthetic taste its beautiful." (23 Nov 2026). For resources, the Relative Minds Field Guide v1.1 is also the floor: "this is the floor" (22 Nov 2026).
- **No template.** Each deck takes its shape from its own job. "every slideshow youve been making so far feels like its templated... you neglect the nuances of each slideshow as they get made, and the strategies and tactics of communication, visual storytelling" (19 Nov 2026). Write down this deck's job before page 1.
- **Build up from first principles.** "everything is built upwards from first principles" (15 Nov 2026). Start from who it's for, what they need, what we believe. Each page sits on the one before it.
- **Develop, don't renovate.** Adding to an existing deck? Read its own rules first and build inside them. "this isnt really a situation where im renovating, more so im developing. dont add anything that conflicts and make it all feel seamless." (30 Nov 2026, Relative Minds deck).
- **Use the source he names, exactly.** Open that file and lift it. Never rebuild it by eye. "its a constant thing where i give u a very specific instruction, and u just do something else instead" (7 Dec 2026, Lucid logo).
- **References first, read-back first.** Ask for his references before any new visual, read his notes back point by point, then build (Lucid Studio Book, 6 Dec 2026).
- **His pick is the go.** If he picks an option, build it. "you gave me 3 options, i selected one. like what more approval do u need" (6 Dec 2026, Scape).

## 1. How it should feel

- **Visual first, words second.** "these slideshow pages should be way more visual, inforgraphic, analogical, diagram vibes to real make it easy to understand from a close and then reading gives substacne and context as an addition... thats a rule for all slideshows." (14 Nov 2026).
- **Easy flow.** "i was worried about 57 pages but im flying through it bc each page is just so simple and easy to read." (23 Nov 2026). Many simple pages beat a few dense ones. A dense dev log PDF read as "dense and busy". As slides it was "more my style" (6 Dec 2026, Scape).
- **His taste filter.** Deep darks, soft glows, fluid motion, vivid colours (15 Nov 2026). Every design call needs a good "why".
- **Each page is a whole piece.** Every page should feel like a designed poster, never text dropped on a picture (15 Nov 2026).

## 2. Page types

Use the types this deck's job needs. Don't force all of them in.

| Page | What it does | Source |
|---|---|---|
| Cover | Title card. On Lucid work, the LUCID logo is on the first slide. | Lucid, 6 Dec 2026 |
| Contents | Clickable, by default, on every slideshow, without being asked. Lists every page under its chapter, across two pages if it's long. New pages go into the contents too. Each entry moves to its page inside the same slideshow (see "Getting around" below). | his ask, 4-5 Dec 2026; default 20 Dec 2026 |
| Section title | Opens a chapter (see section 9). | Playbook floor |
| Idea opener | Giant number, title, "Solves:" line, one-line image. | Playbook floor, 23 Nov |
| Diagram page | One diagram carries the idea: big numerals, rings, bars, versus columns, branches, timeline, ladder, funnel. | Playbook floor, 23 Nov |
| Use it page | The real words to use, plus 3 checks. | Playbook floor, 23 Nov |
| Teach page (resources) | Three beats per topic: analogy (understand) > framework diagram (use) > "Remember it" (one line, 3 ideas, 3 questions). | Field Guide floor, 22 Nov |
| Rounds page | Rounds of one thing side by side, the pick marked (see section 10). | Scape dev logs, 6 Dec |
| Gap / open page | Anything not decided is drawn unfinished (dashed, "waiting on you"). Never fill it in. | truths deck 15 Nov, venture decks 20 Nov |
| Changes page | Last slide of a source-of-truth deck: the same change log as its .md. | truths deck, 15 Nov |

**Getting around (default on every slideshow, his 20 Dec 2026).** "can u just give me an actual slideshow with clickable contents... maybe een temrporairly add a fiant "back to contents" button on the other pages for quickly going through the pages. i tihnk this is how all slideshows we do eer should ahve this. i always have to ask for the contents to be clickabel when i asked ti to be a default requirement for all of them, and i think the back to contents should be another one just so its navigable" (20 Dec 2026).
- **A real slideshow.** Deliver a slideshow (the Slides artifact), never a scrolling HTML draft page.
- **Clickable contents.** Every contents entry jumps to its page. Never wait for him to ask.
- **"Back to contents" on every other page.** A faint pill, top right (right 120px, top 36px, 24px Arial, dark glass, 70% opacity), clear of the page's own art. Check the corner is empty on every page first.
- **Links move, they never open.** "make sure the links on the slideshows dont open new tabs. its not an open function its a move to another page funciton. they can be mixed up but dont make the error." (20 Dec 2026). Every link to a page in the same slideshow (contents, back to contents, "see page 12", sources page numbers) moves to that page in the same tab. In the Slides artifact that means `data-href="#<slide id>"` on the element, never `<a href="...#slide-N">` (that opens a new tab). Only links out to other websites may open a new tab.
- **Check it live** before he sees it: present mode, click a contents entry and a back button, confirm you land on the right page and no new tab opened.

**Venture decks** use his chapters: Market, Brand, Systems, Offer stack (Product line for product ventures), Strategy. Never write "Flywheel" or "Roadmap" as chapter names again (renamed 25 Nov 2026). Market pages use literal titles: "the page titles need to be a bit more literal. 'who walks in' should be 'segmentation & icp'" (21 Nov 2026). His Market page list: Research & Insight, Segmentation & ICP, Customer Psychology (after Segmentation, 23 Nov), Positioning, Differentiation, Brand Equity. Market pages get as much craft as Brand pages: "why does the market section considerably lack more character than the others?" (21 Nov 2026).

**Not a deck:** slideshows like The Codes and The Founding Client are slideshows, not venture decks (5 Dec 2026, hub Library).

## 3. Layout grid

- **Grid and rulers, always.** "these grids and rulers will always remain an important aspect of designing these content pieces... its crucial honestly and i hope u can respect the importance of the visual harmony and balance." (24 Nov 2026).
- **Set the grid first:** margins, a top block (headline), a middle (picture), a bottom block (lines), then measure.
- **Top and bottom blocks similar in size.** The middle sits optically centred, with equal gaps above and below. Measure in pixels, never by eye (24 Nov 2026).
- **Floor sizes:** 1920 x 1080 pages with about 110 px side margins (Outreach Playbook). 1080 x 1350 slides with 84 px margins (December posters).
- **Fill the frame. Let it breathe, but no big empty areas.** "i would like to avoid too much empty space. its good if they reathe but for an example "three spirits" is a great example of just so much more blank space than the other slides." (6 Dec 2026).
- **A slide he leaves unapproved is usually off the grid.** Keep the idea and fix the grid. Don't swap the whole idea (30 Nov 2026, Lucid posts).
- **Ship a ruler overlay** (margins, block lines, centre line) as proof with each round (24 Nov 2026).

## 4. Alignment and symmetry

- **Non-negotiable.** "these dont line up. can i express the importance of composition and symmetry and harmony? i am a determined demanding perfectionist... thats the standard and we gotta strive." (19 Nov 2026).
- Repeated items share one baseline, one margin and one spacing. Titles on one line height, sub-labels in one spot.
- Pictures that tell the story alone are symmetric about the centre line, with one brightest point (24 Nov 2026, posters).
- Repeated tiles line up on a shared anchor and sit centred (Scape dev logs, 6 Dec 2026).
- **Centring is a choice, not a rule.** "doesnt have to be cnetered but everything else yeh." (6 Dec 2026, dev log text).
- Check alignment yourself with an overlay before he sees it. Treat it like spelling.

## 5. Type sizes and hierarchy

- **The headline does the job.** Huge headline, very few words (Playbook floor).
- **Size floor:**
  - 1920 x 1080 pages: headlines 96 px and up, 150 to 300 px for big-claim pages. Lines 28 to 40 px.
  - 1080-wide slides: hooks 130 to 230 px, readable on a small phone.
  - Nothing under 24 px anywhere. That's the Slides-safe limit (30 Nov 2026).
  - Relative Minds covers came back "too small" and went up to 140 px (29 Nov 2026).
- **Order of reading:** headline (a hook, never a label) > picture > line 1 (what the picture can't show) > line 2 (the turn). Each beat moves the thought on, and no word or idea repeats (24 Nov 2026).
- **Text treatment means size and proportion too.** "the text treatment also means size and portportion and stuff." (6 Dec 2026).
- **Only the venture's own type.** Never a style the brand wouldn't use (21 Nov 2026). No new typefaces when developing a deck (30 Nov 2026).
  - A·M·W: Cormorant Garamond (italic for voice) + DM Sans.
  - Relative Minds: Archivo wide caps for the statement, Garamond italic for the answering line, upright Garamond only for body.
  - Lucid: Unbounded + Space Mono.
  - Scape: the pixel title font (Silkscreen).
  - Fatal Frenzy: Archivo italic 900 with the red shadow.

## 6. How much text goes on a page

- **One idea per page.** "each page is simple, one idea, communicated effectively through words and visuals... each element has to be meaningful." (20 Nov 2026).
- **One idea per page is elegance at work.** "i think a good translation for trhe slideshow rule of "one idea per slide" and the rules about how to communicate it, really ties back to elegance as essence + meaning and subtext." (17 Dec 2026).
  - Name the page's essence first: the one thing a reader must take away. Cut every part that doesn't serve it. The rules in this section are all ways of making that cut.
  - What's left carries the meaning on the surface and the subtext underneath: the page says one thing plainly and still holds more on a second look.
  - A visual that does no job beside a list of parts explains an idea without letting anyone feel it (Brand Equity page, 17 Dec 2026).
  - The method behind it: the six ideals, hard-rules card v1.2 rule 14 (/mnt/project-files/standards/hard-rules-card-v1.0.md).
- **No captions or subtitles under visuals.** "get rid of that... bc its not essential" (21 Nov 2026). If something is lost, make the picture carry it. Never explain one idea three times.
- **Simple means the fewest essential parts,** not stripping out meaning (21 Nov 2026).
- **Headline + picture is often enough.** He cut every sub line on The Codes (20 Nov 2026). A dev log slide is "Headline, one sub line, the picture. Nothing else." (SYNC rule 13, 6 Dec 2026).
- **No little labels, ever.** "its literally riddle in everything you make... most of the time it feels forced and unecessary." (17 Nov 2026). Then: "its got all of these little things... i did aks for them to always be removed." (6 Dec 2026). That covers eyebrows, kickers, section pills, footers, page counters, "SWIPE", picture captions and tags on the art. His one exception is the FREE pill on the Session.
- **Never his chat messages as copy.** "thats just like a message i sent in a chat its got no place being there." (6 Dec 2026).
- **Don't scatter his explaining words across pages.** "dont go running along and isnerting these terms im using into everythng either. im just explainng it to you so you can execute it properly" (20 Nov 2026).
- **Real research, not his passing remarks** (20 Nov 2026). Real brands, in their own familiar words (24 Nov 2026).
- **References stay in his industries.** "keep all of our references and examples to brands within the main 5 industries i've set out to dominate... this is key." (25 Nov 2026). The six now are fashion, luxury and lifestyle; advertising, marketing and media; music, entertainment and performance; gaming and interactive; architecture and product design; emerging creative technology. Top-tier lifestyle household names also pass.
- **Analogies only for hard ideas.** "youre pushing the analogies too hard... theyre a technique used to simplify and communicate more sophisticated and complex ideas... it was easy to understand without an analogy at all" (15 Nov 2026).
- Plain words, Australian spelling, no person names, no emoji in brand work (project rules).

## 7. Colour

- **One colour per chapter.** Glow goes only on what matters (Playbook floor).
- **One light.** Each frame has one source and one brightest point. Colour marks the point (A·M·W world brief 15 Nov, Relative Minds).
- **Each venture keeps its own palette.**
  - A·M·W: night palette, never white or cream pages, never noon. Brand lights are blue, purple, pink, green, aqua and peach (15 Nov 2026).
  - Relative Minds: colour only as light. Pale colours never carry words on paper (29 Nov 2026). Chapter dividers fade white, then the next section's colour, then black (23 Nov 2026).
- **Colour can come from the picture.** Dev log hooks take their fade from the hook picture: gold into wood for 1.0, white into cherry pink for 2.0 (his picks, 7 Dec 2026). He decides each time whether the inside slides use the hook's colours or the Lucid beam.
- **Whole lines in gradient read better than odd single coloured words.** "where it says scape, circle, wood, haven and its in all blue, doesnt sit right. the blue to pink is better...but it only works in some cases" (6 Dec 2026). Words glow from behind. No hard colour splits.

## 8. Images

- **The picture tells it alone,** at a glance, on a small screen (24 Nov 2026). "every diagram must be immediately intuitive without relying on text" (20 Nov 2026).
- **His shortlisted references stay raw.** "i gave u the raw pinterest inspiration... nothing about it needs to change." (30 Nov 2026). Never recolour, greyscale or overlay them. Pins outside his board sections are mostly his discards.
- **Real logos and real pictures.** The proper wordmark, lifted from the source (23 Nov 2026, 7 Dec 2026).
- **Drawn systems, not clip art.** "stop making ur designs so amateur" (30 Nov 2026). Draw with type, planes, light and dots, never cartoon figures.
- **Vary the art.** He flagged the same blue castle used too often for Scape (30 Nov 2026). No two neighbouring images that look alike but are about different things (Scape dev logs, 6 Dec 2026).
- **Facts in pictures must be true.** "Castle that walks" was inaccurate and is never used (30 Nov 2026).
- **No fake numbers or filler** anywhere he looks. Empty beats fake (5 Dec 2026).

## 9. Section title pages

- **Playbook floor:** a roman numeral, the chapter name and an aurora in the chapter colour.
- **His reference for big chapter openers:** the Zeitgeist venture deck chapter pages. A big glowing gradient orb off one edge, huge block caps, and an italic serif line under them (29 Nov 2026).
- **Each venture's own version:** Relative Minds uses the day-into-night divider (23 Nov 2026). Dev logs use section title pages, then notes and his picks side by side (Studio Book, 6 Dec 2026).
- **Subsection openers inside a chapter:** the heading is centred and a step larger than an ordinary page title, with a quieter echo of the chapter glow, so it reads as a sub-title page rather than another ordinary page. The page still carries real substance (a map of the subsection), never the heading alone (20 Dec 2026).
- Still no labels on them (section 6).

## 10. Versions and rounds pages

- **Every deliverable shows its version** (v1.0, v1.1...) (project rule). On game decks, only the cover and last page labels change when the version moves (Scape deck v1.7).
- **We iterate, we don't redo.** "we dont do redos...we iterate... its not redo after redo its revision after revision." (15 Nov 2026). Name the base that works, change only what he flagged, and keep approved words exactly.
- **Rounds pages (dev logs):** show the rounds of one thing side by side, in order, with the pick marked. Tell the story of the change through the pictures, for example four rounds of the hero, or night from black to blue (Scape dev logs, 6 Dec 2026).
- **Review rounds:** end each round with one image of the whole set, numbered and dated, approved and held marked. Close-ups are extras. One version tab per full round, and no empty tabs (24 Nov 2026).
- **A page he deletes is out.** "if i delete them it means theyre out and either need to be replaced (just replace them) or dont need to be there." (28 Nov 2026). Never bring it back.
- **Pages he kept or edited are set.** Never touch, move or "fix" them. Only add new pages (30 Nov 2026).
- **Unapproved copy slide = a new idea,** not new wording. "if i dont approve something, dont just change the wording and keep the same thing. i want something new" (25 Nov 2026). For visual slides, see section 3.
- **Source-of-truth decks** keep old versions side by side and end on the change log (15 Nov 2026).

## 11. Timelines and overviews

- **Show the whole thing in context.** "i wanna see it in context to the other slides" (6 Dec 2026). "can i see just these 2 with all their slides" then "give me 2 images 1 for each" (6 Dec 2026). One image per piece, every slide in it.
- **The full piece, not pieces.** Show the whole page or whole set each round (17 Nov 2026, site).
- **The contents page is the deck's overview** (section 2).
- **Timelines:** the Playbook floor draws a timeline as one line across the page with glowing dated points. Seasons run as a strip of dated blocks (hub season line, 5 Dec 2026).
- **Open:** he hasn't set his own rule for timeline pages yet. Ask him before inventing a new timeline style.

## 12. Video and motion in slides

- **True speed, never sped up.** Clips play at real speed (his ask, 7 Dec 2026). Show game footage at the game's own pace and framing. Zooming in makes things cross the frame faster, so match the speed to the crop (Scape dev logs, 6 Dec 2026).
- **Living stills.** The camera stays fixed and the setting moves (fire, grass, critters). A character only moves when the slide is about a move (Scape dev logs).
- **Animated means animated.** "im just confirming these are animatd right?" / "not just still images?" (7 Dec 2026). When a set is motion, every slide moves. Words emerge from nothing, the scene tells the story, then it holds and breathes (30 Nov 2026).
- **Held slides** play already assembled, breathing only. Other slides build in from the first frame (30 Nov 2026).
- **The first frame is the finished hook card.** It is the grid thumbnail, with all its text visible. Never set a custom cover (6 Dec 2026).
- **Logo motion (Lucid):** the logo rises in last, only at the end of the hook and on the end slide. Never in the thumbnail, never over the picture slideshow (7 Dec 2026).
- **Motion taste:** drift and breathe, one moment per frame. He likes slow, rich motion (twinkling stars, water ripple, aurora drift). He hates wavy curtain rays (17 Nov 2026).

## 13. Dos and don'ts, at a glance

| Do | Don't |
|---|---|
| One idea, huge headline, picture carries it | Captions, subtitles, eyebrows, footers, counters, tags |
| Grid first, measure, ruler proof | Eyeball it or nudge font sizes and call it a round |
| Build inside the venture's own style | One recoloured template for every deck |
| Lift the source he names, exactly | Rebuild a logo or page from memory |
| Raw references as he shortlisted them | Greyscale, recolour or "interpret" his pins |
| Real research, real brands, his six industries | His passing remarks or chat lines as copy |
| Iterate on the base he approved | Redo, reword an unapproved idea, or restore deleted pages |
| Fill the frame and let it breathe | Big empty areas, or text crammed edge to edge |
| Real-speed, living motion | Sped-up clips, or stills passed off as animation |
| Draw open questions as unfinished | Fill gaps with guesses or fake numbers |

## 14. Adapting the rules to a project's own visual style

The rules travel. The look stays home. "AMW carries over to Relative Minds bc its generally about the quality and effective strategy" (29 Nov 2026). Flow, one idea per page, grid, symmetry, no labels, versions, true-speed motion and the checks apply everywhere. Type, colour, codes and pictures come from the project itself.

How to adapt:
1. Open the project's own deck and style notes first (deck.css, Brand chapter, style guide, its art). His rule when the Lucid posts came out the same: "all look templated... not how we roll" (30 Nov 2026). Scape and Fatal Frenzy slides go inside each game's own deck style.
2. Take its typefaces, palette, codes and real art. Add no new ones.
3. Lift its logo and marks from the source files, exactly.
4. Keep every rule in sections 0 to 13. Only the skin changes.
5. Check it side by side with the project's approved pages before he sees it.

**Example: Scape (pixel art).**
- **Dev logs** (look locked 7 Dec 2026):
  - The hook is the pixel SCAPE title in Silkscreen 700, with a dark outline and a soft glow. Its colour fade is taken from the hook picture, with DEV LOG N.N above it in the same pixel font.
  - Inside slides use white Unbounded headlines with a glow and a gradient accent line. He picks, per log, whether that accent is the Lucid beam or the hook's colours.
  - Use real game art and gameplay clips at true speed and the game's own framing.
  - Night is blue, not black, and lamps keep their warm pools (the game's own lighting rule).
  - The LUCID wordmark rises in at the end. No labels anywhere.
  - Rebuild files: forge/games/scape/devlog/amw-os/README.md.
- **Story walkthrough:** use the same rules in the game's pixel art style. One story beat per page, told by real game art and pixel type, with true-speed clips where it moves. Story words come only from his story bible, and reference works are never named. The exact walkthrough look is **Open**: show him a first page before rolling it out.

Other quick pointers:
- **Fatal Frenzy:** Archivo italic 900 with the red shadow, on a cream comic page.
- **Relative Minds:** ink and paper, Archivo wide caps with Garamond italic, echoes, colour only as light.
- **Sol Mafia:** its own deck v2.x look.
- **A·M·W:** night world, one light, Cormorant italic.

## 15. Checks before he sees it

- A separate checker who didn't make it scores the work against his references and approved pages, loops until it passes (max 3 rounds), and only then does he see it (Studio Book, 6 Dec 2026; crew pass, 24 Nov 2026).
- Proof with every round: the whole-set image, a ruler overlay, phone legibility, real fonts rendered, no clipping, version stamped, links and date checked.
- Navigation check: contents entries and "Back to contents" move to the right page in the same tab (section 2, "Getting around").
- Read his notes, holds and approvals before and after every round. Praised parts stay exactly (24 Nov 2026).

## 16. Keeping this page current

- When he refines a slideshow rule anywhere (this project, Scape, Fatal Frenzy, any project), the thread that hears it updates this page the same day: this .md and the Lucid Studio Book copy, both together.
- Bump the version (v1.1, v1.2...), add a change log line with his words and the date, and never remove one of his rules. Merge duplicates instead.
- Game projects that hear a new rule write it into forge/house/slideshow-rules.md and log it in forge/studio/CHANGELOG.md. A·M·W OS carries it into this .md.

## Change log
- v1.4 · 20 Dec 2026 · Section 2: "Getting around" made default on every slideshow: a real slideshow, clickable contents, a faint "Back to contents" on every other page, and links move to the page in the same slideshow, never a new tab. His words: "i always have to ask for the contents to be clickabel when i asked ti to be a default requirement for all of them, and i think the back to contents should be another one" and "its not an open function its a move to another page funciton." Contents row and section 15 check updated to match. Nothing removed.
- v1.3 · 20 Dec 2026 · Section 9: subsection opener pages, his note on the A·M·W Strategy chapter: "heading is centered and slightly larger... maybe a similar glow to the title page but more subtle. so it feels like the sub page rather than another ordinary page."
- v1.2 · 19 Dec 2026 · The Lucid copy moved from forge/studio/ to forge/house/ (his ask, 19 Dec 2026: one window into the house method for the game projects). Paths only; no rule changed.
- v1.1 · 17 Dec 2026 · Section 6: added "One idea per page is elegance at work" (essence, then meaning and subtext), his note on the venture deck pages: "ties back to elegance as essence + meaning and subtext". Same day: copies list and section 16 now name the two live file copies only; Notion is a read-only archive (project rule, 13 Dec 2026). Everything else unchanged.
- v1.0 · 7 Dec 2026 · First version, his ask: harvested from the Outreach Playbook, the Field Guide, The Codes, the venture decks (A·M·W, Relative Minds, Sol Mafia, Lucid), the truths deck, the December posters, the Lucid first posts, the Scape dev logs, project memory and thread history.

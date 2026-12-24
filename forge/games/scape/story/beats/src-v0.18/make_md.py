# Writes the .md companion from data.py (same content as the PDF, as text)
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from data import *
exec(open(os.path.join(HERE, 'simple17.py')).read())
from act1_data import *
OUT = os.path.join(HERE, '..', 'build', 'story-beats-v0.18.md')
BUILT = {'yes': 'built', 'part': 'part built', 'no': 'not built'}
L = []; w = L.append

def beat(b):
    w(f"- **{b['n']} · {b['t']}** · {b['tag']} · {b['st']} · {BUILT[b['b']]}  ")
    w(f"  {b['l']}" + (f"  \n  ▸ {b['p']}" if b.get('p') else ""))

def web(wb):
    names = {n[0]: n[4] for n in wb['nodes']}
    kinds = {'p': 'talk', 'k': 'learn', 'x': 'find', 'r': 'gain', 'm': 'main road'}
    w(f"**Side-quest web: {wb['title']}** (DRAFT). {wb['note']}\n")
    for a, b, lab in wb['edges']:
        w(f"- {names[a]} → {('(' + lab + ') ') if lab else ''}{names[b]}")
    linked = {x for e in wb['edges'] for x in e[:2]}
    for n in wb['nodes']:
        if n[0] not in linked: w(f"- {n[4]} ({kinds[n[3]]})")
    w("")

w(f"# {TITLE} {VERSION}\n\n{DATE} · the text companion to story-beats-{VERSION}.pdf. Both are built from src-v0.18/data.py.\n")
w("Tags: MAJOR moves the story · MINOR texture · SIDE optional. HIS = his call · DRAFT = a proposal, bin it freely · OPEN = his question, with a lean. Act 1 plays through in the live game, v0.49 (the final pass). Episode pages say which build they were written from: v0.32 where the final pass changed them, otherwise v0.28 (episodes 1 to 3), v0.29, v0.30 or v0.31.\n")
w(f"## What's new in {VERSION}\n")
for a, b in CHANGES: w(f"- **{a}.** {b}")
w("\n## The whole game\n\n" + SPINE + "\n")
for a in ACTS: w(f"- **Act {a['n']} · {a['who']} · {a['sub']}** ({a['age']}). {a['line']} {a['havens']} havens · {a['dungeons']} dungeons · {a['crew']} · {a['enemies']}.")
w("\nRoad of the game: " + " → ".join(f"{ {'H':'haven','D':'dungeon','C':'joins','E':'turn'}[k] }: {lab}" for k, lab, a in GAME_LINE) + "\n")
w(f"> INTERNAL, never in the game: {HIDDEN_OVERVIEW}\n")
w("## Rules this book keeps\n")
for s, t in RULES: w(f"- {s} · {t}")
w("\n## Nine dungeons, nine lessons\n")
for d in DUNGEONS: w(f"- **D{d['n']} · {d['place']}** (Act {d['act']}) · *{d['lesson']}* · {d['st']}. {d['how']} Enemies: {d['spirits']}.")
w("\nEnemy families:\n")
for n, s, t, st in FAMILIES: w(f"- **{n}** (from Act {s}) · {st}. {t}")
w("\n## Day and night\n\n" + DAYNIGHT_RULE + "\n")
for t, d, p, f in NIGHT: w(f"- **{t}** (OPEN). {d} Play: {p} Feels: {f}.")
w(f"\n{NIGHT_LEAN}\n")
w("## The crew\n")
for c in CREW: w(f"- **{c['role']}** · {c['st']} · {c['joins']}. Look: {c['look']}. {c['who']}")
w(f"- Close seconds: {', '.join(n for _, _, n in CREW_SECONDS)}. {CREW_SECONDS_NOTE}\n")
w("# Act 1 · The boy\n")
w("\n## The new Act 1 (his locks 19-24 Dec). Build from this section.\nLOCKED = his yes. DRAFT = proposed: build it, he judges it in play.\n")
w("Ages: boy 10 / 15 / 20 · Ranger 20 / 25 / 30 · witch 15 / 20 / 25.\n")
w("Ranch, days 1 to 3: he takes Grandma's lamp out on each adventure and she has him hang it on its hook before bed. Errands send him to the haven and other parts of the valley. Once she's gone he never hangs it up; he takes it with him. In bed he lies awake and hops straight out. Everything else in episodes 1 to 3 stays.\n")
w("BUILT in v0.36 (24 Dec): the lamp ritual; a day 2 loaf for the scavenger; a day 3 trip for lamp oil and a new wick; the night walk home from the spirit wood. The loaf, oil and wick errands and the night-walk line are DRAFT until Ashah has played them. After the loss the lamp waits on the porch boards and he takes it with him.\n")
def tri_md(t):
    for l, (x, v) in zip(("Parable", "Learns", "Principle"), t): w(f'- {l} ({"LOCKED" if v else "DRAFT"}): <i class="zmm">{x}</i>')
for z in ZONES:
    if not z["tri"]: continue
    w(f"\n### {z['n']} · episodes {z['eps']}\n{z['place']} {z['feel']}\n"); tri_md(z["tri"])
    for e in EPS:
        if e[1] != z["id"]: continue
        w(f"\n#### E{e[0]:02d} · {e[2]}\n{e[3]}\n"); tri_md(e[6])
        for x, v in e[7]: w(f"- {'' if v else 'DRAFT: '}{x}")
        w("- In the live game " + LIVE_BUILD + ", in pictures: " + " · ".join(c for _, c in live6(e[0])))
        if e[8]: w("- STILL OPEN: " + " ".join(e[8]))
w("\n### Light, the spine of the whole game (Ashah, 24 Dec 6:08pm)\nHe takes the lamp, follows its light to the runes, crosses the country of darkness, then has to hang it up to go into the dark. Each of the crew shows him another way to handle the dark, and he goes in with none of them.\n")
for a_, b_, k_ in (("The boy", "lamp light", 1), ("The Ranger", "no light, or fireflies", 1), ("The witch", "fire light", 1), ("The hustler", "city lights", 1), ("The Breaker", "car lights", 1), ("The Mender", "an ember", 0), ("The Trickster", "a will-o'-wisp", 0)): w(f"- {a_}: {b_} ({'LOCKED' if k_ else 'DRAFT'})")
w("\n# The old Act 1 build (episodes 4 to 21 are replaced by the section above; never build from these)\n")
w("\n## Act 1 as a season (21 episodes, 8 milestones)")
w(SEASON_NOTE + "\n")
for mm in MILESTONES: w(f"- **M{mm[0]} · {mm[1]}** · {mm[3].upper()} · arrives: {mm[2]}. Episodes " + ", ".join(str(e[0]) for e in SEASON if e[3] == mm[0]) + ".")
w("")
for e in SEASON: w(f"- **E{e[0]:02d} · {e[1]}** ({e[2]}, M{e[3]}). {e[4]}")
w("\n## Episodes in depth, as played in the build")
for d in EP_DEEP:
    w(f"\n### E{d['n']:02d} · {d['title']} · {d['sub']} · demo {d.get('demo', 'v0.21')}{' · ' + REPLACED[d['n']] if d['n'] in REPLACED else ''}")
    for j, b in enumerate(d['beats'], 1): w(f"{j}. {b}")
    w(f"- **What it plants:** {d['plants']}")
    w("- **Shots:** " + " · ".join(c for _, c in d['shots']))
w("")
for i, r in enumerate(ACT1, 1):
    w(f"## {i:02d} · {r['name']} · {r['when']}\n")
    for b in r['beats']: beat(b)
    w(f"\n**Day / night.** {r['day']}  \n**Runs dry.** {r['dry']}\n")
    if r['id'] in EXTRAS:
        t, st, rows = EXTRAS[r['id']]
        w(f"**{t}** ({st})\n")
        for row in rows: w("- " + " · ".join(x for x in row if x))
        w("")
    web(r['web'])
for a, act in ((2, ACT2), (3, ACT3)):
    A = ACTS[a-1]
    w(f"# Act {a} · {A['who']} · {A['sub']}\n\n{A['line']}\n")
    for p in act['parts']:
        w(f"## {p['name']}\n")
        for b in p['beats']: beat(b)
        w("")
    w("**Key minor beats** (DRAFT)\n")
    for m in act['minors']: w(f"- {m}")
    w("")
    if a == 2: web(ACT2_WEB)
w("# As built, in full\n\nWhat the live build does, piece by piece. Everything is DRAFT for Ashah to judge unless it says LOCKED.\n")
import glob, re
def clean(t):  # keep the hidden frame out of plain text; meaning lines go in the internal tag
    for x, y in (("Smell dungeon", "shrine"), ("a Hearing mini-boss", "one of the mine's mini-bosses"), ("Their fear is real", "They really are afraid"), ("the smell of the sea", "the sea on the air"), (" Add to the next beats book.", "")): t = t.replace(x, y)
    for x in ("fear faced together gets smaller", "disgust is learned, not born"): t = t.replace(x, f'<i class="zmm">{x}</i>')
    return t
for f in sorted(glob.glob(os.path.join(HERE, 'as-built', '*.md')), key=lambda p: ('R9' in p, int((re.findall(r'eps-(\d+)', p) or [99])[0]))):
    w(re.sub(r'(?m)^(#+) ', r'#\1 ', clean(open(f).read().strip())) + "\n")
w("# Threads and payoffs\n\n★ = full circle.\n")
w("| | Set up | Where | Pays off | Where |\n|---|---|---|---|---|")
for t in THREADS: w(f"| {'★' if t[0] else ''} | {t[1]} | {t[2]} | {t[3]} | {t[4]} |")
w("\n# Open questions for him\n")
for i, (q, opts, lean, flag) in enumerate(OPENQ, 1):
    w(f"**Q{i} · {q}**{' (from the checker)' if flag == 'checker' else ''}\n")
    for o in opts: w(f"- {o}")
    w(f"- Lean: {lean}\n")
w("# Final pass · demo v0.32\n\n**The four whole-season checks**\n")
for a, b in FINAL_CHECKS: w(f"- **{a}.** {b}")
w("\n**What was fixed**\n")
for a, b in FINAL_FIXED: w(f"- {a}: {b}")
w(f"\n**Scores per episode.** {FINAL_SCORE_ROUND}\n")
w("| Ep | Episode | Round 2 | Round 1 |\n|---|---|---|---|")
for n, t, a, b in FINAL_SCORES: w(f"| {n} | {t} | {a:.1f} | {b:.1f} |")
w(f"\n{FINAL_SCORE_SUM}\n")
w("# Checker notes · round 1 → v0.2\n\nRound 1 verdict: FAIL (strong bones; the long road east, the outskirts and the south forest failed the world memory test; three beats needed fixing). v0.2 folds in every fix that didn't need his call.\n")
w("| Checker item | What v0.2 did | State |\n|---|---|---|")
for c in CHECKER: w(f"| {c[0]} | {c[1]} | {c[2]} |")
w("\n**For round 2 to look at**\n")
for x in ROUND2: w(f"- {x}")
w("\n**For the build (not story changes)**\n")
for x in BUILD_FLAGS: w(f"- {x}")
open(OUT, 'w').write("\n".join(L) + "\n")
print('md ok', len("\n".join(L)))

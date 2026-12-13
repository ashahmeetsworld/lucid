# ---- v0.11: the whole-game design session (14 Dec)
from design14 import *
def _li(xs): return "".join(f"<li>{E(x)}</li>" for x in xs)
def _kv(xs): return "".join(f'<div class="fpc"><div class="fpch">{E(a)}</div><div class="fpct">{E(b)}</div></div>' for a, b in xs)
page(f'''<h2 class="pt">THE WHOLE GAME · HOW IT ALL CONNECTS</h2><p class="d14i">{E(D14_INTRO)}</p><div class="d14g">
<div class="fpcol fr-cream"><div class="ibh">{icon("key")} HOW THE PIECES HAND ON</div>{_kv(D14_LINKS)}</div>
<div class="fpcol fr-cream"><div class="ibh">{icon("spark")} THE EMOTIONAL SPINE (HIS)</div>{_kv(D14_SPINE)}<div class="ibh" style="margin-top:10px">THE ROT (LOCKED)</div><ul class="d14l">{_li(D14_ROT)}</ul></div>
<div class="fpcol fr-gold"><div class="ibh">{icon("star")} EVERY EPISODE</div>{_kv(D14_EPISODE)}</div></div>''', "Whole game · how it connects")
page(f'''<h2 class="pt">THE CREW IN THE DUNGEONS · RULES FOR EVERY DIVE</h2><div class="d14g d14g2">
<div class="fpcol fr-cream"><div class="ibh">{icon("key")} HIS RULES</div><ul class="d14l big">{_li(D14_PARTY_RULES)}</ul></div>
<div class="fpcol fr-dim"><div class="internal"><span class="itag">INTERNAL · THE HIDDEN FRAME · NEVER IN THE GAME</span>{E(HIDDEN_FRAME14)}</div></div></div>''', "Whole game · crew rules")
def _dung(d):
    n, name, who, st, idea, play, part = d
    return f'''<div class="fpcol fr-cream d14d"><div class="d14h"><b>DUNGEON {n}</b> · {E(name)} <span class="d14st">{E(st)}</span></div><div class="d14w">With {E(who)}</div>
<p class="d14p">{E(idea)}</p><ul class="d14l">{_li(play)}</ul><div class="d14q">{E(part)}</div></div>'''
for i in range(0, len(D14_DUNGEONS), 2):
    pair = D14_DUNGEONS[i:i + 2]
    extra = ""
    if any(d[0] == 7 for d in pair): extra = '<div class="d14refs">' + "".join(f'<img src="img/{k}.jpg"/>' for k in D14_D7REFS) + '<span>His dungeon 7 refs: entrance, inside, boss</span></div>'
    page(f'<h2 class="pt">THE DUNGEONS · {" AND ".join(str(d[0]) for d in pair)}</h2><div class="d14g d14g2">{"".join(_dung(d) for d in pair)}</div>{extra}', f"Whole game · dungeons {pair[0][0]}-{pair[-1][0]}")
for n, name, st, lines, ref, cap in D14_HAVENS:
    pic = f'<div class="d14hr"><img src="img/{ref}.jpg"/><span>{E(cap)}</span></div>' if ref else f'<div class="d14hr none"><span>{E(cap)}</span></div>'
    page(f'''<h2 class="pt">HAVEN {n} · {E(name.upper())} <span class="d14st">{E(st)}</span></h2><div class="fpcol fr-cream d14hv"><ul class="d14l big">{_li(lines)}</ul></div>{pic}''', f"Whole game · haven {n}")
page(f'''<h2 class="pt">STILL OPEN · START HERE NEXT SESSION</h2><div class="fpcol fr-gold d14op">{_kv(D14_OPEN)}</div>''', "Whole game · still open")

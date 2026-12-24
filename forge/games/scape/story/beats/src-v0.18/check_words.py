# Fails loudly if a hidden-frame word or a reference title shows anywhere outside the marked internal strip.
import re, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import data
B = os.path.join(HERE, '..', 'build')
BANNED = r"\b(root|sacral|solar plexus|heart|throat|third eye|crown|sight|hearing|smell|taste|touch|thinking|ego|storehouse|pure awareness|chakra|fear|disgust|joy|sadness|anger|surprise|jung|dante|dragon quest|earthbound|mother 3|spirited away|adventure time|ghibli|stardew)\b"
bad = []
for name in ('story-beats-v0.18.html', 'story-beats-v0.18.md'):
    t = open(os.path.join(B, name)).read()
    import html as H
    import design14
    for hx in (data.HIDDEN_OVERVIEW, design14.HIDDEN_FRAME14): t = t.replace(hx, '').replace(H.escape(hx), '')
    t = re.sub(r'<style>.*?</style>', '', t, flags=re.S)
    t = re.sub(r'<div class="zmean[^"]*">.*?</div>|<i class="zmm">.*?</i>', '', t, flags=re.S)  # internal meaning tags (his ask 16 Dec)
    for m in re.finditer(BANNED, t, flags=re.I):
        bad.append(f'{name}: "{t[max(0,m.start()-40):m.end()+30]}"')
print("\n".join(bad) if bad else 'hidden-frame words: clean (outside the internal strip)')

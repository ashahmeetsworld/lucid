"""Ashah's size rule (26 Dec 2026, 7:47pm): the Ranger is 30 squares tall. Monsters run from about 1 Ranger to 3.5 at the very most, attack poses included.
Everything that puts a monster in a picture goes through fit(). It stops on anything outside, so a wrong size can't be sent."""
RANGER, LOW, TOP = 30, 24, 106      # low end = "maybe slightly smaller" than the party


def fit(name, im):
    i = im.crop(im.getbbox()); t = f'{name}: {i.height} squares, {i.height / RANGER:.1f} Rangers'
    if not LOW <= i.height <= TOP: raise SystemExit(f'WRONG SIZE. {t}. Allowed: {LOW} to {TOP}.')
    print(t); return i

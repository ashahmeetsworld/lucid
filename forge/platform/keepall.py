#!/usr/bin/env python3
"""Does this build still have everything the newest live build has? v1.0

    python3 forge/platform/keepall.py <game-id> <path/to/build.html>

Run it from the root of a checkout of branch `forge`. ship.py runs it by itself, so a build that fails cannot be shipped.
It compares the new build with the newest one on the shelf (pages packed inside the game, such as the dungeons, are unpacked
and compared too) and stops when:
  GONE       a named piece (function, const, section heading, LAG FIX tag) or a block of lines was live and isn't in the new build
  WENT BACK  a line that had been updated is back to how it was in an older build
That almost always means the build was made on an old copy. Weld your change onto the newest build and try again.
If you took a piece out on purpose, say so, one piece at a time (a word from the report's line is enough):
    KEEPALL_OK="oldThing,LAG FIX 9" python3 forge/platform/ship.py ...
Standard library only.
"""
import base64, os, re, subprocess, sys, tempfile

SHELF = 'forge/platform/builds'
BACK = 15                                                    # how many older builds "went back" looks through


def key(v):
    return [int(x) if x.isdigit() else -1 for x in re.split(r'[._-]', v)]


def norm(t):                                                 # the version number changes every time: not a difference
    t = re.sub(r'(demo v)[\d.]+', r'\1X', t)
    return re.sub(r"(VER = ')[\d.]+'", r"\1X'", t)


def pages(path):
    """{page name: lines}. Pages packed as base64 in <script type="text/plain" id="...Src"> count as their own page."""
    t, out = open(path, encoding='utf-8', errors='replace').read(), {}

    def unpack(m):
        try:
            p = base64.b64decode(m.group(2), validate=True).decode('utf-8')
        except Exception:
            return m.group(0)
        out[m.group(1)] = norm(p).split('\n')
        return f'<packed page {m.group(1)}>'
    t = re.sub(r'<script type="text/plain" id="(\w+Src)">([^<]*)</script>', unpack, t)
    out['game'] = norm(t).split('\n')
    return out


NAME = re.compile(r'(?:^|[\s;{}])(?:async\s+)?(?:function\*?|const|let|class)\s+([A-Za-z_$][\w$]{2,})')
HEAD = re.compile(r'^\s*(?://|/\*|<!--)\s*(?:={2,}|-{3,}|<\w)[^\n]*')
TAG = re.compile(r'LAG FIX [0-9A-Z]+[a-z]?\b')


def names(lines):
    s = set()
    for l in lines:
        if len(l) > 60000:                                   # pictures and sounds
            l = l[:400]
        s.update(NAME.findall(l))
        s.update(TAG.findall(l))
        m = HEAD.match(l)
        if m:
            s.add(m.group(0).strip()[:90])
    return s


def hunks(a, b):
    with tempfile.TemporaryDirectory() as d:
        for n, x in (('a', a), ('b', b)):
            open(f'{d}/{n}', 'w', encoding='utf-8').write('\n'.join(x) + '\n')
        r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--no-ext-diff', '--text', '-U0', f'{d}/a', f'{d}/b'], capture_output=True)
    if r.returncode > 1:
        raise RuntimeError(r.stderr.decode()[:300])
    cur, res = None, []
    for l in r.stdout.decode('utf-8', 'replace').split('\n'):
        if l.startswith('@@'):
            cur = ([], [])
            res.append(cur)
        elif cur is not None and l[:1] in '-+' and l[:1]:
            cur[l[0] == '+'].append(l[1:])
    return res


def check(game, new, allow=(), shelf=SHELF, base=None):
    """-> (base version, [problem lines])"""
    root = os.path.join(shelf, game)
    vs = sorted((v for v in os.listdir(root) if os.path.exists(f'{root}/{v}/index.html')), key=key)
    if base:
        vs = vs[:vs.index(base) + 1]
    if not vs:
        return None, []
    base = vs[-1]
    N, B = pages(new), pages(f'{root}/{base}/index.html')
    bad, old = [], None
    for p, bl in B.items():
        nl = N.get(p)
        if nl is None:
            bad.append(f'GONE       the whole page "{p}"')
            continue
        gone = sorted(names(bl) - names(nl))
        text = '\n'.join(nl)
        bad += [f'GONE       {p}: {g}' for g in gone if g not in text]
        ns, bs = set(nl), set(bl)
        kin = {l.strip()[:16] for l in nl if l not in bs}     # changed and moved: the same line, starting the same way, is elsewhere
        for rem, add in hunks(bl, nl):
            lost = [l for l in rem if l.strip() and l not in ns]
            if not lost:
                continue
            fresh = [l for l in add if l.strip() and l not in bs]
            if old is None:
                old, first = {}, {}
                for v in vs[-1 - BACK:-1]:
                    for q, l in pages(f'{root}/{v}/index.html').items():
                        old.setdefault(q, {}).update((hash(x), v) for x in l)
                        first.setdefault(q, {hash(x) for x in l})
            o = old.get(p, {})
            if not fresh:                                    # lines of the last few builds that have simply vanished
                lost = [l for l in lost if l.strip()[:16] not in kin and hash(l) not in first.get(p, ())]
                if lost:
                    bad.append(f'GONE       {p}: {len(lost)} line(s), first: {lost[0].strip()[:130]}')
                continue
            if all(hash(l) in o for l in fresh):
                bad.append(f'WENT BACK  {p}: to how it was in {o[hash(fresh[0])]}: {lost[0].strip()[:130]}')
    return base, [b for b in bad if not any(a and a in b for a in allow)]


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    allow = [a.strip() for a in os.environ.get('KEEPALL_OK', '').split(',')]
    base, bad = check(sys.argv[1], sys.argv[2], allow)
    if bad:
        print(f'STOP: {len(bad)} thing(s) in the live {base} are missing from this build. It was probably made on an older copy.')
        print('\n'.join('  ' + b for b in bad[:40]))
        print(f'Weld your change onto {SHELF}/{sys.argv[1]}/{base}/index.html and try again. Taken out on purpose? See the top of keepall.py.')
        sys.exit(1)
    print(f'KEEPS ALL: everything in {base} is still here.')


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Ship a game build to the Lucid platform in one command. v0.4

    python3 forge/platform/ship.py <game-id> <version> <path/to/build.html> "What changed, in one line."

Run it from the root of a checkout of branch `forge`. It:
 0. stops if the version number is taken, or if the build is missing anything the newest live one has (keepall.py)
 1. copies the build to forge/platform/builds/<game>/<version>/index.html
 2. adds the build (size + sha256 + notes) to your entry in catalog.json and sets status "playable"
 3. commits and pushes `forge` (retries on network errors, merges if someone else pushed first)
 4. asks the platform to take it in now and waits until the build is live (about a minute for 20 MB)

Only touches your own game's entry and folder. Standard library only.
"""
import hashlib, json, os, shutil, subprocess, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keepall

PLATFORM = os.environ.get('LUCID_PLATFORM', 'https://lucid-platform.ashahpeters.workers.dev')
CAT = 'forge/platform/catalog.json'
STRICT = {'scape', 'fatal-frenzy'}                                           # games with several lanes shipping: the checks stop the build. For the others they only warn


def die(msg):
    print('SHIP FAILED: ' + msg)
    sys.exit(1)


def git(*a, check=True):
    r = subprocess.run(['git', *a], capture_output=True, text=True)
    if check and r.returncode:
        die('git ' + ' '.join(a) + '\n' + r.stderr.strip())
    return r


def newest(game):
    """the newest build of this game that is on GitHub right now"""
    r = git('ls-tree', '--name-only', 'origin/forge', f'forge/platform/builds/{game}/', check=False).stdout.split()
    return max((x.rsplit('/', 1)[1] for x in r), key=keepall.key, default=None)


def guard(game, version, src):
    """Two lanes once shipped the same number 20 seconds apart and the second wiped out the first (25 Dec 2026)."""
    stop = die if game in STRICT else lambda m: print('WARNING: ' + m)
    if os.path.exists(f'forge/platform/builds/{game}/{version}/index.html'):
        stop(f'version {version} is already on the shelf (newest: {newest(game)}). Weld onto the newest build and take the next number.')
    allow = [a.strip() for a in os.environ.get('KEEPALL_OK', '').split(',')]
    base, bad = keepall.check(game, src, allow)
    if base and keepall.key(version) <= keepall.key(base):
        stop(f'version {version} is not newer than {base}, the newest on the shelf')
    if bad:
        stop(f'{len(bad)} thing(s) in the live {base} are missing from this build. It was probably made on an older copy.\n  ' + '\n  '.join(bad[:40])
            + f'\nWeld your change onto the newest build ({base}) and try again. Taken out on purpose? See the top of forge/platform/keepall.py.')
    print(f'keeps everything in {base}' if base else 'first build of this game')


def main():
    if len(sys.argv) < 5:
        die(__doc__)
    game, version, src, notes = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    if not os.path.exists(CAT):
        die('run this from the root of a checkout of branch forge')
    if not __import__('re').fullmatch(r'[0-9A-Za-z._-]{1,32}', version):
        die('version may only use letters, numbers, dot, dash, underscore')
    if git('rev-parse', '--abbrev-ref', 'HEAD').stdout.strip() != 'forge':
        die('you are not on branch forge')
    data = open(src, 'rb').read()
    if len(data) > 95 * 1024 * 1024:
        die('build is over 95 MB (GitHub refuses files over 100 MB)')
    if b'localStorage.clear()' in data:
        print('WARNING: the build calls localStorage.clear(); that can wipe saves of other games.')
    sha, size = hashlib.sha256(data).hexdigest(), len(data)

    git('pull', '-q', '--no-rebase', '--no-edit', 'origin', 'forge')
    guard(game, version, src)
    seen = newest(game)
    cat = json.load(open(CAT))
    entry = next((g for g in cat['games'] if g['id'] == game), None)
    if not entry:
        die(f'no entry "{game}" in {CAT}; add your entry first (README step 2)')
    rel = f'forge/platform/builds/{game}/{version}/index.html'
    os.makedirs(os.path.dirname(rel), exist_ok=True)
    shutil.copyfile(src, rel)
    entry['builds'] = [b for b in entry.get('builds', []) if str(b.get('version')) != version]
    entry['builds'].append({'version': version, 'path': rel, 'size': size, 'sha256': sha, 'notes': notes[:300]})
    entry['status'] = 'playable'
    with open(CAT, 'w') as f:
        json.dump(cat, f, indent=2, ensure_ascii=False)
        f.write('\n')

    git('add', rel, CAT)
    git('commit', '-q', '-m', f'Lucid platform: ship {game} {version}\n\n{notes}')
    for i in range(5):
        r = git('push', '-q', 'origin', 'forge', check=False)
        if not r.returncode:
            break
        if 'rejected' in r.stderr or 'fetch first' in r.stderr:
            git('fetch', '-q', 'origin', 'forge')
            now = newest(game)
            if now != seen and game in STRICT:                                  # another lane got in between: this build doesn't have their work
                git('reset', '-q', '--keep', 'HEAD~1')
                die(f'{game} {now} went up while this one was being sent. Nothing was shipped. Weld your change onto {now} and try again.')
            git('pull', '-q', '--no-rebase', '--no-edit', 'origin', 'forge')
        time.sleep(2 ** i * 2)
    else:
        die('push failed: ' + r.stderr.strip())
    print(f'pushed: {rel} ({size} bytes, sha256 {sha[:12]}…)')

    # GitHub's raw files can lag a minute behind a push. Wait until they show this exact build,
    # because a pull that finds nothing marks the build as failed for a day.
    raw = 'https://raw.githubusercontent.com/ashahmeetsworld/lucid/forge/'
    def raw_ok():
        try:
            c = json.load(urllib.request.urlopen(raw + CAT + f'?t={time.time()}', timeout=30))
            g = next(g for g in c['games'] if g['id'] == game)
            if not any(b.get('sha256') == sha for b in g.get('builds', [])):
                return False
            h = urllib.request.urlopen(urllib.request.Request(raw + rel, method='HEAD'), timeout=30)
            return int(h.headers.get('content-length') or 0) == size
        except Exception:
            return False
    deadline = time.time() + 900
    while not raw_ok():
        if time.time() > deadline:
            die('pushed, but GitHub has not served the new files after 15 minutes. Run the pull later: curl -X POST ' + PLATFORM + '/v1/publish/pull')
        print('waiting for GitHub to serve the new files…')
        time.sleep(20)

    while time.time() < deadline:
        try:
            req = urllib.request.Request(PLATFORM + '/v1/publish/pull', method='POST', headers={'User-Agent': 'lucid-ship/0.2'})
            res = json.load(urllib.request.urlopen(req, timeout=300))
            lines = [l for l in res.get('log', []) if l.startswith(f'{game} {version}:')]
            print('platform:', lines or res.get('error') or 'already taken in')
            if res.get('ok') and (not lines or any(l.endswith(': live') for l in lines)):
                print(f'LIVE: {game} {version} is in every library at {PLATFORM}')
                return
            if any('failed' in l or 'mismatch' in l or 'skipped' in l for l in lines):
                die('the platform could not take the build: ' + '; '.join(lines))
        except urllib.error.HTTPError as e:
            if e.code != 429:  # 429 = pulled under a minute ago; anything else = this session can't reach the platform
                print(f'SHIPPED: {game} {version} is on the shelf. This session can\'t reach the platform ({e.code}), so it goes live at the next 30-minute pull. That is fine: report it as shipped.')
                return
            print('platform busy (one pull a minute), retrying')
        except Exception as e:
            print(f'SHIPPED: {game} {version} is on the shelf. This session can\'t reach the platform ({e}), so it goes live at the next 30-minute pull. That is fine: report it as shipped.')
            return
        time.sleep(65)
    die('pushed, but the platform has not taken the build in yet. The 30-minute pull will pick it up.')

if __name__ == '__main__':
    main()

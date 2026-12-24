#!/usr/bin/env python3
"""Fatal Frenzy freshness check (adapted from Scape's). Fail if a source section a round uses is older than the newest lock.
Usage: python3 check_fresh.py <newest-lock UTC ISO, e.g. 2026-12-17T13:47> [section ...]   (no sections = check all)
Newest lock: the latest "HIS CALLS" stamp in memory /channel_private/fatal-frenzy-world.md (use memory_read; reminders truncate)."""
import json, sys, os
if len(sys.argv) < 2: sys.exit(__doc__)
locks = sys.argv[1][:16]
want = set(sys.argv[2:])
src = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "SOURCES.json")))
stale = []
for name, v in src.items():
    if name.startswith("_"): continue
    for sec, ts in v["sections"].items():
        if want and sec not in want and name not in want and sec != "all": continue
        if ts[:16] < locks: stale.append(f"{name}.{sec} (as of {ts})")
for s in stale: print("STALE ", s, "< newest lock", locks)
print(("PASS: sources current for " + (" ".join(sorted(want)) or "everything")) if not stale else f"FAIL: {len(stale)} stale section(s). Update before building.")
sys.exit(1 if stale else 0)

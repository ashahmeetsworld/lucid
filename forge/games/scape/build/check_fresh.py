#!/usr/bin/env python3
"""Fail if any source of truth is older than the newest lock.
Usage: python3 check_fresh.py <newest-lock-date YYYY-MM-DD or ISO>
Get the date from memory_read of /channel_private/scape-notes-doc.md ([updated: ...]) or the newest dated lock in it."""
import json, sys, os
locks = sys.argv[1][:10]
src = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "SOURCES.json")))
stale = [(k, v["as_of"]) for k, v in src.items() if not k.startswith("_") and v["as_of"] < locks]
for k, d in stale: print(f"STALE  {k}: up to date as of {d}, newest lock {locks}")
print("PASS: every source is current" if not stale else f"FAIL: {len(stale)} stale source(s). Update them before building.")
sys.exit(1 if stale else 0)

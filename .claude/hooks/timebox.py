#!/usr/bin/env python3
"""Timebox guard (Ashah's rule, 24 Dec 2026): never be stuck in a step that can't hear him.
Blocks: foreground Bash over 15 min; any Agent call without the [TIMEBOX 12m] contract."""
import json, sys
d = json.load(sys.stdin)
tool, inp = d.get("tool_name", ""), d.get("tool_input", {}) or {}
def deny(why):
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse",
        "permissionDecision": "deny", "permissionDecisionReason": why}}))
    sys.exit(0)
if tool == "Bash" and not inp.get("run_in_background") and (inp.get("timeout") or 120000) > 900000:
    deny("TIMEBOX: foreground commands may not run over 15 min. Run it with run_in_background, or split it.")
if tool in ("Agent", "Task") and "[TIMEBOX 12m]" not in (inp.get("prompt") or ""):
    deny("TIMEBOX: agent jobs block you from hearing Ashah. Add the line '[TIMEBOX 12m] Run `date` at start; "
         "before 12 minutes pass, stop, save files, and return what is done + what is left.' and cut the job to fit.")
sys.exit(0)

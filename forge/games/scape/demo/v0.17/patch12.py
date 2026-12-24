# v0.12 patches on the assembled js (rep() checks each anchor matches exactly once)
rep("  if (!SIM) update(rdt);\n  draw(lastDoor, lastNear); requestAnimationFrame(step);", "  if (!SIM && WL_READY) update(rdt);\n  draw(lastDoor, lastNear); requestAnimationFrame(step);")
# Esc closes the satchel / the store counter first; it opens the pause menu only when neither is up
rep("  if (!TITLE) { if (e.code === 'Escape' && !cut) { openPause(); } return; }", "  if (!TITLE) { if (e.code === 'Escape' && !cut && !uiOpen()) { openPause(); } return; }")

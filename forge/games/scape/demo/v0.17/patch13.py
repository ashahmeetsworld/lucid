# v0.13 patches on the assembled js (rep() checks each anchor matches exactly once)
rep("hour = (hour + wdt * (keys.t ? 40 : 1)", "hour = (hour + wdt * (keys.t ? 3 : 1)")
# one list of fight scenes (the spirit wood, the hearing ruin's two levels, the dam)
rep("const START_HOUR = 16.5;\n", "const START_HOUR = 16.5;\nconst FIGHTSC = new Set(['dungeon', 'hear', 'hear2', 'ambush']);\n")
repall("scene === 'dungeon' || scene === 'hear'", "FIGHTSC.has(scene)")
# Grandma: each day has its own talk (story13.js granTalk13)
rep("""    else if (granNear()) { gran.hop = .15; if (!story.talkedGran) { say2(GRAN_SEND, () => beat('granTalk')); aWas = true; aTap = false; }
      else if (!story.haven1) talkOpen(GRAN_AFTER[gran.line++ % GRAN_AFTER.length], 'gran'); else talkOpen(GRAN_LINES[gran.line++ % GRAN_LINES.length], 'gran'); } }""",
    "    else if (granNear()) { gran.hop = .15; granTalk13(); } }")
# the rune: in the chase variant it only breaks when he grabs the dog
rep("  if (near && keys.a && !aWas) breakRune();", "  if (near && keys.a && !aWas) { if (runeMay()) breakRune(); else runeNo(); }")
rep("  if (rune.state === 'intact' && hero.punch && !hero.hitDone) { const P = punchPose();", "  if (rune.state === 'intact' && hero.punch && !hero.hitDone && runeMay()) { const P = punchPose();")
rep("scene === 'circle' ? (nearRune ? RUNE_PROMPT : interactPrompt())", "scene === 'circle' ? (interactPrompt() || (nearRune && runeMay() ? RUNE_PROMPT : null))")
# the dam fight and the deeper ruin: their own clearings, their own way back up
rep("function inClearing(x, y) { if (scene === 'hear') return hearClear(x, y);", "function inClearing(x, y) { if (scene === 'hear') return hearClear(x, y); if (scene === 'ambush') return ambArena(x, y) && !wlBlock(x | 0, y | 0); if (scene === 'hear2') return h2Clear(x, y);")
rep("go(scene === 'hear' ? {to: 'hear', at: [HEAR.stair[0], HEAR.stair[1] - 10], dir: 1, respawn: true} : {to: 'dungeon', at: ENTRY, dir: 1, respawn: true});",
    "go(scene === 'hear' ? {to: 'hear', at: [HEAR.stair[0], HEAR.stair[1] - 10], dir: 1, respawn: true} : scene === 'ambush' ? {to: 'ambush', at: [AMB.x - 40, AMB.y + 10], dir: 1, respawn: true} : scene === 'hear2' ? {to: 'hear2', at: h2Respawn(), dir: 1, respawn: true} : {to: 'dungeon', at: ENTRY, dir: 1, respawn: true});")
rep("  say('You wake by the stair.', 2.6);", "  say(scene === 'ambush' ? 'You get up. The dog is still barking.' : scene === 'hear2' ? 'You wake by the last door you came through.' : 'You wake by the stair.', 2.6);")
rep("  else if (scene === 'wild') drawWorld(a, b, t, n, cx, cy);", "  else if (scene === 'wild' || scene === 'ambush') drawWorld(a, b, t, n, cx, cy);\n  else if (scene === 'hear2') drawHear2(cx, cy);")
# the second townsfolk sheet (the road, Kindlewick)
rep("load(A.folk[m]).then(i => FOLKIMG[m] = i));", "load(A.folk[m]).then(i => FOLKIMG[m] = i), load(A.folk2[m]).then(i => FOLKIMG2[m] = i));")
rep("inn: 'inside, the inn'})[scene]", "inn: 'inside, the inn', pub: 'inside, the Tipsy Lantern', records: 'inside, the record shop', bakery: 'inside, the bakery', cottage: 'inside, an orchard cottage', guard: 'inside, the gatehouse', hear2: 'deeper in the ruin', ambush: ''})[scene]")
rep("Object.getOwnPropertyDescriptors(wlHooks()));", "Object.getOwnPropertyDescriptors(wlHooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(s13Hooks())); if (typeof h2Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(h2Hooks())); if (typeof ix13Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(ix13Hooks()));")
# the dream slip works outside fights too (the world, the yard, the circle): hold it to see what's only half there
rep("  const c = slip.cfg, can = !!SCENES[scene].dodge && !pending && !hero.down;", "  const c = slip.cfg, can = (!!SCENES[scene].dodge || scene === 'wild' || scene === 'out' || scene === 'circle') && !pending && !hero.down && !TITLE && !cut && !convo;")
rep("else if (scene === 'circle' && (slip.on || slip.meter < 1)) drawSlipMeter(4, 4);", "else if ((scene === 'circle' || scene === 'wild' || scene === 'out') && (slip.on || slip.meter < 1)) drawSlipMeter(4, H - 16);")

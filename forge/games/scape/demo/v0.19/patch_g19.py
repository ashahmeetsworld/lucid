# v0.19 glitch fixes (patch_g19.py): runs after patch18 on the assembled JS
# 3 · the old-highway chain gate: a deeper foot polygon, so he can't stand inside the bar line and paint over it
rep("{o: '#3a2618', b: [[[-19, 0], [17, 0], [17, -3], [-19, -3]]], s: ['blob', 0, 0, 19, 2]}", "{o: '#3a2618', b: [[[-19, 1], [17, 1], [17, -8], [-19, -8]]], s: ['blob', 0, 0, 19, 2]}")
# 7 · supper on the table in the house: drawn in the depth pass around the boy
rep("drawHero({in: sheet.in}, 'in', 'in', 0, near);", "if (scene === 'house' && typeof g19Supper === 'function') { g19SupperLatch(); g19Supper('pre'); } drawHero({in: sheet.in}, 'in', 'in', 0, near);")
rep("occluders(A[scene].occl, oneA, 'in', 'in', 0, scene === 'barn' ? 12 : 30);", "occluders(A[scene].occl, oneA, 'in', 'in', 0, scene === 'barn' ? 12 : 30); if (scene === 'house' && typeof g19Supper === 'function') g19Supper('post');")

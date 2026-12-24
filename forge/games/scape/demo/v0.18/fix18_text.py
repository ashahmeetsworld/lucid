# v0.18 story checker r1 line fixes (L2-L26). Each anchor must match exactly once.
import sys
def fix(f, a, b, n=1):
    t = open(f).read(); c = t.count(a)
    assert c == n, f'{f}: anchor x{c}: {a[:80]!r}'
    open(f, 'w').write(t.replace(a, b))
Q = "\\'"
fix('story17.js', "'Out and back. The haven keeps the gate open for the shed lad.'", "'They know me at the gate now. Shed lad.'")
fix('story17.js', "return 'Follow the dripping.';", "return 'Water, dripping somewhere. Steady, like counting.';")
fix('story17.js', "return 'Back to the papermaker.';", "return 'She said bring her something from down there. I did.';")
fix('haven17.js', "'Talk to the grocer, if she"+Q+"ll have you. She has a soft spot.'", "'Stop looking at me like that.'")
fix('story13.js', "'Lantern Square"+Q+"s straight up the high street. Follow the music.'", "'Square"+Q+"s up the top. Quiet these days. Don"+Q+"t ask me, I only do the gate.'")
fix('story13.js', "say('Kindlewick. Walls, a gatehouse, and past it, music.', 3.6)", "say('Kindlewick. Walls, a gatehouse, lanterns on every string. Everyone talking. Nobody playing.', 3.6)")
fix('systems.js', "wlPondSaid = true; say('Someone is sitting by the water.', 3);", "wlPondSaid = true;")
fix('story13.js', "'There"+Q+"s a man sitting by the pond up there. He doesn"+Q+"t talk. I said hello four times.'", "'There"+Q+"s a lady by the mound who trims the lanterns. She talks to it. I said hello four times.'")
fix('story13.js', "Wasn"+Q+"t me. Wasn"+Q+"t anyone, apparently.'", "Wire snapped clean. Nobody"+Q+"s owned up.'")
fix('haven17.js', "'You have to say \"I have no family\". That"+Q+"s your line.'", "'You have to knock and say \"Can I come in?\" And we say no. That"+Q+"s the game.'")
fix('night17.js', "'Fire. Now. They don"+Q+"t like it.'", "'Light. Find a light. They don"+Q+"t like it.'")
fix('story17.js', "v17Audio('growl'); say('A growl, low, at nothing you can see.', 3); }", "v17Audio('growl'); dogC.hackles = 2.5; }")
fix('story17.js', "SIGNS17.lean = 4; say('For a few seconds the shadows lean the wrong way.', 3); }", "SIGNS17.lean = 4; }")
fix('story17.js', "'You"+Q+"ve got a good arm on you. And that dog. Tell him sorry from me.'", "story.dogGone ? 'You"+Q+"ve got a good arm on you.' : 'You"+Q+"ve got a good arm on you. And that dog. Tell him sorry from me.'")
fix('story17.js', "Mind how you go past that farm. They got their papers", "Farm"+Q+"s empty, if you came past it. They got their papers")
fix('v15.js', "'Mind the stones on the heath. They lean toward you when you"+Q+"re not looking. Only a bit.'", "'The stones on the heath lean a bit more every year. Nobody"+Q+"s ever caught them at it.'")
fix('world17.js', "return 'The lighthouse with no sea';", "return 'The heath';")
for f in ('haven17.js',):
    t = open(f).read(); assert t.count('alright') == 3; open(f, 'w').write(t.replace('alright', 'all right'))
print('fix18_text ok')

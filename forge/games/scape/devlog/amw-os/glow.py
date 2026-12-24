# Pinned-post text treatment for dev log slides: glow on every headline, gradient accent words (cyan->pink / cyan->violet), no RGB split.
import sys,glob
CY,VI,PK='#7CF7FF','#8F7BFF','#FF6BD6'
def acc(t,a=CY,b=PK,g='rgba(143,123,255,.75)'): return f'<span class="acc" style="--a:{a};--b:{b};--g:{g}">{t}</span>'
CSS='''<style>
.acc{background:linear-gradient(90deg,var(--a),var(--b));-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 14px var(--g)) drop-shadow(0 0 40px var(--g))}
h1.big,h2{text-shadow:0 0 40px rgba(143,123,255,.45),0 6px 30px rgba(0,0,0,.8)}
h1.big{font-weight:800}
@keyframes slam{0%{opacity:0;transform:scale(1.3)}60%{opacity:1}100%{opacity:1;transform:none}}
</style>'''
SC=lambda t: acc(t,CY,VI,'rgba(124,247,255,.7)')
MAP={
 '>SCAPE</h1>':'>'+SC('SCAPE')+'</h1>',
 'Big world.<br>Close moments.':'Big world.<br>'+acc('Close moments.'),
 'Four rounds<br>to find him.':'Four rounds<br>to '+acc('find him.'),
 'Flat to deep.':'Flat to '+acc('deep.'),
 '>HOME</h1>':'>'+SC('HOME')+'</h1>',
 'From a clearing<br>to a ranch.':'From a clearing<br>to '+acc('a ranch.'),
 'One home,<br>two worlds.':'One home,<br>'+acc('two worlds.'),
 'As the clock turns.':'As the '+acc('clock turns.'),
 'Press Enter.':'Press '+acc('Enter.'),
 'Three ways<br>to throw it.':'Three ways<br>to '+acc('throw it.'),
 '>FOLLOW FOR MORE</h1>':'>FOLLOW '+acc('FOR MORE')+'</h1>',
 'Two roads<br>out.':'Two roads<br>'+acc('out.'),
 '>THE CIRCLE</h1>':'>THE '+SC('CIRCLE')+'</h1>',
 '>SPIRIT WOOD</h1>':'>SPIRIT '+SC('WOOD')+'</h1>',
 'Three spirits.':'Three '+acc('spirits.'),
 'Read it,<br>then hit it.':'Read it,<br>then '+acc('hit it.'),
 'More than<br>a punch.':'More than<br>'+acc('a punch.'),
 'Dream slip.':acc('Dream slip.'),
 'Three layouts.<br>One climb.':'Three layouts.<br>'+acc('One climb.'),
 '>THE HAVEN</h1>':'>THE '+SC('HAVEN')+'</h1>',
 'A safe town<br>on a hill.':'A safe town<br>'+acc('on a hill.'),
}
for f in sys.argv[1:]:
  h=open(f).read();hit=[k for k in MAP if k in h]
  for k in hit: h=h.replace(k,MAP[k])
  h=h.replace('</head>',CSS+'</head>',1)
  open(f,'w').write(h);print(f,len(hit),hit)

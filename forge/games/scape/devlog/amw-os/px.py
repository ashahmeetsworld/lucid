# Pixel SCAPE wordmark for the hook slide. variant: 'bp' blue->pink, 'wbp' white->blue->pink. Hard pixel bands like the game title.
import sys
f,var=sys.argv[1],sys.argv[2]
G={'bp':'linear-gradient(180deg,#7CF7FF 0%,#7CF7FF 53.6%,#8F7BFF 53.6%,#8F7BFF 65.8%,#FF6BD6 65.8%,#FF6BD6 100%)',
   'wbp':'linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 65.8%,#7CF7FF 65.8%,#7CF7FF 70.7%,#FF6BD6 70.7%,#FF6BD6 100%)'}[var]
CSS=f'''<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@700&display=swap"><style>
.pxw{{position:relative;display:inline-block;transform:scaleY(1.2);transform-origin:50% 80%;margin-bottom:10px;text-shadow:none;font-family:Silkscreen;font-weight:700;font-size:200px;line-height:.9;letter-spacing:.02em}}
.pxw .o{{color:#140d22!important;text-shadow:{",".join(f"{x}px {y}px 0 #140d22" for x in (-10,-5,0,5,10) for y in (-10,-5,0,5,10,16))}}}
.pxw .f{{position:absolute;left:0;top:0;text-shadow:none;background:{G};-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 10px rgba(124,247,255,.35)) drop-shadow(0 0 40px rgba(255,107,214,.3))}}
</style>'''
h=open(f).read()
for t in ('<span class="acc">SCAPE</span>','SCAPE'):
  k='>'+t+'</h1>'
  if k in h:
    h=h.replace(k,'><span class="pxw"><span class="o">SCAPE</span><span class="f">SCAPE</span></span></h1>',1);break
else: raise SystemExit('no SCAPE')
h=h.replace('</head>',CSS+'</head>',1)
open(f,'w').write(h)

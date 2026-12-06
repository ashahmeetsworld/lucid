# v3.2: white headlines with the accent's cyan/violet/pink glow; only FOR MORE keeps the gradient; bigger inner headlines (pinned proportions), content below nudged down.
import sys,re
CY,PK='#7CF7FF','#FF6BD6'
GLOW='0 0 12px rgba(124,247,255,.55),0 0 30px rgba(143,123,255,.7),0 0 64px rgba(255,107,214,.4),0 6px 30px rgba(0,0,0,.8)'
CSS=f'''<style>
.acc{{background:linear-gradient(90deg,{CY},{PK});-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 14px rgba(143,123,255,.75)) drop-shadow(0 0 40px rgba(143,123,255,.75))}}
h1.big,h2{{color:#fff;text-shadow:{GLOW}}}
h1.big{{font-weight:800;letter-spacing:-.01em}}
h2{{font-size:86px;line-height:1.03}}
@keyframes slam{{0%{{opacity:0;transform:scale(1.3)}}60%{{opacity:1}}100%{{opacity:1;transform:none}}}}
</style>'''
SH=70
for f in sys.argv[1:]:
  h=open(f).read()
  h=h.replace('>FOLLOW FOR MORE</h1>','>FOLLOW<br><span class="acc">FOR MORE</span></h1>')
  # inner slides (head() layout: header at top:90px): push content blocks placed at top>=340 down
  if 'left:118px;top:90px' in h:
    h=re.sub(r'(position:absolute;left:80px;top:)(\d+)(px)',lambda m:m.group(1)+(str(int(m.group(2))+SH) if int(m.group(2))>=340 else m.group(2))+m.group(3),h)
  h=h.replace('</head>',CSS+'</head>',1)
  open(f,'w').write(h)
print('ok')

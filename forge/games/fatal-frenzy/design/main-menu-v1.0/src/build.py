import base64,pathlib
d=pathlib.Path(__file__).parent;b=lambda f,m:f'data:{m};base64,'+base64.b64encode((d/f).read_bytes()).decode()
p=(d/'page.html').read_text()
for k,v in {'NOW':b('now.jpg','image/jpeg'),'SPR':(d/'spr.json').read_text(),'CITY':b('city.png','image/png'),'MENU':(d/'menu.js').read_text()}.items():p=p.replace('@@'+k+'@@',v)
(d.parent/'main-menu-v1.0.html').write_text(p)

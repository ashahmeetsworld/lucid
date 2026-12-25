import base64,pathlib
d=pathlib.Path(__file__).parent;b=lambda f:'data:image/png;base64,'+base64.b64encode((d.parent/f).read_bytes()).decode()
p=(d/'page.html').read_text()
for k,v in {'SPR':(d/'spr.json').read_text(),'CITY':b('city.png'),'LOGO':b('logo.png'),'MENU':(d.parent/'menus.js').read_text()}.items():p=p.replace('@@'+k+'@@',v)
(d.parent/'main-menu-v1.2.html').write_text(p)

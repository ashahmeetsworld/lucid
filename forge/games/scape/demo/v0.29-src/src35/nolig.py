p='/tmp/v21/OUT.html'; t=open(p).read()
t=t.replace('</head>','<style>*{font-feature-settings:"liga" 0,"clig" 0,"dlig" 0,"calt" 0!important;font-variant-ligatures:none!important}</style></head>',1); open(p,'w').write(t)
t=open(p).read(); t=t.replace('demo v0.17', 'demo v0.35'); open(p,'w').write(t)
t=open(p).read(); t=t.replace('</head>','<style>#say{white-space:normal!important;max-width:min(88vw,1100px);width:max-content;text-align:center;line-height:1.25!important}</style></head>',1); open(p,'w').write(t)

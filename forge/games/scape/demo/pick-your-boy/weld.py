"""python3 weld.py <newest live build.html> <out.html> <old version> <new version>   puts the five boys and the pick screen in"""
import sys,re,base64,os
src,out,v0,v1=sys.argv[1:5];here=os.path.dirname(os.path.abspath(__file__))
s=open(src,encoding='utf8',newline='').read()
def rep(t,a,b,n=1):
    c=t.count(a)
    if c!=n:raise SystemExit(f'WELD STOP: {c} of {n} found: {a[:90]}')
    return t.replace(a,b)
s=rep(s,'demo v'+v0,'demo v'+v1)
# --- the main game: his walking cell can be any size
s=rep(s,"const hc = document.createElement('canvas'); hc.width = 16; hc.height = 28; const hg = hc.getContext('2d', {willReadFrequently: true});",
 "const HB = {w: 16, h: 28, ox: 8, oy: 27}, BOYK60 = {on: null};   // the boy's walking cell (kboy.js changes it with the boy)\nconst hc = document.createElement('canvas'); hc.width = HB.w; hc.height = HB.h; const hg = hc.getContext('2d', {willReadFrequently: true});")
s=rep(s,"curSpr ? curSpr : [hc, 8, 27];   // what ghosts","curSpr ? curSpr : [hc, HB.ox, HB.oy];   // what ghosts")
a=s.index("function drawHero(sheets, a, b, t, warm) {");b=s.index("const P = punchPose(), [dx, dy] = DIRV[hero.dir]",a);d=s[a:b]
d=rep(d,"hg.clearRect(0, 0, 16, 28)","hg.clearRect(0, 0, HB.w, HB.h)");d=rep(d,"col * 16, hero.dir * 28, 16, 28","col * HB.w, hero.dir * HB.h, HB.w, HB.h",3)
d=rep(d,"heroFlash(hg, 16, 28)","heroFlash(hg, HB.w, HB.h)");d=rep(d,"heroLit(hg, 16, 28, hx, warm)","heroLit(hg, HB.w, HB.h, hx, warm)");d=rep(d,"0, 0, 16, 28)","0, 0, HB.w, HB.h)",2);d=rep(d,"hx - 8, hy - 27","hx - HB.ox, hy - HB.oy",2)
s=s[:a]+d+s[b:]
# kneeling by the dog
s=rep(s,"const kneel8 = (im, f, x, y, ox) => { if (!IMP8[im]) return;","const kneel8 = (im, f, x, y, ox) => { if (!IMP8[im]) return; const kw = im === 'kneelboy' && BOYK60.on ? BOY60.geo.kneel : [32, 28, ox, 27];")
s=rep(s,"g.drawImage(IMP8[im], f * 32, 0, 32, 28, Math.round(x) - ox, Math.round(y) - 27, 32, 28); };","g.drawImage(IMP8[im], f * kw[0], 0, kw[0], kw[1], Math.round(x) - kw[2], Math.round(y) - kw[3], kw[0], kw[1]); };")
# sitting: his own trousers and shoes
s=rep(s,"(R ? ['#353c2a', '#4e583e', '#262c20'] : ['#3c4a66', '#54658a', '#2a3448'])","(R ? ['#353c2a', '#4e583e', '#262c20'] : col === undefined && BOYK60.on ? BOYK60.on.knee : ['#3c4a66', '#54658a', '#2a3448'])")
s=rep(s,"mixK(R ? '#3a2a22' : '#4a3024', k)","mixK(R ? '#3a2a22' : col === undefined && BOYK60.on ? BOYK60.on.shoe : '#4a3024', k)")
i=s.index("sitDraw39 = function (fn, x, y, leg = '#3c4a66') {");j=s.index("};",i);d=s[i:j]
d=rep(d,"leg = '#3c4a66') {","leg) { const bk = leg === undefined && BOYK60.on, shoe = bk ? bk.shoe : '#2a1c18'; leg = leg || (bk ? bk.knee[0] : '#3c4a66');");d=rep(d,"g.fillStyle = '#2a1c18'","g.fillStyle = shoe");s=s[:i]+d+s[j:]
s=rep(s,"Math.round(hero.y), ['#3c4a66', '#54658a', '#2a3448'], '#4a3024', '#d89a70')","Math.round(hero.y), BOYK60.on ? BOYK60.on.knee : ['#3c4a66', '#54658a', '#2a3448'], BOYK60.on ? BOYK60.on.shoe : '#4a3024', '#d89a70')")
# New game goes through the pick screen
s=rep(s,"if (mode === 'new') { slotClose(); slotUse(i); confirmNew = true; return go49('new'); }","if (mode === 'new') { slotClose(); return pickOpen60(() => { slotUse(i); confirmNew = true; go49('new'); }); }")
s=rep(s,"if (m === 'new') { if (!slotFilled().length) { slotUse(1); confirmNew = true; return go49('new'); } return slotOpen('new'); }","if (m === 'new') { if (!slotFilled().length) return pickOpen60(() => { slotUse(1); confirmNew = true; go49('new'); }); return slotOpen('new'); }")
s=rep(s,"  if (e.code !== 'KeyF' && e.code !== 'Tab') e.stopImmediatePropagation();\n  if (titleEl.classList","  if (e.code !== 'KeyF' && e.code !== 'Tab') e.stopImmediatePropagation();\n  if (PICK60.on) return pickKey60(e);\n  if (titleEl.classList")
mod=open(here+'/kboy.js',encoding='utf8').read().replace('/*BOYS*/0',open(here+'/boys.json').read())
k="window.__slot = {SLOT,";s=rep(s,k,mod+k)
# --- frames of their own: hand the boy in
s,n=re.subn(r"fr\.srcdoc = (new TextDecoder\(\)\.decode\(Uint8Array\.from\(atob\(document\.getElementById\([^)]*\)\.textContent\.trim\(\)\), c => c\.charCodeAt\(0\)\)\));",r"fr.srcdoc = __boyDoc(\1);",s)
if n!=4:raise SystemExit(f'WELD STOP: {n} dungeon doors')
s=rep(s,"fr.srcdoc = src.textContent.replace(/@@\\/script/g, '</' + 'script');","fr.srcdoc = __boyDoc(src.textContent.replace(/@@\\/script/g, '</' + 'script'));")
for id_ in('dngSrc','heaSrc','smlSrc'):
    k=f'id="{id_}">';i=s.index(k)+len(k);j=s.index('</script',i);t=base64.b64decode(s[i:j].strip()).decode('utf8')
    t=rep(t,'const META = {','if (window.__BOY) { ASSETS.hero = __BOY.hero; ASSETS.punch = __BOY.punch; ASSETS.moves = __BOY.moves; }   // the boy picked at New game\nconst HB = window.__BOY ? __BOY.hb : {w: 16, h: 28, ox: 8, oy: 27};\nconst META = {')
    t=rep(t,'const PCF = META.punch, MCF = META.moves,','if (window.__BOY) { Object.assign(META.punch, __BOY.p); Object.assign(META.moves, __BOY.m); }\nconst PCF = META.punch, MCF = META.moves,')
    t=rep(t,"sheet: 'hero', w: 16, h: 28, ox: 8, oy: 27,","sheet: 'hero', w: HB.w, h: HB.h, ox: HB.ox, oy: HB.oy,")
    t=rep(t,"hc.width = 16; hc.height = 28;","hc.width = HB.w; hc.height = HB.h;");t=rep(t,"curSpr : [hc, 8, 27];","curSpr : [hc, HB.ox, HB.oy];")
    t=rep(t,"hcg.clearRect(0, 0, 16, 28); hcg.drawImage(IMG.hero, col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); whiteOut(hcg, 16, 28);","hcg.clearRect(0, 0, HB.w, HB.h); hcg.drawImage(IMG.hero, col * HB.w, hero.dir * HB.h, HB.w, HB.h, 0, 0, HB.w, HB.h); whiteOut(hcg, HB.w, HB.h);")
    t=rep(t,"g.drawImage(hc, hx - 8, hy - 27)","g.drawImage(hc, hx - HB.ox, hy - HB.oy)")
    t=rep(t,"g.drawImage(IMG.hero, 0, 0, 16, 28, -26, -8, 16, 28)","g.drawImage(IMG.hero, 0, 0, HB.w, HB.h, 1 - HB.oy, -HB.ox, HB.w, HB.h)")
    t=rep(t,"const FACE = {boy: ['hero', 0, 3],","const FACE = {boy: window.__BOY ? ['hero', HB.ox - 8, HB.oy - 24] : ['hero', 0, 3],")
    s=s[:i]+base64.b64encode(t.encode('utf8')).decode()+s[j:]
k='id="cityA2Src">';i=s.index(k)+len(k);j=s.index('</script',i);t=s[i:j]
t=rep(t,"const CREW = {boy: {k: 'boy', w: 16, h: 28, ox: 8, oy: 27},","if (window.__BOY) D.crew.boy = __BOY.day;\nconst CREW = {boy: {k: 'boy', ...(window.__BOY ? __BOY.hb : {w: 16, h: 28, ox: 8, oy: 27})},")
t=rep(t,"* 16, hero.dir * 28, 16, 28, Math.round(hero.x) - 8, Math.round(hero.y) - 27, 16, 28)","* C.w, hero.dir * C.h, C.w, C.h, Math.round(hero.x) - C.ox, Math.round(hero.y) - C.oy, C.w, C.h)")
s=s[:i]+t+s[j:]
open(out,'w',encoding='utf8',newline='').write(s);print('welded',v1,len(s))

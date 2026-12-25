const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);
const K={rush:['r_c1','r_hthrust','r_flurry'],grap:['g_c1','g_hhay','g_slam'],ass:['a_c1','a_hcleave','a_blink'],anch:['n_c1','n_hspear','n_reel'],boun:['b_c1','b_hthrust','b_whip'],ward:['w_c1','w_hram','w_bash'],hex:['h_c1','h_hstaff','h_hook'],echo:['e_c1','e_hthrust','e_double']};
const out={};
for(const kind of Object.keys(K)){
 await p.evaluate(k=>{FF.start({players:1,bots:1,level:'idle',seed:3,p1:k,botKinds:['grap']});},kind);await p.waitForTimeout(900);
 out[kind]=await p.evaluate(mv=>{const f=FF.state.F[0];const cells=[];const CW=220,CH=230;const sh=document.createElement('canvas');sh.width=CW*mv.length*3;sh.height=CH;const sx=sh.getContext('2d');
  const sv={x:f.x,y:f.y,st:f.st,mv:f.mv,mf:f.mf,ground:f.ground,face:f.face,shield:f.shield};let c=0;
  for(const id of mv){const m=FF.MOVES[id];const su=m.su||6,ac=m.ac||4;for(const mf of [Math.max(1,Math.floor(su*0.7)),su+Math.min(1,ac-1),su+ac+3]){
   f.st='atk';f.mv=id;f.mf=mf;f.x=0;f.y=0;f.ground=false;f.face=1;f.shield=0;
   FF.dbg.ctx.setTransform(1,0,0,1,0,0);FF.dbg.ctx.clearRect(0,0,FF.dbg.cv.width,FF.dbg.cv.height);FF.dbg.ctx.translate(CW/2,CH-30);FF.dbg.ctx.scale(1.6,1.6);FF.dbg.drawSprite(f,false);FF.dbg.ctx.setTransform(1,0,0,1,0,0);
   sx.drawImage(FF.dbg.cv,0,0,CW,CH,c*CW,0,CW,CH);c++;}}
  Object.assign(f,sv);return sh.toDataURL('image/png');},K[kind]);
}
const fs=require('fs');for(const k in out)fs.writeFileSync('/tmp/wind_'+k+'.png',Buffer.from(out[k].split(',')[1],'base64'));console.log('ok');await b.close();})();

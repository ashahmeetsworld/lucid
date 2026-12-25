/* The choices behind the two setup screens. weld.py puts each part where it belongs in the toy */
/*== choose ==*/
/* match setup (his flow, 26 Dec): fighters, then the arena, then fight. sel.row 0 = the roster, 1 = settings and the way on, 2 = the line-up. sel.slot = whose fighter you are choosing: 0 = you, 1 to 3 = that bot.
   Everything opens on last time's choices, so Space, Space, Space is a match. A bot on null is "surprise me" and is drawn when the match starts */
const SURPRISE=9,idxOf=k=>k?Math.max(0,ROSTER.findIndex(r=>r&&r.k===k)):SURPRISE;
function selItems(){if(sel.mode==='training')return[{t:'go'}];const lo=sel.p2on?0:1,hi=sel.p2on?2:3,a=[];for(let n=lo;n<=hi;n++)a.push({t:'bots',v:n,g:'BOTS',label:String(n),on:settings.bots===n});
  for(const l of['easy','normal','hard'])a.push({t:'level',v:l,g:'BOT LEVEL',label:l.toUpperCase(),on:settings.level===l});a.push({t:'p2',g:'PLAYER 2',label:sel.p2on?'ON':'OFF',on:sel.p2on});a.push({t:'go'});return a;}
const goIdx=()=>selItems().length-1;
function selSlot(n){sel.slot=n;sel.cur[0]=idxOf(n?settings.botK[n-1]:sel.pick[0]);}
function selFix(){if(sel.slot>settings.bots)selSlot(0);sel.cfg=Math.min(sel.cfg,goIdx());}
function selCommit(){const r=ROSTER[sel.cur[0]];if(sel.slot){settings.botK=settings.botK.slice();settings.botK[sel.slot-1]=r?r.k:null;}else if(r){sel.pick[0]=r.k;settings.p1=r.k;}save('ff.settings',settings);}
function p2Leave(){sel.p2on=false;sel.pick[1]=null;p2Pad=-1;settings.players=1;fixCounts();selFix();}
function selItem(i){const it=selItems()[i];if(!it)return;sel.row=1;sel.cfg=i;if(it.t==='bots')settings.bots=it.v;else if(it.t==='level')settings.level=it.v;
  else if(it.t==='p2'){if(sel.p2on)p2Leave();else{const P=pads();if(P.length)p2Join(P.length-1);else sel.note={s:'PLUG IN A CONTROLLER',at:performance.now()};}sel.cfg=selItems().findIndex(q=>q.t==='p2');}
  else{selNext();return;}fixCounts();selFix();save('ff.settings',settings);}
function selNext(){if(!selReady()){sel.note={s:sel.p2on&&!sel.pick[1]?'PLAYER 2 IS STILL CHOOSING':'ADD A BOT OR A SECOND PLAYER',at:performance.now()};return;}settings.p1=sel.pick[0];if(sel.pick[1])settings.p2=sel.pick[1];save('ff.settings',settings);if(sel.mode==='training'){startTutorial();return;}
  screen='arena';sel.note=null;if(!ARENAS.includes(settings.arena))settings.arena=ARENAS[0];sel.prev=[selBits(0),selBits(1)];}
/* back from the arena keeps every choice */
function selReturn(){screen='select';sel.row=1;selSlot(0);sel.cfg=goIdx();sel.prev=[selBits(0),selBits(1)];}
function enterSelect(mode){sel.mode=mode||'brawl';sel.note=null;screen='select';sel.row=0;if(!Array.isArray(settings.botK))settings.botK=[null,null,null];settings.botK=[0,1,2].map(i=>PLAYABLE.includes(settings.botK[i])&&settings.botK[i]!=='rock'?settings.botK[i]:null);
  sel.p2on=sel.mode!=='training'&&settings.players===2&&pads().length>0;if(!sel.p2on){settings.players=1;fixCounts();}sel.pick=[settings.p1,null];sel.cur[1]=idxOf(settings.p2);selSlot(0);sel.cfg=goIdx();sel.prev=[selBits(0),selBits(1)];}
/* who the bots are tonight: your picks, and for each surprise someone not in the match yet */
function drawBots(){const used=[sel.pick[0],sel.p2on?sel.pick[1]:null,...settings.botK.slice(0,settings.bots)];return settings.botK.slice(0,settings.bots).map(k=>{if(k)return k;const o=ROSTER.filter(r=>r&&!used.includes(r.k)).map(r=>r.k),c=o[Math.random()*o.length|0];used.push(c);return c;});}
function goFight(){settings.players=sel.p2on?2:1;settings.p2=sel.pick[1]||settings.p2;fixCounts();save('ff.settings',settings);startMatch({botKinds:drawBots()});}
function tickSelect(){
  // a second player joins by pressing Start on a controller
  if(sel.mode!=='training')pads().forEach((P,i)=>{const st=pb(P,9);if(st&&!startPrev[i]&&!sel.p2on){p2Join(i);selFix();}startPrev[i]=st;});
  for(const i of[0,1]){const b=selBits(i),e=b&~sel.prev[i];sel.prev[i]=b;if(!e||(i===1&&!sel.p2on))continue;
    const dx=(e&M.right)?1:(e&M.left)?-1:0;
    if(i===1){if(dx&&!sel.pick[1])do sel.cur[1]=(sel.cur[1]+dx+9)%9;while(!ROSTER[sel.cur[1]]);if(e&M.ok)sel.pick[1]=ROSTER[sel.cur[1]].k;if(e&M.back){if(sel.pick[1])sel.pick[1]=null;else p2Leave();}continue;}
    if(sel.row===0){const n=sel.slot?10:9;if(dx)do sel.cur[0]=(sel.cur[0]+dx+n)%n;while(sel.cur[0]<9&&!ROSTER[sel.cur[0]]);
      if(e&M.ok){selCommit();FL.pulse();sel.row=1;sel.cfg=goIdx();}
      else if(e&M.down){selCommit();sel.row=1;sel.cfg=goIdx();}
      else if((e&M.up)&&sel.mode!=='training'){selCommit();if(!sel.slot&&settings.bots)selSlot(1);sel.row=2;}
      else if(e&M.back){if(sel.slot){selSlot(0);sel.row=1;sel.cfg=goIdx();}else{screen='title';return;}}}
    else if(sel.row===2){if(dx)selSlot((sel.slot+dx+settings.bots+1)%(settings.bots+1));if(e&(M.ok|M.down))sel.row=0;else if(e&M.back){selSlot(0);sel.row=0;}}
    else{if(dx)sel.cfg=clamp(sel.cfg+dx,0,goIdx());if(e&M.ok){selItem(sel.cfg);if(screen!=='select')return;}else if(e&(M.up|M.back)){if(e&M.back)selSlot(0);sel.row=0;}}
  }
}
function tickArena(){for(const i of[0,1]){const b=selBits(i),e=b&~sel.prev[i];sel.prev[i]=b;if(!e||i)continue;const n=ARENAS.length,c=Math.max(0,ARENAS.indexOf(settings.arena));
    if(e&(M.left|M.right)){settings.arena=ARENAS[(c+((e&M.right)?1:n-1))%n];FL.pulse(.6);save('ff.settings',settings);}
    if(e&M.ok){goFight();return;}if(e&M.back){selReturn();return;}}}
/*== draw ==*/
const setupBase=()=>({cw,ch,dpr,calm:settings.flash===false||matchMedia('(prefers-reduced-motion: reduce)').matches,shake:!!settings.shake,text:(s,x,y,h,c,al)=>T(s,x,y,Math.max(9,h),c,al,false)});
function drawSelect(){const train=sel.mode==='training',items=selItems(),who=(k,x)=>{const r=ROSTER.find(q=>q&&q.k===k);return Object.assign({k,name:r?r.name:'',col:k?FT[k].col:'#8a86b8'},x);};
  /* the shard you are choosing for shows the fighter under your cursor */
  const live=sel.row===0?(ROSTER[sel.cur[0]]||{}).k||(sel.slot?null:sel.pick[0]):undefined,k0=sel.slot===0&&live?live:sel.pick[0],about=k=>k&&OWNS[k]?[ROSTER.find(r=>r&&r.k===k).role,...OWNS[k]]:null;
  const slots=[who(k0,{tag:'P1',on:sel.slot===0,sub:sel.slot===0?about(k0):null})];
  if(sel.p2on){const k=sel.pick[1]||(ROSTER[sel.cur[1]]||{}).k;slots.push(who(k,{tag:'P2',on:false,ready:!!sel.pick[1]}));}
  if(!train)for(let i=0;i<settings.bots;i++){const mine=sel.slot===i+1,k=mine&&live!==undefined?live:settings.botK[i];slots.push(who(k,{tag:'BOT '+(i+1),on:mine,sub:mine?about(k):null}));}
  if(!train)slots.forEach((s,i)=>{if(sel.p2on&&i===1)return;s.focus=s.on&&sel.row===2;s.change=s.focus||!s.on;});
  const tag={};const add=(k,s,c)=>{if(k)(tag[k]=tag[k]||[]).push([s,c]);};add(sel.pick[0],'P1',CREAM);if(sel.p2on)add(sel.pick[1],'P2',COLS[1]);if(!train)settings.botK.slice(0,settings.bots).forEach((k,i)=>add(k,'BOT '+(i+1),'#b9b2ff'));
  const tiles=ROSTER.map(r=>r?{k:r.k,name:r.name,col:FT[r.k].col,tags:tag[r.k]}:{name:'COMING'});if(sel.slot)tiles.push({q:1,name:'SURPRISE ME'});
  const go=items.length-1,bot0=sel.p2on?2:1,h=FL.setup(ctx,Object.assign(setupBase(),{title:sel.slot?'CHOOSE BOT '+['','ONE','TWO','THREE'][sel.slot]:'CHOOSE YOUR FIGHTER',slots,active:sel.slot?bot0+sel.slot-1:0,tiles,cur:sel.cur[0],cur2:sel.p2on&&!sel.pick[1]?sel.cur[1]:-1,col2:COLS[1],mine:sel.slot?idxOf(settings.botK[sel.slot-1]):idxOf(sel.pick[0]),row:sel.row,note:sel.note&&performance.now()-sel.note.at<2600?sel.note.s:null,
    chips:items.slice(0,-1).map((c,i)=>Object.assign({hot:sel.row===1&&sel.cfg===i},c)),go:{label:train?'START':'ARENA',hot:sel.row===1&&sel.cfg===go,ready:selReady()},
    hint:train?'← → choose · Space picks · Esc back':sel.row===2?'← → whose fighter · Space changes it · Esc back':sel.row===1?'← → settings · Space sets · ↑ fighters':'← → choose · Space picks · ↑ choose the bots · Esc back'}));
  h.slots.forEach((p,i)=>{if(train||(sel.p2on&&i===1))return;const n=i===0?0:i-bot0+1;hitPoly(p,null,()=>{selSlot(n);sel.row=0;});});
  h.tiles.forEach((p,i)=>{if(i<9&&!ROSTER[i])return;hitPoly(p,()=>{sel.row=0;sel.cur[0]=i;},()=>{sel.row=0;sel.cur[0]=i;selCommit();FL.pulse();});});
  h.chips.forEach((p,i)=>hitPoly(p,()=>{sel.row=1;sel.cfg=i;},()=>selItem(i)));hitPoly(h.back,null,()=>{screen='title';});hitPoly(h.go,()=>{sel.row=1;sel.cfg=go;},()=>selNext());}
function drawArena(){const cur=Math.max(0,ARENAS.indexOf(settings.arena)),places=ARENAS.map(k=>{const p=(ARENA_N[k]||k.toUpperCase()).split(' · ');return{k,name:p.pop().replace(/[^A-Z ?]/g,''),tag:p[0]||null};}),n=1+(sel.p2on?1:0)+settings.bots;
  const h=FL.arena(ctx,Object.assign(setupBase(),{title:'CHOOSE THE ARENA',places,cur,crew:[sel.pick[0],...(sel.p2on?[sel.pick[1]]:[]),...settings.botK.slice(0,settings.bots)].map(k=>({k})),go:{label:'FIGHT',hot:true,ready:true},
    line:n+' FIGHTERS'+(settings.bots?' · BOTS ON '+settings.level.toUpperCase():''),rules:LIVES+' LIVES · '+(MATCH_F/3600|0)+':'+String((MATCH_F/60|0)%60).padStart(2,'0'),hint:'← → choose · Space fights · Esc back'}));
  h.places.forEach((p,i)=>hitPoly(p,null,()=>{if(settings.arena===ARENAS[i]){goFight();return;}settings.arena=ARENAS[i];FL.pulse(.6);save('ff.settings',settings);}));hitPoly(h.go,null,()=>goFight());hitPoly(h.back,null,()=>selReturn());}

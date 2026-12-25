// Fatal Frenzy: what the shipped file turns on when nobody has touched Settings (fresh browser, nothing saved).
// Every number we report comes from these defaults, so this list is the notes: change it in the same commit as the default.
// node tests/defaults.js            (or FF_URL=file:///path/to/build.html node tests/defaults.js; TOYLINK=1 for the toy link build)
const {chromium}=require('playwright');
const EXPECT={
  rules:{
    sets:1,    // the 26 Dec move sets: ON (his go, 26 Dec 03:21)
    gears:1,echo2:1, // parts of the move sets
    home:15,   // Easy "way home", all four pieces: ON (our call, waits on his OK; Settings row 7)
    ease:1,    // bots ease off when winning: ON
    ghosts:1,blue:1, // knocked-out players stir the abyss; the abyss hunts the leader: ON
    warm:0,duel:0,   // DRAFT frenzy fills faster: OFF
    doll:0,    // DRAFT Hexer's doll on Q: OFF
    steal:0,breath:0,lossRep:0,shrink:0,rise:0,legacy:0, // other drafts: OFF
    mid:[0,undefined], // DRAFT gentler Normal: OFF (absent before 0.2.71)
    ownAir:1, // every fighter's own air moves: ON since 0.2.73 (the combo audit; absent before)
  },
  tune:{hold:0,pops:0,danger:0, // effects lock: no readability layer over the effects
    poses:process.env.TOYLINK?[1]:[0,undefined], // attack drawings: never on Catalyst until he has seen them (TOYLINK=1 for the toy link, where they're on)
  },
  settings:{keysB:[false,undefined]}, // DRAFT Space-Q-W-E keys: OFF
};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.env.FF_URL||'file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);
const got=await p.evaluate(()=>({rules:{...FF.rules},tune:{...(FF.tune||{})},settings:{...(FF.settings||{})}}));
let pass=0,fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++;};
for(const grp of Object.keys(EXPECT))for(const [k,want] of Object.entries(EXPECT[grp])){const v=got[grp][k];const W=Array.isArray(want)?want:[want];ok(W.some(w=>w===v),`${grp}.${k} = ${v===undefined?'unset':JSON.stringify(v)} (notes say ${W.map(w=>w===undefined?'unset':JSON.stringify(w)).join(' or ')})`);}
ok(errs.length===0,'no page errors '+JSON.stringify(errs.slice(0,2)));
console.log(`${pass}/${pass+fail} passed`);await b.close();process.exit(fail?1:0);})();

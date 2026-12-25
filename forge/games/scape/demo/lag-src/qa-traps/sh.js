// sh.js build out jump... reads steps from a js file: module.exports=async({E,w,shot,K,jump,p,hold})=>{}
const {chromium}=require('playwright'),fs=require('fs');const [,,B,O,F,...A]=process.argv;fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,300)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 const E=s=>p.evaluate(s=>window.__slot.ev(s),s),w=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`${O}/${n}.png`}),K=async(k,ms=250)=>{await p.keyboard.press(k);await w(ms)};
 const load=async()=>{await p.waitForFunction('window.__scape&&window.__slot',null,{timeout:40000});};
 await p.goto('file://'+require('path').resolve(B));await load();
 const jump=async t=>{await E(`localStorage.setItem(SAVE_KEY,JUMP27.find(j=>j[1]===${JSON.stringify(t)})[2]);0`);await p.reload();await load();await K('Enter',500);if(await E('TITLE'))await E('loadGame();slotClose();0');await w(1800);};
 const hold=async(k,ms)=>{await p.keyboard.down(k);await w(ms);await p.keyboard.up(k);};
 try{await require(require('path').resolve(F))({p,E,w,shot,K,jump,hold,A,errs});}catch(e){console.log('ERR',e.message.slice(0,500))}console.log('done',JSON.stringify(errs.slice(0,6)));await b.close();})();

const {chromium}=require('playwright');
const HIDE='#fsbtn,#title,#quest,#card,#saved,#bub,#say,#tip,#talk,#clockbox,#hint,#helpbtn,#dials,#pad,#abtn,#pbtn,#coins,#satchel,#shop,#kc{display:none!important}';
async function open(vw=1280,vh=720){const b=await chromium.launch();const p=await b.newPage({viewport:{width:vw,height:vh}});
 p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});
 await p.clock.install({time:0});await p.goto('file:///tmp/dl3w/game.html');await p.clock.runFor(1500);
 await p.addStyleTag({content:HIDE});
 await p.evaluate(()=>__scape.newGame());await p.clock.runFor(2500);return {b,p};}
module.exports={open,HIDE};

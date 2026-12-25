#!/usr/bin/env node
/* The six sample pieces, stills and loops, into samples/. Run: node samples.js [numbers] */
const {open,make}=require('./make.js'),path=require('path'),fs=require('fs'),D=path.join(__dirname,'samples');
const L=[['1-skyline-post',{style:'skyline',title:'DEV LOG',kicker:'FIRST LOOK',size:'post',who:['rush','ward','grap','ass']}],
['2-skyline-story',{style:'skyline',title:'WHY WE CHOSE',size:'story',who:['hex','boun','echo'],colour:'violet'}],
['3-skyline-wide',{style:'skyline',title:'WORLD',size:'wide',who:['ward','anch','rush','ass'],colour:'blue'}],
['4-fault-line-post',{style:'fault',title:'IT BROKE',kicker:'DEV LOG',size:'post',who:['grap','ass']}],
['5-fault-line-story',{style:'fault',title:'VS',size:'story',who:['rush','ward'],versus:true}],
['6-fault-line-wide',{style:'fault',title:'FIRST LOOK',size:'wide',who:['echo'],colour:'violet'}]];
module.exports={L};
if(require.main===module)(async()=>{fs.mkdirSync(D,{recursive:true});const want=process.argv.slice(2),{b,p}=await open();try{for(const[n,o]of L)if(!want.length||want.includes(n[0]))await make(p,{...o,loop:true,out:path.join(D,n)});}finally{await b.close();}})();

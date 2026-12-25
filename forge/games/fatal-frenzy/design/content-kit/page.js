#!/usr/bin/env node
/* Builds title-maker.html, the page where you type a title and save the result. Run: node page.js */
const fs=require('fs'),path=require('path'),D=__dirname,{assets}=require('./make.js'),{L}=require('./samples.js');
const samples=L.map(([,o])=>({kicker:'',colour:'red',...o,style:o.versus?'versus':o.style,versus:undefined})),js=v=>JSON.stringify(v).replace(/</g,'\\u003c');let h=fs.readFileSync(path.join(D,'page.html'),'utf8');
for(const[k,v]of Object.entries({ASSETS:js(assets()),KIT:fs.readFileSync(path.join(D,'kit.js'),'utf8'),SAMPLES:js(samples)}))h=h.replace('@@'+k+'@@',()=>v);fs.writeFileSync(path.join(D,'title-maker.html'),h);console.log('title-maker.html',Math.round(h.length/1024)+' KB');

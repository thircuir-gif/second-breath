'use strict';
// Use only with a local, trusted HTML build from tools/pack.cjs.
// This exercises the real scenes and models. Only the GPU and environment map are stubbed.
const fs=require("fs"),assert=require("assert/strict"),vm=require("vm");
const {JSDOM}=require("jsdom"),draw=require('@napi-rs/canvas');
const doc=fs.readFileSync(process.argv[2],"utf8"),mobile=process.argv[3]==='phone';
const dom=new JSDOM(doc,{url:'https://example.test/play/',runScripts:'outside-only'}),w=dom.window;
const scripts=Array.from(w.document.scripts);assert.equal(scripts.length,17);
let frame,errors=[];
Object.assign(w,{matchMedia:()=>({matches:false}),requestAnimationFrame:fn=>(frame=fn,42),Blob,TextEncoder,TextDecoder,Response,DecompressionStream,ReadableStream,innerWidth:mobile?390:1280,innerHeight:mobile?844:800,Image:draw.Image,CanvasRenderingContext2D:draw.createCanvas(2,2).getContext('2d').constructor});
w.console.error=(...e)=>{errors.push(e);console.log('ERROR',...e)};
const $=id=>w.document.getElementById(id),old=w.document.createElement.bind(w.document);
w.document.createElement=(tag,...rest)=>tag==='canvas'?draw.createCanvas(300,150):old(tag,...rest);
w.HTMLCanvasElement.prototype.getContext=function(k){if(k!=='2d')return null;this.native||=draw.createCanvas(w.innerWidth,w.innerHeight);return this.native.getContext('2d')};
const run=s=>new vm.Script(s.textContent,{filename:'bundle-script-'+scripts.indexOf(s)}).runInContext(dom.getInternalVMContext());
for(let s of scripts.slice(0,-1))run(s);assert.equal(w.THREE.REVISION,'160');assert.equal(Object.keys(w.SCANS).length,15);
class Renderer{
 constructor(){this.shadowMap={};this.capabilities={getMaxAnisotropy:()=>4}}
 setSize(){} setPixelRatio(){} getClearColor(){} getClearAlpha(){return 1} setClearColor(){} setRenderTarget(){} clear(){} setViewport(){} setScissorTest(){} setScissor(){} render(){} readRenderTargetPixels(){}
}
w.THREE.WebGLRenderer=Renderer;w.THREE.PMREMGenerator=class{fromScene(){return {texture:new w.THREE.Texture()}} dispose(){}};
(async()=>{
 run(scripts.at(-1));
 for(let i=0;i<280&&!frame&&!errors.length;i++)await new Promise(r=>setTimeout(r,35));
 const {G,go,shop3,LEVELS,getStatue,newRun,startTraining}=w.__sb;
 assert(!errors.length); assert.equal(G.scene,'title',$('say').textContent);
 let vertices=0;
 for(const l of LEVELS){const s=getStatue(l);assert(s.body);vertices+=s.body.geo?.attributes.position.count||0}
 assert(vertices>300000);console.log('Title ready, 15 scan bodies decoded',vertices);
 go('pick',0);assert.equal(G.sn.items.length,15);
 const step=(n=1)=>{for(let i=0;i<n;i++){G.t+=1/60;G.sn.update?.(1/60)}};
 step(3);startTraining();step(6);assert.equal(G.scene,'blow');G.train=null;
 function glass(i=0){
    G.lv=i;G.done={};G.part="head";G.recipe={ruby:2};G.mass=1;G.run=newRun(LEVELS[i],"head",1,G.recipe);go("blow");step(4);G.blow=true;step(48);G.blow=false;
    let a=shop3.gobGeo.attributes;assert(a.position.array.every(Number.isFinite));assert(a.wallRatio.array.every(Number.isFinite));
 }
 for(let reason of ['drip','burst','crack']){
  glass();G.run.fail=reason;step(1);assert.equal(G.scene,'failed');let scene=G.sn;
  assert.equal(scene.cause,reason);step(6);
  if(reason==='crack'){const l=scene.seam.geometry;assert(l.drawRange.count>0&&l.drawRange.count<l.index.count);assert.equal(scene.parts.length,2)}
  if(reason==='burst'){assert(scene.parts.length>10);assert(new Set(scene.parts.map(p=>p.delay)).size>8)}
  if(reason==='drip')assert(scene.drop.geometry.attributes.position.array.every(Number.isFinite));
  step(65);assert(scene.done);assert(!$('dialog').hidden);$('dOk').click();assert.equal(G.scene,'gather');assert.equal(scene.fx,null);console.log(reason,'retry passed');
 }
 for(let p=0;p<2;p++){
  glass();G.holds.marver=true;step(12*p);G.holds.marver=false;step(2);G.sn.onEnter();step(61);assert.equal(G.scene,'anneal');
  G.t=4.5;step();assert.equal(G.scene,'reveal');G.sn.controls();step();
  assert.equal(G.sn.takes.length,p+1);assert(G.done.head.sectors.length===48);
  if(p){const q=G.sn;assert(w.document.querySelector('[data-act="exhibit"]'));q.act('take-1');step();q.act('take-0');q.act('exhibit');step();console.log('Exhibit selected',w.document.querySelector('[data-act="exhibit"]').textContent)}
 }
 go("room");step(4);go('pick',0);step();assert.equal(G.sn.items.length,15);assert(!errors.length);
 console.log('PASS',mobile?'phone':'desktop');dom.window.close();process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})

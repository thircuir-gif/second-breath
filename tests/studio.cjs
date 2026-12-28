'use strict';
// Use only with a local, trusted HTML build from tools/pack.cjs.
// This exercises the real scenes and models. Only the GPU and environment map are stubbed.
const fs=require("fs"),assert=require("assert/strict"),vm=require("vm");
const {JSDOM}=require("jsdom"),draw=require('@napi-rs/canvas');
const doc=fs.readFileSync(process.argv[2],"utf8"),mobile=process.argv[3]==='phone';
const dom=new JSDOM(doc,{url:'https://example.test/play/',runScripts:'outside-only'}),w=dom.window;
const scripts=Array.from(w.document.scripts);assert.equal(scripts.length,18);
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
 // Check both saved and new traces, including old counters, at every glass join.
 let seen=0,verticesWithAO=0;
 const {camG}=w.__sb,painted=[];
 const context=$('cv').getContext('2d'),text=context.fillText.bind(context);
 context.fillText=(s,...args)=>{painted.push(s);text(s,...args)};
 for(let i=0;i<LEVELS.length;i++){
  const l=LEVELS[i],s=getStatue(l);
  for(const part of [s.body,s.head,s.foot].filter(Boolean)){
   const a=part.geo.attributes;
   assert(a.scanCavity.normalized&&a.scanCavity.count===a.position.count);
   assert(a.scanCavity.array.some(v=>v>0));verticesWithAO+=a.scanCavity.count;
  }
  G.lv=i;G.done={};
  for(const [key,p] of Object.entries(l.parts)){
   G.done[key]={br:{d:[0,10,55,99,63,12,2],n:9876,s:7654},phase:1.6,sectors:Array.from({length:48},(_,j)=>j%3===0?0:Math.cos(Math.floor(j/3)*Math.PI/8)*.04),
     sag:.45,lump:.27,tn:.88,R:p.r,rRatio:1,rimW:1.04*l.baseW/(l.footR||120),recipe:p.recipe,
     score:{total:.83,size:1,col:1,round:1,even:1,wall:1}};
  }
  go('reveal');G.t=5;const q=G.sn;q.controls();step();q.draw(context);
  const a=q.w;assert.equal(q.views.length,Number(!!l.parts.head)+Number(!!l.parts.foot)+(l.hands?.length||0));
  assert(Number.isFinite(a.frameWidth)&&a.frameWidth>0);
  assert(a.ports.every(port=>port.toArray().every(Number.isFinite)));
  if(l.id==='monster')assert.equal(a.orb.position.z,-.528);
  if(a.bowl){
   a.bowl.geometry.computeBoundingBox();
   assert(Math.abs(a.bowl.geometry.boundingBox.min.y+a.bowl.position.y)<1e-5);
   assert(a.footprint.position.toArray().every(Number.isFinite));
  }
  const btn=k=>w.document.querySelector('[data-act="'+k+'"]');
  if(i===7)$('bLang').click();
  assert.equal(btn('inspect').textContent,i<7?'Inspect glass':'细看玻璃');
  btn('inspect').click();assert.equal(q.detail,0);
  for(let n=0;n<q.views.length;n++){
   if(n)btn('detail-next').click();
   assert.equal(q.detail,n);seen++;
   for(const yaw of [0,1.5,3.14,4.7]){
    G.yaw=yaw;step();camG.updateMatrixWorld(true);
    const mesh=q.views[n],pos=mesh.getWorldPosition(new w.THREE.Vector3()).project(camG);
    assert(Math.abs(pos.x)<.01&&Math.abs(pos.y)<.32&&pos.z<1&&pos.z>-1,l.id+' part '+n);
   }
  }
  if(i%2)btn('full').click();
  else w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));
  step();assert.equal(q.detail,-1);
 }
 assert(!painted.join(' ').match(/puffs?|9876|7654|你的气息/i));
 assert.equal(verticesWithAO,553824);assert.equal(seen,31);
 console.log('All 15 reveals, '+seen+' glass joins at four angles, EN/ZH and legacy traces passed.');
 go("room");step(4);go('pick',0);step();assert.equal(G.sn.items.length,15);assert(!errors.length);
 console.log('PASS',mobile?'phone':'desktop');dom.window.close();process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})

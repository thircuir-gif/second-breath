'use strict';
// Use only with a local, trusted HTML build from tools/pack.cjs.
// This exercises the real scenes and models. Only the GPU and environment map are stubbed.
const fs=require("fs"),assert=require("assert/strict"),vm=require("vm");
const {JSDOM}=require("jsdom"),draw=require('@napi-rs/canvas');
const doc=fs.readFileSync(process.argv[2],"utf8"),mobile=process.argv[3]==='phone';
const dom=new JSDOM(doc,{url:'https://example.test/play/',runScripts:'outside-only'}),w=dom.window;
const scripts=Array.from(w.document.scripts);assert.equal(scripts.length,19);
let frame,errors=[];
Object.assign(w,{matchMedia:()=>({matches:false}),requestAnimationFrame:fn=>(frame=fn,42),Blob,TextEncoder,TextDecoder,Response,DecompressionStream,ReadableStream,innerWidth:mobile?390:1280,innerHeight:mobile?844:800,Image:draw.Image,CanvasRenderingContext2D:draw.createCanvas(2,2).getContext('2d').constructor});
w.console.error=(...e)=>{errors.push(e);console.log('ERROR',...e)};
const $=id=>w.document.getElementById(id),old=w.document.createElement.bind(w.document);
w.document.createElement=(tag,...rest)=>tag==='canvas'?draw.createCanvas(300,150):old(tag,...rest);
w.HTMLCanvasElement.prototype.getContext=function(k){if(k!=='2d')return null;this.native||=draw.createCanvas(w.innerWidth,w.innerHeight);return this.native.getContext('2d')};
const run=s=>new vm.Script(s.textContent,{filename:'bundle-script-'+scripts.indexOf(s)}).runInContext(dom.getInternalVMContext());
for(let s of scripts.slice(0,-1))run(s);assert.equal(w.THREE.REVISION,'160');assert.equal(Object.keys(w.SCANS).length,16);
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
 assert(vertices>300000);console.log('Title ready, 16 sculpture bodies decoded',vertices);
 assert.equal(LEVELS.length,16);assert.equal(LEVELS[0].id,'column');assert.equal(LEVELS[15].id,'stargazer');
 const titleActions=()=>Array.from(w.document.querySelectorAll('#title .row button'),b=>b.id);
 const standard=['bStart','bRoom2','bArtist2','bTrain'];
 assert.deepEqual(titleActions(),standard);
 $('bLang').click();assert.deepEqual(titleActions(),standard);
 $('bStart').click();$('dOk').click();
 assert.equal(G.scene,'pick');assert.equal(G.sn.sel,0);assert.equal(G.sn.items.length,16);
 for(let i=1;i<LEVELS.length;i++){
   w.document.querySelector('#acts [data-act="next"]').click();
   assert.equal(G.sn.sel,i);
 }
 assert($('say').textContent.includes('观星者'));
 G.sn.act('prev');assert.equal(G.sn.items[G.sn.sel].lv.id,'crossed');
 G.sn.act('next');assert.equal(G.sn.sel,15);
 G.sn.act('label');assert($('card').textContent.includes('克利夫兰'));$('dOk').click();
 $('bLang').click();assert($('say').textContent.includes('The Stargazer'));
 G.sn.act('go');assert.equal(G.scene,'intro');assert.equal(G.lv,15);
 go('pick',0);assert.equal(G.sn.items.length,16);
 const step=(n=1)=>{for(let i=0;i<n;i++){G.t+=1/60;G.sn.update?.(1/60)}};
 step(3);startTraining();step(6);assert.equal(G.scene,'blow');G.train=null;
 function glass(i=0){
    G.lv=i;G.done={};G.part="head";G.recipe={ruby:2};G.mass=1;G.run=newRun(LEVELS[i],"head",1,G.recipe);go("blow");step(4);G.blow=true;step(48);G.blow=false;
    let a=shop3.gobGeo.attributes;assert(a.position.array.every(Number.isFinite));assert(a.wallRatio.array.every(Number.isFinite));
 }
 // Exercise the actual animated meshes, including the exchange for jacks.
 const V=()=>new w.THREE.Vector3(),B=shop3.bl,project=o=>o.getWorldPosition(V()).project(w.__sb.camH);
 // Exercise the actual material library, UVs and shape keys of the working figure.
 const studio=shop3.rig.parent;
 function checkCloth(mesh){
   const {position,normal,uv,color}=mesh.geometry.attributes;
   for(const array of [position,normal,uv,color]){
     assert.equal(array.count,position.count);
     assert(array.array.every(Number.isFinite));
   }
   assert(mesh.material.map?.isTexture&&mesh.material.bumpMap?.isTexture);
   assert.equal(mesh.material.map.colorSpace,w.THREE.SRGBColorSpace);
   assert.equal(mesh.material.bumpMap.colorSpace,w.THREE.NoColorSpace);
 }
 for(const m of [B.torso,B.band,...B.sl,B.pelvis,...B.legs])checkCloth(m);
 assert.notEqual(B.torso.material.map.image,B.legs[0].material.map.image);
 assert.strictEqual(B.legs[0].material,B.legs[1].material);
 const shopSurfaces=['Shop floor','Block wall','Old casement','Radial firebrick','Timber bench','Exhaust hood',
   'Welded base and socket','Rolled steel marver','Enamel pots'].map(name=>{
     const surface=studio.getObjectByName(name);
     assert(surface?.material.map?.isTexture&&surface.material.bumpMap?.isTexture,name+' finish');
     return surface.material.map.image;
   });
 assert(new Set(shopSurfaces).size>=8);
 assert(shop3.marver.material.roughnessMap?.isTexture);
 assert.equal(studio.getObjectByName('Radial firebrick').count,32);
 const {position:targets,normal:shapeNormals}=B.torso.geometry.morphAttributes;
 assert.equal(targets.length,2);assert.equal(shapeNormals.length,2);
 for(const a of [...targets,...shapeNormals]){
   assert.equal(a.count,B.torso.geometry.attributes.position.count);
   assert(a.array.every(Number.isFinite)&&a.array.some(v=>Math.abs(v)>.03))
 }
 // The hem stays put during inhalation even as the chest moves.
 const moving=V(),pos=B.torso.geometry.attributes.position;
 for(let i=0;i<targets[0].count;i++){
   if(pos.getY(i)<-.48)assert(moving.fromBufferAttribute(targets[0],i).length()<.001)
 }
 for(const hand of B.hand){
   const palm=hand.getObjectByName('Curled fingers and palm'),pts=palm.geometry.attributes.position;
   for(let i=0;i<pts.count;i++)assert(Math.hypot(pts.getY(i),pts.getZ(i))>=shop3.pipe.geometry.parameters.radiusTop);
 }
 console.log('Studio surfaces, woven garments, grip clearance and breathing shapes passed.');
 function checkRig(tools=false){
   assert(B.torso.morphTargetInfluences.every(Number.isFinite));
   const m=shop3.motion;shop3.rig.updateMatrixWorld(true);
   shop3.rig.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name+' matrix'));
   for(const mesh of [...B.legs,...B.arms])assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
   for(const [i,hand] of B.hand.entries()){
     assert(hand.position.distanceTo(m.grips[i])<1e-6);
     if(!tools){
       const axisPoint=shop3.pipe.worldToLocal(hand.getWorldPosition(V()));
       assert(Math.hypot(axisPoint.x,axisPoint.z)<1e-6);
       assert(Math.abs(axisPoint.y)<4.8);
     }
   }
   if(m.seal===1){
     const lip=B.head.localToWorld(B.head.userData.mouth.clone());
     const end=shop3.pipe.localToWorld(V().set(0,-4.8,0));
     assert(lip.distanceTo(end)<1e-6,'closed lips must touch mouthpiece');
   }
   for(const o of [B.head,...B.hand,shop3.gob]){
     const p=project(o);
     assert(Math.abs(p.x)<.94&&Math.abs(p.y)<.85&&Math.abs(p.z)<1,'framing '+o.name+' '+p.toArray())
   }
 }
 // Distances are measured from the actual rendered shaft and bearings.
 const {stand,balls}=shop3.yoke,anchor=stand.position.clone();
 function checkYoke(checkGlass=false){
   const {pipe,yoke,gob}=shop3,half=pipe.geometry.parameters.height/2;
   assert.equal(stand.position.distanceTo(anchor),0);
   const point=V(),v=V();
   for(const ball of balls){
     const world=ball.getWorldPosition(point),r=ball.geometry.parameters.radius;
     const q=pipe.worldToLocal(world.clone());
     const clearance=Math.hypot(q.x,q.z)-r-pipe.geometry.parameters.radiusTop;
     if(Math.abs(q.y)<=half)assert(clearance>=-1e-6,'pipe penetrated yoke');
     if(yoke.seated){
       assert(Math.abs(q.y)<half-.2,'yoke missed the shaft');
       assert(Math.abs(clearance)<1e-6,'air gap at the bearing');
       assert(B.hand.every(h=>h.getWorldPosition(v).x<world.x-.44),'hand on yoke');
     }
     if(!checkGlass)continue;
     const a=gob.geometry.attributes.position;
     gob.worldToLocal(point);
     let closest=Infinity;
     for(let i=0;i<a.count;i++)closest=Math.min(closest,v.fromBufferAttribute(a,i).distanceToSquared(point));
     assert(closest>r*r,'glass clipped the stand at '+shop3.lastG.toArray())
   }
 }
 for(const size of [.51,1,1.12]){
   startTraining();G.train=null;G.run.R=size*G.run.Rt;G.run.sag=.15;
   const travel=(hole,n)=>{
     G.holds.hole=hole;
     for(let j=0;j<n;j++){
       G.turnImpulse=.24;step();assert.equal(G.scene,'blow');
       checkYoke(Math.abs(shop3.lastG.x-anchor.x)<3.28)
     }
   };
   travel(true,28);assert(!shop3.yoke.seated);travel(false,13);
   travel(true,55);assert(shop3.yoke.seated);assert.equal(G.run.place,'hole');
   const roll=shop3.pipe.quaternion.clone();travel(true,6);
   assert(roll.angleTo(shop3.pipe.quaternion)>.25);
   travel(false,56);assert(!shop3.yoke.seated);
 }
 console.log('Reversals, free rotation, glass clearance and two-bearing support passed.');
 assert(!$('bView').hidden&&$('bRoom').hidden);
 assert.equal($('bView').textContent,'Side view');
 $('bView').click();assert(shop3.side);assert.equal($('bView').textContent,'Workshop view');
 $('bLang').click();assert.equal($('bView').textContent,'工坊全景');
 assert.equal(w.document.querySelector('[data-act="mic"]'),null);
 w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'v'}));
 assert(!shop3.side);assert.equal($('bView').textContent,'侧面近景');$('bLang').click();
 for(const hz of [20,60,120]){
   startTraining();G.train=null;const dt=shop3.dt=1/hz;
   const advance=seconds=>{
     for(let i=0;i<Math.round(seconds*hz);i++){
       const feet=shop3.motion?.feet.map(p=>p.clone());
       G.t+=dt;G.turnImpulse=.27;G.sn.update(dt);assert.equal(G.scene,'blow');
       const m=shop3.motion;
       if(feet&&m.support>=0)assert(m.feet[m.support].distanceTo(feet[m.support])<1e-6,'sliding boot');
       if(i%5===0){checkRig();checkYoke()}
     }
     checkRig()
   };
   G.blow=true;advance(.15);assert.equal(shop3.motion.seal,1);
   const inhale=B.torso.morphTargetInfluences[0],lean=B.torso.morphTargetInfluences[1];
   advance(.55);assert(B.torso.morphTargetInfluences[0]<inhale-.04);
   assert(shop3.motion.flow>.66&&shop3.motion.flow<=G.run.p+.001);
   assert(Math.abs(B.head.getObjectByName('Cheeks').morphTargetInfluences[0]-shop3.motion.flow)<1e-6);
   $('bView').click();checkRig();
   G.blow=false;advance(.05);assert.equal(shop3.motion.seal,1);
   advance(.5);assert.equal(shop3.motion.seal,0);assert(B.torso.morphTargetInfluences[1]<lean-.2);
   const prior=G.run.T;G.holds.hole=true;advance(.2);
   assert(G.run.T<prior&&G.run.place==='air');
   advance(.72);assert(shop3.yoke.seated);checkYoke();assert.equal(G.run.place,'hole');assert(G.run.T>prior);
   G.holds.hole=false;G.holds.marver=true;advance(1.25);
   assert.equal(G.run.place,'marver');assert(shop3.sizzle.material.opacity>.2);
   G.holds.marver=false;advance(.76);assert(shop3.lastG.length()<.06);
   $('bView').click();assert(!shop3.side);
 }
 shop3.dt=1/60;
 G.lv=LEVELS.findIndex(l=>l.parts.foot);G.part='foot';G.run=newRun(LEVELS[G.lv],'foot',1,{});
 go('lip');assert($('bView').hidden);G.blow=true;step(32);checkRig(true);
 assert(shop3.jacks.every(j=>j.visible)&&!shop3.pipe.visible);
 go('gather');step(1);assert.equal(shop3.gob.rotation.y,0);checkRig();
 console.log('Contact, stance and travel at 20/60/120 Hz, both cameras and rim shaping passed.');
 G.blow=true;step(17);assert.equal(G.sn.mass,0);assert(!shop3.yoke.seated);
 step(143);assert(G.sn.mass>.2&&shop3.yoke.seated);checkYoke();G.sn.onEnter();assert.equal(G.scene,'color');
 G.sn.act('clear');G.sn.act('add:ruby');step(100);checkRig();
 assert(Math.abs(shop3.lastG.x+2.75)<.01&&shop3.lastG.z>-3.5&&shop3.sizzle.material.opacity>.1);
 G.sn.act('add:citrine');step(100);checkRig();
 assert(Math.abs(shop3.lastG.x-3.15)<.01&&shop3.lastG.z<-5.8);
 G.sn.act('melt');step(55);checkRig();assert.equal(G.scene,'blow');
 go('pick',15);G.sn.act('train');
 let won=false;
 for(let i=0;i<1650;i++){
   const j=G.train.i;
   G.blow=j===1||j===4;G.holds.hole=j===2;G.holds.marver=j===3;G.turnImpulse=.4;
   step();
   if(j===4&&G.run.R>=G.run.Rt*.975){G.sn.onEnter();step(64);won=true;break}
 }
 assert(won&&G.scene==='pick');assert.equal(G.sn.sel,15);$('dOk').click();
 console.log('Frit pickup on both rows and all five Practice steps passed.');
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
 let seen=0,verticesWithAO=0,stargazerAO=0;
 const {camG}=w.__sb,painted=[];
 const context=$('cv').getContext('2d'),text=context.fillText.bind(context);
 context.fillText=(s,...args)=>{painted.push(s);text(s,...args)};
 for(let i=0;i<LEVELS.length;i++){
  const l=LEVELS[i],s=getStatue(l);
  for(const part of [s.body,s.head,s.foot].filter(Boolean)){
   const a=part.geo.attributes;
   assert(a.scanCavity.normalized&&a.scanCavity.count===a.position.count);
   assert(a.scanCavity.array.some(v=>v>0));if(l.id==='stargazer')stargazerAO+=a.scanCavity.count;else verticesWithAO+=a.scanCavity.count;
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
 assert.equal(verticesWithAO,553824);assert.equal(stargazerAO,43956);assert.equal(seen,32);
 console.log('All 16 reveals, '+seen+' glass joins at four angles, EN/ZH and legacy traces passed.');
 go("room");step(4);go('pick',0);step();assert.equal(G.sn.items.length,16);assert(!errors.length);
 console.log('PASS',mobile?'phone':'desktop');dom.window.close();process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})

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
 // Use the actual stone-to-cavity transform. The bowl and the stone may
 // have different centres, and a gallery root can be translated and turned.
 let leastClearance=Infinity,leastOverlap=Infinity;
 function checkSeat(art,lv=LEVELS[G.lv],where=G.scene){
   const label=lv.id+' '+where,inner=art.bowl.userData.cavity;
   art.bowl.geometry.computeBoundingBox();
   const base=art.bowl.geometry.boundingBox.min.y+art.bowl.position.y;
   assert(Math.abs(base)<1e-5,label+' glass base is off the plinth by '+base);
   art.root.updateWorldMatrix(true,true);
   const toBore=inner.matrixWorld.clone().invert().multiply(art.body.matrixWorld);
   const p=new w.THREE.Vector3(0,-lv.bottom*.01,0).applyMatrix4(toBore);
   const cut=p.y,stone=art.body.geometry.attributes.position,rim=inner.geometry.attributes.position;
   const cols=rim.count/inner.userData.rows.length;
   assert(Number.isInteger(cols)&&cols>3&&inner.userData.rows[1]===-1,label+' missing rolled lip');
   // Test both rings as closed polygons. The nearest segment need not be
   // the one at the same polar angle, especially at a sharp corner.
   for(const row of [0,1]){
     const start=row*cols,edges=[];
     for(let j=start;j<start+cols-1;j++){
       const x=rim.getX(j),z=rim.getZ(j),dx=rim.getX(j+1)-x,dz=rim.getZ(j+1)-z;
       const len2=dx*dx+dz*dz;
       assert(len2>0&&Number.isFinite(len2),label+' invalid edge '+j);
       edges.push({x,z,dx,dz,len2});
       if(!row){
         const overlap=rim.getY(j)-cut;
         assert(overlap>.05,label+' cut above lip or insufficient overlap '+overlap);
         leastOverlap=Math.min(leastOverlap,overlap);
       }
     }
     assert.equal(rim.getX(start),rim.getX(start+cols-1));
     assert.equal(rim.getZ(start),rim.getZ(start+cols-1));
     let nearest2=Infinity;
     for(let k=0;k<stone.count;k++){
       p.fromBufferAttribute(stone,k).applyMatrix4(toBore);
       if(p.y>cut+1.6)continue;
       let inside=false;
       for(const e of edges){
         const x=p.x-e.x,z=p.z-e.z;
         if((z<0)!==(z<e.dz)&&x<e.dx*z/e.dz)inside=!inside;
         const t=Math.max(0,Math.min(1,(x*e.dx+z*e.dz)/e.len2));
         nearest2=Math.min(nearest2,(x-t*e.dx)**2+(z-t*e.dz)**2);
       }
       if(!inside)assert.fail(label+' scan vertex '+k+' outside inner ring '+row);
     }
     const margin=Math.sqrt(nearest2);
     assert(Number.isFinite(margin)&&margin>.025,label+' clearance to ring '+row+' is '+margin);
     leastClearance=Math.min(leastClearance,margin);
   }
 }
 const footLevels=LEVELS.filter(l=>l.parts.foot);
 assert.equal(footLevels.length,13);
 // The studio study can be played without changing the player's collection.
 const clickAct=id=>{
   const b=w.document.querySelector('#acts [data-act="'+id+'"]');
   assert(b&&!b.disabled,'Expected '+id+' in '+G.scene);b.click();
 };
 if(G.scene==='contact'){
   assert(G.sn.demo&&!G.saved.dragonguanyin);
   clickAct('cool');clickAct('place');for(let i=0;i<92;i++)G.sn.update(1/60);
   checkSeat(G.sn.w);
   const picker=$('studyPick');assert(!picker.hidden);
   assert.deepEqual(Array.from(picker.options,o=>Number(o.value)),Array.from(footLevels,l=>l.i));
   for(const lv of footLevels){
     picker.value=String(lv.i);picker.dispatchEvent(new w.Event('change'));
     assert.equal(G.lv,lv.i);assert(G.sn.demo&&G.sn.state==='ready'&&!G.sn.choice);
     clickAct('cool');clickAct('place');for(let i=0;i<92;i++)G.sn.update(1/60);
     checkSeat(G.sn.w,lv,'study');
     assert.equal(!!G.sn.w.orb,!!lv.parts.head);assert.equal(G.sn.w.handsM.length,lv.hands?.length||0);
     assert.equal(Object.keys(G.done).length,0,'The study must not complete real parts');
   }
   clickAct('game');assert(picker.hidden);assert.equal(Object.keys(G.saved).length,0);
   $('bLang').click();assert.equal($('acts').textContent,'');
   assert(!$('title').hidden&&!G.saved.dragonguanyin);$('bLang').click();
   console.log('Private tryout returned to title with no score or stale controls.');
 }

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
   assert.equal(w.document.querySelector('[data-act="fit"]').hidden,!LEVELS[i].parts.foot);
 }
 assert($('say').textContent.includes('观星者'));
 G.sn.act('prev');assert.equal(G.sn.items[G.sn.sel].lv.id,'crossed');
 G.sn.act('next');assert.equal(G.sn.sel,15);
 G.sn.act('label');assert($('card').textContent.includes('克利夫兰'));$('dOk').click();
 $('bLang').click();assert($('say').textContent.includes('The Stargazer'));
 go('pick',8);clickAct('fit');assert.equal(G.scene,'contact');
 assert.equal($('studyPick').selectedOptions[0].textContent,'No. 9 · Guardian lion');
 $('bLang').click();assert($('studyPick').selectedOptions[0].textContent.includes('北齐石狮'));$('bLang').click();
 clickAct('game');assert.equal(G.scene,'title');assert.equal(Object.keys(G.saved).length,0);
 go('pick',15);G.sn.act('go');assert.equal(G.scene,'intro');assert.equal(G.lv,15);
 go('pick',0);assert.equal(G.sn.items.length,16);
 const step=(n=1)=>{for(let i=0;i<n;i++){G.t+=1/60;G.sn.update?.(1/60)}};
 step(3);startTraining();step(6);assert.equal(G.scene,'blow');G.train=null;
 function seatHead(useKeys=false){
   assert.equal(G.scene,'mountHead');
   const q=G.sn,wk=q.w,save=JSON.stringify(G.saved),cold=wk.orb;
   const start=cold.position.clone(),end=q.dest.clone();
   assert(start.y>end.y+.25&&wk.ports[0].w===0);
   assert(!('br' in G.done.head));assert($('bRoom').hidden);
   assert($('acts').textContent.includes('Place the head'));
   step(8);assert(cold.position.equals(start));
   if(useKeys){
     $('bLang').click();assert($('acts').textContent.includes('安放头部'));$('bLang').click();
     w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight'}));
     assert(G.yaw>.09);
     w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter'}));
   }else clickAct('mount');
   let y=start.y;
   for(let j=0;j<80;j++){
     step();assert.equal(G.scene,'mountHead');
     assert(cold.position.y<=y&&cold.position.y>=end.y);
     assert.equal(cold.position.x,end.x);assert.equal(cold.position.z,end.z);
     y=cold.position.y;assert.equal(cold.scale.x,1);
     if(j===30)assert(y<start.y&&y>end.y);
     const cam=w.__sb.camG;cam.updateMatrixWorld(true);
     const c=cold.getWorldPosition(new w.THREE.Vector3()).project(cam);
     assert(Math.abs(c.x)<.6&&Math.abs(c.y)<.69&&Math.abs(c.z)<1,'head outside fitting view');
   }
   assert(cold.position.equals(end)&&q.placed&&wk.ports[0].w===q.r);
   assert.equal(JSON.stringify(G.saved),save);
   step(78);assert(['interlude','reveal'].includes(G.scene));
   assert(G.sn.w.orb.position.distanceTo(end)<1e-6,'head moved on reveal');
   assert.deepEqual(G.sn.w.orb.geometry.attributes.position.array,cold.geometry.attributes.position.array);
 }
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
 const {marver,fritTable,frit}=shop3;
 assert(fritTable!==marver&&frit.heap.parent===fritTable);
 assert.notEqual(fritTable.material.map.image,marver.material.map.image);
 for(const slab of [marver,fritTable])slab.geometry.computeBoundingBox();
 const aisle=Math.abs(marver.position.z-fritTable.position.z)-
   (marver.geometry.boundingBox.max.z+fritTable.geometry.boundingBox.max.z);
 assert(aisle>3.8,'the colour and rolling stations must have room between them');
 const stationClearance=()=>{
   const plane=marver.position.y+marver.geometry.boundingBox.max.y;
   shop3.gob.updateWorldMatrix(true,false);
   const p=shop3.gobGeo.attributes.position,v=V();
   let lowest=Infinity;
   for(let j=0;j<p.count;j++){
     v.fromBufferAttribute(p,j).applyMatrix4(shop3.gob.matrixWorld);
     lowest=Math.min(lowest,v.y);
   }
   assert(Math.abs(lowest-plane)<1e-5,'the marver must touch the lowest vertex');
   assert.equal(shop3.sizzle.parent,marver);
   assert(Math.abs(shop3.lastG.z-marver.position.z)<=1.39);
 };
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
   assert.equal(G.run.place,'marver');assert(shop3.sizzle.material.opacity>.2);stationClearance();
   G.holds.marver=false;advance(.76);assert(shop3.lastG.length()<.06);
   $('bView').click();assert(!shop3.side);
 }
 shop3.dt=1/60;
 G.lv=LEVELS.findIndex(l=>l.parts.foot);G.part='foot';G.run=newRun(LEVELS[G.lv],'foot',1,{});
 go('lip');assert($('bView').hidden);G.blow=true;step(32);checkRig(true);
 assert(shop3.jacks.every(j=>j.visible)&&!shop3.pipe.visible);
 go('gather');step(1);assert.equal(shop3.gob.rotation.y,0);checkRig();
 // A bench tap can be shorter than a frame. A transit tap cannot inflate.
 for(const hz of [20,60,120]){
   const dt=shop3.dt=1/hz;
   const reset=()=>{startTraining();G.train=null;G.sn.update(dt);return G.run};
   const tick=(n=1,turn=.35)=>{for(let j=0;j<Math.round(n*hz);j++){G.t+=dt;G.turnImpulse=turn;G.sn.update(dt)}};
   const tap=()=>{for(const event of ['keydown','keyup'])w.dispatchEvent(new w.KeyboardEvent(event,{key:' ',code:'Space'}))};
   let s=reset();tap();tick(.46);assert(s.R>s.R0&&s.blown>0&&!('br' in s));
   for(const station of ['hole','marver']){
     s=reset();G.holds[station]=true;tick(1.3);G.holds[station]=false;tap();tick(1.4);
     assert.equal(s.p,0);assert.equal(s.R,s.R0);
     G.holds[station]=true;tick(1.3);G.holds[station]=false;G.blow=true;
     for(let j=0;j<hz*1.7;j++){
       const m=shop3.motion,ready=m.seal===1&&m.path.lengthSq()<.12**2;
       tick(dt);if(!ready)assert.equal(s.p,0)
     }
     const p=s.p,r=s.R;assert(p>.5);G.blow=false;tick(dt);assert(s.p>0&&s.p<p&&s.R>r);
   }
   s=reset();s.sag=.36;s.lump=.21;s.turn=0;G.holds.marver=true;tick(.86,0);
   const sag=s.sag,skin=s.skinT,phase=s.phase;tick(.5,0);
   assert(s.sag>=sag&&s.skinT<skin&&s.phase===phase);
   tick(.15,.5);const forward=s.phase;tick(.15,-.5);assert(forward>s.phase&&s.sag<sag);
 }
 shop3.dt=1/60;go('gather');
 console.log('Contact, stance and travel at 20/60/120 Hz, both cameras and rim shaping passed.');
 G.blow=true;step(17);assert.equal(G.sn.mass,0);assert(!shop3.yoke.seated);
 step(143);assert(G.sn.mass>.2&&shop3.yoke.seated);checkYoke();G.sn.onEnter();assert.equal(G.scene,'color');
 G.sn.act('clear');G.sn.act('add:ruby');step();
 assert(!G.recipe.ruby&&$('bMelt').disabled);
 $('bLang').click();assert($('bMelt').disabled);$('bLang').click();
 step(99);checkRig();
 assert(Math.abs(shop3.lastG.x+2.75)<.01&&Math.abs(shop3.lastG.z-fritTable.position.z-1.5)<.30&&shop3.sizzle.material.opacity>.1);
 assert.equal(G.recipe.ruby,1);assert.equal(shop3.sizzle.parent,fritTable);
 assert(shop3.frit.pickup.count>0&&shop3.frit.pickup.visible);
 G.sn.act('add:citrine');step(100);checkRig();
 assert(Math.abs(shop3.lastG.x-3.15)<.01&&Math.abs(shop3.lastG.z-fritTable.position.z+1.5)<.30);
 G.sn.act('melt');step(55);checkRig();assert.equal(G.scene,'blow');
 go('pick',15);G.sn.act('train');
 let won=false;
 for(let i=0;i<1650;i++){
   const j=G.train.i;
   G.blow=j===1||j===4;G.holds.hole=j===2;G.holds.marver=j===3;G.turnImpulse=.4;
   step();
   if(j===4&&G.run.R>=G.run.Rt*.975){G.sn.onEnter();assert.equal(G.scene,'transfer');step(120);won=true;break}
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
 // Verify contact on the meshes themselves. Each shaft must be tangent
 // to both rollers within the clear steel part, away from the hot collar.
 function supported(shaft,side){
   const {stand,rests}=shop3.rest,head=rests[side];
   assert(stand.visible&&head.rest.visible&&shaft.visible);
   const axis=V().set(0,1,0).applyQuaternion(shaft.getWorldQuaternion(new w.THREE.Quaternion()));
   const center=shaft.getWorldPosition(V()),len=shaft.geometry.parameters.height*shaft.scale.y;
   for(const roller of head.wheels){
     const rel=roller.getWorldPosition(V()).sub(center),along=rel.dot(axis);
     assert(Math.abs(along)<len/2-.35,'bearing clear of the end of the iron');
     const gap=rel.addScaledVector(axis,-along).length()-roller.geometry.parameters.radiusTop-shaft.geometry.parameters.radiusTop;
     assert(Math.abs(gap)<1e-6,'roller clearance '+gap);
   }
 }
 function onPad(){
   const pad=shop3.rest.cradle;
   assert(pad.visible&&!shop3.rest.rests[1].rest.visible);
   const p=shop3.gobGeo.attributes.position,v=V();let gap=Infinity;
   shop3.gob.updateWorldMatrix(true,false);pad.updateWorldMatrix(true,false);
   const toPad=pad.matrixWorld.clone().invert().multiply(shop3.gob.matrixWorld);
   const slope=Math.tan(Math.abs(pad.children[0].rotation.x));
   for(let i=0;i<p.count;i++){
     v.fromBufferAttribute(p,i).applyMatrix4(toPad);
     if(Math.abs(v.z)<1&&Math.abs(v.x)<1)gap=Math.min(gap,v.y-slope*Math.abs(v.z));
   }
   assert(Math.abs(gap)<1e-5,'lined cradle clearance '+gap);
 }
 for(let p=0;p<2;p++){
  glass();G.holds.marver=true;step(12*p);G.holds.marver=false;step(2);G.sn.onEnter();assert.equal(G.scene,'transfer');
  const tr=G.sn;let held=false;
  for(let i=0;i<140&&G.scene==='transfer';i++){
    step();if(G.scene!=='transfer'||!tr.ready)continue;
    supported(shop3.pipe,0);
    if(tr.age>=1.13){onPad();if(!tr.split)held=true}
    if(tr.split)assert(held,'glass must be caught before the tap');
  }
  assert(held&&!shop3.rest.stand.visible);assert.equal(G.scene,'anneal');
  G.t=4.5;step();seatHead(p===1);assert.equal(G.scene,'reveal');G.sn.controls();step();
  assert.equal(G.sn.takes.length,p+1);assert(G.done.head.sectors.length===48);
  if(p){const q=G.sn;assert(w.document.querySelector('[data-act="exhibit"]'));q.act('take-1');step();q.act('take-0');q.act('exhibit');step();console.log('Exhibit selected',w.document.querySelector('[data-act="exhibit"]').textContent)}
 }
 // Choose once, by the glass actually gathered. Two loads of the same
 // bowl can straddle the threshold, and expansion alone cannot change it.
 const blowing=shop3.blowRest,baseAt=blowing.column.position.clone();
 function measureBlowingYoke(){
   assert.equal(blowing.column.position.distanceTo(baseAt),0);
   const axis=V().set(0,1,0).applyQuaternion(shop3.pipe.getWorldQuaternion(new w.THREE.Quaternion()));
   for(const wheel of blowing.drums){
     const point=wheel.getWorldPosition(V());
     const q=shop3.pipe.worldToLocal(point.clone());
     const gap=Math.hypot(q.x,q.z)-wheel.geometry.parameters.radiusTop-shop3.pipe.geometry.parameters.radiusTop;
     if(Math.abs(q.y)<4.45)assert(gap>=-1e-6,'blowing yoke cut into the shaft '+gap);
     if(!blowing.seated)continue;
     assert(blowing.column.visible&&!shop3.yoke.seated&&!shop3.motion.touch);
     assert(Math.abs(gap)<1e-6&&Math.abs(q.y)<4.3,'load missed the roller');
     const axle=V().set(0,1,0).applyQuaternion(wheel.getWorldQuaternion(new w.THREE.Quaternion()));
     assert(axis.dot(axle)>.999999,'roller must tilt with the shaft');
     assert(B.hand.every(h=>h.getWorldPosition(V()).x<point.x-.7));
     assert(shop3.collar.getWorldPosition(V()).x>point.x+1.5);
   }
 }
 const setLoad=(id,part,mass)=>{
   G.lv=LEVELS.findIndex(l=>l.id===id);G.part=part;G.done={};G.train=null;G.mass=mass;
   const lv=LEVELS[G.lv];G.run=newRun(lv,part,mass,lv.parts[part].recipe);
   shop3.motion=null;go('blow');return G.run
 };
 for(const [id,part,mass,heavy] of [['column','head',1.8,false],['crossed','hand',1.8,false],['pan','foot',.76,false],['pan','foot',1,true],['panbacchus','foot',1.8,true]]){
   const s=setLoad(id,part,mass);
   assert.equal(blowing.column.visible,heavy);
   s.R=s.Rt;G.blow=true;step(44);checkRig();
   assert.equal(shop3.motion.seal,1);assert.equal(blowing.seated,heavy);
   if(heavy)measureBlowingYoke()
 }
 setLoad('dragonguanyin','foot',1);G.recipe={};go('color');
 G.sn.act('add:ruby');step(112);G.sn.act('melt');assert.equal(G.scene,'blow');
 G.blow=true;
 for(let i=0;i<65;i++){
   step();measureBlowingYoke();
   if(!blowing.seated)assert.equal(G.run.p,0);
 }
 assert(blowing.seated&&G.run.p>0);checkRig();
 for(const hz of [20,60,120]){
   const dt=shop3.dt=1/hz;
   const s=setLoad('dragonguanyin','foot',1);
   const advance=(sec)=>{
     for(let i=0;i<Math.round(sec*hz);i++){
       const before=blowing.lower,old=shop3.motion?.path?.clone();
       G.t+=dt;G.turnImpulse=.28;G.sn.update(dt);
       assert.equal(G.scene,'blow');measureBlowingYoke();
       if(i%7===0){checkRig();checkYoke()}
       if(before>0&&blowing.lower>0)assert(old.distanceTo(shop3.motion.path)<1e-7);
     }
   };
   advance(.54);assert(blowing.seated);
   const atRest=shop3.lastG.y,initial=blowing.drums[0].quaternion.clone();
   G.blow=true;advance(.41);assert(blowing.seated);checkRig();
   assert(shop3.motion.seal===1&&s.p>.4&&shop3.lastG.y<atRest-.3);
   assert(initial.angleTo(blowing.drums[0].quaternion)>.05);
   G.blow=false;G.holds.hole=true;advance(.1);
   assert(!blowing.seated&&blowing.lower>0);
   G.holds.hole=false;advance(.2);assert(blowing.seated);
   G.holds.hole=true;advance(1.48);assert(shop3.yoke.seated&&s.place==='hole');
   const still=blowing.drums[0].quaternion.clone();advance(.12);
   assert(still.angleTo(blowing.drums[0].quaternion)<1e-6,'unloaded rollers spun');
   G.holds.hole=false;$('bView').click();G.blow=true;
   advance(1.85);assert(blowing.seated&&shop3.motion.seal===1,JSON.stringify({hz,path:shop3.motion.path,lower:blowing.lower,seal:shop3.motion.seal}));checkRig();
   G.blow=false;G.holds.marver=true;advance(1.24);stationClearance();
   assert.equal(s.place,'marver');assert(!blowing.seated);
   G.holds.marver=false;advance(1.14);assert(blowing.seated);$('bView').click();
 }
 shop3.dt=1/60;
 console.log('Light and heavy gathers, pivot, roller tangency, transfers and reversals at 20/60/120 Hz passed.');

 // Guanyin. A transfer must put the second iron under load before releasing.
 {
   G.lv=LEVELS.findIndex(l=>l.id==='dragonguanyin');G.part='foot';G.done={};G.train=null;
   const lv=LEVELS[G.lv],run=G.run=newRun(lv,'foot',1,lv.parts.foot.recipe);
   go('lip');assert(G.sn.target>1);assert.match($('say').textContent,/shallow bowl/);
   clickAct('ok');clickAct('cool');clickAct('place');step(96);checkSeat(G.sn.w);
   go('lip');clickAct('regather');assert.equal(G.scene,'gather');
   run.R=run.Rt;run.tn=1;run.br=[10,34,68,92,54,15];run.sag=.045;run.lump=.028;
   go('blow');step(34);assert(blowing.seated);clickAct('crack');step(5);
   assert(!blowing.seated&&blowing.lower>0);step(6);
   assert.equal(G.scene,'transfer');assert(!blowing.column.visible);
   const tr=G.sn;let dual=false,reheated=false;
   for(let t=0;t<300&&G.scene==='transfer';t++){
     step();if(G.scene!=='transfer'||!tr.ready)continue;
     if(!tr.fire){supported(shop3.pipe,0);supported(tr.steel,1)}
     else assert(!shop3.rest.stand.visible);
     const p=shop3.gobGeo.attributes.position;
     const end=new w.THREE.Vector3().fromBufferAttribute(p,p.count-1).applyQuaternion(shop3.gob.quaternion).add(shop3.gob.position);
     if(!tr.split&&end.distanceTo(tr.rod.position)<.16)dual=true;
     if(tr.split)assert(dual);
     if(tr.fire){assert(!shop3.pipe.visible&&tr.split);reheated=true}
   }
   assert(reheated&&!tr.rod);assert.equal(G.scene,'lip');
   G.sn.rim=.76;clickAct('ok');assert.equal(G.scene,'contact');
   const q=G.sn,positions=()=>q.w.bowl.geometry.attributes.position.array.slice();
   clickAct('cool');step(24);clickAct('place');step(100);assert.equal(q.state,'rest');
   checkSeat(q.w);
   const first=positions(),low=q.w.body.position.y;
   clickAct('retry');step(225);clickAct('place');step(96);checkSeat(q.w);
   const mid=q.w.body.position.y;assert(mid>low);
   assert(first.every(Number.isFinite));G.yaw=.62;clickAct('retry');step(460);
   $('bLang').click();assert.equal($('rimState').textContent,'碗沿已定形');
   clickAct('place');step(95);
   checkSeat(q.w);assert(q.w.body.position.y>mid);
   const last=positions();
   assert(q.w.body.position.y-low>.68);assert(last.some((x,i)=>x!==first[i]));
   clickAct('first');assert.deepEqual(positions(),first);assert.equal(G.yaw,.62);
   clickAct('latest');assert.deepEqual(positions(),last);clickAct('first');
   clickAct('keep');assert.equal(G.scene,'anneal');assert.deepEqual(G.sn.m.geometry.attributes.position.array,first);
   step(285);assert.equal(G.scene,'reveal');assert.deepEqual(G.sn.w.bowl.geometry.attributes.position.array,first);
   checkSeat(G.sn.w);assert.equal(G.sn.w.body.position.y,low);$('bLang').click();
   G.saved=JSON.parse(w.localStorage.getItem('sb2.saved'));go('pick',4);step();
   assert.deepEqual(G.sn.items[4].root.userData.info.bowl.geometry.attributes.position.array,first);
   console.log('Transfer, contact, first/latest, EN/ZH, annealing and persisted shape passed.');
 }

 // Every foot goes through cooling. Exercise both an opened bowl and the
 // smallest allowed gather, including all subsequent head and hand stages.
 const exhibits=new Map();
 function checkKept(art,lv,kept){
   const label=lv.id+' '+G.scene;
   assert(art.body.position.distanceTo(kept.body)<1e-5,label+' stone moved after contact');
   assert(art.bowl.position.distanceTo(kept.bowl)<1e-5,label+' bowl moved after contact');
   assert.deepEqual(art.bowl.geometry.attributes.position.array,kept.shape,label+' bowl changed');
   checkSeat(art,lv);
   // Moving an asymmetric base must leave its neck and wrists attached.
   if(art.orb){
     const {x,z}=art.orb.position.clone().sub(art.body.position);
     assert(Math.abs(x-(lv.hx-240)*.01)<1e-6&&Math.abs(z-(lv.hz||0))<1e-6,label+' head offset');
   }
   art.handsM.forEach((m,i)=>{
     const [x,,z]=lv.hands[i],offset=m.position.clone().sub(art.body.position);
     assert(Math.hypot(offset.x-x,offset.z-z)<1e-6,label+' hand '+i+' offset');
   });
 }
 for(const lv of footLevels)for(const small of [false,true]){
   const label=lv.id+(small?' small':' opened');
   G.lv=LEVELS.indexOf(lv);G.part='foot';G.done={};
   const r=G.run=newRun(lv,'foot',small ? .2 : 1,lv.parts.foot.recipe);
   if(!small)Object.assign(r,{R:r.Rt,tn:1,phase:1.6,sag:.08,lump:.06,br:[10,34,68,92,54,15]});
   go('lip');assert.equal(G.sn.target>1,small,label);
   if(!small)G.sn.rim=G.sn.target;
   clickAct('ok');assert.equal(G.scene,'contact',label);
   const q=G.sn;let previous=-Infinity;
   for(const time of [0,.5,1]){
     clickAct(time?'retry':'cool');assert.equal(q.state,'cool',label);
     step(Math.ceil(time*q.duration*60));clickAct('place');step(90);
     assert.equal(q.state,'rest',label);
     assert(Math.abs(q.choice.time-time)<.005,label+' cooling time '+time);
     checkSeat(q.w,lv,(small?'small':'opened')+' at '+time);
     assert(q.w.body.position.y>previous,label+' stone should settle less as glass cools');
     previous=q.w.body.position.y;
   }
   if(small)clickAct('first');
   const kept={shape:q.w.bowl.geometry.attributes.position.array.slice(),
     body:q.w.body.position.clone(),bowl:q.w.bowl.position.clone(),imprint:q.choice};
   clickAct('keep');assert.equal(G.scene,'anneal',label);
   assert.deepEqual(G.done.foot.imprint,kept.imprint,label);
   assert.deepEqual(G.sn.m.geometry.attributes.position.array,kept.shape,label);
   G.t=4.5;step();
   for(const part of Object.keys(lv.parts).slice(1)){
     assert.equal(G.scene,'interlude',label);assert.equal(G.part,part,label);
     checkKept(G.sn.w,lv,kept);clickAct('go');assert.equal(G.scene,'gather',label);
     const next=G.run=newRun(lv,part,1,lv.parts[part].recipe);
     next.R=next.Rt;next.tn=1;
     go('anneal');G.t=4.5;step();if(part==='head')seatHead();
   }
   assert.equal(G.scene,'reveal',label);checkKept(G.sn.w,lv,kept);
   assert.equal(G.sn.w.handsM.length,lv.hands?.length||0,label);
   assert.equal(!!G.sn.w.orb,!!lv.parts.head,label);
   if(small){
     G.sn.controls();clickAct('exhibit');exhibits.set(lv,kept);
   }
 }
 G.saved=JSON.parse(w.localStorage.getItem('sb2.saved'));go('pick',0);step();
 for(const [lv,kept] of exhibits)checkKept(G.sn.items[LEVELS.indexOf(lv)].root.userData.info,lv,kept);
 console.log(footLevels.length+' bases passed early, middle and late contact at two gather sizes, multipart assembly and reload.');

 // Legacy saves with traces must show the same still glass.
 for(const lv of LEVELS.filter(l=>l.parts.head&&!l.parts.foot&&l.id!=='column')){
   G.lv=LEVELS.indexOf(lv);G.done={};G.part='head';
   const h=G.run=newRun(lv,'head',1,lv.parts.head.recipe);
   h.R=h.Rt;h.tn=1;go('anneal');G.t=4.5;step();seatHead();
 }
 console.log('Cold head placement, contact, keyboard, touch controls, EN/ZH and reveal continuity passed.');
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
  assert(!('seq' in q));
  for(const mesh of q.views){
    const c=mesh.material.emissive.clone(),size=mesh.scale.clone();
    for(const t of [.73,1.04,4.5]){G.t=t;q.update(.016);assert(mesh.scale.equals(size)&&mesh.material.emissive.equals(c))}
  }
  const a=q.w;assert.equal(q.views.length,Number(!!l.parts.head)+Number(!!l.parts.foot)+(l.hands?.length||0));
  assert(Number.isFinite(a.frameWidth)&&a.frameWidth>0);
  assert(a.ports.every(port=>port.toArray().every(Number.isFinite)));
  if(l.parts.foot)checkSeat(a,l,'legacy');
  if(l.id==='monster')assert.equal(a.orb.position.z,-.528);
  if(a.bowl){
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
 console.log('Minimum inner clearance',leastClearance.toFixed(4),'and vertical overlap',leastOverlap.toFixed(4));
 console.log('All 16 reveals, '+seen+' glass joins at four angles, EN/ZH and legacy traces passed.');
 go("room");step(4);go('pick',0);step();assert.equal(G.sn.items.length,16);assert(!errors.length);
 console.log('PASS',mobile?'phone':'desktop');dom.window.close();process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})

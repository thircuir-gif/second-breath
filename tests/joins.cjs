'use strict';
// node tests/joins.cjs [desktop|phone] with three@0.160.0
// A triangle from the glass must intersect a triangle from the scan. Use
// a spatial grid to avoid comparing every pair of faces on each trial.
const assert=require('node:assert/strict');
const fs=require('fs'),zlib=require('zlib'),T=require('three');
const desktop=process.argv[2]!=='phone';
const src=fs.readFileSync('index.html','utf8'),sec=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const base={};for(const f of fs.readdirSync('scans'))if(f!=='occlusion.js')Function("window",fs.readFileSync("scans/"+f,"utf8"))(base);
const levels=Function("SCANS",sec('const LEVELS=','LEVELS.forEach((l,i)=>')+';return LEVELS')(base.SCANS);
const {newGeo,shapeGlass,glassMemory}=Function('THREE','NU','NV',sec('const clamp=', 'const rgb=')+'const col3=c=>({r:1,g:1,b:1});'+sec('const lerpPts=','function glassMaterial(')+';return {newGeo,shapeGlass,glassMemory}')(T,desktop?112:80,desktop?68:52);
function read(l){
let m=base.SCANS[l.id],raw=zlib.gunzipSync(Buffer.from(m.data,'base64')),o=0;
for(const p of m.parts){const V=new Int16Array(raw.buffer,raw.byteOffset+o,p.nv*3);o+=p.nv*9;if(o%2)o++;if(p.uv)o+=p.nv*4;while(o%4)o++;const I=new Uint32Array(raw.buffer,raw.byteOffset+o,p.ni);o+=p.ni*4;
if(p.name==='body')return{V:Array.from({length:p.nv},(_,j)=>new T.Vector3().fromArray(V,3*j).divideScalar(3000)),I,cap:p.ni-p.ncap};}}
const short=n=>+n.toFixed(4);
const tri=new T.Triangle();
const joins=[];
for(const lv of levels){if(!lv.parts.head)continue;
const {V,I,cap}=read(lv);
for(let j=-1;j<(lv.hands?.length||0);j++){
const hand=j>=0, q=lv.hands?.[j],R=(hand?lv.handR:lv.headR)*.01,P=hand?new T.Vector3(q[0],q[1]-8.5,q[2]):new T.Vector3((lv.hx-240)*.01,-lv.neckY*.01,lv.hz),id=lv.id+(hand?'#'+j:'');
const center=k=>P.clone().add(new T.Vector3(0,hand?0:k*R*.72,0));
const low=.92*Math.cbrt(3*.2*lv.parts[hand?'hand':'head'].wall/lv.parts[hand?'hand':'head'].r);joins.push({id,R,P,V,I,cap,hand,center,lv,low})
}}

const seat=Function('THREE',sec('const orbContactFaces=', 'function seatOrbAtPart(')+';return seatGlassOrb')(T);
const ray=new T.Ray(),tt=new T.Triangle(),tmp=new T.Vector3(),box=new T.Box3(),geo=newGeo();
function edge(a,b,t){ray.origin.copy(a);ray.direction.subVectors(b,a);return ray.intersectTriangle(t.a,t.b,t.c,false,tmp)&&tmp.distanceToSquared(a)<=a.distanceToSquared(b)+1e-13}
function hit(t,u){return edge(t.a,t.b,u)||edge(t.b,t.c,u)||edge(t.c,t.a,u)}
function test({V,I,lv,center,hand,R},k,sag,legacy,body,orb,fix){
  const c=center(k),r=R*k,opts={R:r,seed:lv.seed+(hand?2:0),lump:sag*.6,...glassMemory({sag,...(!legacy?{phase:1.6,sectors:Array.from({length:48},(_,j)=>j%3===0?0:Math.cos(Math.floor(j/3)*Math.PI/8)*sag*.089)}:{})},'orb')};
  shapeGlass(geo,'orb',opts);
  if(fix){
    const orig=c.clone(),at=seat(orb,body,c).clone();
    assert(c.equals(orig));
    c.copy(at).sub(body.position);
    assert(c.distanceTo(orig)<r*1.2);
    assert(Math.abs(c.distanceTo(orig)-seat(orb,body,orig).clone().sub(body.position).distanceTo(orig))<1e-7,'drift');
  }
  const pts=geo.attributes.position;
  const B=Array.from({length:pts.count},(_,i)=>{let p=new T.Vector3().fromBufferAttribute(pts,i);if(hand)p.set(p.x,-p.z,p.y);return p.add(c)}),J=geo.index.array;
  const grid=new Map(),sc=12/r,area=new T.Box3().setFromPoints(B);
  function cells(t,fn){
    box.setFromPoints([t.a,t.b,t.c]);if(!box.intersectsBox(area))return false;
    const a=box.min,b=box.max;
    for(let i=Math.floor(a.x*sc);i<=b.x*sc;i++)for(let j=Math.floor(a.y*sc);j<=b.y*sc;j++)for(let k=Math.floor(a.z*sc);k<=b.z*sc;k++){if(fn(i*1e6+j*1000+k))return true}return false;
  }
  for(let i=0;i<I.length;i+=3){tri.set(V[I[i]],V[I[i+1]],V[I[i+2]]);cells(tri,key=>{if(!grid.has(key))grid.set(key,[]);grid.get(key).push(i)})}
  for(let j=0;j<J.length;j+=3){tt.set(B[J[j]],B[J[j+1]],B[J[j+2]]);if(cells(tt,key=>{const list=grid.get(key);if(!list)return;for(const i of list){tri.set(V[I[i]],V[I[i+1]],V[I[i+2]]);if(hit(tri,tt)||hit(tt,tri))return true}}))return true}
  return false
}

let count=0,failed=[],missing=[];
for(const j of joins){
 const stone=new T.BufferGeometry();
 stone.setAttribute('position',new T.Float32BufferAttribute(j.V.flatMap(p=>p.toArray()),3));
 stone.setIndex(new T.BufferAttribute(j.I,1));
 const body=new T.Mesh(stone),orb=new T.Mesh(geo);
 body.position.set(.271,8.58,-.368);if(j.hand)orb.rotation.x=Math.PI/2;
 const rates=[1,.75,.55,.45,.4,.35,j.low];
 for(const [sag,legacy] of [[0,false],[.45,false],[.9,false],[.8,true]]){
   for(const k of rates){
     if(!sag&&!test(j,k,sag,legacy,body,orb,false))missing.push(j.id+'@'+short(k));
     if(!test(j,k,sag,legacy,body,orb,true))failed.push([j.id,k,sag,legacy]);
     if(k===1&&sag<=.45)assert(orb.position.distanceTo(j.center(k).add(body.position))<1e-7,'changed a seated join '+j.id);
     count++;
   }
 }
}
console.log('Misses before, no sag',missing.join(', '));
console.log(count+' fitted intersections tested, '+failed.length+' failed',failed);
assert.equal(failed.length,0);

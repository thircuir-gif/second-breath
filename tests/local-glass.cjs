'use strict';
// From the repository root, run node tests/local-glass.cjs.
// Tests the real simulation and lathe. Only the rendering API is stubbed.
const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
function between(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+1);
  assert(i>=0&&j>i,'Missing '+a+' or '+b);
  return src.slice(i,j);
}
const constants=between('const clamp=','const rgb=');
const physics=between('function newRun(','function scoreRun(');
const {newRun,simStep,setGlass}=Function(constants+physics+';return {newRun,simStep,setGlass}')();
const lv={parts:{head:{r:7,wall:.26}},sagK:.7};
const first=()=>Object.assign(newRun(lv,'head',1,{ruby:2}),{turn:0});
const vals=(s,j)=>s.sectors.filter((x,i)=>i%3===j);
const range=v=>Math.max(...v)-Math.min(...v);
const fmt=v=>Number(v.toFixed(5));
function step(s,cmd,secs,rotate=false,fps=60){
  for(let i=0;i<Math.round(secs*fps);i++){
    simStep(s,1/fps,{blow:cmd==='blow',place:cmd==='hole'||cmd==='marver'?cmd:'air',turn:rotate?.5:0});
    assert.equal(s.fail,null);
  }
  for(let j=0;j<3;j++){
    const v=vals(s,j);
    assert.equal(v.length,16);
    assert(Math.abs(v.reduce((a,b)=>a+b,0))<1e-6);
    assert(v.every(x=>Number.isFinite(x)&&Math.abs(x)<=[108,.21,.098][j]+1e-7));
  }
  return s;
}
const held=step(first(),'blow',2.4);
const moving=step(first(),'blow',2.4,true);
const idle=step(first(),'rest',2.4);
assert.equal(held.R,moving.R);
assert(range(vals(held,2))>range(vals(moving,2))*3);
assert(range(vals(held,2))>range(vals(idle,2)));
assert(vals(held,2)[8]>0 && vals(held,1)[8]<0);
console.log('Relative radial spread, held still vs turned over 2.4 s',fmt(range(vals(held,2))),fmt(range(vals(moving,2))));
const press=step(first(),'marver',.8);
assert(vals(press,0)[8]<-30&&vals(press,1)[8]>.05&&vals(press,2)[8]<-.03);
const rested=step({...press},'rest',.5);
assert(range(vals(rested,0))<range(vals(press,0)));
const rolled=step({...held},'marver',1,true);
assert(range(vals(rolled,2))<range(vals(held,2))*.7);
console.log('Lower steel-contact sector, temperature, wall and radius offsets',press.sectors.slice(24,27).map(fmt));
console.log('Relative radial spread after 1 s rolling',fmt(range(vals(rolled,2))));
const heated=step({...first(),T:790},'hole',.8);
const heatedTurn=step({...first(),T:790},'hole',.8,true);
assert.equal(heated.T,heatedTurn.T);
assert(range(vals(heated,0))>range(vals(heatedTurn,0)));
const uniform={...heated,sectors:Array(48).fill(0)};
const hotter=step({...heated},'blow',.9,true);
const equal=step(uniform,'blow',.9,true);
assert.equal(hotter.R,equal.R);
assert(range(vals(hotter,2))>range(vals(equal,2)));
console.log('Reheated skin range, still vs turning',fmt(range(vals(heated,0))),fmt(range(vals(heatedTurn,0))));
for(const fps of [20,30,120]){
  const r=step(first(),'blow',2.4,false,fps);
  assert(Math.abs(range(vals(r,2))-range(vals(held,2)))<.005);
}
const live=step({...press},'blow',1.25,true);
const record={phase:live.phase,sag:live.sag,lump:live.lump,sectors:setGlass(live.sectors)};
const saved=JSON.parse(JSON.stringify(record));
assert(saved.sectors.every((v,j)=>j%3||v===0));
assert(Math.max(...vals(saved,2).map((x,i)=>Math.abs(x-vals(live,2)[i])))<.000001);
assert(src.includes('phase:s.phase,sectors:setGlass(s.sectors)'));
assert(src.includes('sectors:o.sectors,sagDir:[-1,0,0]'));
assert(src.includes('coreT:s.coreT,sectors:s.sectors'));
for(const key of ['hRes','fRes','hr','r','run'])assert(src.includes('...glassMemory('+key+','));

for(const [NU,NV] of [[80,52],[112,68]]){
  const renderer=Function('NU','NV',constants+
    'const col3=rgb=>({r:rgb[0]/255,g:rgb[1]/255,b:rgb[2]/255});'+
    between('const lerpPts=', 'function newGeo(')+
    between('function glassMemory(', 'function glassMaterial(')+
    ';return {shapeGlass,glassBand,glassMemory}')(NU,NV);
  const {shapeGlass,glassBand,glassMemory}=renderer;
  const buffer=()=>({array:new Float32Array((NU+1)*NV*3)});
  const geo={attributes:{position:buffer(),normal:buffer(),color:buffer(),wallRatio:buffer()},userData:{},computeVertexNormals(){},computeBoundingSphere(){}};
  const draw=(type,run,tint=true)=>{
    shapeGlass(geo,type,{R:1,lump:run.lump,seed:3,rimW:.67,...glassMemory(run,type),...(tint?{top:[155,61,38],low:[220,89,49]}:{})});
    const pos=geo.attributes.position.array.slice(),col=geo.attributes.color.array.slice();
    assert(pos.every(Number.isFinite)&&col.every(Number.isFinite));
    for(let j=0;j<NV;j++)for(let k=0;k<3;k++){
      const p=3*j*(NU+1)+k;
      assert(Math.abs(pos[p]-pos[p+3*NU])<.00002);
      assert(Math.abs(col[p]-col[p+3*NU])<.00002);
    }
    const wall=geo.attributes.wallRatio.array.slice(0,(NU+1)*NV);
    assert(wall.every(w=>w>=.789&&w<=1.211));
    for(let j=0;j<NV;j++)assert.equal(wall[(NU+1)*j],wall[(NU+1)*j+NU]);
    return {pos,col,wall};
  };
  const noLocal={...live,sectors:Array(48).fill(0)};
  const maxDiff=(a,b)=>a.reduce((m,q,i)=>Math.max(m,Math.abs(q-b[i])),0);
  for(const kind of ['orb','bowl']){
    const hot=draw(kind,live),cold=draw(kind,saved),without=draw(kind,noLocal);
    assert(maxDiff(hot.pos,cold.pos)<.000002);
    assert(maxDiff(hot.wall,cold.wall)<.000002);
    assert(maxDiff(cold.wall,without.wall)>.002);
    assert(without.wall.every(w=>w===1));
    assert(maxDiff(hot.col,cold.col)<.000002);
    assert(maxDiff(cold.pos,without.pos)>.002);
    assert(maxDiff(cold.col,without.col)>.001);
    assert.deepEqual(cold,draw(kind,record));
    assert(!glassMemory({...saved,sectors:[0]},kind).sectors);
    assert(!glassMemory({...saved,sectors:Array(48).fill(9000)},kind).sectors);
    assert(!glassMemory({phase:1,sag:.5},kind).sectors);
    assert(!glassMemory({sag:.5},kind).sectors);
  }
  const gob=draw('hot',press,false);
  assert(range(gob.col)>.1);
  assert(maxDiff(gob.pos,draw('hot',{...press,sectors:Array(48).fill(0)},false).pos)>.04);
  assert(draw('hot',{phase:0,sag:0,lump:0},false).col.every(c=>c===1));
  assert(draw('bowl',live,false).col.every(c=>c===1));
  const start=glassBand(geo,press.sectors,0).slice(),quarter=glassBand(geo,press.sectors,Math.PI/2);
  for(let i=0;i<NU*3;i++)assert(Math.abs(quarter[i]-start[(i+3*NU/4)%(NU*3)])<1e-6);
  console.log('Lathe '+NU+'×'+NV+' passed. Quarter-turn, seam, hot response, neutral gather and lip, bowl and orb reload, legacy fallback.');
}

'use strict';
// Run from repository root with node tests/breath.cjs
// Compares short and long breath schedules. No DOM or GPU required.
// Only the simulator, levels, colour functions and lesson tick are loaded.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
const next=src;
function extract(text){
  function between(a,b){
    const i=text.indexOf(a),j=text.indexOf(b,i+1);
    assert(i>=0&&j>i,'Missing '+a+' or '+b);
    return text.slice(i,j);
  }
  const constants=between('const clamp=', 'const rgb=')+
    between('const FRITS={','LEVELS.forEach(l=>{const m=SCANS')+
    'LEVELS.forEach(l=>{for(const p of Object.values(l.parts))p.col=glassColour(p.recipe)});';
  const model=between('function newRun(', '/* ───── input');
  const lesson=between('function trainTick(', '/* ───── scenes');
  return Function('"use strict";const G={},A={tone(){}};'+constants+model+lesson+
    ';return {G,LEVELS,newRun,simStep,scoreRun,trainTick};')();
}
const game=extract(next);
const first=(g=game)=>g.newRun(g.LEVELS[0],'head',1,{ruby:2});
function run(g,s,action,seconds,hz=60,turn=.5,k=1){
  const input={blow:action==='blow',place:['marver','hole'].includes(action)?action:'air',turn,k};
  for(let i=0;i<Math.round(seconds*hz)&&!s.fail;i++)g.simStep(s,1/hz,input);
  return s;
}
const round=x=>Number(x.toFixed(4));
function feed(g,split,hz){
  const s=first(g);
  // Both schedules have 12 seconds on Blow, 3 seconds resting and 1.2 reheating.
  for(let i=0;i<3;i++){
    run(g,s,'blow',split?2:4,hz);
    run(g,s,'rest',1,hz);
    if(split)run(g,s,'blow',2,hz);
    if(i<2)run(g,s,'hole',.6,hz);
  }
  assert.equal(s.fail,null);
  const score=g.scoreRun(s,g.LEVELS[0],'head');
  return {radius:round(s.R/s.Rt),wall:round(s.tn),temp:round(s.T),score:round(score.total)};
}
const long=feed(game,false,60),short=feed(game,true,60);
console.log('Hermanubis, 60 Hz, 3 long breaths / 6 shorter breaths',long,short);
assert(long.radius-short.radius>.025);
for(const hz of [20,30,50,120]){
  for(const split of [true,false]){
    const a=feed(game,split,hz),b=split?short:long;
    assert(Math.abs(a.radius-b.radius)<.006,JSON.stringify({hz,a,b}));
  }
}
// Surface contact creates a transient chill. Heat flows back to the skin
// after release even as the whole piece continues to lose heat.
const chilled=run(game,first(),'marver',.8);
assert(chilled.skinT<chilled.coreT);
const rebound=run(game,{...chilled},'rest',.35);
assert(rebound.skinT>chilled.skinT&&rebound.T<chilled.T);
const mean=s=>[s.skinT,s.coreT,s.T].map(round);
console.log('Skin / core / gauge after steel, then after 0.35 s rest',mean(chilled),mean(rebound));
const justHot=run(game,{...first(),T:790},'hole',.84,50);
assert(justHot.skinT>justHot.coreT&&Math.abs(justHot.T-1000)<1e-5);
const even={...first(),T:justHot.T};
run(game,even,'blow',.5);
const fresh=run(game,{...justHot},'blow',.5);
assert(fresh.R<even.R);
console.log('After a reheat',mean(justHot),'0.5 s radius gain versus equilibrated glass at same gauge',round(fresh.blown),round(even.blown));
assert(run(game,{...first(),sag:.50,T:1030},'marver',.6).sag<
       run(game,{...first(),sag:.50,T:825},'marver',.6).sag);
assert(run(game,first(),'blow',1,60,.5,.4).R<run(game,first(),'blow',1).R);
assert.equal(run(game,first(),'rest',30,60,0).fail,'drip');
assert.equal(run(game,first(),'rest',45).fail,'crack');
assert.equal(run(game,{...first(),R:14},'blow',.1).fail,'burst');
const press=run(game,first(),'blow',2);
for(const action of ['hole','marver']){
  const s=run(game,{...press},action,.5);
  assert(s.p<.1&&s.R===press.R);
}
function practice(g,hz){
  const s=first(g);s.turn=0;
  const lesson=g.G.train={i:0,h:0,R:0};
  const sc={pulse(){}}; const stages=[];
  for(let frame=0;frame<60*hz;frame++){
    const i=lesson.i;
    g.simStep(s,1/hz,{turn:.5,place:i===2?'hole':i===3?'marver':'air',blow:i===1||i===4});
    g.trainTick(s,1/hz,sc);
    if(i!==lesson.i)stages.push(round(s.time));
    if(lesson.i===4&&s.R>=s.Rt*.975){stages.push(round(s.time));return stages}
  }
  throw Error('Practice stopped at '+lesson.i);
}
for(const hz of [20,30,60,120]){
  const stages=practice(game,hz);
  assert.equal(stages.length,5);
  console.log('Lesson completions, seconds, '+hz+' Hz',stages);
}
function reach(g,lv,part,mass,hz) {
  const s=g.newRun(lv,part,mass,lv.parts[part].recipe);
  let fire=false;
  for(let j=0;j<75*hz&&!s.fail&&s.R<s.Rt*.99;j++){
    if(s.T<880)fire=true;
    if(s.T>1040)fire=false;
    g.simStep(s,1/hz,{place:fire?'hole':'air',blow:!fire,turn:.5});
  }
  assert(!s.fail&&s.R>=s.Rt*.99,lv.id+'/'+part+' '+mass+' '+s.fail);
  assert(g.scoreRun(s,lv,part).total>.9);
  return s.time;
}
let count=0,minTime=Infinity,maxTime=0;
for(let i=0;i<game.LEVELS.length;i++)for(const part of Object.keys(game.LEVELS[i].parts))
for(const mass of [.88,1,1.14])for(const hz of [20,30,60,120]){
  const t=reach(game,game.LEVELS[i],part,mass,hz);
  count++;minTime=Math.min(minTime,t);maxTime=Math.max(maxTime,t);
}
console.log('Passed all '+count+' level/part/mass/rate trials, time to 99% radius '+round(minTime)+'–'+round(maxTime)+' s.');

// Check that a specific asymmetry survives a save and that the gallery
// can still read shapes from the original game.
const memory=Function(next.slice(next.indexOf('function glassMemory('),next.indexOf('function hotSeed('))+';return glassMemory')();
assert.deepEqual(memory({sag:.6,phase:9.75},'orb'),{sag:.6,phase:9.75,sagDir:[-1,0,0],lean:0});
assert.deepEqual(memory({sag:.6},'bowl'),{sag:.6*.45,lean:0});
assert(next.includes('phase:s.phase,sectors:setGlass(s.sectors)'));assert(!next.includes('s.br.push'));
for(const key of ['hRes','fRes','hr','r','run'])assert(next.includes('...glassMemory('+key+','));
for(const lv of game.LEVELS)if(lv.parts.foot){
  const scan=fs.readFileSync('scans/'+lv.id+'.js','utf8');
  const width=lv.baseO||Number(scan.match(/"baseW":([0-9.]+)/)[1]);
  const target=width/lv.footR*1.04;
  assert(target>=.3 && target<=1,lv.name+' rim target '+target);
}
console.log('Save compatibility and target-size rims passed.');

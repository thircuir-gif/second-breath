'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
for(const tag of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(tag[1]);
function region(left,right,source=html){const i=source.indexOf(left);assert(i>=0,left);const j=source.indexOf(right,i);assert(j>i,right);return source.slice(i,j)}
assert(!/Your breath:|你的气息:|breathNote|["']puffs?["']/.test(html));
const pack=Function('lerp',region('function packBreath(', 'function breathSeq(')+';return packBreath')((a,b,t)=>a+(b-a)*t);
assert.deepEqual(pack([0,32,71,8,15,72,43,0]),{d:[32,71,8,15,72,43]});
assert.equal(pack([0,0,0,0,0]),null);
assert.deepEqual(pack([0,18,7,0]),{d:[0,18,7,0]});
const sequence=Function("clamp","glassColour",region("function breathSeq(","const envAt=")+";return breathSeq")((x,a,b)=>Math.max(a,Math.min(x,b)),c=>c);
assert.equal(sequence({head:{br:null}}).length,0);
assert.equal(sequence({head:{}}).total,0);
const both=sequence({foot:{br:null},head:{br:{d:[12,72,22]}}});
assert.equal(both.length,1);assert.equal(both[0].at,0);assert.equal(both[0].k,'head');
const data=new Map(),ctx={LANG:'en',SC_:{},LEVELS:[{id:'column',i:0,name:'Hermanubis'},{id:'monster',i:1,name:'Monster'}],
 G:{lv:0,scene:'reveal',t:0,saved:{}},camG:{},sceneG:{},NOTE:{unlock(){}},A:{set(){},clink(){},bell(){}},DRAG_HINT:'Drag to walk around it.',reduceMotion:false,
 galleryMode(){},crumb(){},buildWork(lv,res){return {width:5,root:{},res}},setStage(){},makePlinth(){},breathSeq(res){return res.head.br},
 localStorage:{setItem(k,v){data.set(k,v)},getItem(k){return data.get(k)}},setTimeout(fn){fn()},document:{querySelector(){return null}},
 acts(x){ctx.buttons=ctx.L(x)},say(x){ctx.line=ctx.L(x)},go(name){ctx.destination=name}};
vm.createContext(ctx);
for(const s of [region('const ZH_EXACT=', 'const _ft='),region('const store={get(', '\n'),region('function saveAll()', 'const go='),region('function accidentOf(','function stampDraw('),region('function grade(total)','function plaque('),region('SC_.reveal=', '/* — the room:')])vm.runInContext(s,ctx);
const scene=ctx.SC_.reveal,G=ctx.G;
function result(total,tag,sag=0){return{head:{score:{total,size:1,col:1,round:1,even:1,wall:1},sag,lump:0,tn:1,rRatio:1,recipe:{ruby:2},br:[tag]}}}
function enter(res){G.done=res;G.t=0;scene.enter();assert.equal(scene.res,G.done);assert.equal(scene.w.res,res);assert.equal(scene.seq[0],res.head.br[0])}
function reload(){G.saved=JSON.parse(data.get('sb2.saved'))}
const shown=()=>ctx.displayedTake(G.saved.column).res.head.br[0],best=()=>G.saved.column.res.head.br[0];
const original=result(.95,'first');enter(original);
assert.equal(shown(),'first');assert(!ctx.buttons.includes('exhibit'));
reload();G.saved.column.extra=true;G.saved.column.accs=['Held breath'];G.saved.monster={res:result(.17,'other'),total:.17};
const other=JSON.stringify(G.saved.monster);
const second=result(.42,'second',.75);enter(second);
assert.equal(shown(),'first');assert.equal(best(),'first');assert.equal(scene.n,1);assert(ctx.line.includes('Slumped'));assert(ctx.buttons.includes('Exhibit this'));assert(ctx.buttons.includes('Walk into the room'));
G.t=10;scene.act('take-1');assert.equal(scene.seq[0],'first');assert.equal(scene.n,3);assert.equal(scene.breathStart,10);assert.equal(G.done,second);assert(ctx.buttons.includes('On display'));assert(!scene.acc);
scene.act('take-0');assert.equal(scene.w.res,second);scene.act('exhibit');assert.equal(shown(),'second');assert.equal(best(),'first');assert(ctx.buttons.includes('On display'));
scene.act('take-1');assert.equal(shown(),'second');assert.equal(scene.w.res.head.br[0],'first');
scene.act('exhibit');assert(!G.saved.column.exhibit);scene.act('take-0');scene.act('exhibit');
reload();assert.equal(shown(),'second');assert.equal(best(),'first');assert.equal(G.saved.column.extra,true);assert.deepStrictEqual(G.saved.column.accs,['Held breath','Slumped']);
ctx.LANG='zh';enter(result(.64,'third'));assert.equal(scene.takes.length,3);for(const word of ['本次','上次展出','最高分','展出这件','比较作品','保存图录卡'])assert(ctx.buttons.includes(word),word);
scene.act('take-1');assert(ctx.buttons.includes('展出中'));assert.equal(scene.seq[0],'second');
scene.act('take-2');assert.equal(scene.seq[0],'first');scene.act('exhibit');assert.equal(shown(),'first');
reload();enter(result(.98,'newbest'));assert.equal(shown(),'first');assert.equal(best(),'newbest');assert.equal(scene.takes.length,2);assert.equal(G.saved.column.total,.98);
scene.act('exhibit');assert.equal(shown(),'newbest');assert(!G.saved.column.exhibit);
reload();enter(result(.98,'tie'));assert.equal(best(),'newbest');scene.act('exhibit');reload();assert.equal(shown(),'tie');assert.equal(best(),'newbest');assert.equal(JSON.stringify(G.saved.monster),other);
assert(html.includes('self.gap,saved=displayedTake(G.saved[lv.id]);'));assert(html.includes('if(saved){const wk=buildWork(lv,displayedTake(saved).res);'));assert(html.includes('grade(it.saved.total)'));
console.log('PASS. Full script parses. Legacy record, preferred take, preview, save/reload, higher score, tie, alternate record, EN/ZH, reveal state, notebook accidents, other records, room/picker wiring.');

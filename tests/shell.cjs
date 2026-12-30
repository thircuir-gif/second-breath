'use strict';
// node tests/shell.cjs [index.html], with the project's three@0.160.0
const fs=require('node:fs'),assert=require('node:assert/strict'),THREE=require('three');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i);
  assert(i>=0&&j>i,'Missing '+a+' or '+b);return src.slice(i,j);
}
const inset=section('function insetUpdate(run)','function renderRect(');
assert(inset.includes('mesh=INS.glass'));
assert(inset.includes('updateGlassWall(mesh,r,run.tn,run.phase)'));
assert(inset.includes('pressBowl(mesh,stoneSeat(mesh,lv,record),.018,record)'));
assert(!src.includes('scale.setScalar(.955)'));
const vec=(a,i)=>new THREE.Vector3().fromBufferAttribute(a,i);
const round=n=>+n.toFixed(4);
for(const [NU,NV] of [[80,52],[112,68]]){
  const {makeGlass,shapeGlass,updateGlassWall,glassSeedUnit}=Function('THREE','NU','NV',
    section('const clamp=', 'const rgb=')+section('function rng(seed)', '/* ───── noise')+
    section('const lerpPts=', 'function glassMaterial(')+
    'const col3=c=>new THREE.Color(...c),glassTints=col=>({top:col.deep,low:col.low}),glassMaterial=()=>new THREE.MeshPhysicalMaterial();'+
    section('function makeGlass(', '// Use the deformed foot')+
    ';return {makeGlass,shapeGlass,updateGlassWall,glassSeedUnit}')(THREE,NU,NV);
  const cols=NU+1;
  function create(kind,changes={},opaque=false){
    const col={op:opaque?1:0,deep:[120,44,20],low:[235,120,50]};
    return makeGlass(kind,col,false,{seed:3,tn:1,R:1,rimW:.58,...changes});
  }
  function validate(m){
    const {cavity,seeds}=m.userData,rows=cavity.userData.rows;
    const at=cavity.geometry.attributes;
    for(const v of Object.values(at))assert(v.array.every(Number.isFinite));
    if(m.userData.kind==='bowl'){
      assert.equal(m.geometry.drawRange.start,6*NU*rows[0]);
      for(let u=0;u<NU;u++)assert(vec(at.position,u).distanceTo(vec(m.geometry.attributes.position,rows[0]*cols+u))<1e-6);
      assert(vec(at.position,0).length()>.1);
      assert.equal(cavity.material,m.material,'Open bowls must tint the visible inner wall');
      if(seeds){
        const source=m.geometry.attributes;
        assert.equal(at.color.count,at.position.count);
        assert.equal(at.wallRatio.count,at.position.count);
        for(let u=0;u<=NU;u++){
          const lip=rows[0]*cols+u;
          assert(vec(at.color,u).distanceTo(vec(source.color,lip))<1e-6);
          assert.equal(at.wallRatio.getX(u),source.wallRatio.getX(lip));
          assert.equal(at.uv.getX(u),source.uv.getX(lip));
          assert(at.color.getX(u)>at.color.getZ(u),'Recipe must tint the inside as well as the outside');
          assert(at.color.getX(cols+u)>at.color.getZ(cols+u),'Rolled lip must retain the recipe');
        }
      }
    }
    for(let j=0;j<rows.length;j++)assert(vec(at.position,j*cols).distanceTo(vec(at.position,j*cols+NU))<1e-6);
    const j=Math.floor(.53*rows.length),a=vec(at.position,j*cols),n=vec(at.normal,j*cols);
    assert(a.dot(n)<0,'Inner normals must face into cavity');
    if(!seeds)return;
    const traces=seeds.userData.traces,values=seeds.geometry.attributes.position;
    assert(traces.length>=4&&traces.length<=9);
    assert(values.array.every(Number.isFinite));
    assert(seeds.geometry.attributes.normal.array.every(Number.isFinite));
    const count=glassSeedUnit.attributes.position.count;
    for(let i=0;i<traces.length;i++){
      const ray=new THREE.Raycaster(),e=traces[i];
      const u=e.u*NU,lo=Math.floor(u),q=cols*e.row+lo,p=cols*rows[e.row]+lo;
      const sample=(pos,k)=>vec(pos,k).lerp(vec(pos,k+1),u-lo);
      const outer=sample(m.geometry.attributes.position,p),inner=sample(at.position,q);
      const axis=outer.clone().sub(inner),dist=axis.length();axis.normalize();
      for(let j=0;j<count;j++){
        const z=vec(values,count*i+j).sub(inner).dot(axis);
        assert(z>0&&z<dist,'Seed outside local wall planes');
        if(j%8===0){
          // Check actual triangles, including warped bowls. From a seed
          // vertex the outside and the cavity must lie on opposite sides.
          const v=vec(values,count*i+j);
          const outerSide=m.material.side,innerSide=cavity.material.side;
          m.material.side=cavity.material.side=THREE.DoubleSide;
          ray.far=dist*1.4;ray.set(v,axis);
          const outerHits=ray.intersectObject(m,false);
          ray.set(v,axis.clone().negate());
          const innerHits=ray.intersectObject(cavity,false);
          m.material.side=outerSide;cavity.material.side=innerSide;
          assert(outerHits.length&&innerHits.length,'Seed escaped from glass');
        }
      }
    }
  }
  for(const kind of ['orb','bowl']){
    for(let i=0;i<6;i++){
      const m=create(kind,{tn:[.34,.9,1,1.5,3,8][i],seed:17+i,sag:i*.075,lump:.11,rimW:.32+i*.13});
      validate(m);
    }
    const m=create(kind),g=m.userData.cavity.geometry,rows=m.userData.cavity.userData.rows;
    const j=Math.round(.53*rows.length),gap=u=>vec(m.geometry.attributes.position,rows[j]*cols+u).distanceTo(vec(g.attributes.position,j*cols+u));
    const thin=gap(0);
    updateGlassWall(m,1,1.8,0);const heavy=gap(0);assert(heavy>thin*1.35);
    const sectors=Array.from({length:48},(_,i)=>i%3===1?.17*Math.cos(i*Math.PI/24):0);
    shapeGlass(m.geometry,kind,{R:1,rimW:.58,phase:0,sectors,top:[120,44,20],low:[235,120,50]});
    updateGlassWall(m,1,1,0);assert(gap(0)>gap(NU/2)*1.2);
    if(kind==='bowl'){
      assert.equal(g.attributes.wallRatio.getX(j*cols),m.geometry.attributes.wallRatio.getX(rows[j]*cols));
      assert(g.attributes.wallRatio.getX(j*cols)>g.attributes.wallRatio.getX(j*cols+NU/2));
      assert(g.attributes.color.getX(j*cols)<g.attributes.color.getX(j*cols+NU/2));
    }
    const bubble=m.userData.seeds.geometry.attributes.position;
    const before=vec(bubble,0);
    const args={R:.65,rimW:.58,phase:1.19,tn:1.18,sectors,seed:3,lump:.2,sag:.14};
    shapeGlass(m.geometry,kind,args);updateGlassWall(m,args.R,args.tn,args.phase);
    assert(before.distanceTo(vec(bubble,0))>.08);
    const again=create(kind,JSON.parse(JSON.stringify(args)));
    assert.deepEqual(again.userData.cavity.geometry.attributes.position.array,g.attributes.position.array);
    assert.deepEqual(again.userData.seeds.geometry.attributes.position.array,bubble.array);
    assert.notDeepEqual(create(kind,{seed:8}).userData.seeds.userData.traces,m.userData.seeds.userData.traces);
    const opaque=create(kind,{},true);assert(!opaque.userData.seeds);
    if(kind==='bowl')validate(opaque);
    let disposed=0;for(const child of m.children)child.geometry.addEventListener('dispose',()=>disposed++);
    m.geometry.dispose();assert.equal(disposed,2);
    console.log(NU+'×'+NV,kind,'wall gap at tn=1 and 1.8',round(thin),round(heavy),'inclusions',m.userData.seeds.userData.traces.length,'passed');
  }
}
console.log('THREE revision',THREE.REVISION,'geometry checks passed.');

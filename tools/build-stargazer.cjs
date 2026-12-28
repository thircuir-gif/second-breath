'use strict';
// Original model after the open-access views of Cleveland Museum of Art 1993.165.
// https://www.clevelandart.org/art/1993.165
// Build once during development to keep the distance field off the player's device.
const fs=require('node:fs'),z=require('node:zlib'),assert=require('node:assert/strict');
function modelStargazer(){
  // A carved study after Cleveland 1993.165. +Z faces the viewer, Y follows the plinth.
  const sq=x=>x*x,G=(x,r)=>Math.exp(-sq(x/r)),cl=x=>Math.max(0,Math.min(1,x));
  function join(a,b,k){let t=Math.max(0,k-Math.abs(a-b));return Math.min(a,b)-t*t*.25/k}
  function contour(profile,y){
    let n=1;while(n<profile.length-1&&y>profile[n][0])n++;
    const A=profile[Math.max(0,n-2)],B=profile[n-1],C=profile[n],D=profile[Math.min(n+1,profile.length-1)];
    const len=C[0]-B[0],t=cl((y-B[0])/len),q=t*t*(3-2*t);
    return B.map((v,i)=>v+(C[i]-v)*q+len*t*(1-t)*((1-t)*(C[i]-A[i])/(C[0]-A[0])-t*(D[i]-v)/(D[0]-B[0])))
  }
  const core=[
    [0,.244,.284,.066],[.057,.275,.425,.16],[.137,.28,.46,.19],[.245,.276,.397,.128],
    [.473,.264,.301,.016],[.89,.284,.319,-.026],[1.39,.39,.36,-.04],[2.07,.626,.396,-.043],
    [2.62,.868,.415,-.059],[3.034,1.057,.412,-.064],[3.15,1.034,.405,-.061],[3.62,.802,.39,-.046],
    [4.052,.674,.411,-.02],[4.39,.584,.461,.007],[4.696,.69,.508,.022],[4.97,.986,.519,-.005],
    [5.204,1.191,.495,-.026],[5.388,1.088,.454,-.055],[5.607,.751,.411,-.098],
    [5.736,.391,.374,-.12],[5.86,.339,.339,-.126],[6.18,.326,.327,-.129],[6.477,.328,.336,-.13]];
  const arm=[[3.38,.022,.044,1.24],[3.50,.101,.127,1.216],[3.86,.283,.229,1.192],[4.25,.418,.333,1.153],[4.63,.565,.421,1.035],[4.979,.676,.45,.858],[5.23,.559,.39,.801],[5.455,.239,.29,.798],[5.56,.022,.06,.78]];
  const head=[[6.428,.324,.338,-.13],[6.602,.384,.434,-.11],[6.785,.654,.728,.006],[7.02,.91,1.06,.132],[7.33,1.198,1.382,.207],[7.58,1.326,1.516,.222],[7.744,1.297,1.503,.195],[7.982,1.147,1.344,.129],[8.208,.874,1.01,.046],[8.42,.439,.533,.02],[8.497,.023,.076,.04]];
  const split=6.452;
  function field(y){
    let [,w,d,z0]=contour(y<=split?core:head,y),[,aw,ad,ax]=contour(arm,y);
    const cy=.081*G(y,.91)-.033*G(y-6,1.9);
    return (X,z)=>{
      const x=X-cy,a=Math.abs(x),b=z-z0;
      let f=(Math.sqrt(sq(x/w)+sq(b/d))-1)*Math.min(w,d);
      if(y>split){
        // Flat, swept-back brow and a raised nose, like a ridge in a shell.
        const r=(z-.55)*.131;
        const nose=(Math.sqrt(sq((x+.006)/.147)+sq((y-8.023-r)/.277)+sq((z-.594)/.894))-1)*.135;
        f=join(f,nose,.106);
        f-=.042*G(a-.518,.122)*G(z-.09,.153)*G(y-8.353,.133)
      }else{
        if(y>3.32&&y<5.614){
          const l=(Math.sqrt(sq((a-ax)/aw)+sq((z+.101+.034*x)/ad))-1)*Math.min(aw,ad);
          f=join(f,Math.max(3.38-.031*x-y,y-5.56,l),.046+.176*cl((y-4.56)/.47))
        }
        const front=cl(3.5*b);
        f+=.019*G(y-3.056-.018*x,.023)*Math.min(1,Math.abs(b)*3);
        f+=.006*front*G(y-2.41-.625*a,.029)*cl((3.074-y)*10);
        f+=.031*G(x,.029)*G(y-1.2,1.28);
        f-=.032*front*G(a-.4,.168)*G(y-4.63,.156);
        f+=.047*G(a-.633+.48*(y-4.576),.057)*G(y-4.44,.39)
      }
      return f
    }
  }
  function hash(a,b,c){
    let n=Math.imul(a,1973)^Math.imul(b,9277)^Math.imul(c,26699);
    n=Math.imul(n^(n>>>15),0x27d4eb2d);return ((n^(n>>>12))>>>0)/4294967296
  }
  function noise(x,y,z){
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
    const s=t=>t*t*(3-2*t),u=s(x-i),v=s(y-j),w=s(z-k);
    function row(b,c){return hash(i,b,c)*(1-u)+hash(i+1,b,c)*u}
    function plane(c){return row(j,c)*(1-v)+row(j+1,c)*v}
    return plane(k)*(1-w)+plane(k+1)*w
  }
  const p=[],tri=[],clr=[],grid=[1,95,95*96],dx=.04,ny=218;
  const val=new Float32Array(ny*grid[2]),ids=new Int32Array(val.length).fill(-1);
  const coord=(i,j,k)=>[i*dx-1.88,k*dx-.085,j*dx-1.814];
  for(let k=0;k<ny;k++){
    const y=coord(0,0,k)[1],at=field(y);
    for(let j=0;j<96;j++)for(let i=0;i<95;i++){
      const x=i*dx-1.88,z=j*dx-1.814;
      if(y<6.46&&(Math.abs(z)>.8||Math.abs(x)>(y<1.6?.62:y<3.3?1.23:1.74))){val[i+95*j+grid[2]*k]=1;continue}
      val[i+95*j+grid[2]*k]=Math.max(-y,y-8.499,at(x,z))
    }
  }
  for(let k=0;k<ny-1;k++)for(let j=0;j<95;j++)for(let i=0;i<94;i++){
    const n=i+95*j+grid[2]*k,o=val[n]<0;
    if((val[n+1]<0)===o&&(val[n+95]<0)===o&&(val[n+96]<0)===o&&
      (val[n+grid[2]]<0)===o&&(val[n+grid[2]+1]<0)===o&&(val[n+grid[2]+95]<0)===o&&(val[n+grid[2]+96]<0)===o)continue;
    const xyz=[0,0,0];let count=0;
    for(let a=0;a<3;a++){
      const b=(a+1)%3,c=(a+2)%3;
      for(let v=0;v<2;v++)for(let w=0;w<2;w++){
        const q=n+v*grid[b]+w*grid[c],u=val[q],r=val[q+grid[a]];
        if((u<0)===(r<0))continue;
        xyz[a]+=u/(u-r);xyz[b]+=v;xyz[c]+=w;count++
      }
    }
    let [x,y,z]=coord(i+xyz[0]/count,j+xyz[1]/count,k+xyz[2]/count);
    const low=.83*G(y,.81)+G(y-2.46,.31)*G(x-.53,.31)+.44*G(y-5.39,.33)*G(x-1,.52);
    const dust=noise(18*x,18*y,18*z),cloud=noise(2*x+32,2*y,2*z);
    const vein=cl((noise(5*x+.1,4*y+12,5*z)*.39+cloud*.43+dust*.18+low*.1-.651)*6.4);
    const umber=cl(.83*vein+.307*low+.13*(1-cloud));
    const grime=1-.074*dust-.069*noise(x*1.3+45,y*1.47,1.17*z);
    const pits=.997+.005*cloud-.017*vein*dust+.003*dust;
    x*=pits;z*=pits;
    if(y>6.56){const t=cl((y-6.56)/.74);y+=t*(.17*z-.11*(y-7.31));z+=t*.106}
    if(y>3.35&&y<4.31)x*=1-.028*G(y-3.7,.32);y=Math.max(0,y+(.006*dust-.003)*cl(y*20));
    if(y<.026)y=0;
    ids[n]=p.length/3;p.push(x,y,z);
    const groove=.29*G(y-3.056-.018*x,.027)+.22*G(y-2.41-.625*Math.abs(x),.031)*cl((3.07-y)*11)*cl(z*4);
    clr.push(...[236-117*umber,226-147*umber,211-155*umber].map(x=>Math.round(x*grime*(1-groove))));
    for(let a=0;a<3;a++){
      if(o===(val[n+grid[a]]<0))continue;
      const b=grid[(a+1)%3],c=grid[(a+2)%3],A=ids[n],B=ids[n-b],C=ids[n-b-c],D=ids[n-c];
      if(o)tri.push(A,D,C,A,C,B);else tri.push(A,B,C,A,C,D)
    }
  }
  // Split the same surface for the fall and the surviving neck. Cut rings meet exactly.
  function part(high){
    const P=[],COL=[],I=[],cap=[],memo=new Map(),ring=new Set();
    function vertex(a,b=a){
      const key=Math.min(a,b)+"/"+Math.max(a,b);if(memo.has(key))return memo.get(key);
      const t=a===b?0:(split-p[a*3+1])/(p[b*3+1]-p[a*3+1]),q=P.length/3;
      for(let i=0;i<3;i++){
        P.push(Math.round((p[3*a+i]*(1-t)+p[3*b+i]*t-(i===1?8.5:0))*3000)/3000);
        COL.push(Math.round(clr[3*a+i]*(1-t)+clr[3*b+i]*t))
      }
      memo.set(key,q);if(a!==b)ring.add(q);return q
    }
    for(let i=0;i<tri.length;i+=3){
      const face=[];
      for(let k=0;k<3;k++){
        const a=tri[i+k],b=tri[i+(k+1)%3],keep=(p[3*a+1]>split)===high;
        if(keep)face.push(vertex(a));
        if(keep!==((p[3*b+1]>split)===high))face.push(vertex(a,b))
      }
      for(let j=0;j<face.length;j++){
        const a=face[j],b=face[(j+1)%face.length];if(ring.has(a)&&ring.has(b))cap.push(b,a,-1)
      }
      for(let j=2;j<face.length;j++)I.push(face[0],face[j-1],face[j])
    }
    const center=P.length/3;P.push(-.031,split-8.5,-.13);COL.push(177,160,137);
    for(let i=2;i<cap.length;i+=3)cap[i]=center;
    return {name:high?"head":"body",P,COL,I:I.concat(cap),ncap:cap.length}
  }
  return [part(false),part(true)]
}
const pieces=modelStargazer(),parts=[],blocks=[];
for(const {name,P,I,COL,ncap} of pieces){
  const nv=P.length/3;
  assert(P.every(v=>Number.isFinite(v)&&Math.abs(v*3000)<32768));
  assert(I.every(i=>Number.isInteger(i)&&i>=0&&i<nv));
  assert(COL.length===P.length&&ncap>0&&ncap<I.length&&I.length%3===0);
  const xyz=Buffer.alloc(6*nv),indices=Buffer.alloc(4*I.length);
  P.forEach((v,i)=>xyz.writeInt16LE(Math.round(v*3000),2*i));
  I.forEach((v,i)=>indices.writeUInt32LE(v,4*i));
  blocks.push(xyz,Buffer.from(COL),Buffer.alloc((4-(9*nv)%4)%4),indices);
  parts.push({name,nv,ni:I.length,ncap,uv:false});
}
const data=z.gzipSync(Buffer.concat(blocks),{level:9}).toString('base64');
const result={parts,neckY:204.8,bottom:850,hx:236.9,hz:-.13,baseW:162,mat:'marble',base:[209,202,184],data};
fs.writeFileSync('scans/stargazer.js','// Model after CMA 1993.165. See tools/build-stargazer.cjs.\n(window.SCANS=window.SCANS||{}).stargazer='+JSON.stringify(result)+';\n');
console.log('Stargazer',parts);

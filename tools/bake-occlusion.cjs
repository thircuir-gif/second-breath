'use strict';
// Reproducible vertex ambient occlusion from the game's own scans. No GPU or external models.
// Run once after changing a scan. Position units match the Three.js scene.
const fs=require('node:fs'),z=require('node:zlib'),vm=require('node:vm'),assert=require('node:assert/strict');
const scans={},context={window:{SCANS:scans}}, baked={};
for(const name of fs.readdirSync('scans').sort())if(name.endsWith('.js')&&name!=='occlusion.js')
  vm.runInNewContext(fs.readFileSync('scans/'+name,'utf8'),context);
const SIDE=512, VIEWS=128;
function measure(pos,idx,cap){
 const n=pos.length/3,f=()=>new Float32Array(n),nx=f(),ny=f(),nz=f(),x=f(),y=f(),d=f();
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
 for(let i=0;i<n;i++){
   const a=pos[3*i],b=pos[3*i+1],c=pos[3*i+2];
   x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);z0=Math.min(z0,c);z1=Math.max(z1,c);
 }
 const scale=(SIDE-5)/Math.hypot(x1-x0,y1-y0,z1-z0);
 for(let i=0;i<n;i++){
   pos[i*3]=(pos[i*3]-(x0+x1)/2)*scale;
   pos[i*3+1]=(pos[i*3+1]-(y0+y1)/2)*scale;
   pos[i*3+2]=(pos[i*3+2]-(z0+z1)/2)*scale;
 }
 for(let j=0;j<idx.length-cap;j+=3){
   const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3;
   const ax=pos[b]-pos[a],ay=pos[b+1]-pos[a+1],az=pos[b+2]-pos[a+2];
   const bx=pos[c]-pos[a],by=pos[c+1]-pos[a+1],bz=pos[c+2]-pos[a+2];
   for(let h=j;h<j+3;h++){
     const i=idx[h];nx[i]+=ay*bz-az*by;ny[i]+=az*bx-ax*bz;nz[i]+=ax*by-ay*bx;
   }
 }
 for(let i=0;i<n;i++){
   let k=Math.hypot(nx[i],ny[i],nz[i])||1;nx[i]/=k;ny[i]/=k;nz[i]/=k;
 }
 const depth=new Float32Array(SIDE*SIDE),front=f(),back=f(),wf=f(),wb=f();
 for(let step=0;step<VIEWS;step++){
   const az=step*2.399963229728653,co=Math.cos(az),si=Math.sin(az),el=1-2*(step+.5)/VIEWS,ce=Math.sqrt(1-el*el);
   const dx=ce*co,dy=el,dz=ce*si;
   depth.fill(-Infinity);
   for(let i=0;i<n;i++){
     const a=pos[3*i],b=pos[3*i+1],c=pos[3*i+2];
     x[i]=SIDE/2-si*a+co*c;y[i]=SIDE/2+ce*b-el*(co*a+si*c);d[i]=a*dx+b*dy+c*dz;
   }
   for(let j=0;j<idx.length;j+=3){
     const a=idx[j],b=idx[j+1],c=idx[j+2],xx=x[a],yy=y[a];
     const sx=x[b]-xx,sy=y[b]-yy,tx=x[c]-xx,ty=y[c]-yy,det=sx*ty-sy*tx;
     if(Math.abs(det)<1e-6)continue;
     const minX=Math.ceil(Math.min(xx,x[b],x[c])),maxX=Math.floor(Math.max(xx,x[b],x[c]));
     const minY=Math.ceil(Math.min(yy,y[b],y[c])),maxY=Math.floor(Math.max(yy,y[b],y[c]));
     const du=ty/det,dv=-sy/det,z1=d[b]-d[a],z2=d[c]-d[a];
     for(let Y=minY;Y<=maxY;Y++){
       let u=du*(minX-xx)-tx*(Y-yy)/det,v=dv*(minX-xx)+sx*(Y-yy)/det;
       for(let X=minX;X<=maxX;X++,u+=du,v+=dv){
         if(u<0||v<0||u+v>1)continue;
         const k=Y*SIDE+X,h=d[a]+u*z1+v*z2;
         if(h>depth[k])depth[k]=h;
       }
     }
   }
   // Some two-sided surfaces in the museum scans have reversed winding.
   // Integrate cosine-weighted visibility on both sides and use the more exposed one.
   for(let i=0;i<n;i++){
     const facing=nx[i]*dx+ny[i]*dy+nz[i]*dz,q=Math.abs(facing);
     const gap=depth[Math.round(y[i])*SIDE+Math.round(x[i])]-d[i];
     const blocked=gap*q>1.05?q*Math.min(1,(gap*q-1.05)*.64):0;
     if(facing>0){wf[i]+=q;front[i]+=blocked}else{wb[i]+=q;back[i]+=blocked}
   }
 }
 const occ=f(),sum=f(),cnt=f(),out=Buffer.alloc(n);
 for(let i=0;i<n;i++)occ[i]=Math.min(front[i]/(wf[i]||1),back[i]/(wb[i]||1));
 for(let j=0;j<idx.length-cap;j+=3){
   for(let k=0;k<3;k++){
     const i=idx[j+k];sum[i]+=occ[idx[j+(k+1)%3]]+occ[idx[j+(k+2)%3]];cnt[i]+=2;
   }
 }
 for(let i=0;i<n;i++)out[i]=Math.round(255*(.68*occ[i]+.32*sum[i]/(cnt[i]||1)));
 return out;
}
for(let [id,m] of Object.entries(scans)){
 const raw=z.gunzipSync(Buffer.from(m.data,'base64'));let offset=0;
 const parts=m.parts.map(p=>{
   const pos=Float32Array.from(new Int16Array(raw.buffer,raw.byteOffset+offset,3*p.nv));
   offset=(offset+9*p.nv+(p.uv?4*p.nv:0)+3)&~3;
   const idx=new Uint32Array(raw.buffer,raw.byteOffset+offset,p.ni);offset+=4*p.ni;
   return measure(pos,idx,p.ncap);
 });
 const values=Buffer.concat(parts);
 assert(values.length&&values.some(v=>v>24));
 const order=Buffer.from(values).sort();
 console.log(id,values.length,'median / 90th / 99th percentile',...[.5,.9,.99].map(p=>order[Math.floor(values.length*p)]));
 baked[id]=values.toString('base64');
}
assert.equal(Object.keys(baked).length,16);
fs.writeFileSync('scans/occlusion.js','// Derived from the accompanying scans. See README.md for individual credits and terms.\nwindow.SCAN_OCCLUSION='+JSON.stringify(baked,null,1)+';\n');

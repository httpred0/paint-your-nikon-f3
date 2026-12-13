import {NodeIO} from '@gltf-transform/core';
const doc=await new NodeIO().read(process.argv[2]);
for(const mesh of doc.getRoot().listMeshes()){
 for(const prim of mesh.listPrimitives()){
  const pos=prim.getAttribute('POSITION'),idx=prim.getIndices();const n=pos.getCount();
  const key=new Map(),rep=new Int32Array(n),v=[0,0,0];
  for(let i=0;i<n;i++){pos.getElement(i,v);const k=v.map(x=>Math.round(x*1e5)).join(',');if(!key.has(k))key.set(k,i);rep[i]=key.get(k)}
  const p=new Int32Array(n).map((_,i)=>i);const f=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x};
  const ia=idx.getArray();for(let t=0;t<ia.length;t+=3){const a=f(rep[ia[t]]),b=f(rep[ia[t+1]]),c=f(rep[ia[t+2]]);p[b]=a;p[f(c)]=a}
  const cnt=new Map();for(let t=0;t<ia.length;t+=3){const r=f(rep[ia[t]]);cnt.set(r,(cnt.get(r)||0)+1)}
  const sizes=[...cnt.values()].sort((a,b)=>b-a);
  console.log(mesh.getName(),'tris',ia.length/3,'islands',cnt.size,'top',sizes.slice(0,6).join(','),'tiny(<20)',sizes.filter(s=>s<20).length);
 }}

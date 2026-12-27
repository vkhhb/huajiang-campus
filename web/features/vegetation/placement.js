export function seatTrees(doc,read){
 const grid=new Map(),key=(x,z)=>x*8192+z,roots=[];
 for(const node of doc.nodes){
  const a=node.extensions?.EXT_mesh_gpu_instancing?.attributes;
  if(a&&node.name.includes("簇生枝叶")){
   const p=read(a.TRANSLATION);for(let i=0;i<p.length;i+=3)if(Math.abs(p[i]+41)<1.6&&Math.abs(p[i+2]+643)<1){p[i]+=2.4;p[i+1]-=.16}
  }
  if(!a||!/阔叶树样株|样株 · 池杉|样株 · 苏铁/.test(node.name))continue;
  const p=read(a.TRANSLATION);
  const scale=read(a.SCALE);
  for(let j=0;j<p.length;j+=3){
   const x=p[j],y=p[j+1],z=p[j+2],k=key(Math.floor(x/6),Math.floor(z/6));
   const item={x,y,z,p,j,scale,surface:-Infinity,ground:-Infinity};
   roots.push(item);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(item)
  }
 }
 for(const node of doc.nodes){
  if(!/^(山体与校园绿地|校内景观|道路与人行道|道路两侧 · 人行道与路缘石|环湖步道|湖岸渐坡|图书馆 · 双侧连续草坡|十一教内院 · 草)/.test(node.name))continue;
  for(const m of doc.meshes[node.mesh].primitives){
   const p=read(m.attributes.POSITION),ix=read(m.indices);
   for(let j=0;j<ix.length;j+=3){
    const a=ix[j]*3,b=ix[j+1]*3,c=ix[j+2]*3;
    const x=p[a],z=p[a+2],u=p[b]-x,v=p[b+2]-z,w=p[c]-x,h=p[c+2]-z,det=u*h-v*w;
    if(Math.abs(det)<.00001)continue;
    const x1=Math.floor(Math.max(x,p[b],p[c])/6),z1=Math.floor(Math.max(z,p[b+2],p[c+2])/6);
    for(let X=Math.floor(Math.min(x,p[b],p[c])/6);X<=x1;X++)for(let Z=Math.floor(Math.min(z,p[b+2],p[c+2])/6);Z<=z1;Z++){
     const hits=grid.get(key(X,Z));if(!hits)continue;
     for(const t of hits){
      const dx=t.x-x,dz=t.z-z,r=(dx*h-dz*w)/det,s=(dz*u-dx*v)/det;
      if(r<-.000001||s<-.000001||r+s>1.000001)continue;
      const y=p[a+1]*(1-r-s)+p[b+1]*r+p[c+1]*s;
      if(y>t.ground)t.ground=y;
      if(y<t.y+1.8&&y>t.surface)t.surface=y
     }
    }
   }
  }
 }
 let corrected=0,missing=0,below=0,restored=0;
 for(const {p,j,y,surface,ground,scale} of roots){
  if(!Number.isFinite(surface)){missing++;continue}
  const g=Number.isFinite(ground)?ground:surface;
  const x=p[j],z=p[j+2],axis=x>282&&x<333&&z>-270&&z<235;
  if(g>y+.2&&(axis||(x>278&&x<357&&z>760&&z<810))){
   // The formal avenue rows along the central axis were planted into raised
   // beds in the source scene. Re-seat them on the current terrain surface.
   p[j+1]=g-.035;restored++;corrected++
  }else if(g>y+.2){
   // The complete terrain height at this x,z is above the tree root. Remove
   // these underground instances instead of letting them show from below.
   below++;scale[j]=scale[j+1]=scale[j+2]=0
  }else if(y>g+.02){p[j+1]=g-.035;corrected++}
 }
 return {trees:roots.length,corrected,missing,below,restored,retained:roots.length-below}
}

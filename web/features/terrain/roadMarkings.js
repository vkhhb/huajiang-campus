import * as T from '../../vendor/three.js';
export function paintRoads30Impl({objects,world,e25ViewDetails},paths){
 const roads=objects['道路与人行道'].geometry,idx=roads.index.array,{position:p,color:c}=roads.attributes;
 const bins=new Map(),key=(x,y)=>Math.floor(x/12)*4096+Math.floor(y/12);
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],d=idx[i+2],red=c.array[a*c.itemSize];
  if(red!==60&&red!==114)continue;
  const x=p.getX(a),y=-p.getZ(a),h=p.getY(a),u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(d)-x,t=-p.getZ(d)-y,det=u*t-v*s;
  if(Math.abs(det)<1e-6)continue;
  const tri=[x,y,u,v,s,t,1/det,h,p.getY(b)-h,p.getY(d)-h];
  for(let m=Math.floor((x+Math.min(0,u,s))/12);m<=Math.floor((x+Math.max(0,u,s))/12);m++)
   for(let n=Math.floor((y+Math.min(0,v,t))/12);n<=Math.floor((y+Math.max(0,v,t))/12);n++){
    const k=m*4096+n;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(tri)
   }
 }
 function level(x,y){
  const tris=bins.get(key(x,y));let best=-Infinity;if(!tris)return best;
  for(const a of tris){
   const dx=x-a[0],dy=y-a[1],u=(dx*a[5]-dy*a[4])*a[6],v=(dy*a[2]-dx*a[3])*a[6];
   if(u>=-.0002&&v>=-.0002&&u+v<=1.0002)best=Math.max(best,a[7]+u*a[8]+v*a[9])
  }
  return best
 }
 const old=objects['车道标线与人行横道'],v=old.geometry.attributes.position;
 const mat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 let aligned=0,maxShift=0;
 for(let j=0;j<v.count;j++){
  const h=level(v.getX(j),-v.getZ(j));
  // Road grading can move the asphalt by metres. The old paint height
  // is unreliable. Only move vertices inside an actual lane triangle.
  if(!Number.isFinite(h))continue;
  maxShift=Math.max(maxShift,Math.abs(h+.022-v.getY(j)));
  v.setY(j,h+.022);aligned++
 }
 v.needsUpdate=true;
 old.geometry.computeVertexNormals();old.geometry.computeBoundingBox();old.geometry.computeBoundingSphere();
 old.traverse(o=>{
  o.geometry.setAttribute('normal',old.geometry.attributes.normal);
  o.material=mat;o.castShadow=false;o.receiveShadow=true;
  if(o!==old){
   // Tile vertices are shared. Expand only the vertical culling bounds.
   const box=o.geometry.boundingBox;
   box.min.y-=maxShift;box.max.y+=maxShift;box.getBoundingSphere(o.geometry.boundingSphere)
  }
 });
 const totals=[0,0],cells=new Map(),colors=[[.91,.89,.82],[.96,.56,.052]];
 for(const [kind,lines] of paths.entries())for(const line of lines){
  let phase=0,prev=null;
  for(let j=1;j<line.length;j++){
   const [x,y]=line[j-1],dx=line[j][0]-x,dy=line[j][1]-y,L=Math.hypot(dx,dy);
   if(L<.001)continue;
   const w=(kind?.088:.079)/L;
   for(let start=0;start<L-1e-6;){
    const dash=phase%7,end=Math.min(L,start+1.45,kind?start+(dash<3?3:7)-dash:Infinity);
    const a=x+dx*start/L,b=y+dy*start/L,d=x+dx*end/L,e=y+dy*end/L;
    const h=level(a,b),k=level(d,e);
    if((!kind||dash<3)&&Number.isFinite(h+k)&&Math.abs(h-k)<.36){
     const id=Math.floor(a/120)*128+Math.floor(b/120);
     if(!cells.has(id))cells.set(id,{p:[],c:[],ix:[]});
     const cell=cells.get(id),n=cell.p.length/3;
     const pair=(x,y,h)=>[x+dy*w,h+.021,-y+dx*w,x-dy*w,h+.021,-y-dx*w];
     const tail=pair(d,e,k);
     cell.p.push(...(prev||pair(a,b,h)),...tail);
     cell.ix.push(n,n+2,n+3,n,n+3,n+1);
     for(let r=0;r<4;r++)cell.c.push(...colors[kind]);
     prev=tail;totals[kind]+=end-start
    }else prev=null;
    phase+=end-start;start=end;
    if(Math.abs(phase%7-3)<1e-6||phase%7>6.999999)phase=Math.round(phase)
   }
  }
 }
 for(const cell of cells.values()){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(cell.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(cell.c,3));g.setIndex(cell.ix);g.computeVertexNormals();
  const o=new T.Mesh(g,mat);o.name='校园车行道 · 边线与分向线';o.receiveShadow=true;world.add(o);
  g.computeBoundingSphere();e25ViewDetails.push({mesh:o,sphere:g.boundingSphere.clone(),surface:true,maxDistance:305})
 }
 world.userData.road30={aligned,metres:totals.map(Math.round),tiles:cells.size}
}

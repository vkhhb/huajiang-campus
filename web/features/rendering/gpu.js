import * as T from '../../vendor/three.js';

// A single element buffer serves the aerial mesh and all walk-mode tiles.
// Tile ranges remain aligned to whole triangles for picking and shadows.
export function tileIndex(mesh){
 const g=mesh.geometry,idx=g.index,ix=idx.array,p=g.attributes.position.array;
 if(!ix.length||g.groups.length||g.drawRange.start||g.drawRange.count<ix.length)return [];
 const cells=new Map(),key=i=>Math.floor(p[i*3]/112)*128+Math.floor(p[i*3+2]/112);
 for(let i=0;i<ix.length;i+=3){
  const k=key(ix[i]);let cell=cells.get(k);
  if(!cell)cells.set(k,cell={count:0,box:new T.Box3()});
  cell.count+=3
 }
 let start=0;
 for(const c of cells.values()){c.start=c.cursor=start;start+=c.count}
 const sorted=new ix.constructor(ix.length),v=new T.Vector3();
 for(let i=0;i<ix.length;i+=3){
  const c=cells.get(key(ix[i]));
  for(let j=i;j<i+3;j++){sorted[c.cursor++]=ix[j];c.box.expandByPoint(v.fromArray(p,ix[j]*3))}
 }
 const shared=new T.BufferAttribute(sorted,1),parts=[];
 g.setIndex(shared);
 for(const {box,start,count} of cells.values()){
  const geo=new T.BufferGeometry();
  geo.attributes={...g.attributes};geo.setIndex(shared);geo.setDrawRange(start,count);
  geo.boundingBox=box;geo.boundingSphere=box.getBoundingSphere(new T.Sphere());
  const chunk=new T.Mesh(geo,mesh.material);chunk.castShadow=mesh.castShadow;chunk.receiveShadow=mesh.receiveShadow;
  chunk.visible=false;chunk.matrixAutoUpdate=false;mesh.add(chunk);parts.push(chunk)
 }
 return parts
}

// Keep only surviving grass transforms. An instance inside the maximum viewing
// radius must be in the camera's grid cell or one of its eight neighbours.
export function compactGrass(item,kept,maxRadius){
 if(!kept||item.parts.length!==1||item.ranges.length!==1)return;
 const p=new Float32Array(kept*3),matrices=new Float32Array(kept*16);
 const counts=new Map(),tiles=[];let i=0;
 for(const tile of item.tiles){
  if(!tile.items.length)continue;
  const ids=new Uint32Array(tile.items.length);
  let j=0;
  for(const at of tile.items){
   ids[j++]=3*i;
   p.set(item.p.subarray(at,at+3),3*i);
   const base=at/3*16;
   matrices.set(item.matrices.subarray(base,base+16),16*i++);
   const k=Math.floor(item.p[at]/maxRadius)*8192+Math.floor(item.p[at+2]/maxRadius);
   counts.set(k,(counts.get(k)||0)+1)
  }
  tile.items=ids;tiles.push(tile)
 }
 let densest=0;
 for(const n of counts.values())densest=Math.max(densest,n);
 const capacity=Math.min(kept,9*densest);
 const o=item.parts[0];
 o.instanceMatrix=new T.InstancedBufferAttribute(new Float32Array(capacity*16),16).setUsage(T.DynamicDrawUsage);
 o.count=0;item.p=p;item.matrices=matrices;item.tiles=tiles
}

export function middleScale(profile){
 return profile.software?1.08:profile.tier===0?1.15:1.3
}

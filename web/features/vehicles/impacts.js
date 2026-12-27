import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function largeHit88Impl({blocks88},f,g,matrix){
 const p=g.attributes.position,idx=g.index.array,start=g.drawRange.start,limit=Math.min(idx.length,start+g.drawRange.count),size=192;
 let blocks=blocks88.get(g);
 if(!blocks){
  blocks=[];
  for(let s=start;s<limit;s+=size){
   const box=new T.Box3();
   for(let k=s;k<Math.min(limit,s+size);k++)box.expandByPoint(f.a.fromBufferAttribute(p,idx[k]));
   blocks.push(box)
  }
  blocks88.set(g,blocks)
 }
 const ray=f.local.copy(f.ray.ray).applyMatrix4(f.inv.copy(matrix).invert());
 const box=f.localBounds.copy(f.swept).applyMatrix4(f.inv);
 let best;
 for(let i=0;i<blocks.length;i++){
  if(!box.intersectsBox(blocks[i])||!ray.intersectsBox(blocks[i]))continue;
  const end=Math.min(limit,start+(i+1)*size);
  for(let k=start+i*size;k+2<end;k+=3){
   const a=f.a.fromBufferAttribute(p,idx[k]),b=f.b.fromBufferAttribute(p,idx[k+1]),c=f.c.fromBufferAttribute(p,idx[k+2]);
   if(!ray.intersectTriangle(a,b,c,false,f.point))continue;
   f.point.applyMatrix4(matrix);
   const distance=f.point.distanceTo(f.ray.ray.origin);
   if(distance>f.ray.far||distance>=best?.distance)continue;
   best={distance,point:f.point.clone(),face:{normal:T.Triangle.getNormal(a,b,c,new V())}}
  }
 }
 if(best)f.hits.push(best)
}

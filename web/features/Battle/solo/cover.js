import * as T from '../../../vendor/three.js';

// Each section has a solid core. Use that same footprint for movement,
// short sight checks and projectile hits. Visual batches can be culled freely.
export function makeCover(scene,site){
 const cells=new Map(),chunks=new Map(),meshes=[],items=[];
 const key=(x,y)=>Math.floor(x/12)*512+Math.floor(y/12);
 let seed=34231;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function section(x,y,h,across,bags){
  const a=bags?1.66:2.21,b=bags?.39:.142,w=across?a:b,d=across?b:a;
  const top=bags?1.27:1.76;
  const q={x,y,h,across,bags,w,d,top,box:new T.Box3(new T.Vector3(x-w,h-.17,-y-d),new T.Vector3(x+w,h+top,-y+d))};
  items.push(q);
  for(let i=Math.floor((x-w-1)/12);i<=Math.floor((x+w+1)/12);i++)
   for(let j=Math.floor((y-d-1)/12);j<=Math.floor((y+d+1)/12);j++){
    const id=i*512+j;
    if(!cells.has(id))cells.set(id,[]);
    cells.get(id).push(q)
   }
  const id=Math.floor(x/150)*100+Math.floor(y/150);
  if(!chunks.has(id))chunks.set(id,[]);
  chunks.get(id).push(q)
 }
 for(let X=-855;X<825;X+=31)for(let Y=-805;Y<867;Y+=31){
  for(let n=0;n<2;n++){
   const x=X+(rand()-.5)*19,y=Y+(rand()-.5)*19;
   const across=rand()<.5,bags=rand()<.56;
   const h=site(x,y,across);
   if(!Number.isFinite(h))continue;
   section(x,y,h,across,bags);break
  }
 }
 const timber=new T.BoxGeometry(),sack=new T.BoxGeometry(1,1,1,4,2,3);
 const p=sack.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  p.setXYZ(i,x*(1-.25*y*y-.13*z*z),y*(1.15-.86*x*x-.52*z*z),z*(1-.75*x*x-.41*y*y))
 }
 sack.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({roughness:.91});
 const obj=new T.Object3D(),dye=new T.Color();
 for(const chunk of chunks.values())for(const bags of [false,true]){
  const list=chunk.filter(q=>q.bags===bags);
  if(!list.length)continue;
  const mesh=new T.InstancedMesh(bags?sack:timber,mat,list.length*(bags?20:29));
  mesh.name=bags?'花江突围 · 沙袋':'花江突围 · 木围栏';
  mesh.count=0;mesh.receiveShadow=true;
  for(const q of list){
   function part(x,y,z,w,h,d,color,angle=0){
    obj.position.set(q.x+(q.across?x:z),q.h+y,-q.y+(q.across?z:-x));
    obj.rotation.set(0,q.across?0:Math.PI/2,angle,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix();
    mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,dye.setHex(color))
   }
   if(bags){
    for(let j=0;j<5;j++)for(let i=0;i<4;i++){
     part((i-1.5)*.816+(j%2-.5)*.15,.084+j*.26,(rand()-.5)*.085,.872,.305,.757,
      [0x97885e,0x807650,0x988f6f,0x746b4c][Math.floor(rand()*4)],(rand()-.5)*.074)
    }
   }else{
    for(let i=0;i<18;i++)part((i-8.5)*.24,.79,0,.239,1.9+rand()*.07,.096,
     [0x806044,0x966f50,0x987959,0x775842][Math.floor(rand()*4)]);
    for(const s of [-1,1])for(const side of [-1,1])part(side*1.055,.904,s*.105,2.18,.101,.067,0x74593e,side*.444);
    for(const i of [-1,0,1])part(i*2.13,.86,0,.155,2.06,.259,0x544737);
    for(const s of [-1,1])for(const y of [.39,1.419])part(0,y,s*.087,4.4,.122,.076,0x645039)
   }
  }
  mesh.computeBoundingSphere();scene.add(mesh);meshes.push(mesh)
 }
 function blocked(x,y,r=.32){
  const near=cells.get(key(x,y));
  return near?.some(q=>Math.abs(x-q.x)<q.w+r&&Math.abs(y-q.y)<q.d+r)??false
 }
 const point=new T.Vector3(),normal=new T.Vector3();
 function trace(cast){
  let best;
  for(const q of items){
   const o=cast.ray.origin;
   if(Math.abs(q.x-o.x)>cast.far+3||Math.abs(q.y+o.z)>cast.far+3)continue;
   if(!cast.ray.intersectBox(q.box,point))continue;
   const d=point.distanceTo(o);if(d>cast.far)continue;
   cast.far=d;
   const x=point.x-q.x,z=point.z+q.y;
   if(Math.abs(Math.abs(x)-q.w)<.001)normal.set(Math.sign(x),0,0);
   else if(Math.abs(Math.abs(z)-q.d)<.001)normal.set(0,0,Math.sign(z));
   else normal.set(0,1,0);
   best={point:point.clone(),normal:normal.clone(),cover:true}
  }
  return best
 }
 return {items,blocked,trace,
  indoor(flag){for(const m of meshes)m.visible=!flag},
  dispose(){for(const m of meshes){m.removeFromParent();m.dispose()}timber.dispose();sack.dispose();mat.dispose()}
 }
}

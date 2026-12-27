import * as T from '../../vendor/three.js';
const V=T.Vector3;
const lifetime=100,records=new Map(),active=[],debris=[];
const broken=[],breaches=[];
const detailed=new WeakMap();
export function registerFacadeDetail(obj,geometry){detailed.set(obj,geometry)}
export function hasFacadeDamage(obj){return records.has(obj.geometry)}
let session=false,worn=false;
// Batch restoration uses the original indices, even for overlapping blasts.
export function setDamageSession(enabled,f,solo=false){
 worn=!!solo;
 for(const {g,faces,patch,core} of records.values()){
  for(const [i,face] of faces)g.index.array.set(face.ids,i);
  g.index.needsUpdate=true;
  for(const o of [core,patch]){o.removeFromParent();o.geometry.dispose()}
 }
 for(let j=broken.length-1;j>=0;j--){
  const {o,i,matrix}=broken[j];o.setMatrixAt(i,matrix);o.instanceMatrix.needsUpdate=true
 }
 for(const {batch} of debris)release(batch);
 active.length=broken.length=debris.length=breaches.length=0;records.clear();
 session=enabled;
 if(!f)return;
 if(f.shot){f.shot.model.visible=false;f.shot=null}
 f.tracer.visible=f.tail.visible=f.flash.visible=f.gas.visible=false;
 f.age=10;
 for(const b of f.clouds){
  b.t=Infinity;b.glow.visible=false;
  for(const list of [b.fire,b.smoke,b.sparks])for(const item of list)item.o.visible=false
 }
 for(const mark of f.marks||[]){
  mark.removeFromParent();mark.geometry.dispose();mark.material.dispose()
 }
 f.marks=[];
}
export function opening(x,y,h,r){
 for(const {p,n,axes,size} of breaches){
  const dx=x-p.x,dz=-y-p.z;
  if(dx*dx+dz*dz>7||Math.abs(n.x*dx+n.z*dz)>1.45+r)continue;
  if(axes.every(a=>a.x*dx+a.z*dz+a.y*(h+(a.y>0?1.44:.16)-p.y)<size-r*.68))return true
 }
 return false
}
const building=/楼|公寓|宿舍|馆|食堂|立面|外墙|商铺|商业|玻璃|窗扇|幕墙|教学|学院|中心|岗亭|实验|后街|住宅|礼堂|门窗|窗框|栏杆|阳台/;
export function blastFacade(scene,world,hit){
 if(!session||!hit.object||hit.instanceId!=null)return fracture(scene,hit,true);
 const first=hit.object.userData.damageParent||hit.object;
 if(!first.geometry.attributes.paneID&&!building.test(first.name))return false;
 const p=hit.point,n=hit.normal.clone().normalize();
 const u=new V().crossVectors(n,Math.abs(n.y)>.85?new V(1,0,0):new V(0,1,0)).normalize();
 const v=new V().crossVectors(n,u);
 const axes=Array.from({length:13},(_,j)=>{
  const a=j*2*Math.PI/13;
  return u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a)).multiplyScalar(.95+Math.random()*.1)
 });
 const size=1.7,cut={p:p.clone(),n,size,axes};
 const list=new Set([first]),bounds=new T.Box3();
 world.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.userData.damageParent||!o.geometry.index||!o.geometry.drawRange.count)return;
  if(!o.geometry.attributes.paneID&&!building.test(o.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  if(bounds.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).distanceToPoint(p)<2.6)list.add(o)
 });
 let changed=false;
 for(const obj of list)if(fracture(scene,{object:obj,point:p,normal:n},true,null,cut))changed=true;
 if(changed){
  if(Math.abs(n.y)<.25)breaches.push(cut);
  scatter(scene,p,n,false,1.55)
 }
 return changed
}
export function breakPane(scene,hit){
 const o=hit.object,i=hit.instanceId;
 if(!o?.userData.hallGlass||i==null)return false;
 const matrix=new T.Matrix4();o.getMatrixAt(i,matrix);
 broken.push({o,i,matrix,life:lifetime});
 o.setMatrixAt(i,matrix.clone().scale(new V(.0001,.0001,.0001)));o.instanceMatrix.needsUpdate=true;
 scatter(scene,hit.point,hit.normal,true,1);
 return true
}
// Detailed facades use separate outer panes with a different linear RGB
// palette than the inner shell. Do not classify the light aluminium mullions.
const outerGlass=new Set([0x213a49,0x081119,0x182d3f,0x11212f,0x0e192c,0x162337,
 0x0e1b25,0x101f2d,0x172a39,0x162a40,0x192d3f,0x07111c]);
function glassAt(g,name,i){
 const a=g.attributes;
 if(a.paneID?.getX(i)>0||a.finish?.getX(i)===1||name.includes('玻璃'))return true;
 const c=a.color;
 if(!c||c.array.BYTES_PER_ELEMENT!==1)return false;
 const j=i*c.itemSize;
 return outerGlass.has((c.array[j]<<16)|(c.array[j+1]<<8)|c.array[j+2])
}
const stone=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:1});
const chip=new T.TetrahedronGeometry(1);
const glass=new T.MeshStandardMaterial({color:0xbceaff,roughness:.16,metalness:.24,transparent:true,opacity:.79});
const grit=new T.MeshStandardMaterial({color:0x786858,roughness:.98});

function scatter(scene,p,n,pane,size){
 const batch=new T.InstancedMesh(chip,pane?glass:grit,pane?26:15);
 const parts=[];
 for(let i=0;i<batch.count;i++){
  const o=new T.Object3D(),w=(.025+.075*Math.random())*size;
  o.scale.set(w,pane?w*1.8:w,pane?.009:w*.76);
  const v=new V().randomDirection().multiplyScalar(1+3*Math.random()).addScaledVector(n,2);
  if(v.dot(n)<0)v.reflect(n);
  parts.push({o,v})
 }
 batch.name=pane?'碎玻璃':'水泥碎屑';batch.position.copy(p);batch.frustumCulled=false;batch.visible=false;
 scene.add(batch);debris.push({batch,parts,t:0});
 if(debris.length>12)release(debris.shift().batch)
}
function release(o){o.removeFromParent();o.dispose()}

// Clip a single triangle in world space. Carry barycentric coordinates to
// preserve the exact texture, colour and pane lighting at every new vertex.
function split(poly,axis,limit){
 const inside=[],outside=[];
 let a=poly.at(-1),da=a.p.dot(axis)-limit;
 for(const b of poly){
  const db=b.p.dot(axis)-limit;
  if((da>0)!==(db>0)){
   const k=da/(da-db),v={p:a.p.clone().lerp(b.p,k),w:a.w.clone().lerp(b.w,k)};
   inside.push(v);outside.push(v)
  }
  (db<=0?inside:outside).push(b);
  a=b;da=db
 }
 return [inside,outside]
}
function cut(poly,c,scale,emit){
 const outer=[];
 for(const axis of c.axes){
  const [inner,rest]=split(poly,axis,axis.dot(c.p)+scale*c.r);
  if(rest.length>=3)outer.push(rest);
  if(inner.length<3)return [poly];
  poly=inner
 }
 emit(poly);
 return outer
}
function rebuild(rec){
 const {obj,g,faces,patch,core}=rec;
 const src=g.attributes,attr={},out={},pos=[],color=[];
 const inverse=obj.matrixWorld.clone().invert();
 for(const [key,a] of Object.entries(src))if(a.itemSize<=4){attr[key]=a;out[key]=[]}
 function surface(q,ids){
  for(const [key,a] of Object.entries(attr))for(let i=0;i<a.itemSize;i++){
   out[key].push(q.w.x*a.getComponent(ids[0],i)+q.w.y*a.getComponent(ids[1],i)+q.w.z*a.getComponent(ids[2],i))
  }
 }
 function triangles(poly,fn){
  for(let i=2;i<poly.length;i++){fn(poly[0]);fn(poly[i-1]);fn(poly[i])}
 }
 for(const {ids,points,cuts} of faces.values()){
  let polygons=[points.map((p,i)=>({p,w:new V(+(i===0),+(i===1),+(i===2))}))];
  for(const c of cuts){
   polygons=polygons.flatMap(poly=>cut(poly,c,1,inside=>{
    if(c.through)return;
    if(c.pane){
     // Retain irregular slivers at the rim. Interpolate towards the clipped
     // centroid to keep all points inside their original pane and triangle.
     const center=new V();
     for(const q of inside)center.add(q.w);
     center.divideScalar(inside.length);
     for(let j=0;j<inside.length;j++){
      const a=inside[j],b=inside[(j+1)%inside.length];
      const k=c.axes.findIndex(axis=>Math.abs(axis.dot(a.p)-axis.dot(c.p)-c.r)<.0001&&
       Math.abs(axis.dot(b.p)-axis.dot(c.p)-c.r)<.0001);
      if(k<0||k%4===0)continue;
      const tip=a.w.clone().lerp(b.w,.21+.145*(k%5)).lerp(center,.14+.077*((k*3)%6));
      surface(a,ids);surface(b,ids);surface({w:tip},ids)
     }
     return
    }
    function pit(q){
     const d=q.p.clone().sub(c.p);
     const ratio=Math.max(...c.axes.map(a=>d.dot(a)))/c.r;
     const depth=Math.min(1,Math.max(0,(1-ratio)*1.8));
     const x=q.p.clone().addScaledVector(c.n,-depth*c.r*(worn?.41:.23)).applyMatrix4(inverse);
     pos.push(x.x,x.y,x.z);
     const gray=worn?.013+.37*(1-depth)**3:.024+.15*(1-depth)**2;
     color.push(gray*1.09,gray,gray*.92)
    }
    const ring=cut(inside,c,.52,inner=>triangles(inner,pit));
    for(const part of ring)triangles(part,pit)
   }))
  }
  for(const poly of polygons)triangles(poly,q=>surface(q,ids))
 }
 function swap(mesh,values){
  mesh.geometry.dispose();mesh.geometry=new T.BufferGeometry();
  for(const [key,a] of Object.entries(values))mesh.geometry.setAttribute(key,new T.Float32BufferAttribute(a,attr[key]?.itemSize||3));
  mesh.visible=values.position.length>0;
  if(mesh.visible)mesh.geometry.computeBoundingSphere()
 }
 swap(patch,out);swap(core,{position:pos,color});
 if(pos.length)core.geometry.computeVertexNormals();
 g.index.needsUpdate=true
}
function remove(c){
 const r=c.rec;
 for(const i of c.keys){
  const face=r.faces.get(i);
  face.cuts.delete(c);
  if(!face.cuts.size){r.g.index.array.set(face.ids,i);r.faces.delete(i)}
 }
 if(r.faces.size)rebuild(r);
 else{
  r.g.index.needsUpdate=true;records.delete(r.g);
  for(const m of [r.core,r.patch]){m.removeFromParent();m.geometry.dispose()}
 }
}
function fragment(obj,material,name){
 const mesh=new T.Mesh(new T.BufferGeometry(),material);
 mesh.name=name;mesh.userData.damageParent=obj;mesh.receiveShadow=obj.receiveShadow;mesh.castShadow=obj.castShadow;
 obj.add(mesh);return mesh
}
// Only a small set of intersecting faces is replaced. Never modify shared positions.
export function fracture(scene,hit,explosive,crack,through){
 if(!hit.object)return false;
 if(hit.instanceId!=null){hit.finish="glass";return breakPane(scene,hit)}
 const obj=hit.object.userData.damageParent||hit.object;
 // The reduced mesh shares the attributes but indexes only large triangles.
 // Cut the detailed mesh even if the initial hit came from a distant view.
 const g=detailed.get(obj)||obj.geometry;
 const label=obj.name||obj.parent?.name||'';
 if(!g.index||(!g.attributes.paneID&&!building.test(label)))return false;
 const p=hit.point,n=hit.normal,u=new V().crossVectors(n,Math.abs(n.y)>.85?new V(1,0,0):new V(0,1,0)).normalize();
 const v=new V().crossVectors(n,u),axes=[];
 for(let i=0;i<13;i++){
  const a=i*2*Math.PI/13;
  axes.push(u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a)).multiplyScalar(.95+Math.random()*.13))
 }
 const r=through?through.size:explosive?1.34:.32;
 if(through)axes.splice(0,axes.length,...through.axes,n.clone().multiplyScalar(r/1.44),n.clone().multiplyScalar(-r/1.44));
 
 let rec=records.get(g);
 const ix=g.index.array,attr=g.attributes.position;
 const q=[new V(),new V(),new V()],tri=new T.Triangle(...q),near=new V(),delta=new V(),normal=new V();
 const groups=[[],[]],limit=Math.min(ix.length,g.drawRange.start+g.drawRange.count);
 const mid=p.clone().applyMatrix4(obj.matrixWorld.clone().invert()),test=new T.Sphere(p,through?2.6:r+.18).applyMatrix4(obj.matrixWorld.clone().invert());
 const rad=test.radius;
 for(let i=g.drawRange.start;i<limit;i+=3){
  const prev=rec?.faces.get(i),a=prev?.ids[0]??ix[i],b=prev?.ids[1]??ix[i+1],d=prev?.ids[2]??ix[i+2];
  if(a===b||a===d||b===d)continue;
  q[0].fromBufferAttribute(attr,a);q[1].fromBufferAttribute(attr,b);q[2].fromBufferAttribute(attr,d);
  if(Math.min(q[0].x,q[1].x,q[2].x)>mid.x+rad||Math.max(q[0].x,q[1].x,q[2].x)<mid.x-rad||
     Math.min(q[0].z,q[1].z,q[2].z)>mid.z+rad||Math.max(q[0].z,q[1].z,q[2].z)<mid.z-rad||
     Math.min(q[0].y,q[1].y,q[2].y)>mid.y+rad||Math.max(q[0].y,q[1].y,q[2].y)<mid.y-rad)continue;
  const isGlass=glassAt(g,label,a);
  // Skip horizontal paving, roofs and floor slabs for small surface hits.
  if(!explosive&&!isGlass&&Math.abs(n.y)>.78)continue;
  for(const w of q)w.applyMatrix4(obj.matrixWorld);
  tri.getNormal(normal);
  if(!through&&Math.abs(normal.dot(n))<.96)continue;
  if(through&&Math.abs(n.y)<.25&&Math.abs(normal.y)>.95&&q[0].y<p.y-.58)continue;
  tri.closestPointToPoint(p,near);delta.subVectors(near,p);
  if(!explosive&&!isGlass&&(Math.abs(delta.dot(n))>.025||delta.lengthSq()>.012))continue;
  if(through?delta.lengthSq()>6.76:Math.abs(delta.dot(n))>(explosive?.24:.15)||delta.lengthSq()>(r*1.12)**2)continue;
  groups[+isGlass].push({i,ids:[a,b,d],points:q.map(w=>w.clone())})
 }
 if(!groups[0].length&&!groups[1].length)return false;
 obj.geometry=g;
 // A pane and its backing wall may be millimetres apart. Keep the
 // two responses separate and preserve the backing behind broken glass.
 hit.finish=groups[1].length?'glass':'wall';
 if(!explosive&&groups[1].length)groups[0].length=0;
 if(!explosive&&(worn||groups[1].length))crack?.(hit);
 while(!session&&active.length+2>48)remove(active.shift());
 rec=records.get(g);
 if(!rec){
  rec={g,obj,faces:new Map(),patch:fragment(obj,obj.material,'破损边缘'),core:fragment(obj,stone,'剥落凹面')};
  records.set(g,rec)
 }
 for(let k=0;k<2;k++){
  if(!groups[k].length)continue;
  const c={rec,through:!!through,p:p.clone(),n:n.clone(),axes,r:!k&&!explosive?(hit.heavy?.097:.057)*(worn?1.72:1):r,pane:!!k,keys:[],life:!explosive&&!k?48:lifetime};
  for(const {i,ids,points} of groups[k]){
   const face=rec.faces.get(i)||{ids,points,cuts:new Set()};
   if(!session&&face.cuts.size>=5)continue;
   if(!explosive&&[...face.cuts].some(old=>old.p.distanceToSquared(p)<.0012))continue;
   if(session&&[...face.cuts].some(old=>old.through===!!through&&old.p.distanceToSquared(p)<.0025))continue;
   face.cuts.add(c);rec.faces.set(i,face);c.keys.push(i);
   ix[i+1]=ix[i+2]=ix[i]
  }
  if(c.keys.length)active.push(c)
 }
 rebuild(rec);
 if(!through)scatter(scene,p,n,groups[1].length>0,explosive?1.55:groups[1].length?1:.31);
 return true
}
export function tickSurfaces(dt){
 for(let j=broken.length-1;j>=0;j--){
  const item=broken[j],o=item.o;
  if(!session&&(!o.parent||(item.life-=dt)<=0)){
   if(o.parent){o.setMatrixAt(item.i,item.matrix);o.instanceMatrix.needsUpdate=true}
   broken.splice(j,1)
  }
 }
 for(let i=active.length-1;i>=0;i--)if(!session&&(active[i].life-=dt)<=0)remove(active.splice(i,1)[0]);
 for(const {obj,g,patch,core} of records.values()){
  patch.material=obj.material;
  patch.layers.mask=core.layers.mask=obj.geometry===g?obj.layers.mask:0
 }
 for(let i=debris.length-1;i>=0;i--){
  const b=debris[i],t=b.t+=dt;
  if(t>=1.4){release(b.batch);debris.splice(i,1);continue}
  b.batch.visible=true;
  b.parts.forEach(({o,v},j)=>{
   o.position.copy(v).multiplyScalar(t);o.position.y-=5.6*t*t;
   o.rotation.set(t*(3+j%7),j+t*6,t*5);o.updateMatrix();b.batch.setMatrixAt(j,o.matrix)
  });
  b.batch.instanceMatrix.needsUpdate=true
 }
}

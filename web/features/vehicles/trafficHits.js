import * as T from '../../vendor/three.js';
const V=T.Vector3;
const ray=new T.Ray(),box=new T.Box3(),pt=new V();
// Intersect active traffic in vehicle-local coordinates; never use last frame's nearby-only list.
export function hitTraffic(cast,each){
 let hit;
 each((a,person)=>{
  const h=a.enemy?a.height:person?(a.fall&&!a.fall.flinch&&a.fall.t>.45?.52:1.42):a.shuttle?2.35:1.56;
  const w=person?.235:a.scooter?.34:a.halfWidth,l=person?.22:a.halfLength;
  const X=cast.ray.origin.x-a.x,Z=cast.ray.origin.z+a.y,D=cast.ray.direction;
  if(Math.abs(X)>cast.far+4||Math.abs(Z)>cast.far+4)return;
  const yaw=person?0:a.angle,s=Math.sin(yaw),c=Math.cos(yaw);
  ray.origin.set(c*X+s*Z,cast.ray.origin.y-a.h,c*Z-s*X);
  ray.direction.set(c*D.x+s*D.z,D.y,c*D.z-s*D.x);
  box.min.set(-w,0,-l);box.max.set(w,h,l);
  if(!ray.intersectBox(box,pt))return;
  const d=pt.distanceTo(ray.origin);
  if(d>cast.far)return;
  cast.far=d;hit={actor:a,point:cast.ray.at(d,new V()),normal:D.clone().negate()}
 });
 return hit
}

function soot(){
 const c=document.createElement('canvas');c.width=c.height=192;
 const ctx=c.getContext('2d'),im=ctx.createImageData(192,192);
 for(let i=0;i<192*192;i++){
  const x=i%192-96,y=(i/192|0)-96,a=Math.atan2(y,x);
  const r=Math.hypot(x,y)/(79+7*Math.cos(a*9)+5*Math.sin(a*17));
  im.data[i*4+3]=255*Math.min(1,Math.max(0,1-r)**1.25*(1+Math.random()*.8))
 }
 ctx.putImageData(im,0,0);return new T.CanvasTexture(c)
}
function cracks(plaster=false){
 const c=document.createElement('canvas');c.width=c.height=384;
 const ctx=c.getContext('2d');ctx.translate(192,192);
 ctx.strokeStyle='#edfcff';ctx.lineWidth=plaster?3.2:1.6;
 for(let j=0;j<17;j++){
  ctx.rotate(.37);ctx.beginPath();ctx.moveTo(plaster?45:85,0);
  const end=120+Math.random()*64;
  for(let d=plaster?52:93;d<end;d+=10){
   const y=Math.random()*16-8;
   ctx.lineTo(d,y);
   if(Math.random()<.3){ctx.lineTo(d+8,y+13);ctx.lineTo(d+17,y+16);ctx.moveTo(d,y)}
  }
  ctx.stroke()
 }
 return new T.CanvasTexture(c)
}
// Project only onto coplanar faces of the struck mesh. The texture fades out before its boundary.
export function addScorch(f,{point,normal:n,object,finish,heavy},glass=false,persistent=false){
 if(!object||object.isInstancedMesh)return;
 const plaster=glass&&finish==='wall';
 const diameter=plaster?(heavy?1.26:.81):glass?1.36:persistent?6.4:5.2;
 const g=object.geometry,attr=g.attributes.position,ix=g.index;
 const u=new V().crossVectors(Math.abs(n.y)>.85?new V(1,0,0):f.up,n).normalize(),v=new V().crossVectors(n,u);
 const p=new V(),pos=[],uv=[],verts=[new V(),new V(),new V()];
 const total=ix?.count??attr.count;
 const m=object.matrixWorld,localP=point.clone().applyMatrix4(new T.Matrix4().copy(m).invert());
 const localN=n.clone().applyMatrix3(new T.Matrix3().setFromMatrix4(m).transpose());
 outer:for(let i=0;i<total;i+=3){
  for(let j=0;j<3;j++){
   p.fromBufferAttribute(attr,ix?ix.getX(i+j):i+j).sub(localP);
   if(Math.abs(p.dot(localN))>.018)continue outer;
   p.add(localP).applyMatrix4(m).sub(point);
   verts[j].set(u.dot(p),v.dot(p),0)
  }
  if(verts.every(q=>q.x>diameter/2)||verts.every(q=>q.x< -diameter/2)||verts.every(q=>q.y>diameter/2)||verts.every(q=>q.y< -diameter/2))continue;
  for(const q of verts){pos.push(q.x,q.y,0);uv.push(.5+q.x/diameter,.5+q.y/diameter)}
 }
 if(!pos.length)return;
 const marks=f.marks??=[];
 let o=marks.find(m=>!m.visible);
 if(!o&&plaster&&marks.length>=64)o=marks.find(m=>m.name==='墙面剥裂');
 if(!persistent&&!o&&marks.length>=36)o=marks.reduce((a,b)=>a.life<b.life?a:b);
 if(!o){
  o=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0x281913,map:f.soot??=soot(),transparent:true,
   depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:T.DoubleSide}));
  o.name='临时烟熏痕';marks.push(o);f.root.add(o)
 }
 o.name=plaster?'墙面剥裂':glass?'窗玻璃裂纹':'临时烟熏痕';
 o.material.map=plaster?(f.chips??=cracks(true)):glass?(f.cracks??=cracks()):f.soot;
 o.material.color.setHex(plaster?0x332922:glass?0xd9f5ff:0x281913);
 o.geometry.dispose();o.geometry=new T.BufferGeometry();
 o.geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 o.position.copy(point).addScaledVector(n,.009);
 o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u,v,n));
 o.life=glass?100:105;o.visible=true;o.material.opacity=.93
}
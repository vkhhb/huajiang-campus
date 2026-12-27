import * as T from '../../../vendor/three.js';

// East/north metres. Local -Z is the nose, and +Y is up.
function part(parent,shape,color,x=0,y=0,z=0){
 const mesh=new T.Mesh(shape,new T.MeshStandardMaterial({color,roughness:.68,side:T.DoubleSide}));
 mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
function transport(){
 const root=new T.Group(),props=[];
 const slate=0x486672,light=0x89a5a9,dark=0x1d3948,gold=0xffac2f;
 function shell(parent,color,x,y,profile){
  const geo=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),20);
  part(parent,geo,color,x,y).rotation.x=Math.PI/2
 }
 function panel(color,side,y,outline,thickness){
  const path=new T.Shape(outline.map(([x,z])=>new T.Vector2(x*side,-z)));
  const wing=new T.ExtrudeGeometry(path,{depth:thickness,bevelEnabled:false});
  part(root,wing,color,0,y).rotation.x=-Math.PI/2
 }
 shell(root,slate,0,0,[[0,-7],[.63,-6.85],[1.05,-6.32],[1.28,-5.35],[1.3,2.6],[1.12,3.9],[.42,6.45],[.22,7],[0,7]]);
 shell(root,gold,0,0,[[1.315,1.7],[1.315,2.13]]);
 const glass=part(root,new T.SphereGeometry(1,16,10),dark,0,.78,-5.36);
 glass.scale.set(1.04,.66,1.35);
 for(const side of [-1,1]){
  panel(light,side,.55,[[.84,-2.45],[8.25,-.88],[8.5,.22],[.8,1.02]],.24);
  panel(gold,side,.54,[[7.38,-1.08],[8.34,-.9],[8.55,.24],[7.64,.33]],.28);
  panel(slate,side,.81,[[1,.2],[7.2,-.12],[7.25,.34],[1,.95]],.035);
  for(let i=0;i<7;i++)part(root,new T.BoxGeometry(.09,.26,.39),dark,side*1.25,.27,-4.25+i*.81);
  const x=side*3.32;
  shell(root,dark,x,.17,[[0,-2.96],[.44,-2.92],[.64,-2.55],[.6,.31],[.28,1.08],[0,1.08]]);
  shell(root,gold,x,.17,[[.62,-2.63],[.65,-2.46]]);
  const hub=new T.Group();hub.position.set(x,.17,-3.05);root.add(hub);props.push(hub);
  for(let i=0;i<3;i++){
   const blade=part(hub,new T.BoxGeometry(.145,2.94,.062),0x27373e);
   blade.rotation.z=i*Math.PI/3
  }
  part(hub,new T.SphereGeometry(.28,12,8),light);
  panel(light,side,.38,[[0,4.65],[3.38,5.99],[3.4,6.85],[0,6.15]],.2);
  const fin=new T.Shape([new T.Vector2(4.13,0),new T.Vector2(5.66,2.62),new T.Vector2(6.58,2.62),new T.Vector2(6.35,0)]);
  const tail=part(root,new T.ExtrudeGeometry(fin,{depth:.14,bevelEnabled:false}),slate,side*2.07,.48,0);
  tail.rotation.y=-Math.PI/2;
  part(root,new T.BoxGeometry(.18,.22,1.04),gold,side*2,2.99,6.12)
 }
 return {root,props}
}
function canopy(){
 const group=new T.Group();
 const lines=[];
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6;
  const dome=part(group,new T.SphereGeometry(1,3,9,a,Math.PI/6,0,1.28),
   [0xf4ae3c,0xffcf62,0x23505c][i%3],0,4,0);
  dome.scale.set(3.4,1.65,2.25);
  lines.push(Math.cos(a)*3.26,4.47,Math.sin(a)*2.15,Math.sign(Math.cos(a))*.24,1.1,0)
 }
 group.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(lines,3)),
  new T.LineBasicMaterial({color:0x34393b})));
 return group
}
export function makeFlight(scene){
 const plane=transport(),chute=canopy(),cargo=chute.clone();
 cargo.scale.setScalar(.74);scene.add(chute,cargo,plane.root);
 return {
  draw(f,p,drop){
   cargo.visible=!!drop;
   if(drop)cargo.position.set(drop.x,drop.h,-drop.y);
   chute.visible=f.phase==='chute';
   if(chute.visible){
    const k=Math.min(1,(f.time-f.opened)/.56);
    chute.position.set(f.x,f.h,-f.y);
    chute.scale.set(.09+.91*(1-(1-k)**3),.7+.3*k,.1+.9*k);
    chute.rotation.set(Math.sin(f.time*2)*.024,-p.angle,.044*Math.sin(f.time*1.8),'YXZ')
   }
   const elapsed=f.departure?f.time-f.departure.time:0;
   plane.root.visible=f.phase==='plane'||f.phase!=='ground'&&elapsed<5;
   if(!plane.root.visible)return;
   const at=f.departure||f;
   plane.root.position.set(at.x+Math.sin(f.angle)*elapsed*31,at.h,-at.y-Math.cos(f.angle)*elapsed*31);
   plane.root.rotation.y=-f.angle;
   for(const prop of plane.props)prop.rotation.z=f.time*24
  },
  dispose(){
   scene.remove(chute,cargo,plane.root);
   for(const root of [chute,plane.root])root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
  }
 }
}

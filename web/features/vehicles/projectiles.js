import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function makeRange88Impl({scene,effectMap88},){
 const root=new T.Group();root.name='演习弹与命中特效';scene.add(root);
 const mist=effectMap88(true),glow=effectMap88(false);
 function sprite(map,hot=false){
  const m=new T.SpriteMaterial({map,transparent:true,depthWrite:false,
   blending:hot?T.AdditiveBlending:T.NormalBlending,toneMapped:false});
  const o=new T.Sprite(m);o.renderOrder=hot?9:7;root.add(o);o.visible=false;return o
 }
 function streak(color){
  const m=new T.MeshBasicMaterial({color,depthWrite:false,toneMapped:false,transparent:true,blending:T.AdditiveBlending});
  const o=new T.Mesh(new T.CylinderGeometry(.12,.5,1,5),m);
  o.visible=false;o.renderOrder=10;root.add(o);return o
 }
 const shell=new T.Group();root.add(shell);shell.visible=false;
 function shellPart(g,tint,y){
  const o=new T.Mesh(g,new T.MeshStandardMaterial({color:tint,metalness:.58,roughness:.45}));
  shell.add(o);o.position.y=y
 }
 shellPart(new T.CylinderGeometry(.081,.082,.29,12),0x545149,-.005);
 shellPart(new T.ConeGeometry(.081,.16,12),0xb2a27a,.22);
 shellPart(new T.CylinderGeometry(.087,.087,.046,12),0xc2893d,-.118);
 const clouds=Array.from({length:5},()=>({
  t:Infinity,point:new V(),normal:new V(),glow:sprite(glow,true),
  smoke:Array.from({length:9},()=>({o:sprite(mist),v:new V()})),
  fire:Array.from({length:7},()=>({o:sprite(mist,true),v:new V()})),
  sparks:Array.from({length:20},()=>({o:streak(0xffbe53),v:new V()}))
 }));
 const missile=new T.Group(),grenade=new T.Mesh(new T.SphereGeometry(.112,10,8),new T.MeshStandardMaterial({color:0x51623f}));
 root.add(missile,grenade);missile.visible=grenade.visible=false;
 function section(g,c,y,roll=0){
  const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:.42,roughness:.42}));
  o.position.y=y;o.rotation.y=roll;missile.add(o)
 }
 section(new T.CylinderGeometry(.11,.11,1.2,12),0xc3ced0,-.12);
 section(new T.ConeGeometry(.11,.24,12),0x364857,.6);
 section(new T.CylinderGeometry(.114,.114,.095,12),0xff9634,.34);
 for(const r of [0,Math.PI/2])section(new T.BoxGeometry(.51,.29,.03),0x607886,-.53,r);
 return {root,shell,missile,grenade,clouds,next:0,tail:streak(0xff8a2e),tracer:sprite(glow,true),
  flash:sprite(glow,true),gas:sprite(mist),shot:null,age:Infinity,up:new V(0,1,0),
  temp:new V(),delta:new V(),normal:new V(),normalMatrix:new T.Matrix3(),
  a:new V(),b:new V(),c:new V(),point:new V(),local:new T.Ray(),inv:new T.Matrix4(),localBounds:new T.Box3(),
  ray:new T.Raycaster(),hits:[],bounds:new T.Box3(),swept:new T.Box3(),
  surface:new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide}))}
}

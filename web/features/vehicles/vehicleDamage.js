import * as T from '../../vendor/three.js';
import {effectMap88} from './particles.js?v=03deb9174590';

const damage=new Map();
let flameMap,smokeMap;
function flames(scene,a){
 flameMap??=effectMap88(false);smokeMap??=effectMap88(true);
 const group=new T.Group();
 group.name='车辆起火';scene.add(group);
 for(let i=0;i<12;i++){
  const fire=i<7;
  const o=new T.Sprite(new T.SpriteMaterial({map:fire?flameMap:smokeMap,transparent:true,
   depthWrite:false,toneMapped:false,blending:fire?T.AdditiveBlending:T.NormalBlending}));
  o.renderOrder=fire?9:7;group.add(o)
 }
 group.scale.setScalar(a.scooter?.54:1);
 return group
}
function animate(group,a,t){
 group.position.set(a.x,a.h+(a.scooter?.16:.62),-a.y);
 group.rotation.y=-a.angle;
 group.children.forEach((o,i)=>{
  const fire=i<7,u=(i*.38197+t*(fire?1.76:.49))%1;
  const fade=T.MathUtils.smoothstep(t,fire?8:11,fire?11:14);
  o.position.set(.48*Math.sin(i*5)+.37*u*u,(fire?1.64:4.6)*u,.91*Math.cos(i*4)+u*.42);
  const s=fire?1.69-.92*u:1.16+u*2.4;
  o.scale.set(s,fire?s*1.58:s,1);
  const m=o.material;
  if(fire)m.color.setRGB(1,.08+.62*(1-u)**3,.006);else m.color.setScalar(.045+.112*u);
  m.opacity=(1-fade)*(fire?1.4:.71)*(1-u**2)*Math.min(1,u*8);
  o.visible=m.opacity>.01
 })
}
// One reusable point cloud per active impact. Sparks originate at the
// contacted panel, while the light smoke follows the moving vehicle.
function strikeFX(scene,s){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(27),3));
 const m=new T.PointsMaterial({color:0xffcb70,size:.055,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const points=new T.Points(g,m);scene.add(points);points.frustumCulled=false;s.sparks=points
}
function clearFX(s){
 if(s.sparks){s.sparks.removeFromParent();s.sparks.geometry.dispose();s.sparks.material.dispose()}
 if(s.haze){s.haze.removeFromParent();s.haze.material.dispose()}
}
function tickFX(scene,a,s){
 if(s.hit&&s.age<.26){
  if(!s.sparks)strikeFX(scene,s);
  const t=s.age,o=s.sparks,attr=o.geometry.attributes.position;
  o.visible=true;o.position.copy(s.hit);
  for(let i=0;i<9;i++){
   const u=i*2.4;
   attr.setXYZ(i,Math.sin(u)*t*1.6,(i%4*.72-5*t)*t,Math.cos(u)*t*1.6)
  }
  attr.needsUpdate=true;o.material.opacity=1-t/.26
 }else if(s.sparks)s.sparks.visible=false;
 if(!a.burning&&s.points>=(a.scooter?25:48)&&s.age<6){
  if(!s.haze){
   smokeMap??=effectMap88(true);
   s.haze=new T.Sprite(new T.SpriteMaterial({map:smokeMap,color:0x72767a,transparent:true,depthWrite:false}));
   scene.add(s.haze)
  }
  const k=s.age%1.32,o=s.haze,d=a.scooter?.25:1.42;
  o.visible=true;o.position.set(a.x+d*Math.sin(a.angle)+k*.32,a.h+(a.scooter?.48:.88)+k,-a.y-d*Math.cos(a.angle));
  o.scale.setScalar(.32+k*.98);o.material.opacity=.6*Math.sin(k*Math.PI/1.32)*(1-s.age/6)
 }else if(s.haze)s.haze.visible=false
}
export function hurtVehicle(a,amount,hit=null){
 if(!(a.car||a.scooter)||a.shuttle||a.custom77||a.burning||!(amount>0))return false;
 const state=damage.get(a)||{points:0,age:0};
 damage.set(a,state);state.hit=hit?.clone();state.age=0;state.points+=amount;
 if(state.points<(a.scooter?46:100))return false;
 a.burning=true;
 return true
}
export function tickVehicles(dt,scene,explode){
 // Queue secondary effects until after iteration so a chain reaction never
 // recurses into the current raycast or resets a projectile in flight.
 const queue=[];
 for(const [a,s] of damage){
  s.age+=dt;tickFX(scene,a,s);
  if(!a.burning){
   if(s.age>35){clearFX(s);damage.delete(a)}
   continue
  }
  if(!s.fx){
   s.fx=flames(scene,a);queue.push(a)
  }
  if(s.age<14)animate(s.fx,a,s.age);
  else{
   s.fx.removeFromParent();for(const o of s.fx.children)o.material.dispose();
   a.burning=false;clearFX(s);damage.delete(a)
  }
 }
 for(const a of queue)explode(a)
}

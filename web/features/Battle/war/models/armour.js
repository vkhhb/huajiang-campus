// Clone only the scene graph. The player's garage owns geometry and materials.
export function makeArmour(vehicle,kind){
 const source=vehicle(kind),root=source.root.clone();
 const lookup=new Map();
 function pair(a,b){
  lookup.set(a,b);a.children.forEach((c,i)=>pair(c,b.children[i]))
 }
 pair(source.root,root);
 const turret=lookup.get(source.turret),barrel=lookup.get(source.barrel);
 const wheels=source.wheels.map(w=>lookup.get(w));
 root.scale.setScalar(.83);
 root.traverse(o=>{if(o.isMesh)o.castShadow=false});
 if(barrel)barrel.rotation.x=0;
 return {root,move(a){
  root.position.set(a.x,a.h,-a.y);root.rotation.set(0,-a.angle,0);
  if(turret)turret.rotation.y=a.angle-(a.bearing??a.angle);
  for(const wheel of wheels)wheel.rotation.x=(a.stride||0)*.55
 }}
}
export function drawArmour(a,time,eye,box){
 const mark=a.friendly?0x3affdd:eye;
 box(a,0,2.25,0,.55,.11,.16,mark);
 for(const s of [-1,1])box(a,s*1.19,1.04,0,.055,.18,1.46,mark)
}
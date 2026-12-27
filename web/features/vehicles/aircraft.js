import * as T from '../../vendor/three.js';

// Local axes match the garage. Each rack also defines the launch position.
export function racks(root,piece,rod,fighter=false){
 const x=fighter?2.45:1.94,y=fighter?1.02:.79,z=fighter?.66:-.56;
 for(const s of [-1,1]){
  const X=x*s;
  if(!fighter){
   piece(root,'box',0x526456,1.48*s,1.23,-.21,1.69,.16,.82).rotation.y=-s*.1;
   rod(root,0x19232b,.43,[s*1.35,.84,-.97],[s*1.35,.84,.46]);
   for(let i=0;i<6;i++)piece(root,'tube',0x748089,s*1.35+.13*Math.cos(i*1.047),.84+.13*Math.sin(i*1.047),-.98,.076,.05,.076,0,Math.PI/2);
   piece(root,'box',0x414d54,s*1.35,1.1,-.27,.22,.22,.51);
  }
  piece(root,'box',0x414d54,X,y+.22,z,.13,.32,.65);
  rod(root,0xb8c4c9,.22,[X,y,z-.7],[X,y,z+.76]);
  piece(root,'ball',0x19232b,X,y,z-.69,.22,.22,.48);
  rod(root,0xff9634,.23,[X,y,z-.51],[X,y,z-.4]);
  for(const roll of [0,Math.PI/2])piece(root,'box',0x607886,X,y,z+.57,.5,.035,.29,roll);
 }
 return new T.Vector3(x,y,z-.94);
}

export function makeFighter({group,scene,piece,rod,batchFleet78}){
 const root=group(scene),metal=0x748089,trim=0x414d54,dark=0x19232b,body=0x81959f,accent=0x9b432f;
 const box=(c,...args)=>piece(root,'box',c,...args);
 const oval=(c,...args)=>piece(root,'ball',c,...args);
 // Tapered delta panels with separate faces for hard edges.
 function panel(c,points,height,thickness,roll=0){
  const path=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
  const geom=new T.ExtrudeGeometry(path,{depth:thickness,bevelEnabled:false,steps:1});
  geom.setIndex(Array.from({length:geom.attributes.position.count},(_,i)=>i));
  const part=new T.Mesh(geom,new T.MeshStandardMaterial({color:c}));
  part.rotation.set(-Math.PI/2,0,roll,'ZXY');part.position.y=height;root.add(part);
 }
 oval(body,0,1.42,-.1,1.54,1.42,8.15);
 const nose=new T.Mesh(new T.CylinderGeometry(.49,.018,1.97,20),new T.MeshStandardMaterial({color:trim}));
 nose.rotation.x=Math.PI/2;nose.position.set(0,1.44,-4.09);root.add(nose);
 oval(dark,0,1.91,-1.56,1.08,.68,2.82);
 oval(0x22495f,0,2,-1.6,.97,.74,2.52);
 oval(trim,0,2,-1.34,1,.75,.12);
 for(const s of [-1,1]){
  const wing=(c,p,h,t)=>panel(c,p.map(([x,z])=>[s*x,z]),h,t);
  wing(body,[[.32,-2.63],[4.36,1.19],[4.26,1.97],[.39,1.72]],1.32,.17);
  wing(trim,[[1.06,1.25],[4.24,1.79],[4.23,1.95],[1.04,1.68]],1.486,.013);
  wing(accent,[[3.86,.75],[4.34,1.19],[4.24,1.78],[3.78,1.69]],1.49,.018);
  wing(metal,[[.52,2.02],[2.19,3.49],[2.13,4.13],[.44,3.86]],1.37,.11);
  oval(metal,.64*s,1.35,1.05,1.07,1.06,5.42);
  box(trim,.83*s,1.26,-.6,.68,.61,1.94);
  box(dark,.83*s,1.26,-1.59,.58,.49,.05);
  rod(root,trim,.85,[.63*s,1.35,2.26],[.63*s,1.35,3.88]);
  rod(root,dark,.7,[.63*s,1.35,3.89],[.63*s,1.35,3.95]);
  rod(root,0x76e4ea,.51,[.63*s,1.35,3.96],[.63*s,1.35,3.99]);
  const fin=group(root,.74*s,1.59,2.78);fin.rotation.z=-s*.31;
  piece(fin,'box',trim,0,.64,0,.12,1.73,1.19,0,.52);
  piece(fin,'box',accent,0,1.34,.4,.134,.16,1.2,0,.52);
  rod(root,dark,.092,[4.26*s,1.47,.86],[4.26*s,1.47,2.14]);
  oval(s<0?0xb62b15:0x76e4ea,4.26*s,1.48,.89,.12,.12,.19);
 }
 const gear=group(root);
 for(const [x,z] of [[0,-2.27],[-1.06,1.27],[1.06,1.27]]){
  rod(gear,metal,.1,[x,.24,z],[x*.82,1.35,z+.25]);
  piece(gear,'tube',0x22262b,x,.24,z,.48,.21,.48,Math.PI/2);
  piece(gear,'tube',metal,x,.24,z,.24,.22,.24,Math.PI/2);
 }
 const rack=racks(root,piece,rod,true);
 batchFleet78(root,'fighter');root.name='战斗机';root.visible=false;
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});
 return {root,rack,gear,wheels:[],rotors:[],heli:true,fighter:true,custom77:'fighter',car:true,id:776,
  model77:{name:root.name,sx:4.4/.976,sz:5.1/2.23},stride:0};
}
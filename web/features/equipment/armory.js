import * as T from '../../vendor/three.js';

import {guns,firearms,sidearm} from './weapons.js?v=b5b4be346bc5';
export const isRifle=id=>!!guns[id]?.auto;
const longGun=id=>id==='rocket'||!!guns[id]?.power&&!sidearm(id);
export const isGun=id=>longGun(id)||sidearm(id);
export const gunNames={...Object.fromEntries(firearms.map(id=>[id,guns[id].name])),rocket:'火箭筒'};

// Stylised, solid exterior silhouettes in avatar space. Batch all fittings
// by surface finish so each held model costs only a few draw calls.
const V=T.Vector3,axis=new V(0,1,0);
const finishes=[.38,.67,.25].map((roughness,i)=>new T.MeshStandardMaterial({
 vertexColors:true,roughness,metalness:[.59,.035,.31][i]
}));
const assets=new Map();
export function gunModel(id){
 if(assets.has(id))return assets.get(id).clone();
 const root=new T.Group();root.name=gunNames[id];root.userData.gun=id;
 const metal=0x46515c,edge=0x76828a,black=0x18232c,ink=0x0e151b,slate=0x303b44,
  wood=0x9f4927,honey=0xbd6331,steel=0xb9c4ca,brass=0xe4ac62;
 const batches=finishes.map(()=>({p:[],n:[],c:[]}));
 function emit(g,col,finish=0){
  const dst=batches[finish],a=g.attributes,ix=g.index,c=new T.Color(col);
  for(let k=0;k<(ix?.count??a.position.count);k++){
   const i=ix?ix.getX(k):k;
   dst.p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));
   dst.n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));
   dst.c.push(c.r,c.g,c.b)
  }
  g.dispose()
 }
 const box=(c,x,y,z,w,h,l,rot=0,f=0)=>emit(new T.BoxGeometry(w,h,l).rotateX(rot).translate(x,y,z),c,f);
 const pipe=(c,y,z,r,l,x=0,f=0)=>emit(new T.CylinderGeometry(r,r,l,12).rotateX(Math.PI/2).translate(x,y,z),c,f);
 function profile(c,w,coords,f=0,x=0){
  const shape=new T.Shape(coords.map(([z,y])=>new T.Vector2(-z,y)));
  const g=new T.ExtrudeGeometry(shape,{depth:w,bevelThickness:.003,bevelSize:.003,bevelSegments:1});
  emit(g.translate(0,0,-w/2).rotateY(Math.PI/2).translate(x,0,0),c,f)
 }
 const pin=(c,x,y,z,r)=>emit(new T.CylinderGeometry(r,r,.005,10).rotateZ(Math.PI/2).translate(x,y,z),c);
 const spec=guns[id],long=longGun(id),ak=id==='ak',wheel=id==='revolver';
 const grip=wheel?wood:ak?0x603225:0x232c31;
 profile(grip,.064,[[.041,.061],[-.029,.046],[.001,-.102],[.072,-.111],[.078,-.084]],1);
 for(const s of [-1,1]){
  box(wheel?honey:long?slate:0x704129,.034*s,-.036,.027,.009,.112,.057,-.21,1);
  for(let j=0;j<6;j++)box(wheel?wood:black,.04*s,-.071+j*.015,.035-j*.003,.003,.004,.042,-.12);
  pin(brass,.041*s,-.074,.035,.005)
 }
 box(black,0,.011,-.057,.023,.014,.081);
 box(black,0,.038,-.094,.023,.051,.013,.14);
 box(edge,0,.042,-.048,.015,.035,.012,-.31);
 if(id==='rocket'){
  const moss=0x687652;
  pipe(moss,.15,-.11,.104,1.19,0,1);
  for(const z of [-.69,-.51,-.2,.21,.47])pipe(slate,.15,z,.112,.043);
  for(const z of [-.59,.36])pipe(0xf6a630,.15,z,.106,.039);
  pipe(edge,.15,.50,.125,.096);pipe(ink,.15,.55,.103,.006);
  pipe(ink,.15,-.719,.093,.008);
  box(black,0,.01,-.32,.072,.13,.068,.15);
  box(moss,0,.042,.22,.148,.069,.25,0,1);
  box(black,0,.28,-.095,.052,.096,.16);
  pipe(metal,.33,-.104,.043,.243);pipe(0x43cad9,.33,-.228,.035,.01,0,2);
 }else if(spec?.key===7){
  const compact=id==='vector',c=id==='ump'?0x5a644f:compact?0xb89761:slate;
  for(const y of [.052,.142])pipe(black,y,.218,.018,.32);
  box(black,0,.072,.377,.082,.202,.046,0,1);
  box(c,0,.107,-.126,.102,.129,.45,0,1);
  if(compact)profile(c,.095,[[.03,.09],[-.213,.08],[-.237,-.145],[-.103,-.11]],1);
  if(id==='bizon')pipe(black,.018,-.27,.068,.36);
  else box(black,0,compact?-.164:-.067,-.141,.057,compact?.19:.259,.066,id==='mp5'?.18:0,1);
  for(let j=0;j<7;j++)box(ink,0,.105,-.215-j*.02,.108,.085,.008);
  pipe(metal,.12,-.407,.027,.171);
  pipe(black,.12,-.495,id==='ump'?.052:.033,.067);
  box(black,0,.194,-.305,.025,.08,.018);box(metal,0,.19,.013,.079,.055,.031)
 }else if(spec?.key===8){
  const c=id==='s12'?black:wood;
  profile(c,.089,[[.397,.119],[.078,.133],[.029,.067],[.396,-.031]],1);
  box(black,0,.048,.396,.098,.17,.029);
  box(metal,0,.098,-.077,.103,.13,.301);
  pipe(slate,.132,-.527,.032,.719);
  pipe(id==='s686'?slate:black,.067,-.475,.031,id==='s686'?.825:.587);
  box(c,0,.047,-.385,.103,.092,.254,0,1);
  if(id==='s12')box(slate,0,-.026,-.142,.079,.218,.092,.12);
  for(let j=0;j<10;j++)box(id==='s686'?honey:black,0,.053,-.28-j*.021,.11,.085,.007);
  box(brass,0,.173,-.845,.013,.021,.026)
 }else if(id==='m249'||id==='dp'){
  const c=id==='dp'?wood:0x585e45;
  profile(c,.09,[[.4,.137],[.05,.15],[.087,.066],[.399,-.012]],1);
  box(slate,0,.109,-.159,.116,.139,.476);
  if(id==='dp'){
   emit(new T.CylinderGeometry(.189,.19,.058,24).translate(0,.203,-.141),black);
   emit(new T.CylinderGeometry(.069,.07,.012,18).translate(0,.236,-.141),edge)
  }else{
   box(c,0,-.068,-.134,.234,.231,.168,0,1);
   for(let j=0;j<6;j++)pipe(brass,.061-j*.013,-.122,.009,.076,.081+j*.006)
  }
  pipe(black,.134,-.633,.032,.704);pipe(metal,.134,-.981,.046,.088);
  box(c,0,.071,-.432,.111,.095,.214,0,1);
  for(const s of [-1,1])box(slate,s*.055,.037,-.623,.015,.027,.355,-.31);
 }else if(id==='sniper'||id==='kar'||id==='sks'||id==='svd'){
  const sand=id==='kar'?0x995033:id==='sks'?0x735344:id==='svd'?0x444e3c:0xb59566;
  if(spec.key===0)box(black,0,-.049,-.162,.074,.218,.083,.16);
  if(id==='svd')box(ink,0,.099,.269,.097,.07,.168);
  if(id==='kar')pipe(steel,.128,-.042,.021,.192,.065);
  profile(sand,.081,[[.399,.175],[.032,.175],[-.51,.121],[-.53,.061],[.129,.061],[.4,-.009]],1);
  box(black,0,.077,.405,.085,.183,.028);box(slate,0,.177,.258,.09,.039,.22);
  box(black,0,.123,-.132,.081,.083,.412);box(metal,0,.003,-.143,.067,.157,.092);
  pipe(black,.126,-.643,.025,.71);pipe(slate,.126,-.995,.038,.13);
  pipe(metal,.26,-.08,.033,.38);
  for(const z of [.036,-.16])box(black,0,.207,z,.069,.082,.034);
  pipe(black,.26,-.285,.057,.149);pipe(black,.26,.108,.048,.093);
  pipe(0x31a1b5,.26,-.361,.049,.007,0,2);pipe(0x336382,.26,.156,.039,.007,0,2);
  box(metal,0,.303,-.066,.05,.054,.043);
  for(let i=0;i<6;i++)box(slate,0,.097,-.32-i*.033,.088,.025,.014);
 }else if(long){
  // Contrasting butt profiles and handguards.
  if(ak){
   profile(wood,.084,[[.063,.149],[.183,.133],[.386,.126],[.394,-.013],[.311,.003],[.18,.055],[.092,.061]],1);
   box(black,0,.057,.393,.093,.149,.021,-.05);
   for(const s of [-1,1]){
    profile(honey,.004,[[.137,.12],[.342,.101],[.354,.061],[.194,.078]],1,s*.043);
    pin(brass,s*.047,.082,.29,.009)
   }
   profile(black,.068,[[-.108,.067],[-.198,.058],[-.221,-.032],[-.266,-.098],[-.319,-.145],[-.236,-.213],[-.17,-.149],[-.125,-.069]]);
   for(const s of [-1,1])for(let j=0;j<3;j++){
    const z=-.133-.023*j;
    box(metal,s*.036,-.02,z,.006,.122,.009,.26);
    box(metal,s*.036,-.12,z-.057,.006,.121,.009,.69)
   }
   pipe(slate,.143,-.053,.046,.293);
   box(wood,0,.094,-.348,.102,.092,.211,0,1);
   pipe(honey,.155,-.343,.045,.166,0,1);
   pipe(slate,.15,-.484,.019,.137);
   box(black,0,.124,-.55,.052,.081,.038,-.48)
  }else{
   pipe(slate,.116,.225,.037,.286);
   profile(black,.082,[[.146,.157],[.346,.16],[.381,.13],[.38,-.005],[.324,.004],[.215,.077],[.146,.08]],1);
   box(slate,0,.071,.382,.102,.187,.028);
   for(const s of [-1,1]){
    profile(metal,.005,[[.207,.122],[.33,.124],[.332,.056],[.269,.075]],0,.045*s);
    box(ink,s*.05,.103,.28,.004,.016,.077)
   }
   const mag=id==='aug'?.206:-.177;
   box(slate,0,-.047,mag,.075,.226,.097,.165,1);
   if(id==='aug')box(0x657052,0,.105,.156,.105,.157,.408,0,1);
   if(id==='g36')box(metal,0,.242,-.114,.071,.029,.373);
   if(id==='scar')box(0xc7a46b,0,.119,-.207,.106,.101,.608,0,1);
   for(let i=0;i<5;i++)box(black,0,-.125+i*.034,mag-.013+i*.0055,.082,.012,.104,.165,1);
   box(id==='scar'?0xb59965:id==='aug'?0x627156:metal,0,.105,-.376,.103,.108,.32);
   for(let j=0;j<10;j++)for(const s of [-1,1])box(ink,.053*s,.106,-.255-j*.028,.006,.025,.017);
   for(let j=0;j<22;j++)box(slate,0,.175,.068-j*.027,.088,.017,.018);
   box(ink,0,.198,-.056,.066,.042,.136);
   pipe(black,.249,-.054,.056,.165);
   for(const z of [.026,-.134])pipe(metal,.249,z,.062,.025);
   pipe(0x358392,.249,-.148,.047,.004,0,2);
   box(edge,0,.308,-.05,.036,.027,.034)
  }
  profile(slate,.093,[[.102,.156],[-.204,.156],[-.247,.123],[-.222,.04],[-.119,.04],[-.094,.068],[.063,.068],[.102,.081]]);
  for(const s of [-1,1]){
   box(metal,.049*s,.113,-.028,.009,.057,.205);
   box(ink,.055*s,.122,-.073,.005,.021,.109);
   box(edge,.061*s,.124,-.038,.018,.017,.031);
   for(const z of [.061,-.157])pin(edge,.052*s,.09,z,.01)
  }
  pipe(metal,.103,-.565,.023,.264);
  pipe(black,.103,-.704,.034,.095);pipe(edge,.103,-.742,.035,.012);
  pipe(ink,.103,-.753,.022,.005);
  box(black,0,.152,-.623,.029,.103,.035,.18);
  box(edge,0,.202,-.634,.011,.02,.012)
 }else if(wheel){
  profile(metal,.077,[[.087,.026],[.057,.166],[-.144,.166],[-.145,.071],[-.064,.051],[.037,.044]]);
  pipe(steel,.112,-.056,.075,.145);
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4;
   pipe(metal,.112+.069*Math.sin(a),-.07,.012,.093,.069*Math.cos(a))
  }
  pipe(edge,.142,-.235,.037,.212);pipe(ink,.142,-.343,.024,.007);
  box(metal,0,.101,-.231,.055,.042,.193);
  box(black,0,.185,-.312,.017,.029,.034);
  box(edge,0,.156,.085,.031,.057,.021,-.55)
 }else{
  profile(metal,.078,[[.077,.145],[-.231,.145],[-.248,.123],[-.247,.072],[.078,.059]]);
  box(black,0,.07,-.061,.08,.035,.231);
  box(slate,0,.148,.038,.077,.026,.041);
  box(black,0,.151,-.215,.019,.027,.025);
  pipe(ink,.111,-.249,.025,.009);
  for(const s of [-1,1]){
   for(let j=0;j<6;j++)box(black,s*.043,.103,.062-j*.012,.004,.058,.005,-.2);
   box(edge,s*.045,.088,-.053,.01,.012,.061);
   pin(black,s*.045,.074,.016,.008)
  }
  box(slate,0,-.107,.04,.083,.022,.085)
 }
 for(const [i,b] of batches.entries()){
  if(!b.p.length)continue;
  const g=new T.BufferGeometry();
  for(const [k,a] of [['position',b.p],['normal',b.n],['color',b.c]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));
  const mesh=new T.Mesh(g,finishes[i]);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
 }
 assets.set(id,root);
 return root.clone()
}

// Store plain tags on the rig so cloned backpack previews use the same pose.
export function tagArms(arms,frog=false){
 for(const j of arms){
  for(const k of (frog?['upper','lower','hand']:['u','l','hand','elbow','thumb','shoulder'])){
   j[k].userData.armJoint={frog,k,s:j.s}
  }
 }
}
export function previewArms(body,weapon,frog){
 const arms=[{s:-1},{s:1}];
 body.traverse(o=>{
  const tag=o.userData.armJoint;
  if(tag?.frog===frog)arms[+(tag.s>0)][tag.k]=o
 });
 holdGun(weapon,arms,frog,0,0,0)
}
const d=new V(),base=new V(),a=new V(),b=new V(),w=new V(),joint=new V(),dir=new V();
const grip=new T.Quaternion(),inv=new T.Quaternion();
function link(mesh,a,b,frog,pad){
 d.subVectors(b,a);
 mesh.position.lerpVectors(a,b,.5);
 mesh.scale.y=frog?d.length()*.5+pad:d.length();
 mesh.quaternion.setFromUnitVectors(axis,d.normalize())
}
// All poses use the same grip and shoulder anchors in weapon coordinates.
function wrist(v,id,side){
 if(side>0)return v.set(.028,-.024,.018);
 if(sidearm(id))return v.set(-.049,-.036,-.018);
 const key=guns[id]?.key;
 return v.set(-.036,id==='rocket'?-.004:key===7?.039:.031,
  key===7?-.265:key===8?-.363:key===6&&id!=='ak'?-.391:-.332)
}
function rear(v,id,kick){
 return v.set(0,sidearm(id)?-.053:id==='rocket'?-.136:-.079,-(sidearm(id)?.49:.392)+kick*.037)
}
function bend(a,w,s,b,reach){
 dir.subVectors(w,a);
 const len=dir.length();
 dir.normalize();
 joint.set(s*(s===1?.64:.38),-1,.12).addScaledVector(dir,-joint.dot(dir)).normalize();
 return b.lerpVectors(a,w,.49).addScaledVector(joint,Math.sqrt(Math.max(.002,reach*reach-len*len*.25)))
}
export function soldierGun(a){return a.gun||(a.friendly?'rifle':'ak')}
export function soldierHeight(a){return .932-.028*Math.cos(2*a.stride-.14)}
export function soldierFrame(actor,h){
 const id=soldierGun(actor),short=sidearm(id);
 const kick=Math.sin(Math.PI*Math.min(1,Math.max(0,(actor.flash||0)/.19)));
 const angle=(actor.elevation||0)+kick*(short?.104:.045);
 grip.setFromAxisAngle(rightAxis,angle);
 rear(base,id,kick).applyQuaternion(grip);
 base.x+=short?.045:.144;base.y+=h+.504;base.z-=.06;
 return angle
}
const rightAxis=new V(1,0,0);
export function soldierArms(actor,s,h,elbow,hand){
 soldierFrame(actor,h);
 wrist(hand,soldierGun(actor),s).applyQuaternion(grip).add(base);
 a.set(s*.174,h+.478,0);
 bend(a,hand,s,elbow,s>0?.288:.366)
}
export function placeSoldierGun(actor,gun){
 const angle=soldierFrame(actor,soldierHeight(actor)),c=Math.cos(actor.angle),s=Math.sin(actor.angle);
 gun.scale.setScalar(.82);gun.rotation.set(angle,-actor.angle,0,'YXZ');
 gun.position.set(actor.x+.82*(base.x*c-base.z*s),actor.h+.82*base.y,-actor.y+.82*(base.x*s+base.z*c))
}
export function muzzle(v,id){
 const key=guns[id]?.key;
 const length=id==='pistol'?.251:id==='revolver'?.346:key===7?.529:key===8?.888:key===2||key===0?1.06:id==='m249'||id==='dp'?1.025:.755;
 return v.set(0,key===8?.132:key===2||key===0?.126:key===7?.12:sidearm(id)?.121:.103,-length)
}
export function soldierTip(actor,v){
 soldierFrame(actor,soldierHeight(actor));
 return muzzle(v,soldierGun(actor)).applyQuaternion(grip).add(base)
}
export function holdGun(gun,arms,frog,pitch,bearing,shot){
 const long=longGun(gun.userData.gun),body=arms[0].hand.parent;
 const kick=Math.sin(Math.PI*Math.min(1,shot/.22));
 const angle=-pitch+kick*(long?.057:.125);
 gun.rotation.set(angle,-bearing,0,'YXZ');
 inv.copy(body.quaternion).invert();
 grip.multiplyQuaternions(inv,gun.quaternion);
 // Swing around the rear shoulder. Keep a wider clearance for the mascot.
 base.set(frog?.26:long?.147:.045,frog?.85:.506,frog?-.205:-.06);
 rear(d,gun.userData.gun,kick).applyQuaternion(grip);
 base.add(d);
 gun.position.copy(base).applyQuaternion(body.quaternion).add(body.position);
 for(const j of arms){
  const s=j.s;
  if(frog)a.set(.29*s,.813,-.06);
  else a.copy(j.shoulder.position);
  wrist(w,gun.userData.gun,s);
  w.applyQuaternion(grip).add(base);
  // Bend each elbow out and down in a plane orthogonal to the wrist line.
  bend(a,w,s,b,frog?.484:s>0?.289:.37);
  if(frog){
   link(j.upper,a,b,true,.078);link(j.lower,b,w,true,.025)
  }else{
   link(j.u,a,b,false);link(j.l,b,w,false);j.elbow.position.copy(b);
   j.thumb.position.set(-s*.032,.021,-.024).applyQuaternion(grip).add(w)
  }
  j.hand.position.copy(w);j.hand.quaternion.copy(grip);
  if(s<0)j.hand.rotateZ(long?1.13:.42)
 }
}

// First person keeps the near model independent of the hidden third-person rig.
export function viewWeapon(scene,camera,weapon,avatar,shot){
 const id=weapon.userData.gun;
 let model=weaponView.get(id);
 if(!model){
  model=gunModel(id);
  const coat=new T.MeshStandardMaterial({color:0x176582,roughness:.82});
  const glove=new T.MeshStandardMaterial({color:0xf1bc88,roughness:.82});
  const hand=(x,y,z,size,angle)=>{
   const palm=new T.Mesh(new T.SphereGeometry(1,12,8),glove);
   palm.position.set(x,y,z);palm.scale.set(.058,.075,.061);palm.rotation.z=angle;model.add(palm);
   const arm=new T.Mesh(new T.CylinderGeometry(.076,.099,1,10),coat);
   link(arm,new V(x+size*.16,y-.23,z+.35),palm.position,false);model.add(arm)
  };
  for(const s of [1,-1]){
   wrist(w,id,s);hand(w.x,w.y,w.z,s,s>0?0:longGun(id)?1.13:.42)
  }
  model.scale.setScalar(.69);model.traverse(o=>{o.castShadow=false});
  weaponView.set(id,model);scene.add(model)
 }
 model.children.at(-2).material.color.setHex(avatar==='milkfrog'?0x786039:0xf1bc88);
 model.children.at(-1).material.color.setHex(avatar==='milkfrog'?0xf4c65d:0x176582);
 const k=Math.sin(Math.PI*Math.min(1,shot/.22));
 model.position.set(.168,-.216,-.396+.025*k).applyQuaternion(camera.quaternion).add(camera.position);
 model.quaternion.copy(camera.quaternion);model.rotateY(.182);model.rotateX(.109+.054*k);
 model.visible=true;
 return model
}
const weaponView=new Map();

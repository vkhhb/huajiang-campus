import {gunModel,gunNames} from './armory.js?v=50a92ae71d97';
import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function models76Impl({kit76,group,dummy,piece,rod,scene,trimFleet78},){
 const K=kit76;if(K.rig)return;
 const rig=K.rig=group(dummy),obj=K.objects;
 const ink=0x152834,teal=0x128f94,lit=0xadefde,amber=0xffb539,ivory=0xedf3ee;
 const photo=obj.camera=group(rig,0,1.23,-.258);photo.name='校园相机';
 piece(photo,'box',ink,0,0,0,.32,.18,.11);
 piece(photo,'box',ivory,0,.07,0,.32,.043,.114);
 piece(photo,'box',ink,-.122,-.013,-.051,.063,.15,.064);
 piece(photo,'box',ink,.01,.104,0,.093,.042,.075);
 piece(photo,'tube',amber,-.107,.098,0,.039,.016,.039);
 for(const [c,z,w,h] of [[ink,-.09,.151,.074],[ivory,-.129,.145,.012],[ink,-.14,.125,.017],[teal,-.15,.092,.008]])
  piece(photo,'tube',c,.019,-.012,z,w,h,w,0,Math.PI/2);
 for(const side of [-1,1])rod(photo,ink,.012,[side*.144,.057,0],[side*.104,.24,.206]);
 const drone=obj.drone=group(scene);drone.name='遥控四旋翼';
 piece(drone,'box',ivory,0,0,0,.32,.112,.44);piece(drone,'box',ink,0,-.05,-.13,.24,.11,.2);
 piece(drone,'tube',teal,0,-.048,-.244,.088,.046,.088,0,Math.PI/2);
 for(const s of [-1,1])for(const z of [-1,1]){
  const x=s*.365,y=z*.32;
  rod(drone,ink,.058,[0,0,0],[x,.024,y]);
  piece(drone,'tube',z<0?teal:amber,x,.054,y,.083,.1,.083);
  const hub=group(drone,x,.119,y);piece(hub,'box',ink,0,0,0,.41,.012,.034);K.fans.push(hub)
 }
 const jet=obj.jet=group(rig,0,1.24,.31);jet.name='双涡轮喷气包';
 piece(jet,'box',ink,0,0,0,.51,.64,.28);
 for(const s of [-1,1]){
  piece(jet,'tube',ivory,.31*s,0,0,.234,.6,.234);
  piece(jet,'ball',amber,.31*s,.30,0,.228,.16,.228);
  piece(jet,'tube',ink,.31*s,-.296,0,.25,.155,.25);
  piece(jet,'tube',teal,.31*s,-.242,0,.26,.054,.26);
  const flame=piece(jet,'ball',lit,.31*s,-.51,0,.145,.39,.145);
  flame.material=new T.MeshBasicMaterial({color:0x74e4ff});(K.flames??=[]).push(flame)
 }
 trimFleet78('jet',jet);
 const suit=obj.web=group(rig),red=0xd92d3d,blue=0x174db2,seam=0xb9ddff;
 suit.name='风翼 · 红蓝蛛丝滑翔服';
 K.fins=[];
 for(const s of [-1,1]){
  piece(suit,'ball',red,.216*s,1.347,0,.221,.2,.33,-s*.28);
  rod(suit,seam,.039,[s*.19,1.36,-.162],[0,1.13,-.177]);
  rod(suit,seam,.037,[s*.17,1.365,.429],[0,1.17,.429]);
  piece(suit,'box',blue,s*.095,1.223,.338,.193,.49,.134);
  const fin=group(suit,s*.166,1.39,.335);K.fins.push([fin,s]);
  piece(fin,'box',red,0,-.256,0,.103,.55,.135);
  piece(fin,'box',blue,0,-.465,0,.112,.108,.139);
  piece(fin,'box',seam,0,-.388,0,.11,.027,.14);
  piece(suit,'tube',red,s*.184,1.635,.01,.129,.048,.129,Math.PI/2)
 }
 piece(suit,'ball',blue,0,1.65,.014,.388,.386,.399);
 piece(suit,'ball',amber,0,1.668,-.115,.398,.124,.249);
 piece(suit,'box',ink,0,1.67,.206,.24,.091,.048);
 piece(suit,'box',seam,0,1.67,.233,.173,.026,.011);
 piece(suit,'box',red,0,1.825,.028,.088,.04,.209);
 const bat=obj.bat=group(rig);bat.name='木质练习棍';
 rod(bat,ink,.052,[0,-.09,0],[0,.22,0]);rod(bat,0xc5864e,.091,[0,.22,0],[0,1.11,0]);
 for(const y of [.245,.94])piece(bat,'tube',ivory,0,y,0,.095,.045,.095);
 piece(bat,'ball',0x99613b,0,1.11,0,.095,.087,.095);
 const ball=K.ball=group(scene);piece(ball,'ball',amber,0,0,0,.27,.27,.27);
 piece(ball,'tube',ivory,0,0,0,.275,.044,.275);
 K.ballV=new V();ball.visible=false;
 const grenade=obj.grenade=group(rig);
 piece(grenade,'ball',0x556847,0,.052,0,.183,.211,.183);
 piece(grenade,'tube',ink,0,.152,0,.083,.067,.083);
 piece(grenade,'ring',amber,.042,.19,0,.074,.074,.074);
 piece(grenade,'box',ink,.063,.131,0,.034,.154,.046,.54);
 for(const id of Object.keys(gunNames)){
  obj[id]=gunModel(id);rig.add(obj[id])
 }
 const pole=obj.rod=group(rig);
 rod(pole,0x8c562e,.057,[0,-.17,0],[0,.24,0]);rod(pole,ink,.024,[0,.24,0],[0,1.81,0]);
 piece(pole,'tube',amber,0,.09,-.054,.11,.054,.11,1.57);
 piece(pole,'ball',red,0,1.8,0,.057,.057,.057);
 const torch=obj.torch=group(rig);
 piece(torch,'tube',ink,0,0,0,.09,.34,.09,0,Math.PI/2);
 piece(torch,'tube',ivory,0,0,-.178,.121,.06,.121,0,Math.PI/2);
 const lamp=K.lamp=new T.SpotLight(0xfff3d5,0,47,.35,.52,1.34);scene.add(lamp,lamp.target);
 const line=K.line=group(scene);piece(line,'tube',lit,0,0,0,.026,1,.026);line.visible=false;
 const tip=K.tip=piece(scene,'ball',amber,0,0,0,.22,.22,.22);tip.visible=false;
 for(const o of Object.values(obj))o.visible=false
}

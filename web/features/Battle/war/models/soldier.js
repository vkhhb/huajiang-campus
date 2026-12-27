import {soldierArms,soldierTip} from '../../../equipment/armory.js?v=50a92ae71d97';
import {Vector3} from '../../../../vendor/three.js';
const tip=new Vector3();
export const soldier={
 shirt:a=>a.friendly?0x376572:0x785344,
 pose(side,h,t,elbow,hand,a){
   if(a.kind==='soldier'||a.kind==='guard')soldierArms(a,side,h,elbow,hand)
 },
 equipment(a,part,ball,box,h,shirt,near,detail){
  const accent=a.friendly?0x31eed7:0xff572e;
  part(ball,shirt,0,h+.843,-.022,.171,.134,.178);
  part(box,0x23343d,0,h+.797,-.137,.294,.038,.117);
  part(box,0x24313a,0,h+.32,-.126,.377,.29,.112);
  part(box,accent,0,h+.399,-.188,.232,.044,.019);
  part(box,accent,0,h+.836,-.181,.093,.033,.022);
  if(near){
   const web=0x343d36,flap=0x5b614e;
   part(box,web,0,h+.07,0,.395,.067,.276);
   part(box,0x9c916a,0,h+.071,-.15,.094,.052,.029);
   for(const s of [-1,1]){
    part(box,web,s*.133,h+.46,-.135,.065,.184,.057,0,0,-s*.15);
    part(ball,0x252f32,s*.154,h+.765,.003,.038,.071,.064);
    part(ball,shirt,s*.175,h+.765,.003,.021,.054,.046);
    part(box,web,s*.199,h+.09,.021,.067,.119,.153)
   }
   for(let j=-1;j<=1;j++){
    part(box,web,j*.108,h+.256,-.202,.1,.166,.067);
    part(box,flap,j*.108,h+.307,-.237,.092,.057,.017)
   }
   if(detail){
    part(box,0x172526,0,h+.882,-.164,.233,.061,.046);
    for(const s of [-1,1]){
     part(box,0x638c96,s*.061,h+.882,-.19,.095,.042,.012);
     part(box,0x898363,s*.135,h+.486,-.168,.048,.036,.014);
     part(box,0x3b4541,s*.104,h+.411,.24,.032,.28,.055);
     part(box,accent,s*.242,h+.475,-.014,.024,.043,.081);
     part(box,web,s*.115,h+.706,-.085,.023,.148,.023,-.65)
    }
    part(box,web,-.155,h+.476,.156,.067,.11,.09);
    part(box,0x1b262a,-.155,h+.585,.159,.014,.175,.015);
    for(let j=-1;j<=1;j++)part(box,0xb09d70,j*.108,h+.295,-.248,.019,.018,.008)
   }
  }
  const kick=a.burst>.31||a.flash>.13?.047:0;
  if(kick&&!a.healUntil&&a.kind!=='runner'){
   soldierTip(a,tip);part(ball,0xffdc81,tip.x,tip.y,tip.z-.04,.064,.052,.127)
  }
 }
};

// Game balance values. A number selects a family, repeated presses cycle
// only through owned weapons. Slot 5 remains the medical kit.
function gun(name,key,family,cap,time,power,interval,range,kick,zoom,auto=false,pellets=1){
 return {name,key,family,cap,time,power,interval,range,kick,zoom,auto,pellets}
}
export const guns={
 rifle:gun('M416',1,'步枪',30,2.1,36,.14,95,.009,1.65,true),
 scar:gun('SCAR-L',1,'步枪',30,2.2,38,.158,102,.008,1.8,true),
 aug:gun('AUG',1,'步枪',30,2.35,33,.117,94,.007,2,true),
 g36:gun('G36C',1,'步枪',30,1.95,32,.129,88,.008,1.65,true),
 sniper:gun('AWM',2,'狙击枪',5,3.25,88,1.55,260,.052,6),
 kar:gun('Kar98k',2,'狙击枪',5,2.8,74,1.18,220,.042,4),
 pistol:gun('M1911',3,'手枪',12,1.35,24,.32,57,.015,1.5),
 grenade:{name:'手榴弹',key:4,family:'投掷',cap:1,time:.55},
 ak:gun('AK-47',6,'步枪',30,2.45,43,.165,100,.019,1.65,true),
 m249:gun('M249',6,'机枪',75,4.65,35,.119,105,.014,1.65,true),
 dp:gun('DP-28',6,'机枪',47,4.1,42,.179,115,.016,1.8,true),
 mp5:gun('MP5',7,'冲锋枪',30,1.68,24,.093,57,.005,1.5,true),
 ump:gun('UMP45',7,'冲锋枪',25,1.83,29,.115,65,.007,1.6,true),
 vector:gun('Vector',7,'冲锋枪',19,1.49,22,.071,48,.006,1.5,true),
 bizon:gun('PP-19 Bizon',7,'冲锋枪',53,2.38,23,.108,60,.006,1.5,true),
 m870:gun('M870',8,'霰弹枪',5,3.2,15,.88,32,.031,1.4,false,7),
 s686:gun('S686',8,'霰弹枪',2,2.28,16,.29,30,.039,1.4,false,8),
 s12:gun('S12K',8,'霰弹枪',5,2.47,13,.43,28,.027,1.4,false,6),
 revolver:gun('R1895',9,'左轮',7,2.57,49,.54,75,.026,1.65),
 sks:gun('SKS',0,'精确射手步枪',10,2.14,52,.34,160,.022,3),
 svd:gun('SVD',0,'精确射手步枪',10,2.58,60,.48,195,.03,4)
};
export const firearms=Object.keys(guns).filter(id=>id!=='grenade');
export const scoped=id=>guns[id]?.zoom>=3;
export const sidearm=id=>id==='pistol'||id==='revolver';
export function loadSlot(loadout,current,tool){
 if(sidearm(tool))return 2;
 if(tool==='grenade')return 3;
 const present=loadout.indexOf(tool);
 if(present>=0)return present;
 if(!loadout[0])return 0;
 if(!loadout[1])return 1;
 return current===loadout[0]?0:1
}
export function nextOwned(bag,current,key){
 const list=Object.keys(guns).filter(id=>bag[id]&&(key==null||guns[id].key===key));
 return list[(list.indexOf(current)+1)%list.length]
}
export const optics=[1,2,3,4,6,8];
export const opticName=n=>n===1?'红点':n+'×';
export function opticLimit(id){
 const k=guns[id]?.key;
 return k===2||k===0?8:k===1||k===6?6:k===7?3:sidearm(id)||k===8?2:0
}
export function availableOptics(id,owned){
 return optics.filter(n=>n<=opticLimit(id)&&owned.has(n))
}
export function lootDeck(){
 const deck=[];
 return ()=>{
  if(!deck.length)deck.push(...firearms);
  return deck.splice(Math.floor(Math.random()*deck.length),1)[0]
 }
}

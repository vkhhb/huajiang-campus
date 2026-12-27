import {makeArmour} from './armour.js?v=a4bc8978a3ac';
import {gunModel,placeSoldierGun,soldierGun} from '../../../equipment/armory.js?v=50a92ae71d97';

// Keep a small pool across reinforcements. Model instances never own the shared GPU assets.
export function makeLoadout(scene,vehicle){
 const pool=new Map(),used=new Map();
 function next(kind){
  const i=used.get(kind)||0,list=pool.get(kind)||[];
  used.set(kind,i+1);pool.set(kind,list);
  if(!list[i]){
   const item=kind==='tank'||kind==='apc'?makeArmour(vehicle,kind):{root:gunModel(kind)};
   list.push(item);scene.add(item.root)
  }
  list[i].root.visible=true;
  return list[i]
 }
 function show(a){
  if(a.vehicle){next(a.kind).move(a);return}
  if(a.kind!=='soldier'&&a.kind!=='guard')return;
  placeSoldierGun(a,next(soldierGun(a)).root)
 }
 return {
  update(...groups){
   used.clear();
   for(const group of groups)for(const a of group)if(!(a.hp<=0))show(a);
   for(const [kind,list] of pool)for(let i=used.get(kind)||0;i<list.length;i++)list[i].root.visible=false
  },
  dispose(){for(const list of pool.values())for(const item of list)item.root.removeFromParent();pool.clear()}
 }
}
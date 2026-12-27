import {story} from './story.js?v=819f723912ec';
import {look} from './look.js?v=c74bb6049d00';
import {soldier} from './models/soldier.js?v=cf9206df9dbb';
import {drawUnit} from './units.js?v=b50223d8e59a';
import {makeLoadout} from './models/loadout.js?v=a9fe0ae70835';
import {makePatrols} from './patrols.js?v=78ecf51484cc';
import {makeFront} from './front.js?v=8e294f414ea8';

const forces=[
 ['soldier','drone','soldier','soldier','apc','drone','soldier','drone','soldier','soldier'],
 ['drone','apc','soldier','soldier','drone','tank','soldier','drone','soldier','soldier','apc','drone','soldier','soldier'],
 ['soldier','drone','tank','drone','soldier','apc','soldier','drone','soldier','soldier','tank','soldier','drone','apc','soldier','soldier','drone','soldier']
];
export const war={
 appearance:soldier,look,story,name:'花江守卫战',rounds:forces.map(a=>a.length),meter:'防线',anchor:true,
 reinforcements:['guard','guard','apc','tank'],
 setup(run,{scene,ground,travel,vehicle,routes,road}){
  run.front=makeFront(ground,travel);
  run.patrols=makePatrols(routes(),road);
  run.loadout=makeLoadout(scene(),vehicle)
 },
 enemy(run){
  const kind=forces[run.wave][run.mission.rounds[run.wave]-run.left];
  const air=kind==='drone',vehicle=kind==='apc'||kind==='tank',tank=kind==='tank';
  return {enemy:kind,kind,air,vehicle,hp:tank?190:vehicle?128:air?65:78,range:vehicle?26:18,
   speed:vehicle?3.08:air?3.4:2.08,reach:tank?15:vehicle?12:air?7:9,damage:tank?9:vehicle?6:air?4:3}
 },
 draw:drawUnit
};
import {distance} from './field.js?v=19431e6d17fb';

// Sample the active sector first, then spread the remaining hazards over campus.
export function scatterMines(center,site,avoid,random=Math.random){
 const mines=[];
 for(let k=0;k<28;k++){
  for(let j=0;j<110;j++){
   const x=k<4?center.x+(random()-.5)*380:random()*1680-855;
   const y=k<4?center.y+(random()-.5)*380:random()*1672-805;
   const h=site(x,y);
   if(!Number.isFinite(h))continue;
   const m={x,y,h,angle:random()*Math.PI,mine:true};
   if(mines.some(a=>distance(a,m)<65)||avoid.some(a=>!a.room&&distance(a,m)<9))continue;
   mines.push(m);break
  }
 }
 return mines
}

export function stepMines(s,units,p,damage,burst){
 s.warning=false;
 for(let i=s.mines.length-1;i>=0;i--){
  const m=s.mines[i];
  const range=a=>a.room||Math.abs(a.h-m.h)>1.15||Math.abs(a.x-m.x)>6?Infinity:distance(a,m);
  const d=range(p);
  const trip=a=>range(a)<(a.ride||a.car?1.65:1.05);
  if(d<5.7)s.warning=true;
  if(!(p.grounded&&trip(p))&&!units.some(a=>a.hp>0&&trip(a)))continue;
  s.mines.splice(i,1);
  if(d<85)burst(m);
  function affect(a,target){
   const r=range(a);
   if(r>=5)return;
   damage(target,Math.round((a.ride||a.car?48:88)*(1-r/5)),m)
  }
  affect(p,s.run);
  for(const a of units)if(a.hp>0)affect(a,a)
 }
}

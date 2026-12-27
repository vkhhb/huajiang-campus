import {distance,bearing,offset} from './field.js?v=19431e6d17fb';

const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const clamp=(x,m)=>Math.max(-m,Math.min(x,m));

export function makeFleet(state,controls,ground){
 const {field,zone}=state,cars=state.cars=[];
 const roads=controls.roads;
 // Distribute parked cars along surveyed lanes and keep a free approach
 // at each door. Use open ground only when a sector has too few roads.
 const candidates=[];
 for(const path of roads){
  for(let i=1;i<path.length;i++){
   const [x,y]=path[i-1],a={x,y},b={x:path[i][0],y:path[i][1]};
   const length=distance(a,b),angle=bearing(a,b);
   for(let s=Math.random()*13;s<length;s+=15){
    const p=offset(a,angle,s);
    if(distance(p,field.center)<244)candidates.push({...p,angle})
   }
  }
 }
 function sidePoint(car){
  for(const d of [1.72,2.35,3])for(const sign of [-1,1]){
   const p=offset(car,car.angle+sign*Math.PI/2,d),h=ground(p.x,p.y);
   if(Number.isFinite(h)&&Math.abs(h-car.h)<.55&&!cars.some(c=>c!==car&&distance(c,p)<2.8))return {...p,h}
  }
 }
 function park(p){
  if(cars.some(c=>distance(c,p)<39)||state.rooms.some(r=>distance(r,p)<5))return;
  const h=ground(p.x,p.y);
  if(!Number.isFinite(h))return;
  const angle=p.angle+(Math.abs(turn(p.angle,bearing(p,zone.next)))>1.57?Math.PI:0);
  const c={id:cars.length+1,car:true,solo:true,manual:true,paused:true,speed:0,stride:0};
  controls.locate(c,p.x,p.y,h,angle);
  if(!controls.pass(c,p,angle)||!sidePoint(c))return;
  for(const d of [3,6,9])if(!controls.pass(c,offset(p,angle,d),angle))return;
  cars.push(c)
 }
 while(candidates.length&&cars.length<11)park(candidates.splice(Math.floor(Math.random()*candidates.length),1)[0]);
 for(let i=0;i<110&&cars.length<9;i++){
  const p=field.sample(field.center,229);
  park({...p,angle:bearing(p,zone.next)})
 }
 function seek(a,range){
  let best;
  for(const c of cars){
   if(c.driver||c.claim&&c.claim!==a||a.lastCar===c)continue;
   const d=distance(a,c);
   if(d<range&&Math.abs(c.h-a.h)<Math.max(1.4,d*.24)){best=c;range=d}
  }
  return best
 }
 function release(a){
  if(a.pickup?.claim===a)a.pickup.claim=null;
  a.pickup=null
 }
 function reserve(a,c){
  release(a);a.pickup=c;c.claim=a;a.untilCar=state.run.t+10
 }
 function board(a){
  const c=a.pickup;
  release(a);
  if(!c||c.driver||distance(a,c)>3.4||Math.abs(a.h-c.h)>1.5)return;
  a.ride=c;c.driver=a;c.speed=0;c.blocked=0;c.travel=0;c.nextTurn=0;
  a.target=null;a.cover=null;a.memory=null;a.healUntil=0;a.destination=null;a.paused=true;a.delay=0;
  sync(a,c)
 }
 function sync(a,c){
  a.x=c.x;a.y=c.y;a.angle=c.angle;a.h=c.h+.16
 }
 function leave(a,dead=false){
  const c=a.ride;
  release(a);
  if(!c)return;
  const groundPoint=sidePoint(c)||field.nearby(offset(c,c.angle,3.25),6);
  if(groundPoint)Object.assign(a,groundPoint);
  c.driver=null;c.speed=0;a.ride=null;a.lastCar=c;
  a.stuck=0;a.delay=0;a.destination=null;a.cooldown=state.run.t+12;
  if(!dead)a.attack=.7
 }
 function free(c,p,angle){
  if(cars.some(b=>b!==c&&distance(b,p)<4.7))return false;
  return controls.pass(c,p,angle)
 }
 function drive(a,dt){
  const c=a.ride,z=zone.next,d=distance(c,z);
  // Drivers brake in the next circle, then continue on foot. Re-evaluate
  // steering ahead of the bumper and abandon a blocked vehicle.
  const arrived=d<=Math.max(9,Math.min(z.r*.74,68))||zone.index>=4;
  c.nextTurn-=dt;
  if(c.nextTurn<=0){
   c.nextTurn=.24;
   const waypoint=field.waypoint(c);
   const target=waypoint&&distance(c,waypoint)>3&&!field.sight(c,offset(c,bearing(c,z),10))?waypoint:z;
   const ideal=bearing(c,target);
   let cost=Infinity;
   c.aim=null;
   for(const bend of [0,.39,-.39,.84,-.84,1.28,-1.28]){
    const heading=c.angle+bend;
    const score=Math.abs(turn(heading,ideal))+.22*Math.abs(bend);
    if(score>=cost)continue;
    const probe=offset(c,c.angle+bend*.5,Math.max(2,Math.abs(c.speed)*.55));
    if(!free(c,probe,heading))continue;
    cost=score;c.aim=heading
   }
  }
  const steer=c.aim==null?0:turn(c.angle,c.aim);
  const target=arrived||c.aim==null||c.blocked>.55?0:Math.abs(steer)>.6?5:Math.min(13,d*.4+2);
  c.speed+=clamp(target-c.speed,(target<c.speed?14:5.8)*dt);
  if(c.speed<.6&&(arrived||c.blocked>.65||c.travel>180)){leave(a);return}
  const n=Math.max(1,Math.ceil(c.speed*dt/.42)),step=c.speed*dt/n;
  let moved=false;
  for(let j=0;j<n&&step>0;j++){
   const angle=c.angle+clamp(turn(c.angle,c.aim??c.angle),step/(3.82+.56*c.speed));
   const next=offset(c,angle,step),h=ground(next.x,next.y);
   if(!Number.isFinite(h)||!free(c,next,angle)){c.speed=0;c.nextTurn=0;break}
   controls.locate(c,next.x,next.y,h,angle);
   c.travel+=step;c.stride-=step*3.08;moved=true
  }
  c.blocked=moved?0:c.blocked+dt;
  sync(a,c)
 }
 return {seek,release,reserve,board,drive,leave,sidePoint}
}

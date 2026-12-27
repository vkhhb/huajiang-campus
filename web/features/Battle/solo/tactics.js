import {distance,bearing,offset} from './field.js?v=19431e6d17fb';

export function makeTactics(state,units,interiors,ground,move){
 const {run,level,field}=state;
 const id=p=>p.room?.id??p.room??null;
 const sight=(a,b)=>a.room?interiors.sight(a,b):field.sight(a,b);
 function remember(a,p,seconds=10){
  a.memory={x:p.x,y:p.y,floor:p.floor,room:id(p),until:run.t+seconds/level.reaction}
 }
 function hurt(a,p){
  a.healUntil=0;a.hitAt=run.t;a.delay=0;a.turn*=-1;
  if(!a.target&&id(a)===id(p))remember(a,p,7)
 }
 function hear(a,p){
  if(run.t<=state.protected||!a.rounds)return;
  const shot=state.shot;
  if(shot&&shot.time>(a.heard??-1)&&id(a)===id(shot)&&distance(a,shot)<(a.room?42:55)){
   a.heard=shot.time;remember(a,shot,9)
  }else if(a.room&&id(a)===id(p)&&!p.low&&Math.abs(p.velocity)>.7&&
    Math.abs(a.floor-p.floor)<=1&&distance(a,p)<(a.floor===p.floor?14:10))remember(a,p,7)
 }
 function door(before,after){
  for(const a of units){
   if(a.hp<=0||!a.rounds||a.ride||id(a)!==id(before)||run.t<=state.protected)continue;
   if(a.target===run||distance(a,before)<9){
    remember(a,after,13);a.target=null;a.delay=0
   }
  }
 }
 // A candidate must be reachable from the current position. Prefer breaking
 // the line of fire. Open terrain permits a short sidestep instead.
 function shelter(a,b,need){
  const angle=bearing(a,b),d=distance(a,b),side=a.turn;
  let fallback;
  for(const r of [2.2,4.1,6.5])for(const turn of [1.5,-1.5,2.35,-2.35,.84,-.84,3.14]){
   const p=offset(a,angle+side*turn,r);
   if(a.room?!interiors.walk(a,p):!Number.isFinite(ground(p.x,p.y)))continue;
   if(!sight(a,p))continue;
   if(!sight(a.room?{...p,room:a.room,floor:a.floor}:p,b))return {...p,hidden:true,until:run.t+2.8};
   if(r<3&&(!need||distance(p,b)>d))fallback??={...p,until:run.t+.7}
  }
  return fallback
 }
 function go(a,p,dt){
  if(a.room)return interiors.navigate(a,p,dt,4.4);
  if(distance(a,p)<.4)return true;
  move(a,p,dt,true);return false
 }
 function pursue(a,dt){
  const m=a.memory;
  if(!m||run.t>=m.until||!a.rounds)return false;
  if(id(a)!==m.room){
   if(a.room){
    const result=go(a,{...a.room.at(0),floor:1},dt);
    if(result)interiors.exit(a);
    if(result===null)a.memory=null;
    return result!==null
   }
   const r=state.rooms.find(r=>r.id===m.room);
   if(!r)return false;
   if(distance(a,r)>4.5)move(a,r,dt,true);
   else{
    interiors.release(a);a.search=r;interiors.enter(a)
   }
   return true
  }
  if(go(a,m,dt)===false)return true;
  a.memory=null;a.delay=0;return false
 }
 function act(a,b,dt,urgent){
  const now=run.t;
  if(urgent){a.cover=null;a.healUntil=0;return false}
  const need=a.hp<=62&&a.meds>0;
  if(a.healUntil){
   if(b)a.healUntil=0;
   else{
    a.paused=true;
    if(now>=a.healUntil){a.hp=Math.min(100,a.hp+65);a.meds--;a.healUntil=0;a.delay=0}
    return true
   }
  }
  if(a.cover&&now>=a.cover.until)a.cover=null;
  const hit=now-(a.hitAt??-100)<1.6;
  const threat=b||(hit&&a.memory?.room===id(a)&&a.memory);
  if(!a.cover&&threat&&(need||hit||a.attack>.28)&&now>=(a.dodgeAt??0)){
   a.cover=shelter(a,threat,need);a.turn*=-1;
   a.dodgeAt=now+((need||hit) ? .95 : 1.65+Math.random())*level.reaction
  }
  if(a.cover){
   const done=go(a,a.cover,dt);
   if(done===false){if(b)a.angle=bearing(a,b);return true}
   if(done&&!b&&!need&&a.cover.hidden){a.paused=true;return true}
   a.cover=null;a.delay=0
  }
  if(!b&&need&&!hit){
   a.healUntil=now+3.5;a.paused=true;return true
  }
  if(!b)return pursue(a,dt);
  if(distance(a,b)>(a.engageDistance||20)&&a.attack>.24){
   go(a,b,dt);a.angle=bearing(a,b)
  }
  return true
 }
 return {remember,hurt,hear,door,act,sight}
}

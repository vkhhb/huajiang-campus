import {distance,bearing,offset} from './field.js?v=19431e6d17fb';

// The simulation only needs the walkable route. Interior meshes are streamed
// by the campus when the player enters, never once per bot.
export function buildings({db,site,isTeachingHall,diningPlans,foodDoors,contour,fromSite,storey,libraryRise=storey,residences,schoolStructures},field){
 const rooms=[];
 const pt=([x,y])=>({x,y});
 for(const row of db){
  const id=row[8],dining=diningPlans[id],library=id==='r10058079',axis=site.halls[id];
  if(!library&&!dining&&(!axis||!site.doors[id]))continue;
  const model=schoolStructures?.get(id);
  const base=model?.base??(library?1.58:contour(row[1],row[2])+(dining?.56:.52));
  let path,door;
  if(library){
   door={x:270,y:175};path=[[254,175],[246,175],[246,192],[236,192]]
  }else if(dining){
   const entrance=foodDoors.find(a=>a.row===row);
   if(!entrance)continue;
   door=pt(entrance.back);
   const [x,y,,D,a]=dining;
   path=[-D/2+2.65,D/2-3.6].map(t=>fromSite(x,y,a,0,t))
  }else{
   const doors=site.doors[id].slice(0,2).map(([x,y,a])=>pt(fromSite(x,y,a,0,3.1)));
   if(!doors.length){
    // Some teaching wings have a corridor axis but no cut-out entrance.
    for(const end of [0,-1]){
     const a=pt(axis.at(end)),b=pt(axis.at(end?-2:1));
     doors.push(offset(a,bearing(b,a),6))
    }
   }
   const reverse=doors[1]&&distance(doors[1],field.center)<distance(doors[0],field.center);
   door=reverse?doors[1]:doors[0];path=reverse?axis.slice().reverse():axis;
   if(row[5]==='学生公寓'&&!residences.get(id)?.front)continue
  }
  const outside=field.nearby(door,18)||field.nearby(door,35);
  if(!outside)continue;
  const points=path.map(pt),segments=[];
  let length=0;
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],len=distance(a,b);
   if(len<.1)continue;
   segments.push({a,start:length,angle:bearing(a,b),end:length+len});
   length+=len
  }
  if(length<5)continue;
  const room={...outside,row,id,name:row[0].split(/[（ ·]/)[0],library,base,length,
   teaching:isTeachingHall(id),dining:!!dining,
   floors:Math.max(1,isTeachingHall(id)||dining||library?row[7]||1:Math.min(row[7]||1,3)),stock:[],
   at(s,floor=1){
    const v=segments.find(q=>s<=q.end)||segments.at(-1);
    return {...offset(v.a,v.angle,s-v.start),angle:v.angle,h:base+(floor-1)*(library?libraryRise:model?.rise??storey)}
   }
  };
  rooms.push(room)
 }
 return openBuildings(rooms,db.length).sort((a,b)=>distance(a,field.center)-distance(b,field.center))
}

// Select against the campus register, independently of the initial safe circle.
export function openBuildings(rooms,total,random=Math.random){
 const fixed=[],pool=[];
 for(const room of rooms){
  if(room.library||room.teaching||room.dining||/教学楼|教学中心/.test(room.row[0]))fixed.push(room);
  else pool.push(room)
 }
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [pool[i],pool[j]]=[pool[j],pool[i]]
 }
 return fixed.concat(pool.slice(0,Math.max(0,Math.round(total*2/3)-fixed.length)))
}

// Plan a floor at a time. Use the same collision model as the occupied
// building, without constructing meshes for every distant opponent.
function line(walk,a,b,floor){
 const n=Math.ceil(distance(a,b)/.28);
 for(let i=1;i<=n;i++)if(!walk(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,floor))return false;
 return true
}
export function floorPath(walk,start,goal,floor){
 if(line(walk,start,goal,floor))return [goal];
 if(!walk(goal.x,goal.y,floor))return null;
 const open=[],cost=new Map();
 function push(i,j,g,parent){
  const id=i+j*2048;
  if(cost.has(id)&&cost.get(id)<=g)return;
  const x=start.x+i*.52,y=start.y+j*.52;
  if(parent&&(!walk(x,y,floor)||!walk((parent.x+x)/2,(parent.y+y)/2,floor)))return;
  const point={x,y,i,j,g,id,parent};
  point.d=distance(point,goal);point.rank=g+point.d*1.15;
  cost.set(id,g);open.push(point)
 }
 push(0,0,0,null);
 for(let count=0;open.length&&count<1850;count++){
  let k=0;
  for(let j=1;j<open.length;j++)if(open[j].rank<open[k].rank)k=j;
  const p=open[k];open[k]=open.at(-1);open.pop();
  if(cost.get(p.id)<p.g)continue;
  if((p.d<1||count%12===0)&&line(walk,p,goal,floor)){
   const route=[goal];
   for(let v=p;v.parent;v=v.parent)route.push({x:v.x,y:v.y});
   return route.reverse()
  }
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)if(x||y)
   push(p.i+x,p.j+y,p.g+((x&&y)?.7354:.52),p)
 }
 return null
}

// Ordered positions from the bottom approach to the upper landing.
// The reverse sequence takes a contestant downstairs on the same treads.
export function stairRoute(s,straight,base,rise){
 const path=[];
 function add(u,t,z){
  path.push({x:s.x+s.c*u+s.s*t,y:s.y-s.s*u+s.c*t,h:base+rise*z})
 }
 if(straight){
  add(-3.69,1.09,0);
  for(let i=0;i<=22;i++)add(-3.3+i*.3,1.09,i/22);
  add(3.69,1.09,1)
 }else{
  add(-.93,-1.55,0);
  for(let i=0;i<=12;i++)add(-.93,i*.28,i/24);
  add(-.93,4.03,.5);add(.93,4.03,.5);
  for(let i=12;i>=0;i--)add(.93,i*.28,1-i/24);
  add(.93,-1.55,1)
 }
 return path
}
function follow(a,path,budget){
 a.paused=false;
 while(path.length&&budget>0){
  const p=path[0],d=distance(a,p),k=Math.min(1,budget/Math.max(.001,d));
  if(d>.001)a.angle=bearing(a,p);
  a.x+=(p.x-a.x)*k;a.y+=(p.y-a.y)*k;
  if(p.h!=null)a.h+=(p.h-a.h)*k;
  a.stride+=Math.min(d,budget)*5;budget-=d;
  if(d<.001||k>=1)path.shift()
 }
 return !path.length
}
function layout(r,controls){
 return r.layout??=controls.layout?.(r)||{stairs:[],walk:()=>true}
}

export function makeInteriors(state,controls,supplies){
 const {loot,field}=state,rooms=state.rooms=controls.rooms(field);
 for(const room of rooms){
  for(let floor=1;floor<=room.floors;floor++){
   const end=Math.min(room.length-1,42);
   const sites=floor>1?[end*.42,end*.9]:end>15?[4,end*.49,end*.9]:[end*.36,end*.9];
   for(const s of sites){
    const item={...supplies(room.at(s,floor),'indoor'),room,floor,s};
    if(floor>1)item.armour=Math.max(60,item.armour);
    room.stock.push(item);loot.push(item)
   }
  }
 }
 const available=r=>r.stock.filter(b=>loot.includes(b));
 function pickRoom(a,limit){
  let best;
  for(const r of rooms){
   const d=distance(a,r);
   if(d<limit&&r!==a.visited&&available(r).length&&(!r.claim||r.claim===a||!r.claim.hp)){
    best=r;limit=d
   }
  }
  return best
 }
 function release(a){
  if(a.search?.claim===a)a.search.claim=null;
  a.search=null
 }
 function approach(a,room){
  release(a);a.search=room;room.claim=a;a.searchUntil=state.run.t+13
 }
 function enter(a){
  const room=a.search;
  Object.assign(a,room.at(0),{room,floor:1,returning:false,found:0,stuck:0,target:null,delay:0,
   path:null,climb:null,cover:null,destination:null,ignore:new Set(),goal:null,entered:state.run.t})
 }
 function exit(a){
  const r=a.room;
  release(a);
  Object.assign(a,{x:r.x,y:r.y,h:r.h,room:null,floor:0,visited:r,target:null,destination:null,
   path:null,goal:null,delay:0,stuck:0,cover:null})
 }
 function walk(a,p){return layout(a.room,controls).walk(p.x,p.y,a.floor)}
 function sight(a,b){return line(layout(a.room,controls).walk,a,b,a.floor)}
 function transit(a,dt){
  const c=a.climb;
  if(follow(a,c.steps,dt*2.8)){
   a.floor=c.floor;a.h=a.room.at(0,a.floor).h;a.climb=null;a.delay=0;a.path=null
  }
 }
 function navigate(a,goal,dt,speed){
  const r=a.room,m=layout(r,controls),dest=goal.floor||a.floor;
  if(a.climb){transit(a,dt);return false}
  const cache=a.path;
  if(!cache||cache.floor!==dest||distance(cache,goal)>.95){
   let path=null,stairs=null;
   if(dest===a.floor)path=floorPath(m.walk,a,goal,a.floor);
   else{
    const sign=Math.sign(dest-a.floor),next=a.floor+sign;
    const base=r.at(0,Math.min(next,a.floor)).h,rise=r.at(0,2).h-r.at(0,1).h;
    const options=m.stairs.map(s=>{
     const steps=stairRoute(s,m.straight,base,rise);
     if(sign<0)steps.reverse();
     return {steps,floor:next,cost:distance(a,steps[0])+distance(steps.at(-1),goal)}
    }).sort((l,r)=>l.cost-r.cost);
    for(const option of options){
     path=floorPath(m.walk,a,option.steps[0],a.floor);
     if(path){stairs=option;break}
    }
   }
   if(!path){a.path=null;return null}
   a.path={x:goal.x,y:goal.y,floor:dest,path,stairs}
  }
  if(!follow(a,a.path.path,dt*speed))return false;
  a.climb=a.path.stairs;a.path=null;
  if(a.climb){a.target=null;a.cover=null;a.healUntil=0;return false}
  return true
 }
 function search(a,dt,urgent,take){
  const r=a.room;
  if(!r)return;
  if(a.climb){transit(a,dt);return}
  const model=layout(r,controls),max=model.stairs.length?r.floors:1;
  if(urgent||state.run.t-a.entered>68)a.returning=true;
  if(!a.goal||!loot.includes(a.goal)){
   const items=available(r).filter(q=>!a.ignore.has(q)&&q.floor<=max);
   // Prioritise a first weapon, then check the next floor for better armour.
   const higher=items.filter(q=>q.floor>a.floor);
   const pool=higher.length&&a.found>=a.floor?higher:items;
   const score=q=>distance(a,q)+Math.abs(q.floor-a.floor)*80;
   a.goal=pool.sort((x,y)=>score(x)-score(y))[0];
   if(!a.goal||a.found>=Math.max(2,max+1))a.returning=true
  }
  const target=a.returning?{...r.at(0),floor:1}:a.goal;
  const done=navigate(a,target,dt,urgent?4.5:3.45);
  if(done===null){
   if(!a.returning){a.ignore.add(a.goal);a.goal=null}
   else a.paused=true;
   return
  }
  if(!done)return;
  if(a.returning){exit(a);return}
  take(a,a.goal);a.goal=null;a.found++;a.delay=0
 }
 return {pickRoom,approach,enter,search,release,walk,sight,navigate,transit,exit}
}

export function sameSpace(a,b){
 return (a.room?.id??a.room??null)===(b.room?.id??b.room??null)&&(!a.room||a.floor===b.floor||a.climb?.floor===b.floor||b.climb?.floor===a.floor)
}

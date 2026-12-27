import {makeCover} from './cover.js?v=5c2dd9eaa33c';
import {makeTactics} from './tactics.js?v=ba6adc0a2d22';
import {makeFleet} from './fleet.js?v=52723ee4a532';
import {makeInteriors,sameSpace} from './interiors.js?v=38e9fccc595d';
import {makeField,makeZone,distance,bearing,offset,pick} from './field.js?v=19431e6d17fb';
import {makeDisplay} from './display.js?v=0b051ceedcd5';
import {soldier} from '../war/models/soldier.js?v=cf9206df9dbb';

export const soloMission={name:'花江突围',look:{grade:0}};
import {guns,lootDeck,nextOwned,sidearm,loadSlot,availableOptics,opticName} from '../../equipment/weapons.js?v=b5b4be346bc5';
const slots=Object.keys(guns);
const appearance={...soldier,shirt:a=>[0x47655c,0x84564b,0x37485b,0x876840][a.id%4]};
import {scatterMines,stepMines} from './mines.js?v=0c73abdca937';
const count=51;
const levels={
 easy:{name:'休闲',reaction:1.4,accuracy:.67,lead:6,damage:.6,grace:10},
 normal:{name:'标准',reaction:1,accuracy:1,lead:13,damage:1,grace:6},
 hard:{name:'困难',reaction:.72,accuracy:1.2,lead:21,damage:1.35,grace:3}
};
const id=a=>'选手 '+String(a.id+1).padStart(2,'0');
function supplyBox(p,kind,draw){
 const gun=kind==='air'?pick(['sniper','aug','m249','svd']):kind==='start'?'pistol':draw();
 const lens=kind==='air'?8:kind==='start'?0:Math.random()<.5?pick([2,2,3,3,4,4,6,8]):0;
 return {...p,kind,gun,lens,ammo:guns[gun].cap*(kind==='air'?5:3),
  armour:kind==='air'?100:kind==='start'?0:pick([0,35,60]),
  meds:kind==='air'?2:Math.random()<.55?1:0,grenades:kind==='air'?2:Math.random()<.35?1:0}
}

export function makeMatch({difficulty,run,units,scene,player,ground,controls,tactical,box,beam,clear,sound,stop}){
 const cover=makeCover(scene,controls.coverSite),terrain=ground;
 ground=(x,y)=>cover.blocked(x,y)?undefined:terrain(x,y);
 const field=makeField(ground,(x,y)=>controls.walkable(x,y)&&!cover.blocked(x,y,.42)),zone=makeZone(field);
 const flight={...field.center,angle:Math.random()*Math.PI*2,h:135,phase:'plane',time:0};
 const line=[offset(field.center,flight.angle,-188),offset(field.center,flight.angle,188)];
 Object.assign(flight,line[0]);
 const loot=[],bag={},feed=[],loadout=[null,null,null,null];
 const level=levels[difficulty]||levels.normal;
 const state={level,run,zone,field,boats:controls.boats,optics:new Set([1]),flight,line,loot,bag,feed,guns,slots,loadout,count,armour:0,meds:0,
  active:'',action:null,open:false,mark:null,alive:count,notice:'',until:0};
 const draw=lootDeck(),supplies=(p,kind)=>supplyBox(p,kind,draw);
 const interiors=makeInteriors(state,controls,supplies),fleet=makeFleet(state,controls,ground);
 const tactics=makeTactics(state,units,interiors,ground,move);
 const ui=makeDisplay(scene,state,box);
 const message=(s,d=2)=>{state.notice=s;state.until=run.t+d};
 function log(s){feed.unshift({s,t:run.t});feed.length=Math.min(feed.length,3)}
 const add=(p,kind='cache')=>loot.push(supplies(p,kind));
 for(let i=0;i<105;i++)add(field.sample(field.center,239));
 const nearby=state.rooms.filter(r=>distance(r,field.center)<220);
 const entrances=[...new Set([nearby.find(r=>r.row[5]==='学生公寓'),nearby.find(r=>r.name.includes('教学')), ...nearby].filter(Boolean))];
 for(let i=0;i<count-1;i++){
  let p;
  for(let j=0;j<30;j++){
   p=field.sample(field.center,220);
   if(units.every(a=>distance(a,p)>32))break
  }
  // Several contestants start on the approaches, the rest choose goals
  // according to nearby resources, transport and the next circle.
  const room=i<10?entrances[i]:null;
  const car=i>=10&&i<14?state.cars[i-10]:null;
  if(room)p=field.nearby(offset(room,bearing(room,field.center),3),5)||room;
  if(car)p=fleet.sidePoint(car)||p;
  const stash=field.nearby(offset(p,i*2.4,3),10)||p;
  if(!room)add(stash);
  units.push({...p,id:i,enemy:'soldier',kind:'runner',appearance,hp:100,height:1.55,
   halfWidth:.32,halfLength:.31,angle:i*2.4,stride:0,flash:0,armour:0,meds:0,
   delay:Math.random()*.6,attack:1,turn:i%2?1:-1,stuck:0,destination:stash});
  const bot=units.at(-1);
  if(room)interiors.approach(bot,room);
  if(car)fleet.reserve(bot,car)
 }
 state.mines=scatterMines(field.center,(x,y)=>cover.blocked(x,y,.9)?undefined:controls.mineSite(x,y),
  [...units,...state.rooms,...state.cars,...loot.filter(q=>!q.room)]);
 function jump(){
  if(flight.phase==='plane'){
   flight.departure={x:flight.x,y:flight.y,h:flight.h,time:flight.time};
   flight.phase='fall';sound('jump')
  }else if(flight.phase==='fall'){
   flight.phase='chute';flight.opened=flight.time;sound('canopy')
  }
 }
 function fly(dt){
  const f=flight;
  f.time+=dt;
  if(f.phase==='plane'){
   Object.assign(f,offset(line[0],f.angle,Math.min(376,f.time*31)));
   if(f.time>=376/31)jump()
  }else{
   const {x,y,angle}=controls.steer(),mag=Math.max(1,Math.hypot(x,y));
   const open=f.phase==='chute',speed=(open?12:19)*dt/mag;
   const to=offset(offset(f,angle,y*speed),angle+Math.PI/2,x*speed);
   if(distance(to,field.center)<236&&f.h>28)Object.assign(f,to);
   f.h-=dt*(open?6.8:23);
   if(!open&&f.h<=48)jump();
   if(f.h<=28){
    f.land??=field.nearby(f)||field.sample(field.center,120);
    const t=Math.min(1,dt*6.8/Math.max(.01,f.h-f.land.h));
    f.x+=(f.land.x-f.x)*t;f.y+=(f.land.y-f.y)*t;
    if(f.h<=f.land.h+.15){
     Object.assign(f,f.land);f.phase='ground';
     state.mines=state.mines.filter(m=>distance(m,f)>15);
     controls.land(f);sound('land');
     const p=field.nearby(offset(f,controls.steer().angle,1.6),4)||f;
     add(p,'start');
     add(field.nearby(offset(f,controls.steer().angle,14),18)||f);
     state.protected=run.t+level.grace;message('已着陆 · F 拾取脚边物资',4)
    }
   }
  }
  if(f.phase!=='ground')controls.fly(f)
 }
 function equip(tool){
  if(!bag[tool]||!controls.equip(tool))return false;
  state.active=tool;state.action=null;return true
 }
 function cycleLens(direction=1,wrap=true){
  const tool=state.active,b=bag[tool],list=availableOptics(tool,state.optics);
  if(!b||player().car||!list.length)return;
  if(list.length===1)return message('尚未拾取适配的倍镜');
  const pos=list.indexOf(b.zoom)+direction;
  b.zoom=list[wrap?(pos+list.length)%list.length:Math.max(0,Math.min(list.length-1,pos))];
  controls.refreshScope();message(guns[tool].name+'　'+opticName(b.zoom),1)
 }
 function stock(tool,n){
  if(!n&&tool==='grenade')return;
  if(!bag[tool]){
   loadout[loadSlot(loadout,state.active,tool)]=tool;
   const mag=Math.min(guns[tool].cap,n),zoom=guns[tool].zoom>=3?guns[tool].zoom:1;
   state.optics.add(zoom);
   bag[tool]={mag,reserve:n-mag,zoom}
  }else bag[tool].reserve+=n
 }
 function pickup(){
  const item=state.near;
  if(!item||!loot.includes(item)||!sameSpace(item,player())||distance(item,player())>3.8)return message('靠近物资箱后按 F');
  if(!player().grounded)return message('落地后再拾取');
  const slot=loadSlot(loadout,state.active,item.gun);
  const old=loadout[slot],swap=old&&old!==item.gun;
  if(swap){
   const stored=bag[old];
   const {x,y,h,angle,room,floor}=item;
   loot.push({x,y,h,angle,room,floor,kind:'drop',gun:old,ammo:stored.mag+stored.reserve,
    mag:stored.mag,zoom:stored.zoom,meds:0,armour:0,grenades:0});
   delete bag[old];loadout[slot]=null;state.action=null
  }
  loot.splice(loot.indexOf(item),1);state.near=null;
  if(item.lens)state.optics.add(item.lens);
  const fresh=!bag[item.gun];
  stock(item.gun,item.ammo);stock('grenade',item.grenades);
  if(fresh&&item.mag!=null&&bag[item.gun]){
   Object.assign(bag[item.gun],{mag:item.mag,reserve:item.ammo-item.mag,zoom:item.zoom||1})
  }
  state.armour=Math.max(state.armour,item.armour);state.meds+=item.meds;
  if(!state.active||swap&&old===state.active||sidearm(state.active)&&!sidearm(item.gun)){
   if(!equip(item.gun))state.pending=item.gun
  }
  sound('latch');message('拾取 '+ui.describe(item),2.5)
 }
 function reload(){
  const a=bag[state.active],gun=guns[state.active];
  if(!a||state.action||a.mag>=gun.cap)return;
  if(!a.reserve)return message('备弹不足 · 寻找物资或切换武器');
  state.action={type:'换弹',end:run.t+gun.time,time:gun.time};sound('latch')
 }
 function heal(){
  if(state.action)return;
  if(!state.meds||run.hp>=100)return message(!state.meds?'没有医疗包':'生命值已满');
  state.action={type:'治疗',end:run.t+3.5,time:3.5,origin:player()}
 }
 function action(p){
  const a=state.action;
  if(!a)return;
  if(a.origin&&distance(a.origin,p)>1){
   state.action=null;message('移动中断治疗');return
  }
  if(run.t<a.end)return;
  if(a.origin){run.hp=Math.min(100,run.hp+65);state.meds--}
  else{
   const b=bag[state.active],n=Math.min(guns[state.active].cap-b.mag,b.reserve);
   b.reserve-=n;b.mag+=n
  }
  state.action=null;sound('latch')
 }
 function shoot(tool){
  const ammo=bag[tool];
  if(state.done||state.open||player().car||!ammo||state.active!==tool||state.action)return false;
  if(!ammo.mag){reload();return false}
  ammo.mag--;state.protected=0;state.noise=run.t+2;state.shot={...player(),time:run.t};
  if(!ammo.mag&&tool==='grenade')state.thrown=true;
  return true
 }
 function damage(a,power,source,head=false){
  if(a.hp<=0||state.done)return;
  const me=a===run,who=me?state:a;
  const absorbed=source&&!head?Math.min(who.armour,power*.4):0;
  who.armour-=absorbed;
  a.hp=Math.max(0,a.hp-(power-absorbed));
  if(me){
   if(source){
    state.injury={time:run.t,loss:power-absorbed,angle:source===run?null:bearing(player(),source)};
    state.lastHP=Math.max(state.lastHP||0,Math.min(100,a.hp+power-absorbed))
   }
   if(source&&source!==run){tactical.hit(source,player());run.shock=1;sound('hurt')}
   if(!run.hp)state.cause=source?.mine?'触发草地地雷':source===run?'手榴弹爆炸':source?id(source)+' 淘汰了你':'未及时进入安全区';
   return
  }
  a.wound=.32;a.impact=Math.min(1,(power-absorbed)/35);
  a.impactSide=source?Math.sin(bearing(a,source===run?player():source)-a.angle):0;
  if(source&&!source.mine)tactics.hurt(a,source===run?player():source);
  if(source===run){state.hit=run.t+.23;message((head?'爆头  ':'命中  ')+Math.round(power-absorbed),.7)}
  if(a.hp)return;
  interiors.release(a);fleet.leave(a,true);
  state.alive--;
  const killer=source?.mine?'地雷':source===run?'你':source?id(source):'信号区';
  log(killer+'  ›  '+id(a));
  if(source===run){run.score++;sound('impact88');message('淘汰 '+id(a)+'  ·  '+run.score+' 次淘汰',2.5)}
  if(a.gun)loot.push({x:a.x,y:a.y,h:a.h,angle:a.angle,room:a.room,floor:a.floor,kind:'drop',
   gun:a.gun,ammo:a.rounds,armour:a.armour,meds:a.meds,grenades:a.grenades||0,lens:a.lens})
 }
 function nearest(p,limit){
  let item;
  for(const b of loot){
   const d=distance(p,b);
   if(sameSpace(p,b)&&!b.falling&&d<limit&&Math.abs(b.h-p.h)<2.7){item=b;limit=d}
  }
  return item
 }
 function move(a,target,dt,fast){
  const d=dt*(fast?4.65:2.85),angle=bearing(a,target);
  a.paused=false;
  for(const turn of [0,.72,-.72,1.48,-1.48,2.15]){
   const b=offset(a,angle+turn*a.turn,d);
   const h=ground(b.x,b.y);
   if(!Number.isFinite(h)||Math.abs(h-a.h)>.57)continue;
   a.x=b.x;a.y=b.y;a.h=h;a.stride+=d*5;a.angle=angle;
   if(!turn)a.stuck=0;else a.stuck+=dt;
   return
  }
  a.stuck+=dt
 }
 function take(a,b){
  const i=loot.indexOf(b);
  if(i<0||!sameSpace(a,b))return;
  loot.splice(i,1);
  if(a.gun===b.gun)a.rounds+=b.ammo;
  else if(!a.rounds||sidearm(a.gun)||a.rounds<4||guns[a.gun]?.range<45&&guns[b.gun].range>60){
   a.gun=b.gun;a.rounds=b.ammo
  }
  a.engageDistance=Math.max(7,Math.min(58,guns[a.gun].range*.23));
  a.kind='soldier';a.armour=Math.max(a.armour,b.armour);
  a.grenades=(a.grenades||0)+b.grenades;a.lens=Math.max(a.lens||0,b.lens||0);
  a.meds=Math.min(4,a.meds+b.meds);a.attack=1.2*level.reaction
 }
 function bot(a,p,dt){
  if(a.hp<=0)return;
  const outside=distance(a,zone.current)>zone.current.r||!zone.current.r;
  if(outside)damage(a,zone.damage*level.damage*dt,null);
  if(a.hp<=0)return;
  a.attack-=dt;a.flash-=dt;a.delay-=dt;a.wound=Math.max(0,(a.wound||0)-dt);
  if(a.ride){fleet.drive(a,dt);return}
  if(a.climb){interiors.transit(a,dt);return}
  const gap=distance(a,zone.next)-zone.next.r;
  const urgent=outside||gap>0&&(zone.moving||zone.seconds<level.lead+a.id%8+gap/5);
  if(a.search&&!a.room&&(urgent||run.t>a.searchUntil))interiors.release(a);
  const engaged=!urgent&&(a.healUntil||a.cover||a.memory?.until>run.t&&a.rounds);
  if(a.pickup&&(a.pickup.driver||run.t>a.untilCar||engaged))fleet.release(a);
  if(a.pickup&&distance(a,a.pickup)<3.4&&a.rounds){fleet.board(a);if(a.ride)return}
  if(a.search&&!a.room&&!engaged&&distance(a,a.search)<4.6)interiors.enter(a);
  if(a.delay<=0){
   a.delay=(.42+Math.random()*.35)*level.reaction;
   if(!a.room&&(!a.rounds||a.hp<=62&&!a.meds)){
    const b=nearest(a,4);if(b)take(a,b)
   }
   if(!a.room&&!a.search&&!a.pickup&&!engaged){
    if(gap>24&&a.rounds&&zone.index<4&&!(a.cooldown>run.t)){
     const c=fleet.seek(a,urgent?28:16);
     if(c)fleet.reserve(a,c)
    }
    if(!urgent&&!a.pickup&&(!a.rounds||a.armour<25||sidearm(a.gun))){
     const r=interiors.pickRoom(a,35);if(r)interiors.approach(a,r)
    }
   }
   let closest=Math.min(110,(guns[a.gun]?.range||55)*.84);
   a.target=null;
   if(a.rounds>0){
    for(const b of units){
     if(b===a||b.hp<=0||!sameSpace(a,b))continue;
     const d=distance(a,b);
     if(d<closest&&tactics.sight(a,b)){a.target=b;closest=d}
    }
    const d=distance(a,p);
    if(!p.deep&&sameSpace(a,p)&&run.t>state.protected&&d<closest+(run.t<state.noise?12:0)&&tactics.sight(a,p)&&clear(p,a))a.target=run;
    if(a.target)tactics.remember(a,a.target===run?p:a.target);
    else tactics.hear(a,p)
   }
   if(a.room)a.destination=null;
   else if(a.pickup&&a.rounds)a.destination=a.pickup;
   else if(a.search)a.destination=a.search;
   else if(!a.rounds&&!urgent)a.destination=nearest(a,65)||field.sample(zone.current,zone.current.r*.85);
   else if(urgent)a.destination=field.waypoint(a)||zone.next;
   else if(!a.destination||distance(a,a.destination)<4||a.stuck>2)
    a.destination=field.sample(zone.current,Math.max(3,zone.current.r*.9));
   if(a.stuck>2){a.turn*=-1;a.stuck=0;a.destination=offset(a,a.angle+1.8*a.turn,9)}
  }
  let b=a.target===run?p:a.target;
  if(b&&(b.deep||!sameSpace(a,b)||a.target.hp<=0||!a.rounds))b=a.target=null;
  if(b){
   a.healUntil=0;
   if(a.pickup&&!urgent)fleet.release(a);
   const d=distance(a,b);
   a.angle=bearing(a,b);a.paused=true;
   a.elevation=Math.atan2(b.h-a.h-.23,Math.max(1,d));
   if(a.attack<=0){
    const spec=guns[a.gun],human=b===p;
    a.attack=((spec.auto ? .38+spec.interval*2 : spec.interval+.69)+Math.random()*.55)*level.reaction;
    if(!tactics.sight(a,b)||human&&!clear(p,a)){a.target=null;a.delay=0;return}
    a.rounds--;a.flash=.19;
    const hit=Math.random()<(human?(p.low?.45:.58)*level.accuracy*(p.car?.52:1):b.ride?.4:.74)*Math.max(.45,1-d/130);
    beam(a,hit?b:{...offset(b,a.angle+1.57,1.7),h:b.h},0xffb562);
    if(hit){
     const factor=spec.pellets>1?Math.max(1,spec.pellets*(1-d/spec.range)):1;
     damage(a.target,Math.round(spec.power*factor*.55),a);
     if(!a.target.hp){a.memory=null;a.delay=0;b=a.target=null}
    }
   }
  }
  if(tactics.act(a,b,dt,urgent))return;
  if(a.room){interiors.search(a,dt,urgent,take);return}
  move(a,a.destination||zone.next,dt,urgent)
 }
 // Trigger from travelled stride, including stairs. A stopped or riding
 // character never emits footsteps, even with a target still assigned.
 function footfall(a,p,previous){
  if(a.hp<=0||a.ride||a.stride<=previous)return;
  const index=Math.floor(a.stride/3.84);
  if(index===Math.floor(previous/3.84))return;
  if((a.room?.id??null)!==(p.room??null))return;
  const floors=a.room?Math.abs(p.floor-a.floor):0;
  const d=Math.hypot(distance(a,p),a.h-p.h);
  if(floors>1||d>=22)return;
  const damp=floors ? .22 : a.room&&!interiors.sight(a,p) ? .51 : 1;
  sound('footfall',{left:index%2,indoor:!!a.room,gain:(1-d/22)**1.55*damp,pan:Math.sin(bearing(p,a)-p.angle)*.91})
 }
 let previous=null,steps=0,nextCar=0,nextBreath=0;
 function movementAudio(p){
  if(previous&&!p.wet&&!previous.wet&&!p.car&&!previous.car&&p.room===previous.room){
   const d=distance(previous,p);
   if(previous.grounded!==p.grounded)sound(p.grounded?'land':'jump');
   if(p.grounded&&d>0&&d<1.2){
    steps+=d/(Math.abs(p.velocity)>3?.98:.69);
    if(steps>=1){
     steps--;sound('footfall',{left:Math.floor(run.t*3)%2,indoor:!!p.room,gain:p.low?.105:.37,pan:0})
    }
   }
   if(Math.abs(p.velocity)>4&&run.t>nextBreath){sound('breath');nextBreath=run.t+2.18}
  }
  previous=p;
  if(nextCar>run.t)return;
  nextCar=run.t+.156;
  for(const c of state.cars){
   if(!c.driver||c.driver==='player'||Math.abs(c.speed)<.5)continue;
   const d=distance(c,p);if(d>55)continue;
   sound('enginePass',{speed:Math.abs(c.speed),gain:(1-d/55)**1.6*(p.room?.29:1),pan:Math.sin(bearing(p,c)-p.angle)})
  }
 }
 function interact(p){
  const room=state.rooms.find(r=>r.id===p.room);
  const door=p.car||room?null:state.rooms.filter(r=>distance(r,p)<5.5).sort((a,b)=>distance(a,p)-distance(b,p))[0];
  const car=p.car||p.room?null:state.cars.find(c=>!c.driver&&Math.abs(c.h-p.h)<1.6&&distance(c,p)<3.65);
  return {room,door,car}
 }
 function use(code,passage){
  const p=player(),{room,door,car}=interact(p);
  if(!p.grounded)return message('请先在地面站稳');
  if(code==='KeyE'){
   if(p.car){
    if(!controls.park())return message(Math.abs(p.velocity)>.55?'请按空格刹停后下车':'车门受阻，请移到空地');
    if(state.active)equip(state.active);
    message('已下车')
   }else{
    if(!car||!controls.drive(car))return message('请靠近未被占用的车辆');
    if(car.claim)fleet.release(car.claim);
    message('已上车',1)
   }
  }else{
   if(p.car)return message('请先下车');
   if(!controls.door(passage||room||door,!!passage))return message('靠近青色入口后按 T');
   cover.indoor(!room);tactics.door(p,player());
   message(room?'已回到室外':'沿走廊寻找物资',1.5)
  }
  state.action=null;state.near=null;state.open=false;sound(code==='KeyE'?'door':'latch')
 }
 function end(){
  state.done=true;state.open=false;
  controls.pause();ui.result(stop,state.cause)
 }
 function tick(dt){
  if(state.done)return;
  if(!run.hp||state.alive===1){end();return}
  if(flight.phase!=='ground')fly(dt);
  const p=player();
  if(flight.phase==='ground'){
   run.t+=dt;movementAudio(p);
   if(zone.step(dt)&&[1,3].includes(zone.index)){
    const drop=field.sample(zone.next,zone.next.r*.75);
    loot.push({...supplies(drop,'air'),h:drop.h+65,floor:drop.h,falling:true});
    message('空投正在降落 · 查看地图红点',4);sound('lift')
   }
   for(const item of loot)if(item.falling){
    item.h=Math.max(item.floor,item.h-dt*7);
    if(item.h===item.floor)item.falling=false
   }
   if(p.wet){state.open=false;state.action=null}
   else action(p);
   if(!p.wet&&state.pending&&equip(state.pending))state.pending=null;
   if(state.thrown){
    state.thrown=false;
    if(!bag.grenade.reserve){
     delete bag.grenade;loadout[3]=null;
     if(state.active==='grenade'){
      const next=loadout.find(k=>k&&bag[k]);
      if(!equip(next)){state.active='';controls.unarm();state.pending=next}
     }
    }else if(state.active==='grenade')reload()
   }
   state.outside=distance(p,zone.current)>zone.current.r||!zone.current.r;
   if(state.outside)damage(run,dt*zone.damage*level.damage,null);
   for(const a of units){
    if(!run.hp||state.alive===1)break;
    const previous=a.stride;
    bot(a,p,dt);footfall(a,p,previous)
   }
   stepMines(state,units,p,damage,controls.burst);
   state.near=p.car?null:nearest(p,3.8);
   state.closest=p.car?null:nearest(p,55);
   state.interact=interact(p);
   if(!run.hp||state.alive===1){ui.draw(p);end();return}
  }
  ui.draw(p);
  tactical.update(run,null,p.angle)
 }
 return {
  ashore(){if(state.active&&!equip(state.active))state.pending=state.active},
  crossWing(change){
   const before=player();change();
   const after=player();cover.indoor(!!after.room);tactics.door(before,after);
   state.action=null;state.near=null
  },
  passage(id){
   const r=state.rooms.find(q=>q.id===id&&q.dining);
   if(r&&!state.done&&!state.open&&flight.phase==='ground')use('KeyT',r)
  },
  get inventoryOpen(){return state.open},
  get magnification(){return bag[state.active]?.zoom||1},
  cycleLens,
  get flinch(){
   const i=state.injury;
   if(!i)return 0;
   const t=Math.min(1,(run.t-i.time)/.34);
   return Math.sin(Math.PI*t)*(1-t)*Math.min(1,i.loss/24)
  },
  get hitBearing(){return state.injury?.angle},
  cover,tick,flight,shoot,point:ui.point,cars:state.cars,visible:a=>sameSpace(a,player()),radar:ui.radar,map:ui.map,mark:ui.mark,
  get ended(){return state.done},
  hit(a,power,head){damage(a,head?power*2:power,run,head)},
  blast(power){damage(run,power,run)},
  key(code){
   if(state.done)return;
   if(flight.phase!=='ground'){if(code==='Space'||code==='KeyF')jump();return}
   if(player().wet)return;
   if(code==='KeyE'||code==='KeyT'){use(code);return}
   if(player().car)return;
   if(code==='KeyB')cycleLens();
   if(code==='KeyF')pickup();
   if(code==='KeyR')reload();
   if(code==='KeyH'||code==='Digit5')heal();
   if(code==='Tab'){state.open=!state.open;if(state.open)controls.stopAim()}
   if(code==='KeyQ'||code.startsWith('Digit')&&code!=='Digit5'){
    const key=code==='KeyQ'?null:Number(code.slice(5));
    const tool=key>=1&&key<=4?loadout[key-1]:nextOwned(bag,state.active,key);
    if(!tool)return message(key==null?'请先拾取武器':key>=1&&key<=4?'该装备位为空':'未拾取该类武器');
    if(tool!==state.active&&!equip(tool))message('暂时无法装备'+guns[tool].name)
   }
  },
  dispose(){cover.dispose();ui.dispose();controls.restore()}
 }
}

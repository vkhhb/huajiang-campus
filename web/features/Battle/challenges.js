import * as T from '../../vendor/three.js';

import {makeMatch,soloMission} from './solo/match.js?v=ca4f5edf8e71';
import {soldierTip} from '../equipment/armory.js?v=50a92ae71d97';
import {makeLoadout} from './war/models/loadout.js?v=a9fe0ae70835';
import {war} from './war/mission.js?v=0162bd014e53';
import {zombie} from './zombie/mission.js?v=2dbdcd3bbcb1';
import {makeSquad} from './shared/squad.js?v=df3fec0fe229';
import {makeCinema} from './shared/cinema.js?v=4084be5137b4';

import {makeAtmosphere} from './shared/atmosphere.js?v=7b75e2e7124f';
import {makeTactical} from './shared/tactical.js?v=4bc2fc90e3b5';
export function makeModes({scene,player,drone,ground,travel,vehicle,routes,road,ready,arm,disarm,clear,notify,sound,soloControls}){
 const byId=id=>document.getElementById(id);
 const menu=byId('modeMenu'),open=byId('modeOpen'),hud=byId('modeHud');
 const title=byId('modeTitle'),status=byId('modeStatus'),meter=byId('modeHealth'),hint=byId('modeHint');
 const units=[];
 let run,models,previous;
 const obj=new T.Object3D(),color=new T.Color();
 function box(a,x,y,z,w,h,d,c,pitch=0,yaw=0){
  const i=models.count++,s=Math.sin(a.angle),k=Math.cos(a.angle);
  obj.position.set(a.x+k*x-s*z,a.h+y,-a.y+s*x+k*z);
  obj.rotation.set(pitch,-a.angle+yaw,0,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix();
  models.setMatrixAt(i,obj.matrix);models.setColorAt(i,color.setHex(c))
 }
 const tactical=makeTactical(hud),cinema=makeCinema(),beams=[],squad=makeSquad({ground,clear,hit,beam});
 const objective=byId("modeObjective"),guide=byId('modeGuide'),axis=new T.Vector3(0,0,1),up=new T.Vector3(0,1,0),dir=new T.Vector3();
 function beam(a,b,tint){
  const start=new T.Vector3(a.x,a.h+(a.vehicle?1.75:a.air?.33:1),-a.y);
  if(a.gun&&a.kind==='soldier'){
   soldierTip(a,dir).multiplyScalar(.82).applyAxisAngle(up,-a.angle);
   start.set(a.x,a.h,-a.y).add(dir)
  }
  beams.push({start,
   end:new T.Vector3(b.x,b.h+(b.height||1.6)*.54,-b.y),tint,t:.145})
 }
 function drawBeams(dt){
  for(let j=beams.length-1;j>=0;j--){
   const b=beams[j];
   if((b.t-=dt)<0){beams.splice(j,1);continue}
   const i=models.count++;
   obj.position.lerpVectors(b.start,b.end,.5);
   obj.scale.set(.034,.034,dir.subVectors(b.end,b.start).length());
   obj.quaternion.setFromUnitVectors(axis,dir.normalize());obj.updateMatrix();
   models.setMatrixAt(i,obj.matrix);models.setColorAt(i,color.setHex(b.tint))
  }
 }
 function hit(a,power,head=false){
  if(run?.solo)return run.solo.hit(a,power,head);
  if(!run||run.film||a.hp<=0)return;
  a.hp=Math.max(0,a.hp-power);a.flash=.18;
  if(!a.hp){run.score++;sound('impact88')}
 }
 function stop(message=''){
  if(!run)return;
  const result=run;result.solo?.dispose();result.atmosphere?.dispose();result.loadout?.dispose();byId("frontFlags")?.remove();run=null;status.textContent='';
  cinema.hide();units.length=squad.members.length=beams.length=0;
  models.removeFromParent();models.geometry.dispose();models.material.dispose();models.dispose();models=null;
  hud.hidden=true;open.hidden=false;disarm(previous);
  if(message&&result.solo)notify('已退出花江突围',1700);
  else if(message)notify(result.mission.name+' · '+message+' · 已击退 '+result.score+(result.total?' / '+result.total:' · 坚持 '+Math.floor(result.t)+' 秒'),4800)
 }
 function film(index){
  run.film=index>=3?5.5:index?4.3:6;run.ending=index>=3;
  cinema.play(run.mission,index,run.score);
  sound(index===4?'land':'latch')
 }
 function skip(){
  if(!run?.film)return;
  cinema.hide();run.film=0;
  if(run.ending)stop(run.hp?(run.front?'广播恢复':'撤离成功'):'挑战结束')
 }
 function relocate(p,forced=false){
  if(!run||!forced&&Math.hypot(p.x-run.base.x,p.y-run.base.y)<78)return;
  run.base={...p,angle:p.angle};
  run.atmosphere?.dispose();run.atmosphere=makeAtmosphere(scene(),run.base,ground,run.mission.look);
  squad.members.length=0;squad.muster(run,p);
  beams.length=0;
  for(let i=units.length-1;i>=0;i--)if(Math.hypot(units[i].x-p.x,units[i].y-p.y)>76)recycle(i);
  if(run.bag&&Math.hypot(run.bag.x-p.x,run.bag.y-p.y)>65)run.bag=null
 }
 function recycle(i){
  const [unit]=units.splice(i,1);
  if(unit.hp>0&&run.front)run.retries.push(unit)
 }
 function start(type){
  if(run||!menu.open)return;
  menu.close();
  if(!ready()){notify('请先在室外地面站稳，再选择模式');return}
  const solo=type==='solo';
  previous=arm(solo);
  const p=player(),mission=solo?soloMission:type==='war'?war:zombie;
  run={mission,t:0,wave:0,hp:100,score:0,next:.55,left:mission.rounds?.[0]||0,retries:[],
    spawn:0,wait:0,follow:true,pulse:0,safe:0,shock:0,remaining:mission.periods?.[0],supplyAt:4,
    total:mission.rounds?.reduce((a,b)=>a+b)||0};
  mission.setup?.(run,{scene,ground,travel,vehicle,routes,road});
  tactical.begin(run.front);
  if(!solo)relocate(p,true);
  models=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.58,metalness:.15}),solo?2560:600);
  models.name=mission.name+' · 临时单位';models.frustumCulled=false;models.count=0;models.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene().add(models);hud.hidden=false;open.hidden=true;title.textContent=mission.name;
  status.textContent='第 1 / 3 章';meter.value=100;hint.textContent='小队集结中';guide.textContent=objective.textContent='';
  if(solo){
   run.loadout=makeLoadout(scene(),vehicle);
   run.solo=makeMatch({difficulty:byId("soloDifficulty").querySelector(':checked').value,run,units,scene:scene(),player,ground,controls:soloControls(),tactical,box,beam,clear,sound,stop})
  }else film(0)
 }
 open.onclick=()=>{if(!run){menu.showModal();byId('modeCancel').focus()}};
 byId('modeCancel').onclick=()=>menu.close();
 byId('modeExit').onclick=()=>stop('已退出');
 byId('modeWar').onclick=()=>start('war');
 byId('soloDifficulty').onchange=e=>{
  byId('soloLevelInfo').textContent={
   easy:'AI 反应较慢，命中率较低 · 圈外伤害 60%',
   normal:'标准对抗 · 常规圈外伤害',
   hard:'AI 反应快，提前进圈 · 圈外伤害 135%'
  }[e.target.value]
 };
 byId('modeSolo').onclick=()=>start('solo');
 byId('modeZombie').onclick=()=>start('zombie');
 function spawn(p){
  const old=run.retries[0],def=old||run.mission.enemy(run),{air,vehicle,hp}=def;
  // Select on the ground plane even when the player is jumping or flying.
  const floor=road(p.x,p.y),center={...p,h:floor};
  for(let i=0;i<24;i++){
   const a=p.angle+(Math.random()-.5)*(i<4&&run.spawn%3===0?1.8:6.28);
   const d=def.range+Math.random()*9+(i>=15?9:0),x=p.x+d*Math.sin(a),y=p.y+d*Math.cos(a);
   const h=ground(x,y);
   if(!squad.fits(x,y,h,vehicle)||Math.abs(floor-h)>4.5||units.some(b=>Math.hypot(b.x-x,b.y-y)<(vehicle||b.vehicle?5:1.62)))continue;
   const u={...def,appearance:run.mission.appearance,x,y,h:h+(air?2.55:0),angle:a+Math.PI,max:old?.max??hp,id:old?.id??run.spawn,
    flash:0,attack:.54,halfWidth:vehicle?1.28:air?.79:.36,halfLength:vehicle?(def.kind==='tank'?2.93:2.1):air?.57:.38,
    stride:0,height:vehicle?2.05:air?.7:1.53,stuck:0};
   if(!clear(center,u))continue;
   units.push(u);
   if(old)run.retries.shift();else{run.spawn++;if(run.front)run.left--}
   run.wait=0;return
  }
  if(++run.wait===4)notify('此处空间不足，前往室外空地或按 M 转移',2300)
 }
 function advance(a,p,dt){
  const {air}=a,goal=p;
  const dx=goal.x-a.x,dy=goal.y-a.y,d=Math.hypot(dx,dy);
  a.angle=Math.atan2(dx,dy);a.flash-=dt;a.attack-=dt;
  if(air)a.h=road(a.x,a.y)+2.56+.35*Math.sin(run.t*2.2+a.id);
  a.paused=d<a.reach&&Math.abs(a.h-goal.h)<(air?4:2);
  if(a.paused){
   if(a.attack<=0){
    a.attack=a.vehicle?2.55:1.65;
    if(clear(goal,a)){
     a.stuck=0;
     if(run.front||run.t>=run.safe){run.shock=1;tactical.hit(a,p);run.hp=Math.max(0,run.hp-a.damage);run.safe=run.t+.72}a.flash=.21;sound('land');
     if(run.mission.anchor)beam(a,goal,0xff6531)
    }else a.stuck+=a.attack
   }
   return
  }
  if(d<.2){a.stuck+=dt;return}
  const distance=(a.speed+run.wave*.32)*dt;
  for(const turn of [0,.68,-.68,1.26,-1.26]){
   const x=a.x+Math.sin(a.angle+turn)*distance,y=a.y+Math.cos(a.angle+turn)*distance;
   const h=ground(x,y);
   if(!squad.fits(x,y,h,a.vehicle)||!air&&Math.abs(h-a.h)>.43)continue;
   a.stride+=distance*5.6;a.x=x;a.y=y;if(!air)a.h=h;
   a.stuck=turn===0?0:a.stuck+dt;return
  }
  a.stuck+=dt
 }
 function tick(dt){
  if(!run)return;
  if(run.film){
   if(run.film<=dt)skip();else run.film-=dt;
   return
  }
  if(run.solo){
   models.count=0;run.shock=Math.max(0,run.shock-dt*2.45);
   run.solo.tick(dt);
   const p=player();
   run.loadout.update(units.filter(a=>a.hp>0&&!a.ride&&!a.healUntil&&run.solo.visible(a)&&Math.hypot(a.x-p.x,a.y-p.y)<70));
   drawBeams(dt);
   models.instanceMatrix.needsUpdate=true;if(models.instanceColor)models.instanceColor.needsUpdate=true;
   return
  }
  const p=player(),{mission}=run,view=drone()||p;
  relocate(p);
  const field=run.front;
  run.t+=dt;run.shock=Math.max(0,run.shock-dt*2.45);models.count=0;
  for(let i=units.length-1;i>=0;i--){
   const u=units[i];
   if(u.hp<=0||u.stuck>4||Math.hypot(u.x-p.x,u.y-p.y)>76)recycle(i)
  }
  const pending=field?(run.left+run.retries.length):true;
  if(pending&&units.length<(field?7:10)+run.wave*3&&run.t>=run.next){
   spawn(p);
   run.next=run.t+(run.wait?1:(field?1.18:1.44)-run.wave*.26)
  }
  run.patrols?.step(p,dt);
  const patrol=run.patrols?.near||[];
  squad.step(run,p,units,dt,patrol);
  if(field){
   for(const list of [squad.members,patrol])for(const ally of list)if(ally.vehicle)mission.draw(ally,run.t,0x59ffe9,box)
  }
  let closest=Infinity,angle=0,enemy;
  for(let i=units.length-1;i>=0;i--){
   const a=units[i];
   if(a.hp<=0){units.splice(i,1);continue}
   advance(a,p,dt);
   const eye=a.flash>0?0xfffbcc:0xff432f;
   if(a.vehicle||a.air)mission.draw(a,run.t+a.id,eye,box);
   box(a,0,a.height+.25,0,(a.vehicle?1.65:.72)*a.hp/a.max,.056,.055,eye);
   const d=Math.hypot(a.x-view.x,a.y-view.y);
   if(d<closest){closest=d;angle=Math.atan2(a.x-view.x,a.y-view.y)-p.angle;enemy=a}
  }
  run.loadout?.update(squad.members,units,patrol);
  if(!run.hp){meter.value=0;film(4);return}
  const point=field?.step(run,p,units,dt,box,notify);
  const task=field?point.text:mission.survival(run,p,ground,dt,box,notify);
  tactical.update(run,point,p.angle);
  if(objective.textContent!==task)objective.textContent=task;
  drawBeams(dt);
  models.instanceMatrix.needsUpdate=true;if(models.instanceColor)models.instanceColor.needsUpdate=true;
  meter.value=run.hp;
  const secs=field?0:Math.max(0,Math.ceil(run.remaining-1e-7+mission.periods.slice(run.wave+1).reduce((a,b)=>a+b,0)));
  const progress=field?'击退 '+run.score+'/'+run.total:'救援 '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
  const text='第 '+(run.wave+1)+' 章　'+mission.meter+' '+run.hp+'　'+progress;
  if(status.textContent!==text)status.textContent=text;
  if(field?(point.done&&!run.left&&!units.length&&!run.retries.length):run.remaining<=1e-7){
   if(++run.wave===3){film(3);return}
   if(field){run.left=mission.rounds[run.wave];run.hp=Math.min(100,run.hp+24)}
   else{run.remaining+=mission.periods[run.wave];run.safe=run.t+2}
   run.next=run.t+.65;film(run.wave)
  }
  const side=Math.cos(angle)<-.7?'后方':Math.abs(Math.sin(angle))<.24?'前方':Math.sin(angle)>0?'右侧':'左侧';
  const label={apc:'装甲车',tank:'坦克',soldier:'敌兵',drone:'无人机',zombie:'丧尸'}[enemy?.enemy];
  const info=!enemy?(field&&!pending?'前往新据点，停留 6 秒':'注意周围动向'):label+' · '+side+' '+Math.round(closest)+' 米';
  if(hint.textContent!==info)hint.textContent=info;
  const order='Z '+(run.follow?'驻守':'跟随')+'　'+(view!==p?'左键脉冲 · O 返回':'O 无人机 · Esc 暂停');
  if(guide.textContent!==order)guide.textContent=order;
 }
 return {tick,stop,skip,targets:units,team:squad.members,hit,
  get solo(){return run?.solo},
  map(sheet){
   if(run?.solo){run.solo.map(sheet);return false}
   byId('frontFlags')?.remove();
   run?.front?.map(sheet);return !!run?.front
  },
  radar(dot,ctx){
   if(run?.solo){run.solo.radar(ctx,player());return}
   for(const a of units)if(a.hp>0)dot(a,'#ce4527',4);
   for(const a of squad.members)dot(a,'#109aaa',3);
   for(const a of run?.patrols?.near||[])dot(a,'#0a6d83',5);
   for(const f of run?.front?.flags||[])dot(f,f.progress>=1?'#10af97':'#f39838',8);
   if(run?.bag)dot(run.bag,'#22ac55',6)
  },
  transfer(){if(run)relocate(player(),true)},
  frame(height,climate,light,hemi,fog){run?.atmosphere?.frame(run.t,height,climate,light,hemi,fog)},
  grade(value){value.set(run?.mission.look.grade||0,run?.shock||0,run?1-run.hp/100:0)},
  get active(){return !!run},get filming(){return !!run?.film},
  command(){
   run.follow=!run.follow;
   if(!run.follow)for(const a of squad.members)a.home={x:a.x,y:a.y};
   notify(run.follow?'小队 · 跟随我':'小队 · 原地驻守',1500)
  },
  pulse(target){
   if(!run||run.film||run.pulse>run.t)return;
   run.pulse=run.t+.42;sound('latch');
   const start=drone(),end=target?.actor;
   if(end?.enemy&&end.hp>0){
    hit(end,44);beam({...start,air:true},end,0x71ffe9)
   }else if(target?.point){
    const v=target.point;beam({...start,air:true},{x:v.x,y:-v.z,h:v.y-.54,height:1},0x71ffe9)
   }
  }
 }
}


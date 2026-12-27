import {availableOptics,opticName,loadSlot} from '../../equipment/weapons.js?v=b5b4be346bc5';
import * as T from '../../../vendor/three.js';
import {sameSpace} from './interiors.js?v=38e9fccc595d';
import {bearing,distance} from './field.js?v=19431e6d17fb';

const $=id=>document.getElementById(id);
function write(id,s){const el=$(id);if(el.textContent!==s)el.textContent=s}
const duration=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const arrow=(a,b)=>'↑↗→↘↓↙←↖'[(Math.round((bearing(a,b)-a.angle)*4/Math.PI)%8+8)%8];
const guide=(a,b)=>arrow(a,b)+' '+Math.ceil(distance(a,b))+' m';

import {makeFlight} from './flight.js?v=647d952e4090';
export function makeDisplay(scene,state,box){
 const {zone,flight:f,field,run,loot,guns,bag,line}=state;
 const wall=new T.Mesh(new T.CylinderGeometry(1,1,1,128,1,true),
  new T.MeshBasicMaterial({color:0x2697ff,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false}));
 scene.add(wall);
 const air=makeFlight(scene);
 const root=document.createElement('section');root.id='soloHud';
 root.innerHTML=`<div id="soloCompass"></div><div id="soloFeed"></div>
 <div id="soloTravel"></div><div id="soloPrompt"></div><div id="soloAmmo"></div><div id="soloPack" hidden></div>
 <aside id="soloPain"></aside><aside id="soloVitals" hidden><i></i><b></b><span></span></aside><div id="soloHit" hidden>╳</div>`;
 document.body.append(root);document.body.classList.add('solo');
 $('modeHud').dataset.theatre='solo';write('modeTitle','花江突围 · '+state.level.name);
 const old=[$('atlasTitle').textContent,$('mapButton').textContent,$('radar').title,$('mapImage').ariaLabel];
 write('atlasTitle','花江突围 · 战术地图');write('mapButton','战术地图 M');
 $('radar').title='点击标点';$('mapImage').ariaLabel='点击地图设置行进标记';
 const map=document.createElement('canvas');map.width=map.height=1800;map.id='soloMap';
 const end=document.createElement('dialog');end.id='soloEnd';document.body.append(end);
 function describe(b){
  return [guns[b.gun].name+' ×'+b.ammo,b.lens?opticName(b.lens)+' 镜':'',b.armour?'护甲 '+Math.ceil(b.armour):'',b.meds?'医疗包 ×'+b.meds:'',
   b.grenades?'手榴弹 ×'+b.grenades:''].filter(Boolean).join('  ·  ')
 }
 function paint(ctx,x,y,scale){
  const w=ctx.canvas.width,c=w/2;
  ctx.save();ctx.translate(c-x*scale,c+y*scale);ctx.scale(scale,-scale);
  const ring=(a,r,fill,stroke)=>{
   ctx.beginPath();ctx.arc(a.x,a.y,r,0,Math.PI*2);
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   ctx.strokeStyle=stroke;ctx.lineWidth=(w>250?5:4)/scale;ctx.stroke()
  };
  const z=zone.current;
  ctx.beginPath();ctx.rect(x-c/scale,y-c/scale,w/scale,w/scale);
  ctx.arc(z.x,z.y,z.r,0,2*Math.PI);ctx.fillStyle='#133c8d6b';ctx.fill('evenodd');
  ring(z,z.r,null,'#0086ef');ring(zone.next,zone.next.r,'#ffffff22','#fff');
  if(f.phase==='plane'){
   ctx.beginPath();ctx.moveTo(line[0].x,line[0].y);ctx.lineTo(line[1].x,line[1].y);
   ctx.strokeStyle='#783828';ctx.setLineDash([10,6]);ctx.stroke();ctx.setLineDash([])
  }
  const marker=(p,t,color)=>{
   ctx.save();ctx.translate(p.x,p.y);ctx.scale(1/scale,-1/scale);
   const r=w===240?11:26;
   ctx.fillStyle=color;ctx.strokeStyle='#102129';ctx.lineWidth=2;
   ctx.beginPath();ctx.roundRect(-r,-r,2*r,2*r,4);ctx.fill();ctx.stroke();
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+r*1.5+'px sans-serif';
   ctx.fillStyle='#112427';ctx.fillText(t,0,.5);ctx.restore()
  };

  for(const a of loot){
   if(a.room&&!sameSpace(state.position||{},a))continue;
   if(a.kind==='air')ring(a,10,'#ed4820','#fff');
   else if(w===240&&Math.hypot(a.x-x,a.y-y)<52)ring(a,4.8,a.kind==='drop'?'#323639':'#ffae00','#fff')
  }
  for(const r of state.rooms){
   if(Math.abs(r.x-x)*scale>w/2+24||Math.abs(r.y-y)*scale>w/2+24)continue;
   marker(r,r.library?'图':'楼','#6bf1d5')
  }
  for(const q of state.boats)if(Math.abs(q.x-x)*scale<w/2&&Math.abs(q.y-y)*scale<w/2)marker(q,'船','#62bcff');
  for(const car of state.cars)if(!car.driver)marker(car,'车','#ffe38d');
  if(state.mark)ring(state.mark,6,'#ffe345','#3a2a09');
  ctx.restore()
 }
 let span=690;
 function point(du,dv){return {x:field.center.x+du*span,y:field.center.y+dv*span}}
 function atlas(sheet){
  const p=state.position||f,{x,y}=field.center;
  span=Math.max(690,2.25*distance(field.center,p));
  sheet.append(map);
  const ctx=map.getContext('2d'),w=map.width,scale=w/span;
  ctx.fillStyle='#aec6c7';ctx.fillRect(0,0,w,w);
  ctx.drawImage($('mapImage'),(1200+x-span/2)*.75,(1200-y-span/2)*.75,span*.75,span*.75,0,0,w,w);
  paint(ctx,x,y,scale);
  $('you').style.left=(50+(p.x-x)*100/span)+'%';
  $('you').style.top=(50-(p.y-y)*100/span)+'%';
  ctx.fillStyle='white';ctx.font='bold 42px sans-serif';ctx.fillText('▲ 北',w-150,80);
  ctx.fillRect(55,w-50,100*scale,6);ctx.fillText('100 m',55,w-70);
  write('mapHint','蓝圈为当前边界，白圈为下一安全区。全校开放 '+state.rooms.length+' 栋，青色楼标可进入，黄色车标可驾驶。点击标点。')
 }
 function mark(x,y){
  state.mark=state.mark&&distance(state.mark,{x,y})<13?null:{x,y};
  if(map.isConnected)atlas($('sheet'))
 }
 function draw(p){
  const z=zone.current,s=state;s.position=p;
  wall.position.set(z.x,42,-z.y);wall.scale.set(Math.max(.05,z.r),100,Math.max(.05,z.r));
  air.draw(f,p,loot.find(a=>a.falling));
  if(!p.room)for(const m of s.mines){
   if(distance(p,m)>36)continue;
   box(m,0,.055,0,.48,.095,.38,0x474f35);
   box(m,0,.121,0,.29,.047,.26,0x8b865a);
   box(m,0,.16,0,.093,.035,.093,Math.sin(run.t*9)>0?0xff4d1d:0x9a321e)
  }
  if(!p.room)for(const r of s.rooms){
   if(distance(r,p)>100)continue;
   box(r,0,1.4,0,.09,2.8,.09,0x29ecd2);
   box(r,0,2.96,0,.76,.31,.76,0x59ffe1)
  }
  if(!p.room)for(const car of s.cars){
   if(!car.driver&&distance(p,car)<85)box(car,0,2.3,0,.53,.17,.53,0xffd049)
  }
  for(const a of loot){
   if(!sameSpace(p,a))continue;
   if(distance(a,p)>115&&a.kind!=='air')continue;
   const special=a.kind==='air',c=special?0xff4426:a.kind==='drop'?0xabb7bc:0xffc34b;
   const k=special?1.6:1;
   box(a,0,.24*k,0,.94*k,.47*k,.63*k,0x36474b);
   box(a,0,.49*k,0,.97*k,.1*k,.67*k,c);
   box(a,0,.27*k,0,.12*k,.53*k,.68*k,c);
   if(!a.falling)box(a,0,special?5:1.09+.1*Math.sin(run.t*3),0,.07,special?9:.54,.07,c)
  }
  const degrees=(Math.round(p.angle*180/Math.PI)%360+360)%360;
  const cardinal=['北','东北','东','东南','南','西南','西','西北'][Math.round(degrees/45)%8];
  write('soloCompass',cardinal+'  '+String(degrees).padStart(3,'0')+'°'+(s.mark?'   ◆ '+guide(p,s.mark):''));
  write('modeStatus','存活 '+s.alive+' / '+s.count+'　淘汰 '+run.score+'　'+duration(run.t));
  $('modeHealth').value=run.hp;
  const age=s.injury?run.t-s.injury.time:Infinity;
  const strength=age<.65?(1-age/.65)**2*Math.min(.86,.26+s.injury.loss*.012):0;
  const pain=$('soloPain'),vitals=$('soloVitals');
  pain.style.opacity=Math.min(.89,strength+(run.hp<30?.14+.065*Math.sin(run.t*6):0));
  pain.style.setProperty('--angle',((s.injury?.angle??p.angle)-p.angle)+'rad');
  vitals.hidden=run.hp>=100&&age>1.5;
  if(!vitals.hidden){
   const remaining=Math.max(0,1-Math.max(0,age-.3)/.84);
   vitals.children[0].style.width=(run.hp+Math.max(0,(s.lastHP||0)-run.hp)*remaining**2)+'%';
   vitals.children[1].style.width=run.hp+'%';
   vitals.children[1].style.background=run.hp<30?'#ef604b':run.hp<60?'#f2b550':'#65d5b6';
   vitals.lastChild.textContent='生命 '+Math.ceil(run.hp)+(age<1.14?'   −'+Math.ceil(s.injury.loss):'')
  }
  write('soloFeed',s.feed.filter(a=>run.t-a.t<6).map(a=>a.s).join('\n'));
  $('soloHit').hidden=!(run.t<s.hit);
  root.classList.toggle('danger',!!s.outside);
  if(f.phase!=='ground'){
   const plane=f.phase==='plane',fall=f.phase==='fall';
   write('modeObjective',field.name+' · '+(plane?'航线剩余 '+Math.ceil(376/31-f.time)+' 秒':'高度 '+Math.ceil(f.h)+' m'));
   write('modeHint',plane?'选择跳机时机，航线末端自动跳机':fall?'48 米自动开伞':'低空自动寻找可通行落点');
   write('modeGuide','M 战术地图　Esc 暂停');
   write('soloPrompt',plane?'空格 / F　跳机　·　M 查看航线':fall?'空格 / F　开伞':f.h>28?'降落伞已展开':'自动引导中');
   write('soloAmmo',plane?'空中部署  /  单人 · '+s.count+' 人场':f.h>28?'WASD 调整落点':'即将着陆');
   return
  }
  const b=bag[s.active],near=s.near;
  const {room,door,car}=s.interact||{};
  const closest=list=>list.reduce((a,b)=>!a||distance(p,b)<distance(p,a)?b:a,null);
  const building=closest(s.rooms),vehicle=closest(s.cars.filter(c=>!c.driver));
  const tags=[];
  if(room)tags.push(room.name+' '+p.floor+'F　T 返回门前');
  else{
   if(building)tags.push(door?'T 进入'+door.name:building.name.slice(0,9)+' '+guide(p,building));
   if(!p.car&&vehicle)tags.push(car?'E 驾驶':'车辆 '+guide(p,vehicle))
  }
  write('soloTravel',s.warning?'⚠ 附近有地雷，注意草丛红灯':tags.join('　'));
  write('modeObjective',(s.outside?'圈外失血  ·  ':'')+'第 '+(zone.index+1)+' 圈　'+(zone.moving?'收缩中 ':'收缩前 ')+duration(zone.seconds));
  const d=distance(p,zone.next)-zone.next.r;
  write('modeHint',(d>0?'进圈 '+arrow(p,zone.next)+' '+Math.ceil(d)+' m':'已在下个安全区')+'　生命 '+Math.ceil(run.hp)+'　甲 '+Math.ceil(s.armour));
  write('modeGuide',p.car?'W/S 加速倒车　A/D 转向　M 地图':'M 地图  Tab 背包  H 药 ×'+s.meds+'  Esc 暂停');
  if(p.wet){
   write('soloTravel',p.waterLabel);
   write('modeGuide',p.boat?'W/S 前进倒退　A/D 转向　Shift 加速':'WASD 游泳　Shift 加速　空格上浮');
   write('soloPrompt',p.boat?'空格刹车　停稳后 E 下船':(p.launch?'E 上船　':'')+'C 潜水 / 上浮');
   write('soloAmmo','水上行动　上岸恢复装备');$('soloPack').hidden=true;return
  }
  if(p.launch)write('soloTravel','E 驾驶游艇');
  if(p.car){
   write('soloAmmo',Math.round(Math.abs(p.velocity)*3.6)+' km/h　空格刹车　E 下车');
   write('soloPrompt',run.t<s.until?s.notice:'');$('soloPack').hidden=true;return
  }
  write('soloAmmo',b?'['+(s.loadout.indexOf(s.active)+1)+'] '+guns[s.active].name+'   '+b.mag+' / '+b.reserve+'　'+(s.active==='grenade'?'左键投掷':opticName(b.zoom)+'　R 换弹'):'空手　寻找金色物资箱');
  const a=s.action;
  const replaced=near&&s.loadout[loadSlot(s.loadout,s.active,near.gun)];
  const prompt=near&&replaced&&near.gun!==replaced?'F 替换 '+guns[replaced].name+' → ':'F 拾取　';
  write('soloPrompt',a?a.type+'　'+(a.end-run.t).toFixed(1)+' s':near?prompt+describe(near):
   run.t<s.until?s.notice:s.closest&&(!b||distance(p,s.closest)<15)?'物资箱  '+guide(p,s.closest):'');
  $('soloPack').hidden=!s.open;
  if(s.open){
   const list=s.loadout.filter(k=>bag[k]);
   const panel=$('soloPack'),wide=list.length>8||innerHeight<540;
   const lenses=availableOptics(s.active,s.optics).map(n=>b?.zoom===n?'【'+opticName(n)+'】':opticName(n)).join(' ');
   const content='<strong>随身装备　'+list.length+' 件　 /　Tab 收起</strong><section>'+
    (list.map(k=>{
     const v=bag[k],g=guns[k];
     return '<div class="'+(k===s.active?'active':'')+'">['+(s.loadout.indexOf(k)+1)+'] '+g.name+'<span>'+v.mag+' / '+v.reserve+'</span></div>'
    }).join('')||'靠近物资按 F 拾取')+
    '</section>H / 5 医疗包 ×'+s.meds+'　护甲 '+Math.ceil(s.armour)+'\n1 / 2 主武器　3 手枪　4 投掷物　Q 轮换'+
    (lenses?'\nB 切镜　'+lenses+'\n开镜后用滚轮调倍率':'');
   if(panel.last!==content||panel.classList.contains('wide')!==wide){
    panel.last=content;panel.classList.toggle('wide',wide);
    panel.style.setProperty('--rows',Math.max(1,Math.ceil(list.length/(wide?2:1))));
    panel.innerHTML=content
   }
  }
 }
 function result(stop,cause){
  root.hidden=true;$('modeHud').hidden=true;
  end.innerHTML=`<small>花江突围 · ${state.level.name}　 /　 ${field.name}</small><h2>${run.hp?'最终幸存者':'本局结束'}</h2>
   <strong>#${state.alive} <small>/ ${state.count}</small></strong>
   <p>${cause||'安全区内只剩下你'}<br>淘汰 ${run.score} 人　存活 ${duration(run.t)}</p>
   <button>返回自由漫游</button>`;
  end.querySelector('button').onclick=()=>stop();
  end.oncancel=e=>{e.preventDefault();stop()};end.showModal()
 }
 return {draw,describe,map:atlas,mark,point,radar:(ctx,p)=>paint(ctx,p.x,p.y,240/325),result,
  dispose(){
   document.body.classList.remove('solo');root.remove();map.remove();end.close();end.remove();
   wall.removeFromParent();wall.geometry.dispose();wall.material.dispose();air.dispose();
   write('atlasTitle',old[0]);write('mapButton',old[1]);$('radar').title=old[2];$('mapImage').ariaLabel=old[3]
  }
 }
}

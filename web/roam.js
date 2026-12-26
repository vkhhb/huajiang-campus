import * as T from './vendor/three.js';

// Merge fixed accents by attachment point. Eyelids and hair retain their own pivots.
export function dressStudent({head,body,limbs,girl,piece,rod,vehicleMesh}){
 const eyes=new T.Group(),face=new T.Group(),jacket=new T.Group(),ribbons=new T.Group();
 const fabric=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
 function attach(parent,group,name){
  const mesh=vehicleMesh(group);mesh.name=name;mesh.material=fabric;parent.add(mesh);return mesh
 }
 const dark=0x273345,light=0xfff6df,stitch=0xffc37e;
 for(const s of [-1,1]){
  const x=s*.056;
  piece(eyes,'ball',0xfff1dc,x,0,-.148,.035,.039,.016);
  piece(eyes,'ball',0x613f31,x,0,-.154,.028,.035,.015);
  piece(eyes,'ball',0x231d24,x,.001,-.16,.020,.027,.01);
  piece(eyes,'ball',0xfffdfa,x-.004,.008,-.165,.008,.009,.006);
  piece(face,'ball',0xe19779,.144*s,.011,-.013,.019,.043,.015);
  const cheek=piece(face,'ball',0xe99879,s*.086,-.009,-.126,.04,.014,.009);
  cheek.rotation.y=-s*.65;
  piece(face,'ball',0x493639,s*.126,.073,-.068,.038,.109,.05,-s*.24);
  for(let i=0;i<2;i++)piece(face,'ball',0x543c34,s*(.025+.035*i),.151,-.147+i*.008,.018,.065,.013,-.42);
  rod(jacket,dark,.016,[s*.078,.526,-.06],[0,.443,-.155]);
  piece(jacket,'box',light,.146*s,.369,-.134,.043,.025,.013,-s*.17);
  piece(jacket,'box',dark,.146*s,.363,-.142,.028,.009,.007,-s*.17);
  piece(jacket,'box',stitch,s*.092,.249,.351,.017,.024,.012);
  rod(jacket,0x915842,.009,[s*.126,.266,.32],[s*.12,.185,.334]);
  piece(jacket,'ball',light,.171*s,.278,.227,.044,.033,.056);
  piece(ribbons,'ball',0xffc1a4,.181*s,.015,-.026,.049,.04,.032);
  for(let i=0;i<2;i++)piece(ribbons,'ball',0x583e40,s*(.145+.019*i),-.129,-.011,.013,.163,.013,s*.10);
  const foot=limbs.find(j=>j.s===s).foot;
  piece(foot,'box',light,.065*s,-.055,-.072,.007,.014,.162);
  piece(foot,'box',dark,.066*s,-.039,-.08,.009,.014,.056,.0,.0).rotation.x=.35
 }
 rod(jacket,0x747b7c,.009,[0,.44,-.155],[0,.114,-.144]);
 piece(jacket,'box',0xf1b356,0,.412,-.16,.015,.032,.011);
 piece(jacket,'box',dark,.083,.388,-.15,.061,.062,.012);
 piece(jacket,'box',light,.083,.39,-.157,.041,.026,.006);
 piece(jacket,'box',light,0,.22,.351,.104,.018,.007);
 piece(jacket,'box',dark,0,.219,.355,.055,.008,.004);
 const gaze=attach(head,eyes,'眼睑与虹膜');gaze.position.y=.026;
 attach(head,face,'耳廓与发梢');attach(body,jacket,'校徽、领口与背包配件');attach(girl,ribbons,'发绳与发束');
 let time=0;
 return (dt,pace,step,portrait)=>{
  time+=Math.min(dt,.08);
  const p=time%4.73;
  gaze.scale.y=portrait?1:1-.91*Math.max(0,1-Math.abs(p-3.12)/.091,1-Math.abs(p-3.44)/.073);
  girl.rotation.x=.055*Math.sin(time*2)+pace*.19*Math.sin(2*step-.6);
  girl.rotation.z=.072*pace*Math.sin(step-.45)
 }
}

// The same facial palette and equipment are used for pedestrians and seated NPCs.
export function studentFace(oval,id,skin,hair,h,z,blink,rider=false){
 const ink=0x261f24;
 oval(skin,0,h-.019,z-.137,.015,.022,.017);
 oval(0x984c41,0,h-.055,z-.132,.024,.005,.006);
 for(const s of [-1,1]){
  const x=s*.053;
  oval(ink,x,h+.01,z-.131,.013,.016*blink,.011);
  if(blink>.7)oval(0xfff6e5,x-.003,h+.016,z-.141,.004,.004,.003);
  oval(hair,x,h+.043,z-.127,.027,.006,.006,0,0,-s*.13);
  oval(skin,.132*s,h-.012,z+.011,.02,.037,.024);
  if(!rider)oval(hair,.12*s,h+.035,z-.036,.021,.063,.034,0,0,-.13*s);
  if(id%5===0){
   oval(0x333f4e,x,h+.004,z-.14,.044,.029,.006);
   oval(0x455461,x,h+.009,z-.145,.038,.02,.003)
  }
 }
 if(id%5===0)oval(ink,0,h+.006,z-.141,.017,.004,.005);
 if(!rider){
  for(let k=-1;k<=1;k++)oval(hair,.048*k,h+.106,z-.094,.051,.046,.046,0,0,.34);
  if(id%4===2)oval(hair,0,h+.174,z+.076,.086,.077,.082)
 }
}
// A small, reusable local population. Validate short walking segments only on relocation.
export function makeNeighbors(){
 let next=0,cursor=0,serial=0,miss=0;
 const local=[];
 return function populate({actors,x,y,angle,valid,now,active}){
  if(!active){
   if(local.length){
    for(const a of local){const i=actors.indexOf(a);if(i>=0)actors.splice(i,1)}
    local.length=0
   }
   return
  }
  if(now<next)return;
  next=now+320;
  let count=0;
  for(const a of actors)if(!a.car&&a.rendered&&Math.hypot(a.x-x,a.y-y)<29)count++;
  if(count>=9){miss=0;return}
  miss=count?0:Math.min(7,miss+1);
  for(let i=0;i<12&&count<9;i++){
   const free=local.find(a=>!a.impulse79&&!a.fall&&Math.hypot(a.x-x,a.y-y)>47);
   if(!free&&local.length>=14)break;
   const n=cursor++,theta=angle+Math.sin(n*2.4)*(n%3?2.9:.52);
   const r=12+(n*7.31)%(14+miss*4),X=x+r*Math.sin(theta),Y=y+r*Math.cos(theta);
   if(local.some(a=>Math.hypot(a.x-X,a.y-Y)<4.3))continue;
   const heading=theta+Math.cos(n*1.9)*1.7,dx=Math.sin(heading),dy=Math.cos(heading);
   let h=valid(X,Y);if(!Number.isFinite(h))continue;
   let length=0;
   for(let j=1;j<=16;j++){
    const z=valid(X+dx*j*.62,Y+dy*j*.62);
    if(!Number.isFinite(z)||Math.abs(z-h)>.35)break;
    h=z;length=j*.62
   }
   if(length<3.6)continue;
   const id=free?.id??800+serial++;
   const a=Object.assign(free||{},{id,x:X,y:Y,s:0,dir:1,speed:.9+(id%5)*.085,stride:n,length,
    point:t=>[X+t*dx,Y+t*dy],paused:false,rendered:false});
   if(!free){local.push(a);actors.push(a)}
   count++
  }
 }
}
export function hallWalkers(hall,time,draw){
 const path=hall.path;

 for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[X,Y]=path[i],l=Math.hypot(X-x,Y-y);
  if(l<5)continue;
  const total=Math.max(1,Math.round(l/13));
  for(let k=0;k<total;k++){
   const id=200+i*11+k,walker=hall.walkers?.get(id);
   if(walker?.fall)walker.pause=(walker.pause||0)+time-walker.lastTime;
   const walking=time-(walker?.pause||0);
   const step=(walking*(.97+.07*(id%4))+k*17+i*5)%(2*(l-3));
   const dir=step<l-3?1:-1,d=1.5+Math.min(step,2*(l-3)-step);
   draw(id,x+((X-x)*d+(Y-y)*.65*dir)/l,y+((Y-y)*d-(X-x)*.65*dir)/l,Math.atan2(X-x,Y-y)+(dir<0?Math.PI:0),walking*5.6+id)
  }

 }
}
// Count submitted campus views, not idle callbacks, shadow passes or previews.
export function frameMeter(){
 const tag=document.createElement('span');
 tag.id='campusFPS';tag.setAttribute('aria-label','场景帧率');
 tag.style.cssText='position:fixed;left:7px;top:3px;z-index:29;padding:1px 5px;border-radius:4px;pointer-events:none;background:#10242996;color:#fff;font:500 11px/14px monospace;font-variant-numeric:tabular-nums';
 document.body.append(tag);tag.hidden=true;
 let count=0,start=0;
 function reset(){tag.hidden=true;count=start=0}
 document.addEventListener('visibilitychange',reset);
 return paused=>{
  if(paused){if(start)reset();return}
  const now=performance.now();
  if(!start){start=now;return}
  count++;
  if(now-start<500)return;
  const text=Math.round(count*1000/(now-start))+' FPS';
  if(tag.textContent!==text)tag.textContent=text;
  tag.hidden=false;start=now;count=0
 }
}
// A watchdog independent of the rendering loop. Undo is always executed on
// the main thread, never by reloading the page or deleting player data.
export function createWatchdog({ready,recovered,timeout=3000,settle=2400}){
 let pending=null,serial=0,busy=false,worker=null,timer=0,lastSent=0;
 function monitor(){
  let alarm;
  self.onmessage=({data})=>{
   clearTimeout(alarm);
   if(data)alarm=setTimeout(()=>self.postMessage(data.id),data.timeout)
  }
 }
 function clear(){
  pending=null;
  clearInterval(timer);timer=0;
  worker?.postMessage(null)
 }
 function check(id,frame=false){
  if(!pending||id!==pending.id)return;
  if(document.hidden){clear();return}
  const now=performance.now();
  if(now-pending.beat>=timeout){
   const {undo,label}=pending;
   clear();busy=true;
   try{undo();recovered(label)}
   catch(e){console.warn('回退失败',e)}
   finally{busy=false}
   return
  }
  if(!frame)return;
  pending.beat=now;
  if(now-pending.start>=settle){clear();return}
  if(worker&&now-lastSent>250){
   lastSent=now;worker.postMessage({id,timeout})
  }
 }
 function start(){
  let url;
  try{
   url=URL.createObjectURL(new Blob(['('+monitor.toString()+')()'],{type:'text/javascript'}));
   worker=new Worker(url);
   worker.onmessage=({data})=>check(data);
   worker.onerror=()=>{worker?.terminate();worker=null}
  }catch{}finally{if(url)URL.revokeObjectURL(url)}
 }
 document.addEventListener('visibilitychange',clear);
 window.addEventListener('pagehide',()=>{clear();worker?.terminate();worker=null});
 return {
  arm(label,undo){
   if(busy||!ready()||document.hidden)return;
   if(!worker&&!serial)start();
   const now=performance.now(),id=++serial;
   pending={id,label,undo,start:now,beat:now};
   lastSent=now;worker?.postMessage({id,timeout});
   // Also catch a stopped animation loop or a browser blocking blob workers.
   if(!timer)timer=setInterval(()=>{if(pending)check(pending.id)},250)
  },
  frame(){if(pending)check(pending.id,true)}
 }
}
// Keep the most recent requested values. Expensive WebGL changes only run
// once, on a frame after a burst of keyboard, slider or pointer events.
export function afterInput(commit,delay){
 let timer=0,frame=0;
 return ()=>{
  clearTimeout(timer);
  if(frame){cancelAnimationFrame(frame);frame=0}
  timer=setTimeout(()=>{timer=0;frame=requestAnimationFrame(()=>{frame=0;commit()})},delay)
 }
}

// Local axes fitted to the campus footprints. Open gallery is on the right.
export const axes={"614473430": [[-192.439, 908.518], [-241.498, 912.658]],
"614473431": [[-194.858, 880.944], [-243.513, 886.245]],
"614473434": [[-28.174, 826.923], [-67.198, 868.564]],
"614473435": [[-111.066, 837.565], [-54.336, 794.181]],
"614473436": [[-144.59, 801.814], [-67.438, 765.884]],
"614473437": [[-74.896, 747.434], [-160.175, 773.051]],
"621474561": [[-179.012, 865.743], [-139.005, 843.561]],
"621474562": [[-113.058, 885.717], [-162.144, 903.541]],
"621474563": [[-154.878, 702.106], [-196.349, 717.644]],
"621945213": [[-99.012, 684.0], [-144.718, 697.837]],
"621945214": [[-214.478, 679.795], [-169.325, 668.81]],
"621945215": [[-155.611, 662.376], [-109.423, 648.658]],
"621945216": [[-174.847, 641.982], [-224.4, 650.241]],
"621945217": [[-110.18, 631.929], [-153.476, 638.851]],
"621945218": [[-179.572, 615.383], [-230.695, 615.728]],
"621945219": [[-111.619, 603.596], [-156.182, 610.641]],
"621945727": [[106.511, 906.973], [62.937, 911.714]],
"621945728": [[101.866, 874.191], [42.027, 872.164]],
"621945729": [[172.087, 912.445], [130.005, 918.433]],
"621945730": [[124.163, 875.801], [186.37, 867.428]],
"621945731": [[168.498, 851.11], [121.487, 858.151]],
"621946475": [[220.995, 836.094], [171.01, 811.623]],
"621946476": [[195.846, 759.886], [247.247, 782.173]],
"621946477": [[203.945, 724.119], [260.025, 733.844]],
"621946478": [[274.783, 710.047], [208.525, 691.15]],
"621946479": [[282.889, 681.777], [216.837, 662.764]],
"624036625": [[-618.549, 298.206], [-564.914, 225.254]],
"624036626": [[-674.559, 102.937], [-635.168, 92.488]],
"624036627": [[-703.259, 65.883], [-650.289, 51.001]],
"624036629": [[-656.207, 20.649], [-731.545, 20.71]],
"624036630": [[-790.0, -71.849], [-745.333, -49.847]],
"624036631": [[-700.068, -139.12], [-622.898, -99.499]],
"624036632": [[-805.764, -131.647], [-729.492, -143.308]],
"627698707": [[-226.803, -627.094], [-159.735, -612.739]],
"627698708": [[-262.574, -538.268], [-183.695, -532.741]],
"627698709": [[-330.343, -587.106], [-262.003, -636.322]],
"627698710": [[-296.495, -496.125], [-361.55, -448.129]],
"692519519": [[-652.52, -27.608], [-728.056, -28.433]],
"724218273": [[-679.24, -181.097], [-605.719, -136.977]],
"724218274": [[-755.561, -188.389], [-712.752, -185.151]],
"941807701": [[-656.848, -252.738], [-593.33, -211.941]],
"941807702": [[-634.037, -287.827], [-570.695, -247.658]],
"941807703": [[-553.886, -272.963], [-619.226, -314.044]],
"1243607535": [[-586.244, -368.102], [-521.788, -327.34]],
"1243607536": [[-505.666, -353.575], [-560.647, -389.488]],
"1243607540": [[-510.299, -428.573], [-470.49, -402.71]],
"1417165892": [[-757.491, -369.571], [-781.954, -363.224]],
"1417165893": [[-734.402, -375.562], [-757.305, -369.62]],
"1417165894": [[-709.53, -386.427], [-731.635, -381.743]],
"1417165895": [[-686.661, -392.039], [-709.287, -386.531]],
"1417165896": [[-777.994, -403.616], [-799.248, -399.42]],
"1417165897": [[-779.313, -411.085], [-757.25, -415.948]],
"1417165898": [[-729.438, -417.886], [-752.793, -411.853]],
"1417165899": [[-706.635, -424.264], [-728.857, -417.995]],
"1417165900": [[-821.95, -438.784], [-800.87, -443.748]],
"1417165901": [[-800.79, -444.774], [-778.717, -449.972]],
"1417165902": [[-775.573, -453.89], [-753.942, -459.872]],
"1417165903": [[-728.941, -459.103], [-751.614, -452.833]],
"1417165904": [[-729.45, -334.073], [-776.517, -323.515]],
"1417175069": [[-252.506, -476.756], [-293.959, -511.425]],
"1417175070": [[-248.984, -415.041], [-314.763, -365.018]],
"1417178990": [[-231.838, -256.276], [-300.003, -349.181]],
"1417180485": [[348.944, -621.901], [466.002, -622.239]],
"1417192551": [[649.645, -26.281], [530.681, 11.124]],
"r20356377": [[755.832, 95.579], [779.091, 25.763]],
"r20356378": [[493.41, -128.392], [428.534, -241.969]]};

export const storey=3.95;
const N=12,run=.28,D=N*run,rise=storey/(2*N),W=1.86;
export function installAxes(db,site){
 for(const row of db){
  const id=row[8],pair=axes[id];if(!pair||site.halls[id])continue;
  const [[x,y],[X,Y]]=pair,a=Math.atan2(X-x,Y-y),dx=Math.sin(a)*2,dy=Math.cos(a)*2;
  site.halls[id]=[[x+dx,y+dy],[X-dx,Y-dy]];
  site.doors[id]=[[x,y,a+Math.PI],[X,Y,a]]
 }
}

// The same dimensioned tread index drives the solid top, stair collision and landing transfer.
export function stairAt(hall,x,y){
 for(const s of hall.stairs||[]){
  const X=x-s.x,Y=y-s.y,u=X*s.c-Y*s.s,t=X*s.s+Y*s.c;
  if(t>=-.69&&t<=D+1.68&&Math.abs(u)<=W+.02)return {s,u,t}
 }
}
export function canStep(hall,x,y,camera=false){
 const at=stairAt(hall,x,y);
 if(!at)return;
 const {s,u,t}=at;
 if(t<-.39)return true;
 if(Math.abs(u)>W-.2||t>D+1.39)return false;
 if(camera)return true;
 if(t<D+.32&&t>-.26&&Math.abs(u)<.32)return false;
 if(t>-.24&&(u<0?hall.floor===hall.row[7]:hall.floor===1)&&!hall.track)return false;
 if(t<=1e-6)return true;
 const track=hall.track;
 if(!track||track.s!==s)return u<0?hall.floor<hall.row[7]:hall.floor>1;
 return t>D||track.side===Math.sign(u)
}
export function stepFloor(hall,x,y,transfer){
 const at=stairAt(hall,x,y);
 if(!at||at.t<=1e-6){
  const q=hall.track;hall.track=null;
  if(q&&q.side===q.delta){const height=hall.level+q.delta*storey;transfer(q.delta);return height}
  return hall.level
 }
 const {s,u,t}=at;
 const q=hall.track??={s,side:Math.sign(u),delta:u<0?1:-1};
 if(t>D+.19&&Math.abs(u)>.16)q.side=Math.sign(u);
 const n=Math.min(N,Math.ceil((t-1e-7)/run));
 const returning=q.side===q.delta;

 return hall.level+q.delta*(returning?2*N-n:n)*rise
}
export function stairSites(outline,count,floor){
 // Ignore the short entrance extensions on the ground floor.
 const sides=[];
 for(let j=floor===1?1:0;j<count-(floor===1?2:1);j++){
  const [x,y]=outline[j],[X,Y]=outline[j+1],len=Math.hypot(X-x,Y-y);
  if(len>6.4)sides.push({j,x,y,len,c:(X-x)/len,s:(y-Y)/len})
 }
 const a=sides[0],b=sides.at(-1);
 if(!a)return [];
 return [a,b].map((e,i)=>{
  const inset=Math.min(e.len*(a===b?.24:.5),4.65),at=i?e.len-inset:inset;
  return {...e,at,x:e.x+e.c*at,y:e.y-e.s*at,number:i+1}
 })
}

// t measures distance into the stairwell. Use the same slope for the
// handrail and the top of each post, with a flat return at each landing.
function flightRails(tube,base){
 const steel=0xa3a8aa,post=0x68757b,grip=0x62696a,half=storey/2;
 const edge=.09,end=D-edge;
 for(const s of [-1,1]){
  const x=s*edge,wall=s*(W-.104);
  const start=base+.975+(s<0?0:storey);
  const z=t=>start-s*half*(t-edge)/(end-edge);
  for(const u of [x,wall])tube(grip,.038,[u,z(edge),-edge],[u,z(end),-end]);
  tube(post,.017,[x,z(edge)-.71,-edge],[x,z(end)-.71,-end]);
  for(let i=0;i<N;i++){
   const floor=base+rise*(s<0?i+1:2*N-1-i),strong=i===0||i===N-1||i%4===0;
   for(const fraction of [.25,.75]){
    const t=Math.max(edge,Math.min(end,(i+fraction)*run));
    const pillar=strong&&fraction===(i===N-1?.75:.25);
    tube(pillar?post:steel,pillar?.026:.013,[x,floor,-t],[x,z(t),-t]);
    if(pillar)tube(post,.041,[x,floor,-t],[x,floor+.045,-t])
   }
   if(strong){
    const t=(i+.5)*run,h=z(t);
    tube(post,.018,[wall,h,-t],[wall,h-.105,-t]);
    tube(post,.018,[wall,h-.105,-t],[s*W,h-.105,-t])
   }
  }
  for(const t of [edge,end])tube(grip,.038,[wall,z(t),-t],[s*W,z(t),-t])
 }
}
function turnRail(tube,height,platform){
 const radius=.09,t=platform?D-radius:radius;
 for(let i=0;i<8;i++){
  const at=j=>[-radius*Math.cos(j*Math.PI/8),height+.975,-t+(platform?-1:1)*radius*Math.sin(j*Math.PI/8)];
  tube(0x62696a,.038,at(i),at(i+1))
 }
}
export function makeStair(s,level,floor,total,origin,box,label,tube,stacked=false){
 const paint=0xf2f1e9,tile=0xdadbd5,stone=0xc0b9ae;
 origin(s.x,s.y,Math.atan2(s.s,s.c),level);
 const lo=!stacked&&floor>1?-storey:0,hi=!stacked&&floor<total?storey:0;
 for(let base=lo;base<=hi+.1;base+=storey){
  for(const sign of [-1,1]){
   box(paint,sign*(W+.085),base+1.975,-2.60,.17,storey,5.20);
   box(tile,sign*W,base+.68,-2.56,.027,1.36,5.11)
  }
  box(paint,0,base+1.975,-5.11,4.06,storey,.18);
  box(tile,0,base+.68,-5,3.73,1.36,.04);
  if(base!==0)box(tile,0,base-.1,1.93,3.74,.2,3.86);
  if(stacked?floor>=total:base>=hi)break;
  box(stone,0,base+storey/2-.1,-D-.84,W*2,.2,1.68);
  box(0x427365,0,base+storey/2+1.49,-4.99,.9,1.19,.035);
  label('小心台阶',0,base+storey/2+1.5,-4.955,.74,.18,'#fffef1');
  for(const sign of [-1,1]){
   for(let i=0;i<N;i++){
    const h=base+rise*(sign<0?i+1:2*N-1-i),z=-(i+.5)*run;
    box(stone,sign*W/2,h-.155,z,W-.018,.31,run+.001);
    box(0x655e58,sign*W/2,h-.002,z-sign*.105,W-.065,.009,.027)
   }
  }
  flightRails(tube,base);
  turnRail(tube,base+storey/2,true)
 }
 if(floor>1&&floor<total)turnRail(tube,0,false);
 if(!stacked)box(paint,0,hi+3.67,-2.5,3.75,.22,5.1);
 box(paint,0,3.39,-.102,3.76,1.125,.205);
 box(0x215955,0,3.08,.016,3.66,.39,.065);
 label((floor<total?'↑ 上楼':'顶层')+'     '+floor+'F     '+(floor>1?'↓ 下楼':'一层'),0,3.08,.055,3.16,.245,'#ffffff');
 if(floor===1||floor===total){
  const sign=floor===1?1:-1;
  box(tile,sign*.93,1.415,-.065,1.83,2.83,.13)
 }
}

export function gallery(len,box,tube){
 const steel=0x69737a,paint=0xf3f1e8;
 tube(0x949fa5,.039,[-len/2,1.14,0],[len/2,1.14,0]);
 tube(steel,.024,[-len/2,.13,0],[len/2,.13,0]);
 box(0xc2beb7,0,.054,0,len,.108,.19);
 const n=Math.ceil(len/.145);
 for(let i=0;i<=n;i++){
  const u=len*(i/n-.5),pillar=i%9===0||i===n;
  tube(pillar?steel:0x92989b,pillar?.025:.012,[u,.112,0],[u,1.14,0]);
  if(pillar)tube(steel,.041,[u,.108,0],[u,.152,0])
 }
 box(steel,0,2.64,.435,len,.042,.044);
 const bays=Math.ceil(len/4.8);
 for(let i=0;i<bays;i++){
  const x=len*(i/bays-.5);
  box(paint,x,1.8,0,.282,3.6,.37);
  box(steel,x,2.65,.23,.048,.048,.49);
  if(i%3===1)continue;
  for(let j=0;j<3;j++){
   const u=x+.75+j*.75;
   if(u>x+len/bays-.4)continue;
   const color=[0x3f4955,0x64aeb6,0xeae8dc,0x885352,0x424967][(i+j)%5];
   box(steel,u,2.57,.435,.024,.15,.024);
   for(const sign of [-1,1]){
    box(steel,u+.127*sign,2.46,.435,.29,.02,.02,0,0,-sign*.39);
    box(color,u+.283*sign,2.22,.435,.161,.317,.105,0,0,sign*.32)
   }
   box(color,u,2.04,.435,.447,.72,.117)
  }
 }
}

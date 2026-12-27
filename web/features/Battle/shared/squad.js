// Ground sampling and occasional line-of-sight checks use the roaming collision map.
export function makeSquad({ground,clear,hit,beam}){
 const members=[];
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function fits(x,y,h,vehicle){
  if(!Number.isFinite(h))return false;
  if(vehicle)for(const dx of [-2.3,2.3])for(const dy of [-2.3,2.3]){
   const v=ground(x+dx,y+dy);
   if(!Number.isFinite(v)||Math.abs(v-h)>.6)return false
  }
  return true
 }
 function muster(run,p){
  const roles=['student','student','student',...run.mission.reinforcements||[]];
  for(const [i,kind] of roles.entries()){
   const student=i<3,vehicle=i>4;
   for(let j=0;j<64;j++){
    const offset=[1.75,-1.75,-2.54,2.35,-2.35,1.68,-1.68][i];
    const bearing=p.angle+offset+j*2.4;
    const d=(vehicle?7:student?2.25:4.2)+Math.floor(j/9)*(vehicle?1.6:.45);
    const x=p.x+d*Math.sin(bearing),y=p.y+d*Math.cos(bearing),h=ground(x,y);
    const a={appearance:student?null:run.mission.appearance,id:441+i,x,y,h,kind,vehicle,student,friendly:true,angle:p.angle,stride:i,paused:true,
     delay:.35+i*.31,height:vehicle?2.1:1.58,home:{x,y},offset,burst:0};
    if(!fits(x,y,h,vehicle)||Math.abs(h-p.h)>1.4||distance(a,run.base)<(vehicle?3.6:1.1)
      ||members.some(b=>distance(a,b)<(vehicle?(b.vehicle?5.4:3):1.3))||!clear(p,a))continue;
    members.push(a);break
   }
  }
 }
 function step(run,p,targets,dt,patrol){
  for(const group of [members,patrol])for(const a of group){
   a.paused=true;a.burst-=dt;a.delay-=dt;
   if(!a.path){
    const radius=a.vehicle?7:a.student?2.1:4.3;
    const x=run.follow?p.x+Math.sin(p.angle+a.offset)*radius:a.home.x;
    const y=run.follow?p.y+Math.cos(p.angle+a.offset)*radius:a.home.y;
    const d=Math.hypot(x-a.x,y-a.y),angle=Math.atan2(x-a.x,y-a.y);
    if(d>.42){
     const step=Math.min(d,dt*(d>6?6:3.4));
     for(const turn of [0,.75,-.75,1.38,-1.38]){
      const u=a.x+step*Math.sin(angle+turn),v=a.y+step*Math.cos(angle+turn),h=ground(u,v);
      if(!Number.isFinite(h)||Math.abs(h-a.h)>.44)continue;
      if(a.vehicle&&(!fits(u,v,h,true)||Math.hypot(p.x-u,p.y-v)<3.3))continue;
      a.x=u;a.y=v;a.h=h;a.paused=false;a.stride+=step*3.8;
      if(a.burst<0)a.angle=angle+turn;
      break
     }
    }
   }
   if(a.delay>0)continue;
   a.delay=.28;
   let nearest=null,d=a.vehicle?17:a.student?10:12;
   for(const u of targets){
    const r=distance(a,u);
    if(u.hp>0&&r<d){nearest=u;d=r}
   }
   if(!nearest||!clear(a,nearest))continue;
   a.bearing=Math.atan2(nearest.x-a.x,nearest.y-a.y);
   if(!a.path&&a.paused)a.angle=a.bearing;
   a.burst=.4;
   a.delay=a.vehicle?2.85:a.student?1.8:1.65;
   hit(nearest,a.vehicle?(a.kind==='tank'?37:25):a.student?8:12);
   beam(a,nearest,0x5effe4)
  }
 }
 return {members,muster,step,fits}
}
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
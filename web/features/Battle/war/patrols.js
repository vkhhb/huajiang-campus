// Use the eight existing shuttle routes, even while civilian traffic is hidden.
export function makePatrols(routes,road){
 const column=routes.map((path,i)=>({path,s:path.L*(.09+.11*i),speed:6+i%3,angle:0,
  id:590+i,vehicle:true,friendly:true,kind:i%2?'apc':'tank',height:2.05,delay:i*.22,stride:0,burst:0}));
 const near=[];
 function step(p,dt){
  near.length=0;
  for(const a of column){
   a.s=(a.s+a.speed*dt)%a.path.L;
   const {x,y,angle}=a.path.at(a.s,1.87);
   a.x=x;a.y=y;a.angle=angle;a.stride+=a.speed*dt*5;
   if(Math.hypot(x-p.x,y-p.y)>145)continue;
   a.h=road(x,y);if(!Number.isFinite(a.h))continue;
   near.push(a)
  }
 }
 return {column,near,step}
}
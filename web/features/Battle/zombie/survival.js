// The rescue clock advances during live play only. No kill quota.
export const periods=[60,75,90];
export function survival(run,p,ground,dt,box,notify){
 run.remaining-=dt;
 let bag=run.bag;
 if(bag&&Math.hypot(bag.x-p.x,bag.y-p.y)>65)bag=run.bag=null;
 if(!bag&&run.t>=run.supplyAt){
  run.supplyAt=run.t+3;
  for(let i=0;i<15;i++){
   const a=p.angle+i*2.4,d=8+Math.random()*7;
   const x=p.x+Math.sin(a)*d,y=p.y+Math.cos(a)*d,h=ground(x,y);
   if(!Number.isFinite(h)||Math.abs(h-p.h)>3)continue;
   bag=run.bag={x,y,h,angle:a};break
  }
 }
 let hint='坚持到救援抵达';
 if(bag){
  const d=Math.hypot(bag.x-p.x,bag.y-p.y);
  const angle=Math.atan2(bag.x-p.x,bag.y-p.y)-p.angle;
  const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8];
  box(bag,0,.23,0,.7,.46,.5,0x246b53);
  box(bag,0,.49,0,.75,.08,.55,0xcbdac5);
  for(const s of [-1,1]){
   box(bag,0,.26,s*.26,.32,.08,.025,0xffffff);
   box(bag,0,.26,s*.26,.08,.31,.025,0xffffff)
  }
  const h=1.1+.09*Math.sin(run.t*3);
  box(bag,0,h,0,.45,.11,.12,0x55ff9b);box(bag,0,h,0,.12,.46,.11,0x55ff9b);
  hint='医疗包 '+arrow+' '+Math.ceil(d)+' m · 靠近恢复';
  if(d<1.7&&Math.abs(bag.h-p.h)<1.4&&run.hp<100){
   const gain=Math.min(100-run.hp,32);run.hp+=gain;
   run.bag=null;run.supplyAt=run.t+22;notify('补给 · 生命 +'+gain,1600)
  }
 }
 return hint
}
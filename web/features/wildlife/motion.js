import * as T from '../../vendor/three.js';
export function animalStep74(a,dt,shore74,px,py,clamp,angleDelta){
 const t=shore74.clock,cat=a.kind==='cat',wet=a.kind==='swan';
 a.react=Math.max(0,(a.react||0)-dt);
 if(!a.react)a.phase+=dt*(wet?a.rate:(cat?.91:.52)/a.r);
 const k=a.phase;let angle;
 if(wet){
  a.x=a.X+a.r*Math.sin(k);a.y=a.Y+.68*a.r*Math.cos(k);
  angle=Math.atan2(Math.cos(k),-.68*Math.sin(k))
 }else{
  const along=clamp(1.13*Math.sin(k),-1,1),sign=Math.cos(k)<0?-1:1;
  a.x=a.X+a.u*a.r*along;a.y=a.Y+a.v*a.r*along;
  const stride=a.react?0:Math.abs(Math.cos(k))*T.MathUtils.smoothstep(1-Math.abs(along),0,.12);
  a.walk=(a.walk||0)+dt*stride*(cat?13:8);a.stride=stride;
  angle=Math.atan2(a.u*sign,a.v*sign)
 }
 if(a.react)angle=Math.atan2(px-a.x,py-a.y);
 a.angle=a.angle===undefined?angle:a.angle+angleDelta(angle-a.angle)*Math.min(1,dt*6);
 a.bob=a.react?.45+.55*Math.sin(8*t):0
}

import * as T from '../../vendor/three.js';
export function effectMap88(cloud){
 const c=document.createElement('canvas');c.width=c.height=128;
 const ctx=c.getContext('2d');
 function puff(x,y,r,alpha){
  const f=ctx.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,'rgba(255,255,255,'+alpha+')');
  f.addColorStop(.45,'rgba(255,255,255,'+(.48*alpha)+')');
  f.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=f;ctx.fillRect(0,0,128,128)
 }
 if(!cloud)puff(64,64,64,1);
 else{
  puff(64,64,52,.66);
  for(let i=0;i<56;i++){
   const t=i*2.4,d=39*Math.sqrt((i+.5)/56);
   puff(64+Math.cos(t)*d,64+Math.sin(t)*d,12+((i*17)%13),.32+.28*Math.sin(i)**2)
  }
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map
}

export function animateBurst88(f,b,dt){
 if(b.t>2.6)return;
 const t=b.t+=dt,n=b.normal;
 const place=(o,v,k,y)=>{
  o.position.copy(b.point).addScaledVector(n,.06).addScaledVector(v,k);o.position.y+=y;
  const gap=f.temp.subVectors(o.position,b.point).dot(n);
  if(gap<.045)o.position.addScaledVector(n,.045-gap)
 };
 const glow=b.glow;glow.visible=t<.29;
 if(glow.visible){
  glow.scale.setScalar((3.6+7*t)*b.size);glow.material.opacity=.92*(1-t/.29)**2
 }
 for(const {o,v,span} of b.fire){
  const q=t/(.54*span);o.visible=q<1;
  if(!o.visible)continue;
  place(o,v,(1-Math.exp(-5*t))*.24,t*t*1.8);
  o.scale.setScalar((.6+1.9*(1-Math.exp(-13*t)))*span*b.size);
  o.material.color.setRGB(1,.86*(1-q)**3+.068,.39*(1-q)**6+.004);
  o.material.opacity=Math.min(1,(1-q)*1.9)
 }
 for(const {o,v,span} of b.smoke){
  const q=t/(2.17*span);o.visible=q<1;
  if(!o.visible)continue;
  place(o,v,(1-Math.exp(-1.75*t))*.96,t*1.12);
  o.scale.setScalar((1.16+2.4*Math.sqrt(q))*span*b.size);
  o.material.rotation+=dt*(span-.83);
  const shade=.052+.19*q;
  o.material.color.setRGB(shade*1.11,shade,shade*.92);
  o.material.opacity=.92*Math.min(1,t*6)*(1-q)**1.6
 }
 for(const {o,v,span} of b.sparks){
  const q=t/(.76*span);o.visible=q<1;
  if(!o.visible)continue;
  place(o,v,(1-Math.exp(-2.6*t))*.385,-4.9*t*t);
  f.temp.copy(v).multiplyScalar(Math.exp(-2.6*t));f.temp.y-=9.8*t;
  o.quaternion.setFromUnitVectors(f.up,f.temp.normalize());
  o.scale.set(.049,.48*(1-q)+.055,.049);o.material.opacity=1-q*q
 }
}

import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function drawCast74Impl({shore74,fight99,finishFish74,px,ground,py,poseLink,mix},c){
 const S=shore74,t=S.clock-c.start,pull=c.landed?T.MathUtils.smoothstep(S.clock-c.landed,0,.72):0;
 if(c.hooked&&!c.landed){
  fight99(c);
  if(S.clock-c.pull>6||c.tension>=1){finishFish74(c.tension>=1?'鱼线绷断了':'鱼脱钩了');return}
 }
 const fighting=c.hooked&&!c.landed,load=fighting?c.tension:0;
 const dir=new V(Math.sin(c.a),0,-Math.cos(c.a));
 const hand=c.hand?c.hand.getWorldPosition(new V()):new V(px,ground+.98,-py);
 const tip=hand.clone().addScaledVector(dir,2.17-pull*.96);
 tip.x+=Math.cos(c.a)*.34;tip.z+=Math.sin(c.a)*.34;
 tip.y+=.82+pull+.64*(1-T.MathUtils.smoothstep(t,0,.43));
 const grip=hand.clone().lerp(tip,-.125);
 tip.y-=load*.36;
 let prev=hand;
 for(let j=1;j<=7;j++){
  const f=j/7,next=hand.clone().lerp(tip,f);
  next.y+=(.035+.27*load)*4*f*(1-f);
  poseLink(S.sections[j-1],prev,next);prev=next
 }
 poseLink(S.handle,grip,hand);
 const bite=t>=c.wait&&!c.landed,tease=Math.abs(t-c.nibble)<.23;
 const end=S.float.position.set(c.X,c.h+.055+Math.sin(t*4)*.024-(bite?.13+.09*Math.sin(t*18):0),-c.Y);
 if(tease)end.y-=.076*Math.sin((t-c.nibble+.23)*6.83);
 if(c.hooked){
  const sway=(.14+c.strength*.23)*Math.sin(3.6*t+c.phase);
  end.x+=Math.cos(c.a)*sway;end.z+=Math.sin(c.a)*sway;
  end.lerp(new V(px+dir.x*1.32,end.y,-py+dir.z*1.32),Math.min(1,c.progress));
  end.y=c.h+.018+Math.sin(12*t)*.049
 }
 const k=Math.min(1,t/.56);
 end.lerp(tip,1-k);end.y+=Math.sin(k*Math.PI)*.61;
 if(c.landed)end.lerp(tip.clone().addScaledVector(dir,-.28).add(new V(0,-.73,0)),pull);
 const wave=((t-.56)*(bite?1.88:.66))%1;
 S.ripple.visible=t>=.56&&!c.landed;
 S.ripple.position.set(end.x,c.h+.022,end.z);
 S.ripple.scale.setScalar(.065+wave*(bite?.52:.29));
 S.ripple.material.opacity=(1-wave)*(bite||tease?.61:.28);
 S.fish.visible=!!c.landed||!!fighting;S.float.visible=!c.landed;
 S.fish.scale.setScalar(.61+.47*Math.cbrt(c.kg));
 S.fish.position.copy(end);S.fish.rotation.set(0,-c.a,.24*Math.sin(18*t));
 const p=S.line.geometry.attributes.position;
 if(S.fish.visible)S.animateFish(c.name,t);
 if(fighting)S.fish.position.y-=.11;
 for(let j=0;j<p.count;j++){
  const f=j/(p.count-1),sag=4*f*(1-f)*(fighting?.07*(1-load):.16);
  p.setXYZ(j,mix(tip.x,end.x,f),mix(tip.y,end.y,f)-sag,mix(tip.z,end.z,f))
 }
 p.needsUpdate=true;
 if(c.landed?S.clock-c.landed>2.3:!c.hooked&&t>c.wait+c.window)finishFish74(c.landed?'':'鱼儿游走了，再试一次')
}

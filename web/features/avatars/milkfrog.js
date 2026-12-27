import {tagArms,holdGun} from '../equipment/armory.js?v=50a92ae71d97';
import * as T from '../../vendor/three.js';

// Local Y is up. The profile sweeps from the seat to the crown, facing -Z.
export function milkFrog(parent){
 const V=T.Vector3,root=new T.Group(),torso=new T.Group(),legs=[];
 parent.add(root);root.add(torso);root.name='奶蛙';
 const skin=new T.MeshStandardMaterial({color:0xf4c65d,roughness:.68});
 const olive=new T.MeshStandardMaterial({color:0x786039,roughness:.8});
 const ink=new T.MeshStandardMaterial({color:0x231913,roughness:.3});
 const iris=new T.MeshStandardMaterial({color:0x92a476,roughness:.29});
 const white=new T.MeshStandardMaterial({color:0xfff8df});
 const ball=new T.SphereGeometry(1,20,14);
 function mesh(p,g,m,x=0,y=0,z=0){
  const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o
 }
 function oval(p,m,x,y,z,w,h,d){
  const o=mesh(p,ball,m,x,y,z);o.scale.set(w,h,d);return o
 }
 const line=new T.CatmullRomCurve3([
 [0,0,0],[.22,.04,.004],[.38,.18,.012],[.435,.41,.006],[.39,.647,.018],
 [.302,.872,.012],[.238,1.045,-.056],[.216,1.19,-.139],[.172,1.302,-.163],[.098,1.353,-.165],[0,1.37,-.163]
 ].map(a=>new V(...a)));
 const pos=[],color=[],ix=[],yellow=new T.Color(0xf6c952),cream=new T.Color(0xffe4aa);
 for(let i=0;i<=54;i++){
  const {x:r,y,z}=line.getPointAt(i/54);
  for(let k=0;k<64;k++){
   const t=k*Math.PI/32,x=r*Math.sin(t),f=Math.cos(t),j=i*64+k,l=i*64+(k+1)%64;
   const bib=f>0?1-T.MathUtils.smoothstep((x/.341)**2+((y-.49)/.398)**2,.9,1.04):0;
   pos.push(x,y,z-r*f*1.035-.063*bib*f-.048*Math.exp(-(((y-1.164)/.058)**2))*Math.max(f,0)**4);
   color.push(...yellow.clone().lerp(cream,bib).multiplyScalar(.8+.2*Math.min(1,y*1.6)).toArray());
   if(i)ix.push(j-64,j,l,l,l-64,j-64)
  }
 }
 const shell=new T.BufferGeometry();
 shell.setAttribute('position',new T.Float32BufferAttribute(pos,3));shell.setAttribute('color',new T.Float32BufferAttribute(color,3));
 shell.setIndex(ix);shell.computeVertexNormals();
 mesh(torso,shell,new T.MeshStandardMaterial({vertexColors:true,roughness:.62}));
 const eyes=[];
 const lip=new T.CatmullRomCurve3(Array.from({length:13},(_,k)=>{
  const a=k/6-1;return new V(.114*a,1.131+.007*a*a,-.397+.056*a*a)
 }));
 mesh(torso,new T.TubeGeometry(lip,18,.006,7,false),ink);
 for(const s of [-1,1]){
  const eye=new T.Group();torso.add(eye);eyes.push(eye);eye.position.set(.123*s,1.242,-.314);
  oval(eye,olive,0,0,.006,.06,.06,.047);
  oval(eye,iris,0,.001,-.003,.055,.056,.047);
  oval(eye,ink,.008*s,0,-.035,.032,.033,.023);
  oval(eye,white,.008*s-.008,.012,-.056,.009,.009,.005);
  oval(eye,white,.008*s+.01,-.009,-.056,.004,.004,.003);
  oval(torso,olive,.046*s,1.183,-.393,.008,.005,.005);
  const upper=oval(torso,skin,0,0,0,.105,1,.112),lower=oval(torso,skin,0,0,0,.104,1,.102);
  const hand=oval(torso,olive,0,0,0,.078,.077,.05);
  for(let i=-1;i<=1;i++)oval(hand,olive,-s*.69,i*.56,-.25,.67,.28,.6);
  const foot=new T.Group();root.add(foot);
  oval(foot,olive,0,-.042,-.082,.095,.057,.18);
  for(let i=-1;i<=1;i++)oval(foot,olive,i*.056,-.06,-.224+.017*i*i,.041,.038,.076);
  legs.push({s,foot,upper,lower,hand,thigh:oval(root,skin,0,0,0,.137,1,.146),calf:oval(root,skin,0,0,0,.087,1,.088)})
 }
 const up=new V(0,1,0);
 // Reused scratch vectors: pose() runs every frame, so keeping it allocation-free
 // avoids periodic garbage-collection hitches during running and jumping.
 const _d=new V(),_h=new V(),_k=new V(),_a=new V(),_b=new V(),_el=new V(),_wr=new V();
 function span(o,a,b,cap){
  _d.subVectors(b,a);o.position.lerpVectors(a,b,.5);o.scale.y=_d.length()/2+cap;
  o.quaternion.setFromUnitVectors(up,_d.normalize())
 }
 tagArms(legs,true);
 function pose(body,limbs,amount,step,ride,sit,fall,tuck,land,gesture,poseHand,held,pitch,bearing,shot){
  const t=performance.now()*.001;
  const open=gesture?1:1-.92*Math.max(0,1-Math.abs(t%4.15-2.6)/.115);
  for(const eye of eyes)eye.scale.y=open;
  torso.scale.y=1+.005*Math.sin(t*2.7)*(1-amount);
  torso.position.copy(body.position);torso.position.y-=ride||sit?.04:.39;
  torso.rotation.copy(body.rotation);torso.rotation.x*=.63;
  torso.rotation.z+=.053*amount*Math.sin(step);
  for(const [i,j] of legs.entries()){
   const {foot,thigh,calf,s,upper,lower,hand}=j,src=limbs[i];
   foot.position.copy(src.foot.position);foot.rotation.copy(src.foot.rotation);
   if(!ride&&!sit){foot.position.x+=s*.066;foot.position.z*=.74;foot.rotation.y=-s*.24}
   const h=_h.copy(torso.position);h.x+=.166*s;h.y+=.126;h.z+=0;
   const k=_k.copy(h).lerp(foot.position,.54);
   k.z-=sit||ride?.18:.047+Math.max(0,foot.position.y-.1)*.38;
   span(thigh,h,k,.076);span(calf,k,foot.position,.046);
   const a=_a.set(.29*s,.813,-.06),b=_b.set(.405*s,.559,-.207);
   hand.position.set(.144*s,.485,-.473);
   // Retarget the student's shoulder, elbow and wrist to the wider trunk.
   const carrying=held&&s>0&&!held.userData.gun;
   const weight=ride||sit||carrying?1:Math.max(T.MathUtils.smoothstep(amount,0,.85),tuck,land,fall?.brace||0);
   if(weight>0){
    const elbow=_el.copy(src.elbow.position),wrist=_wr.copy(src.hand.position);
    elbow.y+=ride||sit?.04:.35;wrist.y+=ride||sit?.04:.35;
    elbow.x=s*(ride?.42:.475);wrist.x=s*(ride?.298:sit?.32:.532);
    if(!ride&&!sit){
     elbow.z*=1.14;wrist.z*=1.12;
     // Pass around the belly instead of interpolating through it.
     hand.position.z-=.134*Math.sin(weight*Math.PI);
     if(fall)wrist.z+=.19*fall.brace;
    }
    b.lerp(elbow,weight);hand.position.lerp(wrist,weight);
    hand.rotation.x=weight*src.hand.rotation.x;hand.rotation.y=-s*weight*1.35
   }else hand.rotation.set(0,0,0);
   if(carrying){
    hand.position.set(s>0?.236:.105,.765,s>0?-.478:-.672);
    if(s>0)held.position.copy(hand.position).applyMatrix4((torso.updateMatrix(),torso.matrix))
   }
   poseHand(j,b,hand.position,gesture,true);
   span(upper,a,b,.086);span(lower,b,hand.position,.023)
  }
  if(held?.userData.gun)holdGun(held,legs,true,pitch,bearing,shot)
 }
 return {root,pose}
}

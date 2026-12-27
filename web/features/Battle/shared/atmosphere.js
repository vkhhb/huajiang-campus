import * as T from '../../../vendor/three.js';

// A single depth-tested particle batch. Smoke and cinders stay anchored to
// sites in the world as the camera moves. No extra framebuffer or shadow pass.
export function makeAtmosphere(scene,base,ground,look){
 const night=look.grade===2,points=[],params=[];
 const items=[],dummy=new T.Object3D();
 function box(x,y,z,w,h,d,color,tilt=0){
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);
  dummy.rotation.set(tilt,-base.angle,-tilt*.48);dummy.updateMatrix();
  items.push([dummy.matrix.clone(),new T.Color(color)])
 }
 for(let i=0;i<5;i++){
  const a=base.angle+(i===0?.39:i===1?-.48:i*1.15-.74);
  let x,y,h;
  for(let j=0;j<8;j++){
   const d=21+6*(i%3)+j*2;
   x=base.x+d*Math.sin(a);y=base.y+d*Math.cos(a);
   h=ground(x,y);if(Number.isFinite(h))break
  }
  if(!Number.isFinite(h))continue;
  look.scenery(x,y,h,base,box,points,params,i);
  for(let j=0;j<29;j++){
   if(night&&j>=10)break;
   points.push(x,h,-y);params.push(j<10?0:j<16?1:2,Math.random(),Math.random()*6.28)
  }
 }
 const debris=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.93}),items.length);
 debris.name=night?'对局 · 警示路障':'对局 · 焦黑残骸';debris.receiveShadow=true;
 items.forEach(([matrix,color],i)=>{debris.setMatrixAt(i,matrix);debris.setColorAt(i,color)});
 scene.add(debris);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('seed',new T.Float32BufferAttribute(params,3));
 const m=new T.ShaderMaterial({
  uniforms:{time:{value:0},height:{value:720},night:{value:+night},smoke:{value:new T.Color(look.smoke)},flare:{value:new T.Color(look.flare)}},
  transparent:true,depthTest:true,depthWrite:false,toneMapped:false,
  vertexShader:`uniform float time,height,night;
  attribute vec3 seed;
  varying vec3 info;
  void main(){
   float k=seed.x, a=seed.z;
   float t=fract(seed.y+time*(k>1.5?.32:.071));
   vec3 p=position;
   float size,alpha;
   if(k<.5){
    float lift=mix(19.,2.7,night);
    p.y+=.4+t*lift;
    p.x+=t*t*8.+cos(a+time*.3)*(.5+t*2.);
    p.z+=sin(a+time*.24)*(1.+t*2.);
    size=mix(3.2+t*10.,5.+t*7.,night);
    alpha=(1.-smoothstep(.45,1.,t))*smoothstep(0.,.15,t)*mix(.69,.16,night);
   }else if(k<1.5){
    if(night<.5){p.y+=.69+seed.y*.22;
    p.x+=.55*cos(a);p.z+=.41*sin(a);}
    float pulse=.5+.5*sin(time*3.2+a*.42);
    size=mix(1.4+.25*sin(time*8.+a),1.24,night);
    alpha=mix(.88+.1*sin(time*14.+a),.09+.84*pulse,night);
   }else{
    p.x+=(4.*t+sin(a+time*.6));p.y+=t*5.;p.z+=cos(a)*1.3;
    size=.11;alpha=(1.-t)*(.85-.63*night);
   }
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp(height*projectionMatrix[1][1]*.5*size/max(1.,-eye.z),1.,340.);
   info=vec3(k,alpha*smoothstep(3.,12.,-eye.z),a+time*.4);
  }`,
  fragmentShader:`uniform vec3 smoke,flare;uniform float time,night;
  varying vec3 info;
  void main(){
   vec2 q=2.*gl_PointCoord-1.;
   float d=dot(q,q);
   if(d>1.)discard;
   float s=1.-d;
   if(info.x<.5){
    float w=sin(q.x*7.+info.z)*sin(q.y*8.-info.z)*.17+.08*sin(17.*q.y+q.x*13.);
    gl_FragColor=vec4(smoke*(1.+w),s*s*info.y*(.8+w));
   }else if(info.x<1.5&&night<.5){
    float y=1.-gl_PointCoord.y;
    float wave=sin(12.*y-time*6.+info.z)*.08+sin(18.*y-time*9.+info.z*3.)*.04;
    float x=abs(q.x+wave*(.25+1.45*y));
    float heat=1.-smoothstep(.19,.78,x+y*.67+.06*sin(16.*x+info.z+time*6.));
    float alpha=heat*smoothstep(.0,.23,y)+s*s*.18;
    gl_FragColor=vec4(mix(vec3(1.,.08,.006),vec3(1.,.79,.18),heat*heat),alpha*info.y);
   }else gl_FragColor=vec4(mix(flare,vec3(1.,.84,.39),pow(s,12.)),s*s*s*info.y);
   #include <colorspace_fragment>
  }`
 });
 const cloud=new T.Points(g,m);cloud.name='对局 · 烟尘与余烬';cloud.frustumCulled=false;
 scene.add(cloud);
 return {
  frame(t,height,climate,light,hemi,fog){
   m.uniforms.time.value=t;m.uniforms.height.value=height;
   climate.sky.value.set(...look.sky);
   light.color.setHex(look.sun);light.intensity=look.power;
   hemi.color.setHex(look.fill);hemi.groundColor.setHex(look.bounce);hemi.intensity=look.ambient;
   fog.color.setHex(look.fog);fog.density=look.density;
   if(climate.lamps){climate.lamps.visible=climate.bulbs.visible=night;
    if(night)climate.bulbs.material.color.setRGB(1.4,.76,.32)}
  },
  dispose(){debris.removeFromParent();debris.geometry.dispose();debris.material.dispose();debris.dispose();cloud.removeFromParent();g.dispose();m.dispose()}
 }
}
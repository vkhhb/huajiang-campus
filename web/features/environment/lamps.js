import * as T from '../../vendor/three.js';
export function avenueLightField28Impl({climate,world},){
 const sites=climate.lampSites;if(!sites?.length)return;
 const size=1280,buf=new Uint8Array(size*size);
 const xs=sites.map(q=>q[0]),zs=sites.map(q=>-q[1]);
 const X=Math.floor(Math.min(...xs))-34,Z=Math.floor(Math.min(...zs))-34;
 const span=Math.ceil(Math.max(Math.max(...xs)-X,Math.max(...zs)-Z))+34;
 const step=span/size,radius=30/step;
 for(const [x,y] of sites){
  const a=(x-X)/step,b=(-y-Z)/step;
  for(let j=Math.floor(b-radius);j<=b+radius;j++)for(let i=Math.floor(a-radius);i<=a+radius;i++){
   const r2=((i+.5-a)**2+(j+.5-b)**2)*step*step;
   if(r2>=900)continue;
   const light=Math.exp(-r2/202)*(1-T.MathUtils.smoothstep(r2,480,900));
   const k=i+j*size;buf[k]+=Math.round((255-buf[k])*light)
  }
 }
 const tex=new T.DataTexture(buf,size,size,T.RedFormat);
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
 const origin=new T.Vector2(X,Z),seen=new Set();
 world.traverse(o=>{
  const name=o.name||o.parent?.name||'',m=o.material;
  if(!o.isMesh||o.isInstancedMesh||!m?.isMeshStandardMaterial||seen.has(m))return;
  if(!/^(道路与人行道|道路两侧 · 人行道与路缘石|车道标线与人行横道|乐学路 · 运动区加宽|紫荆路 · 步道与路灯|山体与校园绿地|正德广场与中心轴线|环湖步道|花江步道|后街 · 北门广场与主巷)|停车场铺装|人行铺装|广场铺装|缓接桥面/.test(name))return;
  seen.add(m);
  const lamps=name.startsWith('紫荆路'),grass=name.startsWith('山体与校园绿地');
  const before=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'-night93-'+lamps+'-'+grass;
  m.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer);
   shader.uniforms.avenueLamp={value:tex};shader.uniforms.avenueOrigin={value:origin};
   shader.uniforms.avenueSky=climate.sky;
   shader.vertexShader='varying vec2 avenueP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n avenueP=(modelMatrix*vec4(transformed,1.)).xz;');
   shader.fragmentShader='varying vec2 avenueP; uniform vec4 avenueSky;uniform vec2 avenueOrigin;uniform sampler2D avenueLamp;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float night28=1.-smoothstep(.14,.60,avenueSky.x);
    if(night28>0.){
     float glow28=texture2D(avenueLamp,(avenueP-avenueOrigin)/${span}.0).r*night28;
     float up93=smoothstep(.25,.84,abs(inverseTransformDirection(normal,viewMatrix).y));
     outgoingLight+=(diffuseColor.rgb*.55+vec3(.106))*glow28*up93*vec3(1.,.695,.39)*${grass?'.38':lamps?'.74':'1.'};
     ${lamps?'if(distance(vColor.rgb,vec3(231.,224.,204.)/255.)<.007)outgoingLight+=night28*vec3(3.5,2.45,1.32);':''}
    }
    #include <opaque_fragment>`)
  };
  m.needsUpdate=true
 });
 climate.field93=seen.size
}

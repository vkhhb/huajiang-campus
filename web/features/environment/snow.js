import * as T from '../../vendor/three.js';
export function applySnowImpl({scene,player,climate,study,hardwareProfile,life},){
 const seen=new WeakSet();
 let meshes=0;
 scene.traverse(o=>{
  if(!o.isMesh)return;
  for(let node=o;node;node=node.parent)if(node===player)return;
  const m=o.material;
  if(!m||Array.isArray(m)||!m.isMeshStandardMaterial||m.transparent||seen.has(m))return;
  if(o.name==='花江与湖泊'||/湖面|水面|玻璃|窗扇|标牌|文字/.test(o.name))return;
  seen.add(m);meshes++;
  const road=/道路|人行道|步道|马路|停车场|车道|路口|过街|运动场|跑道|步行路|台阶|踏步/.test(o.name);
  const markings=/标线|车道线|斑马线|球场线|人行横道/.test(o.name);
  const canopy=/树|叶|灌木|枝|杉|冬青|草丛|绿篱|紫荆花/.test(o.name)||o.isInstancedMesh&&m.alphaTest>.1;
  const strength=markings?.04:road?.39:canopy?.89:.985;
  const before=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'-snow76';
  m.onBeforeCompile=function(s,r){
   if(before)before.call(this,s,r);
   s.uniforms.snowLevel=climate.snowLevel;s.uniforms.snowStrength76={value:strength};s.uniforms.snowCanopy76={value:canopy?1:0};s.uniforms.snowNoise={value:study.noise};
   s.vertexShader='varying vec3 snowPos;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec4 snowWorld=vec4(position,1.);
    #ifdef USE_INSTANCING
     snowWorld=instanceMatrix*snowWorld;
    #endif
    snowWorld=modelMatrix*snowWorld;
    snowPos=snowWorld.xyz;
   `);
   s.fragmentShader='uniform float snowLevel,snowStrength76,snowCanopy76; uniform sampler2D snowNoise; varying vec3 snowPos;\n'+
    s.fragmentShader.replace('#include <lights_physical_fragment>',`
    if(snowLevel>.001){
     vec3 snowN=inverseTransformDirection(normal,viewMatrix);
     vec2 snowUV=snowPos.xz+snowPos.y*vec2(.37,.71);
     float drift=texture2D(snowNoise,snowUV/1580.).r;
     float breakup=texture2D(snowNoise,snowUV/307.).r;
     float grain=texture2D(snowNoise,snowUV*.048).r;
     float bank=.64*drift+.26*breakup+.10*grain;
     float snowUp=smoothstep(.12,.62,snowN.y+.26*(bank-.5));
     if(snowCanopy76>.5){
      float greenery=step(.08,dot(diffuseColor.rgb,vec3(.32,.6,.08)));
      snowUp=max(snowUp,.54*greenery+.32*bank);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.125,.135),.69*greenery);
     }
     float dust=smoothstep(.08,.58,bank);
     float packed=mix(.76+.24*dust,.27+1.10*dust,1.-step(.5,snowStrength76));
     float cover=clamp(snowLevel*snowUp*snowStrength76*packed,0.,.989);
     vec3 snowColor=mix(vec3(.57,.68,.80),vec3(.95,.978,1.),clamp(.13+.65*bank+.18*grain,0.,1.));
     diffuseColor.rgb=mix(diffuseColor.rgb,snowColor,cover);
     roughnessFactor=mix(roughnessFactor,.66+.22*(1.-grain),cover);
     metalnessFactor=mix(metalnessFactor,.01,cover);
     vec2 slope=vec2(dFdx(grain),dFdy(grain))*cover*.35;
     normal=normalize(normal+vec3(slope,0.));
    }
    #include <lights_physical_fragment>
   `)
  };
  m.needsUpdate=true
 });
 if(!climate.snowfall){
  let seed=7319;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const N=hardwareProfile.tier===0?3400:hardwareProfile.tier===2?10400:6900,pos=new Float32Array(N*3);
  for(let i=0;i<N*3;i++)pos[i]=(random()-.5)*90;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:life.clock,snowLevel:climate.snowLevel},
   vertexShader:`uniform float time;
    varying float alpha76,seed76;
    void main(){
     float seed=fract(position.y*3.711+position.x*1.76);
     float nearLayer=step(.68,seed);
     vec3 span=mix(vec3(86.,46.,86.),vec3(31.,24.,31.),nearLayer);
     vec3 center=modelMatrix[3].xyz;
     vec3 p=position;
     float clock76=time*(.62+.47*seed);
     p.y-=clock76*(1.15+1.6*fract(position.z*.273));
     p.x+=time*.64+sin(clock76+position.z)*.65+.34*sin(.43*time+position.x);
     p.z+=.47*cos(clock76*.81+position.x)+.17*time;
     p=mod(p-center+span*.5,span)-span*.5;
     vec4 mv=viewMatrix*vec4(center+p,1.);
     gl_Position=projectionMatrix*mv;
     float dist=length(mv.xyz);
     vec3 fade=1.-smoothstep(vec3(.37),vec3(.5),abs(p)/span);
     alpha76=fade.x*fade.y*fade.z*smoothstep(.85,3.,dist)*(.59+.38*seed);
     seed76=seed;
     gl_PointSize=clamp((48.+85.*seed)/max(2.,dist),1.35,8.);
    }`,
   fragmentShader:`uniform float snowLevel;
    varying float alpha76,seed76;
    void main(){
     vec2 q=gl_PointCoord-.5;
     q.x+=.14*q.y;q.x*=1.13;
     float d=length(q);
     if(d>.5)discard;
     float alpha=(1.-smoothstep(.09,.5,d))*snowLevel*alpha76;
     gl_FragColor=vec4(mix(vec3(.8,.89,1.),vec3(1.),seed76),alpha);
    }`});
  const snow=new T.Points(geo,mat);snow.name='冬季 · 飘雪';snow.frustumCulled=false;snow.renderOrder=3;snow.visible=false;scene.add(snow);
  climate.snowfall=snow
 }
 window.snowStatus=()=>({meshes,materials:meshes,level:climate.snowLevel.value,season:climate.season,snowfall:!!climate.snowfall&&climate.snowfall.visible});
}

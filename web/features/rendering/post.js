import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function makePostImpl({hardwareProfile,r,climate,life,study},walk=false){
 const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:walk||hardwareProfile.tier<2?0:Math.min(2,r.capabilities.maxSamples),type:walk?T.UnsignedByteType:r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType});
 const post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const u={missionGrade:{value:new V()},clarity:{value:0},weatherLight:climate.sky,elapsed:life.clock,inside:{value:false},rgb:{value:target.texture},zMap:{value:target.depthTexture},size:study.eyeSize,clipZ:{value:new T.Vector2()},hot:{value:new V()},lens:{value:1},warm:{value:0},walk:{value:false}};
 const mat=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 coords;void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 coords;
 uniform sampler2D rgb,zMap;
 uniform vec2 size,clipZ;
 uniform vec3 hot,missionGrade;
 uniform float clarity,lens,warm,elapsed;uniform vec4 weatherLight;uniform bool inside; uniform bool walk;
 float depthAt(vec2 p){
  float t=texture2D(zMap,p).r;
  return clipZ.x*clipZ.y/mix(clipZ.y,clipZ.x,t);
 }
 void main(){
  vec3 color=texture2D(rgb,coords).rgb;
  if(clarity>0.){
   // Local contrast with bounded overshoot, attenuated at silhouettes.
   vec2 d=1./size;
   vec3 l=texture2D(rgb,coords-vec2(d.x,0.)).rgb;
   vec3 r=texture2D(rgb,coords+vec2(d.x,0.)).rgb;
   vec3 t=texture2D(rgb,coords+vec2(0.,d.y)).rgb;
   vec3 b=texture2D(rgb,coords-vec2(0.,d.y)).rgb;
   vec3 lo=min(min(l,r),min(t,b)),hi=max(max(l,r),max(t,b));
   vec3 span=hi-lo;
   float gain=clarity*(1.-smoothstep(.18,.55,max(span.r,max(span.g,span.b))));
   color=clamp(color+gain*(color-.25*(l+r+t+b)),min(color,lo),max(color,hi));
  }
  float depth=walk?999.:depthAt(coords);
  float ao=0.;
  if(!walk && depth<180.){
   float radius=clamp(lens*.37/depth,2.,12.);
   vec2 offset=vec2(.18,.983);
   for(int i=0;i<6;i++){
    float span=radius*(.13+float(i)*.17);
    vec2 du=span*offset/size;
    vec2 delta=depth-vec2(depthAt(coords-du),depthAt(coords+du));
    float width=span*depth/lens;
    vec2 elev=delta/sqrt(delta*delta+vec2(width*width));
    elev*=1.-smoothstep(vec2(.24),vec2(1.84),abs(delta));
    ao+=max(0.,elev.x+elev.y-.098);
    offset=mat2(-.737,.676,-.676,-.737)*offset;
   }
   color*=1.-min(.23,ao*.045)*(1.-smoothstep(79.,179.,depth));
  }
  if(!walk&&hot.z>0.){
   vec2 toSun=hot.xy-coords;
   float d=length(toSun*vec2(size.x/size.y,1.));
   if(d<.76){
    float glow=0.;
    for(int j=0;j<12;j++){
     vec2 at=coords+toSun*(float(j)+.5)*.063;
     glow+=smoothstep(350.,880.,depthAt(at));
    }
    color+=vec3(1.,.79,.47)*glow*.009*hot.z*exp(-4.7*d);
   }
  }
  color*=mix(vec3(1.),vec3(1.045,.951,.862),warm);
  color=pow(max(color,vec3(0.))/.18,vec3(1.045))*.18;
  if(!walk&&weatherLight.w>.1&&!inside&&depth>1.){
   vec2 uv=(coords*size)/vec2(9.,84.);
   uv.x+=uv.y*1.15;uv.y+=elapsed*9.5;
   float drop=fract(sin(dot(floor(uv),vec2(53.17,42.81)))*2187.43);
   float mark=(1.-smoothstep(.016,.084,abs(fract(uv.x)-.5)))*(1.-smoothstep(.015,.23,abs(fract(uv.y)-.5)));
   color+=vec3(.117,.137,.163)*mark*step(.78,drop)*smoothstep(1.,8.,depth);
  }
  color=mix(color,1.-exp(-color*1.18),.32);
  if(missionGrade.x>.5){
   float dusk=step(1.5,missionGrade.x);
   float luma=dot(color,vec3(.2126,.7152,.0722));
   float key=smoothstep(.12,.76,luma);
   vec3 low=mix(vec3(.77,.94,1.07),vec3(.57,.86,1.03),dusk);
   vec3 high=mix(vec3(1.13,1.03,.92),vec3(.94,.95,.87),dusk);
   vec3 graded=mix(vec3(luma),color,.64)*mix(low,high,key);
   graded=max(vec3(0.),(graded-.18)*1.09+.175)+vec3(.009,.015,.023);
   // Retain the emissive colour of lamps, tracers and the squad markers.
   float warmLight=smoothstep(.16,.48,color.r-color.b);
   color=mix(graded,color,clamp(.78*warmLight+.33*smoothstep(.24,.65,color.g-color.r),0.,1.));
   vec2 p=coords-.5;
   float edge=smoothstep(.07,.48,dot(p,p));
   color*=1.-edge*(.26+.15*dusk+.16*missionGrade.z);
   color+=edge*missionGrade.y*vec3(.28,.038,.008);
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;post.add(quad);
 return {target,post,ortho,u}
}

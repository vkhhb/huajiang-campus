import * as T from '../../vendor/three.js';
import {windowBay,furnishRooms} from './classrooms.js?v=251de48a1914';
import {storey} from './stairs.js?v=a1e23c3b5271';

function windowsFor(plan){
 const bounds=new T.Box3(),rooms=[],rise=plan.rise??storey;
 for(const q of plan.rooms){
  const [left,right]=q.layout.reach.map(d=>d+1.1);
  rooms.push(new T.Vector4(q.x,q.y,q.c,q.s),new T.Vector4(q.half-windowBay.jamb,q.depth-.52,left,right));
  for(const s of [-1,1])for(const d of [q.depth-.6,s<0?left:right]){
   const [x,y]=q.at(s*q.half,d);
   bounds.expandByPoint(new T.Vector3(x,plan.base,-y));
   bounds.expandByPoint(new T.Vector3(x,plan.base+plan.count*rise,-y))
  }
 }
 const levels=new T.Vector3(plan.base,rise,plan.count*rise);
 return {plan,bounds,rooms,levels,enabled:{value:0}}
}

// Original meshes fuse plaster and opaque glazing. Cut only the window
// bands in the colour pass. Keep the picking, floor and collision meshes.
function applyOpenings(mat,entry){
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 const clip=entry.plan.eleven
  ? 'step(color.r,.24)*step(color.r+.012,color.b)'
  : '1.-max(max(trimColor(color.rgb,vec3(147.,166.,166.)),trimColor(color.rgb,vec3(220.,214.,192.))),max(trimColor(color.rgb,vec3(171.,178.,178.)),trimColor(color.rgb,vec3(173.,176.,168.))))';
 const size=Math.max(8,2**Math.ceil(Math.log2(entry.rooms.length)));
 const ranges=entry.rooms.slice();
 while(ranges.length<size)ranges.push(new T.Vector4());
 mat.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);
  Object.assign(shader.uniforms,{schoolBays:{value:ranges},schoolHeight:{value:entry.levels},schoolCount:entry.enabled});
  shader.vertexShader='varying vec3 schoolPosition; varying float schoolOpen;\nfloat trimColor(vec3 c,vec3 rgb){return 1.-step(.55,length(c*255.-rgb));}\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n schoolPosition=(modelMatrix*vec4(position,1.)).xyz; schoolOpen='+clip+';');
  shader.fragmentShader='varying vec3 schoolPosition; varying float schoolOpen; uniform vec4 schoolBays['+size+']; uniform vec3 schoolHeight; uniform int schoolCount;\n'+
   shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
    #include <clipping_planes_fragment>
    if(schoolCount>0 && schoolOpen>.5){
     float h=schoolPosition.y-schoolHeight.x;
     float y=mod(h,schoolHeight.y);
     if(h>=0. && h<schoolHeight.z && y>${entry.plan.eleven?.57:windowBay.sill} && y<${entry.plan.eleven?3.18:windowBay.top}){
      for(int i=0;i<schoolCount;i+=2){
       vec4 a=schoolBays[i], b=schoolBays[i+1];
       vec2 p=vec2(schoolPosition.x,-schoolPosition.z)-a.xy;
       float u=dot(p,vec2(a.z,-a.w));
       float d=dot(p,a.wz);
       if(abs(u)>${entry.plan.eleven?"0.":windowBay.pier} && abs(u)<b.x+${entry.plan.eleven?"0.66":"0."} && d>=b.y && d<=(u<0.?b.z:b.w))discard;
      }
     }
    }`)
 };
 mat.customProgramCacheKey=()=>key+'-classroom-bays-'+size+(entry.plan.eleven?'-11':'');
 mat.needsUpdate=true
}

export function schoolWindows({scene,plans,materials,batch,part,origin,finish}){
 const records=[...plans.values()].filter(p=>p.rooms?.length).map(windowsFor);
 const variants=new Map(materials.map(({o,orig,fresh})=>[o,[orig,fresh]])),patched=new WeakSet();
 function attach(root){
  root.updateMatrixWorld(true);
  root.traverse(m=>{
   const name=m.name||m.parent?.name;
   if(!m.isMesh||m.isInstancedMesh||!m.geometry.index||!/楼|教学|学院|中心|窗扇|场景细节|门窗/.test(name))return;
   const g=m.geometry;
   if(!g.boundingBox)g.computeBoundingBox();
   const box=g.boundingBox.clone().applyMatrix4(m.matrixWorld);
   const matches=records.filter(r=>box.intersectsBox(r.bounds));
   const entry=matches.find(r=>name.includes(r.plan.row[0])||name.startsWith(r.plan.row[0].split('（')[0]+' · '))||
    (/^(窗扇|场景细节|门窗)/.test(name)&&matches.sort((a,b)=>overlap(b)-overlap(a))[0]);
   function overlap(r){return box.clone().intersect(r.bounds).getSize(new T.Vector3()).lengthSq()}
   if(!entry)return;
   for(const mat of variants.get(m)??[m.material]){
    if(!mat.isMeshStandardMaterial||!mat.vertexColors||!g.attributes.color||patched.has(mat))continue;
    patched.add(mat);applyOpenings(mat,entry)
   }
  })
 }
 function panes(n){
  const material=new T.MeshStandardMaterial({color:0xaad9e4,transparent:true,opacity:.14,side:T.DoubleSide,
   roughness:.14,metalness:.08,envMapIntensity:.72,depthWrite:false});
  material.forceSinglePass=true;
  material.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
    'diffuseColor.a+=.29*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);\n#include <opaque_fragment>')
  };
  const m=batch(new T.PlaneGeometry(),n*10,material);
  m.name='教室 · 透光玻璃';m.receiveShadow=false;
  return m
 }
 function draw(h,floor,level,ceiling,box,label,glass){
  furnishRooms(h,floor,level,ceiling,origin,box,label,(x,y,z,w,H)=>part(glass,0xffffff,x,y,z,w,H,1))
 }
 function inside(h,floor,level,ceiling,box,label){
  const glass=panes(h.rooms.length);
  draw(h,floor,level,ceiling,box,label,glass);finish(glass);glass.castShadow=false
 }
 // From outside, use the very same window, desk and partition layout,
 // batched per building without spawning gameplay, labels or stair physics.
 function preview(plan){
  const n=plan.count*plan.rooms.length,rise=plan.rise??storey,ceiling=rise-(plan.slabDepth??.39);
  const solid=batch(new T.BoxGeometry(),n*284,new T.MeshStandardMaterial({roughness:.68,emissive:0x292a29}));
  const glass=panes(n),box=(color,...args)=>part(solid,color,...args);
  solid.name=plan.row[0]+' · 临窗教室';
  for(let i=0;i<plan.count;i++){
   const level=plan.base+i*rise;
   draw(plan,i+1,level,ceiling,box,()=>{},glass);
   for(const q of plan.rooms){
    origin(q.x,q.y,q.a,level);
    for(const y of [-.05,ceiling+.05])box(0xcac5b8,0,y,-q.depth/2,q.half*2,.1,q.depth)
   }
  }
  for(const m of [solid,glass]){finish(m);m.castShadow=false}
  return [solid,glass]
 }
 function update(eye,hall){
  for(const entry of records){
   const {plan,bounds}=entry,inside=hall?.row===plan.row;
   const distance=bounds.distanceToPoint(eye),outside=!inside&&distance<(entry.meshes?56:46);
   entry.enabled.value=inside||outside?entry.rooms.length:0;
   if(outside&&!entry.meshes)entry.meshes=preview(plan);
   if(!entry.meshes)continue;
   for(const m of entry.meshes)m.visible=outside;
   if(distance>72&&!inside){
    for(const m of entry.meshes){scene.remove(m);m.dispose();m.geometry.dispose();m.material.dispose()}
    entry.meshes=null
   }
  }
 }
 return {attach,inside,update}
}

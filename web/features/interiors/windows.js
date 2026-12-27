import * as T from '../../vendor/three.js';
import {furnishRooms} from './classrooms.js?v=978014ed9628';
import {storey} from './stairs.js?v=a1e23c3b5271';

function windowsFor(plan,neighbors){
 const bounds=new T.Box3(),rooms=[],rise=plan.rise??storey;
 const walls=neighbors.flatMap(p=>p.rooms.flatMap(q=>q.layout.walls
  .filter(w=>w.rows.some(row=>row.length)).map(w=>({w,base:p.base}))));
 const base=Math.min(...neighbors.map(p=>p.base)),height=Math.max(...neighbors.map(p=>p.base+p.count*rise))-base;
 const width=512,rows=96;
 const pixels=new Uint8Array(width*walls.length*rows);
 for(const [i,{w,base:floor}] of walls.entries()){
  const planes=w.rows.flat().map(p=>p.d);
  // Only cut within the pane outline. The south portal has an extra
  // 3.75 m cladding layer, shared by two campus-wide detail meshes.
  const portal=w.rows.some(row=>row.some(p=>p.end>p.d));
  const near=Math.min(-.58,w.inner-.18),far=Math.max(portal?3.8:1.12,...planes)+.14;
  rooms.push(new T.Vector4(w.x,w.y,w.dx,w.dy),new T.Vector4(w.length/2,near,far,i));
  for(const side of [-1,1])for(const d of [near,far]){
   const u=side*w.length/2,x=w.x+u*w.dx-d*w.dy,y=w.y+u*w.dy+d*w.dx;
   bounds.expandByPoint(new T.Vector3(x,base,-y));
   bounds.expandByPoint(new T.Vector3(x,base+height,-y))
  }
  for(const [j,row] of w.rows.entries())for(const p of row){
   const x0=Math.floor((.5+p.l/w.length)*width),x1=Math.ceil((.5+p.r/w.length)*width);
   const y0=Math.floor((floor-base+j*rise+p.bottom)*rows/height),y1=Math.ceil((floor-base+j*rise+p.top)*rows/height);
   for(let y=y0;y<y1;y++){
    const start=(i*rows+y)*width;
    pixels.fill(255,start+x0,start+x1)
   }
  }
 }
 const apertures=new T.DataTexture(pixels,width,walls.length*rows,T.RedFormat,T.UnsignedByteType);
 apertures.needsUpdate=true;
 const levels=new T.Vector3(base,rise,height);
 return {plan,bounds,rooms,levels,apertures,enabled:{value:0}}
}

// Keep all facade piers and the original exterior mullions. The packed
// rectangles are shared by the inside and outside view of each window.
function applyOpenings(mat,entry){
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 const size=Math.max(8,2**Math.ceil(Math.log2(entry.rooms.length)));
 const ranges=entry.rooms.slice();
 while(ranges.length<size)ranges.push(new T.Vector4());
 mat.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);
  Object.assign(shader.uniforms,{schoolBays:{value:ranges},schoolHeight:{value:entry.levels},
   schoolCount:entry.enabled,schoolPanes:{value:entry.apertures},wallCount:{value:entry.rooms.length/2}});
  shader.vertexShader='varying vec3 schoolPosition; varying float schoolOpen;\nfloat trimColor(vec3 c,vec3 rgb){return 1.-step(.55,length(c*255.-rgb));}\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   schoolPosition=(modelMatrix*vec4(position,1.)).xyz;
   schoolOpen=1.-max(max(trimColor(color.rgb,vec3(147.,166.,166.)),trimColor(color.rgb,vec3(220.,214.,192.))),
                     max(trimColor(color.rgb,vec3(171.,178.,178.)),trimColor(color.rgb,vec3(173.,176.,168.))));
  `);
  shader.fragmentShader='varying vec3 schoolPosition; varying float schoolOpen; uniform vec4 schoolBays['+size+']; uniform vec3 schoolHeight; uniform int schoolCount; uniform sampler2D schoolPanes; uniform float wallCount;\n'+
   shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
    #include <clipping_planes_fragment>
    if(schoolCount>0 && schoolOpen>.5){
     float h=schoolPosition.y-schoolHeight.x;
     if(h>=0. && h<schoolHeight.z){
      for(int i=0;i<schoolCount;i+=2){
       vec4 a=schoolBays[i],b=schoolBays[i+1];
       vec2 p=vec2(schoolPosition.x,-schoolPosition.z)-a.xy;
       float u=dot(p,a.zw),d=dot(p,vec2(-a.w,a.z));
       if(abs(u)>b.x||d<b.y||d>b.z)continue;
       vec2 uv=vec2(.5+.5*u/b.x,(b.w+h/schoolHeight.z)/wallCount);
       if(texture2D(schoolPanes,uv).r>.5)discard;
      }
     }
    }`)
 };
 mat.customProgramCacheKey=()=>key+'-classroom-bays-'+size;
 mat.needsUpdate=true
}

export function schoolWindows({scene,plans,materials,batch,part,origin,finish}){
 const schools=[...plans.values()].filter(p=>p.rooms?.length);
 // The valley's second and third wings have overlapping exported skins.
 const shared=schools.filter(p=>/^花江智慧谷[23]号楼/.test(p.row[0]));
 const records=schools.map(plan=>windowsFor(plan,shared.includes(plan)?shared:[plan]));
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
   // This combined campus detail also contains the long solid strip
   // behind the south-facing windows of the mechanical engineering wing.
   const entry=(/^场景细节\.43[12]$/.test(name)&&matches.find(r=>r.plan.row[0]==='机电楼'))||
    matches.find(r=>name.includes(r.plan.row[0])||name.startsWith(r.plan.row[0].split('（')[0]+' · '))||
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
  const m=batch(new T.PlaneGeometry(),n*28,material);
  m.name='教室 · 透光玻璃';m.receiveShadow=false;
  return m
 }
 function draw(h,floor,level,ceiling,box,label,glass){
  furnishRooms(h,floor,level,ceiling,origin,box,label,(x,y,z,w,H,a=0)=>part(glass,0xffffff,x,y,z,w,H,1,0,a))
 }
 function inside(h,floor,level,ceiling,box,label){
  const glass=panes(h.rooms.length);
  draw(h,floor,level,ceiling,box,label,glass);finish(glass);glass.castShadow=false
 }
 // From outside, use the very same window, desk and partition layout,
 // batched per building without spawning gameplay, labels or stair physics.
 function preview(plan){
  const n=plan.count*plan.rooms.length,rise=plan.rise??storey,ceiling=rise-(plan.slabDepth??.39);
  const solid=batch(new T.BoxGeometry(),n*370,new T.MeshStandardMaterial({roughness:.68,emissive:0x292a29}));
  const glass=panes(n),box=(color,...args)=>part(solid,color,...args);
  solid.name=plan.row[0]+' · 临窗教室';
  const surfaces=[];
  for(let i=0;i<plan.count;i++){
   const level=plan.base+i*rise;
   draw(plan,i+1,level,ceiling,box,()=>{},glass);
   for(const q of plan.rooms)for(const w of q.layout.walls){
    const {lo,hi}=w;
    for(const y of [level,level+ceiling]){
     for(const [u,d] of [[lo,1.97],[hi,1.97],[lo,w.at(lo)],[lo,w.at(lo)],[hi,1.97],[hi,w.at(hi)]]){
      const [x,z]=q.at(u,d);surfaces.push(x,y,-z)
     }
    }
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(surfaces,3));
  const caps=new T.Mesh(geo,new T.MeshStandardMaterial({flatShading:true,side:T.DoubleSide,color:0xafa99e,emissive:0x292a29}));
  scene.add(caps);
  for(const m of [solid,glass]){finish(m);m.castShadow=false}
  return [solid,glass,caps]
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
    for(const m of entry.meshes){scene.remove(m);m.dispose?.();m.geometry.dispose();m.material.dispose()}
    entry.meshes=null
   }
  }
 }
 return {attach,inside,update}
}

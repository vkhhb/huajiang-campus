import {teammateMarker,teammatePose} from './features/Battle/shared/models/teammate.js?v=cdf703ddaf36';
import {guns,scoped} from './features/equipment/weapons.js?v=b5b4be346bc5';
import {muzzle,isRifle,isGun,holdGun,previewArms,tagArms,viewWeapon} from './features/equipment/armory.js?v=50a92ae71d97';
import {makeMouseLook} from './features/Battle/shared/mouseLook.js?v=da9ab40d36ea';
import {buildings} from './features/Battle/solo/interiors.js?v=93cd27523075';
import {makeModes} from './features/Battle/challenges.js?v=169c5b244042';
import {registerFacadeDetail,hasFacadeDamage,fracture,tickSurfaces,blastFacade,setDamageSession,opening} from './features/vehicles/facadeDamage.js?v=e406ba745e9a';
import {hurtVehicle,tickVehicles} from './features/vehicles/vehicleDamage.js?v=fe165b9dedaa';
import {makeNeighbors,hallWalkers} from './features/avatars/neighbors.js?v=6afc6be80c07';
import {readingRoom} from './features/interiors/library.js?v=1684b09fb0e7';
import {buildStructure} from './features/interiors/structure.js?v=3d86368b085f';
import * as Eleven from './features/interiors/eleven.js?v=a19f9b278b9a';
import {installAxes,stairSites,makeStair,canStep,stepFloor,stairAt,gallery,storey} from './features/interiors/stairs.js?v=a1e23c3b5271';
import {hitTraffic,addScorch} from './features/vehicles/trafficHits.js?v=52208ce051ee';
import {lakeModels} from './features/wildlife/models.js?v=c49306a57e1c';
import {dressStudent,studentFace} from './features/avatars/details.js?v=c4b5b775d8f8';
import {alignFacadeShadow} from './features/rendering/facadeShadow.js?v=75f0dffe8811';
import {frameMeter} from './features/rendering/fps.js?v=2ec7f634a9b4';
import {createWatchdog} from './features/settings/watchdog.js?v=019702bff6a9';
import {afterInput} from './features/settings/queue.js?v=14cecc1a0341';
import {drawCast74Impl} from './features/fishing/line.js?v=321cdb9361b2';
import {fish74Impl} from './features/fishing/casting.js?v=98fa235fc7d8';
import {setupRod74Impl} from './features/fishing/rod.js?v=32d0abb5664d';
import {fight99Impl} from './features/fishing/reel.js?v=f2a855f12332';
import {catchProfile99} from './features/fishing/catch.js?v=89e74e262a1e';
import {largeHit88Impl} from './features/vehicles/impacts.js?v=af33fdc5a81d';
import {makeRange88Impl} from './features/vehicles/projectiles.js?v=b684714d6f6a';
import {effectMap88,animateBurst88} from './features/vehicles/particles.js?v=03deb9174590';
import {cue78Impl} from './features/audio/effects.js?v=9a89fd48e66f';
import {motor78Impl} from './features/audio/engine.js?v=53e8487c1dab';
import {createVehicleModels} from './features/vehicles/models.js?v=4ac9c0fbdca1';
import {models76Impl} from './features/equipment/models.js?v=591ea731f134';
import {arrangeLabelsImpl} from './features/map/labels.js?v=84e9e18ee6a7';
import {avenueLightField28Impl} from './features/environment/lamps.js?v=445079bf2a79';
import {applySnowImpl} from './features/environment/snow.js?v=92f45bb4af9f';
import {makePostImpl} from './features/rendering/post.js?v=f6e1671e86f8';
import {buildFoot43Impl} from './features/park/bridges.js?v=1e73ce935f64';
import {buildPark43Impl} from './features/park/gardens.js?v=418ed2ef2eee';
import {paintRoads30Impl} from './features/terrain/roadMarkings.js?v=cd08ff7412c3';
import {sprayGeometryImpl} from './features/vegetation/canopy.js?v=a41ad18cd002';
import {sprayMapImpl} from './features/vegetation/canopyTexture.js?v=9c6d8883011a';
import {springTreesImpl} from './features/vegetation/spring.js?v=85d21cbf7a48';
import {cypressMask31,sprays31} from './features/vegetation/cypress.js?v=028c183c027d';
import {lakeside31Impl} from './features/vegetation/lakeside.js?v=c1521a383328';
import {makeBall32Impl} from './features/sports/ball.js?v=e873e721f377';
import {fitCourts30Impl} from './features/sports/courts.js?v=4ed52b5f7728';
import {courtMap30,hoopModel30} from './features/sports/courtModels.js?v=3ef5ca24fece';
import {seatTrees} from './features/vegetation/placement.js?v=948a216d2306';
import {restore85} from './features/streaming/decompress.js?v=c84e5e54c76e';
import {volumeCell87,bottomIndex87,addVolume87,faceStore87} from './features/terrain/spatial.js?v=4837d7142c08';
import {willowFrame29,willowSprig29,willowArrays29} from './features/vegetation/willows.js?v=0b8205d01fd0';
import {tileIndex,compactGrass,middleScale} from './features/rendering/gpu.js?v=453d775aa260';
import {animalStep74} from './features/wildlife/motion.js?v=48c773db515f';
import {createSoilIndex} from './features/terrain/soil.js?v=8948802b317c';
import {readBase} from './features/streaming/baseMap.js?v=cfc46bfcb14b';
import {zones87} from './features/streaming/zones87.js?v=80e5b124b7ff';
import {osm33} from './features/map/osm33.js?v=536882bd57b4';
import {verge53} from './features/terrain/verge53.js?v=7f46e4a7bbe2';
import {bases48} from './features/terrain/bases48.js?v=ff42ebb79c1e';
import {levels48} from './features/terrain/levels48.js?v=a4f9604248a2';
import {seatSports,alignSeams} from './features/terrain/sports.js?v=52af05fab654';
import {drawNorthGate} from './features/map/northGate.js?v=caf5e56ef63f';
import {createCamera} from './features/camera/camera.js?v=884d473f59b2';
import {poseHand} from './features/camera/selfie.js?v=cc0ae5c2ecb2';

import {milkFrog} from './features/avatars/milkfrog.js?v=b51c034ecb74';
import * as T from './vendor/three.js';
import {OrbitControls} from './vendor/OrbitControls.js';
async function getFile(url,kind='json'){
 const r=await fetch(url);
 if(!r.ok)throw Error(url+' '+r.status);
 return r[kind]();
}
const meadow99=new T.TextureLoader().loadAsync('./web/textures/vegetation/meadow99.webp').catch(err=>{
 console.warn('Lawn detail unavailable',err);return null
});
const frontages99=getFile('./web/data/terrain/frontages99.json').catch(e=>{console.warn(e);return []});
const lanes30Promise=getFile('./web/data/terrain/lanes30.json').catch(e=>{console.warn(e);return [[],[]]});

let campusBytes=Promise.resolve(window.campusPreload).then(bytes=>bytes||readBase((path,opts)=>fetch(path,opts),(i,n)=>{
 const label=document.getElementById('loading');
 if(label)label.textContent='校园模型加载中 '+i+' / '+n
}));
delete window.campusPreload;
campusBytes.catch(()=>window.dispatchEvent(new Event('campus-load-error')));
const [campusMarks,campusNav,streetRoutes,sceneData]=await Promise.all(
 ['marks','nav','routes','site'].map(key=>getFile('./web/data/navigation/'+key+'.json'))
);
const $=n=>document.getElementById(n),V=T.Vector3;
let hardwareProfile={tier:1,label:'标准均衡',gpu:'检测中',cores:navigator.hardwareConcurrency||4,memory:navigator.deviceMemory||0};
function detectHardware(renderer){
 let gpu='WebGL 2',maxTexture=0;
 try{
  const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  gpu=(ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))||gl.getParameter(gl.RENDERER)||gpu;
  maxTexture=gl.getParameter(gl.MAX_TEXTURE_SIZE)||0
 }catch{}
 const cores=navigator.hardwareConcurrency||4,memory=navigator.deviceMemory||0;
 const software=/SwiftShader|llvmpipe|Software/i.test(gpu),low=/Intel.*(?:HD|UHD)|Mali-[GT][0-7]|Adreno [4-6]/i.test(gpu);
 const high=/(?:NVIDIA|GeForce|RTX|Radeon RX|Apple M[1-9])/i.test(gpu);
 const tier=software||low||cores<=4||(memory&&memory<4)?0:high&&cores>=6?2:1;
 return {tier,label:tier===2?'高性能':tier===0?'轻量适配':'标准均衡',gpu,cores,memory,maxTexture,software}
}
function hardwareSummary(){return {...hardwareProfile,walkQuality,pixelRatio:r?.getPixelRatio?.()||0,buffer:r?[r.domElement.width,r.domElement.height]:[]}}
const savedShots=await getFile('./web/data/navigation/shots.json');
const buildingRegister=campusMarks.filter(d=>d[0]!=='附属用房 · 8');
const db=buildingRegister.slice();
const landmarks=[['思援湖',-70,202,0,280],['思进湖',-70,-140,0,230],['相思湖',426,177,0,215],['思贤湖',205,-279,0,206],['思齐湖',212,-670,0,190],['正德广场',307,294,1,170],['花江运动区',108,707,1,180],['紫荆花大道',-458.66,275.69,6.7,554],['食堂背面',64,557,6,30],['图书馆侧景',265,175,8,35],['图书馆一楼',217,175,3,55],['孔子雕像',306,208,7,4],['A区宿舍',-164,644,22,121],['B区宿舍',-124,858,22,210],['C区宿舍',158,842,22,210],['D区宿舍',-689,11,22,170],['F区宿舍',-535,-361,22,148],['食堂路口',34,459,6,165],['食堂正门',64,515,8,37],['食堂左通道',61,515,4,12],['食堂右通道',67,515,4,12],['慧谷湖畔',-118,266,3,220],['花江慧谷',-227,384,18,140],['图书馆东门花园',317,172,3,108],['花江智慧谷',-796,-734,23,265],['彩虹大道',-186,105,1,170],['南门',310,-804,10.7,40],['西门',-623,-808,10,90],['北门',-5,863,10,85],['南2门',6,-724,10,80],['东门',732,771,10,85],['花江桥',636.8,790.5,7,74],['花江步道',603,725,1,68],['迎宾桥',309,-260,1,92],['思援桥',-65,214,2,98],['思齐湖运动区',62,-680,1,170],['国防生训练场',563,261,1,130],['相思湖畔林荫道',496,217,3,100],['体育馆用地（示意）',-373,-156,0,235],['师生情广场',400,-358,1,160],['游泳池',561,84,1,126],['思援湖运动区',-308,66,1,235],['润苑',-697,-35,22,260],['泾苑',-163,650,21,150],['清苑',-142,850,21,180],['淑苑',159,818,21,200],['溶苑',-561,-307,21,210]];
db.push(...landmarks,['篮球练习场',25,748,1,56],['足球练习场',-232,115,1,89],['排球练习场',-379,73,1,46]);
const lookup=n=>n==='小食堂'?db.find(d=>d[8]==='606915477'):db.find(d=>d[0]==n)||db.find(d=>d[0].includes(n));
db.push(['北门后街',-52,923,4,90],['后街美食城',-69,950,3,55]);
const presets=['全校','思援桥','北门后街','图书馆','一楼','孔子雕像','中央食堂','紫荆花大道','红亮','花江慧谷','文科楼','信通楼','十七教','东门花园','南门','主席台','花江桥','花江步道','正德广场','思援湖','彩虹大道','迎宾桥'];
let r,cam,scene,controls,light,world,indoor=false,dirty=true,flying=null,showPins=true,focus=null,active=null;
const objects={},clickable=[],pins=[];
// The web build injects [asset, minX, minZ, maxX, maxZ, bytes, count] rows.
// Windows are visual trim only. Building shells, signs, roofs and collision stay resident.

const streams87=zones87.map(([file,x,z,X,Z,bytes,count])=>({
 file,bytes,count,box:new T.Box3(new V(x,-8,z),new V(X,72,Z)),retry:0,distance:Infinity
}));
let pending87=0,removed87=0,failed87=0,next87=0;
function disposeZone87(group){
 group.removeFromParent();
 for(const mesh of group.children){
  mesh.geometry.dispose();
  mesh.material.dispose()
 }
}
async function loadZone87(zone){
 const ctrl=zone.request=new AbortController();
 pending87++;
 const timer=setTimeout(()=>ctrl.abort(),18000);
 let group;
 try{
  const res=await fetch('./web/data/zones/'+zone.file,{signal:ctrl.signal});
  if(!res.ok)throw Error('HTTP '+res.status);
  const bytes=await res.arrayBuffer();
  if(bytes.byteLength!==zone.bytes)throw Error('incomplete detail');
  const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  if(!zone.wanted)return;
  group=await decode(restore85(raw));
 cut89(group);
  if(group.children.length!==zone.count)throw Error('invalid detail count');
  if(!zone.wanted)return;
  finishMaterials87(group);tuneCampusSurfaces(group);
  if(hall?.classroom)maskOldHalls(hall,group);
  for(const mesh of group.children){
   const geo=mesh.geometry;
   geo.computeBoundingBox();geo.computeBoundingSphere();
   mesh.userData.range87=(geo.boundingSphere.radius<7?112:190)*middleScale(hardwareProfile);
   mesh.matrixAutoUpdate=false;
  }
  world.add(group);zone.group=group;group=null;zone.retry=0;zone.attempt=0;
  dirty=true
 }catch(e){
  if(zone.wanted){
   failed87++;zone.attempt=(zone.attempt||0)+1;
   zone.retry=performance.now()+Math.min(60000,2000*2**Math.min(5,zone.attempt));
   console.warn('校园细节稍后重试',zone.file,e)
  }
 }finally{
  clearTimeout(timer);
  if(group)disposeZone87(group);
  zone.request=null;pending87--;next87=0;dirty=true
 }
}
function streamView87(){
 if(!streams87.length)return;
 const now=performance.now(),eye=cam.position,q=e25QualityProfile(),scale=q.world;
 if(now>=next87){
  next87=now+105;
  const queue=[];
  for(const a of streams87){
   const d=a.distance=a.box.distanceToPoint(eye);
   a.wanted=d<(a.group||a.request?365:190*middleScale(hardwareProfile)+48)*scale+32;
   if(!a.wanted){
    if(a.request)a.request.abort();
    if(a.group){disposeZone87(a.group);a.group=null;removed87++}
   }else if(!a.group&&!a.request&&now>=a.retry){
    a.priority=d+(e25ViewFrustum.intersectsBox(a.box)?0:125);
    queue.push(a)
   }
  }
  queue.sort((a,b)=>a.priority-b.priority);
  for(const a of queue){if(pending87>=2)break;loadZone87(a)}
 }
 for(const a of streams87)if(a.group)for(const mesh of a.group.children){
  const g=mesh.geometry;
  mesh.visible=g.boundingBox.distanceToPoint(eye)<mesh.userData.range87*scale;
 }
}
window.campusZones=()=>({total:streams87.length,loaded:streams87.filter(a=>a.group).map(a=>a.file),
 pending:pending87,removed:removed87,failed:failed87,meshes:streams87.reduce((n,a)=>n+(a.group?a.count:0),0)});

// Keep each welded foundation vertex only once per road and 120 m tile.
// Use flat derivatives for these non-textured faces instead of normal buffers.



// Store the original nine float32 coordinates, preserving the original
// double-precision determinant calculation at lookup time.

const paving87=faceStore87();
function pavingTop87(id,x,y,tol,storage=paving87){
 const p=storage.pages[id>>>14],k=(id&16383)*9;
 const X=p[k],Y=p[k+1],H=p[k+2],dx=x-X,dy=y-Y;
 const u=p[k+3]-X,v=p[k+4]-Y,s=p[k+6]-X,t=p[k+7]-Y;
 const inv=1/(u*t-v*s),a=(dx*t-dy*s)*inv,b=(dy*u-dx*v)*inv;
 if(a< -tol||b< -tol||a+b>1+tol)return -Infinity;
 return H+a*(p[k+5]-H)+b*(p[k+8]-H)
}

function resizeSign87(image,limit){
 const k=limit/Math.max(image.width,image.height);
 if(k>=1)return image;
 const c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(image.width*k));c.height=Math.max(1,Math.round(image.height*k));
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,0,0,c.width,c.height);
 return c
}
function duplicateTurfArea(x,y){
 return x>=388&&x<=463&&y>=264&&y<=369||x>=335&&x<=412&&y>=375&&y<=450||
  x>=372&&x<=461&&y>=52&&y<=100
}
function trimDuplicateTurf(g){
 const p=g.attributes.position,c=g.attributes.color,idx=g.index.array;
 const inside=i=>duplicateTurfArea(p.getX(i),-p.getZ(i));
 const keep=new idx.constructor(idx.length);let at=0;
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],d=idx[i+2];
  if(c.array[a*c.itemSize]===48&&inside(a)&&inside(b)&&inside(d))continue;
  keep[at++]=a;keep[at++]=b;keep[at++]=d
 }
 if(at<idx.length)g.setIndex(new T.BufferAttribute(keep.slice(0,at),1))
}
async function decode(region){
 const buf=region||await campusBytes;
 if(!region)campusBytes=null;
 let slice=performance.now();
 const dv=new DataView(buf),len=dv.getUint32(12,true),g=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)));
 function baseArray(i){const ac=g.accessors[i],v=g.bufferViews[ac.bufferView],C={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[ac.componentType];return new C(buf,28+len+v.byteOffset,v.byteLength/C.BYTES_PER_ELEMENT)}
 // Shared data on disk must stay independently editable by the placement routines.
 const localArrays=new Map(),seenViews=new Set(),originalMeshes=g.meshes;
 function rawArray(i){return localArrays.get(i)??baseArray(i)}
 g.meshes=g.nodes.map((node,id)=>{
  const mesh=originalMeshes[node.mesh],same=new Map();
  node.mesh=id;
  function bind(i,key){
   const label=key+':'+i;
   if(same.has(label))return same.get(label);
   const a=g.accessors[i];
   let result=i;
   if(seenViews.has(a.bufferView)){
    result=g.accessors.push(a)-1;
    localArrays.set(result,baseArray(i).slice());
   }else seenViews.add(a.bufferView);
   same.set(label,result);
   return result;
  }
  const inst=node.extensions?.EXT_mesh_gpu_instancing?.attributes;
  if(inst)for(const k of Object.keys(inst))inst[k]=bind(inst[k],'inst'+k);
  return {...mesh,primitives:mesh.primitives.map((p,j)=>({...p,indices:bind(p.indices,'index'+j),
   attributes:Object.fromEntries(Object.entries(p.attributes).map(([k,i])=>[k,bind(i,k)]))}))};
 });

 const textures=[],textureCache=new Map();
 const root=new T.Group();
 repairClassrooms68(g,rawArray,!!region);
 let extra;
 function arr(i){
  const view=extra?.get(i)??rawArray(i);
  // Avoid retaining the entire decompression buffer for one live mesh.
  return !region&&view.buffer===buf?view.slice():view
 }
 if(!region){
  alignGate33(g,rawArray);extra=southStreetTrees(g,rawArray);rootReport=seatTrees(g,arr);
  lakeStreetTrees(g,arr,extra);plantCanteen56(g,arr,extra);shapeBauhinia(g,arr);climate.frame29=willowFrame29(g,arr)
 }
 for(let n of g.nodes){
  // No. 11 now uses the paired indoor stairs in each wing.
  if(n.mesh===undefined||n.name==='十一教 · 内院逐层双跑楼梯'||/^紫荆 · 花梗/.test(n.name))continue;
  if(performance.now()-slice>32){await new Promise(ok=>setTimeout(ok,0));slice=performance.now()}
  let p=g.meshes[n.mesh].primitives[0],a=p.attributes,b=new T.BufferGeometry();
  b.setAttribute('position',new T.BufferAttribute(arr(a.POSITION),3));b.setAttribute('color',new T.BufferAttribute(arr(a.COLOR_0),4,true));const ps=g.meshes[n.mesh].primitives,rm=new Uint8Array(b.attributes.position.count*2);
  const indices=ps.map(v=>arr(v.indices)),all=indices.length===1?indices[0]:new indices[0].constructor(indices.reduce((t,i)=>t+i.length,0));
  let off=0;
  for(const [j,ix] of indices.entries()){
   if(indices.length>1)all.set(ix,off);off+=ix.length;
   const props=g.materials[ps[j].material].pbrMetallicRoughness;
   const rough=Math.round(props.roughnessFactor*255),metal=Math.round(props.metallicFactor*255);
   for(let k=0;k<ix.length;k++){const j=2*ix[k];rm[j]=rough;rm[j+1]=metal}
  }
  b.setIndex(new T.BufferAttribute(all,1));b.setAttribute('finishRM',new T.BufferAttribute(rm,2,true));// Flat-shaded PBR derives face normals from screen-space derivatives.
  if(/^紫荆 · 渐细枝干/.test(n.name))pruneAvenue72(b);
  trimCanteen56(n.name,b);
  if(Eleven.mainWing.test(n.name))Eleven.openFloors(b);
  if(!region&&n.name==='校内景观')trimDuplicateTurf(b);
  if(a.TEXCOORD_0!==undefined||/花江与湖泊|图书馆|行道树|紫荆/.test(n.name))b.computeVertexNormals();
  if(/^十一教 · [AC]翼[横短弧]廊 1层$/.test(n.name)){
   // First-storey parapet, rails and balusters. Keep the slab and full-height columns.
   const y=b.attributes.position.array,keep=[];
   for(let j=0;j<all.length;j+=3){
    const top=Math.max(y[3*all[j]+1],y[3*all[j+1]+1],y[3*all[j+2]+1]);
    const tan=b.attributes.color.array[4*all[j]]===150;
    if((top>3.3&&top<3.8)||(tan&&Math.abs(top-2.613)<.01&&
      [0,1,2].every(k=>Math.abs(y[3*all[j+k]+1]-top)<.001)))continue;
    keep.push(all[j],all[j+1],all[j+2])
   }
   b.setIndex(keep)
  }
  const mat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.8});
  if(a.TEXCOORD_0!==undefined){
   b.setAttribute('uv',new T.BufferAttribute(arr(a.TEXCOORD_0),2));
   const img=g.images[g.textures[g.materials[p.material].pbrMetallicRoughness.baseColorTexture.index].source],view=g.bufferViews[img.bufferView];
   // GLB images are buffer views. Only the glTF texture has a "source" field.
   const plan=signPlan33(n.name,b);
   let map=plan?signMap33(plan,b):textureCache.get(img.bufferView);
   if(!map){
    map=new T.Texture();map.flipY=false;map.colorSpace=T.SRGBColorSpace;textureCache.set(img.bufferView,map);
    textures.push(createImageBitmap(new Blob([new Uint8Array(buf,28+len+view.byteOffset,view.byteLength)],{type:img.mimeType})).then(x=>{map.image=resizeSign87(x,640);if(map.image!==x)x.close();map.needsUpdate=true;dirty=true}))
   }
   mat.map=map;mat.alphaTest=.34;mat.vertexColors=false;
   if(plan)mat.userData.inscription=plan.text;
   auditSign33(n.name,img.bufferView,plan,map);
  }
  if(n.name.includes('加宽人行道')){
   // The old 1 cm joint ribbons fight the parking paint and the new tiled surface.
   const c=b.attributes.color,ix=b.index.array;
   b.setIndex(new T.BufferAttribute(ix.filter(i=>c.getX(i)>.05),1));
  }
  if(n.name==='行道树 · 湖岸 · 山林.005'&&climate.frame29){
   b.dispose();b=climate.frame29.geo;mat.flatShading=false;mat.roughness=.93
  }
  if(n.extras?.vehiclePart){collectCar(n.name,b,mat);continue}
  if(n.extensions){if(!oldShopText33(n,arr))attachInstances(n,b,mat,arr);continue}
  if(n.name==='图书馆 · 金色馆名')mat.emissive.setHex(0x6e521d);
  if(n.name==="花江与湖泊")waterSurface(mat);
  else if(n.name==='道路与人行道')surfaceDetail(mat,true);
  else if(/行道树|入口乔木|怡园|广场|花亭|步道|花园|中庭|前庭|棕榈|孔子雕像/.test(n.name))surfaceDetail(mat,false);
  const o=new T.Mesh(b,mat);o.name=n.name;o.castShadow=!['山体与校园绿地','校内景观','花江与湖泊','道路与人行道','跑道 · 球场 · 游泳池'].includes(n.name);o.receiveShadow=true;root.add(o);
  if(/^紫荆|^行道树 · 湖岸/.test(n.name))plants.add(o);
  if(region)continue;
  objects[n.name]=o;if(db.some(d=>d[0]===n.name&&d[8]))clickable.push(o)
 }
 await Promise.all(textures);
 return root
}
const qualityKey='huajiang-walk-quality';
let walkQuality=1,walkScale=1,detailScale=1,avgFrame=20,frameCount=0,lastSample=0;
try{const saved=localStorage.getItem(qualityKey);if(['0','1','2'].includes(saved))walkQuality=Number(saved)}catch{}
function setWalkQuality(level,save=true){
 walkQuality=level;walkScale=detailScale=1;frameCount=lastSample=0;avgFrame=20;
 if(save)try{localStorage.setItem(qualityKey,String(level))}catch{}
 Array.from($('walkQuality').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===level)));
 scaleDynamicDetail();updateSize()
}
function scaleDynamicDetail(){
 if(!linked.length)return;
 for(const item of linked){
  item.baseRanges??=item.ranges;
  item.ranges=item.baseRanges.map((v,i)=>i?Math.max(i===1?18:260,v*detailScale):v)
 }
 lastEye.set(NaN,NaN,NaN)
}
function paceWalk(now){
 if(lastSample){
  const dt=now-lastSample;
  if(dt>0&&dt<500){
   avgFrame+=(dt-avgFrame)*.12;
   if(++frameCount>=30){
    const floor=hardwareProfile.tier===0?.74:hardwareProfile.tier===2?.82:.78;
    const slow=avgFrame>(hardwareProfile.tier===0?20:18),fast=avgFrame<16.9;
    const next=walkQuality?1:slow?Math.max(floor,walkScale-.075):fast?Math.min(1,walkScale+.02):walkScale;
    const nextDetail=walkQuality===2?1:slow?Math.max(walkQuality?.9:.72,detailScale-.04):fast?Math.min(1,detailScale+.03):detailScale;
    if(next!==walkScale){walkScale=next;updateSize()}
    if(nextDetail!==detailScale){detailScale=nextDetail;scaleDynamicDetail()}
    frameCount=0
   }
  }
 }
 lastSample=now
}
function updateSize(){
 const dpr=Math.max(1,devicePixelRatio),area=innerWidth*innerHeight;
 // Keep a stable pixel grid during motion. Only the performance preset scales down.
 const ratio=!playing?Math.max(1,Math.min(dpr,1.5,Math.sqrt(4200000/area))):
  walkQuality===0?Math.max(.76,Math.min(dpr,1.6,Math.sqrt(4200000/area))*walkScale):
  walkQuality===1?Math.max(1,Math.min(dpr,1.6,Math.sqrt(4600000/area))):
  Math.max(1,Math.min(Math.max(1.35,dpr),2,Math.sqrt(8300000/area)));
 r.setPixelRatio(ratio);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);dirty=true
}
function note(d){
 let el=$('detail');el.hidden=!d;
 if(!d)return;
 const name=d[0],cat=d[5];
 let v='<small style="display:block">'+(cat||'校园景观')+'</small>';
 if(diningPlans[d[8]])v+='<small>'+(d[8]==='606915477'?'小食堂 · ':'')+'打饭窗口和就餐区按建筑轮廓模拟。</small>';
 if(name.includes('主席台'))v='<small>花江运动区 · 田径场西侧</small><div>两侧为无座椅的阶梯看台</div>';
 if(places.has(name))v='<small>位置与尺寸按现有资料估算。</small><div>'+(name.endsWith('长椅')?'按 G 进入，靠近长椅按 R 坐下，再按 R 起身。':name.endsWith('台阶')?'面向 21、22 栋，左侧台阶，右侧坡道。':'按 G 进入校园。')+'</div>';
 if(name==='图书馆')v+='<small>正门保留台阶，按 G 后按住 W 即可进入一楼。</small>';
 if(name==='图书馆一楼')v='<small>中庭与玻璃幕墙参考照片，阅览区布局为估算。按 G 即可在一楼活动。</small>';
 if(name=='紫荆路')v='<small>紫荆路 · 球类馆至润苑路口<br>花期场景为示意。</small>';
 if(name.endsWith('区宿舍'))v='<small>按照片区分宿舍外观，分区与楼号对应为估算。</small>';
 if(name=='孔子雕像')v='<small>图书馆前 · 正德广场中轴<br>依据照片塑形，高度与基座尺寸为估算。</small>';
 if(name=='花江桥')v='<small>花江路 · 花江桥<br>主拱、侧拱、桥面高程及引坡按照片估算。</small>';
 if(name=='花江步道')v='<small>花江西岸 · 步道走向和树木位置按照片估算。</small>';
 if(name=='南门')v='<small>花江校区正门 · 迎宾路南端<br>校名石、花坛与门岗按照片建模，尺寸估算。</small>';
 if(name.includes('中央食堂'))v+='<small>中柱两侧均可直穿。</small>';
 if(name=='花江慧谷')v='<small>红亮学生活动中心西南侧 · 四创楼群<br>楼栋对应关系和连廊位置按航拍估算。</small>';
 if(name=='图书馆东门花园')v='<small>图书馆东门至相思湖 · 绿篱与花亭位置按俯视图估算。</small>';
 if(name.includes('通道'))v='<small>怡园餐厅 · 面向正门<br>按 G 进入，按住 W 直行穿过食堂。</small>';
 if(name.includes('体育馆用地'))v='<small>仅示意所在区域，未核实单体轮廓。</small>';
 el.innerHTML='<button id="close">✕</button><b>'+name33(d)+'</b>'+v;
 if(diningPlans[d[8]]){
  const row=document.createElement('div');row.className='lanes';el.append(row);
  btn('进入就餐区',()=>visitDining(d),row)
 }
 if(name==='图书馆'||name==='图书馆一楼'||name==='图书馆侧景'){
  const row=document.createElement('div');row.className='lanes';el.append(row);
  btn('进入一楼',()=>{if(!playing)enter();travel('图书馆一楼')},row);
  btn('门前侧景',()=>go('图书馆侧景'),row);
  btn('建筑全景',()=>{select(lookup('图书馆'));move(205,172,11,305,1.27,.51)},row)
 }
 if(name=='花江慧谷'||name=='慧谷湖畔'){
  const row=document.createElement('div');row.className='lanes';el.append(row);
  btn(name=='花江慧谷'?'从湖畔看':'看慧谷',()=>go(name=='花江慧谷'?'慧谷湖畔':'花江慧谷'),row)
 }
 if(name.includes('中央食堂')||name=='食堂正门'||name=='食堂背面'||name=='食堂路口'){
  const row=document.createElement('div');row.className='lanes';el.append(row);
  if(name!='食堂路口')btn('看路口',()=>go('食堂路口'),row);
  if(name!='食堂正门')btn('看正门',()=>go('食堂正门'),row);
  if(name!='食堂背面')btn('看背面',()=>go('食堂背面'),row);
  for(const side of ['左','右'])btn('走'+side+'通道',()=>{if(!playing)enter();travel('食堂'+side+'通道')},row)
 }
 $('close').onclick=()=>{el.hidden=true;select(null)};
}
function select(d){if(focus)focus.material.emissive.setHex(0);focus=d&&objects[d[0]];if(focus&&focus.name!=='图书馆')focus.material.emissive.setHex(0x1a1202);dirty=true}
function fly(target,eye,duration=700){
 flying={from:cam.position.clone(),to:eye,start:performance.now(),duration,origin:controls.target.clone(),target};dirty=true;
}
function move(x,y,h,dist,az,el,snap=false){
 const t=new V(x,h+contour(x,y),-y),q=new V().setFromSphericalCoords(dist,Math.PI/2-el,az).add(t);
 if(snap){flying=null;cam.position.copy(q);controls.target.copy(t);controls.update();dirty=true}
 else fly(t,q);
}
function setScene(on){
 indoor=on;
 controls.minDistance=on?.6:2.5;controls.maxDistance=on?33:5600;cam.near=on?.025:1;cam.far=on?140:11000;cam.fov=on?58:37;cam.updateProjectionMatrix();
 sunTile='';
 const w=on?10:1580;Object.assign(light.shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:on?.1:15,far:on?40:4300});
 light.shadow.camera.updateProjectionMatrix();light.shadow.normalBias=on?.012:.36;light.shadow.bias=on?-.00006:-.00031;r.shadowMap.needsUpdate=true;
 for (let k of ['trees','labels'])$(k).disabled=on;
}
function go(n,snap=false){
 if(challenges.solo)return;
 if(!playing&&window.__campusReady)guardTravel();
 $('tips').hidden=true;$('res').innerHTML='';$('find').value='';$('find').blur();
 if(n.endsWith('就餐区')){
  const row=lookup(n.slice(0,-3));if(row&&diningPlans[row[8]])visitDining(row);return
 }
 if(!places.has(n)&&n.includes('思源湖'))n=n.replace('思源湖','思援湖');if(playing){travel(n);return} const changed=false;
 if(changed||!active)setScene(false);
 for(let el of $('nav').children)el.classList.toggle('on',el.innerText===n);
 select(null);active=n;
 if(n==='十一教俯视'||n==='十一教弧廊'){
  note(null);
  if(n==='十一教俯视')move(168,12,7,Math.max(254,246/cam.aspect),1.996,1.47,snap);
  else move(201,4,10,51,1.65,.39,snap);
  return
 }
 if(n==='北门后街'){note(null);move(-52,923,5,72,.7,.12,snap);return}
 if(n=='全校'){note(null);move(34,-110,1,Math.max(3370,3920/cam.aspect),.19,.865,snap||changed);return}
 let d=lookup(n);if(!d)return;note(d);select(d);
 if(schoolView(n,snap))return;if(places.has(n)){siteView(n,snap);return}
 let [name,x,y,h,w]=d,dist=Math.max(112,2.38*w),az=.46,el=.68;
 if(name==='花江运动区'||name==='思齐湖运动区'){
 const north=name==='花江运动区';
 move(north?61:59,north?706:-681,1,Math.max(386,388/cam.aspect),0,1.505,snap);return
 }
 if(name=='花江桥'){move(636.8,790.5,4.47,Math.max(78,139/cam.aspect),-.143,.026,snap);return}
 if(name=='花江步道'){move(611.5,744,2.4,24,-.337,.018,snap);return}
 if(name=='图书馆'){move(265,175,7.6,Math.max(31.7,42/cam.aspect),1.557,-.108,snap);return}
 if(name=='食堂路口'){move(11,477,7,Math.max(94,159/cam.aspect),.66,.23,snap);return}
 if(name=='图书馆侧景'){move(265,175,7.52,30,1.03,-.131,snap);return}
 if(name=='图书馆一楼'){move(201,172,3.18,19,1.76,.271,snap);return}
 if(name=='紫荆路'){move(-442.94,288.89,3.65,20.62,-.872,-.081,snap);return}
 if(name=='食堂背面'){move(64,557,6.05,Math.max(24,39/cam.aspect),Math.PI,-.113,snap);return}
 if(name=='孔子雕像'){move(306,208,3.69,12.32,-.22,-.125,snap);return}
 if(name=='第十七教学楼'){move(217,-229,9,Math.max(132,218/cam.aspect),-.073,.28,snap);return}
 if(name.endsWith('区宿舍')){move(x,y,9,Math.max(104,164/cam.aspect),name.startsWith('F')?1.89:1.12,.414,snap);return}
 if(n=='正德广场'){az=.04;el=.44;dist=350}
 if(name=='食堂正门'||name.includes('通道')){move(x,515,7.42,Math.max(29,43/cam.aspect),0,-.077,snap);return}
 if(name.includes('中央食堂')){move(62,513,5.3,Math.max(132,236/cam.aspect),-.27,.387,snap);return}
 if(name.includes('红亮')){move(-84,461,12.55,Math.max(74,125/cam.aspect),-.245,.245,snap);return}
 if(name=='慧谷湖畔'){move(-186,296,12,Math.max(245,374/cam.aspect),1.13,.21,snap);return}
 if(name=='花江慧谷'){move(-220,396,10,Math.max(127,215/cam.aspect),-1.14,.412,snap);return}
 if(name.includes('文科楼')){move(29,126,11.7,Math.max(75,119/cam.aspect),1.393,.01,snap);return}
 if(name.includes('信通楼')){move(307.5,344,11.9,Math.max(48,81/cam.aspect),0,-.111,snap);return}
 if(name=='图书馆东门花园'){move(320,172,.55,Math.max(186,162/cam.aspect),Math.PI/2,1.54,snap);return}
 if(name.includes('主席台')){move(47,706.56,6.9,Math.max(93,154/cam.aspect),Math.PI/2,.044,snap);return}
 if(name=='南门'){move(310,-804,5.37,25.6*Math.max(1,.97/cam.aspect),-.38,-.102,snap);return}
 if(name=='彩虹大道'){el=.255;az=-.08;dist=185}
 if(name=='迎宾桥'){el=.29;az=.12;dist=190}
 if(name.includes('信通楼')){el=.305;az=0;dist=237}
 move(x,y,h*.44,dist*Math.max(1,1.28/cam.aspect),az,el,snap||changed)
}
function pin(n,t=n){
 let d=lookup(n);if(!d)return;let el=document.createElement('button');el.className='mark';el.textContent=t;
 el.onclick=()=>go(n);$('pins').append(el);pins.push([el,new V(d[1],d[3]+2,-d[2]),n]);
}
function updatePins(){
 let taken=[];
 for(let [el,pos,n] of pins){
 let v=pos.clone().project(cam),x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2-17;
 let hidden=indoor||!showPins||x<55||x>innerWidth-58||y<80||y>innerHeight-90||v.z>1||v.z<0||cam.position.distanceTo(controls.target)<450||taken.some(p=>Math.abs(x-p[0])<111&&Math.abs(y-p[1])<54);
 el.hidden=hidden;if(hidden)continue;taken.push([x,y]);el.style.left=x+'px';el.style.top=y+'px'
 }$('north').style.transform='rotate('+controls.getAzimuthalAngle()+'rad)'
}
// Camera-centred sky with procedural cumulus clouds. No web textures.
const sunshine=new V(-.74,1.04,.63).normalize();
function addSky(){
 let seed=634655,values=new Uint8Array(256*256);
 for(let i=0;i<values.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;values[i]=seed>>>24}
 const tex=new T.DataTexture(values,256,256,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 const sky=new T.Mesh(new T.SphereGeometry(1,48,32),new T.ShaderMaterial({
  uniforms:{noiseMap:{value:tex},sunPos:{value:sunshine},skyLight:climate.sky,evening:climate.evening,mist:climate.haze},
  side:T.BackSide,depthWrite:false,
  vertexShader:`
   varying vec3 ray;
   void main(){
    ray=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=clip.xyww;
   }`,
  fragmentShader:`
   varying vec3 ray;
   uniform vec3 sunPos;uniform vec4 skyLight;uniform float evening,mist;
   uniform sampler2D noiseMap;
   float noise2(vec2 p){
    vec2 a=floor(p),v=fract(p); v=v*v*(3.-2.*v);
    return texture2D(noiseMap,(a+v+.5)/256.).r;
   }
   float cloud(vec2 uv){
    float a=.51,f=0.;
    for(int i=0;i<7;i++){
     f+=noise2(uv)*a;
     uv=mat2(1.72,1.16,-1.16,1.72)*uv+13.341;
     a*=.5;
    }
    return f;
   }
   void main(){
    vec3 rd=normalize(ray);
    float h=max(0.,rd.y),s=max(0.,dot(rd,sunPos));
    vec3 col=mix(vec3(.63,.80,.965),vec3(.072,.333,.774),smoothstep(0.,.59,pow(h,.63)));
    col=mix(col,vec3(.015,.134,.532),smoothstep(.25,.92,h));
    col+=vec3(.91,.79,.59)*(.21*pow(s,9.)+.55*pow(s,160.)+1.9*smoothstep(.99965,.99993,s));
    float density94=0.,lit94=0.;
    if(h>.004){
     vec2 uv=rd.xz*vec2(1.62,1.94)/(h+.086)+vec2(23.24,4.3);
     float f=cloud(uv);
     float density=smoothstep(.466,.712,f+skyLight.z*.245)*smoothstep(.004,.131,h);
     if(density>.002){
      float edge=cloud(uv+sunPos.xz*.18);
      float lit=clamp(.74+2.18*(f-edge)-1.59*(f-.6),0.,1.);
      vec3 tint=mix(vec3(.378,.476,.656),vec3(1.,.99,.961),lit);
      density94=density;lit94=lit;
      col=mix(col,tint+vec3(.31,.23,.156)*pow(s,11.),density);
     }
    }
// skyLight = daylight, twilight, cloud cover, rain
float day=skyLight.x,warm=skyLight.y,overcast=skyLight.z;
// Colour the existing cloud banks from below. Sunward wisps hold their
// highlights above the skyline while the opposite horizon stays cooler.
float wisps=cloud(rd.xz*vec2(3.4,11.)/(.31+h)+rd.y*3.);
vec3 clouds=mix(vec3(.26,.34,.43),vec3(.79,.806,.842),clamp(wisps+.41-h*.9,0.,1.));
float twilight=smoothstep(.008,.97,warm);
if(twilight>0.){
 float facing=smoothstep(-.65,1.,dot(rd.xz,sunPos.xz));
 float low=1.-smoothstep(.09,.46,h);
 float veil=smoothstep(.37,.72,wisps);
 float belt=1.-smoothstep(.18,.70,h);
 vec3 zenith=mix(vec3(.045,.115,.365),vec3(.031,.056,.242),evening);
 vec3 lilac=mix(vec3(.53,.211,.398),vec3(.417,.108,.28),evening);
 vec3 amber=mix(vec3(1.15,.367,.198),vec3(1.34,.222,.048),evening);
 vec3 horizon=mix(vec3(.69,.33,.32),amber,facing);
 vec3 sky=mix(zenith,lilac,belt*(.44+.34*facing));
 sky=mix(sky,horizon,low*(.61+.36*facing));
 vec3 peach=mix(vec3(1.36,.52,.33),vec3(1.62,.34,.094),evening);
 vec3 shade=mix(zenith*1.12,vec3(.44,.175,.213),low);
 float scatter=belt*(.38+.62*facing);
 vec3 underside=mix(shade,peach,scatter*(.28+.72*lit94));
 sky=mix(sky,underside,density94*.87);
 sky+=peach*(.065+.34*scatter)*veil*(1.-.83*density94);
 sky+=vec3(1.,.62,.20)*(.26*pow(s,9.)+.68*pow(s,68.)+1.45*pow(s,450.)+2.8*smoothstep(.99965,.99993,s))*(1.-.67*density94);
 col=mix(col,sky,twilight*.97);
 clouds=mix(clouds,mix(shade,underside,.72),twilight*.70*(1.-skyLight.w));
}
col=mix(col,clouds*(1.-skyLight.w*.53),overcast);

vec2 grid=rd.xz/(.2+h)*267.;
float star=step(.996,noise2(floor(grid)))*(1.-smoothstep(.02,.32,length(fract(grid)-.5)));
vec3 night=mix(vec3(.035,.061,.125),vec3(.003,.007,.029),smoothstep(0.,.61,h));
night+=vec3(.6,.72,1.)*(star*(1.-warm)*smoothstep(.04,.3,h)+.23*smoothstep(.99952,.99968,s)+.045*pow(s,83.))*(1.-overcast);
col=mix(night,col,max(day,(.73+.13*twilight*(1.-overcast))*warm));
col=mix(col,mix(vec3(.186,.23,.277),vec3(.66,.735,.79),day),mist*.58);

    // Distant landscape belongs to the sky only. It fades away above the campus.
    if(rd.y<.27 && cameraPosition.y<150.){
     vec2 a=normalize(rd.xz);
     float fade=(1.-smoothstep(22.,150.,cameraPosition.y))*(1.-mist*.75);
     float farPeak=.033+.192*cloud(a*5.3+7.3);
     float nearPeak=.012+.137*cloud(a*8.7+14.);
     float crags=cloud(a*39.+vec2(rd.y*32.,rd.y*16.));
     vec3 haze=mix(vec3(.192,.323,.425),vec3(.494,.64,.707),.47*crags+.34*(1.-h));
     haze=mix(haze,mix(vec3(.61,.35,.44),vec3(.77,.28,.26),evening),twilight*(1.-overcast)*(.32+.5*s));
     col=mix(col,haze*(.045+.955*day)*(1.-warm*.47),fade*(1.-smoothstep(farPeak-.003,farPeak+.002,rd.y)));
     col=mix(col,mix(vec3(.093,.239,.264),vec3(.281,.472,.464),crags)*(.046+.954*day)*(1.-warm*.51),fade*(1.-smoothstep(nearPeak-.001,nearPeak+.002,rd.y)));
    }
// Two limestone outcrops along the eastern sightline from the shopping lane.
float nearStreet=1.-smoothstep(52.,188.,distance(cameraPosition.xz,vec2(98.,-589.)));
if(nearStreet>0. && rd.x>.8 && rd.y<.31){
 float u=rd.z/rd.x+(cameraPosition.z+589.)*.0014;
 float v=rd.y/rd.x+cameraPosition.y*.0014;
 vec2 p=vec2(u,v);
 float leaf=cloud(158.*p);
 float ribs=cloud(p*vec2(206.,29.)+vec2(4.,-3.));
 float wall=.159*exp(-pow(abs((u+.044)/.049),2.6));
 float slope=.205*exp(-pow(abs((u-.101)/.128),2.32));
 float ridge=.029+max(wall,slope)+.03*(cloud(38.*p)-.53)+.009*(leaf-.5);
 float cliff=smoothstep(.23,.79,ribs+.38*wall*4.-.55*slope*4.)*(1.-smoothstep(.125,.21,v));
 vec3 trees=mix(vec3(.011,.034,.042),vec3(.058,.131,.111),leaf*leaf*1.03);
 vec3 rock=mix(trees,vec3(.225,.235,.246)*ribs*ribs*1.55,cliff);
 col=mix(col,rock*(.1+.9*day)+vec3(.015,.032,.06)*day,nearStreet*(1.-smoothstep(18.,76.,cameraPosition.y))*(1.-mist*.85)*(1.-smoothstep(ridge-.001,ridge+.001,v)));
}

    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }));
 sky.layers.enable(6);sky.frustumCulled=false;sky.renderOrder=999;scene.add(sky);
}
// Shared reflection atlas for the river, five lakes and ornamental pools.
const life={clock:{value:0},valid:{value:0},last:0,actors:[],near:[],mirror:new T.PerspectiveCamera(),mirrorVP:{value:new T.Matrix4()},batches:[]};
function setupLake(){
 const lake=life.lake=objects['花江与湖泊'],orig=lake.material,fresh=orig.clone();
 life.rt=new T.WebGLRenderTarget(640,360,{type:r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType});
 life.bounds=navData.water.map(([ring])=>{
  const b=new T.Box3();for(const [x,y] of ring)b.expandByPoint(new V(x,.24,-y));return b.expandByScalar(.35)
 });
 fresh.customProgramCacheKey=()=>'campus-water-2';
 fresh.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{weatherLight:climate.sky,river:{value:life.rt.texture},mirrorVP:life.mirrorVP,seconds:life.clock,screenSize:study.eyeSize,mirrorReady:life.valid,sunRay:{value:sunshine},bed:{value:study.noise}});
  s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');
  s.uniforms.bankField={value:site.depthMap};
  s.fragmentShader='varying vec3 wp; uniform mat4 mirrorVP; uniform vec4 weatherLight;uniform vec2 screenSize; uniform sampler2D river,bed,bankField; uniform float seconds,mirrorReady; uniform vec3 sunRay;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   
   if(wp.y<.245){
    vec3 eye=normalize(cameraPosition-wp);
    float a=sin(wp.z*4.4+sin(wp.x*1.6+wp.z*.81)+seconds*1.12);
    float b=sin(wp.x*2.6+wp.z*8.7+a*2.2-seconds*1.49);
    float c=sin(wp.z*14.6+b*1.8+wp.x*1.6+seconds*1.76);
    float d=sin(wp.x*5.27+wp.z*2.3+c+seconds*1.03);
    float attenuation=1./(1.+.012*distance(cameraPosition,wp));
    vec2 ripple=vec2(d+b,a+b+c)*(.28+.58*attenuation)*(.6+.4*weatherLight.x+.75*weatherLight.w);
    vec3 wave=normalize(vec3(.052*ripple.x,1.,.053*ripple.y));
    vec4 clip=mirrorVP*vec4(wp,1.);vec2 uv=clip.xy/max(.0001,clip.w)*.5+.5;
    vec3 env=texture2D(river,clamp(uv+ripple*vec2(.00148,.0031),.001,.999)).rgb;
    env=mix(vec3(.31,.52,.64),env,mirrorReady);
    float edge=pow(1.-clamp(dot(eye,wave),0.,1.),2.);
    vec2 shoreUV=(vec2(wp.x,-wp.z)+vec2(200.,785.))/vec2(900.,1196.);
    float depth=(.502-texture2D(bankField,shoreUV).r)*28.33;
    float shallows=(1.-smoothstep(-.5,10.,depth+.21*(a+b)))*smoothstep(-1.5,-.2,depth);
    vec2 bent=wp.xz+refract(-eye,wave,.75).xz*.77;
    float gravel=texture2D(bed,bent*.029).r;
    vec3 base=mix(vec3(.014,.115,.126),vec3(.062,.174,.133)+vec3(.14,.118,.067)*gravel,shallows);
    float shine=pow(max(0.,dot(reflect(-eye,wave),sunRay)),340.);
    outgoingLight=mix(base+outgoingLight*.092,env*vec3(.88,.98,1.),.28+.54*edge)+vec3(.006*(a+b+c)+.061*pow(max(a*b*c,0.),6.))+vec3(2.3,1.86,1.26)*shine*mix(.045,.85,weatherLight.x)*(1.-weatherLight.z);
    float tranquil=1.-weatherLight.x;
    outgoingLight=mix(outgoingLight,mix(vec3(.006,.018,.024),env*vec3(.69,.79,.85),.48+.38*edge),tranquil*.95);
   }
   #include <opaque_fragment>
  `);
 };
 study.materials.push({o:lake,orig,fresh});lake.material=fresh;
}
function renderLake(){
 const {lake,rt,mirror}=life;
 life.hasReflection=false;
 life.valid.value=0;
 if(!study.enabled||!lake.visible||cam.position.y<.26||cam.position.y>670)return;
 cam.updateMatrixWorld();
 const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 if(!life.bounds.some(b=>fr.intersectsBox(b)&&(!playing||b.distanceToPoint(cam.position)<68)))return;
 const overview=!playing&&controls.getDistance()>180;
 const sz=study.eyeSize.value,k=playing?Math.min(.31,448/sz.x):overview?Math.min(.34,620/sz.x):Math.min(.62,1080/sz.x);
 const w=Math.ceil(sz.x*k),h=Math.ceil(sz.y*k);
 if(rt.width===w&&rt.height===h&&reuseMirror(life,playing?145:overview?650:350)){life.hasReflection=true;return}
 rt.setSize(w,h);
 mirror.copy(cam);mirror.position.y=.48-cam.position.y;
 const dir=cam.getWorldDirection(new V());dir.y*=-1;mirror.lookAt(mirror.position.clone().add(dir));
 if(playing){mirror.layers.set(0);mirror.far=410;mirror.updateProjectionMatrix()}
 mirror.updateMatrixWorld();life.mirrorVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 const pending=r.shadowMap.needsUpdate,oldPlanes=r.clippingPlanes,leaf=leafMaterial.uniforms.screenY;
 lake.visible=false;r.clippingPlanes=[new T.Plane(new V(0,1,0),-.25)];r.shadowMap.needsUpdate=false;
 leaf.value=rt.height;
 try{r.setRenderTarget(rt);r.render(scene,mirror);life.hasReflection=true}
 finally{leaf.value=sz.y;r.setRenderTarget(null);r.clippingPlanes=oldPlanes;lake.visible=true;r.shadowMap.needsUpdate=pending}
}
function batch(geo,limit,mat=new T.MeshStandardMaterial({roughness:.74})){
 const m=new T.InstancedMesh(geo,mat,limit);m.count=0;m.receiveShadow=true;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m
}
const proxyPart=new T.Object3D(),upAxis=new V(0,1,0),dye=new T.Color();
function put(m,col,parent){
 if(m.count>=m.instanceMatrix.count)return;
 proxyPart.updateMatrix();
 if(parent)proxyPart.matrix.premultiply(parent);
 m.setMatrixAt(m.count,proxyPart.matrix);m.setColorAt(m.count++,dye.setHex(col))
}
function limb(m,from,to,rad,col,parent){
 const delta=to.clone().sub(from);
 proxyPart.position.lerpVectors(from,to,.5);proxyPart.scale.set(rad,delta.length()+.02,rad);
 proxyPart.quaternion.setFromUnitVectors(upAxis,delta.normalize());put(m,col,parent)
}
function upload(m){
 if(!m.count)return;
 for(const a of [m.instanceMatrix,m.instanceColor]){
  if(a.addUpdateRange&&m.count<a.count){a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize)}
  a.needsUpdate=true
 }
}
function grow(){
 const m=life.wood,p=cam.position;
 m.visible=study.enabled&&objects['行道树 · 湖岸 · 山林'].visible&&p.y<110;
 if(!m.visible||life.center&&life.center.distanceToSquared(p)<49)return;
 life.center=p.clone();m.count=0;
 const nearby=[];
 for(const tree of navData.canopies){
  const [x,y,z,w,h,r,g,b,kind]=tree,ds=(x-p.x)**2+(z-p.z)**2;
  if(kind!==2&&ds<(playing?3600:9200)&&w>1.26&&y>3)nearby.push([ds,tree])
 }
 nearby.sort((a,b)=>a[0]-b[0]);
 for(const [ds,[x,y,z,w,h,,,,kind]] of nearby){
  let seed=(x*39829+z*89513)|0;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const n=4+Math.floor(3*rand()),phase=rand()*6.28;
  for(let i=0;i<n;i++){
   const a=i*2.4+phase+rand()*.48,base=kind===1?y*(.42+rand()*.145):Math.max(2.1,y*(.43+rand()*.21));
   const pos=(rad,angle,Y)=>new V(x+w*rad*Math.cos(angle),Y,z+w*rad*Math.sin(angle));
   const root=new V(x,base,z),bend=pos(.18+rand()*.1,a,base+.45+rand()*.55);
   const fork=pos(.45,a+.19,y-h*(.21+rand()*.27)),tip=pos(.77,a-.09,y+.15*h);
   const tint=[0x604937,0x594538,0x524236][i%3];
   limb(m,root,bend,.139,tint);limb(m,bend,fork,.096,tint);limb(m,fork,tip,.061,tint);
   for(const side of [-1,1]){
    const t=pos(.69+rand()*.17,a+side*.47,y-h*rand()*.45);
    limb(m,fork,t,.043,tint);
    if(ds<2200){
     limb(m,t,pos(.89,a+side*.61,t.y+.59),.022,tint);
     limb(m,bend,pos(.51,a+side*.54,y-.36*h),.048,tint)
    }
   }
  }
  if(m.count>=m.instanceMatrix.count)break
 }
 upload(m)
}

// Map coordinates are metres east and north. Characters face -Z in model space.
function route(points,count,car=false,offset=0,phase=0){
 let length=0;
 const seg=[];
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],dx=points[i][0]-x,dy=points[i][1]-y,l=Math.hypot(dx,dy);
  seg.push({x,y,u:dx/l,v:dy/l,start:length,end:length+l});length+=l
 }
 function point(s){
  s=clamp(s,0,length);
  const a=seg.find(q=>s<=q.end)||seg[seg.length-1];
  return [a.x+a.u*(s-a.start)+offset*a.v,a.y+a.v*(s-a.start)-offset*a.u]
 }
 for(let i=0;i<count;i++){
  const id=life.actors.length;
  life.actors.push({point,length,car,id,s:(i+phase)*length/count,dir:1,speed:car?6.5:1.17+.097*(id%5),stride:id*3.33})
 }
}
function traffic(){
 if(!navMap)makeMap();
 const q=[[222.75,313.56],[187.31,340.05],[133.12,381.68],[113.58,398.49],[34.32,458.57],[-33.39,508.28],[-76.76,542.4]];
 const bridge=[[573,799],[700,782.1]];
 const roads=streetRoutes;
 for(const [pts,n,w] of [[q,3,2.15],[bridge,1,1.86],[roads[0],4,2],[roads[1],3,1.82]]){
  route(pts,n,true,w,.56);route(pts.slice().reverse(),n,true,w,.19)
 }
 route(roads[2],3,true,0,.16);route(roads[3],2,true,0,.64);
 campusWalkers71();
 dormLoop();
 if(saloonParts.length!==7)throw Error('轿车部件不完整');
 life.box=batch(new T.BoxGeometry(),3200);life.ball=batch(new T.SphereGeometry(1,12,8),8500);
 life.bone=batch(new T.CylinderGeometry(.79,1,1,12),2400);
 life.body=saloonParts[0].mesh;
 const cv=document.createElement('canvas');cv.width=cv.height=64;
 const c=cv.getContext('2d'),gradient=c.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'#151019cc');gradient.addColorStop(.55,'#17142372');gradient.addColorStop(1,'#15101900');c.fillStyle=gradient;c.fillRect(0,0,64,64);
 life.contact=batch(new T.PlaneGeometry().rotateX(-Math.PI/2),500,new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 life.batches=[life.box,life.ball,life.bone,...saloonParts.map(p=>p.mesh),life.contact]
}
const actorRoot=new T.Object3D();
function part(m,col,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 proxyPart.position.set(x,y,z);proxyPart.scale.set(w,h,d);proxyPart.rotation.set(rx,ry,rz);put(m,col,actorRoot.matrix)
}
function student(a){
 const {ball,box,bone}=life,{id,stride}=a;
 const style=a.appearance;
 const shirt=style?.shirt(a)??[0x467fac,0xfffaf2,0xc76543,0x234555,0xf2c977,0x7a8d70,0xe6bec7,0xd7e2e8][id%8],pants=[0x23314a,0x30373a,0x406586,0x83664e][id%4],skin=style?.skin??[0xe3aa83,0xeeb88c,0xcd9067,0xf2c199][id%4],hair=[0x493029,0x241f26,0x32252a,0x281e1d][id%4];
 const cameraGap=actorRoot.position.distanceToSquared(cam.position);
 const near=cameraGap<24*24,detail=cameraGap<14*14;
 const combat=a.kind==='runner'||a.kind==='soldier'||a.kind==='guard';
 const blink=1-.89*Math.max(0,1-Math.abs((shore74.clock+id*1.773)%4.5-2.53)/.103);
 const t=a.paused?0:Math.cos(stride),h=.932-.028*Math.cos(2*stride-.14)-(a.fall?.18*fallState(a.fall).crouch:0);
 const fs=a.fall?fallState(a.fall):null,impact=fs?fs.amount:0,brace=fs?fs.brace:0,push=fs?fs.push:0,crouch=fs?fs.crouch:0;
 part(ball,shirt,0,h+.3,-.015,.221,.349,.156);part(box,shirt,0,h+.176,0,.367,.29,.249);
 part(ball,pants,0,h,0,.185,.132,.136);part(ball,skin,0,h+.601,0,.074,.106,.075);
 part(ball,skin,0,h+.767,-.027,.132,.165,.14);
 part(ball,hair,0,h+.83,.006,.145,.129,.155);
 if(!combat&&id%3===1)part(ball,hair,0,h+.68,.115,.149,.205,.096);
 for(const side of [-1,1]){
  if(!near)part(ball,0x2b2421,.053*side,h+.777,-.155,.011,.014,.01);
  if(id%4){
   part(box,0x36404b,.145*side,h+.383,-.126,.042,.317,.049,0,0,-side*.087);
   if(near)part(ball,0x36404b,.147*side,h+.518,.018,.029,.047,.172,-.08)
  }
  const s=.096*side,g=footCycle(stride+(side<0?Math.PI:0),0,a.paused?0:.83);
  const foot=new V(s,g.y,g.z),hip=new V(s,h,-side*.032*t);
  if(fs){
   foot.x+=side*(.105*impact+.045*crouch);
   foot.z=mix(foot.z,side>0?.035:-.07,impact*.8)-crouch*.045;
   foot.y+=(side>0?.055*brace+.065*crouch:.035*crouch)+.17*fs.twist;foot.z+=side*.17*crouch
  }
  const knee=solveLeg(hip,foot,.437,side);
  limb(bone,hip,knee,.093,pants,actorRoot.matrix);limb(bone,knee,foot,.075,pants,actorRoot.matrix);
  part(ball,pants,knee.x,knee.y,knee.z,.077,.079,.076);
  const bootY=foot.y-.031+.056*Math.sin(g.angle);
  part(ball,combat?0x463d32:0xf0ebe4,foot.x,bootY,foot.z-.053,.073,.068,.147,g.angle);
  if(detail){
   const cs=Math.cos(g.angle),sn=Math.sin(g.angle);
   const shoe=(c,dy,dz,w,H,D)=>part(box,c,foot.x,bootY+dy*cs-dz*sn,foot.z-.053+dz*cs+dy*sn,w,H,D,g.angle);
   shoe(combat?0x232320:0x344555,-.046,0,.137,.036,.245);
   shoe(combat?0x594e3a:shirt,.027,.065,.136,.11,.122);
   for(const j of [-1,0,1])shoe(combat?0xa48f66:0xb6c6cf,.061,-.024+.028*j,.093,.009,.013);
   if(combat){
    part(ball,0x373d36,knee.x,knee.y,knee.z-.052,.084,.095,.045);
    part(box,0x656450,knee.x,knee.y,knee.z-.089,.105,.091,.022);
    part(box,0x3b433a,side*.17,(hip.y+knee.y)*.5,(hip.z+knee.z)*.5,.069,.148,.153)
   }
  }
  const swing=.144+.374*side*t;
  const elbow=new V(side*.251,h+.478-.28*Math.cos(swing),.28*Math.sin(swing));
  const hand=new V(side*.236,elbow.y-.249*Math.cos(swing-.34),elbow.z+.249*Math.sin(swing-.34));
  style?.pose(side,h,t,elbow,hand,a);
  if(a.healUntil){
   elbow.set(side*.26,h+.18,-.06);hand.set(side*.115,h+.26+.04*Math.sin(shore74.clock*7+side),-.28);
   if(side===1){
    part(box,0xf5f4ee,0,h+.24,-.28,.22,.155,.09);
    for(const w of [.035,.11])part(box,0xba3642,0,h+.24,-.33,w,.145-w,.012)
   }
  }
  if(a.student&&a.burst>0)teammatePose(side,h,elbow,hand,part,box);
  if(fs){
   elbow.x+=side*(.115*brace+.045*push);
   hand.x+=side*(.215*brace+.09*push);
   elbow.z=mix(elbow.z,side*.055+.09,brace*.68);
   hand.z=mix(hand.z,.17*fs.back,brace*.86);hand.y+=.29*fs.twist+.1*fs.side*side*fs.roll;
   hand.y+=.075*brace-.04*push
  }
  part(ball,shirt,.174*side,h+.477,0,.087,.09,.093);
  part(ball,shirt,elbow.x,elbow.y,elbow.z,.066,.066,.067);
  limb(bone,new V(side*.174,h+.478,0),elbow,.084,shirt,actorRoot.matrix);
  limb(bone,elbow,hand,.053,combat?shirt:skin,actorRoot.matrix);
  part(ball,combat?0x303631:skin,hand.x,hand.y,hand.z,.05,.074,.049);
  if(detail){
   const band=elbow.clone().lerp(hand,.82);
   limb(bone,band,hand,.061,combat?0x252e30:side>0?0x41485a:skin,actorRoot.matrix);
   part(ball,combat?0x504f3f:skin,hand.x-side*.038,hand.y+.009,hand.z-.022,.024,.039,.024);
   if(combat)part(ball,0x383e38,elbow.x,elbow.y,elbow.z,.074,.069,.072)
  }
 }
 style?.equipment?.(a,part,ball,box,h,shirt,near,detail);
 if(near){
  studentFace((...args)=>part(ball,...args),id,skin,hair,h+.767,-.027,blink);
  const accent=id%2?0xe7b766:0x497187;
  part(ball,accent,0,h+.56,0,.123,.034,.106);
  part(box,0xf7f1d9,.081,h+.399,-.144,.058,.063,.012);
  part(box,0x354b60,.081,h+.405,-.151,.043,.022,.007);
  if(id%4){
   part(ball,0x293644,0,h+.528,.159,.08,.049,.027);
   part(box,0x364352,0,h+.221,.262,.206,.114,.041);
   part(box,accent,0,h+.244,.285,.175,.009,.009)
  }
 }
 if(detail&&!combat){
  for(const s of [-1,1]){
   part(box,0xeee5d6,.046*s,h+.508,-.137,.024,.134,.025,0,0,-s*.69);
   part(ball,hair,s*.137,h+.814,-.009,.021,.066,.038,0,0,s*.13);
   if(id%4){
    part(box,0x2d3543,s*.158,h+.218,.19,.056,.163,.103);
    part(box,0xc2bda4,s*.159,h+.256,.246,.044,.022,.008)
   }
  }
  part(box,0x4e6070,0,h+.281,-.162,.012,.31,.012);
  part(box,0xe1c8a3,0,h+.413,-.175,.019,.037,.009)
 }
 if(id%4){part(box,0xced4df,0,h+.349,.274,.082,.032,.012);part(box,0x283240,0,h+.302,.146,.32,.408,.148);part(ball,id%2?0xba612f:0x526879,0,h+.29,.195,.166,.225,.079)}
}
// East/north metres. One two-way walk per actor, checked against the actual
// navigation mask, paved aprons and solid collision shapes in work/ped71.cjs.
function campusWalkers71(){
 const dorm=[
  [-735.046,-192.726,-716.571,-191.773],
  [-669.418,-104.399,-685.673,-112.129],
  [-787.088,-75.998,-766.439,-64.778],
  [-773.017,-118.195,-754.727,-120.975],
  [-605.549,-334.454,-573.591,-314.361],
  [-655.587,-256.528,-621.992,-235.751],
  [-583.965,-228.048,-635.479,-260.716],
  [-678.172,-20.101,-703.672,-20.129],
  [-681.007,27.863,-699.496,28.487],
  [-583.526,-371.199,-551.832,-351.155],
  [-636.399,-137.748,-656.121,-149.583],
  [-265.679,-500.631,-234.267,-492.292],
  [283.022,686.532,248.379,676.744],
  [188.181,885.576,127.724,893.693],
  [-164.534,756.453,-113.296,741.062],
  [-777.718,-399.008,-797.738,-394.596],
  [-779.743,-414.918,-758.796,-419.764],
  [-729.161,-413.925,-750.906,-408.145],
  [-731.779,-430.162,-711.23,-436.488],
  [-776.172,-457.933,-755.858,-463.257],
  [-727.568,-454.257,-748.85,-448.68],
  [-775.831,-438.582,-797.345,-433.981],
  [-823.075,-443.104,-803.255,-448.337],
  [-709.08,-382.421,-730.101,-377.91],
  [-759.777,-381.871,-737.633,-388.087],
  [-672.942,-423.065,-660.712,-375.099],
  [-757.26,-365.43,-780.994,-359.353],
  [124.244,871.683,184.699,863.546],
  [-263.254,-321.094,-210.177,-355.953],
  [-115.471,782.384,-70.598,761.487],
  [43.261,854.654,101.229,856.586],
  [119.635,841.602,165.129,834.797],
  [106.326,911.087,64.075,915.684],
  [236.891,804.293,188.238,782.043],
  [215.481,764.266,235.848,771.154],
  [205.271,720.218,238.771,726.027],
  [269.244,711.479,207.452,696.848],
  [-113.829,832.98,-61.402,792.887],
  [-80.426,855.712,-41.673,815.983],
  [-131.057,859.273,-169.976,880.851],
  [-112.269,889.76,-160.206,907.168],
  [-547.961,-407.622,-494.376,-372.628],
  [-666.748,124.312,-628.923,112.93],
  [-507.544,-431.637,-468.97,-406.575],
  [-247.733,-553.606,-210.79,-545.842],
  [-650.612,72.962,-668.904,78.101],
  [-192.731,912.628,-240.063,916.621],
  [-244.656,870.083,-197.436,864.938],
  [-278.958,-444.491,-326.134,-409.059],
  [-752.847,-324.653,-774.801,-319.728],
  [-233.093,-595.042,-180.291,-583.73],
  [-260.321,-614.554,-305.363,-582.128],
  [-180.177,619.457,-229.676,619.791],
  [-174.792,646.099,-222.632,654.073],
  [-154.724,627.106,-112.754,620.413],
  [-136.125,592.671,-114.888,589.319],
  [-167.154,680.324,-210.879,690.962],
  [-152.833,657.306,-114.488,645.919],
  [-154.028,706.133,-194.297,721.212],
  [-147.239,687.38,-103.212,674.051],
  [-329.747,-516.225,-363.946,-490.993],
  [-195.034,885.057,-242.254,890.201],
  [-214.846,675.696,-171.121,665.06],
  [-230.143,602.723,-180.644,602.37],
  [-779.318,-338.558,-733.841,-348.258],
  [-703.767,61.799,-652.258,47.341],
  [-106.562,660.418,-150.658,673.515],
  [-199.693,706.987,-159.426,691.9],
  [-98.411,688.07,-142.918,701.538],
  [-508.429,-350.518,-562.011,-385.517],
  [101.338,878.245,55.364,876.688],
  [-156.019,614.623,-108.508,607.79],
  [-180.423,861.877,-141.944,840.537],
  [-187.447,-514.161,-243.094,-526.506],
  [-153.654,644.651,-106.476,635.805],
  [-225.837,637.861,-179.969,630.225],
  [-675.008,98.845,-637.312,88.846],
  [218.618,839.462,169.67,815.498],
  [-482.676,-385.243,-521.259,-410.29],
  [255.699,754.952,201.015,745.469],
  [-178.313,-594.42,-230.628,-605.617],
  [-374.165,-466.128,-321.453,-505.008]
 ];
 const teaching=[
  [268.588,188.512,268.927,241.011],
  [166.515,424.503,155.518,424.766],
  [332.633,327.079,310.143,327.736],
  [228.544,469.332,258.538,493.47],
  [165.172,-573.646,147.58,-585.114],
  [-705.514,-728.627,-738.004,-729.413],
  [186.953,33.248,148.612,16.101],
  [110.606,265.623,81.178,285.479],
  [142.036,299.292,117.343,323.386],
  [203.095,-40.594,155.97,-71.762],
  [218.94,-185.86,242.44,-185.86],
  [745.551,79.457,756.929,45.302],
  [417.987,-41.409,382.237,-41.219],
  [377.128,-117.565,376.759,-71.567],
  [546.834,-20.987,583.561,-32.535],
  [-266.099,353.759,-230.717,329.323],
  [-223.3,300.215,-189.034,277.701],
  [178.403,-13.971,168.554,-19.908],
  [-130.827,356.866,-167.714,385.179],
  [255.69,-528.1,200.69,-528.11],
  [160.218,-499.521,203.218,-499.567],
  [-197,413,-232.5,413],
  [-848.54,-681.272,-906.526,-682.55],
  [-902.632,-761.684,-838.633,-761.934],
  [221.493,-395.454,237.993,-395.394],
  [13.991,225.182,70.534,199.747],
  [437.817,-580.811,384.819,-581.198],
  [176.328,-528.403,121.829,-528.761],
  [248.423,-227.142,211.241,-212.393],
  [84.859,-50.946,34.271,-78.279],
  [-837.592,-794.251,-872.592,-794.102],
  [-274.101,232.62,-242.273,223.0],
  [-576.989,260.709,-556.771,275.414],
  [217.38,-444.74,282.38,-444.73],
  [279.55,-472.151,232.55,-472.16],
  [192.312,-417.127,128.312,-417.071],
  [38.811,142.557,31.938,106.71],
  [267.723,400.367,333.221,400.813],
  [72.002,-160.213,119.919,-117.037],
  [-747.595,-677.533,-706.102,-676.797],
  [70.277,-517.029,33.026,-524.535],
  [-704.944,-790.693,-740.943,-790.393],
  [511.785,-211.937,477.167,-192.913],
  [590.732,-105.94,542.095,-92.347],
  [139.043,-458.47,177.541,-458.082],
  [333.068,426.883,267.569,426.457],
  [122.031,-555.663,170.53,-555.332],
  [-170.13,306.165,-204.396,328.679],
  [-847.227,-727.766,-888.725,-727.282],
  [-207.561,362.409,-232.655,379.745],
  [239.448,-361.326,201.199,-361.165],
  [129.043,-444.214,194.542,-444.475],
  [-218.361,448.757,-252.853,448.003],
  [330.278,-124.731,330.128,-78.731],
  [220.883,-500.726,255.883,-500.677],
  [53.542,239.657,19.793,256.005],
  [191.637,-405.862,238.136,-405.693],
  [566.468,17.134,612.518,4.508],
  [-807.592,-829.939,-855.591,-829.734],
  [132.882,-629.373,177.157,-624.901],
  [-746.504,-777.079,-705.004,-777.067],
  [146.008,60.279,115.891,48.064],
  [-4.292,138.194,-10.357,104.486],
  [202.78,-554.029,242.28,-554.02],
  [32.21,-110.94,63.133,-93.505],
  [109.886,-93.982,83.047,-118.35],
  [35.354,281.667,64.572,261.948],
  [-244.925,261.568,-286.561,274.167],
  [164.337,-220.73,222.899,-243.956],
  [93.513,305.598,121.421,278.355],
  [808.858,48.684,803.474,64.809],
  [435.576,-631.952,392.079,-632.488],
  [-587.974,275.67,-566.14,291.553],
  [-774.404,-702.451,-772.77,-739.415],
  [408.039,2.45,381.539,2.441],
  [-859.311,-711.022,-819.068,-711.753],
  [16.14,-561.704,79.442,-549.334],
  [240.926,-155.577,240.84,-143.077],
  [494.269,-163.65,527.131,-181.715],
  [-687.085,-648.968,-732.333,-649.325],
  [556.713,-130.444,589.145,-139.781],
  [-149.31,330.229,-130.694,352.465]
 ];
 for(const [zone,paths] of [['dorm',dorm],['teaching',teaching]]){
  for(const [x,y,X,Y] of paths){
   const id=life.actors.length;
   // Desynchronise starting positions, heading and turnaround times.
   const phase=.08+.84*((id*.61803398875)%1);
   route([[x,y],[X,Y]],1,false,0,phase);
   const actor=life.actors[id];
   actor.zone=zone;
   actor.dir=id%2?1:-1
  }
 }
}

const saloonParts=[];
const carProfiles=[
 {name:'轿车',sx:1,sy:1,sz:1},
 {name:'两厢车',sx:.94,sy:1.02,sz:.87},
 {name:'SUV',sx:1.05,sy:1.13,sz:1.03},
 {name:'旅行车',sx:1.01,sy:1.03,sz:1.12},
 {name:'轿跑',sx:1.04,sy:.93,sz:1.02}
];
const carPaints=[0xffffff,0xf4f6f8,0x5aa7d9,0xd94f5c,0x4f9f73,0xf0b84a,0x8e73c7,0xec8a4c,0x58b6bd,0x8d99a6];
function collectCar(name,b,mat){
 // Blender's sedan points towards local +Z, walkers use -Z.
 b.rotateY(Math.PI);
 if(name.includes('冲压车壳')){
  // Neutralize the single source paint so instance colours can supply a varied fleet.
  const c=b.attributes.color,a=c.array,N=c.count;
  for(let i=0;i<N;i++){
   const r=a[i*4]/255,g=a[i*4+1]/255,bl=a[i*4+2]/255;
   const v=Math.min(1,.40+2.1*(.2126*r+.7152*g+.0722*bl))*255;
   a[i*4]=a[i*4+1]=a[i*4+2]=v
  }
  c.needsUpdate=true
 }
 const rolling=name.includes('轮组'),pivot=new V();
 if(rolling){
  b.computeBoundingBox();b.boundingBox.getCenter(pivot);b.translate(-pivot.x,-pivot.y,-pivot.z)
 }
 mat.roughness=rolling?.76:name.includes('玻璃')?.18:.31;
 mat.metalness=rolling?.07:.28;
 const mesh=batch(b,96,mat);mesh.name=name;mesh.castShadow=false;
 saloonParts.push({mesh,rolling,pivot})
}
// Drive the same seven-part traffic vehicle. Parked vehicles stay off the AI path.
let driving=null;
function carProfile(a){if(a.custom77)return a.model77;if(a.shuttle)return {name:"校园摆渡车",sx:.782,sz:.96};return carProfiles[(a.id*3+(a.loop?1:0))%carProfiles.length]}
function carLocation(a,x,y,h,angle){
 const profile=carProfile(a);
 Object.assign(a,{x,y,h,angle,sin:Math.sin(angle),cos:Math.cos(angle),
  halfWidth:.976*profile.sx,halfLength:2.23*profile.sz,framePos:[x,y,angle]})
}
function manualCar(a){
 const {x,y,h,angle}=a;
 if(a!==driving&&playing&&Math.abs(x-px)<10&&Math.abs(y-py)<10)nearbyCars.push(a);
 if(a===driving&&first||Math.hypot(x-cam.position.x,y+cam.position.z)>(playing?180:520))return;
 actorRoot.position.set(x,h,-y);actorRoot.scale.setScalar(1);
 actorRoot.rotation.set(a.slope||0,-angle,0,'YXZ');actorRoot.updateMatrix();
 part(life.contact,0xffffff,0,.04,0,3.38,1,6.6);motor(a)
}
function nearestCar(){
 if(driving||riding||aboard||race||hall||linkFloor||fallen||air||resting)return null;
 let best=null,range=1.95;
 for(const a of nearbyCars){
  if(!a.car||a.burning||a.impulse79||!a.framePos||Math.abs(ground-a.h)>1.15)continue;
  const gap=carDistance(a,px,py);
  if(gap>range)continue;
  const [u,t]=relative(px,py,a.x,a.y,a.angle);
  const [x,y]=fromSite(a.x,a.y,a.angle,clamp(u,-a.halfWidth,a.halfWidth),clamp(t,-a.halfLength,a.halfLength));
  let open=true;
  for(let k=.25;k<1;k+=.25)if(!clearBody(mix(px,x,k),mix(py,y,k),ground,.14)){open=false;break}
  if(open){best=a;range=gap}
 }
 return best
}
function takeCar(a){
 finishChat();resetMotion();resetImpact();run=false;driving=a;
 if(a.shuttle){a.wait=a.speed=a.brake=0;a.current=null}
 a.manual=a.paused=true;carLocation(a,a.x,a.y,a.h,a.angle);
 px=a.x;py=a.y;ground=a.h;bodyHeading=yaw=a.angle;orbit=0;pitch=first?.035:.23;
 player.visible=false;$('sit').hidden=$('hallDoor').hidden=true;
 refreshHud();mobilityNote('已接管'+carProfile(a).name+' · W 加速  S 倒车  A/D 转向  空格刹车');mobilityHud()
}
function parkCar(){
 if(!driving)return;
 if(driving.custom77)store77(driving);
 driving.paused=true;driving=null;player.visible=true;resetMotion();resetImpact();noticeEnd=0;
 pitch=first?.025:.158;orbit=0;refreshHud()
}
function exitCar(){
 const a=driving;
 if(a.noExit||a.heli&&a.alt>.05){mobilityNote('请先按 G 降落');return}
 if(Math.abs(speed)>.55){mobilityNote('请按空格刹停后再下车');return}
 for(const t of [.34,-.55,1.1,-1.3])for(const side of [-1,1]){
  const [x,y]=fromSite(px,py,yaw,side*(a.halfWidth+.69),t),h=supportedHeight(x,y);
  if(!legal(x,y)||Math.abs(h-ground)>.5||!clearBody(x,y,h,.36)||parkedContact(x,y,.36))continue;
  if(nearbyCars.some(b=>b!==a&&carDistance(b,x,y)<.53)||nearbyStudents.some(b=>flatDistance(b,x,y)<.65))continue;
  parkCar();px=x;py=y;ground=h;bodyHeading=yaw;if(!a.custom77)nearbyCars.push(a);mobilityHud();return
 }
 mobilityNote('两侧空间不足，请移到空旷处再下车')
}
// Signed separation on both vehicles' axes. Negative means overlap.
function separation(x,y,a,w,l,b){
 const u=Math.cos(a),v=Math.sin(a),dx=b.x-x,dy=b.y-y;
 const c=Math.abs(u*b.cos+v*b.sin),d=Math.abs(v*b.cos-u*b.sin);
 return Math.max(Math.abs(dx*u-dy*v)-w-b.halfWidth*c-b.halfLength*d,
  Math.abs(dx*v+dy*u)-l-b.halfLength*c-b.halfWidth*d,
  Math.abs(dx*b.cos-dy*b.sin)-b.halfWidth-w*c-l*d,
  Math.abs(dx*b.sin+dy*b.cos)-b.halfLength-l*c-w*d)
}
let impactLock=0;

// Heavy garage vehicles keep their own controls and momentum on contact.
// Route agents leave their spline briefly, then merge back at a nearby point.
// Keep the original fall and stand-up animation speeds, holding the prone pose in between.
const downTime=6.5,blastTime=10;
function strike79(b,person,angle,force,impact,hold=downTime){
 if(!person&&!impact&&!b.impulse79&&force>=4&&!(b.cool79>performance.now()))hurtVehicle(b,Math.min(105,force*4.5));
 if(b.burning)hold=15;
 if(b.impulse79||b===driving||b.cool79>performance.now()||force<.65)return;
 const dir=!impact&&speed<0?angle+Math.PI:angle;
 const side=(b.x-(impact?.x??px))*Math.cos(dir)-(b.y+(impact?.z??-py))*Math.sin(dir)<0?-1:1;
 const light=person||b.scooter;
 const distance=impact?Math.min(light?4.2:2.35,force*(light?.38:.18)):clamp(force*(light?.88:.56),1,light?12:8);
 let x=b.x,y=b.y,best=-1,heading=dir;
 for(const k of (impact?[0,.22,-.22]:[.55,.96,-.68,0])){
  const a=dir+side*k,s=Math.sin(a),c=Math.cos(a);
  let d=0,z=b.h;
  for(let t=.27;t<=distance;t+=.27){
   const X=b.x+s*t,Y=b.y+c*t,h=supportedHeight(X,Y);
   if(!Number.isFinite(h)||Math.abs(h-z)>.73||water74(X,Y)||!clearBody(X,Y,h,light?.32:.97))break;
   d=t;z=h
  }
  if(d>best){best=d;x=b.x+s*d;y=b.y+c*d;heading=a}
  if(d>=distance-.3)break
 }
 const apex=impact?Math.min(light?.78:.29,Math.max(0,force-3)*(light?.083:.028)):clamp(force*(light?.33:.19),.18,light?4.7:2.7);
 b.impulse79={t:0,person,x:b.x,y:b.y,h:b.h,dx:x-b.x,dy:y-b.y,side,heading,
  hold,destroyed:!!b.burning,apex,flight:Math.max(.24,Math.sqrt(8*apex/12)),angle:b.angle??heading};
 b.paused=true;b.framePos=null;
 if(person){b.fall={t:0,facing:b.angle,heading};if(conversation?.person===b)finishChat()}
 if(b.scooter){
  b.tip=0;b.root.children[1].visible=false;
  const q=b.impulse79;
  q.apex*=.28;q.flight=Math.max(.24,Math.sqrt(8*q.apex/12));
  for(const k of [1.48,-1.48,1,-1]){
   const X=x+k*Math.cos(heading),Y=y-k*Math.sin(heading),H=supportedHeight(X,Y);
   if(clearBody(X,Y,H,.32)&&!water74(X,Y)&&Math.abs(H-supportedHeight(x,y))<.45){
    q.off=[X-x,Y-y];break
   }
  }
  q.off??=[-.72*Math.sin(heading),-.72*Math.cos(heading)]
 }
 if(performance.now()>(kit76.lastHit79||0)){
  kit76.lastHit79=performance.now()+115;cue78('land')
 }
}
function contacts79(a){
 const force=Math.max(Math.abs(speed),Math.abs(a.vSpeed||0));
 if(force<.65)return;
 // In-flight contact follows the fuselage, independent of take-off clearance.
 const w=a.fighter?1.35:a.heli?1.46:a.halfWidth,l=a.fighter?4.5:a.heli?3.3:a.halfLength;
 const body={x:px,y:py,sin:Math.sin(yaw),cos:Math.cos(yaw),halfWidth:w,halfLength:l};
 for(const b of nearbyCars){
  if(b!==a&&Math.abs(b.h-ground)<1.5&&separation(px,py,yaw,w,l,b)<.035)strike79(b,false,yaw,force)
 }
 for(const b of nearbyStudents){
  if(Math.abs(b.h-ground)<1.4&&carDistance(body,b.x,b.y)<.27)strike79(b,true,yaw,force)
 }
}
// Sample either the pedestrian curve or the lane used by shuttles and riders.
function join79(b,q){
 q.end=[q.x+q.dx,q.y+q.dy];q.goal=[q.x,q.y];
 if(b.manual){q.goal=q.end;return}
 let best=Infinity,slot=b.s;
 for(let j=-12;j<=12;j++){
  let u=b.s+j*.7,pt;
  if(b.point){
   u=b.car?(u+b.length)%b.length:clamp(u,0,b.length);
   pt=b.point(u)
  }else{
   u=(u+b.path.L)%b.path.L;
   const p=b.path.at(u,b.shuttle?1.94:3.71);pt=[p.x,p.y]
  }
  const d=Math.hypot(pt[0]-q.end[0],pt[1]-q.end[1]);
  if(d>=best)continue;
  let clear=true;
  for(let i=0;i<d;i+=.5){
   const x=mix(q.end[0],pt[0],i/d),y=mix(q.end[1],pt[1],i/d);
   if(water74(x,y)||!clearBody(x,y,supportedHeight(x,y),q.person?.27:.6)){clear=false;break}
  }
  if(clear){best=d;slot=u;q.goal=pt}
 }
 b.s=slot
}
function animateHit79(b,dt){
 const q=b.impulse79;q.t+=dt;
 if(!q.end){
  if(q.shock&&!q.dx&&!q.dy)q.end=q.goal=[q.x,q.y];
  else join79(b,q)
 }
 const t=Math.min(q.t/q.flight,1),arc=4*t*(1-t);
 const delay=b.scooter?q.hold+.82:q.person||q.destroyed?q.hold:Math.max(q.flight+.53,q.hold*.45);
 const recover=clamp((q.t-delay)/Math.max(.42,Math.hypot(q.goal[0]-q.end[0],q.goal[1]-q.end[1])/(q.person?2.8:4.8)),0,1);
 const step=recover*recover*(3-2*recover);
 const x=mix(q.x+q.dx*t,q.goal[0],step),y=mix(q.y+q.dy*t,q.goal[1],step);
 const base=supportedHeight(x,y),h=base+arc*q.apex;
 b.x=x;b.y=y;b.h=h;b.paused=recover===0;
 if(q.person){
  b.fall=q.t<q.hold?{t:q.t,hold:q.hold,heading:q.heading,facing:q.angle,flinch:q.flinch}:null;
  if(!b.paused)b.stride+=dt*8
 }
 const root=b.root||actorRoot;
 if(b.root)root.visible=playing&&!race;
 else root.scale.setScalar(q.person?.75*(.919+.019*(b.id%6)):1);
 root.position.set(x,h,-y);
 if(q.shock&&!q.person){
  // Damped roll and pitch in the car's local frame. A single hit should
  // compress the suspension without launching the entire vehicle.
  const age=q.t-q.shock.at,tilt=q.shock.strength*Math.sin(age*16)*Math.exp(-age*4.3);
  root.rotation.set(-Math.cos(q.shock.angle)*tilt,-q.angle+arc*q.side*.064,
   -Math.sin(q.shock.angle)*tilt,'YXZ')
 }else root.rotation.set(arc*.24,-q.angle+arc*q.side*.72,arc*q.side*.53,'YXZ');
 if(b.scooter){
  const lean=T.MathUtils.smoothstep(q.t,0,.56)*(1-T.MathUtils.smoothstep(q.t,q.hold+.07,q.hold+.74));
  root.rotation.z=-q.side*1.32*lean;root.position.y+=.195*lean;
  if(q.t>=q.hold+.8)b.root.children[1].visible=true
 }
 if(q.person){
  if(b.fall)fallPose(root,b.fall);
  else root.rotation.set(0,-Math.atan2(q.goal[0]-q.end[0],q.goal[1]-q.end[1]),0)
 }
 if(!b.root&&Math.hypot(x-cam.position.x,y+cam.position.z)<(q.person?78:175)){
  root.updateMatrix();if(q.person)student(b);else motor(b)
 }
 if(recover>=1){
  b.impulse79=null;b.grace=1.15;b.cool79=performance.now()+750;
  if(b.scooter)b.root.children[1].visible=true;
  if(b.root)b.root.rotation.set(0,-q.angle,0,'YXZ')
 }
}


// Sample each wheel on its own material instead of treating a raised curb as a wall.
function street79(x,y){
 const v=pixel(x,y);
 return v>=153&&v!==230&&!water74(x,y)
}
const tyreRows79=new Float64Array(3);
function groundPass79(x,y,h,angle,w,l,a=driving,base=ground){
 const step=a.tank?1.24:a.custom77&&!a.sport?1.09:a.sport?.98:.86;
 if(!Number.isFinite(h)||Math.abs(h-base)>step||water74(x,y))return false;
 const sin=Math.sin(angle),cos=Math.cos(angle);
 const side=Math.max(.12,w-.44),stride=Math.max(.18,((a.tank?l*.72:l)-.44)/2);
 const grade=a.tank?.56:a.custom77&&!a.sport?.47:.39;
 const clearance=a.tank?.76:a.sport?.43:.52;
 for(let i=-2;i<=2;i++){
  let left;
  for(let j=-1;j<=1;j++){
   const X=x+sin*i*stride+cos*j*side,Y=y+cos*i*stride-sin*j*side;
   const z=i||j?supportedHeight(X,Y):h;
   if(!Number.isFinite(z)||water74(X,Y)||a.solo&&challenges.solo?.cover.blocked(X,Y,.55))return false;
   if(i>-2&&Math.abs(z-tyreRows79[j+1])>step+grade*stride||
      j>-1&&Math.abs(z-left)>step+grade*side||
      Math.abs(z-h)>step+grade*Math.hypot(i*stride,j*side))return false;
   if(!clearBody(X,Y,z,.46,clearance)||parkedContact(X,Y,.46))return false;
   tyreRows79[j+1]=left=z
  }
 }
 return true
}
function tyrePose79(a,dt){
 // Approximate the support plane through four wheel contact patches.
 const w=a.halfWidth*.76,l=a.halfLength*(a.tank?.53:.67);
 const u=w*a.cos,v=w*a.sin,s=l*a.sin,t=l*a.cos;
 const lf=supportedHeight(px+s-u,py+t+v),rf=supportedHeight(px+s+u,py+t-v);
 const lb=supportedHeight(px-s-u,py-t+v),rb=supportedHeight(px-s+u,py-t-v);
 if(!Number.isFinite(lf+rf+lb+rb))return;
 const k=1-Math.exp(-dt*15);
 const pitch=clamp(Math.atan2(lf+rf-lb-rb,4*l),-.41,.41);
 const bank=clamp(Math.atan2(rf+rb-lf-lb,4*w),-.32,.32);
 a.slope=mix(a.slope||0,pitch,k);a.bank=mix(a.bank||0,bank,k);
 a.rideHeight=ground+clamp((lf+rf+lb+rb)*.25-ground,-.08,.38)
}
function suspension79(a,dt){
 const g=a.root;
 if(!dt||a.alt>.01||a.heli||a.mech){a.bodyH=ground;a.tilt=a.slope||0;a.bank=0}
 else{
  const k=1-Math.exp(-dt*17);
  const ride=a.rideHeight??ground;
  a.bodyH=ride+clamp(mix(a.bodyH??ride,ride,k)-ride,-.11,.17);
  a.tilt=mix(a.tilt??0,a.slope||0,k)
 }
 g.position.y=a.bodyH;g.rotation.x=a.tilt;g.rotation.z=a.bank||0;
 if(dt)contacts79(a)
}


function roadHit(b,person=false){
 if(b.solo){speed=0;return}
 if(driving?.custom77){strike79(b,person,yaw,Math.abs(speed));return}
 const force=Math.abs(speed),now=performance.now();
 speed=0;
 if(now<impactLock||force<.7)return;
 impactLock=now+420;
 if(person){
  finishChat();
  if(force>3&&!b.grace&&!b.fall)b.fall={t:0,facing:b.angle,heading:fallDirection(b.x,b.y,b.h,Math.atan2(b.x-px,b.y-py))}
 }else{
  b.brake=Math.max(b.brake||0,1.1);
  if((b.scooter||b.car)&&force>1.6&&!race)strike79(b,false,yaw,force)
 }
 if(riding&&force>4.8&&!race){
  impactGrace=0;knockDown({angle:yaw+(Math.random()<.5?1.2:-1.2)})
 }
 mobilityNote(person?'碰到行人 · 已停车':'车辆碰撞 · 已停车',1100)
}
function trafficContact(x,y,h,angle,w,l){
 for(const b of nearbyCars){
  if(b===driving||Math.abs(b.h-h)>1.5)continue;
  const gap=separation(x,y,angle,w,l,b);
  if(gap<.02&&gap<separation(px,py,yaw,w,l,b)){roadHit(b);return true}
 }
 const body={x,y,sin:Math.sin(angle),cos:Math.cos(angle),halfWidth:w,halfLength:l};
 const prev={x:px,y:py,sin:Math.sin(yaw),cos:Math.cos(yaw),halfWidth:w,halfLength:l};
 for(const b of nearbyStudents){
  if(Math.abs(b.h-h)>1.35)continue;
  const gap=carDistance(body,b.x,b.y);
  if(gap<.26&&gap<carDistance(prev,b.x,b.y)){roadHit(b,true);return true}
 }
 return false
}
// Grass (153) and sidewalks (237) are drivable. Follow the surface
// across curb seams while retaining trunk, wall and water collisions.
function curbLimit(x,y){
 const terrain=pixel(x,y);
 return terrain===153||terrain===237||terrain===209?.68:.46
}
function clearCar(x,y,h,angle){
 const a=driving,w=a.halfWidth,l=a.halfLength; if(gateVehicle62(x,y,h,angle,w,l))return false;
 if(!groundPass79(x,y,h,angle,w,l))return false;
 return !!a.custom77||!trafficContact(x,y,h,angle,w,l)
}
function driveFrame(dt,forward,steer,brake){
 const a=driving;
 if(a.mech)return mech77(dt,forward,steer);if(a.heli)return heli77(dt,forward,steer);
 if(a.tank&&steer&&clearCar(px,py,ground,yaw+steer*dt*1.51))yaw+=steer*dt*1.51;
 const goal=brake?0:forward*(forward<0?4.6:a.formula?32:a.sport?26:a.tank?8:15);
 const rate=a.sport?(brake?25:goal*speed<0?17:!forward?5:a.formula?11:8.8):brake?15:goal*speed<0?10:!forward?3.7:5.6;
 speed+=clamp(goal-speed,-rate*dt,rate*dt);
 const steps=Math.max(1,Math.ceil(Math.abs(speed)*dt/.19)),d=speed*dt/steps;
 obstacle=false;
 for(let k=0;k<steps&&d;k++){
  let angle=yaw+(a.tank?0:steer)*d/(a.sport?(a.formula?3:3.4)+.46*Math.abs(speed):3.82+.56*Math.abs(speed));
  let x=px+Math.sin(angle)*d,y=py+Math.cos(angle)*d,h=supportedHeight(x,y);
  if(!clearCar(x,y,h,angle)){
   if(angle===yaw||!speed){speed=0;obstacle=true;break}
   // A turning rear corner can snag a kerb. Try a straight substep at low speed.
   angle=yaw;x=px+Math.sin(angle)*d;y=py+Math.cos(angle)*d;h=supportedHeight(x,y);
   if(Math.abs(speed)>5||!clearCar(x,y,h,angle)){speed=0;obstacle=true;break}
  }
  px=x;py=y;ground=h;bodyHeading=yaw=angle;a.stride-=d*3.08
 }
 carLocation(a,px,py,ground,yaw);
 tyrePose79(a,dt);
 player.position.set(px,ground,-py);
 if(keys.KeyC)orbit=0;
 else if(!drag&&Math.abs(speed)>1&&!a.tank)orbit=angleDelta(orbit)*Math.exp(-dt*2.35);
 if(a.custom77)drawVehicle77(a,dt)
}
// Hold a stopping gap while the player occupies the lane, even across slow frames.
function waitingForPlayer(a){
 if(!playing||aboard||hall||linkFloor||Math.abs(ground-a.h)>1.5)return false;
 const [u,t]=relative(px,py,a.x,a.y,a.angle);
 if(driving){
  const gap=separation(px,py,yaw,driving.halfWidth,driving.halfLength,a);
  if(!driving.custom77&&t>0&&gap<.13&&Math.abs(speed)>.7)roadHit(a);
  return t>0&&gap<(Math.abs(speed)<.28?1.25:.13)
 }
 // A pedestrian starting to step aside is still in the lane.
 return !fallen&&(a.paused||Math.abs(speed)<.28)&&t>0&&t<a.halfLength+1.36&&Math.abs(u)<a.halfWidth+.52
}

function motor(a){
 const profile=carProfile(a),tint=carPaints[(a.id*7+(a.loop?3:0))%carPaints.length];
 // Keep the actual traffic state, but batch distant bodywork and tyres.
 if(a!==driving&&actorRoot.position.distanceToSquared(cam.position)>(playing?100:148)**2){
  const {sx,sy,sz}=profile;
  part(life.box,tint,0,.55*sy,0,1.86*sx,.67*sy,4.35*sz);
  part(life.box,0x344656,0,1.12*sy,.11*sz,1.58*sx,.54*sy,2.54*sz);
  part(life.box,tint,0,1.41*sy,.14*sz,1.57*sx,.09*sy,2.28*sz);
  for(const z of [-1.35,1.38])part(life.box,0x202329,0,.26*sy,z*sz,1.89*sx,.49*sy,.59*sz);
  return
 }
 for(const {mesh,rolling,pivot} of saloonParts){
  if(rolling){
   const w=Math.min(1.09,profile.sy);
   part(mesh,0xffffff,pivot.x*profile.sx,pivot.y*profile.sy,pivot.z*profile.sz,w,w,w,a.stride)
  }else part(mesh,mesh.name.includes('冲压车壳')?tint:0xffffff,pivot.x*profile.sx,pivot.y*profile.sy,pivot.z*profile.sz,profile.sx,profile.sy,profile.sz,0)
 }
}
function dormLoop(){
 const pts=site.busLine.slice(0,-1);
 for(const loop of [pts,pts.slice().reverse()]){
  const path=track(loop,true);
  const point=s=>{const u=path.at(s,1.94);return [u.x,u.y]};
  let best=0,dist=Infinity;
  for(let s=0;s<path.L;s+=3){
   const [x,y]=point(s),d=Math.hypot(x+47,y-620);
   if(d<dist){best=s;dist=d}
  }
  for(let j=0;j<4;j++){
   const id=life.actors.length;
   life.actors.push({id,point,length:path.L,s:(best+(j*path.L/4)+(loop===pts?12:43))%path.L,dir:1,speed:6.3,stride:0,car:true,loop:true})
  }
 }

}
function queueBlocked(a,x,y,angle){
 const sin=Math.sin(angle),cos=Math.cos(angle);
 function ahead(u,v,t){
  const dx=u-x,dy=v-y;
  if(Math.abs(dx)>8||Math.abs(dy)>8||Math.cos(t-angle)<.4)return false;
  const gap=dx*sin+dy*cos;
  return gap>0&&gap<6.6&&Math.abs(dx*cos-dy*sin)<1.85
 }
 return transit.buses.some(b=>ahead(b.x,b.y,b.angle))||life.actors.some(b=>b!==a&&b.car&&b.framePos&&ahead(...b.framePos))
}

const populateNear=makeNeighbors();
function validWalker(x,y){
 if(water74(x,y)||!legal(x,y,.29))return;
 const h=supportedHeight(x,y);
 if(!clearBody(x,y,h,.31)||parkedContact(x,y,.29))return;
 return h
}
let civilianState;
function civilians(enabled){
 if(!enabled){
  nearbyStudents.length=nearbyCars.length=0;
  const {buses,riders}=transit;
  civilianState={buses,riders,actors:life.actors,visibility:[...buses,...riders].map(a=>[a.root,a.root.visible])};
  for(const [o] of civilianState.visibility)o.visible=false;
  transit.buses=[];transit.riders=[];life.actors=[];
  for(const m of life.batches)m.count=0
 }else if(civilianState){
  const {buses,riders,actors,visibility}=civilianState;
  transit.buses=buses;transit.riders=riders;life.actors=actors;
  for(const [o,v] of visibility)o.visible=v;
  civilianState=null
 }
}
function animateTraffic(dt){
 if(!civilianState)populateNear({actors:life.actors,x:px,y:py,angle:yaw+orbit,valid:validWalker,now:performance.now(),active:playing&&!hall&&!linkFloor&&!race});
 nearbyStudents.length=nearbyCars.length=0;
 for(const m of life.batches)m.count=0;
 for(const a of life.actors){
  if(a.impulse79){animateHit79(a,dt);continue}
  if(a.manual){manualCar(a);continue}
  a.rendered=false;const {point,length,car,dir}=a,[x,y]=point(a.s);
  const far=(x-cam.position.x)**2+(y+cam.position.z)**2>(car?(playing?175:520):playing?78:220)**2;
  if(car)a.framePos=null;
  if(far&&!a.fall&&conversation?.person!==a){
   const step=dt*a.speed;a.s+=dir*step;a.stride+=step*(car?-3.08:5.97/(.919+.019*(a.id%6)));
   if(a.s>length||a.s<0){if(car)a.s%=length;else{a.dir=-dir;a.s=clamp(a.s,0,length)}}
   a.paused=false;continue
  }
  const [tx,ty]=point(clamp(a.s+dir*(car?1.7:.5),0,length)),[bx,by]=point(a.s-dir*.28);
  const angle=Math.atan2(tx-bx,ty-by);
  let stop=false;
  if(a.grace)a.grace=Math.max(0,a.grace-dt);
  if(a.fall){
   a.fall.t+=dt;
   if(a.fall.t>=(a.fall.hold||downTime)){a.fall=null;a.grace=1.5}else stop=true
  }
  if(car&&playing&&!hall&&!linkFloor&&!atlas.open&&Math.abs(x-px)<9&&Math.abs(y-py)<9){
   carLocation(a,x,y,supportedHeight(x,y),angle);nearbyCars.push(a);
   stop=waitingForPlayer(a)||carStep(a,dt*a.speed)
  }
  if(!car&&playing&&!hall&&!linkFloor&&Math.abs(px-x)<(driving?.custom77?10:4)&&Math.abs(py-y)<(driving?.custom77?10:4)&&legal(x,y,.12)){
   a.x=x;a.y=y;a.h=supportedHeight(x,y);nearbyStudents.push(a);
   const [nx,ny]=point(a.s+dir*dt*a.speed);
   const approach=Math.hypot(nx-px,ny-py);
   stop=stop||conversation?.person===a||Math.abs(ground-a.h)<1.32&&approach<(riding?1.09:.65)&&approach<Math.hypot(x-px,y-py);
   if(stop&&!driving&&!riding)meetStudent(a)
  }
  if(car){a.framePos=[x,y,angle];stop=stop||queueBlocked(a,x,y,angle)}
  a.paused=stop;
  const step=stop?0:dt*a.speed;a.s+=dir*step;a.stride+=step*(car?-3.08:5.97/(.919+.019*(a.id%6)));
  if(a.s>length||a.s<0){if(car)a.s%=length;else{a.dir=-dir;a.s=clamp(a.s,0,length)}}
  if(far||(!car&&!legal(x,y,.12)))continue;
  if(!playing||(!stop&&Math.abs(x-px)+Math.abs(y-py)>14)){
   lodBounds.center.set(x,ground+1,-y);lodBounds.radius=10;
   if(!lodFrustum.intersectsSphere(lodBounds))continue
  }
  const h=!car||playing&&Math.hypot(x-px,y-py)<32?supportedHeight(x,y):Math.max(siteHeight(x,y),marketHeight(x,y)??-Infinity);
  if(car)carLocation(a,x,y,h,angle);else{a.x=x;a.y=y;a.h=h;a.angle=angle}a.rendered=true;
  actorRoot.position.set(x,h,-y);actorRoot.scale.setScalar(car?1:.75*(.919+.019*(a.id%6)));
  actorRoot.rotation.set(car?Math.atan2(siteHeight(tx,ty)-siteHeight(bx,by),Math.hypot(tx-bx,ty-by)) :0,conversation?.person===a?-Math.atan2(px-x,py-y):-angle,0,'YXZ');
  actorRoot.updateMatrix();
  part(life.contact,0xffffff,0,.037,0,car?3.38:1.1,1,car?6.6:1.46);
  if(a.fall){fallPose(actorRoot,a.fall);actorRoot.updateMatrix()}
  if(car)motor(a);else student(a)
 }
 // Draw unseated riders in the pedestrian batches, independent of the bike's rotation.
 for(const b of transit.riders){
  const q=b.impulse79;
  if(!q||q.t>=q.hold+.8||!b.root.visible||!b.root.parent)continue;
  const t=T.MathUtils.smoothstep(q.t,0,.68),walk=T.MathUtils.smoothstep(q.t,q.hold,q.hold+.8);
  const x=q.x+t*(q.dx+q.off[0]*(1-walk)),y=q.y+t*(q.dy+q.off[1]*(1-walk));
  origin(x,y,q.angle,supportedHeight(x,y)+Math.sin(t*Math.PI)*.53);
  actorRoot.scale.setScalar(.75);
  const fall=q.t<q.hold?{t:q.t,hold:q.hold,heading:q.heading,facing:q.angle}:null;
  if(fall)fallPose(actorRoot,fall);
  actorRoot.updateMatrix();
  student({id:b.route??0,stride:walk*9,paused:!walk,fall});
  part(life.ball,0xf2ab43,0,1.78,0,.185,.122,.191)
 }
 if(challenges.solo&&!hall)for(const car of challenges.solo.cars)manualCar(car);
 if(civilianState)for(const group of [challenges.team,challenges.targets])for(const a of group){
  if(a.air||a.vehicle||a.hp<=0||a.ride||challenges.solo&&!challenges.solo.visible(a))continue;
  origin(a.x,a.y,a.angle,a.h);actorRoot.scale.setScalar(a.student?.75:.82);
  if(a.wound>0){
   const t=a.wound/.32,k=Math.sin(t*Math.PI)*t*a.impact;
   actorRoot.rotateX(.127*k);actorRoot.rotateZ(.134*k*a.impactSide)
  }
  actorRoot.updateMatrix();
  part(life.contact,0xffffff,0,.039,0,1.1,1,1.46);
  student(a);
  if(a.friendly)teammateMarker(part,life.box,life.clock.value)
 }
 if(!civilianState&&(hall?.stairs||hall?.stair&&!hall.library&&!hall.flight))hallWalkers(hall,life.clock.value,(id,x,y,a,stride)=>{
  if(hall.stair){const [s,t]=hallCoords(hall,x,y);if(Math.abs(s)<5&&t>0)[x,y]=hall.stair.at(s,-.64)}
  const walkers=hall.walkers??=new Map();
  const w=walkers.get(id)||{id,indoor:true};
  if(!walkers.has(id))walkers.set(id,w);
  w.lastTime=life.clock.value;
  if(w.fall&&(w.fall.t+=dt)>=w.fall.hold)w.fall=null;
  if(!w.fall)Object.assign(w,{x,y,h:hall.level,angle:a,stride});
  else{x=w.x;y=w.y;a=w.angle;stride=w.stride}
  if(Math.hypot(x-px,y-py)>62)return;
  origin(x,y,a,hall.level);actorRoot.scale.setScalar(.75);
  if(w.fall)fallPose(actorRoot,w.fall);
  actorRoot.updateMatrix();
  part(life.contact,0xffffff,0,.039,0,1.1,1,1.46);
  student({id,stride,paused:!!w.fall,fall:w.fall})
 });
 if(!civilianState){passengerExchange();students89(dt)}
 for(const m of life.batches)upload(m)
}

// Keep the original per-building palette, adding projected UVs in metres.
function campusSurfaces(){
 const glass=['476277','527182','425e72','627f8b','385163','496474','456274','435e6f','55727e','3c5a6b','567383','678590','7093a4','7593a0','415868','425e70'];
 const match=new Set(glass.map(t=>{let c=new T.Color(parseInt(t,16));return Math.round(c.r*255)*65536+Math.round(c.g*255)*256+Math.round(c.b*255)}));
 // Linear RGB bytes in the Blender export (different from the legacy sRGB palette).
 for(const [r,g,b] of [[14,29,43],[31,54,66],[22,42,57],[16,31,47],[10,28,40],[29,38,43],[13,25,35],[6,13,21]])match.add(r*65536+g*256+b);
 function shader(s){
  Object.assign(s.uniforms,{windowLight:climate.sky,plaster:{value:study.noise},horizon:{value:study.env.texture}});
  s.vertexShader='attribute float paneID;varying float pane;varying vec3 wallP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npane=paneID;wallP=position;');
  s.fragmentShader='uniform vec4 windowLight;uniform sampler2D plaster;uniform samplerCube horizon;varying float pane;varying vec3 wallP;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   if(pane>.5){
    metalnessFactor=.29;roughnessFactor=.145;
   }else{
    roughnessFactor=.87;
   }
  `).replace('#include <opaque_fragment>',`
   if(pane>.5){
    vec3 N=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeDir=normalize(cameraPosition-wallP);
    vec3 env=textureCube(horizon,reflect(-eyeDir,N)).rgb;
    float f=pow(1.-abs(dot(eyeDir,N)),3.);
    float room=(pane-1.)/254.;
    outgoingLight=outgoingLight*(.336+.23*room)+env*vec3(.54,.75,.91)*(.28+.47*f);
    outgoingLight*=.19+.81*windowLight.x;
    float night=1.-smoothstep(.04,.59,windowLight.x);
    if(room>.29 && abs(N.y)<.48 && wallP.y>.5){
     vec3 bulb=mix(vec3(1.,.62,.29),vec3(.98,.891,.68),fract(room*8.));
     outgoingLight+=bulb*night*(.59+.68*room)*(.93+.07*0.5);
    }
   }
   #include <opaque_fragment>
  `)
 }
 for(const o of new Set([...clickable,...world.children.filter(o=>/教学楼|学生公寓|宿舍楼|^十一教 [ABC] ·/.test(o.name)&&!/^窗扇|门窗|标牌|文字/.test(o.name)&&o.geometry?.attributes.color&&!o.material.map)])){
  if(o===study.lib)continue;
  const orig=o.material,fresh=orig.clone(),c=o.geometry.attributes.color.array,p=new Uint8Array(c.length/4);
  for(let i=0;i<p.length;i++)p[i]=+match.has(c[i*4]*65536+c[i*4+1]*256+c[i*4+2]);
  // One random value per connected sheet, so the light never splits a pane.
  const ix=o.geometry.index.array,par=new Int32Array(p.length).fill(-1);
  function root(i){while(par[i]>=0)i=par[i];return i}
  for(let j=0;j<ix.length;j+=3)if(p[ix[j]]){
   const a=root(ix[j]);
   for(let k=1;k<=2;k++){const b=root(ix[j+k]);if(a!==b)par[b]=a}
  }
  for(let j=0;j<p.length;j++)if(p[j])p[j]=1+((Math.imul(root(j)+o.id,2654435761)>>>16)%255);
  if(o.name.startsWith('文科楼')){
   for(let i=0;i<c.length;i+=4){
    if(c[i]>c[i+1]*1.2&&c[i]>90){
     c[i]=Math.min(255,c[i]+42);c[i+1]+=39;c[i+2]+=35
    }else if(p[i/4]){c[i]+=12;c[i+1]+=19;c[i+2]+=23}
   }
   o.geometry.attributes.color.needsUpdate=true
  }
  o.geometry.setAttribute('paneID',new T.BufferAttribute(p,1));
  fresh.onBeforeCompile=shader;fresh.customProgramCacheKey=()=>'walls-campus-v2';
  study.materials.push({o,orig,fresh});o.material=fresh
 }
}

// Shared linear-light parameters for sky, water, foliage, windows and paving.
// The solar arc is an artistic local-time model, independent of the system clock.
const climate={minute:540,weather:0,season:0,cycle:false,last:0,
 sky:{value:new T.Vector4(1,0,0,0)},plants:{value:new T.Vector4(1,1,1,1)},grass:{value:new T.Color(0xffffff)},
 fog:{value:new T.Vector4(0,0,0,0)},haze:{value:0},evening:{value:0},seasonId:{value:0},snowLevel:{value:0}};
const times=[['朝霞',372],['晨光',480],['正午',720],['午后',912],['金霞',1032],['晚霞',1078],['暮色',1100],['夜景',1290]];
function showClock(state=climate){
 const m=Math.floor(state.minute),fmt=n=>String(n).padStart(2,'0');
 $('skyHour').textContent=fmt(Math.floor(m/60))+':'+fmt(m%60);
 $('skyClock').value=m;$('skyClock').setAttribute('aria-valuetext',$('skyHour').textContent);
 $('skyCycle').checked=state.cycle;
 for(const [id,choice] of [['skyPresets',times.findIndex(t=>t[1]===m)],['skyTypes',state.weather],['skySeasons',state.season]]){
  Array.from($(id).children).forEach((b,i)=>{if(b.getAttribute('aria-pressed')!==String(i===choice))b.setAttribute('aria-pressed',String(i===choice))})
 }
}
function setClimate(change){
 Object.assign(climate,change);climate.last=performance.now();showClock();
 if(!study.enabled)$('compare').click();else lighting()
}
function setupClimate(){
 const group=(id,options,apply)=>options.forEach((text,i)=>{
  const b=document.createElement('button');b.textContent=text;b.onclick=()=>setClimate(apply(i));$(id).appendChild(b)
 });
 for(const [i,title] of ['流畅','清晰','超清'].entries()){
  const b=document.createElement('button');b.textContent=title;b.onclick=()=>setWalkQuality(i);
  $('walkQuality').appendChild(b)
 }
 setWalkQuality(walkQuality,false);
 group('skyPresets',times.map(t=>t[0]),i=>({minute:times[i][1],cycle:false}));
 group('skyTypes',['晴朗','多云','薄雾','小雨'],i=>({weather:i}));
 group('skySeasons',['春','夏','秋','冬'],i=>({season:i}));
 $('skyCycle').onchange=e=>setClimate({cycle:e.target.checked});
 $('skyClock').oninput=e=>setClimate({minute:+e.target.value,cycle:false});
 $('skyReset').onclick=()=>setClimate({minute:540,cycle:false,season:0,weather:0});
 const box=$('weatherBox');
 function toggle(show=box.hidden){
  if(show===box.hidden)watchdog.arm('环境面板切换',()=>toggle(!show));
  if(show)combatMouse?.pause();
  box.hidden=!show;
  for(const id of ['sunmode','walkSky'])$(id).setAttribute('aria-expanded',String(show));
  if(!show&&box.contains(document.activeElement))document.activeElement.blur()
 }
 $('walkSky').onclick=$('sunmode').onclick=()=>toggle();
 $('skyClose').onclick=()=>toggle(false);
 document.addEventListener('pointerdown',e=>{
  if(!box.hidden&&!box.contains(e.target)&&!['walkSky','sunmode'].includes(e.target.id))toggle(false)
 },true);
 document.addEventListener('keydown',e=>{
  if(e.code==='KeyK'&&!e.repeat&&!atlas.open&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(box.contains(e.target)||!e.target.matches('input,textarea'))){
   e.preventDefault();e.stopPropagation();toggle()
  }else if(!box.hidden&&e.code==='Escape'){toggle(false);e.stopPropagation()}
  else if(box.contains(e.target)&&['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown','Enter'].includes(e.code))e.stopPropagation()
 },true);
 const lights=new T.BufferGeometry(),v=[];
 // Read the luminous underside of each bent-arm fixture, not the pole base.
 const heads=objects['街道 · 白色弯臂与灯罩'].geometry.attributes,clusters=[];
 for(let i=0;i<heads.position.count;i++){
  const c=heads.color.array;
  if(c[4*i]!==168||c[4*i+1]!==161||c[4*i+2]!==133)continue;
  const p=new V().fromBufferAttribute(heads.position,i);
  let h=clusters.find(h=>h.p.distanceToSquared(p)<1);
  if(!h)clusters.push(h={p,n:1});else h.p.lerp(p,1/++h.n)
 }
 climate.lampSites=clusters.map(({p})=>[p.x,-p.z,p.y-.09]);
 for(const [x,y] of site.lamps)if(!clusters.some(({p})=>(p.x-x)**2+(p.z+y)**2<10))
  climate.lampSites.push([x,y,contour(x,y)+5.14]);
 alignAvenueLamps28();
 for(const [x,y,h] of climate.lampSites)v.push(x,h,-y);
 lights.setAttribute('position',new T.Float32BufferAttribute(v,3));
 const glow=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{skyLight:climate.sky},
 vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(1510./max(1.,-p.z),6.,120.);}`,
 fragmentShader:`uniform vec4 skyLight;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.68,.31,(1.-skyLight.x)*(exp(-d*10.)+.9*exp(-d*d*540.)));}`});
 climate.lamps=new T.Points(lights,glow);scene.add(climate.lamps);
 const bulbs=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xffe7af,toneMapped:false}),v.length/3);
 for(let j=0;j<v.length;j+=3)bulbs.setMatrixAt(j/3,new T.Matrix4().makeScale(.24,.10,.24).setPosition(v[j],v[j+1],v[j+2]));
 climate.bulbs=bulbs;scene.add(bulbs);
 showClock();lighting()
}
function applyClimate(){
 const {minute,weather,season}=climate;
 const hour=minute/60,angle=(hour-6)*Math.PI/12,elev=Math.sin(angle);
 let day=T.MathUtils.smoothstep(elev,-.18,.23);
 let warm=Math.exp(-((elev-.065)**2)/.048),cloud=[0,.57,.41,.94][weather],rain=+(weather===3);
 const dusk=+(hour>=12),mist=+(weather===2);
 if(season===3){day*=.92;warm*=.26;cloud=Math.max(.76,cloud);rain=0}
 climate.sky.value.set(day,warm,cloud,rain);climate.evening.value=dusk;climate.haze.value=mist;
 study.mode=minute;study.warm=warm*(1-cloud)*.37;
 sunshine.set(Math.cos(angle),Math.max(.096,elev)*(season===3?.91:1.28),.45+.17*Math.sin(angle*2)).normalize();
 light.color.setHex(season===3?0xeaf2ff:0xfff2df).lerp(new T.Color(dusk?0xff9255:0xffb284),warm).lerp(new T.Color(0xadbefe),1-day);
 light.intensity=(.17+day*(2.87-.74*warm))*(1-cloud*.87-mist*.25)*(season===3?.84:1);
 const h=study.hemi;
 h.color.setHex(season===3?0xddeaff:0xc9e2ff).lerp(new T.Color(0x879fc9),1-day);
 h.groundColor.setHex(season===3?0xd7e2ec:0xd1bea4).lerp(new T.Color(0x76809d),1-day);
 h.intensity=(.46+day*(.88+.37*cloud-.26*warm))*(season===3?1.1:1);
 const shades=[[1,1,1,1],[.69,.92,.8,1.12],[1.75,.79,.39,.88],[1.09,1.11,1.25,.92]][season];
 climate.plants.value.set(...shades);climate.seasonId.value=season;if(climate.canteenBloom)climate.canteenBloom.visible=season===0;climate.updateCypress31?.(season);
 climate.snowLevel.value=season===3?1:0;
 climate.grass.value.setRGB(...[[1,1,1],[.68,.88,.77],[1.25,.85,.68],[1.18,.72,.77]][season]);
 if(climate.lamps){
  climate.lamps.visible=day<.62;climate.bulbs.visible=day<.62;
  climate.bulbs.material.color.setRGB(1,.775,.46).multiplyScalar(1.8*(1-day))
 }
 if(litter102)litter102.visible=season===0;
 if(bloomMat){bloomMat.visible=season===0;bloomMat.color.setScalar(.12+day*.85)}
 if(climate.petals&&climate.lastSeason!==season){
  const g=climate.petals.geometry;
  climate.springIndex??=g.index;
  if(!climate.bareIndex){
   const ix=[],c=g.attributes.color;
   for(let i=0;i<g.index.count;i+=3){
    const j=g.index.getX(i);
    if(c.getX(j)>.5&&c.getZ(j)>c.getY(j)*1.12&&c.getX(j)>c.getY(j)*1.19)continue;
    ix.push(j,g.index.getX(i+1),g.index.getX(i+2))
   }
   climate.bareIndex=new T.BufferAttribute(new Uint32Array(ix),1)
  }
  g.setIndex(season?climate.bareIndex:climate.springIndex);climate.lastSeason=season
 }
 if(climate.tufts)climate.tufts.color.copy(climate.grass.value);
 if(climate.flowers){climate.flowers.emissiveIntensity=season?0:day*.28;climate.litter.visible=season===0}
 if(climate.lotus){climate.lotus.visible=season!==3;climate.buds.visible=season<2}
 if(leafMaterial)leafMaterial.uniforms.screenY.value=r.domElement.height;
 life.mirrorTime=0;sunTile='';dirty=true;r.shadowMap.needsUpdate=true
}
function updateLampLights(eye){
 if(!climate.lampPool){
  climate.lampEye=new V(Infinity,0,0);
  climate.lampPool=Array.from({length:6},()=>{
   const l=new T.PointLight(0xffc27a,0,20,2);l.visible=false;scene.add(l);return l
  })
 }
 const power=clamp((.56-climate.sky.value.x)/.43,0,1);
 if(climate.lampPower===power&&climate.lampEye.distanceToSquared(eye)<2.25)return;
 climate.lampPower=power;climate.lampEye.copy(eye);
 if(power<=.01){
  for(const l of climate.lampPool)l.visible=false;
  return
 }
 const near=[];
 for(const p of climate.lampSites){
  const dx=p[0]-eye.x,dz=-p[1]-eye.z,d=dx*dx+dz*dz;
  if(d<1800){near.push([d,p]);if(near.length>18)near.sort((a,b)=>a[0]-b[0]).length=18}
 }
 near.sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<climate.lampPool.length;i++){
  const l=climate.lampPool[i],hit=near[i];
  l.visible=!!hit;
  if(!hit)continue;
  const [x,y]=hit[1];
  l.position.set(x,hit[1][2]-.16,-y);
  l.intensity=hit[1][2]*9*power;
  l.distance=19;
  l.decay=2
 }
}
function weatherFrame(now){
 if(climate.cycle&&!Object.keys(pendingClimate).length&&now-climate.last>420){
  climate.minute=(climate.minute+Math.min(now-climate.last,1200)*.008)%1440;
  climate.last=now;showClock();applyClimate()
 }
 const [day,warm,cloud,rain]=climate.sky.value.toArray();
 const density=(playing?.91/e25QualityProfile().far:.00082)+.0006*cloud+.0022*rain+.0064*climate.haze.value;
 scene.fog.density=Math.min(density,.24/Math.max(1,cam.position.y));
 scene.fog.color.setHex(0xbfd4e4).lerp(new T.Color(climate.evening.value?0xf89a77:0xf4aeab),warm*(1-cloud)).lerp(new T.Color(0x818e9b),rain*.74).lerp(new T.Color(0xcbd8e4),climate.snowLevel.value*.72).lerp(new T.Color(0x172746),1-day)
 challenges.frame(r.domElement.height,climate,light,study.hemi,scene.fog);
 climate.fog.value.set(scene.fog.color.r,scene.fog.color.g,scene.fog.color.b,scene.fog.density)
}

// Small patch on the eastern side of Xiangsi Lake, looking back towards the library.


const rockAngle=1.99, courtY=1.42;
function islandSurface(x,y){
 const r=Math.hypot(x+102,y-196);
 if(r>3)return mix(courtY,contour(x,y)+.48,Math.min(1,(r-3)/3));
 const [u,v]=relative(x,y,-102,196,rockAngle);
 for(let i=2;i>=0;i--)if(Math.abs(u)<2.12-i*.43&&Math.abs(v)<1.42-i*.37)return courtY+.14*(i+1);
 return courtY
}
function buildLakeIsland(add){
 const disk=batch(new T.CylinderGeometry(1,1,1,80),1),base=batch(new T.BoxGeometry(),3,scanned(new T.MeshStandardMaterial(),'stone'));
 disk.material=scanned(new T.MeshStandardMaterial(),'stone');
 origin(-102,196,rockAngle,0);
 part(disk,0xe1d8c8,0,courtY-.19,0,3,.38,3);
 for(let i=0;i<3;i++)part(base,[0x766258,0x876f62,0x695549][i],0,courtY+.07+i*.14,0,4.24-i*.86,.14,2.84-i*.74);
 const rim=new T.RingGeometry(3,6,80,8).rotateX(-Math.PI/2),p=rim.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,islandSurface(p.getX(i)-102,196-p.getZ(i)));
 rim.computeVertexNormals();
 const paving=new T.Mesh(rim,scanned(new T.MeshStandardMaterial({color:0xe1d8c8}),'stone'));
 paving.position.set(-102,0,-196);paving.receiveShadow=true;scene.add(paving);
 const outline=[[-.44,0],[-.73,.32],[-.76,.79],[-.66,1.33],[-.72,1.67],[-.63,2.11],[-.73,2.83],[-.59,3.12],[-.32,3.22],[-.11,3.14],[.02,2.73],[.32,2.82],[.48,2.59],[.37,2.02],[.43,1.46],[.64,1.18],[.77,.78],[.63,.42],[.74,0]];
 const g=new T.ExtrudeGeometry(new T.Shape(outline.map(([u,v])=>new T.Vector2(u,v))),{depth:.66,bevelSize:.066,bevelThickness:.09,bevelSegments:3}).translate(0,.06,-.33);
 const grain=document.createElement('canvas');grain.width=grain.height=512;
 const ctx=grain.getContext('2d');
 let state=231;
 for(let size=4;size<=512;size*=2){
  const layer=document.createElement('canvas');layer.width=layer.height=size;
  const brush=layer.getContext('2d');
  for(let i=0;i<size*size;i++){
   state=state*16807%2147483647;
   const v=Math.round(25+state/2147483647*115);
   brush.fillStyle='rgb('+v+','+Math.round(v*.9)+','+Math.round(v*.81)+')';brush.fillRect(i%size,i/size|0,1,1)
  }
  ctx.globalAlpha=size===4?1:size===512?.44:.28;ctx.drawImage(layer,0,0,512,512)
 }
 const map=new T.CanvasTexture(grain);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;
 const rock=new T.Mesh(g,new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.036,roughness:.98}));
 rock.rotation.y=-rockAngle;rock.position.set(-102,courtY+.42,-196);scene.add(rock);rock.castShadow=rock.receiveShadow=true;
 for(let j=0;j<2;j++){
  origin(-102,196,rockAngle+Math.PI*j,courtY+.42);
  [...'思援湖'].forEach((c,i)=>labelSign(c,j?.1:-.1,2.12-i*.48,.425,.46,.46,'#eaba58'))
 }
 blockSite(-102,196,rockAngle,1.55,.88);
 schoolShots['湖心岛景石']=[-102,196,1.65,10,-rockAngle,.1];
 add('湖心岛景石',-107,198.24,Math.PI-rockAngle,10,.1,0);
 origin(-20,241,0,0);
 const lawn=batch(new T.CylinderGeometry(7,7.9,.58,80),1);
 part(lawn,0x709541,0,.28,0,1,1,1);
 for(let i=-14;i<14;i++)for(let j=-14;j<14;j++){
  if(Math.hypot(i+.5,j+.5)>14)continue;
  const k=(2432-482-j-1)*4864+2432-40+i;
  if(!navMap[k])navMap[k]=153
 }
 const hedge=batch(new T.DodecahedronGeometry(1,0),720),leaves=batch(new T.OctahedronGeometry(1),5500);
 let seed=213;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<=100;i++){
  const a=.57+(Math.PI*2-1.14)*i/100,c=Math.cos(a),s=Math.sin(a),r=5.97+.12*Math.cos(a*3);
  blockSite(-20+r*c,241+r*s,0,.64,.64);
  for(let j=-1;j<=1;j++)part(hedge,[0x254d26,0x325928,0x385e2b][j+1],(r+j*.29)*c,.91+rand()*.08,-(r+j*.29)*s,.44,.42+rand()*.09,.44,0,a,rand()*.4);
  for(let j=0;j<50;j++){
   const t=rand()*Math.PI,b=a+rand()*.052,R=r+.68*Math.cos(t);
   part(leaves,[0x496e31,0x3c662d,0x63823d,0x305422][j%4],R*Math.cos(b),.89+.51*Math.sin(t)+rand()*.1,-R*Math.sin(b),.094,.052,.13,rand(),rand()*6,t)
  }
 }
 for(const [canvas,k] of [[minimap,1],[$('mapImage'),.75]]){
  const pen=canvas.getContext('2d');pen.save();pen.setTransform(k,0,0,-k,canvas.width/2,canvas.height/2);
  pen.fillStyle='#ded5bf';pen.beginPath();pen.arc(-102,196,7.8,0,Math.PI*2);pen.fill();
  pen.fillStyle='#624d40';pen.fillRect(-104,194.5,4,3);
  pen.strokeStyle='#396033';pen.lineWidth=1.6;pen.beginPath();pen.arc(-20,241,6,.57,Math.PI*2-.57);pen.stroke();pen.restore()
 }
 for(const m of [disk,base,lawn,hedge,leaves])finishBankBatch(m)
}

// Shore pavilion and approach.
const pavilionApothem=3.5*Math.cos(Math.PI/8);
function pavilionFloor(x,y){
 const u=Math.abs(y-241),v=x+20;
 if(u>3.4||Math.abs(v)>4.85)return;
 if(Math.max(u,Math.abs(v),(u+Math.abs(v))*Math.SQRT1_2)<=pavilionApothem)return 1.36;
 if(u<=1.16&&v>=pavilionApothem)return .76+.12*Math.max(0,4-Math.floor((v-pavilionApothem)/.39))
}

// Keep intermittent shader compilation or a tab switch from making a long stride.
let motionDelta=0,followDistance=0;
function motionTime(ms){
 const raw=clamp(ms*.001,.001,.065);
 if(!motionDelta)motionDelta=Math.min(raw,.022);
 const sample=Math.min(raw,motionDelta*1.9);
 motionDelta+=(sample-motionDelta)*.36;
 return motionDelta
}
// Cache reflections only for small pose changes. Turning invalidates immediately.
function reuseMirror(cache,delay){
 const now=performance.now();
 if(cache.mirrorTime&&now-cache.mirrorTime<delay&&cache.eye.distanceToSquared(cam.position)<.44&&
   Math.abs(cache.orientation.dot(cam.quaternion))>.99972&&cache.fov===cam.fov&&cache.sunMode===study.mode)return true;
 cache.mirrorTime=now;cache.sunMode=study.mode;cache.fov=cam.fov;
 (cache.eye??=new V()).copy(cam.position);(cache.orientation??=new T.Quaternion()).copy(cam.quaternion);
 return false
}
const walkChunks=[],walkLeaves=[],walkDecor=[];
// Build the roaming indices once, after roads, lawns and river paths have
// their final vertex buffers. Earlier chunks retained the old ground level.
function prepareWalkTiles72(){
 // Share the original vertex buffers. Each chunk uses a local index and bounds.
 const tiles=[objects['沿街楼宇 · 窗台与窗格'],objects['行道树 · 湖岸 · 山林'],objects['道路与人行道'],objects['山体与校园绿地'],objects['校内景观'],
  ...([...plants.children,...world.children]).filter(o=>o.isMesh&&!o.isInstancedMesh&&/场景细节[.](041|042|177|178|303|571)|街道 · 白色弯臂|行道树 · 湖岸|紫荆 · 花梗|环湖步道|车道标线|人行道与路缘石|亲水步道|校区围墙|排水沟|道路标线/.test(o.name))];
 for(const mesh of new Set(tiles)){
  if(!mesh?.geometry?.index)continue;
  const parts=tileIndex(mesh);
  if(!parts.length)continue;
  const limit=mesh.name.includes("花梗")?62:mesh===objects['山体与校园绿地']?590:mesh===objects['行道树 · 湖岸 · 山林']?256:/道路与人行道|车道标线|人行道与路缘石/.test(mesh.name)?305:185;
  walkChunks.push([mesh,parts,mesh.name==='沿街楼宇 · 窗台与窗格'?550:limit])
 }
}
function prepareWalkDetail(){
 // Large cross-campus batches defeat frustum culling. Split static transforms once.
 for(const m of [...scene.children]){
  if(!m.isInstancedMesh||!m.visible||m.count<350||!m.instanceColor||(!m.frustumCulled&&m!==site.metal&&m!==site.seatBoxes))continue;
  if(!m.boundingSphere)m.computeBoundingSphere();
  if(m.boundingSphere.radius<140)continue;
  const groups=new Map(),a=m.instanceMatrix.array;
  for(let i=0;i<m.count;i++){
   const key=Math.floor(a[i*16+12]/142)*256+Math.floor(a[i*16+14]/142);
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(i)
  }
  const parts=[];
  for(const list of groups.values()){
   const part=new T.InstancedMesh(m.geometry,m.material,list.length);
   part.instanceColor=new T.InstancedBufferAttribute(new Float32Array(list.length*3),3);
   for(let j=0;j<list.length;j++){
    part.instanceMatrix.copyAt(j,m.instanceMatrix,list[j]);
    part.instanceColor.copyAt(j,m.instanceColor,list[j])
   }
   part.name=m.name;part.castShadow=m.castShadow;part.receiveShadow=m.receiveShadow;
   part.visible=false;part.computeBoundingSphere();part.matrixAutoUpdate=false;
   scene.add(part);parts.push(part)
  }
  walkGroups.push([m,parts])
 }
 scene.traverse(o=>{
  if(!o.isInstancedMesh&&(o.isPoints||o.name.startsWith('紫荆花大道 ·')||o.name.includes('渐细枝干')||o.material?.map?.isCanvasTexture&&o.material.transparent))walkTrim.push(o)
 });
 // Keep nearby detail, and let the base campus shells carry the skyline.
 for(const m of scene.children){
  if(!m.isInstancedMesh||!m.visible||!m.frustumCulled||m.count<40||m===lobbyBatch)continue;
  if(!m.boundingSphere)m.computeBoundingSphere();
  const radius=m.boundingSphere.radius;
  if(radius<140)walkDecor.push([m,m.name.endsWith(' · 立面')?(hardwareProfile.tier===0?104:136):(hardwareProfile.tier===0?68:88)])
 }
 for(const m of foliage.children){
  if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();
  walkLeaves.push(m)
 }
}
const walkGroups=[],walkTrim=[];
let walkMode=null, tileMode86=false;
const detailEye=new V(Infinity,0,0);
function updateWalkDetail(){
 const walkModeChanged=walkMode!==playing;
 if(walkModeChanged){
  walkMode=playing;detailEye.x=Infinity;
  cam.layers.enable(1);
  for(const m of walkTrim)m.layers.set(playing?1:0);
  for(const [m,parts] of walkGroups){
   m.visible=!playing;for(const o of parts)o.visible=playing
  }
  // Let the distant tree meshes carry the canopy beyond the leaf fade.
  leafMaterial.uniforms.leafRange.value.set(playing?82:181,playing?148:374);

  if(!playing){
   for(const o of walkLeaves)o.visible=true;
   for(const [o] of walkDecor)o.visible=true
  }
  study.mirrorTime=life.mirrorTime=0
 }
 // Aerial zoom uses the same final surface indices as walking. Only use the
 // whole map when most cells would be in view anyway.
 const tiled=playing||controls.getDistance()<(tileMode86?1050:920);
 if(tiled!==tileMode86&&walkChunks.length){
  tileMode86=tiled;detailEye.x=Infinity;
  for(const [mesh,parts] of walkChunks){
   mesh.geometry.setDrawRange(0,tiled?0:Infinity);
   for(const part of parts)part.visible=tiled
  }
 }
 if(detailEye.distanceToSquared(cam.position)<.25)return;
 if(climate.roadVolumes)for(const slab of climate.roadVolumes.children){
  const g=slab.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  // The underside faces down. Keep the side walls and all contact geometry.
  slab.visible=(slab.name!=='道路实体底面'||cam.position.y<=g.boundingBox.max.y+.2)
    &&(!playing||g.boundingBox.distanceToPoint(cam.position)<310)
 }
 if(!playing){
  if(tiled&&walkModeChanged)for(const [,parts] of walkChunks)for(const part of parts)part.visible=true;
  detailEye.copy(cam.position);return
 }
 detailEye.copy(cam.position);
 for(const [o,d] of walkDecor)o.visible=o.boundingSphere.distanceToPoint(cam.position)<d;
 const worldScale=e25QualityProfile().world;
 for(const [,parts,limit] of walkChunks)for(const o of parts)o.visible=o.geometry.boundingBox.distanceToPoint(cam.position)<limit*worldScale;
 for(const [,parts] of walkGroups)for(const o of parts)o.visible=o.boundingSphere.distanceToPoint(cam.position)<186*worldScale;
 for(const o of walkLeaves)o.visible=o.geometry.boundingSphere.distanceToPoint(cam.position)<149*worldScale;
}

// A depth-based contact pass, with radial light scatter towards the visible sun.
function makePost(...args){return makePostImpl({hardwareProfile,r,climate,life,study},...args)}
function renderFinal(){
 if(!study.enabled||!r.capabilities.isWebGL2){r.render(scene,cam);return}
 const lightweight=playing||controls.getDistance()>230;
 const {target,post,ortho,u}=playing?(life.walkFx??=makePost(true)):lightweight?(life.farFx??=makePost(true)):(life.fx??=makePost());
 const sz=study.eyeSize.value;
 target.setSize(sz.x,sz.y);u.clarity.value=playing&&walkQuality?.32:0;u.inside.value=!!hall||indoor;u.walk.value=lightweight;
 u.clipZ.value.set(cam.near,cam.far);u.lens.value=cam.projectionMatrix.elements[5]*.5*sz.y;u.warm.value=challenges.active?0:study.warm||0;challenges.grade(u.missionGrade.value);
 const pos=u.hot.value.copy(cam.position).addScaledVector(sunshine,800).project(cam);
 const f=cam.getWorldDirection(new V()).dot(sunshine);
 pos.set(.5*pos.x+.5,.5*pos.y+.5,clamp((f-.76)*4.2,0,1)*climate.sky.value.x*(1-climate.sky.value.z));
 r.setRenderTarget(target);r.render(scene,cam);r.setRenderTarget(null);r.render(post,ortho)
}
function atmosphere(now){
 if(!study.enabled){if(!playing)scene.fog=null;return}
 if(!scene.fog)scene.fog=new T.FogExp2(0xc5dae8,.001);
 weatherFrame(now)
}

const site=sceneData,levels=new Uint8Array(await getFile("./web/data/terrain/height.bin","arrayBuffer"));
site.field=null;
const incline=-.741;
function sourceContour33(x,y){
 const u=(x+1120)*.25,v=(y+1020)*.25;
 if(u<0||v<0||u>=580||v>=535)return 0;
 const i=u|0,j=v|0,k=j*581+i;
 const h=mix(mix(levels[k],levels[k+1],u-i),mix(levels[k+581],levels[k+582],u-i),v-j)*.02;
 if(x>-265&&x<0&&y>764&&y<960){
  const [s,t]=relative(x,y,-122.92,851.25,incline);
  const f=clamp((90-Math.abs(s))/53,0,1)*clamp((87-t)/39,0,1);
  return h+1.44*clamp((t+7)/14,0,1)*f
 }
 return h*T.MathUtils.smoothstep(bankAt(x,y),1,12)
}
function relative(x,y,X,Y,a){
 return [(x-X)*Math.cos(a)-(y-Y)*Math.sin(a),(x-X)*Math.sin(a)+(y-Y)*Math.cos(a)]
}
function fromSite(X,Y,a,u,t){return [X+u*Math.cos(a)+t*Math.sin(a),Y-u*Math.sin(a)+t*Math.cos(a)]}
function siteHeight(x,y){
 const pavilion=pavilionFloor(x,y);if(pavilion!==undefined)return pavilion;
 const step=thresholdHeight(x,y);if(step!==undefined)return step;
 if(Math.abs(x+79)<3.29&&Math.abs(y-516)<3.29)return contour(-79,516)+.664;
 const stair=cafeStep(x,y);if(stair!==undefined)return stair;
 const arc=arcadeLevel(x,y);if(arc!==undefined)return arc;
 const [u,v]=relative(x,y,-122.92,851.25,incline);
 if(Math.abs(u)<3.64&&Math.abs(v)<7.05)return stepGrade(u,v);
 const d=bankAt(x,y),k=pixel(x,y);
 if(d<14){
  if(k===235||k===236)return trailHeight(x,y);
  for(const [[a,b],[X,Y]] of site.spurs){
   const L=Math.hypot(X-a,Y-b),[u,t]=relative(x,y,a,b,Math.atan2(X-a,Y-b));
   if(Math.abs(u)<1.08&&t>=0&&t<L)return mix(contour(a,b)+.298,contour(X,Y)+.76,clamp((t-1.2)/(L-1.2),0,1))
  }
  if(k===153||k===237&&d<9)return contour(x,y)+Math.max(grassyBank(d),k===237?.28:.06)
 }
 return baseHeight(x,y)+contour(x,y)
}
function stepGrade(u,v){
 const t=clamp((v+7)/14,0,1);
 return site.stair0+site.rise*(u>0?t:Math.ceil(t*12)/12)
}
// Bisect the longest edges of the old flat pavement before displacing it.
function rollGround(o){
 const g=o.geometry,a=g.attributes.position.array,c=g.attributes.color.array,idx=g.index.array;
 const v=[],colors=[],faces=[],limit=o.name==='山体与校园绿地'?11:9;
 const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2];
 const length=(p,q)=>(p[0]-q[0])**2+(p[2]-q[2])**2;
 const point=i=>[a[3*i],a[3*i+1],a[3*i+2]];
 function tri(p,q,t,k,n){
  const A=length(p,q),B=length(q,t),C=length(t,p),long=Math.max(A,B,C);
  if(n<14&&long>limit*limit&&p[1]>=-.1&&p[1]<2){
   if(B===long)[p,q,t]=[q,t,p];else if(C===long)[p,q,t]=[t,p,q];
   const m=mid(p,q);
   if(long>900||bankAt(m[0],-m[2])<14||Math.abs(contour(m[0],-m[2])-.5*(contour(p[0],-p[2])+contour(q[0],-q[2])))>.013){
    tri(p,m,t,k,n+1);tri(m,q,t,k,n+1);return
   }
  }
  const id=v.length/3;faces.push(id,id+1,id+2);
  for(const [x,h,z] of [p,q,t]){
   v.push(x,h+contour(x,-z),z);colors.push(c[k],c[k+1],c[k+2],255)
  }
 }
 for(let j=0;j<idx.length;j+=3)tri(point(idx[j]),point(idx[j+1]),point(idx[j+2]),idx[j]*4,0);
 if(o.name==='山体与校园绿地')bankGrass(v,colors,faces);
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Uint8BufferAttribute(colors,4,true));g.deleteAttribute('normal');g.setIndex(faces);g.computeVertexNormals()
}
// Geometry Nodes prototypes and transforms from the Blender scene.
const casterRows=[],linked=[],plants=new T.Group();
const flowerReduction=[];
const flowerCrownRefill={prototypes:0,moved:0,apex:0,core:0,trees:0};
let lastEye=new V(99999,0,0);
// 紫荆花枝干的真实树心与世界坐标树顶。由横干最低一圈顶点自动识别，
// 后续用于把低处外缘的一部分花序重新分配到树冠中心与树顶穹顶。
const flowerCrownCenters=[];
let clearOfLane102,pathTop102,litter102;
// Shape the flowering crown in Three.js only. Apply the same continuous
// displacement to branches and flower origins before building LODs.
// The avenue mesh contains separate indexed tubes. Remove complete terminal
// shoots (3x5, 3x6 and 5x6 rings) without clipping the leader or primary forks.
function pruneAvenue72(g){
 const idx=g.index.array,parents=new Int32Array(g.attributes.position.count).fill(-1);
 function root(i){
  while(parents[i]>=0)i=parents[i];
  return i
 }
 function join(i,j){
  let a=root(i),b=root(j);
  if(a===b)return;
  if(parents[a]>parents[b])[a,b]=[b,a];
  parents[a]+=parents[b];parents[b]=a
 }
 for(let i=0;i<idx.length;i+=3){
  join(idx[i],idx[i+1]);join(idx[i],idx[i+2])
 }
 const keep=new idx.constructor(idx.length);let n=0;
 for(let i=0;i<idx.length;i+=3){
  const count=-parents[root(idx[i])];
  if(count===15||count===18||count===30)continue;
  keep[n++]=idx[i];keep[n++]=idx[i+1];keep[n++]=idx[i+2]
 }
 g.setIndex(new T.BufferAttribute(keep.slice(0,n),1))
}
// Resolve actual terrain triangles once before instancing. All LODs share the result.

let rootReport;


function shapeBauhinia(g,arr){
 stagger93(g,arr);findAvenueLamps28(g,arr);
 const flowers=[],wood=[];
 for(const n of g.nodes){
  const e=n.extensions?.EXT_mesh_gpu_instancing?.attributes;
  if(e&&n.name.includes('五瓣花'))flowers.push([arr(e.TRANSLATION),arr(e.ROTATION)]);
  else if(/^紫荆 · 渐细枝干/.test(n.name))wood.push(arr(g.meshes[n.mesh].primitives[0].attributes.POSITION))
 }
 if(!flowers.length)return;
 if(!flowerCrownCenters.length){
  for(const n of g.nodes){
   if(!/^紫荆 · 渐细枝干/.test(n.name))continue;
   const src=arr(g.meshes[n.mesh].primitives[0].attributes.POSITION);
   let floor=Infinity;
   for(let i=1;i<src.length;i+=3)floor=Math.min(floor,src[i]);
   const cells=new Map(),key=(x,z)=>x+','+z;
   for(let i=0;i<src.length;i+=3){
    if(src[i+1]>=floor+.85)continue;
    const u=Math.round(src[i]/.35),v=Math.round(src[i+2]/.35),k=key(u,v);
    let cell=cells.get(k);if(!cell)cells.set(k,cell={u,v,n:0});cell.n++
   }
   const remaining=new Set(cells.keys());
   while(remaining.size){
    const first=remaining.values().next().value,stack=[first],component=[];remaining.delete(first);
    while(stack.length){
     const id=stack.pop(),cell=cells.get(id);component.push(cell);
     for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const next=key(cell.u+du,cell.v+dv);
      if(remaining.delete(next))stack.push(next)
     }
    }
    if(component.length>=2){
     const x=component.reduce((s,c)=>s+c.u,0)*.35/component.length,z=component.reduce((s,c)=>s+c.v,0)*.35/component.length;
     flowerCrownCenters.push({x,z,values:[]})
    }
   }
  }
 }
 // Interpolate local bloom heights to follow changes in ground elevation.
 const cells=new Map(),key=(x,z)=>x*4096+z;
 for(const [p] of flowers)for(let i=0;i<p.length;i+=3){
  const x=p[i]/3,z=p[i+2]/3;
  for(let u=Math.floor(x)-1;u<=Math.floor(x)+2;u++)for(let v=Math.floor(z)-1;v<=Math.floor(z)+2;v++){
   const w=Math.max(0,1-((u-x)**2+(v-z)**2)/4)**2;
   if(w===0)continue;
   const id=key(u,v),a=cells.get(id)||[0,0];a[0]+=p[i+1]*w;a[1]+=w;cells.set(id,a)
  }
 }
 for(const [id,a] of cells)cells.set(id,a[0]/a[1]);
 const at=(x,z)=>cells.get(key(x,z))??7.1;
 function lift(x,y,z){
  const u=Math.floor(x/3),v=Math.floor(z/3),t=x/3-u,h=z/3-v;
  const mid=(1-h)*((1-t)*at(u,v)+t*at(u+1,v))+h*((1-t)*at(u,v+1)+t*at(u+1,v+1));
  const d=y-mid;
  if(d<=-3.25)return y;
  const f=Math.min(1,(d+3.25)/2);
  const ripple=.24*Math.sin(1.47*x+.83*z)+.16*Math.sin(2.18*z-.72*x);
  return y+f*f*(3-2*f)*(.55*Math.tanh(1.52*d)-.105+ripple)
 }
 for(const p of wood)for(let i=0;i<p.length;i+=3)p[i+1]=lift(p[i],p[i+1],p[i+2]);
 const tilt=new T.Quaternion(),rot=new T.Quaternion(),ang=new T.Euler();
 for(const [p,q] of flowers)for(let i=0,j=0;i<p.length;i+=3,j+=4){
  const x=p[i],z=p[i+2],y=p[i+1];
  p[i+1]=lift(x,y,z);
  ang.set(.47*Math.sin(6*x+2*y),0,.45*Math.cos(5*z-3*y));
  rot.fromArray(q,j).premultiply(tilt.setFromEuler(ang)).normalize().toArray(q,j)
 }
 if(flowerCrownCenters.length){
  for(const c of flowerCrownCenters)c.values.length=0;
  for(const [p] of flowers)for(let i=0;i<p.length;i+=3){
   let best=null,dist=5.2*5.2;
   for(const c of flowerCrownCenters){
    const dx=p[i]-c.x,dz=p[i+2]-c.z,d=dx*dx+dz*dz;
    if(d<dist){dist=d;best=c}
   }
   if(best)best.values.push(p[i+1])
  }
  for(const c of flowerCrownCenters){
   if(c.values.length){
    c.values.sort((a,b)=>a-b);
    c.top=c.values[Math.min(c.values.length-1,Math.floor((c.values.length-1)*.985))]
   }else c.top=8.8;
   delete c.values
  }
 }
}


function attachInstances(n,b,mat,arr){
 const e=n.extensions.EXT_mesh_gpu_instancing.attributes;
 let p=arr(e.TRANSLATION),q=arr(e.ROTATION),s=arr(e.SCALE),N=p.length/3;
 const name=n.name,flower=/五瓣花/.test(name),grass=/样丛/.test(name),tree=/阔叶树|池杉/.test(name),willow=/垂柳/.test(name),shrub=/簇生枝叶/.test(name);
 if(willow&&climate.frame29&&/^相思湖垂柳 [012]样枝$/.test(name)){
  const variant=Number(name.match(/[012]/)[0]);
  [p,q,s,N]=willowArrays29(climate.frame29,variant);
  b.dispose();b=willowSprig29(variant);mat.flatShading=false;mat.roughness=.92
 }
 const sourceN=N;
 if(flower&&N>4){
  // Thin evenly across the full crown.
  const tp=new Float32Array(N*3),tq=new Float32Array(N*4),ts=new Float32Array(N*3);
  let topIn=0,topOut=0,out=0;
  for(let j=0;j<N;j++){
   const y=p[j*3+1],rank=((Math.imul(j+101,2654435761)>>>0)/4294967296);
   const keep=rank>=.22;
   if(!keep)continue;
   if(y>=7.5)topIn++;
   tp.set(p.subarray(j*3,j*3+3),out*3);
   tq.set(q.subarray(j*4,j*4+4),out*4);
   ts.set(s.subarray(j*3,j*3+3),out*3);
   out++;if(y>=7.5)topOut++
  }
  const keep=out;
  p=tp.slice(0,keep*3);q=tq.slice(0,keep*4);s=ts.slice(0,keep*3);
  N=keep;flowerReduction.push([name,sourceN,N,topIn,topOut])
 }
 if(flower&&N>0&&flowerCrownCenters.length){
  // 按树干中心分组，均匀填充上下层。
  const variety=Number((name.match(/五瓣花\s*(\d)/)||[])[1]||0);
  let seed=(0x9e3779b9+variety*0x45d9f3b)>>>0;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const buckets=flowerCrownCenters.map(()=>[]);
  for(let j=0;j<N;j++){
   const j3=j*3;let best=-1,dist=5.3*5.3;
   for(let c=0;c<flowerCrownCenters.length;c++){
    const center=flowerCrownCenters[c],dx=p[j3]-center.x,dz=p[j3+2]-center.z,d=dx*dx+dz*dz;
    if(d<dist){dist=d;best=c}
   }
   if(best>=0)buckets[best].push(j)
  }
  for(let c=0;c<buckets.length;c++){
   const ids=buckets[c],center=flowerCrownCenters[c];
   if(ids.length<5)continue;
   balanceCrown28(ids,center,p,c,variety,rand);
  }
  flowerCrownRefill.prototypes++
 }
 if(/样株|阔叶树|池杉|苏铁/.test(name)&&!flower){
  // seatTrees marks instances below the terrain with zero scale. Remove them
  // instead of keeping degenerate matrices in every LOD and shadow pass.
  let out=0;
  const tp=new Float32Array(N*3),tq=new Float32Array(N*4),ts=new Float32Array(N*3);
  for(let j=0;j<N;j++){
   if(s[j*3]===0&&s[j*3+1]===0&&s[j*3+2]===0)continue;
   tp.set(p.subarray(j*3,j*3+3),out*3);
   tq.set(q.subarray(j*4,j*4+4),out*4);
   ts.set(s.subarray(j*3,j*3+3),out*3);out++
  }
  p=tp.slice(0,out*3);q=tq.slice(0,out*4);s=ts.slice(0,out*3);N=out
 }
 if(flower)fineBlossoms(b);
 const flora=flower||tree||grass||willow||shrub||/样株/.test(name);
 const ranges=grass?[hardwareProfile.tier===0?11:14]:flower?[7.5,hardwareProfile.tier===0?40:47,hardwareProfile.tier===0?760:950]:tree?[16,hardwareProfile.tier===0?64:78,hardwareProfile.tier===0?1350:hardwareProfile.tier===2?1800:1650]:willow?[22,hardwareProfile.tier===0?62:72,hardwareProfile.tier===0?560:680]:shrub?[12,hardwareProfile.tier===0?46:54,hardwareProfile.tier===0?380:480]:[/样石/.test(name)?155:118];
 const matrices=new Float32Array(16*N),m=new T.Matrix4(),a=new V(),h=new V(),r=new T.Quaternion();
 for(let j=0;j<N;j++)m.compose(a.fromArray(p,j*3),r.fromArray(q,j*4),h.fromArray(s,j*3)).toArray(matrices,j*16);
 const parts=[];
 for(let l=flower?1:0;l<ranges.length;l++){
  let g=b,material=mat;
  if(l>0&&(flower||(l===1&&/阔叶树/.test(name)&&b.attributes.position.count>=57276))){
   [g,material]=sprayGeometry(b,flower,l===2)
  }else if(l===1&&/池杉/.test(name)){
   g=b;material=mat
   }else if(l===0&&willow){
    // 相思湖垂柳直接保留Blender完整连续枝干；旧版按三角抽样放大得到
    // 大量互不相连的“Y形叉枝”，正是湖岸异常刺状分叉的来源。
    g=b;material=mat
   }else if(l===1){
    g=new T.BufferGeometry();const v=[],c=[],ix=b.index.array,pos=b.attributes.position,col=b.attributes.color;
   const stride=l===0&&willow?8:tree?52:flower?7:14;
   for(let j=0;j<ix.length;j+=stride*3){
    let t=ix[j];a.fromBufferAttribute(pos,t);
    for(let k=j;k<j+3;k++){
     let i=ix[k];h.fromBufferAttribute(pos,i).sub(a).multiplyScalar(flower?1.72:tree?3:2).add(a);v.push(...h.toArray());c.push(col.getX(i),col.getY(i),col.getZ(i))
    }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
   material=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.8})
  }
  else if(l===2){
   b.computeBoundingBox();const size=b.boundingBox.getSize(new V()),center=b.boundingBox.getCenter(new V());
   g=new T.IcosahedronGeometry(1,tree?1:0);
   g.scale(size.x*.46,size.y*(tree?.36:.47),size.z*.46).translate(center.x,center.y+(tree?size.y*.14:0),center.z);
   const col=b.attributes.color;let rgb=new T.Color(0,0,0),count=0;
   for(let i=0;i<col.count;i+=5){
    const r=col.getX(i),g=col.getY(i),bl=col.getZ(i);
    if(flower?r>.4:(g>r||Math.max(r,g,bl)>.28)){rgb.add(new T.Color().fromBufferAttribute(col,i));count++}
   }
   material=new T.MeshStandardMaterial({color:count?rgb.multiplyScalar(1/count):0x486934,roughness:.84})
// Approximate the actual leaf envelope in eight sectors with a rooted trunk.
if(tree){
 const v=[],c=[],pos=b.attributes.position,grp=Array.from({length:8},()=>new T.Box3());
 for(let i=0;i<pos.count;i+=7){
  a.fromBufferAttribute(pos,i);
  if(a.y<b.boundingBox.min.y+.36*size.y)continue;
  grp[(Math.floor(Math.atan2(a.x-center.x,a.z-center.z)*4/Math.PI)+8)%8].expandByPoint(a)
 }
 function append(geo,tint){
  const p=geo.attributes.position;
  for(let j=0;j<p.count;j++){v.push(p.getX(j),p.getY(j),p.getZ(j));c.push(tint.r,tint.g,tint.b)}
  geo.dispose()
 }
 const height=size.y*.68;
 append(new T.CylinderGeometry(.065,.17,height,5).toNonIndexed().translate(0,b.boundingBox.min.y+height/2,0),new T.Color(.14,.086,.049));
 grp.forEach((box,i)=>{
  if(box.isEmpty())return;
  const u=box.getSize(new V()),o=box.getCenter(new V());
  append(new T.IcosahedronGeometry(1,0).scale(u.x*.68,u.y*.58,u.z*.68).translate(o.x,o.y,o.z),material.color.clone().multiplyScalar(.78+.27*Math.sin(2.4*i)))
 });
 g.dispose();material.dispose();g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86})
}

  }
  if(flower)springLight(material,l);
  const o=new T.InstancedMesh(g,material,N);o.name=name;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;o.castShadow=l===0&&!grass&&!flower;o.receiveShadow=l===0&&!grass&&!flower;
  (flora?plants:scene).add(o);parts.push(o)
 }
 if(flower||/阔叶树/.test(name)){
  const low=parts[parts.length-1];
  const depth=new T.MeshBasicMaterial({map:low.material.map,alphaTest:.27,colorWrite:false,depthWrite:false,side:T.DoubleSide});
  const caster=new T.InstancedMesh(low.geometry,depth,N);
  caster.frustumCulled=false;caster.castShadow=true;caster.visible=false;caster.count=0;
  plants.add(caster);casterRows.push({caster,p,matrices})
 }
 partitionInstances(b,p,matrices,parts,flower?ranges.slice(1):ranges)
}
// Branch-aware LOD. The upper-left swatch is solid white for timber.
const canopyMaps=new Map();
function sprayMap(...args){return sprayMapImpl({canopyMaps},...args)}

function sprayGeometry(...args){return sprayGeometryImpl({sprayMap},...args)}
const lodFrustum=new T.Frustum(),lodMatrix=new T.Matrix4(),lodEye=new T.Quaternion(),lodBounds=new T.Sphere();
let lodAspect=0,lodFar=0,lodFov=0;
function partitionInstances(b,p,matrices,parts,ranges){
 b.computeBoundingSphere();
 const bounds=b.boundingSphere,tiles=new Map(),cell=p.length>300000?12:42;
 for(let j=0;j<p.length;j+=3){
  const id=Math.floor(p[j]/cell)*8192+Math.floor(p[j+2]/cell);
  let tile=tiles.get(id);
  if(!tile){tile={box:new T.Box3(),items:[]};tiles.set(id,tile)}
  tile.items.push(j);
  lodMatrix.fromArray(matrices,j/3*16);lodBounds.copy(bounds).applyMatrix4(lodMatrix);
  const radius=lodBounds.radius;
  tile.box.expandByPoint(lodBounds.center.addScalar(-radius));tile.box.expandByPoint(lodBounds.center.addScalar(2*radius));
 }
 for(const tile of tiles.values())tile.box.expandByScalar(4);
 linked.push({parts,ranges,p,matrices,tiles:[...tiles.values()],bounds})
}
function syncLOD(){
 walkTrimUpdate();if(lastEye.distanceToSquared(cam.position)<.64&&Math.abs(lodEye.dot(cam.quaternion))>.9998&&lodAspect===cam.aspect&&lodFar===cam.far&&lodFov===cam.fov)return;
 lodEye.copy(cam.quaternion);lastEye.copy(cam.position);lodAspect=cam.aspect;lodFar=cam.far;lodFov=cam.fov;
 cam.updateMatrixWorld();lodFrustum.setFromProjectionMatrix(lodMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const {x,y,z}=lastEye;
 for(const {p,ranges,parts,matrices,tiles,bounds} of linked){
  for(const o of parts)o.count=0;
  // Walking uses the animated turf instead of the static grass proxies.
  if(study.turf?.visible&&/样丛/.test(parts[0]?.name||'')){
   for(const o of parts)o.visible=false;
   continue
  }
  const max=ranges[ranges.length-1];
  // The exterior courtyard plant batches are repacked as the camera turns.
  const courtyard=hall?.library&&/簇生枝叶|阔叶树|池杉|苏铁/.test(parts[0]?.name);
  for(const tile of tiles){
   if(tile.box.distanceToPoint(lastEye)>max||!lodFrustum.intersectsBox(tile.box))continue;
   for(const j of tile.items){
    const d=(p[j]-x)**2+(p[j+1]-y)**2+(p[j+2]-z)**2;
    if(d>max*max||courtyard&&inside74(site.libOutline,p[j],-p[j+2]))continue;
    const k=j/3*16;
    lodMatrix.fromArray(matrices,k);lodBounds.copy(bounds).applyMatrix4(lodMatrix);
    // Guard band for camera movement between rebuilds and overlapping crowns.
    lodBounds.radius+=2+Math.sqrt(d)*.044;
    if(!lodFrustum.intersectsSphere(lodBounds))continue;
    let level=0;while(level<ranges.length-1&&d>ranges[level]**2)level++;
    if(level>0&&d<116*116&&p[j]>22&&p[j]<160&&p[j+2]<-469&&p[j+2]>-615&&parts[0].name.startsWith('阔叶树样株'))level=0;
    const o=parts[level],dst=o.instanceMatrix.array,at=o.count++*16;
    for(let t=0;t<16;t++)dst[at+t]=matrices[k+t]
   }
  }
  for(const o of parts){o.visible=o.count>0;if(o.count){o.instanceMatrix.clearUpdateRanges();o.instanceMatrix.addUpdateRange(0,o.count*16);o.instanceMatrix.needsUpdate=true}}
 }
}


// Drop subpixel trim on distant, static facades without changing collision meshes.
const distantTrim=[];
function setupTrim(){
 for(const o of world.children){
  // The forecourt is recut after terrain grading. Never switch it back to an uncut index.
  if(!o.isMesh||o.children.length||o.isInstancedMesh||o.material.map||o.name==='怡园 · 通道与前庭')continue;
  const g=o.geometry,ix=g.index?.array;
  if(!ix||ix.length<3600)continue;
  if(!g.boundingBox)g.computeBoundingBox();
  const box=g.boundingBox,size=box.getSize(new V());
  if(size.x>180||size.z>180||size.y<2||/柳|树|枝|雕塑|湖岸|篮球场|篮球组团|篮架与编网/.test(o.name))continue;
  const fine=/窗扇|窗框|栏杆|扶手|门把/.test(o.name),out=[];
  for(let i=0;i<ix.length;i+=3){
   const p=g.attributes.position.array,a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
   const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
   const area=(y*w-z*v)**2+(z*u-x*w)**2+(x*v-y*u)**2;
   if(area>.014||(!fine&&area>.002))out.push(ix[i],ix[i+1],ix[i+2])
  }
  if(out.length<ix.length*.8){
   const low=new T.BufferGeometry();low.attributes={...g.attributes};low.setIndex(out);low.boundingBox=box;
   low.boundingSphere=box.getBoundingSphere(new T.Sphere());
   const scale=hardwareProfile.tier===0?.78:hardwareProfile.tier===2?1.08:1;
   registerFacadeDetail(o,g);
   distantTrim.push({o,g,low,box,dist:(fine?78:125)*scale*middleScale(hardwareProfile),fine})
  }
 }
}
const trimEye=new V(Infinity,0,0);
let trimPlaying=null;
function walkTrimUpdate(){
 if(trimPlaying===playing&&trimEye.distanceToSquared(cam.position)<1)return;
 trimPlaying=playing;trimEye.copy(cam.position);
 for(const {o,g,low,box,dist,fine} of distantTrim){
  const d=box.distanceToPoint(cam.position),limit=dist+(o.geometry===g?9:0);
  // Keep edits on the same index buffer until the last cut is restored.
  o.geometry=hasFacadeDamage(o)?g:d>(playing?limit:limit*2.4)?low:g;
  if(fine)o.visible=!playing||d<limit+(hardwareProfile.tier===0?9:16)
 }
}

// Repeat 2.4 m of staggered 60 x 30 cm pavers. R=reflectance, GB=bevel, A=roughness.
function tileWalkways(){
 const width=1024,data=new Uint8ClampedArray(width*width*4);
 let seed=9301;
 function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const tones=Array.from({length:32},()=>noise()*22-11);
 for(let y=0;y<width;y++)for(let x=0;x<width;x++){
  const row=y>>7,u=(x+(row%2)*128)%1024,i=(y*width+x)*4;
  const a=u%256,b=y%128,dx=Math.min(a,255-a),dy=Math.min(b,127-b),edge=Math.min(dx,dy);
  const intensity=tones[row*4+(u>>8)]+(noise()-.5)*24+4*Math.sin(x*.13)*Math.sin(y*.17);
  data[i]=(edge<1?77:edge<2?136:edge<3?167:190)+intensity;
  data[i+1]=128+(dx<3?(a<128?-57:57):0)+(noise()-.5)*13;
  data[i+2]=128+(dy<3?(b<64?-57:57):0)+(noise()-.5)*13;
  data[i+3]=(edge<2?245:197)+noise()*18
 }
 const tex=new T.DataTexture(new Uint8Array(data.buffer),width,width);tuneSurfaceMap(tex,false,6);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
 for(const [name,mode] of [['道路两侧 · 人行道与路缘石',0],['道路与人行道',1],['乐学路 · 运动区加宽人行道与非机动车位',4],['紫荆路 · 步道与路灯',2],...world.children.filter(o=>/环湖步道|广场铺装|人行铺装|步行街|前庭铺地|铺装地面|地砖|校园步道|水泥路|步行道/.test(o.name)&&o.geometry&&!o.material.map).map(o=>[o.name,3])]){
  const m=objects[name]?.material;if(!m)continue;
  const prev=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'-paver-'+mode;
  m.onBeforeCompile=function(s,r){
   prev.call(this,s,r);
   s.uniforms.slabGrid={value:tex};s.uniforms.asphaltTex={value:finishMaps[3]};s.uniforms.wetLayer=climate.sky;
   s.vertexShader='varying vec3 pavingP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pavingP=position;');
   s.fragmentShader='uniform sampler2D slabGrid,asphaltTex;uniform vec4 wetLayer;varying vec3 pavingP;\n'+s.fragmentShader.replace('#include <lights_physical_fragment>',`
    {
     vec3 tileN=inverseTransformDirection(normal,viewMatrix);
     bool walkway=${mode===4?'vColor.r>.19 && vColor.r<.74':mode===3?'vColor.r>.15 && abs(vColor.r-vColor.g)<.22 && abs(vColor.b-vColor.g)<.25':mode===0?'true':mode===1?'vColor.r>.63 && vColor.g>.63 && vColor.b>.49':'vColor.r>.77 && vColor.g>.70 && vColor.b>.58 && pavingP.y<4.'};
     if(!walkway&&${mode===1?'true':'false'}&&abs(tileN.y)>.8){
      vec3 aggregate=texture2D(asphaltTex,pavingP.xz*.29).rgb;
      diffuseColor.rgb*=clamp(.56+aggregate*.61,.58,1.02);
     }
     if(walkway){
      if(abs(tileN.y)>.84){
       vec2 st=mat2(.76604,-.64279,.64279,.76604)*pavingP.xz/2.4;
       vec4 slab=texture2D(slabGrid,st);
       diffuseColor.rgb=vec3(.468,.443,.409)*slab.r*(1.-.23*wetLayer.w);
       vec2 n=slab.gb-.502;
       normal=normalize(normal+mat3(viewMatrix)*vec3(.766*n.x-.643*n.y,0.,.643*n.x+.766*n.y));
       roughnessFactor=mix(slab.a,.42,wetLayer.w);metalnessFactor=0.;
      }else if(${mode===0?'true':'false'})diffuseColor.rgb=vec3(.36,.34,.31);
     }
    }
    #include <lights_physical_fragment>`);
  };m.needsUpdate=true
 }
}
// Preserve each attachment point. Spread the six blossoms along their own
// stems and reduce the petals around their shared pistil, not the tree scale.
// Give every LOD and every viewing distance one physically based spring
// palette. Only albedo is normalized here; PBR lights, shadows and roughness
// remain in charge of the final shading.
function springLight(material,level){
 material.userData.petalAtlas=true;material.roughness=.92;material.metalness=0;
 const before=material.onBeforeCompile,cache=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>cache+'-spring-pbr-'+level;
 material.onBeforeCompile=function(s,r){
  before.call(this,s,r);
  s.uniforms.springSky28=climate.sky;
  s.fragmentShader='uniform vec4 springSky28;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`
     #include <lights_fragment_end>
     reflectedLight.directDiffuse=mix(min(reflectedLight.directDiffuse*.21,vec3(.66,.54,.47)),reflectedLight.directDiffuse,smoothstep(.12,.65,springSky28.x));
     reflectedLight.directSpecular*=.54;
     reflectedLight.indirectSpecular*=.65;
    `).replace('#include <color_fragment>',`
    #include <color_fragment>
    {
     vec3 src=diffuseColor.rgb;
     #ifdef USE_MAP
       src=clamp(src/max(diffuseColor.a,.62),0.,1.);
     #endif
     float tint=smoothstep(.022,.16,src.r-src.g)*smoothstep(.012,.15,src.b-src.g+.03);
     float green=smoothstep(.010,.064,src.g-src.r)*smoothstep(.009,.052,src.g-src.b);
     // The source map still supplies petal folds, but all LODs resolve to the
     // same dusty rose and sage-green pigments instead of distance-specific hues.
     float fold=clamp(.46+.47*src.g,.46,.88);
     vec3 rose=mix(vec3(.65,.348,.485),vec3(1.,.656,.818),fold);
     rose=mix(rose,src,.14);
     vec3 sage=mix(vec3(.095,.17,.054),vec3(.32,.47,.23),fold);
     diffuseColor.rgb=mix(diffuseColor.rgb,rose,tint*.98);
     diffuseColor.rgb=mix(diffuseColor.rgb,sage,green*.95);
    }
  `);
 };
}


// Winter mode turns exposed, upward-facing PBR materials into accumulated snow
// before lighting. Snow depth and micro-normal variation use one shared low-cost
// noise texture, while a compact point cloud adds depth-layered falling flakes.
function applySnow(...args){return applySnowImpl({scene,player,climate,study,hardwareProfile,life},...args)}

// Give every road, walkway and paved plaza a closed physical slab. The
// Keep the textured surface as the top. Tile the sides and underside to avoid
// sending the entire campus to the GPU when the player sees one street.
const physicalVolumes={roads:[],sideTriangles:0,bottomTriangles:0,buildings:0,buildingMinDepth:Infinity};
function buildVolumes(){
 const targets=[];
 world.updateMatrixWorld(true);
 world.traverse(o=>{
  if((solidTarget33(o)||o===objects['校内景观'])&&!o.userData.solid33&&o!==street33.gallery)targets.push(o)
 });
 const sideCells=new Map(),bottomCells=new Map(),v=new V();let sideCount=0,baseCount=0;
 for(const o of targets){
  const g=o.geometry,p=g.attributes.position,index=g.index?.array,total=index?index.length:p.count;
  const depth=/^道路与人行道$|停车场.*铺装|停车场接路|小区路/.test(o.name)?.42:.28;
  const yard=o===objects['校内景观'],fill=yard||o===objects['道路与人行道']||o===objects['道路两侧 · 人行道与路缘石'];
  // Extend the foundation at raised pavement edges. Keep the designed
  // clearance of the bridges and waterfront decks.
  const footing=new Map();
  function base(id,x,h,z){
   const bottom=h-depth;
   if(!fill)return bottom;
   if(footing.has(id))return footing.get(id);
   const soil=terrainBase48(x,-z);
   const level=Number.isFinite(soil)&&soil> -4&&h-soil<4&&h-soil>depth&&deckHeight(x,-z)===undefined?soil-.08:bottom;
   footing.set(id,level);
   return level
  }
  const ids=new Uint32Array(p.count),wp=new Float64Array(p.count*3),weld=new Map(),verts=[];
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);wp[i*3]=v.x;wp[i*3+1]=v.y;wp[i*3+2]=v.z;
   const key=Math.round(v.x*1000)+','+Math.round(v.y*1000)+','+Math.round(v.z*1000);
   let id=weld.get(key);if(id===undefined){id=verts.length/3;weld.set(key,id);verts.push(v.x,v.y,v.z)}ids[i]=id
  }
  const edges=new Map(),at=k=>index?index[k]:k;
  const edge=(a,b)=>{
   if(a===b)return;
   const k=Math.min(a,b)*p.count+Math.max(a,b),e=edges.get(k);
   if(e)e.n++;else edges.set(k,{a,b,n:1})
  };
  // Match the two triangles of each existing curb by their welded top edge.
  // Only extend below the original fascia, never through its visible face.
  const drops=new Map(),walls=new Set();
  function recordWall(i,j,k){
   const a=ids[i],b=ids[j],c=ids[k];
   if(Math.abs(wp[3*i]-wp[3*j])>.002||Math.abs(wp[3*i+2]-wp[3*j+2])>.002)return;
   const A=wp[3*i+1],B=wp[3*j+1];
   if(Math.abs(A-B)<.003)return;
   const top=A>B?a:b;
   drops.set(top,Math.min(drops.get(top)??Infinity,A,B));
   walls.add(Math.min(top,c)*p.count+Math.max(top,c))
  }
  let triangles=0;
  for(let k=0;k<total;k+=3){
   const ia=at(k),ib=at(k+1),ic=at(k+2);
   if(yard&&![128,173].includes(g.attributes.color.array[ia*g.attributes.color.itemSize]))continue;
   const ax=wp[ia*3],ay=wp[ia*3+1],az=wp[ia*3+2];
   const bx=wp[ib*3],by=wp[ib*3+1],bz=wp[ib*3+2];
   const cx=wp[ic*3],cy=wp[ic*3+1],cz=wp[ic*3+2];
   const ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az;
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
   if(Math.abs(ny)<.004*(Math.abs(nx)+Math.abs(nz))){
    recordWall(ia,ib,ic);recordWall(ib,ic,ia);recordWall(ic,ia,ib);
    continue
   }
   if(ny<.0001||nx*nx+nz*nz>ny*ny*.6||ay>9)continue;
   const a=ids[ia],b=ids[ib],c=ids[ic];
   if(a===b||b===c||a===c)continue;
   triangles++;edge(a,b);edge(b,c);edge(c,a);
   const key=Math.floor(ax/120)*4096+Math.floor(az/120);
   const bottom=volumeCell87(bottomCells,key),src=physicalVolumes.roads.length;
   bottomIndex87(bottom,a,src,verts,base);
   bottomIndex87(bottom,c,src,verts,base);
   bottomIndex87(bottom,b,src,verts,base);
   baseCount++
  }
  let boundaryEdges=0,reused=0;
  for(const {a,b,n} of edges.values()){
   if(n!==1)continue;
   boundaryEdges++;
   const ax=verts[a*3],ay=verts[a*3+1],az=verts[a*3+2];
   const bx=verts[b*3],by=verts[b*3+1],bz=verts[b*3+2];
   const lowA=base(a,ax,ay,az),lowB=base(b,bx,by,bz);
   let startA=ay,startB=by;
   if(walls.has(Math.min(a,b)*p.count+Math.max(a,b))&&drops.has(a)&&drops.has(b)){
    reused++;
    startA=Math.max(lowA,drops.get(a));startB=Math.max(lowB,drops.get(b));
    if(startA<=lowA+.0001&&startB<=lowB+.0001)continue
   }
   const cell=Math.floor((ax+bx)*.5/240)*4096+Math.floor((az+bz)*.5/240);
   const side=volumeCell87(sideCells,cell),i=side.vertices.length/3;
   side.vertices.push(ax,startA,az,bx,startB,bz,bx,lowB,bz,ax,lowA,az);
   side.indices.push(i,i+1,i+2,i,i+2,i+3);sideCount++
  }
  physicalVolumes.roads.push({name:o.name,triangles,boundaryEdges,reused,depth,closed:true})
 }
 const body=new T.Group();body.name='道路与人行道 · 实体路基层';body.userData.physicalVolume=true;
 const sideMat=new T.MeshStandardMaterial({color:0x948f86,roughness:.95,metalness:0,side:T.DoubleSide,flatShading:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2});
 for(const side of sideCells.values())addVolume87(body,side,'道路实体侧壁',sideMat);
 const bottomMat=new T.MeshStandardMaterial({color:0x302f2c,roughness:.98,metalness:0,flatShading:true});
 for(const bottom of bottomCells.values())addVolume87(body,bottom,'道路实体底面',bottomMat);
 if(body.children.length)scene.add(body);
 climate.roadVolumes=body;climate.roadBottoms=body.children.find(o=>o.name==='道路实体底面');
 physicalVolumes.sideTriangles=sideCount*2;physicalVolumes.bottomTriangles=baseCount;
 // Confirm the structural building shells are full 3-D volumes rather than
 // flat cards: each must have a multi-metre footprint and height.
 const structure=/教学楼|图书馆|公寓|宿舍|学院|办公楼|办公大楼|实验楼|科技楼|活动中心|餐厅|食堂|大楼|礼堂|体育馆|看台|住宅|综合楼|中心楼/;
 const trim=/窗扇|窗框|栏杆|扶手|门把|玻璃|标牌|文字|馆名|花亭|台阶|平台|屋顶|立面|入口|招牌|广场|道路|铺装|侧壁|路缘|围栏|围墙/;
 world.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||!structure.test(o.name)||trim.test(o.name))return;
  const b=o.geometry.boundingBox??(o.geometry.computeBoundingBox(),o.geometry.boundingBox),s=b.getSize(new V());
  if(s.x<3||s.z<3||s.y<2)return;
  physicalVolumes.buildings++;physicalVolumes.buildingMinDepth=Math.min(physicalVolumes.buildingMinDepth,s.x,s.z,s.y)
 });
 window.volumeAudit=()=>({
  roads:physicalVolumes.roads,
  roadCount:physicalVolumes.roads.length,
  sideTriangles:physicalVolumes.sideTriangles,
  bottomTriangles:physicalVolumes.bottomTriangles,
  bottomVisible:true,
  buildings:physicalVolumes.buildings,
  buildingMinDepth:Number.isFinite(physicalVolumes.buildingMinDepth)?+physicalVolumes.buildingMinDepth.toFixed(2):0,
  cars:life.actors.filter(a=>a.car).length,
  carTypes:carProfiles.length,
  carParts:saloonParts.length
 })
}

function fineBlossoms(b){
 const p=b.attributes.position,c=b.attributes.color;
 if(p.count!==3240)return;
 const origin=new V(),anchor=new V(),v=new V(),offset=new V();
 for(let i=0;i<p.count;i+=270){
  for(let j=i+30;j<i+270;j+=45){
   origin.fromBufferAttribute(p,j+12);
   anchor.set(0,0,0);
   for(const t of [0,4,8])anchor.add(v.fromBufferAttribute(p,j+t));
   anchor.multiplyScalar(1/3);
   offset.copy(origin).sub(anchor).multiplyScalar(.29+.15*Math.sin(j*2.4));
   for(const t of [2,3,6,7,10,11]){
    v.fromBufferAttribute(p,j+t).add(offset);p.setXYZ(j+t,v.x,v.y,v.z)
   }
   // Resolve every detailed blossom to roughly a 10 cm physical diameter while
   // preserving the spacing between attachment points.
   const k=.30+.028*Math.sin(j*1.27);
   for(let t=j+12;t<j+45;t++){
    v.fromBufferAttribute(p,t).sub(origin).multiplyScalar(k).add(origin).add(offset);p.setXYZ(t,v.x,v.y,v.z);
    if(t<j+42)c.setXYZ(t,Math.min(1,c.getX(t)*1.13),.17+c.getY(t)*.82,.26+c.getZ(t)*.82)
   }
  }
 }
 b.computeVertexNormals()
}

function finishPBR(){setupTrim();tileWalkways();
 scene.environment=study.polished;scene.environmentIntensity=.13;
 finishMaterials87(scene)
}
// Calibrate by texture role. Colour images are sRGB; sampled normals and
// packed roughness, metalness and occlusion channels stay linear.
const campusFinishStats={meshes:0,materials:0,textures:0,changes:0};
const inspectedMaterials=new WeakSet(),inspectedMaps=new WeakSet();
function tuneSurfaceMap(t,color,detail=4){
 if(!t?.isTexture||t.isRenderTargetTexture||t.isVideoTexture||t.isCubeTexture||t.isDepthTexture||t.isCompressedTexture||inspectedMaps.has(t))return;
 inspectedMaps.add(t);campusFinishStats.textures++;
 const space=color?T.SRGBColorSpace:T.NoColorSpace;
 const aniso=Math.min(r.capabilities.getMaxAnisotropy(),hardwareProfile.tier===0?Math.min(2,detail):detail);
 if(t.colorSpace===space&&t.generateMipmaps&&t.minFilter===T.LinearMipmapLinearFilter&&t.magFilter===T.LinearFilter&&t.anisotropy===aniso)return;
 t.colorSpace=space;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;
 t.magFilter=T.LinearFilter;t.anisotropy=aniso;t.needsUpdate=true;campusFinishStats.changes++
}
function tuneCampusSurfaces(root){
 root.traverse(o=>{
  if(!o.isMesh||!o.material)return;
  campusFinishStats.meshes++;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(inspectedMaterials.has(m))continue;
   inspectedMaterials.add(m);campusFinishStats.materials++;
   if(!m.isMeshStandardMaterial&&!m.isMeshBasicMaterial&&!m.isMeshLambertMaterial&&!m.isMeshPhongMaterial)continue;
   for(const key of ['map','emissiveMap','normalMap','aoMap','metalnessMap','roughnessMap','bumpMap','alphaMap']){
    const t=m[key];if(!t||t.isDataTexture||t.mapping!==T.UVMapping||t.image?.getContext&&t.generateMipmaps===false)continue;
    tuneSurfaceMap(t,key==='map'||key==='emissiveMap',m.alphaTest>.01?2:4)
   }
  }
 })
}
function finishCampusSurfaces(){
 finishMaps?.forEach((t,i)=>tuneSurfaceMap(t,i%3===0));
 for(const t of Object.values(e25TreeMaps||{}))tuneSurfaceMap(t,false,2);
 tuneCampusSurfaces(scene)
}
function finishMaterials87(root){
 const done=new Set();
 root.traverse(o=>{
 const m=o.material;
 if(!m?.isMeshStandardMaterial||done.has(m))return;
 if(!o.geometry?.attributes?.finishRM){
  if(/花|叶|草|树|样株/.test(o.name))m.roughness=.82;
  return
 }
 
 // Shared packed ARM + normal detail for previously flat materials.
 const textured=!/人行道|步道与路灯/.test(o.name)&&!m.map&&!o.isInstancedMesh&&!clickable.includes(o)&&!m.customProgramCacheKey().includes('-scan-')&&!/花江与湖泊|校内景观|山体|双侧连续草坡|深灰跑道与草岸|西南浅滩小岛|标牌|文字|花梗|渐细枝干|盛花/.test(o.name);
 done.add(m);const before=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
 before.call(this,s,r);
 if(textured){
  s.uniforms.grainRGB={value:finishMaps[3]};s.uniforms.grainARM={value:finishMaps[5]};s.uniforms.grainNormal={value:finishMaps[4]};
  s.vertexShader='varying vec3 grainCoord;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n grainCoord=position;');
  s.fragmentShader='uniform sampler2D grainARM,grainNormal,grainRGB; varying vec3 grainCoord;\n'+s.fragmentShader.replace('#include <lights_physical_fragment>',`
    float grainWeight=(1.-smoothstep(9.,34.,length(vViewPosition)))*smoothstep(.38,.68,roughnessFactor)*(1.-metalnessFactor);
    if(grainWeight>.001){
      vec3 axis=abs(cross(dFdx(grainCoord),dFdy(grainCoord)));
      vec2 st=(axis.y>max(axis.x,axis.z)?grainCoord.xz:axis.x>axis.z?grainCoord.zy:grainCoord.xy)*.48;
      vec3 arm=texture2D(grainARM,st).rgb;
      diffuseColor.rgb*=mix(1.,arm.r,grainWeight*.42);
      if(axis.y>max(axis.x,axis.z))diffuseColor.rgb*=mix(vec3(1.),clamp(texture2D(grainRGB,st).rgb*2.4,.63,1.29),grainWeight*.68);
      roughnessFactor=mix(roughnessFactor,arm.g,.35*grainWeight);
      vec2 fine=texture2D(grainNormal,st).xy*2.-1.;
      vec3 grainN=inverseTransformDirection(normal,viewMatrix);
      vec3 grainT=normalize(cross(abs(grainN.y)>.98?vec3(0.,0.,1.):vec3(0.,1.,0.),grainN));
      normal=normalize(normal+mat3(viewMatrix)*(grainT*fine.x+cross(grainN,grainT)*fine.y)*.15*grainWeight);
    }
    #include <lights_physical_fragment>`);
 }
 s.vertexShader='attribute vec2 finishRM; varying vec2 vFinishRM;\n'+s.vertexShader.replace('void main() {','void main() { vFinishRM=finishRM;');
 s.fragmentShader='varying vec2 vFinishRM;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor*vFinishRM.x/.80,.08,1.);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=max(metalnessFactor,vFinishRM.y);')
 };m.customProgramCacheKey=()=>key+'-finish19'+textured;m.needsUpdate=true
 })
}



function landscape(){shapeBanks();
 const end=v=>contour(...fromSite(-122.92,851.25,incline,0,v))+.46;
 site.stair0=end(-7);site.rise=end(7)-site.stair0
}
function clearSightlines(){
 const circulation=new Set(site.clear.map(p=>p.join(',')));
 const geo=objects['行道树 · 湖岸 · 山林'].geometry,p=geo.attributes.position;
 const trees=navData.canopies.filter(a=>a[8]!==1);
 const keep=new Uint8Array(p.count).fill(1),removed=new Set();
 let start=0;
 for(const [i,t] of trees.entries()){
  const [x,,z]=t,y=-z;
  let end=start+12;
  if(t[8]===0){
   end=start+90;
   if((x>255&&x<377&&y>82&&y<332)||(x>415&&x<540&&y>155&&y<310)||(x>-214&&x< -139&&y> -60&&y<280))end+=36;
  }
  const [side,along]=relative(x,y,-122.92,851.25,incline);
  const forecourt=y>490&&y<555&&Math.abs(x+114-.1*(y-486))<6+.47*(554-y);
  const hide=Object.values(site.doors).some(pair=>pair.some(([X,Y,a])=>{
    if(Math.abs(x-X)>10||Math.abs(y-Y)>10)return false;
    const [u,v]=relative(x,y,X,Y,a);return Math.abs(u)<2.6&&v>=-1&&v<7.8
   }))||forecourt||(Math.abs(x-405)<15&&y< -302&&y> -345)||(Math.abs(x-386)<12&&Math.abs(y+382)<11)||circulation.has(navData.trunks[i]?.join(','))||(Math.abs(side)<6.6&&Math.abs(along)<19)||
    (x>78&&x<146&&y>568&&y<595)||(x>142&&x<193&&y>554&&y<586)||
    (x> -102&&x< -79&&y>381&&y<422)||
   (x>-12&&x<48&&y>34&&y<66)||(x>9&&x<65&&y>186&&y<207)||
   (x>532&&x<570&&y< -126&&y> -146)||(x>427&&x<438&&y>298&&y<307)||
   (x>-62&&x<8&&y>62&&y<235)||
   site.gates.some(([,X,Y,a])=>{const [u,v]=relative(x,y,X,Y,a);return u>-10&&u<7&&v>-23&&v<5})||
   site.seats.some(([,X,Y,a])=>{const [u,v]=relative(x,y,X,Y,a);return Math.abs(u)<3.1&&v>-7&&v<5});
  if(hide){keep.fill(0,start,end);removed.add(t)}
  else if(t[8]===0){
   // Split up the visible contour; the last 48 vertices are the trunk, roots and limewash.
   for(let j=start;j<end-48;j++){
    const dx=p.getX(j)-x,dz=p.getZ(j)-z,dy=p.getY(j)-t[1],a=Math.atan2(dz,dx);
    const k=.79+.125*Math.sin(a*5+x)+.09*Math.cos(a*3+y+dy);
    p.setXYZ(j,x+dx*k,t[1]+dy*.82+.245*Math.sin(4*a+z),z+dz*k)
   }
  }
  start=end
 }
 if(start!==p.count)return;
 geo.setIndex(new T.BufferAttribute(geo.index.array.filter(i=>keep[i]),1));
 navData.trunks=navData.trunks.filter((_,i)=>!removed.has(trees[i]));
 navData.canopies=navData.canopies.filter(t=>!removed.has(t))
}
function origin(x,y,a,h){
 actorRoot.position.set(x,h,-y);actorRoot.scale.setScalar(1);actorRoot.rotation.set(0,-a,0);actorRoot.updateMatrix()
}
function labelSign(text,x,y,z,w,h,color){
 const c=document.createElement('canvas');c.width=Math.max(164,Math.round(164*w/h));c.height=164;
 const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.font='bold 133px Microsoft YaHei';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,c.width/2,86,c.width*.96);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.72,transparent:true,depthWrite:false}));
 m.position.set(x,y,z).applyMatrix4(actorRoot.matrix);m.quaternion.copy(actorRoot.quaternion);scene.add(m)
}

// The nav raster uses the same outlines as the meshes so gaps stay walkable.
function streetMap(ctx,polygons){
 for(const [h,rings] of site.walkways)polygons([rings],h>.48?'#ead9c4':'#e9d9c4');
 riverMap(ctx,4.38,'#ede4ce');
 for(const [id,,,loops] of site.paths)polygons([loops],pathLevel(id)>.3?'#ecddc4':'#ebddc4');
 ctx.save();ctx.strokeStyle='#d1cbb8';ctx.lineWidth=4.1;
 ctx.beginPath();ctx.moveTo(...site.link[0]);ctx.lineTo(...site.link[1]);ctx.stroke();ctx.restore();
 ctx.save();ctx.strokeStyle='#485359';ctx.lineWidth=.63;
 for(const line of site.fences){
  ctx.beginPath();ctx.moveTo(...line[0]);
  for(const q of line.slice(1))ctx.lineTo(...q);
  ctx.stroke()
 }
 ctx.restore()
}
function pathLevel(){return .298}
// The two irregular corners northwest of the basketball courts are table tennis areas.

let resting=null;
const places=new Map();
function setupBanks(){
 const add=(name,x,y,a,d,el,offset,az=0)=>{db.push([name,x,y,1,d]);places.set(name,{x,y,a,d,el,offset,az})};
 for(const [name,p] of savedShots.places)add(name,p.x,p.y,p.a,p.d,p.el,p.offset,p.az);
 Object.assign(schoolShots,savedShots.schoolShots);
 site.seats=savedShots.seats;
 initHalls();lakeBirds(add);
 add('人工湖游艇',480,157,-1.57,18,.32,0);
 add('湖畔猫咪',480,157,-1.57,18,.15,0);add('花江钓鱼',602,724,.4,22,.28,0);
 $('sit').onclick=toggleRest;
 for(const [id,name] of [['bank','相思湖长椅'],['gate','清苑岗亭'],['grade','清苑台阶'],['acad','文科楼湖畔']]){
  $(id).onclick=()=>{go(name);$('detail').hidden=true}
 }
 window.siteCheck=()=>({resting:!!resting,near:closestSeat()?.[0],cars:life.actors.filter(a=>a.car).length,people:life.actors.filter(a=>!a.car).length,wood:life.wood.count,visible:life.body.count,mirror:life.hasReflection,steps:site.rise,teaching:clickable.filter(o=>o.name.includes('教学楼')).length})
}
function blockSite(x,y,a,w,d){
 for(let i=-w/2;i<=w/2+.01;i+=.16)for(let j=-d/2;j<=d/2+.01;j+=.16){
  const [u,v]=fromSite(x,y,a,i,j);
  navMap[Math.floor(2432-2*v)*4864+Math.floor(2432+2*u)]=0
 }
}
function siteView(name,snap){
 if(name==='校园摆渡站')showShuttle();
 const {x,y,a,d,el,az}=places.get(name);
 if(name==='濛苑岗亭'){
  const [u,v]=fromSite(x,y,a,-1.6,0);
  move(u,v,1.86,15.7,-a,.155,snap);return
 }
 move(x,y,name.includes('湖畔')?7:name.endsWith('岗亭')?1.86:name.endsWith('台阶')?1.29:.86,d,-a+az,el,snap)
}
function siteTravel(name){
 if(challenges.active&&['校园摆渡站','骑行邀约','共享停车区'].includes(name)){
  const p=places.get(name);return locate(p.x,p.y,p.a)
 }
 if(!challenges.active&&animalTravel74(name))return true;
 if(mobilityTravel(name))return true;
 const {x,y,a,offset}=places.get(name);
 if(name.startsWith('一二教连廊')&&name.endsWith('层')){
  if(riding)toggleVehicle();refreshHud();applyLanding(x,y,a);
  ground=linkFloor=skyBase()+(name.endsWith('二层')?4.52:8.49);return true
 }
 const [u,v]=fromSite(x,y,a,name==='清苑台阶'?1.7:0,offset);
 if(name.endsWith('入口')||name==='思援湖亭'){
  if(riding)toggleVehicle();
  if(legal(x,y,.32)){applyLanding(x,y,a);return true}
 }
 if(name==='清苑台阶'||name.endsWith('岗亭')){
  const [x0,y0]=fromSite(x,y,a,name==='清苑台阶'?1.7:1.03,offset);
  if(legal(x0,y0,.5)){applyLanding(x0,y0,a);return true}
 }
 if(name.endsWith('长椅')){
  if(riding)toggleVehicle();refreshHud();applyLanding(u,v,a);pitch=.23;return true
 }
 return locate(u,v,a)
}
function closestSeat(){
 if(!playing)return;
 if(hall)return hall.dining?diningSeat():undefined;
 return site.seats.find(([,x,y])=>Math.hypot(px-x,py-y)<2.85)
}
function toggleRest(){if(shore74.wet||elevated76())return;clearGear76();if(driving)return;
 if(aboard||race)return;
 if(fallen||!playing||atlas.open||air>.01)return;
 if(resting){
  const {x,y,a,look}=resting;resting=null;
  if(hall?.dining){px=x;py=y;yaw=a;orbit=look;ground=hall.level;resetMotion()}
  else applyLanding(x,y,a);
  refreshHud();return
 }
 const seat=closestSeat();if(!seat)return;
 if(riding){announce('先按 E 下车，再坐下');return}
 const [,x,y,a]=seat;
 resting={x:px,y:py,a:yaw,look:orbit};resetAction();speed=0;run=false;orbit=.52;
 if(hall?.dining){px=x;py=y;yaw=a;ground=hall.level;return}
 [px,py]=fromSite(x,y,a,0,.084);ground=(seat[0]==='草坪'||seat[0]==='科技楼树下'?.112:.269)+contour(x,y);yaw=a;pitch=first?.044:.119
}
function sitFrame(){
 const btn=$('sit'),near=resting||closestSeat();
 const text=resting?'起身  R':riding?'下车后可坐':'坐下休息  R';if(btn.hidden===!!near)btn.hidden=!near;if(btn.textContent!==text)btn.textContent=text;
 if(!resting)return;
 if(Math.abs(stick.y)>.16||Math.abs(stick.x)>.16||keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight)toggleRest()
}


function springTrees(...args){return springTreesImpl({climate,study,batch,objects,world,proxyPart,put,finishBankBatch,contour,origin,part},...args)}


// The two terrain layers share metre-based texture coordinates. The navigation
// raster and ground triangles are read-only; blades never change collision.
function setupLawns(meadow){
 if(meadow){
  meadow.wrapS=meadow.wrapT=T.RepeatWrapping;
  meadow.colorSpace=T.SRGBColorSpace;meadow.anisotropy=4
 }
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d');
 let seed=871019;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 ctx.fillStyle='#777';ctx.fillRect(0,0,512,512);
 for(let i=0;i<45000;i++){
  const x=rand()*512,y=rand()*512,a=rand()*Math.PI*2,d=3+rand()*11;
  const u=Math.cos(a),v=Math.sin(a),w=.55+rand()*1.05,c=45+rand()*165|0;
  ctx.fillStyle='rgb('+c+','+c+','+c+')';
  for(const X of [x,x<15?x+512:x-512]){
   if(X< -15)continue;
   for(const Y of [y,y<15?y+512:y-512]){
    if(Y< -15)continue;
    ctx.beginPath();ctx.moveTo(X-v*w,Y+u*w);ctx.lineTo(X+u*d,Y+v*d);
    ctx.lineTo(X+v*w,Y-u*w);ctx.fill()
   }
  }
 }
 const fibre=new T.CanvasTexture(canvas);
 fibre.wrapS=fibre.wrapT=T.RepeatWrapping;fibre.anisotropy=4;
 tuneSurfaceMap(fibre,false);tuneSurfaceMap(meadow,true);
 // Red records the banks, green the small cultivated lawns, blue the tree bases.
 const zones=document.createElement('canvas');zones.width=zones.height=2176;
 const g=zones.getContext('2d');g.fillStyle='black';g.fillRect(0,0,2176,2176);
 g.setTransform(1,0,0,-1,1088,1088);g.lineJoin='round';
 for(const [loop] of navData.water){
  g.beginPath();g.moveTo(...loop[0]);for(const p of loop)g.lineTo(...p);g.closePath();
  g.fillStyle='#ff0000';g.fill();
  for(const [w,col] of [[44,'#300000'],[30,'#800000'],[17,'#dd0000'],[10,'#ff0000']]){
   g.lineWidth=w;g.strokeStyle=col;g.stroke()
  }
 }
 g.globalCompositeOperation='lighter';
 for(const [x,y] of navData.trunks){
  g.fillStyle='#000040';g.beginPath();g.arc(x,y,2.85,0,6.29);g.fill();
  g.fillStyle='#00009a';g.beginPath();g.arc(x,y,1.26,0,6.29);g.fill()
 }
 for(const [loop] of navData.build){
  g.strokeStyle='#007000';g.lineWidth=37;g.beginPath();g.moveTo(...loop[0]);
  for(const p of loop)g.lineTo(...p);g.closePath();g.stroke()
 }

 const zoneTex=new T.CanvasTexture(zones);
 const groundZones=g.getImageData(0,0,2176,2176).data,soil87=faceStore87();
 const bins=new Map(),tileKey=(x,z)=>Math.floor(x/8)*4096+Math.floor(z/8);
 const grounds=['山体与校园绿地','校内景观','图书馆 · 双侧连续草坡','思进湖 · 深灰跑道与草岸','思进湖 · 西南浅滩小岛','场景细节.178'];
 for(const name of grounds){
  const o=objects[name],orig=o.material,fresh=orig.clone(),pos=o.geometry.attributes.position,p=pos.array,c=o.geometry.attributes.color.array,ix=o.geometry.index?.array;
  const kind=new Uint8Array(p.length/3),total=ix?ix.length:pos.count;
  for(let k=0;k<total;k+=3){
   const ia=ix?ix[k]:k,ib=ix?ix[k+1]:k+1,ic=ix?ix[k+2]:k+2,ca=ia*4,cb=ib*4,cc=ic*4;
   const green=(c[ca+1]+c[cb+1]+c[cc+1])>(c[ca]+c[cb]+c[cc])*1.07&&(c[ca+1]+c[cb+1]+c[cc+1])>(c[ca+2]+c[cb+2]+c[cc+2])*1.25&&(c[ca+1]+c[cb+1]+c[cc+1])>72;
   const type=green?(name==='山体与校园绿地'?1:c[ca]>122?3:2):0;
   if(type)kind[ia]=kind[ib]=kind[ic]=type;
  }
  o.geometry.setAttribute('lawnKind',new T.BufferAttribute(kind,1));
  fresh.customProgramCacheKey=()=>'huajiang-meadow-99';
  fresh.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{grassTint:climate.grass,grassNoise:{value:study.noise},grassFibre:{value:fibre},zones:{value:zoneTex},meadowMap:{value:meadow||fibre}});
   s.vertexShader='attribute float lawnKind; varying vec3 turf;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nturf=vec3(position.xz,lawnKind);');
   s.fragmentShader='varying vec3 turf; uniform vec3 grassTint;uniform sampler2D grassNoise,grassFibre,zones,meadowMap;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    if(turf.z<.5){
     float fleck=texture2D(grassNoise,turf.xy*.13).r;
     float grit=texture2D(grassFibre,turf.xy*.42).r;
     diffuseColor.rgb*=.84+fleck*.19+grit*.13;
     roughnessFactor=.86+fleck*.12;
    }
    if(turf.z>.5){
     vec2 p=turf.xy;
     vec2 uv=vec2(p.x,-p.y)/2176.+.5;
     vec3 zone=texture2D(zones,uv,2.25).rgb;
     float bank=smoothstep(.04,.82,zone.r);
     float managed=max(step(2.5,turf.z),smoothstep(.08,.55,zone.g));
     vec2 warp=texture2D(grassNoise,p/13200.).rr+vec2(0.,texture2D(grassNoise,p/9500.+.15).r);
     vec2 q=p+warp*3.2;
     float broad=texture2D(grassNoise,q/6800.).r;
     float grassPatch=texture2D(grassNoise,q/1440.).r;
     float tuft=texture2D(grassNoise,p/201.).r;
     float grain=texture2D(grassNoise,p/21.).r;
     float leaf=texture2D(grassFibre,p/3.35).r-.50;
     float bits=texture2D(grassFibre,mat2(.8,.6,-.6,.8)*p/1.44).r-.50;
     float lightness=smoothstep(.14,.87,.53*broad+.29*grassPatch+.18*tuft);
     vec3 base=mix(vec3(.112,.265,.050),vec3(.383,.539,.118),lightness);
     base=mix(base,mix(vec3(.112,.247,.063),vec3(.322,.475,.142),lightness),managed*.87);
     base=mix(base,mix(vec3(.070,.227,.061),vec3(.343,.541,.096),lightness),bank);
     // World-space grass stays continuous across cells, even above the blade LOD.
     vec3 turfA=texture2D(meadowMap,p/11.2).rgb;
     vec3 turfB=texture2D(meadowMap,mat2(.8,.6,-.6,.8)*p/25.4).rgb;
     vec3 sod=mix(turfA,turfB,.31);
     float detail=.22*(tuft-.5)+.23*(grain-.5)+.64*leaf+.52*bits;
     vec3 field=mix(base,sod*vec3(1.16,1.21,1.37),${meadow?'.68':'0.'});
     diffuseColor.rgb=field*grassTint*(1.+detail+.21*(grassPatch-.5))*(1.-zone.b*.53);
     roughnessFactor=.97;
     normal=normalize(normal+vec3(dFdx(detail),dFdy(detail),0.)*.27);
    }
   `)
  };
  // Turf is a surface material in both lighting modes.
  o.material=fresh
 }
 const {indexGround,soil}=createSoilIndex(objects,grounds,soil87,bins,tileKey);
 indexGround();
 study.reindexGround=indexGround;
 site.soil=soil;
 return function plantAfterGrade(){
 const slope=[0,0];
 // Use a separate offscreen buffer for verges. Keep sidewalks, aprons and water margins clear.
 const mask=document.createElement('canvas');mask.width=mask.height=2176;
 const m=mask.getContext('2d');m.setTransform(1,0,0,-1,1088,1088);m.lineJoin='round';
 for(const [rings,w] of [[navData.main,6.6],[navData.sub,2.3],[navData.walk,1],[navData.water,4.55],[navData.courts,1.4],[navData.build,10.5]]){
  m.lineWidth=w;
  for(const loops of rings){
   m.beginPath();for(const loop of loops){m.moveTo(...loop[0]);for(const p of loop)m.lineTo(...p);m.closePath()}
   m.fill('evenodd');m.stroke()
  }
 }
 for(const [,x,y,a] of site.gates){
  m.save();m.translate(x,y);m.rotate(-a);m.fillRect(-8.6,-7.6,13.6,11);m.restore()
 }
 for(const [,x,y] of site.seats){m.beginPath();m.arc(x,y,1.24,0,6.29);m.fill()}
 m.save();m.translate(-122.92,851.25);m.rotate(-incline);m.fillRect(-4,-8,8,16);m.restore();
 const maskData=m.getImageData(0,0,2176,2176).data;
 // Low shrubs share a leaf atlas with the trees. Partition into patches so
 // the renderer can cull distant foliage without rebuilding it on each frame.
 const beds=new Map(),shape=new T.DodecahedronGeometry(1,0);
 const shrubMat=new T.MeshStandardMaterial();
 const palettes=[[0x587c33,0x496f32,0x73933a],[0x407344,0x46672f,0x58873b],[0x879a37,0x748d3c,0x809b46]];
 function clearTurf(x,y){
  if(Math.abs(x)>1085||Math.abs(y)>1085||pixel(x,y)!==153)return false;
  const k=(Math.floor(1088-y)*2176+Math.floor(x+1088))*4;
  return !maskData[k+3]
 }
 for(const [x,y] of navData.trunks){
  if(rand()>.36||(x>73&&x<198&&y>548&&y<601)||(x>342&&x<467&&y> -424&&y< -273))continue;
  const a=rand()*6.283,d=1.65+rand()*2.18,u=x+Math.sin(a)*d,v=y+Math.cos(a)*d;
  if(!clearTurf(u,v))continue;
  const group=[],palette=palettes[Math.floor(rand()*3)],angle=rand()*6.283;
  for(let j=-3;j<=3;j++){
   const X=u+.62*j*Math.cos(angle)+(rand()-.5)*.64,Y=v+.62*j*Math.sin(angle)+(rand()-.5)*.64;
   if(!clearTurf(X,Y)||!clearTurf(X+1,Y)||!clearTurf(X-1,Y)||!clearTurf(X,Y-1)||!clearTurf(X,Y+1))continue;
   const ground=soil(X,-Y);if(ground===undefined)continue;
   const w=.54+.37*rand(),h=(.32+.35*rand())*(1-.086*Math.abs(j));
   group.push([X,ground+h*.56,-Y,w,h,palette[Math.floor(rand()*3)]])
  }
  if(group.length<3)continue;
  const key=Math.floor(u/150)*128+Math.floor(v/150);
  if(!beds.has(key))beds.set(key,[]);
  beds.get(key).push(...group)
 }
 // Trimmed shrubs framing the pavilion staircase, below the eaves.
 const hedge=[];
 for(const s of [-1,1]){
  for(let j=0;j<10;j++){
   const a=.53+j*.248;
   hedge.push([-20+4.11*Math.cos(a),.63,-241+s*4.1*Math.sin(a),.64,.52,j%2?0x476c37:0x597839])
  }
  for(let j=0;j<4;j++){
   const x=-16.35+.44*j,z=-241+s*(2.44+.44*Math.sin(j));
   hedge.push([x,.69,z,.77,.74,0x466625],[x,1.15,z,.56,.53,0x627e36]);
   if(j===1)hedge.push([x,1.69,z,.46,.46,0x708836])
  }
 }
 beds.set('pavilion',hedge);
 site.shrubs=0;
 for(const bed of beds.values()){
  const mesh=batch(shape,bed.length,shrubMat),points=[],tint=[],roll=[];
  for(const [x,y,z,w,h,col] of bed){
   proxyPart.position.set(x,y,z);proxyPart.rotation.set(0,rand()*6.28,0);
   proxyPart.scale.set(w,h,w);put(mesh,col);
   const color=new T.Color(col);
   for(let i=0;i<30;i++){
    const a=rand()*6.283,t=rand()*1.34-.34,r=w*Math.sqrt(1-t*t)*.948,b=.76+.5*rand()+.5*t;
    points.push(x+Math.sin(a)*r,y+h*t,z+Math.cos(a)*r);
    tint.push(color.r*b,color.g*b,color.b*b,.36+.23*rand());roll.push(rand()*6.283)
   }
  }
  site.shrubs+=mesh.count;finishBankBatch(mesh,true);
  const leaves=new T.BufferGeometry();
  for(const [name,values,n] of [['position',points,3],['tint',tint,4],['roll',roll,1]])leaves.setAttribute(name,new T.Float32BufferAttribute(values,n));
  const patch=new T.Points(leaves,leafMaterial);patch.renderOrder=2;foliage.add(patch)
 }
 const positions=[],colors=[];
 for(let i=0;i<20;i++){
  const a=rand()*6.283,s=Math.sin(a),c=Math.cos(a),radius=.159*rand(),x=radius*c,z=radius*s;
  const h=.068+.093*rand(),lean=.018+.06*rand(),w=.008+.009*rand(),shade=.72+.32*rand();
  positions.push(x-w*s,0,z+w*c,x+w*s,0,z-w*c,x+c*lean,h,z+s*lean);
  colors.push(.41,.52,.26,.41,.52,.26,1.45*shade,1.21*shade,.87*shade)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const normals=new Float32Array(positions.length);for(let i=1;i<normals.length;i+=3)normals[i]=1;
 geo.setAttribute('normal',new T.BufferAttribute(normals,3));
 const grassMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 climate.tufts=grassMat;grassMat.onBeforeCompile=s=>{
  s.uniforms.elapsed=life.clock;
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n if(!gl_FrontFacing)normal=-normal;');
  s.vertexShader='uniform float elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 root=instanceMatrix[3].xyz;
    float d=length(root-cameraPosition);
    float breeze=sin(elapsed*1.72+root.x*.76+root.z*.48)+.4*sin(elapsed*3.4+root.z*1.33);
    transformed.x+=breeze*position.y*.13;
    transformed.y*=1.-smoothstep(11.,17.,d);
  `)
 };
 const grass=batch(geo,14400,grassMat);
 const chunks=new Map();
 let prevX,prevZ;
 study.turf=grass;
 study.growGrass=()=>{
  const {x,y,z}=cam.position;
  const activeTurf=!hall&&!indoor&&y<22&&plants.visible&&(playing||controls.getDistance()<32);
  if(grass.visible!==activeTurf)lastEye.set(1e9,1e9,1e9);
  grass.visible=activeTurf;
  if(!grass.visible||Math.hypot(prevX-x,prevZ-z)<1.85)return;
  if(!navMap)makeMap();
  grass.count=0;prevX=x;prevZ=z;
  const spacing=.35,cell=12;
  const ix=Math.floor(x/(spacing*cell)),iz=Math.floor(z/(spacing*cell));
  const active=new Set();
  for(let cz=iz-5;cz<=iz+5;cz++)for(let cx=ix-5;cx<=ix+5;cx++){
   if((cz-iz)**2+(cx-ix)**2>31)continue;
   const key=cx*4096+cz;active.add(key);
   const cached=chunks.get(key);
   if(cached){
    if(grass.count+cached.count>grass.instanceMatrix.count)break;
    grass.instanceMatrix.array.set(cached.matrix,grass.count*16);
    if(cached.count)grass.instanceColor.array.set(cached.color,grass.count*3);
    grass.count+=cached.count;continue
   }
   const begin=grass.count;
   for(let j=cz*cell;j<(cz+1)*cell;j++)for(let i=cx*cell;i<(cx+1)*cell;i++){
   seed=(Math.imul(i,73856093)^Math.imul(j,19349663))>>>0;
   const X=(i+rand())*spacing,Z=(j+rand())*spacing;
   if(Math.abs(X)>1086||Math.abs(Z)>1086)continue;
   const k=(Math.floor(Z+1088)*2176+Math.floor(X+1088))*4;
   if(maskData[k+3]||pixel(X,-Z)!==153||pixel(X+.32,-Z)!==153||pixel(X-.32,-Z)!==153||pixel(X,-Z+.32)!==153||pixel(X,-Z-.32)!==153)continue;
   const h=soil(X,Z,true,slope);if(h===undefined||slope[0]**2+slope[1]**2>.64)continue;
   if(drainTiles33.get(drainTile33(X,-Z))?.some(q=>q.lines.every(f=>f(X,-Z)>=-.24)))continue;
   const lush=groundZones[k]/255,trim=groundZones[k+1]/255;
   const size=(.64+.62*rand())*(.93+lush*.56-trim*.22);
   proxyPart.position.set(X,h-.008,Z);proxyPart.rotation.set(0,rand()*6.28,0);
   proxyPart.scale.set(1.16,size,1.16);
   put(grass,[0x83ad47,0x92b34b,0x76a449,0xa9bc4c,0x659642][Math.floor(rand()*5)]);
   const m=grass.instanceMatrix.array,at=(grass.count-1)*16;
   m[at+1]=slope[0]*m[at]+slope[1]*m[at+2];
   m[at+9]=slope[0]*m[at+8]+slope[1]*m[at+10];
   }
   chunks.set(key,{count:grass.count-begin,matrix:grass.instanceMatrix.array.slice(begin*16,grass.count*16),
    color:grass.instanceColor?.array.slice(begin*3,grass.count*3)})
  }
  for(const k of chunks.keys())if(!active.has(k))chunks.delete(k);
  upload(grass)
 }
 }
}


function riverMap(ctx,width,color){
 ctx.save();ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineJoin='round';ctx.lineCap='round';
 for(const q of site.river){
  ctx.beginPath();ctx.moveTo(...q[0]);for(const p of q)ctx.lineTo(...p);ctx.stroke()
 }
 ctx.restore()
}
function bankCanopies(){
 site.bankTrees=[];
 for(const [i,[x,y]] of [...site.riverTrees,...site.outerTrees].entries()){
  const w=3.32+.46*Math.sin(i*62),h=2.78+.31*Math.cos(i*38),top=5.76+.32*Math.sin(i*75);
  const [r,g,b]=[[79,127,55],[68,120,54],[100,145,58],[77,139,67]][i%4];
  navData.canopies.push([x,top,-y,w,h,r,g,b,0]);
  site.bankTrees.push([x,y,top,w,h,(r<<16)+(g<<8)+b]);
  navData.trunks.push([x,y])
 }
 navData.trunks.push(...site.willows)
}
function finishBankBatch(m,trees=false){
 upload(m);m.computeBoundingSphere();m.frustumCulled=true;m.castShadow=true;
 if(trees)objects['行道树 · 湖岸 · 山林'].add(m)
}
function stoneSurface(mode){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d'),fine=mode==='trail';
 g.fillStyle=fine?'#b8987e':mode==='river'?'#ab9e8b':'#9a978f';g.fillRect(0,0,512,512);
 if(!fine){
  const n=mode==='river'?4:8,size=512/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   g.fillStyle=(mode==='river'?['#d8c9b5','#d5c6b0','#daccb7']:['#ccc8bc','#d4cfc3','#c8c6bd'])[(i*5+j*j+3*j)%3];
   g.fillRect(i*size,j*size,size-(n===4?4:1.4),size-(n===4?4:1.4))
  }
 }
 // Hairline fractures, aggregate and abraded edges on paving slabs.
 for(let j=0;j<56;j++){
  const x=(j*97.38)%512,y=(j*j*47.89)%512;
  g.beginPath();g.moveTo(x,y);g.lineWidth=.45+j%3*.22;
  g.strokeStyle='rgba(75,62,51,.22)';
  for(let k=1;k<=7;k++)g.lineTo(x+Math.sin(j+k)*3+1.7*k,y+2.4*k+Math.cos(k+j));
  g.stroke()
 }
 const im=g.getImageData(0,0,512,512);
 let seed=53;
 for(let i=0;i<im.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const t=(seed/4294967296-.5)*(fine?66:40)-Math.max(0,Math.sin(i*.00161)*Math.cos(i*.02454)-.52)*8;
  for(let j=0;j<3;j++)im.data[i+j]+=t
 }
 g.putImageData(im,0,0);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
 const mat=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.027,side:T.DoubleSide,roughness:.985});
 mat.onBeforeCompile=s=>{
  s.uniforms.weatherLight=climate.sky;s.uniforms.mottle={value:study.noise};
  s.fragmentShader='uniform vec4 weatherLight;uniform sampler2D mottle;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float stain=texture2D(mottle,vMapUv*.0034).r;
   float wet=weatherLight.w*(.95-.47*stain);
   diffuseColor.rgb*=(.903+.17*stain)*(1.-.41*wet);
   roughnessFactor=mix(.99,.21,wet);`)
 };
 return mat
}
function pavementMesh(pos,uv,idx,mat,name){
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
 geo.computeVertexNormals();
 const m=new T.Mesh(geo,mat);m.receiveShadow=true;m.name=name;scene.add(m)
}
// Surface and kerb share the same contours. The tops follow the terrain at
// short intervals, with 15 cm of exposed kerb above each type of carriageway.
const dropped=site.kerbCuts;
function pavementTop(x,y,h){
 for(const [a,b] of dropped){
  const d=Math.hypot(x-a,y-b);if(d<13)return h-.129*clamp((13-d)/2.6,0,1)
 }
 return h
}

// Layered, drooping sprays on arched forked limbs, with clear space at walking height.
function willowTrees(){
 let seed=6187;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const c=document.createElement('canvas');c.width=384;c.height=768;
 const g=c.getContext('2d');
 for(let k=0;k<24;k++){
  const x=24+rand()*338,y=480+rand()*266;
  g.strokeStyle='#847e43';g.lineWidth=1.7;g.beginPath();
  for(let j=0;j<y;j+=6){
   const v=191+(x-191)*Math.pow(Math.min(1,j/200),.65)+Math.sin(j*.018+k)*9;
   g.lineTo(v,j);
   if(j<16||rand()<.29)continue;
   g.save();g.translate(v,j);g.rotate((rand()-.5)*1.54);
   g.fillStyle=['#c0d886','#97bb58','#daeb9d','#7ca84e'][k%4];
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(7,13,1,29);g.quadraticCurveTo(-5,12,0,0);g.fill();g.restore()
  }
  g.stroke()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const wood=batch(new T.CylinderGeometry(.64,1,1,8),3000);
 const mat=new T.MeshStandardMaterial({map,alphaTest:.32,side:T.DoubleSide,emissive:0x102406});
 mat.onBeforeCompile=s=>{
  s.uniforms.time=life.clock;
  s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=.11*(1.-uv.y)*sin(time*1.4+instanceMatrix[3].x*.7+instanceMatrix[3].z);')
 };
 const hanging=batch(new T.PlaneGeometry(1,1,1,4),4600,mat);
 for(const [x,y] of site.willows){
  blockSite(x,y,0,.54,.54);
  const h=contour(x,y),at=(r,a,z)=>new V(x+r*Math.cos(a),h+z,-y+r*Math.sin(a));
  const base=at(.09,x,1.17),fork=at(.31,x,2.68);
  limb(wood,at(0,0,0),base,.32,0xe3dfc9);limb(wood,base,fork,.254,0x624d3b);
  for(let i=0;i<9;i++){
   const a=i*2.4+x,w=2.4+rand()*1.48,z=5.1+rand()*1.96;
   const bend=at(w*.52,a+.14,z-.61);
   limb(wood,fork,bend,.148,0x64513c);
   for(const s of [-1,1]){
    const tip=at(w,a+s*.22,z);
    limb(wood,bend,tip,.085,0x65523a);
    for(let k=0;k<4;k++){
     const p=bend.clone().lerp(tip,.21+k*.3);
     const height=1.63+rand()*1.74+(k===3?.54:0);
     proxyPart.position.copy(p);proxyPart.position.y-=height*.5-.22;
     proxyPart.rotation.set(.09,rand()*6.28,.07);proxyPart.scale.set(1.3+rand()*.88,height,1);
     put(hanging,[0xa6c36e,0x96b866,0xc8da82,0x8cbd75][(i+k)%4])
    }
   }
  }
 }
 finishBankBatch(wood,true);finishBankBatch(hanging,true)
}

// East entrance material study. Flags come from the original GLB palette in linear RGB.
const study={enabled:true,mode:0,materials:[],env:null,reflection:null,changed:true,glassOK:{value:0},eyeSize:{value:new T.Vector2()},sun:sunshine.clone()};
const finishKinds=[
 '678590 55727e 567383 3c5a6b 485c6e 496474 7093a4 7593a0 91b6c0 4d6066 90a7ad',
 '858d8e 868b89 969fa5 858e93 909597 838b91 969d9f',
 'd6d6cf c2c5c2 bfc3c3 b4b4ad edeae2 cad4d4 e5e1d9 b6babb e9e6dd d6d0c6 d9d3c9',
 '9f9f99 cac6bc d9d7cf d1cabe d8d6ca c5c6c3 969d9f bcb6a9 b6b2ae',
 '293f51 d7dedd b6c0be a3afaf c1ccc9 d5dad8 172933 adbab7 cbd6d4 eef4f2 464c4a',
 'fffcdf','437442 407441 70974f 589445 437e41 3c8549 568b3f 4e923e 649940'
];
function tagSurfaces(geometry,forecourt){
 const match=new Map(),a=geometry.attributes.color.array;
 for(let j=0;j<finishKinds.length;j++)for(const hex of finishKinds[j].split(' ')){
  if(hex.length!==6)continue;
  const rgb=hex.match(/../g).map(p=>parseInt(p,16)/255).map(v=>Math.round(255*(v<.04045?v/12.92:((v+.055)/1.055)**2.4)));
  const key=(rgb[0]<<16)|(rgb[1]<<8)|rgb[2];
  if(!match.has(key)||forecourt)match.set(key,j+1)
 }
 const flags=new Float32Array(a.length/4);
 for(let i=0;i<flags.length;i++)flags[i]=match.get((a[i*4]<<16)|(a[i*4+1]<<8)|a[i*4+2])||0;
 geometry.setAttribute('finish',new T.BufferAttribute(flags,1))
}
function noiseTexture(){
 let seed=67163;
 const data=Uint8Array.from({length:512*512},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>24});
 const tex=new T.DataTexture(data,512,512,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
 return tex
}
const libraryFrag=`
 varying vec3 wLib; varying float finishID;
 uniform sampler2D libNoise,mirrorImage;
 uniform samplerCube plaza;
 uniform vec2 eyeSize;
 uniform float glassOK;uniform vec4 windowLight;
 float speck(vec2 p){return texture2D(libNoise,p/512.).r-.5;}
 float randBrick(vec2 id){return fract(52.982*fract(dot(id,vec2(.06711056,.00583715))));}
 float masonry(vec2 uv,out float seam,out float grainColor){
   vec2 tile=uv/vec2(.258,.078);
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 cell=(.5-abs(fract(tile)-.5))*vec2(.258,.078);
   float d=min(cell.x,cell.y);
   float blur=max(.0008,fwidth(d)*.8);
   seam=1.-smoothstep(.0025-blur,.0045+blur,d);
   grainColor=randBrick(floor(tile))-.5;
   return .0036*smoothstep(.001,.007,d)+.0006*grainColor;
 }
 vec3 mappedNormal(vec3 N,float H,vec3 P){
   vec3 a=dFdx(P),b=dFdy(P);
   vec3 u=cross(b,N),v=cross(N,a);
   float det=dot(a,u);
   return normalize(N-sign(det)*(dFdx(H)*u+dFdy(H)*v)/max(abs(det),.0000001));
 }
`;
function facadeStudy(base){
 const m=base.clone();m.customProgramCacheKey=()=> 'east-finish-v1';
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{windowLight:climate.sky,libNoise:{value:study.noise},mirrorImage:study.glassSampler,plaza:{value:study.env.texture},eyeSize:study.eyeSize,glassOK:study.glassOK});
  s.vertexShader='varying vec3 wLib;varying float finishID;attribute float finish;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwLib=position;finishID=finish;');
  s.fragmentShader=libraryFrag+s.fragmentShader.replace('#include <normal_fragment_maps>',`
  #include <normal_fragment_maps>
  int kind=int(finishID+.5);
  vec3 Nw=inverseTransformDirection(normal,viewMatrix);
  vec3 pw=wLib;
  vec2 uv=abs(Nw.x)>abs(Nw.z)?pw.zy:pw.xy;
  if(abs(Nw.y)>.72)uv=pw.xz;
  float seam=0.,hgt=0.,varn=0.;
  float coarse=speck(uv*2.3), grit=speck(uv*66.),fine=speck(uv*412.);
  if(kind==2){
   diffuseColor.rgb=vec3(.203,.224,.241);
   roughnessFactor=.88;
  }else if(kind==3||kind==4){
   diffuseColor.rgb=mix(diffuseColor.rgb,kind==4?vec3(.36,.372,.38):vec3(.48,.51,.535),.66);
   roughnessFactor=kind==4?.76:.81;
  }else if(kind==5){
   roughnessFactor=.32;metalnessFactor=.52;
  }

  `).replace('#include <opaque_fragment>',`
  if(kind==1){
   vec3 Vw=normalize(cameraPosition-pw);
   float facing=abs(dot(Vw,Nw));
   float F=.28+.69*pow(1.-facing,3.);
   vec3 dir=reflect(-Vw,Nw);
   vec2 wobble=vec2(.00063*sin(pw.z*4.2),.0012*cos(pw.y*2.68+pw.z));
   vec3 reflected=textureCube(plaza,dir+vec3(0.,wobble)).rgb;
   bool entrance=pw.x>266.35 && abs(pw.z+175.)<9.2 && abs(Nw.x)>.9 && pw.y<13.1;
   if(entrance && glassOK>.5){
    vec2 mUV=gl_FragCoord.xy/eyeSize;
    reflected=texture2D(mirrorImage,vec2(1.-mUV.x,mUV.y)+wobble).rgb;
    F+=.12;
   }
   float bands=smoothstep(.18,.213,fract(pw.y*.245));
   float blind=.5+.5*sin(uv.x*34.);
   vec3 room=mix(vec3(.011,.026,.039),vec3(.077,.12,.134),bands*(.47+.27*blind));
   float pane=randBrick(floor(uv/vec2(1.52,2.13)));
   if(pane>.77)room+=vec3(.067,.046,.018)*bands;
   outgoingLight=room*.61+reflected*vec3(.72,.89,.99)*(F+.09*pane)+outgoingLight*.064;
   outgoingLight*=.22+.78*windowLight.x;
   outgoingLight+=vec3(.44,.247,.094)*step(.62,randBrick(floor(wLib.zy/vec2(4.,3.8))))*pow(1.-windowLight.x,3.);
  }
  if(kind==6)outgoingLight+=vec3(.85,.76,.55);
  if(kind==7)outgoingLight*=.86+.55*grit+.52*speck(uv*15.);
  #include <opaque_fragment>
  `);
 };
 return m
}
function goldStudy(sign){
 const m=new T.MeshStandardMaterial({color:0xffca62,metalness:.89,roughness:.245,envMap:study.polished,envMapIntensity:1.38,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 metalP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmetalP=position;');
  s.fragmentShader='varying vec3 metalP;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   float yy=metalP.y,zz=metalP.z;
   float curve=sin(yy*1.37+zz*.42)*.046+.014*sin(yy*7.76+zz*.54);
   normal=normalize(normal+mat3(viewMatrix)*vec3(0.,curve,.028*sin(zz*2.11+yy*.73)));
   `).replace('#include <opaque_fragment>',`
    float fac=abs(dot(normal,normalize(vViewPosition)));
    outgoingLight+=vec3(.37,.21,.045)*smoothstep(.73,1.,fac);
    outgoingLight*=1.+.038*sin(metalP.y*295.);
    #include <opaque_fragment>
   `);
 };
 // A narrow chamfer along the raised glyph edges catches raking light.
 const p=sign.geometry.attributes.position,idx=sign.geometry.index.array,v=[];
 for(let i=0;i<idx.length-5;i+=3){
  const k=idx[i];
  if(idx[i+1]!==k+1||idx[i+2]!==k+2||idx[i+3]!==k||idx[i+5]!==k+3||p.getX(k)-p.getX(k+1)<.1)continue;
  const a=new V().fromBufferAttribute(p,k),b=new V().fromBufferAttribute(p,k+3);
  const w=a.y>8.1?.019:.007,dir=b.clone().sub(a).normalize(),off=new V(0,-dir.z,dir.y).multiplyScalar(w);
  for(let s of [-1,1]){
   let c=a.clone().addScaledVector(off,s),d=b.clone().addScaledVector(off,s);
   c.x+=w;d.x+=w;
   v.push(...a.toArray(),...b.toArray(),...c.toArray(),...c.toArray(),...b.toArray(),...d.toArray());
  }
  i+=3
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();
 const edge=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xffe19a,metalness:.72,roughness:.19,envMap:study.polished,envMapIntensity:1.93,side:T.DoubleSide}));
 study.detail.add(edge);
 return m
}
function lighting(){
 const h=study.hemi;
 if(study.enabled){
  applyClimate();
 }else{
  sunshine.copy(study.sun);light.color.setHex(0xfff1d9);light.intensity=2.51;h.intensity=1.79;h.color.setHex(0xe4f4ff);h.groundColor.setHex(0xe2dbcb)
 }
 sunTile='';dirty=true;r.shadowMap.needsUpdate=true;
}
async function initStudy(){
 study.hemi=scene.children.find(o=>o.isHemisphereLight);
 study.noise=noiseTexture();study.detail=new T.Group();scene.add(study.detail);
 study.sign=objects['图书馆 · 金色馆名'];study.lib=objects['图书馆'];
 study.reflection=new T.WebGLRenderTarget(900,600);
 study.glassSampler={value:study.reflection.texture};
 study.cam=new T.PerspectiveCamera();
 study.env=new T.WebGLCubeRenderTarget(192,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 lighting();
 const cc=new T.CubeCamera(.25,2400,study.env);
 cc.position.set(269.2,9.5,-175);
 const old=study.lib.visible;
 study.lib.visible=study.sign.visible=false;
 const shadows=r.shadowMap.enabled;r.shadowMap.enabled=false;
 // Capture sky, ground and the nearby facades only. Keep the live planar mirror.
 const capture=[objects['山体与校园绿地'],objects['花江与湖泊'],objects['信通楼']].filter(Boolean);
 for(const o of capture)o.layers.enable(6);
 for(const eye of cc.children)eye.layers.set(6);
 try{cc.update(r,scene)}finally{for(const o of capture)o.layers.disable(6)}
 r.shadowMap.enabled=shadows;study.lib.visible=study.sign.visible=old;
 const pmrem=new T.PMREMGenerator(r);
 study.polished=pmrem.fromCubemap(study.env.texture).texture;pmrem.dispose();
 for(const o of [study.lib,objects['图书馆东门 · 石铺前庭与斜灯'],study.sign]){
  const orig=o.material;
  if(o!==study.sign)tagSurfaces(o.geometry,o!==study.lib);
  const fresh=o===study.sign?goldStudy(o):facadeStudy(orig);
  study.materials.push({o,orig,fresh});o.material=fresh
 }

 trimPath31();setupLake();traffic();campusSurfaces();
 life.wood=batch(new T.CylinderGeometry(.54,1,1,6),16500);
 life.wood.castShadow=false;
 setupBanks();study.plantAfterGrade=setupLawns(await meadow99);finishCampus();
 await loadingPhase('正在连接道路与人行道…');
 await loadingPhase('正在检查通行区域…');initContact();prepareWalkDetail();
 $('compare').onclick=()=>{
  watchdog.arm('光影切换',toggleLighting);
  toggleLighting()
 };
 toggleLighting=()=>{
  study.enabled=!study.enabled;
  for(const {o,orig,fresh} of study.materials)o.material=study.enabled?fresh:orig;
  study.detail.visible=study.enabled;
  $('compare').textContent=study.enabled?'基础光影':'写实光影';
  $('compare').setAttribute('aria-pressed',String(!study.enabled));
  lighting()
 };
 setupClimate();
 const shots={libFront:[],libGlass:[266.56,171.4,3.75,13.1,1.31,-.057],libGold:[267.6,175,10.38,17,1.16,-.18],libWall:[266,186.18,4.94,9.78,1.99,-.034],libCourt:[],libRiver:[],libLake:[270,175,6,192,1.58,-.017],libRoad:[34,459,3.15,34,.922,.005]};
 for(const [id,shot] of Object.entries(shots))$(id).onclick=()=>{
  go(({libCourt:'图书馆一楼',libRiver:'花江桥',libLake:'相思湖',libRoad:'食堂路口'})[id]||'图书馆');$('detail').hidden=true;
  if(shot.length)move(...shot)
 };
}
function renderStudy(local){
 const pos=cam.position;
 r.getDrawingBufferSize(study.eyeSize.value);
 const now=performance.now(),dt=Math.min(.16,(now-life.last)/1000);
 life.last=now;life.clock.value+=dt;life.swim?.(dt);
 updateWalkDetail();
 for(const m of life.batches)m.visible=true;
 const elapsed=playing&&motionDelta?motionDelta:dt;
 updateParking();
 if(!race)animateTraffic(elapsed);else nearbyCars.length=nearbyStudents.length=0;
 if(race)for(const m of life.batches)m.visible=false;
 if(!civilianState)transitStep(playing&&atlas.open?0:elapsed);
 study.glassOK.value=0;
 renderLake();
 life.valid.value=0;
 if(!playing&&local&&pos.x>266.72&&pos.x<345&&Math.abs(pos.z+175)<61&&pos.y<44){
  const rt=study.reflection,mirror=study.cam;
  r.getDrawingBufferSize(study.eyeSize.value);
  const scl=Math.min(.62,1080/study.eyeSize.value.x);
  rt.setSize(Math.ceil(study.eyeSize.value.x*scl),Math.ceil(study.eyeSize.value.y*scl));
  mirror.copy(cam);mirror.position.x=2*266.49-pos.x;
  const dir=cam.getWorldDirection(new V());dir.x*=-1;
  mirror.lookAt(mirror.position.clone().add(dir));
  const hidden=[study.lib,study.sign,study.detail];
  hidden.forEach(o=>o.visible=false);
  r.clippingPlanes=[new T.Plane(new V(1,0,0),-266.48)];
  const pending=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;
  // The plaza uses the same shader as the facade. Never sample the active target.
  study.glassSampler.value=null;
  try{r.setRenderTarget(rt);r.render(scene,mirror)}
  finally{
   r.setRenderTarget(null);study.glassSampler.value=rt.texture;
   r.shadowMap.needsUpdate=pending;r.clippingPlanes=[];
   hidden.forEach(o=>o.visible=true)
  }
  study.glassOK.value=1
 }
 life.valid.value=life.hasReflection?1:0;
 renderFinal()
}

// 1K CC0 scans: polyhaven.com/a/plastered_wall_02, concrete_wall_007 and clay_roof_tiles_02.
// Samples use the source map's metre scale. Separate colour, GL normal and ARM channels.
let finishMaps;
async function loadFinishes(){
 const loader=new T.TextureLoader();
 finishMaps=await Promise.all(["./web/textures/buildings/plastered_wall_02_diff.jpg", "./web/textures/buildings/plastered_wall_02_nor_gl.jpg", "./web/textures/buildings/plastered_wall_02_arm.jpg", "./web/textures/buildings/concrete_wall_007_diff.jpg", "./web/textures/buildings/concrete_wall_007_nor_gl.jpg", "./web/textures/buildings/concrete_wall_007_arm.jpg", "./web/textures/buildings/clay_roof_tiles_02_diff.jpg", "./web/textures/buildings/clay_roof_tiles_02_nor_gl.jpg", "./web/textures/buildings/clay_roof_tiles_02_arm.jpg"].map(async (s,i)=>{
  const t=await loader.loadAsync(s+'?v=87');
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  if(i%3===0)t.colorSpace=T.SRGBColorSpace;
  return t
 }))
}
// Tileable mineral render: packed normal XY, paint value, and roughness.
// Gaussian kernels wrap at both edges. No UV grid or directional noise.
let renderPaint64;
function limePaint64(){
 if(renderPaint64)return renderPaint64;
 const n=512,mask=n-1,N=n*n,pixels=new Uint8Array(N*4);
 let seed=170021;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const h=new Float32Array(N),tone=new Float32Array(N),tmp=new Float32Array(N),field=new Float32Array(N);
 function blur(a,b,r,stride){
  const d=1/(2*r+1);
  for(let l=0;l<n;l++){
   const start=stride===1?n*l:l;
   let sum=0;
   for(let k=-r;k<=r;k++)sum+=a[start+(k&mask)*stride];
   for(let j=0;j<n;j++){
    b[start+j*stride]=sum*d;
    sum+=a[start+((j+r+1)&mask)*stride]-a[start+((j-r)&mask)*stride]
   }
  }
 }
 for(const [r,rise,tint] of [[0,.13,.061],[1,.18,.04],[3,.16,.036],[8,.17,.029],[21,.14,.024],[43,.12,.018]]){
  for(let i=0;i<N;i++)field[i]=rand()-.5;
  if(r)for(let j=0;j<3;j++){blur(field,tmp,r,1);blur(tmp,field,r,n)}
  for(let i=0;i<N;i++){
   const q=field[i]*(1+3.6*r);h[i]+=q*rise;tone[i]+=q*tint
  }
 }
 for(let j=0;j<3200;j++){
  const x=rand()*n,y=rand()*n,r=.4+1.8*rand()**4;
  for(let u=Math.floor(x-r);u<=x+r;u++)for(let v=Math.floor(y-r);v<=y+r;v++){
   const k=(v&mask)*n+(u&mask),d=Math.max(0,1-((x-u)**2+(y-v)**2)/(r*r));
   h[k]-=.33*d;tone[k]-=.125*d
  }
 }
 const byte=a=>Math.max(0,Math.min(255,Math.round(255*a)));
 for(let i=0;i<N;i++){
  const row=i&~mask,dx=h[row+((i-1)&mask)]-h[row+((i+1)&mask)],dy=h[(i-n+N)%N]-h[(i+n)%N];
  pixels[4*i]=byte(.5+.62*dx);pixels[4*i+1]=byte(.5+.62*dy);
  pixels[4*i+2]=byte(.5+tone[i]);pixels[4*i+3]=byte(.938-.42*tone[i]+(rand()-.5)*.07)
 }
 const tex=new T.DataTexture(pixels,n,n);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
 return renderPaint64=tex
}
import {scarMap,scarsGLSL} from './features/Battle/solo/scars.js?v=1f5402b38f08';
const battleWear={value:0};
function scanned(m,mode='wall'){
 const previous=m.onBeforeCompile,cache=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>cache+'-scan-'+mode;
 m.onBeforeCompile=(s,r)=>{
  previous.call(m,s,r);
  s.uniforms.mineralPaint={value:limePaint64()};s.uniforms.battleWear=battleWear;
  const defs='varying vec3 surfaceP;uniform sampler2D mineralPaint;uniform float battleWear;\n';
  if(mode!=='stone'){
   s.uniforms.scarAtlas={value:scarMap()};
   const panes=mode==='library'?'kind==1':mode==='campus'?'pane>.5':'false';
   s.fragmentShader='uniform sampler2D scarAtlas;\n'+s.fragmentShader.replace('#include <opaque_fragment>',scarsGLSL.replace('IS_GLASS',panes))
  }
  s.vertexShader='varying vec3 surfaceP;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 modelP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      modelP=instanceMatrix*modelP;
    #endif
    surfaceP=(modelMatrix*modelP).xyz;
    #include <project_vertex>
  `);
  const skip=mode==='library'?'kind==1||kind==5||kind==6||kind==7':mode==='campus'?'pane>.5':'false';
  const roof=mode==='roof'?'true':'abs(worldN.y)>.58 && surfaceP.y>4. && paint.b>paint.r*1.18 && paint.b>.1';
  s.fragmentShader=defs+s.fragmentShader.replace('#include <lights_physical_fragment>',`
    if(!(${skip})){
     vec3 worldN=normalize(inverseTransformDirection(normal,viewMatrix));
     vec3 axis=abs(worldN);
     if(axis.y<.65){
      // Metric planar projection. The two mineral paint scales break up
      // repetition while preserving the painted plaster's original hue.
      vec3 tangent=axis.x>axis.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
      vec2 wall=vec2(dot(surfaceP,tangent),surfaceP.y);
      mat2 spin=mat2(.8,.6,-.6,.8);
      vec4 grit=texture2D(mineralPaint,wall*.63);
      vec4 base=texture2D(mineralPaint,spin*wall*.204+vec2(.41,.67));
      float relief=clamp((grit.b-.5)*1.42+(base.b-.5)*.68,-.21,.12);
      diffuseColor.rgb*=.87+relief;
      if(battleWear>.5){
       float stain=texture2D(mineralPaint,wall*vec2(.27,.043)).b;
       float chip=1.-smoothstep(.405,.438,base.b*.56+grit.b*.19+stain*.25);
       float streak=1.-smoothstep(.39,.505,stain);
       float fissure=1.-smoothstep(.0006,.004,abs(base.b-.471));
       float nearBase=1.-smoothstep(.4,3.7,surfaceP.y);
       diffuseColor.rgb*=1.-.19*streak-.17*nearBase-.32*fissure*streak;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.142,.11)*(.4+grit.b),chip*.68);
       }
      vec2 bump=(grit.rg*2.-1.)+((base.rg*2.-1.)*spin)*.45;
      vec3 micro=tangent*bump.x+vec3(0.,bump.y,0.);
      normal=normalize(normal+mat3(viewMatrix)*(micro-worldN*dot(worldN,micro)));
      roughnessFactor=clamp(mix(grit.a,base.a,.24)+.025*battleWear,.88,.995);
      metalnessFactor=0.;
     }
    }
    #include <lights_physical_fragment>
  `)
 }
 m.needsUpdate=true;return m
}
function finishCampus(){
 // Cast from back faces of the opaque shells. Even flat-shaded materials
 // need real vertex normals when the sun offsets shadow receivers.
 const finishes=new Set(),buildings=new Set(clickable);
 const extras=/后街上层|水泥明渠|沿街楼宇|岗亭|门卫|凉亭|主席台|大门|车棚|看台|门楼|外墙|楼体|建筑主体|值班楼| · 立面|门厅阴影墙面|窗下墙|入口与幕墙|商业街附楼|二层外廊/;
 function apply(o,m,mode){
  if(!m?.isMeshStandardMaterial||m.map||finishes.has(m))return;
  finishes.add(m);
  if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals();
  m.shadowSide=T.BackSide;alignFacadeShadow(m);
  if(!m.customProgramCacheKey().includes('-scan-'))scanned(m,mode);
 }
 for(const o of world.children){
  if(!o.isMesh)continue;
  const pane=!!o.geometry.attributes.paneID;
  if(!pane&&!buildings.has(o)&&!extras.test(o.name))continue;
  apply(o,o.material,o===study.lib?'library':pane?'campus':'wall')
 }
 // Basic lighting restores the original material without the pane shader.
 for(const {o,orig} of study.materials)if(buildings.has(o)||o.geometry.attributes.paneID)apply(o,orig,'wall');

}

// Perimeter edges are clockwise in map coordinates. Local +Z faces the street.
const schoolShots={
 '第十三教学楼':[47,-89,10.6,78,-.54,.105],
 '第十四教学楼':[86,-134,11,78,-.37,.124],
 '第一教学楼':[167,401,11.1,80,-.22,.132],
 '第二教学楼':[268,455,11.8,58,-.66,.12],
 '一二教全景':[211,432,9,217,-.19,.586],
 '教学区航拍':[258,27,1,636,-.098,.37],
 '文科楼拱廊':[...fromSite(-3.489,132.202,1.74886,-18,1.48),1.95,10,2.964,.004],
 '智慧谷全景':[-792,-744,11,313,-.672,.53],
 '人工智能学院':[-852,-818,10.9,66,-.35,.071],
 '光电工程学院':[-766,-716,13,72,-1.86,.17],
 '电子工程与自动化学院':[-733,-653,8,47,Math.PI,.046],
 '图书馆西侧':[198,161,11,175,-1.06,.144]
};
function schoolView(n,snap){
 if(n==='十七教')n='第十七教学楼';
 let key=schoolShots[n]?n:Object.keys(schoolShots).find(k=>n.includes(k));
 const q=schoolShots[key];if(!q)return false;
 if(key==='商业街'){
  // Keep the entrance framed from the same side of the road on narrow screens.
  const t=clamp((1.48-cam.aspect)/.81,0,1);
  move(q[0],q[1],mix(q[2],5.94,t),mix(q[3],26.71,t),q[4],mix(q[5],-.124,t),snap);
  return true
 }
 const [x,y,h,d,a,b]=q;move(x,y,h,d*Math.max(1,1.36/cam.aspect),a,b,snap);return true
}

let linkFloor=0;
const linkAngle=.911,skyBase=()=>.5*(contour(167.3,416)+contour(266,456.9));
function onLink(x,y){
 const [u,v]=relative(x,y,222.48,438.03,linkAngle);
 return Math.abs(u)<1.31&&Math.abs(v)<4.77
}
Object.assign(schoolShots,{
 '一二教连廊':[222.48,438.03,6,19,.66,.29],
 '一二教连廊二层':[222.48,438.03,6.15,5,-linkAngle,.013],
 '一二教连廊三层':[222.48,438.03,10.14,5,-linkAngle,.013],
 '第五教学楼':[101,251,11,51,1.73,.048],
 '第六教学楼':[76,213,11,50,1.68,.048],
 '第十七教学楼':[218,-215,10,65,1.97,.165],
 '会议中心':[341,-96,10,61,-1.28,.162],
 '活动中心塔楼面':[-88,460,10.84,66,-.292,.126],
 '活动中心正面':[-114,486,10.35,65,3.04,-.094],
 '文科楼南侧':[4,85,10,100,-.68,.158],
 '怡园餐厅正面':[64,514.3,7.7,36,.012,.014],
 '食堂楼梯':[54.26,528,3.88,11,.1,.049],
 '相思湖花亭':[376,174,1.8,92,2.77,.215],
 '湖心岛与曲桥':[-70,182,3,116,-1.49,.33],
 '慧谷楼群':[-220,371,7,195,-.98,.469]
});
function cafeStep(x,y){
 const u=Math.abs(x-64);
 if(u>5.51&&u<11.26&&y>514&&y<558){
  const d=clamp(y-520,0,22.8);
  const count=y>542.83||u<8.7||u>10.78?0:Math.min(22,Math.ceil(d/.38))+Math.max(0,Math.min(22,Math.ceil((d-11.4)/.38)));
  return contour(62.8,529.3)+.44+count*.175
 }
}

// Signed distance from the banks in half-metre texels. Use the same field
// for local grass, water colour and the walker's ground height.
let bankPixels;
const bankW=1800,bankH=2392;
function bankAt(x,y){
 const u=2*(x+200),v=2*(y+785);
 if(!bankPixels||u<0||v<0||u>=bankW-1||v>=bankH-1)return 50;
 const i=Math.floor(u),j=Math.floor(v),p=i+j*bankW;
 return (mix(mix(bankPixels[p],bankPixels[p+1],u-i),mix(bankPixels[p+bankW],bankPixels[p+bankW+1],u-i),v-j)-128)/9
}
function grassyBank(d){
 return (.238+.052*T.MathUtils.smoothstep(d,0,1.65))*(1-T.MathUtils.smoothstep(d,9.2,13.5))
}
function trailHeight(x,y){
 const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;
 const A=contour(X,Y),B=contour(X+1,Y),C=contour(X,Y+1),D=contour(X+1,Y+1);
 return pathLevel()+A*(1-Math.max(u,v))+Math.min(u,v)*D+(u>v?(u-v)*B:(v-u)*C)
}
function shapeBanks(){
 const c=document.createElement('canvas');c.width=bankW;c.height=bankH;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,bankW,bankH);
 ctx.setTransform(2,0,0,2,400,1570);ctx.lineJoin='round';
 ctx.beginPath();
 for(const [i] of site.paths)for(const ring of navData.water[i]){
  ctx.moveTo(...ring[0]);for(const p of ring.slice(1))ctx.lineTo(...p);ctx.closePath()
 }
 ctx.fillStyle='black';ctx.fill('evenodd');
 const mask=ctx.getImageData(0,0,bankW,bankH).data;
 for(let i=28;i>0;i--){
  const k=(i-.5)*4.5;
  ctx.lineWidth=i;ctx.strokeStyle='rgb('+k+',0,0)';ctx.stroke()
 }
 const strokes=ctx.getImageData(0,0,bankW,bankH).data;
 bankPixels=new Uint8Array(bankW*bankH);
 for(let i=0;i<bankPixels.length;i++){
  const inside=mask[i*4]<128,d=strokes[i*4];
  bankPixels[i]=inside?(d?128-d:0):Math.min(255,128+d)
 }
 const tex=new T.DataTexture(bankPixels,bankW,bankH,T.RedFormat);
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;site.depthMap=tex;
}
function bankGrass(vertices,colors,indices){
 // Add a narrow contoured turf skirt, feathered back into the original terrain.
 for(let j=2;j<bankH-2;j+=2)for(let i=2;i<bankW-2;i+=2){
  const k=j*bankW+i;
  if(bankPixels[k]<112||bankPixels[k]===255)continue;
  const x=i/2-200,y=j/2-785;
  for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
   const d=bankAt(x+u,y+v),h=d<0?.238+.19*d:grassyBank(d);
   indices.push(vertices.length/3);vertices.push(x+u,h+contour(x+u,y+v),-y-v);
   colors.push(108,162,60,255)
  }
 }
}

// Frames share anatomical pivots. Each sleeve and leg has a shaped cross section.
function dressJoints(limbs,body,dummy,cloth,blue,pants,skin,navy){
 const shape=(m,profile)=>{
  m.geometry=new T.LatheGeometry(profile.map(([h,r])=>new T.Vector2(r,h-.5)),16);
  m.scale.set(1,1,1)
 };
 for(const leg of limbs){
  const {s,u,l,thigh,shin,hand,foot}=leg;
  shape(thigh,[[-.11,.01],[-.06,.083],[.09,.102],[.37,.098],[.72,.079],[.96,.074],[1.08,.054],[1.12,0]]);
  shape(shin,[[-.12,0],[-.07,.059],[.05,.072],[.32,.077],[.63,.061],[.87,.055],[.94,.062],[.99,.059],[1,0]]);
  shape(u,[[-.2,.002],[-.12,.071],[.1,.085],[.53,.082],[.86,.071],[.96,.074],[1.03,.066],[1.05,0]]);
  shape(l,[[-.13,0],[-.04,.052],[.17,.061],[.58,.053],[.85,.042],[.94,.048],[1.03,.042],[1.05,0]]);
  leg.shoulder=piece(body,'ball',cloth,0,0,0,.163,.17,.17);
  leg.elbow=piece(body,'ball',blue,0,0,0,.123,.121,.121);
  leg.hip=piece(dummy,'ball',pants,0,0,0,.19,.179,.192);
  leg.knee=piece(dummy,'ball',pants,0,0,0,.146,.148,.145);
  piece(foot,'tube',navy,0,.024,0,.105,.107,.102);
  piece(foot,'ball',cloth,0,-.049,-.126,.132,.071,.135);
  piece(foot,'box',blue,.063*s,-.043,-.05,.014,.018,.099,0,-.19);
  leg.thumb=piece(body,'ball',skin,0,0,0,.039,.069,.042);
  hand.scale.set(.084,.128,.088);
  piece(l,'tube',navy,0,.41,0,.099,.079,.098);
  piece(u,'tube',blue,0,.427,0,.151,.059,.151);
  piece(shin,'tube',navy,0,.447,0,.126,.061,.126)
 }
 piece(body,'ball',pants,0,.006,0,.397,.173,.283);
 piece(body,'ball',cloth,0,.36,-.012,.448,.302,.29)
}
function poseLink(m,a,b){
 const delta=b.clone().sub(a);
 m.position.lerpVectors(a,b,.5);
 m.scale.y=delta.length();
 m.quaternion.setFromUnitVectors(upAxis,delta.normalize())
}
// One cycle is measured from heel strike to the next strike of the same foot.
function footCycle(phase,run,amount){
 const stance=.51-.246*run,reach=(.388+.093*run)*amount;
 const cycle=((phase/(Math.PI*2))%1+1)%1;
 let z,heel,angle;
 if(cycle<stance){
  const f=cycle/stance;
  z=(2*f-1)*reach;
  angle=.185*Math.max(0,1-f*5)**2-.31*Math.max(0,(f-.75)*4)**2;
  heel=0
 }else{
  const f=(cycle-stance)/(1-stance),arc=Math.sin(Math.PI*f);
  z=reach*(1-2*f*f*(3-2*f)+(.16+.47*run)*Math.sin(2*Math.PI*f)*arc);
  heel=arc**2*(.117+.258*run)*(1+.44*Math.cos(Math.PI*f));
  angle=-.31+.495*f-.49*arc*(.46+run)
 }
 angle*=amount;
 return {z,y:.1+amount*heel+Math.max(0,.07*Math.sin(angle),-.19*Math.sin(angle))+.099*(Math.cos(angle)-1),angle}
}
function solveLeg(a,b,length,side){
 const delta=b.clone().sub(a);
 const flex=new V(0,-delta.z,delta.y).normalize();
 return a.clone().lerp(b,.5).addScaledVector(flex,Math.sqrt(Math.max(.0009,length*length-.25*delta.lengthSq()))).add(new V(side*.006,0,0))
}

// Freestanding topiary. Only one set of letter meshes is used, so the
// lettering naturally reads in reverse from the back of the lawn.
function campusBadge(){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const g=c.getContext('2d');g.translate(512,512);
 const blue='#18548c';
 g.fillStyle='#faf9ef';g.fillRect(-512,-512,1024,1024);
 g.strokeStyle=g.fillStyle=blue;
 for(const r of [291,441]){g.lineWidth=13;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
 function arcText(str,size,start,end,r,flip){
  g.font='bold '+size+'px '+(flip?'Arial':'KaiTi');g.textAlign='center';g.textBaseline='middle';
  [...str].forEach((ch,j)=>{
   const a=mix(start,end,j/(str.length-1));g.save();g.rotate(a);g.translate(0,-r);if(flip)g.rotate(Math.PI);
   g.fillText(ch,0,0,flip?25:92);g.restore()
  })
 }
 arcText('桂林电子科技大学',80,-1.31,1.31,367,false);
 arcText('GUILIN UNIVERSITY OF ELECTRONIC TECHNOLOGY',37,4.67,1.61,366,true);
 g.save();g.rotate(.68);g.beginPath();g.ellipse(0,5,121,253,0,0,Math.PI*2);g.fill();g.restore();
 g.save();g.globalCompositeOperation='source-over';g.fillStyle='#faf9ef';
 for(const y of [-22,31,84,137])g.fillRect(-210,y,420,16);
 g.rotate(-.76);g.lineWidth=13;g.beginPath();g.ellipse(-22,-5,92,244,0,.49,5.19);g.stroke();g.restore();
 g.beginPath();g.arc(18,-172,16,0,6.29);g.fill();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex
}

// Coordinates for the three roof groups follow the long axes of the mapped footprints.

// Static geometry is binned once, in 8 m cells. Movement only tests the
// triangles and vertical faces within reach of the player.
const collisionTiles=new Map();
function collisionKey(x,y){return Math.floor(x/8)*4096+Math.floor(y/8)}
function binSurface(x,y,X,Y,category,face){
 for(let i=Math.floor(x/8);i<=Math.floor(X/8);i++)for(let j=Math.floor(y/8);j<=Math.floor(Y/8);j++){
  const key=i*4096+j;
  if(!collisionTiles.has(key))collisionTiles.set(key,{paving:[],walls:[],decks:[],ramps:[]});
  (collisionTiles.get(key)[category]??=[]).push(face)
 }
}
function indexSurfaces(o,wall,category='paving',upwardOnly=false,plane){
 const p=o.geometry.attributes.position.array,idx=o.geometry.index?.array;
 const end=idx?idx.length:p.length/3;
 for(let k=0;k<end;k+=3){
  const i=3*(idx?idx[k]:k),j=3*(idx?idx[k+1]:k+1),l=3*(idx?idx[k+2]:k+2);
  const h=p[i+1],H=p[j+1],K=p[l+1],lo=Math.min(h,H,K),hi=Math.max(h,H,K);
  if(plane!=null&&(Math.abs(lo-plane)>.002||Math.abs(hi-plane)>.002))continue;
  if(lo>9||hi<0||wall&&hi-lo<.46)continue;
  const x=p[i],y=-p[i+2],u=p[j]-x,v=-p[j+2]-y,s=p[l]-x,t=-p[l+2]-y,det=u*t-v*s;
  const x0=x+Math.min(0,u,s),x1=x+Math.max(0,u,s),y0=y+Math.min(0,v,t),y1=y+Math.max(0,v,t);
  if(wall){
   if(Math.abs(det)>.001)continue;
   const a=u*u+v*v,b=s*s+t*t,c=(u-s)**2+(v-t)**2;
   const line=a>=b&&a>=c?[x,y,u,v,a]:b>=c?[x,y,s,t,b]:[x+u,y+v,s-u,t-v,c];
   if(line[4]>.002)binSurface(x0-.65,y0-.65,x1+.65,y1+.65,'walls',[...line,lo,hi])
  }else if(Math.abs(det)>.00001&&hi-lo<4&&(!upwardOnly||det>.00001)){
   binSurface(x0,y0,x1,y1,category,category==='paving'
    ?paving87.insert(x,y,h,p[j],-p[j+2],H,p[l],-p[l+2],K)
    :[x,y,u,v,s,t,1/det,h,H-h,K-h])
  }
 }
}
function initContact(){
 for(const o of clickable)indexSurfaces(o,true);
 for(const o of world.children){
  const wing=Eleven.mainWing.test(o.name),annex=Eleven.annex.test(o.name),gallery=Eleven.gallery.test(o.name);
  if(o.name.startsWith('后街商铺 ')||gallery||annex)indexSurfaces(o,true);
  // Ray height comes from the exact slab triangles, not the underlying lawn.
  if(wing||gallery||annex)indexSurfaces(o,false,'decks',true,Eleven.lobby)
 }
 for(const o of [...world.children,...scene.children]){
  if(o.isMesh&&!o.isInstancedMesh&&/道路与人行道|人行道与路缘石|加宽人行道|正德广场与中心轴线|紫荆路 · 步道与路灯|环湖步道|花江步道|图书馆 · 双侧连续草坡|思进湖 · 深灰跑道与草岸|思进湖 · 西南浅滩小岛/.test(o.name))indexSurfaces(o,false)
 }
 indexDecks();indexBridgeDecks();initChat()
}
function supportedHeight(x,y){
 const deck=shoreSupport(x,y);
 if(deck!==undefined)return deck;
 const start=siteHeight(x,y);
 if(thresholdHeight(x,y)!==undefined||cafeStep(x,y)!==undefined||arcadeLevel(x,y)!==undefined||pixel(x,y)===230)return start;
 // A visible lawn triangle is the true contact surface, even when it sits a
 // little below the coarse height raster. Paving and market slabs still win
 // when they are above it.
 const lawn=site.soil?.(x,-y,false);
 const grassSurface=pixel(x,y)===153&&lawn!==undefined;
 let h=grassSurface?lawn:Math.max(lawn??start,marketHeight(x,y)??-1);
 const bin=collisionTiles.get(collisionKey(x,y));
 if(bin)for(const id of bin.paving){
  const top=pavingTop87(id,x,y,0);
  if(top<h+1.35&&(!grassSurface||top>h+.45))h=Math.max(h,top)
 }
 return h
}
function trunkObstacle(x,y,r){
 if(!trunkBins){
  trunkBins=new Map();
  for(const [tx,ty] of navData.trunks){
   const k=Math.floor(tx/4)*4096+Math.floor(ty/4),a=trunkBins.get(k);if(a)a.push([tx,ty]);else trunkBins.set(k,[[tx,ty]])
  }
 }
 const cx=Math.floor(x/4),cy=Math.floor(y/4),rr=(r+.16)**2;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const a=trunkBins.get((cx+i)*4096+cy+j);if(!a)continue;
  for(const [tx,ty] of a)if((x-tx)**2+(y-ty)**2<rr)return true
 }
 return false
}
function clearBody(x,y,h,radius,clearance=0){
 const e=entry89(x,y);
 if(e&&!riding&&e.t<=1.2&&radius<=.38)return e.t< -1.19||Math.abs(e.u)<e.d.width-.66;
 const onBridge=deckHeight(x,y)!==undefined;
 const onStreet=y>884&&y<1020&&Math.abs(x)<105&&deckHeight(x,y)!==undefined;
  // Real entrance steps override the coarse navigation raster before walls.
  // Without this check the raster cell outside a facade rejects the player one
  // step before the door, even though the stair tread is physically present.
  const onThreshold=thresholdHeight(x,y)!==undefined;
 if(onBridge&&riding){
  for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])if(deckHeight(x+a*(radius+.12),y+b*(radius+.12))===undefined&&!pixel(x+a*radius,y+b*radius))return false
 }
 // Flower pavilion slabs extend beyond the original shoreline mask.
 if(x>352&&x<376&&y>151&&y<207&&deckHeight(x,y)!==undefined){
  for(const [a,b,r] of flowerPads){
   if((x-a)**2+(y-b)**2>(1.28*r)**2)continue;
   for(let j=0;j<6;j++){
    const t=j*Math.PI/3;
    if((x-a-.18*r*Math.cos(t))**2+(y-b-.18*r*Math.sin(t))**2<(radius+.106)**2)return false
   }
   return true
  }
 }
 if(x>81&&x<83&&Math.abs(y-588.86)<5.4){
  const k=clamp(Math.floor((y-588.86-Math.sign(y-588.86)*.18)/1.04),-5,4);
  if(air<.41&&(x-82)**2+(y-588.86-(k+.5)*1.04-Math.sign(k+.5)*.18)**2<(radius+.164)**2)return false
 }
 if(inMonument(x,y,radius)||trunkObstacle(x,y,radius))return false;
 if(civilianState&&radius<=.46&&opening(x,y,h+air,radius))return true;
 const tile=collisionTiles.get(collisionKey(x,y));
 // A real paving triangle is a solid floor even when the half-metre navigation
 // raster misses its edge. This removes one-cell air walls along sidewalks,
 // plazas and road margins without permitting movement over water or lawns.
 let onPaving=false;
 if(tile)for(const id of tile.paving){
  if(Math.abs(pavingTop87(id,x,y,.0001)-h)<.14){onPaving=true;break}
 }
 if(!onPaving&&tile?.floor33)for(const f of tile.floor33){
  const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];
  if(a<-.0001||b<-.0001||a+b>1.0001)continue;
  if(Math.abs(f[7]+a*f[8]+b*f[9]-h)<.14){onPaving=true;break}
 }
 if(!riding&&tread76(x,y,h))return true;
 if(!onStreet&&!onBridge&&!onThreshold&&!onPaving&&!openGround76(x,y,h))return false;
 // Tolerate a one-cell seam in the raster, but still block solid walls and water.
 const ix=Math.floor(x*2),iy=Math.floor(y*2),reach=Math.ceil(radius*2);
 let blocked=0;
 const onBank=riding&&(Number.isFinite(site.soil?.(x,-y,true))||basin74(x,y)&&Number.isFinite(bankTop74(x,y)))&&!water74(x,y);
 if(riding&&!onBank)for(let i=ix-reach;i<=ix+reach;i++)for(let j=iy-reach;j<=iy+reach;j++){
  const dx=Math.max(0,Math.abs(x-i*.5-.25)-.25),dy=Math.max(0,Math.abs(y-j*.5-.25)-.25);
  if(riding&&!onStreet&&!onBridge&&!onThreshold&&!onPaving&&dx*dx+dy*dy<radius*radius&&!pixel(i*.5+.25,j*.5+.25)&&++blocked>=3)return false
 }
 for(const door of entries){
  if(Math.abs(x-door.x)>3||Math.abs(y-door.y)>3)continue;
  const [u,t]=relative(x,y,door.x,door.y,door.a);
  if(t<-.7||t>1.74+radius||Math.abs(u)>1.6)continue;
  if(Math.abs(u)<1.15-radius)return !riding&&h+air+1.48<door.level+2.82
 }
 if(tile)for(const [X,Y,u,v,len,lo,hi] of tile.walls){
  if(lo>=h+air+1.48||hi<h+air+(riding?.24:.36))continue;
  if(clearance&&lo<=h+.06&&hi<=h+clearance&&hi-lo<=clearance+.15)continue;
  const dx=x-X,dy=y-Y,k=clamp((dx*u+dy*v)/len,0,1);
  if((dx-k*u)**2+(dy-k*v)**2<radius*radius)return false
 }
 return true
}
function canMoveTo(x,y){
 if(challenges.solo&&!hall&&(challenges.solo.cover.blocked(x,y)||residenceAt(x,y)))return false;
 if(kit76.roof)return !collision76(new V(px,ground+air,-py),x-px,py-y,.19);if(obstacle32(x,y))return false;
 if(hall&&(!hall.eleven||hall.floor>1||hall.track||hall.structure.supports(x,y,1)))return indoorSpace(x,y);
 if(!riding&&!driving&&!linkFloor&&!aboard&&!shore74.wet&&(doorAtDining(x,y)||residenceAt(x,y)))return true;
 if(linkFloor)return onLink(x,y);
 const crossing=cross74(x,y);if(crossing!==undefined)return crossing;
 const h=supportedHeight(x,y);
 if(parkedContact(x,y,riding?.42:.293))return false;
 const rise=h-ground;
 const allowance=riding?(pedalling?.72:.79):air+.58;
 if(riding&&water74(x,y))return false;
 if((riding?Math.abs(rise)>allowance:rise>allowance&&!portal76(x,y)&&!tread76(x,y,h))||!clearBody(x,y,h,riding?.41:.31,riding?.39:0))return false;
 if(riding){
  const d=.53*Math.sign(speed);
  const X=x+d*Math.sin(yaw),Y=y+d*Math.cos(yaw),z=supportedHeight(X,Y);
  if(!Number.isFinite(z)||water74(X,Y)||Math.abs(z-h)>allowance+.21||!clearBody(X,Y,z,.215,.39))return false
 }
 if(riding&&!pedalling)return !trafficContact(x,y,h,yaw,.29,.68);
 return !vehicleContact(x,y,h)&&!studentContact(x,y,h)
}

// Match actual mesh heights even where the half-metre map rounds a bridge cap
// onto the bank. Keep water blocked outside the exact triangles.
const flowerPads=[[368.3,172,5.49],[359.6,157.36,4.24],[358.2,201,4.12]];
function indexDecks(){
 for(const [name,top] of [['思援湖 · 四处桥头顺坡',-1],['北门 · B区明渠平桥',-2],['后街 · 商业街步道',-2],['后街 · 院落广场',-2],['后街 · 北门广场与主巷',-2],['迎宾桥 · 思援桥 · 花江桥',.76],['图书馆东门 · 水景广场与相思湖花亭',.55]]){
  const g=objects[name].geometry,p=g.attributes.position,ix=g.index.array;
  for(let j=0;j<ix.length;j+=3){
   const i=ix[j],k=ix[j+1],l=ix[j+2],x=p.getX(i),y=-p.getZ(i),h=p.getY(i);
   if(top===.76&&!(x<0&&y>180&&y<235))continue;
   if(top===.55&&(x<350||x>377||y<150||y>209))continue;
   if(top===.55&&Math.abs(h-contour(x,y)-top)>.002)continue;
   if(top===.76&&(h<.72||h>1.08))continue;
   if(top===-2&&h<1.5)continue;
   const u=p.getX(k)-x,v=-p.getZ(k)-y,s=p.getX(l)-x,t=-p.getZ(l)-y,det=u*t-v*s;
   if(det<.00001&&(top===-1||top===-2)||Math.abs(det)<.00001)continue;
   binSurface(x+Math.min(0,u,s)-.05,y+Math.min(0,v,t)-.05,x+Math.max(0,u,s)+.05,y+Math.max(0,v,t)+.05,'decks',[x,y,u,v,s,t,1/det,h,p.getY(k)-h,p.getY(l)-h])
  }
 }

}
// Bridges and elevated walkways use their real upward-facing mesh triangles as
// collision decks. The older hand-built table only registered one corner of
// 思援桥, so 东湖横桥（十九教旁）、迎宾桥接坡、正德路过街等地点虽有可见桥面，
// 却没有可站立的高度。向上法线筛选可排除栏杆、侧壁和桥底。
function registerHuajiangBridge(){
 const o=objects['花江桥 · 主拱与两侧引桥'];
 if(!o)return;
 const g=o.geometry,{position:p,color:c}=g.attributes,idx=g.index.array;
 const sides=new Map(),vertices=[],faces=[];
 const point=i=>[p.getX(i),-p.getZ(i),p.getY(i)];
 const key=v=>v.map(n=>Math.round(n*1000)).join('/');
 function edge(a,b,depth){
  const u=key(a),v=key(b),id=u<v?u+'|'+v:v+'|'+u;
  if(sides.has(id))sides.delete(id);else sides.set(id,[a,b,depth])
 }
 for(let i=0;i<idx.length;i+=3){
  const k=idx[i]*c.itemSize,red=c.array[k],green=c.array[k+1];
  const walk=red===194&&green===184;
  if(!walk&&!(red===60&&green===69))continue;
  const a=point(idx[i]),b=point(idx[i+1]),d=point(idx[i+2]);
  const [x,y,h]=a,u=b[0]-x,v=b[1]-y,s=d[0]-x,t=d[1]-y,det=u*t-v*s;
  if(Math.abs(det)<1e-7)continue;
  binSurface(x+Math.min(0,u,s)-.01,y+Math.min(0,v,t)-.01,x+Math.max(0,u,s)+.01,y+Math.max(0,v,t)+.01,
   'decks',[x,y,u,v,s,t,1/det,h,b[2]-h,d[2]-h]);
  // Close the volume below the existing wearing surface down to the soffit.
  const depth=walk?.62:.47;
  if(!o.userData.closedDeck){
   const j=vertices.length/3;
   for(const q of [a,b,d])vertices.push(q[0],q[2]-depth,-q[1]);
   if(det>0)faces.push(j,j+2,j+1);else faces.push(j,j+1,j+2)
  }
  edge(a,b,depth);edge(b,d,depth);edge(d,a,depth)
 }
 for(const [a,b,depth] of sides.values()){
  const [x,y,h]=a,[X,Y,H]=b,u=X-x,v=Y-y;
  // Only the outside edge of each walkway carries a railing. Leave the
  // curb beside the roadway and both approach joints traversable.
  const lateral=(q)=>Math.abs((q[0]-636.80445)*.13175+(q[1]-790.4978)*.99128);
  if(depth>.5&&lateral(a)>5.45&&lateral(b)>5.45&&u*u+v*v>.0001){
   binSurface(Math.min(x,X)-.8,Math.min(y,Y)-.8,Math.max(x,X)+.8,Math.max(y,Y)+.8,
    'walls',[x,y,u,v,u*u+v*v,Math.min(h,H)-depth,Math.max(h,H)+1.29])
  }
  if(o.userData.closedDeck)continue;
  const j=vertices.length/3;
  vertices.push(x,h,-y,X,H,-Y,X,H-depth,-Y,x,h-depth,-y);
  faces.push(j,j+1,j+2,j,j+2,j+3)
 }
 if(o.userData.closedDeck)return;
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(faces);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x958978,roughness:.94,flatShading:true,side:T.DoubleSide}));
 mesh.name='花江桥 · 桥面实体底板与封边';mesh.receiveShadow=true;mesh.castShadow=true;
 o.add(mesh);o.userData.closedDeck=true
}
function indexBridgeDecks(){
 registerHuajiangBridge();
 const physicalBridge=/东湖 · 横桥 · 缓接桥面|十七教 · 迎宾桥 · 缓接桥面|正德路 · 广场东侧过街|十一教北侧 · 正德路过街|四十一至四十二教 · 过街步道|迎宾桥 · 思援桥 · 花江桥|花江桥东 · 顺坡交叉口/;
 for(const o of world.children){
  if(o.isMesh&&!o.isInstancedMesh&&physicalBridge.test(o.name)&&o.geometry?.attributes?.position)indexSurfaces(o,false,'decks',true)
 }
}
function deckHeight(x,y,bin=collisionTiles.get(collisionKey(x,y))){
 // Match the 48 planar strips of the Yanyuan arch, including the low ends.
 if(x>538&&x<562&&y>623&&y<648){
  const f=foot43[3],dx=x-f.x,dy=y-f.y,n=f.u*f.u+f.v*f.v;
  const t=(dx*f.u+dy*f.v)/n;
  if(Math.abs(t)<=f.L&&Math.abs(dx*f.v-dy*f.u)<=f.w*n){
   const q=(t/f.L+1)*24,j=Math.min(47,Math.floor(q));
   const h=i=>f.z+.028+.95*Math.sin(Math.PI*i/48)**2;
   return mix(h(j),h(j+1),q-j)
  }
 }
 if(x>-70&&x< -45&&y>919&&y<944){const [u,v]=alleyPosition33(x,y);if(Math.abs(u)<4.01&&v>=-.05&&v<18.7)return 2.315}
 if(!bin)return;
 let result=-Infinity;
 for(const f of bin.decks){
  const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];
  if(a>=-.00001&&b>=-.00001&&a+b<=1.00001)result=Math.max(result,f[7]+a*f[8]+b*f[9])
 }
 for(const ramp of bin.ramps){
  const {x:X,y:Y,L,width,h0,h1,angle,start=0}=ramp,[u,v]=relative(x,y,X,Y,angle);
  if(Math.abs(u)<=width*.5&&v>=-.035&&v<=L+.035)result=Math.max(result,mix(h0,h1,clamp((v-start)/(L-start),0,1)))
 }
 if(result>-Infinity)return result
}
function shoreSupport(x,y){
 const t=pavilionFloor(x,y);
 if(t!==undefined)return t;
 const deck=deckHeight(x,y);
 if((x+102)**2+(y-196)**2<=36)return Math.max(deck??0,islandSurface(x,y));
 if((x+20)**2+(y-241)**2<=49)return Math.max(deck??0,.57);
 if(deck!==undefined)return deck;
 // Ignore the raster's rounded bridge ends outside the actual rectangular slab.
 if(x<0&&y>178&&y<231&&pixel(x,y)===255)return contour(x,y)+.37
}
function marketHeight(x,y){
 if(x>=78.93&&x<=89&&Math.abs(y-588.86)<5.66)return apronY(x);
 if(x<81||x>184||y<568||y>595)return;
 for(const [X,Y,a,L,W] of marketPaving){
  const [u,v]=relative(x,y,X,Y,a);
  if(Math.abs(v)<W/2&&Math.abs(u)<=L/2){
   const [A,B]=fromSite(X,Y,a,2*Math.floor((u+L/2)/2)+1-L/2,0);
   return contour(A,B)+.443
  }
 }
}

// Pedestrians and the player use campus coordinates even when the camera orbits.
let conversation=null;
const nearbyStudents=[];
function finishChat(){
 if(!conversation)return;
 const a=conversation.person;
 a.cooldown=performance.now()+4600;
 if(Math.hypot(px-a.x,py-a.y)<1.6){
  const [x,y]=a.point(a.s+a.dir*.4);
  if((x-a.x)*(px-a.x)+(y-a.y)*(py-a.y)>0)a.dir*=-1
 }
 conversation=null;$('chat').hidden=true
}
function meetStudent(a){if(driving||challenges.active)return;
 if(aboard||race||a.fall||fallen||conversation||!playing||resting||hall||linkFloor||atlas.open||performance.now()<a.cooldown)return;
 conversation={person:a,until:performance.now()+9500};
 $('chat').hidden=false;
 $('chatName').textContent=['背包同学','路过的同学','同学','散步的同学'][a.id%4];
 $('chatLine').textContent=riding?'哎，骑慢一点！你没事吧？':['哎呀，差点撞上了！你还好吧？','小心！是赶着去上课吗？','哎，同学，你没事吧？'][a.id%3];
 $('chatOptions').hidden=false;
 $('farewell').textContent='离开  Esc'
}
function chatReply(ask){
 if(!conversation||$('chatOptions').hidden)return;
 let line=['没事儿，慢慢走。','没关系，路上小心！','我也没注意看路，没事就好。'][conversation.person.id%3];
 if(ask){
  const dx=221-px,dy=175-py,d=Math.hypot(dx,dy);
  const dir=['北','东北','东','东南','南','西南','西','西北'][(8+Math.round(Math.atan2(dx,dy)*4/Math.PI))%8];
  line=d<49?'这里就是图书馆。入口在东边，沿着台阶上去就到了。':'图书馆在'+dir+'边，直线约 '+Math.round(d/10)*10+' 米。按 M 打开地图就能找到。'
 }
 $('chatLine').textContent=line;$('chatOptions').hidden=true;
 $('farewell').textContent='再见  Esc';conversation.until=performance.now()+5100
}
function chatFrame(){
 if(!conversation)return;
 const a=conversation.person;
 if(!playing||atlas.open||hall||linkFloor||resting||performance.now()>conversation.until||Math.hypot(px-a.x,py-a.y)>2.75)finishChat()
}
function studentContact(x,y,h){
 if(hall||linkFloor)return false;
 const gap=riding?1.09:.65;
 for(const a of nearbyStudents){
  if(h+air>=a.h+1.44||h+air+1.48<=a.h)continue;
  const d=(x-a.x)**2+(y-a.y)**2;
  if(a.fall){
   const u=Math.sin(a.fall.heading),v=Math.cos(a.fall.heading);
   const dist=(X,Y)=>{
    const t=clamp((X-a.x)*u+(Y-a.y)*v,0,1.23*fallBlend(a.fall));
    return (X-a.x-t*u)**2+(Y-a.y-t*v)**2
   };
   if(dist(x,y)<gap*gap&&dist(x,y)<dist(px,py))return true
  }
  if(d<gap*gap&&d<(px-a.x)**2+(py-a.y)**2){
   if(!a.fall&&!fallen&&!a.grace&&Math.abs(speed)>3.65){
    finishChat();
    a.fall={t:0,facing:a.angle,heading:fallDirection(a.x,a.y,a.h,Math.atan2(a.x-px,a.y-py))};
    speed=0
   }else meetStudent(a);
   return true
  }
 }
 return false
}
function initChat(){
 $('apology').onclick=()=>chatReply(false);$('askWay').onclick=()=>chatReply(true);$('farewell').onclick=finishChat;
 addEventListener('keydown',e=>{
  if(!conversation||e.target.tagName==='INPUT'||atlas.open)return;
  if(!['Digit1','Digit2','Escape'].includes(e.code))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat){if(e.code==='Escape')finishChat();else chatReply(e.code==='Digit2')}
 },true)
}

// Model coordinates are metres. Vehicles face their path tangent, never world Z.
const nearbyCars=[];
let fallen=null,viewFloor=NaN,impactGrace=0,hitView=0;
function resetImpact(){
 fallen=null;viewFloor=NaN;impactGrace=.65;hitView=0;
 nearbyCars.length=nearbyStudents.length=0;
 if(player)player.rotation.set(0,0,0)
}
function fallState(f){
 const hold=f===fallen?2.36:(f.hold||downTime),t=f.t-Math.min(hold-2.36,Math.max(0,f.t-1)),s=(a,b)=>T.MathUtils.smoothstep(t,a,b);
 if(f.flinch){
  const t=Math.min(1,f.t/f.hold),k=Math.sin(Math.PI*Math.pow(t,.68))*(1-t*.45);
  const d=f.heading-f.facing;
  return {t,drop:k,recover:1,amount:.13*k,brace:.92*k,push:0,crouch:.49*k,bounce:0,
   twist:.3*k,roll:.42*k,side:Math.sin(d),back:-Math.cos(d)}
 }
 const drop=s(.05,.56),recover=1-s(1.13,2.22),amount=drop*recover;
 const twist=Math.sin(Math.PI*s(0,.58)),roll=Math.sin(Math.PI*s(.48,1.02));
 const brace=s(.045,.31)*(1-s(1.65,2.24)),push=s(1.01,1.5)*(1-s(1.75,2.14));
 const crouch=s(1.19,1.79)*(1-s(1.83,2.34)),bounce=Math.sin(Math.PI*s(.52,.85));
 const angle=f.heading-(f.facing??f.heading+Math.PI),side=Math.sin(angle),back=-Math.cos(angle);
 return {t,drop,recover,amount,brace,push,crouch,bounce,twist,roll,side,back}
}
function fallBlend(f){return fallState(f).amount}
function fallPose(root,f){
 const s=fallState(f),a=s.amount;
 const tilt=1.51*a-.083*s.bounce+.14*s.twist;
 const facing=f.facing??f.heading+Math.PI;
 // Tip the local up vector toward the impulse while retaining the original facing.
 root.rotation.set(0,-f.heading,0,'YXZ');
 root.rotateX(-tilt);root.rotateY(f.heading-facing);
 root.rotateZ(.1*s.twist+.14*s.side*s.roll+.09*s.push);
 root.position.y+=.21*a+.046*s.bounce+.014*s.push
}
// Prefer clear, level ground for the landing. Never push a character across a wall.
function fallDirection(x,y,h,a){
 for(const offset of [0,.54,-.54,1.12,-1.12,1.57,-1.57,Math.PI]){
  const theta=a+offset;
  let ok=true;
  for(let d=.32;d<1.55;d+=.32){
   const u=x+d*Math.sin(theta),v=y+d*Math.cos(theta);
   if(!clearBody(u,v,h,.2)||Math.abs(h-supportedHeight(u,v))>.2){ok=false;break}
  }
  if(ok)return theta
 }
 return a
}
function knockDown(a){if(driving)return;
 if(aboard||race||fallen||impactGrace>0||resting||hall||linkFloor||atlas.open)return;
 finishChat();
 if(riding){lift=air=vertical=0;toggleVehicle(pedalling)}
 speed=0;resetAction();bodyHeading=yaw;
 fallen={t:0,facing:bodyHeading,heading:fallDirection(px,py,ground,a.angle+.32)};
 a.brake=1.3
}
function updateImpact(dt){
 const hit=fallen||nearbyStudents.find(a=>a.fall&&(a.x-px)**2+(a.y-py)**2<5)?.fall;
 hitView+=((hit?fallBlend(hit):0)-hitView)*(1-Math.exp(-dt*9));
 impactGrace=Math.max(0,impactGrace-dt);
 if(!fallen)return;
 const f=fallen;
 f.t+=dt;
 if(f.t<.48){
  const ds=dt*2.9*(1-f.t/.48),x=px+Math.sin(f.heading)*ds,y=py+Math.cos(f.heading)*ds;
  const h=supportedHeight(x,y);
  if(Math.abs(h-ground)<.18&&clearBody(x,y,h,.31)&&!vehicleContact(x,y,h)){px=x;py=y;ground=h}
 }
 if(f.t>=2.36){fallen=null;impactGrace=1.15;bodyHeading=yaw}
}
function poseImpact(){
 player.rotation.x=0;
 if(fallen)fallPose(player,fallen)
}
function carDistance(car,x,y){
 const dx=x-car.x,dy=y-car.y;
 const side=Math.abs(dx*car.cos-dy*car.sin)-(car.halfWidth??.976);
 const front=Math.abs(dx*car.sin+dy*car.cos)-(car.halfLength??2.23);
 return Math.min(0,Math.max(side,front))+Math.hypot(Math.max(0,side),Math.max(0,front))
}
function vehicleContact(x,y,h){
 for(const a of nearbyCars){
  if(h+air>a.h+1.46||h+air+1.44<a.h)continue;
  const d=carDistance(a,x,y);
  if(d<(riding?.71:.309)&&d<carDistance(a,px,py)){
   if(!a.paused&&a.speed>3)knockDown(a);
   return true
  }
 }
 return false
}
function carStep(a,step){
 if(aboard||driving)return false;
 a.brake=Math.max(0,(a.brake||0)-step/a.speed);
 if(a.brake>0)return true;
 if(Math.abs(ground+air-a.h)>1.45)return false;
 const d=carDistance(a,px,py),gap=riding?.71:fallen?.51:.31;
 // Swept front face along the road. Never sweep through the return teleport.
 const along=(px-a.x)*a.sin+(py-a.y)*a.cos;
 if(along<0||a.s+step>a.length)return false;
 const end=carDistance(a,px-step*a.sin,py-step*a.cos);
 if(end>=gap||end>=d&&d>gap)return false;
 if(!a.paused&&!fallen&&a.speed>3)knockDown(a);
 return true
}

// The camera bearing is yaw + orbit. Only a change of input selects a new
// direction, so looking around mid-stride never steers the walker.
let walkingInput=null,bodyHeading=null;
function angleDelta(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function crouching(){return !!(!shore74.wet&&challenges.solo&&!driving&&keys.KeyC&&!air&&challenges.solo.flight.phase==='ground')}
function moveInput(dt,forward,steer,sprint,brake){
 const magnitude=Math.min(1,Math.hypot(forward,steer));
 const target=riding
  ? (brake?0:forward*speedFactor*(forward<0?2.7:pedalling?5.4:8.3))
  : magnitude*(shore74.wet?(sprint?2.65:1.54):speedFactor*(crouching()?1.12:sprint?4.62:1.74));
 const accel=speedFactor*(riding?(brake?10:target*speed<0?6.5:Math.abs(target)<Math.abs(speed)?3.9:3.35):14);
 speed+=clamp(target-speed,-dt*accel,dt*accel);
 if(riding){
  yaw+=steer*dt*clamp(1.78-Math.abs(speed)/speedFactor*.064,1,1.8);
  bodyHeading=yaw;
  return steer
 }
 if(bodyHeading===null||resting)bodyHeading=yaw;
 if((challenges.active||handTool(kit76.tool))&&!resting){
  // Preserve the sight bearing while strafing, backing up and turning on the move.
  const bearing=angleDelta(yaw+orbit);
  if(magnitude)walkingInput={forward,steer};
  else if(speed<.02)walkingInput=null;
  const offset=walkingInput?Math.atan2(walkingInput.steer,walkingInput.forward):0;
  yaw=angleDelta(bearing+offset);orbit=-offset;
  bodyHeading=bearing;
  return 0
 }
 if(!magnitude)walkingInput=null;
 else if(!walkingInput||walkingInput.forward!==forward||walkingInput.steer!==steer){
  const bearing=yaw+orbit;
  yaw=angleDelta(bearing+Math.atan2(steer,forward));
  orbit=angleDelta(bearing-yaw);
  walkingInput={forward,steer}
 }
 const turn=angleDelta(yaw-bodyHeading);
 bodyHeading=angleDelta(bodyHeading+turn*(1-Math.exp(-17*dt)));
 return clamp(turn*1.5,-1,1)
}

const cycleScale=.91,meituanYellow=0xffcb05,scooterColors=[0xff8058,0x08c6bb];
let pedalling=false,pedalBike,scooterIndex=0;
function sharedBike(parent){
 const frame=group(parent),ink=0x252f36,metal=0xa3adb0,y=meituanYellow;
 const wheels=[],crank=group(frame,0,.315,.02),bar=group(frame,0,1.054,-.366);
 frame.userData={wheels,crank,bar};
 const pipe=(a,b,r=.037,c=y)=>rod(frame,c,r,a,b);
 const rear=[0,.315,.534],front=[0,.315,-.51],seat=[0,.824,.157],hub=[0,.315,.02],neck=[0,.78,-.413];
 for(const axle of [front,rear]){
  const w=group(frame,...axle);wheels.push(w);
  for(const [diam,color,depth] of [[.63,ink,.36],[.558,y,.2]]){
   const tire=piece(w,'ring',color,0,0,0,diam,diam,depth);tire.rotation.y=Math.PI/2
  }
  for(let i=0;i<10;i++)piece(w,'box',metal,0,0,0,.009,.522,.008,0,i*Math.PI/10);
  piece(w,'tube',ink,0,0,0,.09,.109,.09,Math.PI/2)
 }
 for(const s of [-1,1]){
  const fork=[s*.066,.315,.534];
  pipe(fork,hub,.028);pipe(fork,seat,.026);pipe([s*.066,.315,-.51],neck,.028);
  rod(crank,ink,.024,[s*.085,0,0],[s*.085,s*.142,0]);
  piece(crank,'box',ink,.139*s,s*.142,0,.117,.029,.069);
  rod(bar,ink,.036,[s*.214,0,0],[s*.338,0,0])
 }
 pipe(hub,seat,.052);pipe(hub,[0,.623,-.449],.077);pipe(neck,[0,.617,.096],.037);
 pipe(seat,[0,.877,.169],.037,metal);pipe(front,neck,.036);pipe(neck,bar.position.toArray(),.04,ink);
 rod(bar,metal,.026,[-.254,0,0],[.254,0,0]);
 piece(frame,'ball',ink,0,.861,.148,.231,.086,.296);
 piece(frame,'box',y,0,.72,-.607,.38,.039,.284);
 for(let j=0;j<3;j++)for(const s of [-1,1]){
  piece(frame,'box',ink,0,.741+j*.089,-.607+s*.14,.38,.011,.014);
  piece(frame,'box',ink,.183*s,.741+j*.089,-.607,.013,.011,.284);
  piece(frame,'box',ink,s*.18,.828,-.747+j*.14,.012,.19,.015)
 }
 for(const side of [-1,1]){
  piece(frame,'ball',y,side*.044,.436,.516,.027,.267,.46);
  piece(frame,'box',ink,side*.089,.61,.538,.046,.075,.104)
 }
 piece(frame,'box',y,0,.816,-.752,.285,.153,.02);
 piece(frame,'ball',0xff5531,0,.635,.61,.086,.049,.072);
 return frame
}
function colorScooter(root,color){
 root.traverse(o=>{if(o.isMesh&&o.userData.fairing)o.material=paint[color]??=new T.MeshStandardMaterial({color,roughness:.32,metalness:.29})})
}
function prepareCycles(parent){
 // Low step-through floor, two-tone apron, inset basket and a silver seat cover.
 const shell=0xdce0df,tint=0x13ac98,coal=0x24313a;
 piece(bicycle,'box',shell,0,.26,.071,.355,.107,.67);
 piece(bicycle,'box',tint,0,.321,.07,.319,.024,.616);
 piece(bicycle,'pill',shell,0,.488,.286,.355,.246,.426,0,.14);
 piece(bicycle,'ball',0xa7abae,0,.792,.17,.346,.105,.498);
 piece(bicycle,'pill',shell,0,.459,-.291,.365,.205,.166,0,-.48);
 piece(bicycle,'pill',tint,0,.482,-.216,.334,.195,.057,0,-.48);
 piece(handle,'pill',shell,0,.847,.133,.334,.193,.143,0,.075);
 piece(handle,'ball',shell,0,1.104,.13,.54,.171,.26);
 piece(handle,'box',coal,0,1.178,.157,.145,.021,.084);
 for(let s of [-1,1]){
  piece(bicycle,'pill',tint,.173*s,.51,.31,.025,.134,.312,0,.26);
  rod(bicycle,coal,.026,[s*.149,.61,.415],[s*.149,.677,.71]);
  for(const parent of [handle,bicycle]){
   const z=parent===handle?0:.533;
   for(let i=-4;i<=4;i++){
    const a=i*.233;
    if(s===1)piece(parent,'box',shell,0,.267+.298*Math.cos(a),z+.298*Math.sin(a),.165,.035,.081,0,-a)
   }
  }
  for(let j=0;j<3;j++){
   piece(handle,'box',0xbec4c6,0,.767+.088*j,-.083+s*.151,.446,.057,.025);
   piece(handle,'box',0xbec4c6,.209*s,.767+.088*j,-.083,.027,.057,.292)
  }
  rod(handle,coal,.025,[.23*s,1.09,.087],[.338*s,1.09,.037])
 }
 piece(bicycle,'box',coal,0,.68,.706,.325,.03,.027);
 bicycle.scale.setScalar(cycleScale);
 bicycle.traverse(o=>{if(o.isMesh&&o.material===paint[0x13ac98])o.userData.fairing=true});
 colorScooter(bicycle,scooterColors[0]);
 pedalBike=sharedBike(parent);
 fleetLabel(pedalBike,'美团',.265,.111,0,.818,-.766,'#ffcb05','#25281d',Math.PI);
 // Replace the old full-scale placeholders in the two existing parking rows.
 const g=objects['怡园路口 · 路灯与棕榈'].geometry,p=g.attributes.position,ix=g.index.array,keep=[];
 for(let j=0;j<ix.length;j+=3){
  const x=p.getX(ix[j]),y=-p.getZ(ix[j]);
  if((x>37.8&&x<43.8&&Math.abs(y-500)<1.1)||(x>82.8&&x<88.8&&Math.abs(y-495)<1.1))continue;
  keep.push(ix[j],ix[j+1],ix[j+2])
 }
 g.setIndex(keep);
}
function toggleVehicle(bike=pedalling,shade){if(shore74.wet||elevated76())return;clearGear76();if(driving)return;
 if(aboard)return;
 if(fallen||hall||linkFloor||air>0||vertical>0)return;
 if(resting)toggleRest();
 resetAction();speed=0;run=false;
 riding=!riding||bike!==pedalling;
 pedalling=riding&&bike;
 if(riding&&!pedalling)colorScooter(bicycle,shade??scooterColors[scooterIndex++%2]);
 if(!riding||pedalling)endRace();
 if(borrowed&&(!riding||pedalling!==(borrowed.kind===2)))returnCycle();
 const s=pedalling?1:cycleScale;
 pivotRig.position.z=.533*s;
 pivotRig.children[0].position.set(0,-(pedalling?.315:.267*s),-.533*s);
 if(first)pitch=riding?.278:.025;
 orbit=0;refreshHud()
}

// Usable dining rectangles inside the five footprints, clear of the central
// through passage. Counter names and furniture are illustrative.
const diningPlans={
 '606411548':[34,534,31,23,-.19,0x146d69,0xc78148,7],
 '606915477':[29,576,30,15,-.09,0x92482f,0x578f83,6],
 '625278114':[211,542,14,15,0,0x245570,0xd2a34e,4],
 '624036628':[-605,23,30,38,.24,0x496538,0xcd8658,7],
 '1417175071':[-182,-427,48,42,.24,0x82405b,0x498884,10]
};
// Entrance axes follow the outdoor footprint edges. A recessed portal at each
// threshold joins the exterior to the smaller, schematic dining room.
const foodDoors=[];
function buildFoodDoors(){
 const frame=batch(new T.BoxGeometry(),220,new T.MeshStandardMaterial({roughness:.58,emissive:0x232221}));
 const profiles={
  '606411548':[58,535,-Math.PI/2],
  '606915477':[47.48,577.8,-1.485],
  '625278114':[200.35,543.6,1.302],
  '624036628':[-585.47,5,-1.305],
  '1417175071':[-182,-462.94,.244]
 };
 for(const [id,[X,Y,a]] of Object.entries(profiles)){
  const row=db.find(r=>r[8]===id),accent=diningPlans[id][5];
  if(!row)continue;
  const [x,y]=fromSite(X,Y,a,0,-1.36),outside=fromSite(x,y,a,0,-2.45);
  const h=supportedHeight(x,y);
  if(!Number.isFinite(h))continue;
  const door={row,x,y,a,h,back:[...outside,a+Math.PI,row[0]+'门前'],panels:[],open:0};
  foodDoors.push(door);
  const box=(...args)=>part(frame,...args);
  origin(x,y,a,h);
  box(accent,0,3.18,.96,6.58,.27,3.42);
  box(0xede8d4,0,3.012,1,6.33,.072,3.24);
  box(0x162d36,0,1.48,-.72,5.6,3.02,.16);
  box(accent,0,2.83,.015,5.6,.58,.22);
  labelSign(row[0].split('（')[0]+'   ·   入口',0,2.83,.135,4.36,.39,'#fff3d1');
  box(0x48554e,0,.009,.43,3.24,.018,1.42);
  for(const s of [-1,1]){
   box(0xe6d6bb,s*2.88,1.4,.14,.32,3.47,1.58);
   box(0xc1824d,s*2.84,1.38,1.02,.27,3.33,.26);
   box(0x809d9f,s*2.08,1.31,0,1.28,2.62,.085);
   box(0xeff1df,s*2.08,1.21,.054,1.28,.075,.023);
   box(0x334842,s*1.43,1.29,.08,.115,2.58,.13);
   const panel=new T.Group();panel.rotation.y=-a;
   const add=(color,u,v,w,H,depth,z=0)=>{
    const m=new T.Mesh(new T.BoxGeometry(w,H,depth),new T.MeshStandardMaterial({color,roughness:.39,emissive:0x181613}));
    m.position.set(u,v,z);panel.add(m)
   };
   add(0x63848b,0,1.26,1.42,2.52,.06);
   for(const t of [-1,1])add(0x303f47,t*.686,1.26,.055,2.52,.09);
   add(0xf5ecce,0,1.04,1.4,.09,.09);add(0xf4d5aa,-s*.54,1.34,.065,.5,.07,.09);
   panel.name=row[0]+' · 自动门';scene.add(panel);door.panels.push([s,panel])
  }
  slideDining(door,0)
 }
 finishBankBatch(frame);frame.name='餐厅 · 门厅与雨棚'
}
function slideDining(door,openness){
 door.open=openness;
 for(const [s,panel] of door.panels){
  const [x,y]=fromSite(door.x,door.y,door.a,s*(.71+openness*1.36),-.19);
  panel.position.set(x,door.h,-y)
 }
}
function doorAtDining(x,y){
 for(const q of foodDoors){
  if(Math.abs(q.x-x)>6||Math.abs(q.y-y)>6)continue;
  const [u,v]=relative(x,y,q.x,q.y,q.a);
  if(Math.abs(u)<1.13&&v>=-2.1&&v<=.5)return q
 }
}
function walkDining(x,y){
 if(riding||driving||linkFloor||resting||air>.12||aboard)return;
 if(!hall){
  const q=doorAtDining(x,y);
  if(q&&relative(x,y,q.x,q.y,q.a)[1]>=-.1){
   if(challenges.solo)challenges.solo.passage(q.row[8]);else enterDining(q.row,true)
  }
 }else if(hall.dining&&hall.floor===1&&!hall.flight){
  const [X,Y,,D,a]=hall.dining,[u,v]=relative(x,y,X,Y,a);
  if(Math.abs(u)<1.24&&v<=-D/2-.14){
   if(challenges.solo){challenges.solo.passage(hall.row[8]);return}
   const back=hall.door?.back??hall.back;clearHall();applyLanding(...back);place=back[3];refreshHud()
  }
 }
}
function updateDiningDoors(){
 for(const q of foodDoors){
  const near=!hall&&Math.abs(px-q.x)<6&&Math.abs(py-q.y)<6;
  let amount=0;
  if(near){
   const [u,v]=relative(px,py,q.x,q.y,q.a);
   if(Math.abs(u)<2.7&&v<.7)amount=1-T.MathUtils.smoothstep(-v,1.55,4.2)
  }
  if(Math.abs(amount-q.open)>.002)slideDining(q,amount)
 }
}

function diningSpace(x,y,room,camera=false){
 if(room.structure?.blocked(x,y,camera?.14:.31))return false;
 const [X,Y,w,d,a]=room.dining,[u,v]=relative(x,y,X,Y,a);
 const stair=storeySpace(room,x,y,camera);if(stair!==undefined)return stair;
 if(room.floor===1&&Math.abs(u)<1.23&&v< -d/2+.45)return v> -d/2-.7;
 if(Math.abs(u)>w/2-.33||v< -d/2+.39||v>d/2-2.93)return false;
 if(u>w/2-3.76&&v< -d/2+1.52)return false;
 return camera||!room.tables.some(([U,V])=>Math.abs(u-U)<1.12&&Math.abs(v-V)<1.28)
}
function diningSeat(){
 const [x,y,,,a]=hall.dining,[u,v]=relative(px,py,x,y,a);
 let best=1.37,seat;
 for(const [U,V] of hall.tables)for(const s of [-1,1])for(const k of [-1,1]){
  const X=U+.421*k,Y=V+.77*s,d=Math.hypot(u-X,v-Y);
  if(d<best){best=d;seat=['就餐',...fromSite(x,y,a,X,Y),a+(s>0?Math.PI:0)]}
 }
 return seat
}
function visitDining(row){
 if(!playing){select(null);active=row[0];enter()}
 else travel(row[0]);
 enterDining(row)
}
function enterDining(row,onFoot=false){
 if(driving||aboard||race)return;
 if(riding)toggleVehicle();
 if(air>.12||riding)return;
 const [X,Y,,D,a]=diningPlans[row[8]],door=foodDoors.find(q=>q.row===row);
 const back=door?.back??[px,py,yaw,place];
 const floor=onFoot?1:row[8]==='606411548'?clamp(1+Math.round((ground-contour(X,Y)-.44)/3.86),1,3):1;
 applyLanding(...fromSite(X,Y,a,0,-D/2+2.65),a);
 buildDining(row,floor);hall.back=back;ground=hall.level;pitch=first?.015:.115;refreshHud()
}
function planDining(row){
 const plan=diningPlans[row[8]],[x,y,W,D,a]=plan,w=W/2,d=D/2;
 const corner=(u,v)=>fromSite(x,y,a,u,v),angle=a-Math.PI/2;
 const [X,Y]=corner(-w+2.48,-1.35);
 const stair={x:X,y:Y,a:angle,at:(s,t)=>fromSite(X,Y,angle,s,t),depth:0};
 return {row,base:contour(row[1],row[2])+.56,count:row[7],levels:[],stair,flight:0,
  rings:[[corner(-w,-d),corner(w,-d),corner(w,d),corner(-w,d)]],dining:plan,
  columns:[-1,1].map(sign=>{
   const [x,y]=corner(sign*(w-1.04),d-3.68);
   return {x,y,c:Math.cos(a),s:Math.sin(a)}
  })}
}
function buildDining(row,floor){
 const h={...schoolStructures.get(row[8]),levels:[],door:foodDoors.find(q=>q.row===row),shells:[]};
 const start=scene.children.length;
 for(let i=1;i<=h.count;i++)buildDiningLevel(h,i)
 world.traverse(o=>{if(o.isMesh&&(o.name===row[0]||o.name===row[0].split('（')[0])){
  h.shells.push([o,o.layers.mask]);o.layers.mask=0
 }});
 activateInterior(h,start);
 $('floorUp').textContent='找上行';$('floorDown').textContent='找下行';$('storeys').hidden=false;
 showStorey(clamp(floor,1,h.count))
}
function eachDiningTable(W,D,visit){
 const w=W/2,d=D/2;
 const columns=Math.max(1,Math.floor((w-1.42)/(W<16?2.73:3.2)));
 const rows=Math.max(1,Math.floor((D-6.6)/3.44));
 for(let i=0;i<columns;i++)for(let j=0;j<rows;j++)for(const s of [-1,1]){
  const u=s*(1.42+(i+.5)*(w-1.42)/columns),v=-d+3.1+(j+.5)*(D-7.55)/rows;
  if(u< -w+3.65||v>d-4.45)continue;
  visit(u,v,i,j)
 }
 return {columns,rows}
}
function buildDiningLevel(h,floor){
 const {row}=h;
 const plan=diningPlans[row[8]], [x,y,W,D,a,accent,seats,count]=plan,w=W/2,d=D/2;
 const level=h.base+(floor-1)*hallRise;
 const start=scene.children.length,tables=[];
 const solid=batch(new T.BoxGeometry(),6800,new T.MeshStandardMaterial({roughness:.64,emissive:0x34312c}));
 const round=batch(new T.CylinderGeometry(1,1,1,16),2200,new T.MeshStandardMaterial({roughness:.42,metalness:.15}));
 const lamps=batch(new T.BoxGeometry(),650,new T.MeshBasicMaterial());
 const bowls=batch(new T.SphereGeometry(1,12,9),870,new T.MeshStandardMaterial({roughness:.69,emissive:0x302920}));
 const box=(...args)=>part(solid,...args),lightBox=(...args)=>part(lamps,...args);
 const oak=0xe0b27b,ivory=0xfff8e8,metal=0x465157,cream=0xf1ecdd;
 origin(x,y,a,level);
 for(const s of [-1,1]){
  box(cream,w*s,1.74,0,.15,3.5,D);
  box(accent,(w-.09)*s,.46,0,.05,.92,D);
  for(let z=-d+2;z<d-1;z+=3.28){
   box(metal,(w-.098)*s,1.97,z,.082,2.04,2.91);
   for(const k of [-1,1])lightBox(0xafcfce,(w-.152)*s,1.97,z+.711*k,.028,1.88,1.33);
   box(oak,(w-.199)*s,.976,z,.26,.086,2.98);
   box(cream,(w-.164)*s,2.51,z,.036,.052,2.84)
  }
 }
 buildStair(h,floor,solid,level);origin(x,y,a,level);
 for(const s of [-1,1]){
  // Recessed exit, with a clear central opening on the ground floor.
  box(cream,s*(w+1.55)/2,1.78,d,w-1.55,3.56,.15);
  box(metal,s*1.55,1.32,d,.13,2.64,.2);
  box(accent,s*2.28,1.28,d-.15,1.31,2.56,.14);
  box(0x709da5,s*2.28,1.52,d-.24,1.16,1.84,.058);
  box(oak,s*2.28,.495,d-.25,1.16,.24,.069);
  if(floor===1)box(cream,s*1.55,1.29,d+.6,.16,2.6,1.35);
 }
 box(cream,0,1.77,-d,W,3.54,.15);
 box(cream,0,3.09,d,3.16,.96,.16);
 if(floor===1){
  box(0x49554e,0,.011,d+.42,3.05,.022,1.85);
  box(0x244748,0,1.33,d+1.32,3.1,2.66,.08);
  for(const s of [-1,1])lightBox(0xbcd8d2,s*.73,1.57,d+1.25,1.34,1.92,.064)
 }else box(0x546b75,0,1.32,d,3.1,2.64,.11);
 box(0x196750,0,2.98,d-.178,3.91,.52,.146);
 origin(x,y,a+Math.PI,level);
 labelSign(floor===1?'出口   EXIT    ↓':'←   请走楼梯至一层',0,2.98,-d+.255,3.53,.307,'#ffffff');
 origin(x,y,a,level);
 // Self-service water, tray return and a wall directory in the entrance lobby.
 const U=w-2.02;
 box(metal,U,.55,d-.64,2.76,1.1,1.1);box(ivory,U,1.13,d-.64,2.84,.12,1.15);
 for(let k=0;k<3;k++)box(oak,U+.31,.32+.28*k,d-1.203,1.73,.18,.06);
 for(let k=0;k<6;k++)box(0x73a6a1,U+.61,1.21+.043*k,d-.67,.68,.039,.45);
 box(0x99adb3,U-.84,1.67,d-.58,.74,1.02,.64);
 for(const t of [-1,1])box(t>0?0xb03924:0x215a91,U-.84+t*.14,1.71,d-.94,.11,.11,.17);
 box(accent,U,2.55,d-.24,3.04,.52,.093);
 origin(x,y,a+Math.PI,level);
 labelSign('饮水  ·  餐具回收',-U,2.55,-d+.31,2.7,.32,'#ffffff');
 origin(x,y,a,level);
 const theme=['大众餐厅','风味餐厅','轻食餐厅'][floor-1];
 box(accent,0,2.95,d-3.25,4.16,.65,.10);
 labelSign(floor+'F   '+theme,0,2.95,d-3.18,3.75,.42,'#ffefc4');
 for(const s of [-1,1])box(metal,s*1.64,3.4,d-3.25,.045,.37,.045);
 const z=-d+2.15,span=(W-.78)/count;
 const menu=['桂林米粉','家常小炒','自选快餐','面食坊','蒸菜','鲜汤煲','轻食','卤味饭','风味小吃','豆浆饮品'];
 box(accent,0,2.92,z,W-.2,.96,.55);
 box(0x596061,0,.46,z,W-.2,.92,.73);
 box(0xe9e7dd,0,.934,z+.15,W-.19,.091,1.05);
 for(let j=0;j<count;j++){
  const u=span*(j+.5-count/2);
  box(oak,u,.491,z+.386,span-.08,.693,.046);
  box(ivory,u-span*.5,1.7,z,.145,1.59,.48);
  box(0x8a9e99,u,1.72,z-1.71,span-.065,1.46,.084);
  for(let k=0;k<4;k++)box(0xd7e6e2,u,1.22+k*.34,z-1.651,span-.062,.016,.025);
  for(const h of [1.48,2.03]){
   box(0x44585e,u+span*.182,h,z-1.32,span*.386,.051,.41);
   for(let j=0;j<3;j++){
    part(round,ivory,u+span*.18+j*.29-.26,h+.117,z-1.29,.114,.186,.114);
    part(round,metal,u+span*.18+j*.29-.26,h+.217,z-1.29,.124,.037,.124)
   }
  }
  // A server and a lit preparation shelf give the opening depth.
  if(j%3!==1){
   const U=u-.42,Z=z-.69;
   part(bowls,ivory,U,1.22,Z,.211,.33,.153);
   part(bowls,accent,U,1.16,Z+.092,.167,.269,.083);
   part(bowls,0xe3ae86,U,1.597,Z,.109,.145,.106);
   part(bowls,ivory,U,1.709,Z,.142,.11,.129);
   part(bowls,ivory,U,1.554,Z+.077,.099,.074,.052);
   for(const s of [-1,1]){
    part(bowls,0x372825,U+.045*s,1.627,Z+.097,.012,.012,.01);
    part(bowls,ivory,U+.181*s,1.279,Z+.087,.082,.192,.087,-.37);
    part(bowls,ivory,U+.19*s,1.139,Z+.236,.061,.164,.067,-1.17)
   }
  }
  box(0xa2aaa4,u,1.11,z-1,span-.14,.12,1.18);
  lightBox(0xffeac2,u,2.405,z+.056,span-.28,.072,.59);
  box(0xd9b77b,u,2.5,z+.29,span-.052,.062,.05);
  labelSign(String(j+1).padStart(2,'0')+'  '+menu[(j+3*(floor-1))%menu.length],u,2.968,z+.287,Math.min(3.28,span-.32),.455,'#fff7e3');
  for(let k=-2;k<=2;k++){
   const q=u+k*span*.137;
   box(0x9ba3a6,q,1.065,z+.02,span*.129,.152,.54);
   box([0xb86126,0x65953e,0xf2ba4a,0x9e4a2f,0xf4efc8][(k+j+2)%5],q,1.151,z+.02,span*.111,.043,.46)
   for(let t=0;t<9;t++)part(bowls,[0xd67239,0x80ac44,0xf2c555,0xc45432,0xffefbd][(k+j+2)%5],
    q+(t%3-1)*span*.035,1.18+.013*Math.cos(t+j),z+.021+(Math.floor(t/3)-1)*.135,span*.021,.05,.079)
  }
  for(const s of [-1,1])box(metal,u+span*.41*s,1.361,z+.349,.032,.774,.032);
  box(metal,u,1.749,z+.326,span*.84,.043,.15);
  box(metal,u+span*.376,1.119,z+.56,.21,.249,.08);
  lightBox(0x8bc9ba,u+span*.376,1.136,z+.605,.152,.092,.016)
 }
 // Clear aisles down the centre and in front of the serving counters.
 const {columns,rows}=eachDiningTable(W,D,(u,v,i,j)=>{
  tables.push([u,v]);
  box(oak,u,.744,-v,1.66,.084,.827);
  box(0xf3dfb7,u,.791,-v,1.63,.018,.798);
  for(const side of [-1,1]){
   box(metal,u+.58*side,.379,-v,.074,.72,.52);
   box(metal,u+.58*side,.043,-v,.27,.074,.64);
   for(const t of [-1,1]){
    const U=u+.421*side,Z=-v+t*.77;
    part(round,metal,U,.231,Z,.044,.43,.044);
    part(round,metal,U,.031,Z,.209,.047,.209);
    box(seats,U,.464,Z,.421,.064,.405);
    box(seats,U,.672,Z+.184*t,.407,.414,.045)
   }
  }
  box(cream,u,.866,-v,.223,.142,.136);
  if((j+i)%3===1){
   box(0x758b8c,u+.44,.816,-v+.134,.46,.027,.257);
   part(round,ivory,u+.398,.884,-v+.134,.107,.115,.107)
  }
 });
 for(let i=-columns;i<=columns;i++)for(let j=0;j<=rows;j++){
  const u=i*(w-1)/columns,v=(j+.5)*(D-2)/(rows+1)-d+1;
  if(u< -w+3.5)continue;
  box(0x737f7c,u,3.363,v,1.94,.151,.404);
  lightBox(0xfffae7,u,3.271,v,1.82,.047,.344)
 }
 for(let i=-w+3.65;i<w;i+=2)box(0xd1cbbd,i,3.415,0,.036,.08,D);
 for(const m of [solid,round,lamps,bowls])finishBankBatch(m);
 lamps.castShadow=false;
 h.levels.push({tables,path:[],labels:scene.children.slice(start).filter(o=>!o.isInstancedMesh)})
}

// Keep just the occupied storey resident. Coordinates stay in the campus frame.
let hall=null,nearHall=null;
const entries=[];
let lobbyBatch;
// Retain just the visible lobby until the occupied storey is loaded.
function lobbyPreview(row,x,y,a,level){
 const path=site.halls[row[8]],axis=site.doors[row[8]][0][0]===x?path:path.slice().reverse();
 let left=10,prev=[x,y];
 for(const pt of axis){
  const dx=pt[0]-prev[0],dy=pt[1]-prev[1],len=Math.hypot(dx,dy);
  if(len<.02)continue;
  const L=Math.min(left,len),angle=Math.atan2(-dx,-dy);
  origin(prev[0],prev[1],angle,level-.024);
  const box=(...p)=>part(lobbyBatch,...p);
  box(0xbcb4a5,0,-.05,L*.5,3.9,.1,L+.02);
  box(0xeeeade,0,3.53,L*.5,3.93,.12,L+.04);
  for(const s of [-1,1]){
   box(0xdad8cd,s*1.95,1.75,L*.5,.15,3.51,L+.03);
   box(0x97b2b2,s*1.87,.56,L*.5,.046,1.12,L);
   box(0x334655,s*1.845,.077,L*.5,.038,.153,L);
   box(0x225663,s*1.84,1.14,L*.5,.05,.06,L);
   if(L>4.3){
    box(0x393f42,s*1.82,1.22,L*.61,.08,2.44,1.37);
    box(0x986442,s*1.77,1.18,L*.61,.06,2.36,1.24);
    box(0x24475b,s*1.73,1.76,L*.61,.039,.79,.53)
   }
  }
  for(let j=1;j<L;j++)box(0x867d72,0,.003,j,3.71,.004,.016);
  for(let j=1.6;j<L;j+=3.2)box(0xfff6d8,0,3.4,j,1.42,.11,.37);
  prev=pt;left-=L;if(left<.02)break
 }
}
function thresholdHeight(x,y){
 const q=entry89(x,y);if(q)return rise89(q.d,q.t);
 for(const door of entries){
  if(Math.abs(x-door.x)>6||Math.abs(y-door.y)>6)continue;
  const [u,t]=relative(x,y,door.x,door.y,door.a);
  if(Math.abs(u)>1.57||t<-.7||t>door.end)continue;
  return door.level-door.rise*Math.floor(clamp((t-1.08)/door.run,0,door.steps))
 }
}
// The procedural facades are instanced separately from the shell. Only bake
// boxes touching a portal, keeping every other window in its original batch.

function throughDoor(x,y){
 if(!hall||hall.dining)walkDining(x,y);
 if(riding||linkFloor||resting||hall?.dining||hall?.flight||hall?.track||hall?.library||hall&&hall.floor!==1)return;
 const front=entry89(x,y);
 if(front&&Math.abs(front.u)<front.d.width-.62){
  const {d,t}=front;
  if(!hall&&t>=-.47&&t<=1.2){
   const back=point89(d,0,-d.end-.15);
   buildHall(d.row,1);hall.back=[...back,d.a+Math.PI,place];ground=hall.level;return
  }
  if(hall?.row===d.row&&t<-.60){clearHall();place=d.name;ground=rise89(d,t);return}
 }
 for(const door of entries){
  const {x:X,y:Y,a,row}=door;
  if(hall&&hall.row!==row||Math.abs(x-X)>3||Math.abs(y-Y)>3)continue;
  const [u,t]=relative(x,y,X,Y,a);
  if(Math.abs(u)>.84||t< -1.6||t>2.4)continue;
  if(residences.has(row[8])){
   if(!hall&&t<=.12&&t>-.65){
    buildHall(row,1);hall.back=[...fromSite(X,Y,a,0,3.22),a,row[0]];ground=hall.level;return
   }
   if(hall?.dorm&&t>.19){clearHall();place=row[0];ground=supportedHeight(x,y);return}
   continue
  }
  const outward=Math.cos(yaw-a);
  if(hall&&t>.94&&outward>0){
   clearHall();place=row[0];ground=supportedHeight(x,y);return
  }
  if(!hall&&t<.85&&outward<0){
   const back=fromSite(X,Y,a,0,1.65);
   buildHall(row,1);hall.back=[...back,a,place];ground=hall.level;return
  }
 }
}
function pastDormEnd(x,y,pad){
 if(!hall.dorm||hall.floor===1)return false;
 const q=residences.get(hall.row[8]);
 return Math.abs((x-q.x)*Math.cos(q.a)-(y-q.y)*Math.sin(q.a))>q.L/2-pad
}
function indoorSpace(x,y){
 if(hall.eleven)return wingSpace(hall,x,y,hall.floor);
 if(!hall.dining&&!schoolSpace(hall,x,y,hall.floor,.31))return false;
 if(pastDormEnd(x,y,.32))return false;
 if(hall.dining)return diningSpace(x,y,hall);
 if(hall.stair){const ok=storeySpace(hall,x,y);if(ok!==undefined)return ok}
 if(hall.classroom){const ok=classroomSpace(hall,x,y);if(ok!==undefined)return ok}
 const step=canStep(hall,x,y);
 if(step!==undefined)return step;
 if(hall.track&&hall.track.s&&stairAt(hall,px,py)?.t>.03)return false;
 if(hall.floor===1){
  const q=entry89(x,y);
  if(q&&hall.row===q.d.row&&q.t>=-.94&&Math.abs(q.u)<q.d.width-(q.t<1?.66:.39))return true
 }
 if(hall.floor===1)for(const [X,Y,a] of site.doors[hall.row[8]]){
  if(Math.abs(x-X)>2.5||Math.abs(y-Y)>2.5)continue;
  const [u,t]=relative(x,y,X,Y,a);
  if(t>-.53)return t<1.35&&Math.abs(u)<.84
 }
 return hallDistance(x,y,hall.path)<1.48
}
function hallDistance(x,y,path){
 let best=Infinity;
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],u=path[i][0]-a,v=path[i][1]-b;
  const t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);
  best=Math.min(best,Math.hypot(x-a-t*u,y-b-t*v))
 }
 return best
}
function clearHall(){
 if(!hall)return;
 if(hall.library)lastEye.setScalar(Infinity);
 if(hall.structure&&!hall.eleven)scene.remove(hall.structure.frame);
 for(const [obj,mask] of hall.shells||[])obj.layers.mask=mask;
 const resources=new Set();
 for(const mesh of hall.meshes){
  scene.remove(mesh);mesh.dispose?.();
  resources.add(mesh.geometry);resources.add(mesh.material);resources.add(mesh.material.map)
 }
 for(const res of resources)res?.dispose()
 lobbyBatch.visible=true;hall=null;$('storeys').hidden=true
}
// Straight runs for the library and dining rooms, paired return flights for teaching wings.
const hallRise=storey,flightRun=6.6,risers=22;
// Reserve a bay off each end of the hall. The doorway starts exactly at
// the wall line. Neither the floor cut nor the steps enter the corridor.
function planHall(row){
 const path=site.halls[row[8]],doors=site.doors[row[8]],count=row[7];
 const runs=path.slice(1).map(([X,Y],i)=>{
  const [x,y]=path[i];return {x,y,len:Math.hypot(X-x,Y-y),a:Math.atan2(y-Y,X-x)}
 });
 const longest=runs.slice().sort((a,b)=>b.len-a.len)[0];
 const mid=fromSite(longest.x,longest.y,longest.a,longest.len/2,0);
 const contains=(loops,x,y)=>inside74(loops[0],x,y)&&!loops.slice(1).some(r=>inside74(r,x,y));
 const rings=site.schools[row[8]]?[site.schools[row[8]]]:navData.build.find(loops=>contains(loops,...mid));
 const gate=gates89.find(q=>q.id===row[8]);
 const stairs=[];
 function fits(at,w,depth){
  for(const u of [-w,-w/2,0,w/2,w])for(const v of [0,1.4,depth/2,depth-.7,depth]){
   const [x,y]=at(u,v);
   if(!contains(rings,x,y)||hallDistance(x,y,path)<1.96)return false;
   if(gate){
    const [side,d]=local89(gate,x,y);
    if(Math.abs(side)<gate.width+.43&&d<gate.reach&&d>-.3)return false
   }
   for(const s of stairs){
    const [a,b]=relative(x,y,s.x,s.y,s.a);
    if(Math.abs(a)<2.2&&b>-.32&&b<5.42)return false
   }
  }
  return true
 }
 for(const end of [0,1]){
  const seg=end?runs.at(-1):runs[0];
  outer:for(let d=4.25;d<seg.len-2.6;d+=.25){
   const [cx,cy]=fromSite(seg.x,seg.y,seg.a,end?seg.len-d:d,0);
   for(const a of [seg.a,seg.a+Math.PI]){
    const [x,y]=fromSite(cx,cy,a,0,1.97);
    const at=(u,t)=>fromSite(x,y,a,u,t);
    if(!fits(at,2.12,5.27))continue;
    stairs.push({x,y,c:Math.cos(a),s:Math.sin(a),a,at,number:end+1});
    break outer
   }
  }
 }
 // Keep the furnished classroom separate, including its doorway.
 let classroom;
 select:for(const run of runs.slice().sort((a,b)=>b.len-a.len)){
  for(let i=0;i<run.len-8;i++){
   const d=run.len/2+(i%2?-1:1)*Math.ceil(i/2);
   const [x,y]=fromSite(run.x,run.y,run.a,d,0);
   for(const a of [run.a,run.a+Math.PI]){
    const at=(s,t)=>fromSite(x,y,a,s,t);
    for(let depth=7.5;depth>=5;depth-=.5){
     if(fits((u,v)=>at(u,-1.97-v),3.86,depth-1.84)){
      classroom={x,y,a,depth,at};break select
     }
    }
   }
  }
 }
 return {row,path,doors,base:contour(row[1],row[2])+.52,count,stairs,classroom,rings,levels:[]}
}

function hallCoords(plan,x,y){
 const r=plan.classroom||plan.stair;
 return relative(x,y,r.x,r.y,r.a)
}
function makeHallSlab(plan,opening){
 const poly=ring=>ring.map(([x,y])=>new T.Vector2(x,y));
 const shape=new T.Shape(poly(plan.rings[0]));
 for(const ring of plan.rings.slice(1))shape.holes.push(new T.Path(poly(ring)));
 if(opening&&plan.stairs){
  for(const {at} of plan.stairs){
   shape.holes.push(new T.Path(poly([at(-1.87,0),at(1.87,0),at(1.87,5.02),at(-1.87,5.02)])))
  }
 }else if(opening){
  const at=plan.stair.at,L=flightRun/2;
  const [left,right]=plan.library?[-.17,2.35]:[.36,1.82];
  shape.holes.push(new T.Path(poly([at(-L,left),at(L,left),at(L,right),at(-L,right)])))
 }
 const depth=plan.slabDepth??.39,geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,steps:1});
 geo.rotateX(-Math.PI/2);geo.translate(0,-depth,0);
 return geo
}
// Instanced round sections, including the curved returns and wall brackets.
// A flight spans storeys, so its rails must stay visible like the treads.
function railBatch(capacity){
 const m=batch(new T.CylinderGeometry(1,1,1,10),capacity,new T.MeshStandardMaterial({
  metalness:.34,roughness:.32,envMap:study.polished,envMapIntensity:.46,emissive:0x212322
 }));
 m.name='楼梯与外廊 · 金属扶手';
 const tube=(color,r,a,b)=>limb(m,new V(...a),new V(...b),r,color,actorRoot.matrix);
 tube.finish=()=>finishBankBatch(m);
 return tube
}
function libraryFlight(plan,floor,b,level){
 const L=flightRun/2,run=flightRun/risers,rise=hallRise/risers;
 const rail=railBatch(96),steel=0x9da7ae,stone=0xcac5bb;
 const endpoints=[-.17,2.35];
 if(floor<plan.count){
  for(let i=0;i<risers;i++){
   const u=(i+.5)*run-L,h=(i+1)*rise;
   part(b,stone,u,h-.044,-1.09,run+.043,.088,2.52);
   part(b,0x827d73,u-run/2+.032,h+.001,-1.09,.021,.005,2.45);
   if(i%3===0)for(const t of endpoints)rail(steel,.021,[u,h-.05,-t],[u,h+1.01,-t])
  }
  for(const t of endpoints){
   const z=-(t<0?t+.34:t-.34);
   part(b,0x596064,0,hallRise/2-.13,z,Math.hypot(flightRun,hallRise),.162,.11,0,0,Math.atan2(hallRise,flightRun));
   for(const h of [.24,.40,.56,.72,.88,1.09])rail(steel,h>1?.038:.012,[-L,h,-t],[L,h+hallRise,-t])
  }
 }
 if(floor>1){
  for(const t of endpoints){
   for(let j=0;j<=6;j++)rail(steel,.021,[-L+j*flightRun/6,0,-t],[-L+j*flightRun/6,1.04,-t]);
   for(const h of [.21,.37,.53,.69,.85,1.04])rail(steel,h>1?.038:.011,[-L,h,-t],[L,h,-t])
  }
  if(floor===plan.count)for(const h of [.22,.42,.62,.82,1.04])rail(steel,h>1?.038:.012,[-L,h,.17],[-L,h,-2.35])
 }
 rail.finish();
 // The upper landing remains visible from the lower flight.
 origin(235.73,173.91,-Math.PI/2,level);
 for(const x of [-.756,.756])part(b,steel,x,3.313,0,.015,.504,.015);
 part(b,0xecebe5,0,2.882,0,2.28,.496,.068);
 part(b,0x244568,-.882,2.882,.041,.522,.496,.028);
 part(b,0x407eab,.262,2.651,.041,1.756,.036,.028);
 labelSign(floor+'F',-.881,2.868,.061,.428,.26,'#ffffff');
 labelSign(['服务大厅','工业技术图书','社会科学图书','电子阅览室'][floor-1]+'  →',.268,2.898,.04,1.51,.164,'#213c52')
}
function buildStair(plan,floor,b,level){
 const {x,y,a}=plan.stair;
 origin(x,y,a,level);
 if(plan.library)return libraryFlight(plan,floor,b,level);
 const run=flightRun/risers,rise=hallRise/risers,L=flightRun/2;
 const partAt=(color,s,h,t,w,H,D,angle=0)=>part(b,color,s,h,-t,w,H,D,0,0,angle);
 if(floor<plan.count){
  // Solid overlapping treads form a continuous flight; leave headroom below.
  for(let i=0;i<risers;i++){
   const s=(i+.5)*run-L,h=(i+1)*rise;
   partAt(0xb2ada5,s,h-.17,1.09,run+.001,.34,1.46);
   partAt(0xe7ba67,s-run/2+.024,h+.003,1.09,.044,.006,1.45);
   if(i%2===0)partAt(0x294956,s,h+.48,.36,.045,1.02,.055)
  }
  for(const t of [.36,1.82])partAt(0x22615e,0,hallRise*.5+1.04,t,Math.hypot(flightRun,hallRise),.077,.079,Math.atan2(hallRise,flightRun))
 }
 if(floor>1){
  // The cutout along the down flight must also be guarded at the upper landing.
  for(let j=0;j<=11;j++)partAt(0x294956,j*flightRun/11-L,.49,.36,.047,1,.055);
  for(const h of [.45,1])partAt(0x22615e,0,h,.36,flightRun,.068,.079);
  if(floor===plan.count){
   for(const s of [-.71,0,.71])partAt(0x294956,-L,.5,1.09+s,.048,1,.048);
   for(const h of [.45,1])partAt(0x22615e,-L,h,1.09,.068,.068,1.46)
  }
 }
 for(const end of [-1,1]){
  const up=end===-1;
  if(up?floor===plan.count:floor===1)continue;
  const s=end*(L+1.24);
  partAt(0x11645f,s,2.09,1.845,2.09,.58,.11);
  labelSign(floor+'F  '+(up?'上楼 ↑':'下楼 ↓'),s,2.09,-1.778,1.84,.368,'#ffffff')
 }
}
// Side classroom opposite the flight, sized to the available facade depth.
function addClassroom(plan,floor,b,level){
 if(!plan.classroom)return;
 const {x,y,a,depth}=plan.classroom;
 origin(x,y,a,level);
 const box=(c,...args)=>part(b,c,...args);
 const wall=0xf3f1e8;
 for(const s of [-3.6,3.6])box(wall,s,1.78,(depth+1.97)/2,.16,3.56,depth-1.91);
 box(wall,0,1.78,depth,7.36,3.56,.16);
 box(0x204e49,0,1.75,depth-.095,4.42,1.54,.065);
 box(0xc9b698,0,.965,depth-.165,4.56,.065,.19);
 box(0xfdf9df,0,3.48,(depth+1.97)/2,2.2,.09,.37);
 for(const side of [-1,1])for(let d=3.34;d<depth-1.15;d+=1.28){
  const u=side*1.91;
  box(0xc69663,u,.745,d,2.03,.092,.57);
  for(const offset of [-.86,.86])box(0x43545a,u+offset,.35,d,.071,.7,.48);
  box(0x947354,u,.43,d-.46,1.86,.093,.25);
  for(const offset of [-.74,.74])box(0x43545a,u+offset,.195,d-.46,.06,.39,.19)
 }
 // The corridor side of the door faces local -Z.
 origin(x,y,a+Math.PI,level);
 labelSign(floor+'01  教室',0,2.94,-1.825,1.38,.287,'#164b52')
}
function schoolWallSpans(plan,x,y,X,Y){
 const length=Math.hypot(X-x,Y-y),a=Math.atan2(y-Y,X-x),holes=[];
 for(const s of plan.stairs){
  const [u,t]=relative(s.x,s.y,x,y,a);
  if(Math.abs(t)<.012&&u>0&&u<length&&Math.cos(s.a-a)>.999)holes.push(u)
 }
 const spans=[];let start=0;
 for(const u of holes.sort((a,b)=>a-b)){
  if(u-start>1.93)spans.push([start,u-1.91]);
  start=u+1.91
 }
 if(length>start+.01)spans.push([start,length]);
 return spans
}
function classroomGap(plan,x,y,X,Y,b){
 if(!plan.classroom)return false;
 const [s,t]=hallCoords(plan,x,y),[S,T]=hallCoords(plan,X,Y);
 if(Math.abs(t+1.97)>.015||Math.abs(T+1.97)>.015||Math.min(s,S)>-.96||Math.max(s,S)<.96)return false;
 const half=Math.abs(S-s)/2,center=-(s+S)*.5*Math.sign(S-s);
 for(const [lo,hi] of [[-half,center-.96],[center+.96,half]]){
  const w=hi-lo,u=(lo+hi)*.5;
  part(b,0xf3f1e8,u,1.78,-.105,w,3.56,.21);
  part(b,0xcbdbd9,u,.55,.014,w,1.1,.03);
  part(b,0x176377,u,1.14,.03,w,.046,.03)
 }
 part(b,0xf3f1e8,center,3.06,-.08,1.92,1,.23);
 for(const u of [-.96,.96])part(b,0x405765,center+u,1.29,-.08,.092,2.58,.28);
 part(b,0x405765,center,2.56,-.08,2,.09,.28);
 return true
}
function showStorey(n){
 const h=hall;
 h.floor=n;h.level=h.base+(n-1)*(h.rise??hallRise);h.path=h.levels[n-1].path;
 if(h.dining)h.tables=h.levels[n-1].tables;
 place=h.row[0]+' · '+n+'楼';
 $('currentFloor').textContent=n+' / '+h.count+' 层';
 $('floorUp').disabled=n===h.count;$('floorDown').disabled=n===1;
 for(let j=0;j<h.count;j++){
  for(const mesh of h.levels[j].labels)mesh.visible=j===n-1
 }
}
function storeySpace(h,x,y,camera=false){
 const [s,t]=hallCoords(h,x,y),L=flightRun/2;
 const left=h.library?.14:.62,right=h.library?2.04:1.51;
 if(h.flight)return t>=(camera?left-.12:left)&&t<=(camera?right+.12:right)&&Math.abs(s)<=L+.22;
 if(Math.abs(s)<=L+.16&&t>(h.library?-.4:.11)&&t<(h.library?2.58:2.04)){
  if(t<left||t>right)return false;
  if(!camera&&Math.abs(s)<L-.23)return false;
  if(s<=0&&h.floor>=h.count||s>0&&h.floor===1)return false
 }
 if(h.library)return librarySpace(h,x,y,camera);
}
function classroomSpace(h,x,y,camera=false){
 const [s,t]=hallCoords(h,x,y),depth=h.classroom.depth;
 if(Math.abs(s)<3.78&&t< -1.44){
  const z=-t;
  if(z<2.53)return Math.abs(s)<.61;
  if(z>=depth-.42||Math.abs(s)>3.2)return false;
  if(!camera&&Math.abs(s)>.60)for(let d=3.34;d<depth-1.15;d+=1.28){
   if(z>d-.84&&z<d+.54)return false
  }
  return true
 }
 return undefined
}
function advanceStair(){
 const h=hall;if(!h?.stair)return;
 const [s,t]=hallCoords(h,px,py),L=flightRun/2;
 if(!h.flight&&t>=(h.library?.14:.62)&&t<=(h.library?2.04:1.51)&&Math.abs(s)<L){
  if(s<0&&h.floor<h.count)h.flight=h.floor;
  if(s>=0&&h.floor>1)h.flight=h.floor-1;
 }
 if(!h.flight)return;
 const lower=h.flight;
 if(Math.abs(s)>=L){
  h.flight=0;showStorey(s<0?lower:lower+1);ground=h.level;return
 }
 const step=Math.min(risers,Math.floor((s+L+.0005)*risers/flightRun)+1);
 h.level=h.base+(lower-1)*hallRise+step*hallRise/risers;
 ground=h.level;
 $('currentFloor').textContent=lower+' ↔ '+(lower+1)+' 层';
 $('floorUp').disabled=$('floorDown').disabled=true
}
function pointToStair(delta){
 const h=hall;
 if(h.flight||h.floor+delta<1||h.floor+delta>h.count)return;
 // A shortcut to the landing on this floor, never a vertical teleport.
 [px,py]=h.stair.at(-delta*(flightRun/2+1.13),1.065);
 yaw=h.stair.a+delta*Math.PI/2;orbit=0;pitch=delta>0?-.19:.36;
 ground=h.level;resetMotion();
 announce('沿台阶向前走'+(delta>0?'上楼':'下楼')+' · W 或摇杆')
}
// A few exported buildings still contain older walls across the walkable
// hall. Only suppress meshes intersecting the new interior while inside.
function maskOldHalls(h,root){
 const ring=h.rings[0],bounds=new T.Box3();
 const check=h.doors.length===2?{...h,path:[h.doors[0],...h.path,h.doors[1]]}:h;
 for(const [x,y] of ring){
  bounds.expandByPoint(new V(x,h.base,-y));
  bounds.expandByPoint(new V(x,h.base+h.count*hallRise,-y))
 }
 const box=new T.Box3();
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry.index||!o.layers.mask||!o.geometry.drawRange.count)return;
  const name=o.name||o.parent.name;
  if(!/楼|学院|教学|中心|十一教|场景细节|宿舍|翼|窗扇/.test(name))return;
  const g=o.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  if(!bounds.intersectsBox(box.copy(g.boundingBox).applyMatrix4(o.matrixWorld)))return;
  if(overlapsSchool(check,o)){h.shells.push([o,o.layers.mask]);o.layers.mask=0}
 })
}
function overlapsSchool(h,o){
 if(!o.isMesh||o.isInstancedMesh||!o.geometry.index||!o.geometry.drawRange.count)return false;
 const g=o.geometry;
 if(!g.boundingBox)g.computeBoundingBox();
 const bounds=new T.Box3().copy(g.boundingBox).applyMatrix4(o.matrixWorld);
 const pos=g.attributes.position,ix=g.index.array,raw=pos.array;
 const tr=new T.Triangle(),matrix=new T.Matrix4(),test=new T.Box3(),unit=new T.Box3();
 function room(x,y,a,half,depth){
  const high=h.count*hallRise;
  unit.min.set(-half,.18,-depth);unit.max.set(half,high-.52,depth);
  matrix.makeRotationY(-a).setPosition(x,h.base,-y);
  if(!bounds.intersectsBox(test.copy(unit).applyMatrix4(matrix)))return false;
  // Reject distant faces in mesh space before transforming vertices.
  test.applyMatrix4(o.matrixWorld.clone().invert());
  const lo=test.min,hi=test.max;
  matrix.invert().multiply(o.matrixWorld);
  const end=Math.min(ix.length,g.drawRange.start+g.drawRange.count);
  for(let i=g.drawRange.start;i<end;i+=3){
   const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
   if(Math.min(raw[a],raw[b],raw[c])>hi.x||Math.max(raw[a],raw[b],raw[c])<lo.x||
      Math.min(raw[a+2],raw[b+2],raw[c+2])>hi.z||Math.max(raw[a+2],raw[b+2],raw[c+2])<lo.z||
      Math.min(raw[a+1],raw[b+1],raw[c+1])>hi.y||Math.max(raw[a+1],raw[b+1],raw[c+1])<lo.y)continue;
   tr.a.fromBufferAttribute(pos,ix[i]).applyMatrix4(matrix);
   tr.b.fromBufferAttribute(pos,ix[i+1]).applyMatrix4(matrix);
   tr.c.fromBufferAttribute(pos,ix[i+2]).applyMatrix4(matrix);
   if(unit.intersectsTriangle(tr))return true
  }
  return false
 }
 for(let i=1;i<h.path.length;i++){
  const [x,y]=h.path[i-1],[X,Y]=h.path[i];
  if(room((X+x)/2,(Y+y)/2,Math.atan2(y-Y,X-x),Math.hypot(X-x,Y-y)/2,1.92))return true
 }
 for(const s of h.stairs)if(room(...s.at(0,2.5),s.a,1.84,2.5))return true;
 const c=h.classroom;
 return c&&room(...c.at(0,-(c.depth+1.97)/2),c.a,3.59,(c.depth-1.97)/2)
}
// Keep structural plans available to AI on every floor. The surveyed exterior
// has its own roofs, courtyard gaps, walkways and solid pillars.
const schoolStructures=new Map(),elevenPlans=[];
function prepareSchoolStructures(){
 for(const row of buildingRegister){
  const id=row[8],dining=diningPlans[id];
  if(!isTeachingHall(id)&&!dining)continue;
  const plan=dining?planDining(row):Eleven.mainWing.test(row[0])?Eleven.wingPlan(row,site,fromSite):planHall(row),g=gates89.find(q=>q.id===id);
  plan.structure=buildStructure(plan,makeHallSlab,hallDistance,(x,y)=>{
   if(g&&Math.abs(local89(g,x,y)[0])<g.width+1)return true;
   return plan.doors.some(([a,b])=>Math.hypot(x-a,y-b)<2.5)
  });
  schoolStructures.set(id,plan);
  if(plan.eleven){
   site.halls[id]=plan.path;
   elevenPlans.push(plan);
   scene.add(plan.structure.frame)
  }
 }
}
// The three shells already have open portals and real slabs. Keep the
// world coordinates and facing on entry instead of warping to a proxy hall.
function wingAt(x,y){
 if(x<102||x>216||y< -58||y>61)return;
 return elevenPlans.find(p=>p.structure.supports(x,y,1))
}
function syncEleven(){
 if(hall?(!hall.eleven||hall.track||hall.floor!==1):(!foot74()||shore74.wet))return;
 const plan=wingAt(px,py);
 if(hall?.row===plan?.row)return;
 const transition=()=>{
  if(hall){clearHall();ground=supportedHeight(px,py);place='十一教 · 连廊'}
  if(plan){
   buildHall(plan.row,1);
   hall.back=plan.exit;ground=hall.level
  }
  viewFloor=ground;followDistance=0;lastRadar=-100;refreshHud()
 };
 if(challenges.solo)challenges.solo.crossWing(transition);else transition()
}
function wingSpace(h,x,y,floor,camera=false,bot=false){
 const r=camera?.14:.31;
 if(h.structure.blocked(x,y,r)||!Eleven.partitionClear(h,x,y,r))return false;
 const step=canStep(h,x,y,camera);
 if(step!==undefined)return !bot&&step;
 if(h.track&&stairAt(h,px,py)?.t>.03)return false;
 if(!h.structure.supports(x,y,1))return false;
 // The same shell openings and windows repeat at each storey.
 if(!bot&&!clearBody(x,y,h.base,r))return false;
 if(floor>1&&(!h.structure.supports(x+r,y,1)||!h.structure.supports(x-r,y,1)||
               !h.structure.supports(x,y+r,1)||!h.structure.supports(x,y-r,1)))return false;
 return true
}
function buildWingLevel(h,floor){
 const level=h.base+(floor-1)*h.rise,k=h.rise/storey;
 const start=scene.children.length;
 const b=batch(new T.BoxGeometry(),1200,new T.MeshStandardMaterial({roughness:.68,emissive:0x373731}));
 b.name=h.row[0]+' · '+floor+'F 楼内走廊和教室';
 const tube=railBatch(260),box=(c,...args)=>part(b,c,...args);
 function stairOrigin(...p){
  origin(...p);actorRoot.scale.y=k;actorRoot.updateMatrix()
 }
 for(const s of h.stairs)makeStair(s,level,floor,h.count,stairOrigin,box,labelSign,tube,true);
 Eleven.furnish(h,floor,level,origin,box,labelSign);
 tube.finish();finishBankBatch(b);
 h.levels.push({path:h.path,labels:scene.children.slice(start).filter(o=>!o.isInstancedMesh)})
}
function activateInterior(h,start){
 // The cached indoor frame belongs to the occupied building only. Exclude
 // it from the temporary meshes that clearHall disposes on every exit.
 h.meshes=scene.children.slice(start);
 if(!h.eleven)scene.add(h.structure.frame);
 hall=h
}
function schoolSpace(h,x,y,floor,radius){
 const s=h.structure;
 return !s||!s.blocked(x,y,radius)&&(floor===1||stairAt(h,x,y)||s.supports(x,y,floor))
}
function buildHall(row,floor){
 const dining=!!diningPlans[row[8]];
 $('floorUp').textContent=dining?'上楼':'找上行';
 $('floorDown').textContent=dining?'下楼':'找下行';
 if(dining)return buildDining(row,floor);
 if(!isTeachingHall(row[8]))return buildDormHall(row,floor);
 const h={...schoolStructures.get(row[8]),levels:[]},start=scene.children.length;
 h.shells=[];if(!h.eleven)maskOldHalls(h,world);
 for(let j=1;j<=h.count;j++)(h.eleven?buildWingLevel:buildHallStorey)(h,j)
 activateInterior(h,start);lobbyBatch.visible=false;
 showStorey(clamp(floor,1,h.count));$('storeys').hidden=false
}
function buildHallStorey(plan,floor){
 const {row,doors}=plan,level=plan.base+hallRise*(floor-1),path=plan.path.slice();
 const exits=floor===1&&doors.length===2;
 if(exits){
  path.unshift(doors[0].slice(0,2));path.push(doors[1].slice(0,2))
 }
 const start=scene.children.length;
 const mat=scanned(new T.MeshStandardMaterial({roughness:.68,emissive:0x393734}));
 const b=batch(new T.BoxGeometry(),2600,mat),panes=batch(new T.BoxGeometry(),350,new T.MeshStandardMaterial({roughness:.27,metalness:.29,envMap:study.polished,envMapIntensity:.39}));
 const box=(c,...p)=>part(b,c,...p);
 const white=0xf3f1e8,trim=0x495762,oak=0x9f6446,blue=0x176377;
 const edges=[[],[]];
 // Miter both edges of a bent corridor; keep the corners open.
 for(let i=0;i<path.length;i++){
  const [x,y]=path[i],angles=[];
  if(i)angles.push(Math.atan2(y-path[i-1][1],x-path[i-1][0]));
  if(i+1<path.length)angles.push(Math.atan2(path[i+1][1]-y,path[i+1][0]-x));
  const a=angles[0],d=Math.atan2(Math.sin(angles.at(-1)-a),Math.cos(angles.at(-1)-a))*.5;
  for(let j=0;j<2;j++){
   const k=(j?1:-1)*1.97/Math.cos(d);
   edges[j].push([x-k*Math.sin(a+d),y+k*Math.cos(a+d)])
  }
 }
 const outline=edges[1].concat(edges[0].reverse());
 const tube=railBatch(224);
 for(const s of plan.stairs)makeStair(s,level,floor,plan.count,origin,box,labelSign,tube,true);
 tube.finish();
 addClassroom(plan,floor,b,level);
 let num=0;
 for(let j=0;j<outline.length;j++){
  const [x,y]=outline[j],[X,Y]=outline[(j+1)%outline.length],len=Math.hypot(X-x,Y-y);
  origin((x+X)/2,(y+Y)/2,Math.atan2(y-Y,X-x),level);
  for(const [left,right] of schoolWallSpans(plan,x,y,X,Y)){
   const a=Math.atan2(y-Y,X-x),mid=(left+right)/2;
   const [cx,cy]=fromSite(x,y,a,mid,0);
   const [u,v]=fromSite(x,y,a,left,0),[U,V]=fromSite(x,y,a,right,0);
   const len=right-left;
   origin(cx,cy,a,level);
   if(classroomGap(plan,u,v,U,V,b)||gap89(row,floor,u,v,U,V,b))continue;
  if(exits&&(j+1)%path.length===0){
   for(const s of [-1,1])box(white,s*1.63,1.4,0,.67,2.8,.22);
   box(white,0,3.18,0,len,.82,.23);
   box(0x166b59,0,3.05,.145,2.14,.395,.09);
   labelSign('安全出口  EXIT',0,3.05,.2,1.74,.24,'#ffffff');
   continue
  }
  box(white,0,1.78,-.105,len+.1,3.57,.21);
  box(0xcbdbd9,0,.55,.012,len,1.1,.031);
  box(trim,0,.077,.035,len,.154,.046);
  box(blue,0,1.137,.03,len,.046,.035);
  box(trim,0,.006,.237,len,.012,.26);
  if((j+1)%path.length===0){
   box(blue,0,2.91,.085,3.21,.63,.09);
   labelSign(floor+'F  ·  '+row[0].split(/[（ ·]/)[0],0,2.91,.136,2.98,.434,'#fff8df');
   for(let s of [-1,1]){
    box(trim,s*.58,1.27,.067,1.16,2.54,.094);
    part(panes,0x6995a2,s*.58,1.43,.126,1.045,2,.041);
    box(white,s*.114,1.12,.19,.038,.57,.044)
   }
   continue
  }
  if(len<4.65)continue;
  const count=Math.max(1,Math.round(len/6.5)),span=len/count;
  for(let k=0;k<count;k++){
   const u=(k+.5)*span-len/2;
   box(trim,u-1.36,1.22,.064,1.36,2.44,.111);
   box(oak,u-1.36,1.174,.126,1.22,2.348,.04);
   part(panes,0x416474,u-1.59,1.707,.157,.405,.862,.041);
   box(0xe4c387,u-.92,1.06,.21,.207,.042,.093);
   box(blue,u-.28,1.71,.065,.62,.281,.062);
   num++;if(k===0)labelSign(String(100*floor+num+1),u-.28,1.71,.107,.484,.208,'#ffffff');
   box(trim,u+.99,1.936,.064,1.82,1.44,.094);
   for(let s of [-1,1])part(panes,0x587681,u+.99+s*.442,1.94,.117,.817,1.308,.03);
   box(white,u+.99,1.203,.126,1.98,.089,.248);
   box(white,u,3.42,.153,span,.22,.31);
   // Keep floor trim and ceiling lights clear of the stairwell opening.
   if(j<path.length-1){
    box(0x979c99,u,3.495,1.97,.49,.082,1.63);
    box(0xfffbe4,u,3.442,1.97,.417,.037,1.47);
    for(let t=0;t<5;t++)box(0xa89f90,u+t*span/5,.004,1.97,.009,.007,3.93)
   }
  }
 }
 }
 finishBankBatch(b);finishBankBatch(panes);
 b.name=row[0]+' · '+floor+'F 楼梯、走廊与教室';
 plan.levels.push({path,labels:scene.children.slice(start).filter(o=>!o.isInstancedMesh)})
}
// Public reader services by floor: https://www.guet.edu.cn/lib/4632/list.htm
// Interior proportions, shelving, atrium and furniture are illustrative.
const libraryZones=[
 ['服务总台 · 自助文印','TP 自动化与计算机','资源建设 · 学科与技术服务'],
 ['展览展示 · 研讨间','工业技术','自然科学 · 综合与外文图书'],
 ['报告厅 · 咖啡厅 · 接待室','社会科学 · 哲学与经管','语言文学 · 艺术与史地'],
 ['报告厅 · 会议与文化建设','密集书库','电子阅览 · 期刊 · 研讨间 Ⅴ–ⅩⅢ']
];
function librarySpace(h,x,y,camera){
 const r=camera?.15:.35;
 if(!inside74(h.rings[0],x,y))return false;
 for(const [u,v] of [[r,0],[-r,0],[0,r],[0,-r]])if(!inside74(h.rings[0],x+u,y+v))return false;
 if(h.floor>1&&Math.abs(x-211)<12+r&&Math.abs(y-175)<13+r)return false;
 return !h.levels[h.floor-1].blocks.some(([X,Y,w,d])=>Math.abs(x-X)<w+r&&Math.abs(y-Y)<d+r)
}
function enterLibrary(inMatch=false){
 if(driving||aboard||race){announce('请先下车或结束比赛');return false}
 if(riding)toggleVehicle();
 if(!inMatch)applyLanding(254,175,-Math.PI/2);pitch=.095;
 const row=db.find(r=>r[8]==='r10058079');
 const ring=site.libOutline,well=[[199,162],[223,162],[223,188],[199,188]];
 const h={row,library:true,rings:[ring],count:4,base:1.58,flight:0,levels:[],shells:[],
  back:[281,175,-Math.PI/2,'图书馆'],stair:{x:240,y:175,a:Math.PI,at:(s,t)=>[240-s,175-t],depth:0}};
 const mask=o=>{if(o){h.shells.push([o,o.layers.mask]);o.layers.mask=0}};
 mask(objects['图书馆']);mask(objects['图书馆 · 金色馆名']);
 for(const edge of study.detail.children)mask(edge);
 // The base scene also carries a separate contour mesh for the lettering.
 mask(objects['场景细节']||world.getObjectByName('场景细节'));
 lastEye.setScalar(Infinity);
 const start=scene.children.length;
 const full=makeHallSlab(h,false),open=makeHallSlab({...h,rings:[ring,well]},true);
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const paint=tile.getContext('2d');
 paint.fillStyle='#b6b5af';paint.fillRect(0,0,256,256);
 paint.fillStyle='#fcfbf9';paint.fillRect(1,1,254,254);
 const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
 map.repeat.set(.84,.84);map.anisotropy=4;
 const mat=new T.MeshStandardMaterial({map,color:0xbcb9b1,emissive:0x262729,roughness:.18,envMap:study.polished,envMapIntensity:.56});
 // Bright soffit on downward faces without adding lights to the whole scene.
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
   '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(.27,.275,.29)*step(.96,-inverseTransformDirection(normal,viewMatrix).y);')
 };
 for(let i=0;i<=4;i++){
  const m=new T.Mesh(i===0||i===4?full:open,mat);
  m.name='图书馆 · '+(i===4?'顶板':(i+1)+'F 楼板');
  m.position.y=h.base+i*hallRise;m.receiveShadow=true;scene.add(m);
  if(i<4)libraryStorey(h,i+1,m.position.y)
 }
 hall=h;h.meshes=scene.children.slice(start);lobbyBatch.visible=false;
 showStorey(1);ground=h.level;$('storeys').hidden=false;
 $('floorUp').textContent='找上行';$('floorDown').textContent='找下行';
 refreshHud();if(!inMatch)announce('图书馆 · 入口大厅　沿楼梯通往 2–4 层');return true
}
function libraryStorey(h,n,level){
 const blocks=[],zones=libraryZones[n-1],accent=[0,0x176260,0x205378,0x8a4435,0x39516a][n];
 const boxes=(size,glow=0x34302a)=>batch(new T.BoxGeometry(),size,new T.MeshStandardMaterial({roughness:.63,emissive:glow}));
 const frame=boxes(1180,0x272728),glass=batch(new T.BoxGeometry(),64,new T.MeshStandardMaterial({color:0x99cbd3,transparent:true,opacity:.115,depthWrite:false}));
 buildStair(h,n,frame,level);origin(0,0,0,level);
 const start=scene.children.length,b=boxes(580,0x201817);
 const oak=0xb37847,walnut=0x573827,ivory=0xf2e8ce;
 const box=(color,x,y,z,w,H,d)=>part(b,color,x,z,-y,w,H,d);
 const block=(x,y,w,d)=>blocks.push([x,y,w/2,d/2]);
 const sign=(x,y,z,text,w,a=-Math.PI/2)=>{
  origin(x,y,a,level);part(b,accent,0,z,0,w,.64,.095);
  if(z>2.5)for(const side of [-1,1])part(b,0x80888b,w*.39*side,(3.56+z)/2,0,.018,3.56-z,.018);
  labelSign(text,0,z,.055,w-.24,.366,'#ffffff');
  if(z>2.5){origin(x,y,a+Math.PI,level);labelSign(text,0,z,.055,w-.24,.366,'#ffffff')}
  origin(0,0,0,level)
 };
 const ring=h.rings[0];
 for(let j=0;j<ring.length;j++){
  const [x,y]=ring[j],[X,Y]=ring[(j+1)%ring.length],L=Math.hypot(X-x,Y-y);
  if(L<.01)continue;
  origin((x+X)/2,(y+Y)/2,Math.atan2(y-Y,X-x),level);
  const open=n>=3&&x>265&&X>265&&y>180&&Y<180;
  const sill=open?1.07:.145;
  part(frame,0xd6d6d1,0,sill/2,0,L+.022,sill,.237);
  part(frame,0x4c5154,0,.055,.125,L,.11,.025);
  part(frame,ivory,0,3.454,0,L+.042,.245,.35);
  if(open)continue;
  part(glass,0xffffff,0,1.743,0,L,3.22,.041);
  part(frame,0xb8bfbd,0,2.305,0,L,.083,.152);
  const bays=Math.ceil(L/2.92);
  for(let i=0;i<bays;i++)part(frame,0xc3c8c6,i*L/bays-L/2,1.743,0,.102,3.23,.193);
  if(j>=2&&j<=6){
   for(const z of [.21,.37,.53,.69,.85,1.04])part(frame,0x8d999c,0,z,.329,L,z>1?.066:.018,z>1?.07:.018);
   for(let i=0;i<bays*2;i++)part(frame,0x8d999c,i*L/(bays*2)-L/2,.518,.329,.047,1.036,.047)
  }
 }
 origin(0,0,0,level);
 for(const x of [181,199,223,244])for(const y of [154,196]){
  part(frame,0xd6d4ce,x,1.8,-y,.72,3.6,.72);block(x,y,.72,.72);
  part(frame,0x413d3c,x,.094,-y,.765,.188,.765);
  part(frame,0xb49678,x,1.875,-y,.756,.862,.756);
  part(frame,accent,x,1.875,-y,.764,.56,.492)
 }
 if(n>1)for(const side of [-1,1])for(const z of [.27,1.07]){
  part(frame,walnut,211,z,-175-side*13,24,.09,.11);
  part(frame,walnut,211+side*12,z,-175,.11,.09,26)
 }
 if(n>1)for(let i=-12;i<=12;i+=2)for(const side of [-1,1]){
  part(frame,0x435960,211+i,.55,-175-side*13,.055,1.1,.055);
  part(frame,0x435960,211+side*12,.55,-175-i,.055,1.1,.055)
 }
 const room=readingRoom({h,n,level,batch,part,origin,box,block,labelSign,finish:finishBankBatch,ceiling:hallRise-.39});
 sign(246,175,2.93,n+'F   A区  '+zones[0],7.4);
 for(const [k,y] of [[1,149],[2,201]]){
  sign(229,y+(k===1?4.55:-4.55),2.825,(k===1?'B':'C')+'区   '+zones[k],5.4,k===1?0:Math.PI);
  const reading=n===4&&k===2,office=n===1&&k===2;
  const codes=[['TP','TN'],['T','O'],['F','I'],['Z','K']][n-1];
  for(let row=0;row<(office?1:n===4&&k===1?10:6);row++){
   const x=190+row*(n===4&&k===1?2.55:4.4);
   for(const Y of [y,y+(k===1?-10:10)])room.shelf(x,Y,codes[k-1]+(row+1))
  }
  for(const x of [219,224,229,234,239])for(const Y of [y,y+(k===1?-4.65:4.65),y+(k===1?-9.3:9.3)])room.desk(x,Y,reading||office)
 }
 if(n===1||n===3){
  block(233,181,1.65,8);box(oak,233,181,.57,1.65,1.14,8);box(ivory,233,181,1.18,1.78,.1,8.1);
  sign(233.9,181,.75,n===1?'服务总台':'咖啡厅',3.5);
  for(let y=178;y<=184;y+=2)box(0x233d49,233,y,1.49,.11,.57,.86);
  if(n===1)for(const y of [164,166,168]){
   block(233,y,1,1);box(ivory,233,y,.72,1,1.44,1);box(accent,233.52,y,1,.06,.48,.71)
  }
 }
 if(n===2)for(let i=0;i<6;i++)room.booth(164+i*4,i);
 room.finishRoom();
 if(n>=3){
  block(163,175,.4,12);box(0x254158,163,175,1.7,.36,3.3,12);
  sign(163.24,175,1.89,'花江图书馆  ·  报告厅',6);
  for(let x=167;x<=180;x+=2)for(let y=168;y<=182;y+=1.2){
   if(Math.abs(y-175)<1.4)continue;
   block(x,y,.88,.88);box(accent,x,y,.35,.86,.7,.85);box(walnut,x+.4,y,.82,.09,.86,.85)
  }
 }
 for(const m of [frame,glass,b]){finishBankBatch(m);m.name='图书馆 · '+n+'F '+(m===b?'阅览与服务区':'中庭与外墙')}
 h.levels.push({path:[],blocks,labels:scene.children.slice(start).filter(o=>o!==frame&&o!==glass)})
}
// Local x runs along the open gallery, positive y points out of the building.
const residences=new Map(),residenceNames=new Map(),residenceGrid=new Map();
function planResidences(){
 // Adjacent wings share an end wall. Recess each side entrance by half the
 // landing width so an exit never drops the player inside the next section.
 const ends=[];
 for(const row of db)if(row[5]==='学生公寓')for(const door of site.doors[row[8]]||[])ends.push({row,door,move:0});
 for(const e of ends)for(const f of ends){
  if(e.row===f.row)continue;
  const [x,y,a]=e.door,[u,v,b]=f.door;
  if(Math.hypot(x-u,y-v)<2&&Math.cos(a-b)<-.96)e.move=3.36
 }
 for(const {row,door,move} of ends)if(move){
  const doors=site.doors[row[8]],path=site.halls[row[8]],i=doors.indexOf(door);
  const [x,y,a]=door;
  [door[0],door[1]]=fromSite(x,y,a,0,-move);
  path[i]=fromSite(x,y,a,0,-move-2)
 }

 for(const row of db){
  if(row[5]!=='学生公寓')continue;
  const doors=site.doors[row[8]];if(!doors?.length)continue;
  const [A,B]=doors,L=Math.hypot(A[0]-B[0],A[1]-B[1]);
  const x=(A[0]+B[0])/2,y=(A[1]+B[1])/2,a=Math.atan2(B[1]-A[1],A[0]-B[0]);
  const mid=[...fromSite(x,y,a,0,1.97),a];if(doors.length===2)doors.push(mid);
  const plan={x,y,L,a,row,base:contour(row[1],row[2])+.52};
  residences.set(row[8],plan);residenceNames.set(row[0],plan)
 }
 openResidences(world)
}
// Slice the old glazed facade back to the room wall. Preserve all attributes
// of the roof and rear wings, including on streamed window meshes.
function openResidences(root){
 if(!residences.size)return;
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry.index||o.geometry.userData.openGallery)return;
  let name=o.name.replace(/^窗扇 · /,'').replace(/ · (端墙窗与外阳台|立面.*)$/,'');
  const q=residenceNames.get(name);if(!q)return;
  const g=o.geometry,p=g.attributes.position,src=g.index.array,attrs=Object.values(g.attributes);
  const signed=new Float32Array(p.count),extra=attrs.map(()=>[]),out=[],sn=Math.sin(q.a),cs=Math.cos(q.a);
  let next=p.count;
  for(let i=0;i<p.count;i++){
   const dx=p.getX(i)-q.x,dy=-p.getZ(i)-q.y;
   signed[i]=Math.min(dx*sn+dy*cs+2.11,q.L/2+5.48-Math.abs(dx*cs-dy*sn))
  }
  function cut(i,j){
   const t=signed[i]/(signed[i]-signed[j]);
   for(let k=0;k<attrs.length;k++){
    const a=attrs[k],n=a.itemSize;
    for(let l=0;l<n;l++){
     const v=mix(a.array[i*n+l],a.array[j*n+l],t);
     extra[k].push(a.array instanceof Float32Array?v:Math.round(v))
    }
   }
   return next++
  }
  for(let i=0;i<src.length;i+=3){
   const a=src[i],b=src[i+1],c=src[i+2];
   if(Math.max(signed[a],signed[b],signed[c])<=0){out.push(a,b,c);continue}
   if(Math.min(signed[a],signed[b],signed[c])>0)continue;
   const poly=[];
   for(let k=0;k<3;k++){
    const u=src[i+k],v=src[i+(k+1)%3];
    if(signed[u]<=0)poly.push(u);
    if((signed[u]<=0)!==(signed[v]<=0))poly.push(cut(u,v))
   }
   for(let k=2;k<poly.length;k++)out.push(poly[0],poly[k-1],poly[k])
  }
  for(let k=0;k<attrs.length;k++)if(extra[k].length){
   const a=attrs[k],arr=new a.array.constructor(a.array.length+extra[k].length);
   arr.set(a.array);arr.set(extra[k],a.array.length);a.array=arr;a.count=next;a.needsUpdate=true
  }
  g.setIndex(out);g.userData.openGallery=true;
  g.computeBoundingBox();g.computeBoundingSphere()
 })
}
function residenceAt(x,y){
 const doors=residenceGrid.get(Math.floor(x/8)*4096+Math.floor(y/8));if(!doors)return;
 let best=Infinity,gate;
 for(const d of doors){
  const [u,t]=relative(x,y,d.x,d.y,d.a);
  if(Math.abs(u)>.94||t<-.76||t>d.end+.18)continue;
  if(Math.abs(t)<best){best=Math.abs(t);gate=d}
 }
 return gate
}
function buildResidenceFronts(){
 const stone=0xcec9bf,steel=0x4a6067,white=0xf3f1eb;
 const shared=new T.BoxGeometry(),paint=new T.MeshStandardMaterial({roughness:.68,emissive:0x211e1b});
 const doors=batch(shared,entries.length*34,paint);
 for(const d of entries){
  const q=residences.get(d.row[8]);if(!q)continue;
  const [X,Y]=fromSite(d.x,d.y,d.a,0,3.15);
  const ground=supportedHeight(X,Y);
  const diff=d.level-ground;
  d.steps=clamp(Math.ceil(Math.abs(diff)/.15),2,12);d.run=2/d.steps;d.rise=diff/d.steps;d.end=3.08;
  for(let i=Math.floor((d.x-4)/8);i<=Math.floor((d.x+4)/8);i++)
   for(let j=Math.floor((d.y-4)/8);j<=Math.floor((d.y+4)/8);j++){
    const k=i*4096+j;if(!residenceGrid.has(k))residenceGrid.set(k,[]);
    residenceGrid.get(k).push(d)
   }
  origin(d.x,d.y,d.a,d.level);
  const box=(...args)=>part(doors,...args);
  box(stone,0,-.14,-.39,2.94,.28,1.38);
  for(let j=0;j<d.steps;j++){
   const h=-d.rise*j,depth=Math.max(.22,diff+h+.12);
   box(stone,0,h-depth/2,-1.08-(j+.5)*d.run,2.94,depth,d.run+.001)
  }
  for(const s of [-1,1]){
   box(white,1.29*s,1.47,0,.4,3,.46);
   box(steel,1.07*s,1.38,0,.075,2.76,.25);
   box(0x315854,.98*s,1.31,.51,.074,2.62,1.04);
   box(0xc0c6c3,.921*s,1.13,.79,.042,.46,.045)
  }
  box(0x195757,0,2.99,0,3.02,.6,.38);box(white,0,3.37,-.51,3.62,.2,1.68);
  // A permanent transom and a clear 1.9 m passage between the two open leaves.
  for(const s of [-1,0,1])box(0xffedba,.54*s,2.98,-.205,.41,.063,.042)
 }
 finishBankBatch(doors);doors.name='公寓 · 门厅及入口踏步';
 for(const q of residences.values()){
  const {x,y,a,L,base,row}=q,half=L/2,n=Math.max(3,Math.round(L/4.6));
  const m=batch(shared,(n*17+48)*row[7]+8,paint);
  const box=(...args)=>part(m,...args);
  q.front=m;origin(x,y,a,base);
  const fence=(lo,hi,h)=>{
   const mid=(lo+hi)/2,w=hi-lo,posts=Math.ceil(w/.64);
   for(const y of [.13,.84,1.12])box(steel,mid,h+y,-1.97,w,.058,.061);
   for(let j=0;j<=posts;j++)box(steel,lo+w*j/posts,h+.56,-1.97,.036,1.12,.037)
  };
  for(let i=0;i<row[7];i++){
   const h=i*storey;
   box(stone,0,h-.135,0,L,.27,4.24);
   box(white,0,h+1.94,2.08,L,3.96,.2);
   box(white,0,h+3.69,-1.94,L,.52,.48);
   if(i)fence(-half,half,h);else{fence(-half,-1.38,h);fence(1.38,half,h)}
   for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5);
    if(i||Math.abs(u)>1.5)box(white,u,h+1.85,-1.93,.27,3.83,.32);
    box(0x45606c,u+.74,h+1.78,1.95,1.57,1.38,.08);
    box(0x58483c,u-.86,h+1.17,1.94,1.04,2.34,.085);
    box(white,u+.74,h+1.76,1.88,.056,1.4,.072)
   }
   if(i)for(const end of [-1,1]){
    for(const y of [.12,.81,1.13])box(steel,end*half,h+y,0,.08,.06,3.94);
    for(let j=-4;j<=4;j++)box(steel,end*half,h+.56,j*.46,.044,1.1,.044)
   }
  }
  box(white,0,storey*row[7]-.14,0,L+.32,.28,4.56);
  finishBankBatch(m);m.name=row[0]+' · 开敞外廊'
 }
}
function pointToReturnStair(delta){
 const h=hall;if(h.track||h.floor+delta<1||h.floor+delta>h.row[7])return;
 const s=h.stairs.reduce((a,b)=>Math.hypot(a.x-px,a.y-py)<Math.hypot(b.x-px,b.y-py)?a:b);
 const a=Math.atan2(s.s,s.c);
 [px,py]=fromSite(s.x,s.y,a,-delta*.93,-1.5);yaw=a;orbit=0;pitch=delta>0?-.09:.32;
 resetMotion();announce('沿台阶走到平台，绕过中间扶手折返')
}

function dormLayout(path,dorm,floor){
 const edges=[[],[]];
 // Miter both edges of a bent corridor; keep the corners open.
 for(let i=0;i<path.length;i++){
  const [x,y]=path[i],angles=[];
  if(i)angles.push(Math.atan2(y-path[i-1][1],x-path[i-1][0]));
  if(i+1<path.length)angles.push(Math.atan2(path[i+1][1]-y,path[i+1][0]-x));
  const a=angles[0],d=Math.atan2(Math.sin(angles.at(-1)-a),Math.cos(angles.at(-1)-a))*.5;
  for(let j=0;j<2;j++){
   const k=(j?1:-1)*1.97/Math.cos(d);
   edges[j].push([x-k*Math.sin(a+d),y+k*Math.cos(a+d)])
  }
 }
 const outline=edges[1].concat(edges[0].reverse());
 const stairs=stairSites(outline,path.length,dorm?1:floor);
 if(dorm){
  for(const s of stairs){
   const offset=s.number===1?2.14:s.len-2.14;
   s.x+=s.c*(offset-s.at);s.y-=s.s*(offset-s.at);s.at=offset
  }
 }
 return {outline,stairs}
}
function buildDormHall(row,floor){
 $('floorUp').textContent='上楼';$('floorDown').textContent='下楼';
 if(diningPlans[row[8]])return buildDining(row,floor);
 const path=site.halls[row[8]].slice(),level=contour(row[1],row[2])+.52+storey*(floor-1);
 const dorm=row[5]==='学生公寓';
 // Upper landings reach the same end walls as the entrance level.
 if(floor===1||dorm){
  const [a,b]=site.doors[row[8]];
  path.unshift(a.slice(0,2));path.push(b.slice(0,2))
 }
 const start=scene.children.length;
 const mat=scanned(new T.MeshStandardMaterial({roughness:.68,emissive:0x393734}));
 const b=batch(new T.BoxGeometry(),4400,mat),panes=batch(new T.BoxGeometry(),350,new T.MeshStandardMaterial({roughness:.27,metalness:.29,envMap:study.polished,envMapIntensity:.39}));
 const box=(c,...p)=>part(b,c,...p);
 const white=0xf3f1e8,trim=0x495762,oak=0x9f6446,blue=0x176377;
 const {outline,stairs}=dormLayout(path,dorm,floor);
 const tube=railBatch(480+Math.ceil((residences.get(row[8])?.L||0)*9));
 if(dorm){
  $('floorUp').textContent='找上行';$('floorDown').textContent='找下行';
  const q=residences.get(row[8]);origin(q.x,q.y,q.a,level);
  for(let j=-q.L/2+.75;j<q.L/2;j+=.8)box(0xb4afa7,j,.003,0,.011,.006,3.93);
  for(let j=-2;j<=2;j++)box(0xb4afa7,0,.003,j*.8,q.L,.006,.011);
  const bays=Math.max(3,Math.round(q.L/5));
  for(let i=1;i<bays;i++)box(white,(i/bays-.5)*q.L,3.383,0,.28,.347,3.94);
  // The service conduit is split at stair doors with the wall below.
 }
 for(const s of stairs)makeStair(s,level,floor,row[7],origin,box,labelSign,tube);
 const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)));
 for(const h of [0,3.56]){
  const surf=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.195,bevelEnabled:false}),new T.MeshStandardMaterial({side:T.DoubleSide,color:h?0xf5f3ea:dorm?0xd5d4ca:0xc8bfae,roughness:h?.8:.26,envMap:study.polished,envMapIntensity:.26}));
  surf.rotation.x=-Math.PI/2;surf.position.y=level+h-(h?0:.195);surf.name=h?'走廊顶板':'走廊实体楼板';surf.receiveShadow=true;scene.add(surf)
 }
 let num=0;
 for(let j=0;j<outline.length;j++){
  const [x,y]=outline[j],[X,Y]=outline[(j+1)%outline.length],len=Math.hypot(X-x,Y-y);
  origin((x+X)/2,(y+Y)/2,Math.atan2(y-Y,X-x),level);
 if(dorm&&j>=path.length&&j<outline.length-1){
  if(floor===1&&j===path.length+1){
   const segment=len/2-1.36,a=Math.atan2(y-Y,X-x);
   for(const s of [-1,1]){
    origin(...fromSite((x+X)/2,(y+Y)/2,a,s*(len-segment)/2,0),a,level);
    gallery(segment,box,tube)
   }
   origin((x+X)/2,(y+Y)/2,a,level);
   box(0x13665c,0,2.99,.24,2.62,.44,.07);labelSign('中门    EXIT',0,2.99,.285,2.27,.285,'#ffffff')
  }else gallery(len,box,tube);
  continue
 }
 if(dorm&&floor>1&&(j+1)%path.length===0){
  for(const y of [.13,1.14])tube(0x949fa5,y>1?.039:.024,[-len/2,y,0],[len/2,y,0]);
  const posts=Math.ceil(len/.145);
  for(let i=0;i<=posts;i++){
   const u=len*(i/posts-.5);
   tube(trim,i%7===0?.026:.013,[u,0,0],[u,1.14,0])
  }
  box(white,0,3.41,0,len,.31,.34);continue
 }
 const openings=stairs.filter(s=>s.j===j);
 const spans=[];let prev=0;
 for(const s of openings){spans.push([prev,s.at-1.86]);prev=s.at+1.86}
 spans.push([prev,len]);
 const length=len;
 for(const [lo,hi] of spans){
  const len=hi-lo;if(len<.025)continue;
  const a=lo/length,q=hi/length;
  origin(mix(x,X,(a+q)/2),mix(y,Y,(a+q)/2),Math.atan2(y-Y,X-x),level);
  if(dorm&&j<path.length-1)box(trim,0,3.02,.11,len,.042,.043);
  if(gap89(row,floor,mix(x,X,a),mix(y,Y,a),mix(x,X,q),mix(y,Y,q),b))continue;
  if(floor===1&&(j+1)%path.length===0){
   for(const s of [-1,1])box(white,s*1.63,1.4,0,.67,2.8,.22);
   box(white,0,3.18,0,len,.82,.23);
   box(0x166b59,0,3.05,.145,2.14,.395,.09);
   labelSign('安全出口  EXIT',0,3.05,.2,1.74,.24,'#ffffff');
   continue
  }
  box(white,0,1.78,-.105,len+.1,3.57,.21);
  box(0xcbdbd9,0,.55,.012,len,1.1,.031);
  box(trim,0,.077,.035,len,.154,.046);
  box(blue,0,1.137,.03,len,.046,.035);
  box(trim,0,.006,.237,len,.012,.26);
  if((j+1)%path.length===0){
   box(blue,0,2.91,.085,3.21,.63,.09);
   labelSign(floor+'F  ·  '+row[0].split(/[（ ·]/)[0],0,2.91,.136,2.98,.434,'#fff8df');
   for(let s of [-1,1]){
    box(trim,s*.58,1.27,.067,1.16,2.54,.094);
    part(panes,0x6995a2,s*.58,1.43,.126,1.045,2,.041);
    box(white,s*.114,1.12,.19,.038,.57,.044)
   }
   continue
  }
  if(len<4.65)continue;
  const count=Math.max(1,Math.round(len/6.5)),span=len/count;
  for(let k=0;k<count;k++){
   const u=(k+.5)*span-len/2;
   box(trim,u-1.36,1.22,.064,1.36,2.44,.111);
   box(oak,u-1.36,1.174,.126,1.22,2.348,.04);
   part(panes,0x416474,u-1.59,1.707,.157,.405,.862,.041);
   box(0xe4c387,u-.92,1.06,.21,.207,.042,.093);
   box(blue,u-.28,1.71,.065,.62,.281,.062);
   labelSign(String(100*floor+(++num)),u-.28,1.71,.107,.484,.208,'#ffffff');
   box(trim,u+.99,1.936,.064,1.82,1.44,.094);
   for(let s of [-1,1])part(panes,0x587681,u+.99+s*.442,1.94,.117,.817,1.308,.03);
   box(white,u+.99,1.203,.126,1.98,.089,.248);
   box(white,u,3.42,.153,span,.22,.31);
   if(j<path.length-1){
    box(0x979c99,u,3.495,1.97,.49,.082,1.63);
    box(0xfffbe4,u,3.442,1.97,.417,.037,1.47);
    for(let t=0;t<5;t++)box(0xa89f90,u+(t-2)*span/5,.002,1.97,.009,.004,3.93);
    if(dorm){
     for(const v of [-.62,-.31,0,.31,.62])box(trim,u+.99+v,1.93,.187,.028,1.39,.029);
     box(0xfff8db,u,2.84,.166,1.17,.079,.12);
     box(0x9e403a,u+span*.45,1.75,.1,.084,3.5,.08)
    }
   
   }
  }
 }
 }
 panes.userData.hallGlass=true;
 finishBankBatch(b);finishBankBatch(panes);
 tube.finish();
 lobbyBatch.visible=false;hall={row,path,level,floor,stairs,dorm,meshes:scene.children.slice(start)};
 if(dorm){
  // openResidences already cut back the facade. Keep the rear wall and
  // balcony supports, replacing just the low-detail gallery inside.
  const m=residences.get(row[8]).front;
  hall.shells=[[m,m.layers.mask]];m.layers.disable(0);
 }
 place=row[0]+' · '+floor+'楼走廊';
 $('currentFloor').textContent=floor+' 层';
 $('floorUp').disabled=floor===row[7];$('floorDown').disabled=floor===1;
 $('storeys').hidden=false
}
function changeFloor(delta){
 if(hall?.stairs?.length)return pointToReturnStair(delta);
 if(hall?.stair){if(resting)toggleRest();return pointToStair(delta)}
 if(!hall)return;
 if(hall.dining&&resting)toggleRest();
 if(hall.track){mobilityNote("请先走到楼梯口");return}
 const {row,floor,back}=hall,f=floor+delta;
 if(f<1||f>row[7])return;
 if(floor===1&&!hall.dining){
  const core=site.halls[row[8]];
  const front=entry89(px,py);
  if(front&&front.d.row===row)[px,py]=point89(front.d,0,front.d.reach);
  else if(hallDistance(px,py,core)>1.4){
   const closest=[core[0],core.at(-1)].sort(([x,y],[X,Y])=>Math.hypot(x-px,y-py)-Math.hypot(X-px,Y-py))[0];
   [px,py]=closest
  }
 }
 clearHall();buildHall(row,f);hall.back=back;ground=hall.level;resetMotion()
}
function useHall(){if(elevated76())return;clearGear76();if(driving)return;
 if(aboard||race)return;
 if(hall){
  const {back}=hall;clearHall();applyLanding(...back);place=back[3];if(back[4])ground=linkFloor=back[4];return
 }
 if(nearHall?.[8]==='r10058079')return enterLibrary();
 const d=!linkFloor&&!riding&&near89(px,py);
 if(d){
  const back=[px,py,yaw,place];applyLanding(...point89(d,0,1.5),d.a);
  buildHall(d.row,1);hall.back=back;ground=hall.level;pitch=.084;return
 }
 const row=nearHall;if(!row)return;
 if(residences.has(row[8])){
  if(riding)toggleVehicle();
  const [x,y,a]=site.doors[row[8]].reduce((u,v)=>Math.hypot(u[0]-px,u[1]-py)<Math.hypot(v[0]-px,v[1]-py)?u:v);
  applyLanding(...fromSite(x,y,a,0,-1.37),a+Math.PI);
  buildHall(row,1);hall.back=[...fromSite(x,y,a,0,3.22),a,row[0]];ground=hall.level;pitch=.08;return
 }
 if(diningPlans[row[8]])return enterDining(row);
 const path=site.halls[row[8]],back=[px,py,yaw,place];
 const last=path.at(-1),rev=Math.hypot(px-last[0],py-last[1])<Math.hypot(px-path[0][0],py-path[0][1]);
 const [x,y]=rev?last:path[0],[X,Y]=rev?path.at(-2):path[1],a=Math.atan2(X-x,Y-y);
 const floor=linkFloor?(linkFloor-skyBase()>6?3:2):1;
 if(linkFloor)back.push(linkFloor);
 if(riding)toggleVehicle();refreshHud();applyLanding(x+3.5*Math.sin(a),y+3.5*Math.cos(a),a);
 buildHall(row,floor);hall.back=back;ground=hall.level;pitch=.084
}
function hallPrompt(){
 updateDiningDoors();
 if(!playing||hall||resting){$('hallDoor').hidden=true;return}
 let d=41;nearHall=null;
 for(const row of db){
  if(diningPlans[row[8]]){
   const [x,y,w,l,a]=diningPlans[row[8]],[u,v]=relative(px,py,x,y,a);
   const gap=Math.hypot(Math.max(0,Math.abs(u)-w/2),Math.max(0,Math.abs(v)-l/2));
   const range=Math.min(gap,Math.max(0,Math.hypot(px-row[1],py-row[2])-row[4]*.29));
   if(range<d&&range<26){d=range;nearHall=row}
   continue
  }
  const path=site.halls[row[8]];if(!path)continue;
  const v=hallDistance(px,py,path);
  if(v<d){d=v;nearHall=row}
 }
 if(linkFloor)nearHall=db.find(q=>q[8]===(relative(px,py,222.48,438.03,linkAngle)[1]<0?'606411550':'606478146'));
 if(!linkFloor&&!riding)nearHall=near89(px,py)?.row||nearHall;
 const gate=residenceAt(px,py);if(gate&&!riding)nearHall=gate.row;
 const doorway=doorAtDining(px,py);
 if(doorway&&!linkFloor&&!riding&&!driving)nearHall=doorway.row;
 if(!linkFloor&&!riding&&!driving&&(Math.hypot(px-266,py-175)<25||inside74(site.libOutline,px,py))){
  nearHall=db.find(q=>q[8]==='r10058079');
  $('hallDoor').hidden=false;$('hallDoor').textContent='进入图书馆  T';return
 }
 $('hallDoor').hidden=!nearHall;
 if(nearHall)$('hallDoor').textContent=Eleven.mainWing.test(nearHall[0])?
  nearHall[0]+' · 进门自动显示  T 快捷进入':
  '进入'+nearHall[0].split(/[（ ·]/)[0]+(diningPlans[nearHall[8]]?'就餐区':'走廊')+'  T'
}
// Rebuild the physical entrance registry from the same surveyed door frames
// that drive the procedural interior. Each door gets a solid top landing at
// the storey height and evenly distributed treads down to the outdoor grade.
// The registry was previously left empty, which closed every portal against
// clearBody() and removed every entrance step from supportedHeight().
function initEntryCollision(){
 for(const [id,doors] of Object.entries(site.doors)){
  const row=db.find(d=>d[8]===id),path=site.halls[id];
  if(!row||!path||!Array.isArray(doors)||Eleven.mainWing.test(row[0]))continue;
  const level=contour(row[1],row[2])+.52;
  for(const [x,y,a] of doors){
   const drop=/^第[四五六]教学楼$/.test(row[0])?level-schoolApron68:Math.max(.12,level-contour(x,y));
   const steps=clamp(Math.ceil(drop/.12),2,7),rise=drop/steps,run=.32;
   entries.push({x,y,a,row,level,rise,run,steps,end:1.08+run*(steps+1)})
  }
 }
}
// School entrances use the local facade tangent (u) and inward distance (t).
const gates89=[
 {id:'606411550',name:'第一教学楼',x:163.43,y:397.587,a:.03516,width:1.84,steps:2},
 {id:'606478153',name:'第三教学楼',x:302.43,y:424.835,a:Math.PI-.00656,width:1.93,steps:1}
];
function local89(d,x,y){return relative(x,y,d.x,d.y,d.a)}
function point89(d,u,t){return fromSite(d.x,d.y,d.a,u,t)}
function line89(d,A,B,u=0){
 const [x,y]=local89(d,...A),[X,Y]=local89(d,...B);
 if(Math.abs(X-x)<1e-6||(u-x)*(u-X)>.0001)return;
 return y+(Y-y)*(u-x)/(X-x)
}
function meet89(d,u){
 const p=site.halls[d.id];
 for(let i=1;i<p.length;i++){
  const t=line89(d,p[i-1],p[i],u);if(t!==undefined)return t
 }
 throw Error('走廊交点缺失 '+d.name)
}
// Subtract only the ground-floor aperture. Clip crossing faces, interpolating
// attributes so big wall triangles and the upper storeys are preserved.
function cut89(root){
 openResidences(root);
 root.traverse(o=>{
  const d=gates89.find(q=>o.name===q.name||o.name.startsWith(q.name+' · 立面')||o.name==='窗扇 · '+q.name);
  if(!d||!o.isMesh||!o.geometry.index)return;
  const g=o.geometry,p=g.attributes.position,idx=g.index.array;
  if(g.userData.cut89)return;
  const row=db.find(r=>r[8]===d.id);
  d.level=contour(row[1],row[2])+.52;d.row=row;
  const attrs=Object.values(g.attributes),extra=attrs.map(()=>[]),base=p.count;
  const verts=new Map(),out=[];
  function pt(i){
   if(verts.has(i))return verts.get(i);
   const [u,t]=local89(d,p.getX(i),-p.getZ(i));
   const v={i,u,t,h:p.getY(i)-d.level};verts.set(i,v);return v
  }
  function cross(a,b,k){
   const i=base+extra[0].length/attrs[0].itemSize;
   for(let j=0;j<attrs.length;j++){
    const att=attrs[j],n=att.itemSize,arr=att.array;
    for(let l=0;l<n;l++){
     const A=a.i<base?arr[a.i*n+l]:extra[j][(a.i-base)*n+l];
     const B=b.i<base?arr[b.i*n+l]:extra[j][(b.i-base)*n+l];
     const value=A+(B-A)*k;
     extra[j].push(arr instanceof Float32Array?value:Math.round(value))
    }
   }
   return {i,u:mix(a.u,b.u,k),t:mix(a.t,b.t,k),h:mix(a.h,b.h,k)}
  }
  const planes=[v=>v.u+d.width,v=>d.width-v.u,v=>v.t+1.6,v=>1.6-v.t,v=>v.h+.035,v=>3.22-v.h];
  for(let j=0;j<idx.length;j+=3){
   const i=idx[j],k=idx[j+1],l=idx[j+2];
   if([i,k,l].every(v=>p.getY(v)>d.level+3.23)){out.push(i,k,l);continue}
   let poly=[pt(i),pt(k),pt(l)];
   if(planes.some(f=>poly.every(v=>f(v)<=0))){out.push(i,k,l);continue}
   for(const f of planes){
    if(!poly.length)break;
    const inside=[],outside=[];
    let prev=poly.at(-1),m=f(prev);
    for(const b of poly){
     const n=f(b);
     if(m*n<0){const v=cross(prev,b,m/(m-n));inside.push(v);outside.push(v)}
     if(n>=0)inside.push(b);if(n<=0)outside.push(b);
     prev=b;m=n
    }
    for(let a=2;a<outside.length;a++)out.push(outside[0].i,outside[a-1].i,outside[a].i);
    poly=inside
   }
  }
  attrs.forEach((att,j)=>{
   if(!extra[j].length)return;
   const v=new att.array.constructor(att.array.length+extra[j].length);
   v.set(att.array);v.set(extra[j],att.array.length);att.array=v;att.count=v.length/att.itemSize
  });
  g.setIndex(out);g.userData.cut89=true
 })
}
function entry89(x,y){
 for(const d of gates89){
  if(!d.reach||Math.abs(x-d.x)>5||Math.abs(y-d.y)>17)continue;
  const [u,t]=local89(d,x,y);
  if(Math.abs(u)<d.width+.42&&t>=-d.end&&t<=d.reach+.3)return {d,u,t}
 }
}
function rise89(d,t){
 return d.level-d.rise*clamp(Math.ceil((-t-1.49)/.36),0,d.steps)
}
function build89(){
 for(const d of gates89){
  d.row=db.find(r=>r[8]===d.id);d.level=contour(d.row[1],d.row[2])+.52;
  d.reach=meet89(d,0);d.end=1.49+.36*d.steps;
  const [x,y]=point89(d,0,-d.end-.06);
  d.rise=(d.level-supportedHeight(x,y))/d.steps;
  const b=batch(new T.BoxGeometry(),104,new T.MeshStandardMaterial({roughness:.78,emissive:0x191919}));
  b.name=d.name+' · 正门与门厅';
  const box=(c,...v)=>part(b,c,...v);
  origin(d.x,d.y,d.a,d.level);
  const w=d.width,depth=d.reach-1.8,stone=0xddd7cb,trim=0x28414c;
  box(0xb9b4ae,0,-.117,-(d.reach-1.49)/2,2*w,.23,d.reach+1.49);
  box(0xe5e1d9,0,3.39,-depth/2,2*w,.15,depth+.4);
  for(let j=0;j<d.steps;j++){
   const h=-(j+1)*d.rise;
   box(0xb5b4b1,0,h-.16,1.49+(j+.5)*.36,2*w+.76,.32,.36)
  }
  for(const s of [-1,1]){
   const l=meet89(d,s*w)-1.97;
   box(stone,s*(w+.06),1.69,-l/2,.17,3.4,l+.28);
   box(0x91aeb3,s*(w-.05),.55,-l/2,.052,1.1,l);
   box(trim,s*(w-.09),.105,-l/2,.048,.21,l);
   box(trim,s*(w-.09),1.12,-l/2,.048,.055,l);
   box(0xe7e0d3,s*(w+.145),1.53,.44,.45,3.12,1.18);
   box(trim,s*(w-.17),1.49,.77,.115,2.95,.22);
   box(0x607987,s*(w-.23),1.33,.07,.075,2.64,1.27);
   box(trim,s*(w-.23),1.33,-.59,.095,2.65,.09);
   box(0xe0cda2,s*(w-.32),1.12,-.43,.05,.62,.055);
   box(0xb8b8b4,s*(w+.16),-.4,.83,.31,.8,1.34)
  }
  for(let j=1;j<depth;j+=2.3)box(0xfff4d4,0,3.24,-j,1.29,.106,.35);
  box(trim,0,2.86,.75,w*2,.42,.19);
  box(stone,0,3.19,.29,w*2+.9,.43,1.12);
  box(0x304956,0,3.08,1.17,w*2+1.55,.18,2.41);
  box(0x173846,0,3.32,2.27,w*2+1.52,.53,.24);
  box(0xd5ae69,0,3.03,2.38,w*2+1.55,.055,.065);
  labelSign(d.name,0,3.33,2.399,2.43,.39,'#fff3cd');
  finishBankBatch(b);
  // A lightweight view of the far corridor until the detailed hall loads.
  const rearTrim=batch(new T.BoxGeometry(),10);
  const rearZ=-d.reach-1.8;
  part(rearTrim,0xccdad7,0,.56,rearZ,2*w+1,1.12,.062);
  part(rearTrim,0x176377,0,1.12,rearZ,2*w+1,.06,.08);
  part(rearTrim,trim,0,1.98,rearZ,2.72,.54,.096);
  for(const s of [-1,1]){
   part(rearTrim,0xf7f5eb,s*1.01,1.98,rearZ+.068,.36,.045,.04);
   for(const k of [-1,1])part(rearTrim,0xf7f5eb,s*1.115,1.98+k*.063,rearZ+.068,.19,.045,.04,0,0,-s*k*.74)
  }
  finishBankBatch(rearTrim);lobbyBatch.add(rearTrim);
  const wall=new T.Mesh(new T.BoxGeometry(2*w+1,3.68,.18),new T.MeshStandardMaterial({color:0x97aaae,roughness:.83}));
  const rear=point89(d,0,d.reach+1.94);
  wall.position.set(rear[0],d.level+1.8,-rear[1]);wall.rotation.y=-d.a;lobbyBatch.add(wall)
 }
 scene.add(lobbyBatch)
}
// Split only the approaching edge of the hall. The opposite wall stays solid.
function gap89(row,floor,x,y,X,Y,mesh){
 const d=gates89.find(q=>q.id===row[8]);
 if(!d||floor!==1)return false;
 const [a,t]=local89(d,x,y),[b,T]=local89(d,X,Y);
 if(Math.abs(a-b)<.001||Math.min(a,b)>d.width||Math.max(a,b)<-d.width)return false;
 const at=clamp(-a/(b-a),0,1),depth=mix(t,T,at);
 if(depth<d.reach-3.6||depth>d.reach-.7)return false;
 const len=Math.hypot(X-x,Y-y),cut=[(-d.width-a)/(b-a),(d.width-a)/(b-a)].sort((a,b)=>a-b);
 for(const [lo,hi] of [[0,cut[0]],[cut[1],1]]){
  if(hi-lo<.001)continue;
  const u=((lo+hi)*.5-.5)*len,width=(hi-lo)*len;
  part(mesh,0xf3f1e8,u,1.78,-.105,width,3.57,.21);
  part(mesh,0xcbdbd9,u,.55,.012,width,1.1,.031);
  part(mesh,0x495762,u,.077,.035,width,.154,.046);
  part(mesh,0x176377,u,1.137,.03,width,.046,.035)
 }
 return true
}

function near89(x,y){
 return gates89.find(d=>{
  const [u,t]=local89(d,x,y);
  return Math.abs(u)<6&&t>=-11&&t<1
 })
}
function students89(dt){
 if(!playing||hall&&hall.floor!==1)return;
 for(const d of gates89){
  if(!d.reach||Math.hypot(px-d.x,py-d.y)>105||hall&&hall.row!==d.row)continue;
  const apron=-d.end-.58,leg=d.reach-apron,run=7.4+leg+.6;
  d.clock=((d.clock||0)+dt*1.28)%(run*4);
  for(let i=0;i<3;i++){
   const phase=(d.clock+i*run*4/3)%(4*run),s=phase<2*run?1:-1,r=s>0?phase:4*run-phase;
   const side=r<run?-1:1,q=side<0?r:2*run-r;
   const u=side*(.6+Math.max(0,7.4-q)-Math.max(0,q-7.4-leg)),t=apron+clamp(q-7.4,0,leg);
   const a=d.a+(q<7.4||q>7.4+leg?s*Math.PI/2:s*side>0?Math.PI:0);
   const [x,y]=point89(d,u,t),h=t< -d.end?supportedHeight(x,y):rise89(d,t);
   origin(x,y,a,h);actorRoot.scale.setScalar(.76);actorRoot.updateMatrix();
   part(life.contact,0xffffff,0,.037,0,1.1,1,1.46);
   student({id:i+3,stride:phase*5.5})
  }
 }
}
function cameraSpace89(x,y){
 if(hall.eleven)return wingSpace(hall,x,y,hall.floor,true);
 if(hall.dining)return diningSpace(x,y,hall,true);
 if(!schoolSpace(hall,x,y,hall.floor,.14))return false;
 if(pastDormEnd(x,y,.14))return false;
 if(hall.stair){const ok=storeySpace(hall,x,y,true);if(ok!==undefined)return ok}
 if(hall.classroom){const ok=classroomSpace(hall,x,y,true);if(ok!==undefined)return ok}
 const step=canStep(hall,x,y,true);if(step!==undefined)return step;
 if(hallDistance(x,y,hall.path)<=1.52)return true;
 if(hall.floor!==1)return false;
 const d=gates89.find(g=>g.row===hall.row);
 if(!d)return false;
 const [u,t]=local89(d,x,y);
 return t>=-3.5&&t<=d.reach&&Math.abs(u)<d.width-.31
}

let isTeachingHall;
function initHalls(){
 const lib=db.find(r=>r[8]==='r10058079');if(lib)lib[7]=4;
 // Additional teaching wings use the T entrance. Do not punch holes in the
 // original outer facades without surveyed door frames.
 for(const [id,path] of Object.entries({
  '624154298':[[269.8,-415],[269.8,-391]],
  '624154301':[[270.3,-526],[270.3,-501]],
  '624036625':[[-605,289],[-564,234]]
 })){
  site.halls[id]??=path;site.doors[id]??=[]
 }
 const teachingHalls=new Set(Object.keys(site.halls));isTeachingHall=id=>teachingHalls.has(id);installAxes(db,site);planResidences();initEntryCollision();
 lobbyBatch=new T.Group();
 $('hallDoor').onclick=$('hallExit').onclick=useHall;
 $('floorUp').onclick=()=>changeFloor(1);$('floorDown').onclick=()=>changeFloor(-1);
 addEventListener('keydown',e=>{
  if(!playing||atlas.open||e.repeat||e.target.tagName==='INPUT')return;
  if(e.code==='KeyT'){hallPrompt();useHall()}
  if(hall&&e.code==='PageUp')changeFloor(1);
  if(hall&&e.code==='PageDown')changeFloor(-1)
 })
}

// World positions in east/north metres. Only the ten lake paths and the
// Huajiang channel are playable. Fountains and drainage ditches stay solid.
import {makeFleet74} from './features/boats.js?v=51c1afc1cfb7';
import {makeDive} from './features/diving.js?v=3e58224d975d';
const shore74={depth:0,diving:false,oxygen:100,boat:null,basins:[],animals:[],spots:[],clock:0,wet:null,blend:0,catchCount:0,cast:null,lastScan:-1};
function inside74(r,x,y){
 let yes=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,d]=r[j];
  if((b>y)!==(d>y)&&x<a+(c-a)*(y-b)/(d-b))yes=!yes
 }
 return yes
}
function basin74(x,y){
 for(const b of shore74.basins){
  if(x<b.x0||x>b.x1||y<b.y0||y>b.y1||!inside74(b.loops[0],x,y))continue;
  if(!b.loops.some((r,i)=>i&&inside74(r,x,y)))return b
 }
}
function bankTop74(x,y){
 return Math.max(site.soil?.(x,-y,false)??-Infinity,pathTop102?.(x,y)??-Infinity)
}
function water74(x,y){
 const b=basin74(x,y);
 if(!b||deckHeight(x,y)!==undefined||pavilionFloor(x,y)!==undefined||
    (x+102)**2+(y-196)**2<=36||(x+20)**2+(y-241)**2<=49)return;
 const level=surface74(b,x,y,NaN);
 if(Number.isFinite(level)&&level>bankTop74(x,y)+.00001)return b
}
function surface74(b,x,y,fallback=b.level){
 for(const f of b.faces){
  const u=x-f[0],v=y-f[1],a=(u*f[5]-v*f[4])*f[6],c=(v*f[2]-u*f[3])*f[6];
  if(a>=-1e-7&&c>=-1e-7&&a+c<=1.0000001)return f[7]+a*f[8]+c*f[9]
 }
 return fallback
}
function shoreLand74(x,y){
 if(!legal(x,y,.42)||basin74(x,y)||deckHeight(x,y)!==undefined||[209,250,255].includes(pixel(x,y)))return;
 const h=supportedHeight(x,y);
 if(Number.isFinite(h)&&clearBody(x,y,h,.38))return h
}
function shoreSetup74(){
 const S=shore74;
 if(S.basins.length)return;
 for(const id of [...site.paths.map(q=>q[0]),13]){
  const loops=navData.water[id],xs=loops[0].map(p=>p[0]),ys=loops[0].map(p=>p[1]);
  S.basins.push({id,loops,x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),
   faces:[],level:id===12?e25XiangsiWaterLevel:id===13?.24:.09})
 }
 const g=life.lake.geometry,p=g.attributes.position,idx=g.index.array;
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2],x=p.getX(a),y=-p.getZ(a),h=p.getY(a);
  const u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(c)-x,t=-p.getZ(c)-y,d=u*t-s*v;
  if(Math.abs(d)<.00001)continue;
  const zone=basin74(x+(u+s)/3,y+(v+t)/3);
  if(zone){zone.faces.push([x,y,u,v,s,t,1/d,h,p.getY(b)-h,p.getY(c)-h]);zone.level=h}
 }
 for(const [id,X,Y,R] of [...site.flocks,[13,613.56,713.79,4.7]]){
  const b=S.basins.find(q=>q.id===id);
  for(let j=0;j<3;j++)S.animals.push({kind:'swan',b,X,Y,r:R*(.77+.115*Math.sin(j*3+id)),rate:.36/R,phase:j*2.094+id})
 }
 for(const b of S.basins){
  const r=b.loops[0],spots=[];
  for(let i=1;i<r.length;i++){
   const [x,y]=r[i-1],[X,Y]=r[i],l=Math.hypot(X-x,Y-y),u=(X-x)/l,v=(Y-y)/l;
   for(let k=l/2%18;k<l;k+=18){
    const a=x+u*k,c=y+v*k,side=basin74(a+v,c-u)===b?1:-1;
    const nx=v*side,ny=-u*side;
    if(water74(a+nx*4,c+ny*4)!==b||water74(a+nx*1.6,c+ny*1.6)!==b)continue;
    let good=true;
    for(let j=0;j<=5;j++)if(shoreLand74(a-nx*(1+j*.4),c-ny*(1+j*.4))===undefined){good=false;break}
    if(good)spots.push({x:a-2*nx,y:c-2*ny,u,v,nx,ny,b})
   }
  }
  b.spots=spots;S.spots.push(...spots);
  // Walk parallel to the bank. Reject walls, trunks, sharp drops and water
  // along the whole route, and let pairs use different stretches.
  const goal=b.id===13?16:Math.min(6,Math.max(2,Math.ceil(spots.length/8)));
  const chosen=[];
  const priority=b.id===12?[480,157]:b.id===13?[602,724]:b.id===6?[-140,205]:null;
  spots.sort((a,c)=>priority?Math.hypot(a.x-priority[0],a.y-priority[1])-Math.hypot(c.x-priority[0],c.y-priority[1]):0);
  for(const q of spots){
   if(chosen.length>=goal)break;
   if(chosen.some(a=>Math.hypot(a.X-q.x,a.Y-q.y)<22))continue;
   let span=0;
   for(let j=.25;j<=5;j+=.25){
    if([-1,1].some(sign=>{
     const h=shoreLand74(q.x+q.u*j*sign,q.y+q.v*j*sign);
     return h===undefined||Math.abs(h-shoreLand74(q.x+q.u*(j-.25)*sign,q.y+q.v*(j-.25)*sign))>.19
    }))break;
    span=j
   }
   if(span<1.5)continue;
   const animal={kind:chosen.length%2?'cat':'bank',b,X:q.x,Y:q.y,u:q.u,v:q.v,nx:q.nx,ny:q.ny,r:span-.15,phase:S.animals.length*2.71};
   chosen.push(animal);S.animals.push(animal)
  }
  b.shore=chosen
 }
 S.fleet=makeFleet74({scene,basins:S.basins,water:water74,surface:surface74,piece,rod,merge:vehicleMesh});
 const berth=S.fleet.boats.find(q=>q.b.id===12)||S.fleet.boats[0];
 if(berth){
  const {x,y,angle}=berth;
  Object.assign(places.get('人工湖游艇'),{x,y,a:angle});
  schoolShots['人工湖游艇']=[x,y,1,11,angle,.36]
 }
 setupHUD74();setupRod74();
}
function foot74(){return !elevated76()&&playing&&!hall&&!linkFloor&&!driving&&!riding&&!aboard&&!race&&!resting&&!fallen}
function nearEdge74(x,y){
 return basin74(x+.57,y)||basin74(x-.57,y)||basin74(x,y+.57)||basin74(x,y-.57)
}
function cross74(x,y){
 if(!foot74())return;
 const b=water74(x,y);
 if(b){
  if(!shore74.wet&&deckHeight(px,py)!==undefined)return false;
  return !trunkObstacle(x,y,.24)
 }
 if(shore74.depth>.25)return false;
 if(!shore74.wet&&!nearEdge74(x,y))return;
 if(deckHeight(x,y)!==undefined)return shore74.wet?false:undefined;
 if(trunkObstacle(x,y,.29))return false;
 // The navigation mask rounds the shoreline to half-metre cells.
 if(!pixel(x,y)&&!Number.isFinite(bankTop74(x,y)))return false;
 return clearBody(x,y,supportedHeight(x,y),.08)
}
function launchNear74(){
 const s=shore74;
 if(!s.fleet||!foot74()||s.depth>.3||air>.03||s.cast||kit76.open||challenges.active&&!challenges.solo||challenges.solo&&challenges.solo.flight.phase!=='ground')return;
 const q=s.fleet.nearest(px,py);
 if(!q||s.wet&&s.wet!==q.b||deckHeight(px,py)!==undefined||Math.abs(ground-surface74(q.b,q.x,q.y))>2.2)return;
 return q
}
function boat74(){
 const s=shore74,q=s.boat||launchNear74();
 if(!q)return;
 if(s.boat){
  if(Math.abs(speed)>1.1){announce('请先按空格刹停');return}
  for(const side of [-1,1]){
   const x=q.x+side*Math.cos(q.angle)*1.25,y=q.y-side*Math.sin(q.angle)*1.25;
   if(water74(x,y)!==q.b)continue;
   s.boat=null;px=x;py=y;speed=0;ground=surface74(q.b,x,y)-.83;s.blend=1;
   viewFloor=ground;walkingInput=null;refreshHud();return
  }
  announce('船侧空间不足，请移向开阔水面');return
 }
 if(!s.wet)s.exit=[px,py];
 soundInit78();clearGear76();resetAction();
 s.wet=q.b;s.boat=q;s.depth=0;s.diving=false;s.blend=1;s.oxygen=100;
 px=q.x;py=q.y;ground=viewFloor=surface74(q.b,px,py);speed=0;
 yaw=bodyHeading=q.angle;orbit=0;pitch=.18;followDistance=0;refreshHud()
}
function dive74(up=false){
 const s=shore74;
 if(!s.wet||s.boat)return;
 if(!up&&!s.diving&&s.oxygen<25){announce('在水面恢复氧气');return}
 s.diving=!up&&!s.diving;
 if(s.diving)soundInit78()
}
function swimDepth74(s,dt){
 if(s.diving&&s.oxygen<10)s.diving=false;
 if(s.diving){
  // Taper the available depth near a bank or bridge.
  let limit=4;
  for(const d of [1,2,3,4]){
   if([[d,0],[-d,0],[0,d],[0,-d]].some(([u,v])=>water74(px+u,py+v)!==s.wet)){limit=d-.45;break}
  }
  s.depth+=clamp(limit-s.depth,-dt*2.25,dt*1.64)
 }else s.depth=Math.max(0,s.depth-dt*2.45);
 s.oxygen=clamp(s.oxygen+dt*(s.depth>.38?-3.35:16),0,100)
}
function waterLabel74(){
 const s=shore74;
 return s.boat?'驾驶游艇　'+(Math.abs(speed)*3.6).toFixed(1)+' km/h':
  s.depth||s.diving||s.oxygen<99?'深度 '+s.depth.toFixed(1)+' m　氧气 '+Math.ceil(s.oxygen)+'%'+(!s.diving&&s.depth?'　上浮中':''):'游泳　'+(Math.abs(speed)*3.6).toFixed(1)+' km/h'
}
function leaveWater74(){
 const S=shore74,wasSwimming=!!S.wet;
 S.boat=null;S.diving=false;S.depth=0;S.oxygen=100;
 S.wet=null;S.blend=0;S.cast=null;S.lastScan=-1;S.exit=null;
 if(S.rod)S.rod.visible=false;
 if(S.hud)S.hud.hidden=true;
 if(wasSwimming&&playing)refreshHud();
 if(player)player.rotation.x=0
}
function shoreStep74(dt){
 const S=shore74,b=foot74()?water74(px,py):null;
 if(b&&!S.wet){
  soundInit78();clearGear76();resetAction();bodyHeading=yaw;S.cast=null;
  S.wet=b;S.blend=0;S.lastScan=-1;refreshHud()
 }else if(!b&&S.wet){
  leaveWater74();challenges.solo?.ashore()
 }
 if(b){
  S.blend=Math.min(1,S.blend+dt*3.4);
  if(S.boat)ground=surface74(b,px,py)+(S.boat.heave||0);
  else{swimDepth74(S,dt);ground=surface74(b,px,py)-.83*S.blend-S.depth}
 }else if(foot74()&&legal(px,py,.47)&&!basin74(px,py)&&deckHeight(px,py)===undefined&&clearBody(px,py,ground,.32)){
  S.exit=[px,py]
 }
 if(S.cast&&(!foot74()||Math.hypot(px-S.cast.x,py-S.cast.y)>.42||air>0))finishFish74('已收竿');
 if(S.cast)bodyHeading=S.cast.a
}
function return74(){
 const S=shore74;if(!S.wet)return;
 const list=S.wet.spots.map(q=>[q.x,q.y]);
 if(S.exit)list.push(S.exit);
 list.sort((a,b)=>Math.hypot(px-a[0],py-a[1])-Math.hypot(px-b[0],py-b[1]));
 const target=list.find(([x,y])=>legal(x,y,.36)&&clearBody(x,y,supportedHeight(x,y),.31));
 if(target){applyLanding(...target,yaw);refreshHud();announce('已返回岸边')}
}

// Short pauses at each end, independent timing and a smooth turn towards the visitor.
function lakeBirds(add){
 const birds=batch(new T.SphereGeometry(1,12,8),4400);
 const neck=batch(new T.TubeGeometry(new T.CatmullRomCurve3([[0,.12,-.27],[0,.29,-.38],[0,.52,-.278],[0,.678,-.32],[0,.72,-.448]].map(p=>new V(...p))),18,.049,8),128);
 const ears=batch(new T.ConeGeometry(1,1,4),180);
 const ripples=batch(new T.TorusGeometry(1,.019,5,42).rotateX(-Math.PI/2),140,new T.MeshBasicMaterial({transparent:true,opacity:.34,depthWrite:false}));
 birds.name='湖畔 · 黑天鹅和猫';neck.name='黑天鹅 · 弯颈';ears.name='湖畔猫 · 耳朵';
 add('相思湖黑天鹅',480,157,-1.57,18,.15,0);
 schoolShots['相思湖黑天鹅']=[468,157,.39,13.18,1.79,.127];
 const {cat,swan}=lakeModels({birds,neck,ears,ripples,part});
 life.swim=(dt)=>{
  const S=shore74,t=S.clock+=dt;
  birds.count=neck.count=ripples.count=ears.count=0;
  if(!civilianState)for(const a of S.animals){
   animalStep74(a,dt,shore74,px,py,clamp,angleDelta);
   if((a.x-cam.position.x)**2+(a.y+cam.position.z)**2>(playing?110:190)**2)continue;
   const wet=a.kind==='swan',h=wet?surface74(a.b,a.x,a.y)+.009*Math.sin(t*2+a.phase):supportedHeight(a.x,a.y);
   origin(a.x,a.y,a.angle,h+(a.kind==='bank'?.26:0));
   const near=(a.x-cam.position.x)**2+(a.y+cam.position.z)**2+(h-cam.position.y)**2<24*24;
   if(a.kind==='cat')cat(a,t,near);else swan(a,t,wet,near)
  }
  S.fleet?.update(t,S.boat,speed);
  if(S.wet&&!S.boat&&S.depth<.4){
   origin(px,py,yaw,surface74(S.wet,px,py)+.023);
   for(let k=0;k<3;k++){
    const v=(t*.82+k/3)%1;
    part(ripples,0xd8eceb,0,0,.1+v*Math.min(1.3,Math.abs(speed)*.46),.33+.46*v,.04,.38+.43*v)
   }
  }
  for(const b of [birds,neck,ears,ripples])upload(b);
  updateShore74()
 }
}

function waterPose74(body,head,limbs){
 const S=shore74;
 if(previewPose||!playing||(!S.cast&&!S.wet))return;
 const t=S.clock,p=t*(2.6+Math.abs(speed)*1.72),power=clamp(Math.abs(speed)/1.2,0,1);
 if(S.boat){
  body.position.set(0,.775,.012);body.rotation.set(-.09,0,0);head.rotation.set(.09,0,0);
  for(const j of limbs){
   const s=j.s,hip=j.hip.position.set(.117*s,.771,0),knee=j.knee.position.set(.154*s,.658,-.389);
   j.foot.position.set(.161*s,.275,-.475);j.foot.rotation.x=0;
   poseLink(j.thigh,hip,knee);poseLink(j.shin,knee,j.foot.position);
   const el=j.elbow.position.set(.285*s,.168,-.21),end=j.hand.position.set(.18*s,.254,-.482);
   poseLink(j.u,j.shoulder.position,el);poseLink(j.l,el,end);j.thumb.position.copy(end).add(new V(-.036*s,.015,-.02))
  }
  return
 }
 if(S.wet){
  body.position.set(0,.91+.041*Math.sin(2*p),0);
  body.rotation.set(-.58-.41*power-.42*Math.min(1,S.depth),0,.068*Math.sin(p));
  head.rotation.set(-body.rotation.x*.79,0,0)
 }
 for(const j of limbs){
  const s=j.s,sh=j.shoulder.position,el=j.elbow.position,end=j.hand.position;
  if(S.wet){
   const a=p+(s<0?Math.PI:0);
   const hip=j.hip.position.set(.096*s,body.position.y,0);
   const knee=j.knee.position.set(.114*s,hip.y-.28+.082*Math.cos(a),.318);
   const foot=j.foot.position.set(.118*s,knee.y-.188+.13*Math.sin(a),.68-.05*Math.cos(a));
   j.foot.rotation.x=-1.18;poseLink(j.thigh,hip,knee);poseLink(j.shin,knee,foot);
   el.set(s*(.31+.07*Math.cos(a)),.46+.23*Math.cos(a),-.185*Math.sin(a));
   end.set(s*(.32+.11*Math.sin(a)),el.y+.21*Math.cos(a+.38),el.z-.21*Math.sin(a+.38))
  }else{
   const pull=S.cast.landed?.21:0;
   el.set(.23*s,.24,-.17);end.set(.079+.049*s,.32+.04*s+pull,-.36);
   if(s===1)S.cast.hand=j.hand
  }
  poseLink(j.u,sh,el);poseLink(j.l,el,end);
  j.thumb.position.copy(end).add(new V(-.034*s,.006,-.026))
 }
}
function setupRod74(...args){return setupRod74Impl({shore74,group,scene,piece},...args)}
function target74(){
 const S=shore74;
 if(!foot74()||S.wet||air>0||!S.basins.some(b=>px>b.x0-8&&px<b.x1+8&&py>b.y0-8&&py<b.y1+8))return;
 const dir=yaw+orbit;
 for(let i=0;i<16;i++){
  const a=dir+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/8;
  for(const r of [6.5,4.5,3]){
   const X=px+Math.sin(a)*r,Y=py+Math.cos(a)*r,b=water74(X,Y);
   if(!b||water74(X-Math.sin(a)*1.25,Y-Math.cos(a)*1.25)!==b)continue;
   const h=surface74(b,X,Y);
   if(Math.abs(ground-h)>3.5)continue;
   let ok=true;
   for(let d=.6;d<r;d+=.5){
    const x=px+d*Math.sin(a),y=py+d*Math.cos(a);
    if(trunkObstacle(x,y,.08)||!pixel(x,y)&&!basin74(x,y)||deckHeight(x,y)!==undefined&&d>2.5){ok=false;break}
   }
   if(ok)return {a,X,Y,h,b}
  }
 }
}
function finishFish74(message){
 const S=shore74;S.cast=null;S.rod.visible=false;S.lastScan=-1;
 if(!first&&Math.abs(orbit-.44)<.001)orbit=0;
 if(message)announce(message)
}
// Species weights and mass ranges are gameplay parameters, not fishery records.

function fight99(...args){return fight99Impl({shore74,clamp},...args)}
function fish74(...args){return fish74Impl({shore74,foot74,finishFish74,fight99,letter100,announce,target74,px,py,catchProfile99,aim(a){speed=0;yaw=bodyHeading=a;orbit=first?0:.44;pitch=first?.22:.285;walkingInput=null}},...args)}
function drawCast74(...args){return drawCast74Impl({shore74,fight99,finishFish74,px,ground,py,poseLink,mix},...args)}

function closest74(){
 if(civilianState)return;
 if(!foot74()||shore74.cast)return;
 let near,d=Infinity;
 for(const a of shore74.animals){
  const r=Math.hypot(px-a.x,py-a.y);
  if(r<d&&r<(a.kind==='cat'?2.7:4.6)){near=a;d=r}
 }
 return near
}

// Optional campus story. Only store discovery flags, without a player identifier.
const letter100=(()=>{
 const storage='huajiang.paper-plane.1';
 const pages=[
  ['湿掉的邮戳','在湖边或花江钓上一条鱼','鱼线带起一枚透明的漂流筒。里面的纸条只剩半句——「第一天来报到，我把地图拿反了。」'],
  ['梅花印','到湖畔逗逗猫咪','猫爪下压着一角地图。背面写着「一只猫领我走到湖边，自己却在长椅上睡着了。」'],
  ['黑色书签','在岸边呼唤黑天鹅','天鹅拨开水草，一片黑羽毛粘在纸上。「我在湖边坐到天黑。有人隔着水喊，球场还缺一个人！」'],
  ['替补席上的字','在篮球、足球或排球场得一分','球场边的长椅下藏着一行字。「那天我一个球也没进，倒是多了几个一起吃晚饭的人。」']
 ];
 const ending=['寄给下一位同学','我毕业了。把这封信折成飞机，留在我第一次迷路的地方。你要是也走错了路，就再往前走走。说不定有人正好缺个队友。'];
 let bits=0,card,heading,body,foot,stamps,arrow,replay,ttl=0,index=0,plane,age=0,route,delay=0;
 try{bits=Number(localStorage.getItem(storage))&31}catch{}
 const found=()=>pages.reduce((n,_,i)=>n+((bits>>i)&1),0);
 function init(){
  if(card)return;
  card=document.createElement('aside');card.id='campusLetter';card.hidden=true;
  card.setAttribute('aria-label','紫荆路来信');
  card.style.cssText='position:fixed;z-index:38;top:clamp(88px,17vh,164px);right:clamp(12px,2vw,34px);width:min(315px,88vw);max-height:60vh;overflow:auto;box-sizing:border-box;background:#fffbf0;color:#1e4140;border-radius:5px 16px 16px 5px;border-left:5px solid #d77777;box-shadow:0 9px 36px #09252338;padding:15px 17px;text-align:left;font:14px/1.6 system-ui';
  card.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between"><b style="font-size:12px;letter-spacing:.13em;color:#9c4746">紫荆路来信</b><button type="button" aria-label="收起信件">×</button></div><div aria-live="polite"><strong style="display:block;margin:4px 0;font:700 20px/1.5 serif"></strong><p style="margin:6px 0 13px"></p></div><div style="display:flex;align-items:center;justify-content:space-between;border-top:1px dashed #d9cebc;padding-top:9px"><small></small><button type="button">翻页 →</button></div>';
  const [x,next]=card.querySelectorAll('button');
  for(const b of [x,next]){
   b.style.cssText='font:600 14px system-ui;color:#235b54;background:#e5eee4;min-width:29px;padding:4px 9px;border-radius:10px;border:none;cursor:pointer';
   b.onpointerdown=e=>e.stopPropagation()
  }
  heading=card.querySelector('strong');body=card.querySelector('p');
  foot=card.querySelector('small');stamps=card.querySelector('b');arrow=next;
  x.onclick=hide;next.onclick=()=>show((index+1)%(bits&16?5:4),false);
  replay=next.cloneNode(false);replay.textContent='再放一次纸飞机';
  replay.style.cssText=next.style.cssText+';width:100%;margin-top:10px;background:#953e43;color:white;padding:8px';
  replay.onpointerdown=e=>e.stopPropagation();
  replay.onclick=()=>{
   replay.blur();
   if(!foot74()||shore74.wet||shore74.cast||!e25OnZijingRoad(px,py)){
    foot.textContent='请步行到紫荆路树下';return
   }
   launch();hide()
  };
  card.append(replay);document.body.append(card)
 }
 function hide(){if(card)card.hidden=true;ttl=0}
 function show(i,auto){
  init();index=i;ttl=auto?8:Infinity;
  const done=bits&(1<<i),count=found();
  stamps.textContent='紫荆路来信  ·  '+(i===4?'终章':(i+1)+' / 4');
  heading.textContent=i===4?ending[0]:done?pages[i][0]:'未拆的信';
  body.textContent=i===4?ending[1]:done?pages[i][2]:pages[i][1]+'。';
  foot.textContent=(count===4&&!(bits&16)?'去紫荆路树下走走':'已收集 '+count+' / 4')+'　·　U '+(auto?'回看':'收起');
  replay.hidden=i!==4;
  arrow.textContent=i===3&&(bits&16)?'读结尾 →':'翻页 →';card.hidden=false
 }
 function unlock(i){
  if(!playing||bits&(1<<i))return;
  bits|=1<<i;
  try{localStorage.setItem(storage,String(bits))}catch{}
  show(i,true)
 }
 addEventListener('keydown',e=>{
  if(e.code!=='KeyU'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!playing||kit76.open||atlas.open||
    e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  if(card&&!card.hidden&&ttl===Infinity)hide();
  else show(card&&!card.hidden?index:bits&16?4:Math.max(0,pages.findIndex((_,i)=>!(bits&(1<<i)))),false)
 });

 function launch(){
  if(!plane){
   const g=new T.BufferGeometry(),vertices=[],colors=[];
   const tip=[0,0,-.47],keel=[0,-.12,.31];
   for(const sign of [-1,1]){
    const fold=[sign*.095,0,.28],wing=[sign*.395,.065,.34];
    vertices.push(...tip,...fold,...wing,...tip,...keel,...fold);
    for(const tint of [sign<0?0xfffaf0:0xffcac8,0xa93341]){
     const col=new T.Color(tint);for(let j=0;j<3;j++)colors.push(col.r,col.g,col.b)
    }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   plane=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
   plane.name='紫荆路来信 · 纸飞机';scene.add(plane)
  }
  const a=yaw+orbit,at=(x,y,d)=>new V(px+Math.sin(a)*d+Math.cos(a)*x,ground+y,-py-Math.cos(a)*d+Math.sin(a)*x);
  route=new T.CatmullRomCurve3([at(-2.25,1.22,1.6),at(-.63,1.74,3.1),at(1.4,1.55,5.2),at(.8,1.38,8.3),at(-1.35,2.45,11.6),at(-.5,3.85,16)]);
  age=0;plane.visible=true;plane.scale.setScalar(1)
 }
 function tick(dt){
  if(!playing){hide();if(plane)plane.visible=false;return}
  if(ttl>0&&(ttl-=dt)<=0)hide();
  if(bits===15&&foot74()&&!shore74.wet&&!shore74.cast&&air<.12){
   delay-=dt;
   if(delay<=0){
    delay=.35;
    if(e25OnZijingRoad(px,py)){unlock(4);launch()}
   }
  }
  if(!plane?.visible)return;
  age+=dt;const u=Math.min(1,age/5.2);
  route.getPointAt(u,plane.position);
  plane.lookAt(plane.position.clone().sub(route.getTangentAt(u)));
  plane.rotateZ(.5*Math.sin(10*u+.72));
  plane.scale.setScalar(1-T.MathUtils.smoothstep(u,.86,1));
  if(u>=1)plane.visible=false
 }
 return {unlock,tick,hide}
})();


function greet74(){
 const a=closest74();if(!a)return;
 a.react=3;letter100.unlock(a.kind==='cat'?1:2);
 if(a.kind==='cat')announce('猫咪眯起眼睛，尾尖轻轻打了个弯');
 else announce('黑天鹅向你点头，展开翅膀露出白色飞羽')
}
function setupHUD74(){
 const S=shore74,bar=S.hud=document.createElement('div');bar.id='shoreActions';bar.hidden=true;
 bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:clamp(81px,13vh,135px);z-index:35;max-width:94vw;text-align:center;';
 const button=fn=>{
  const b=document.createElement('button');b.type='button';
  b.style.cssText='color:white;background:#143c40eb;box-shadow:0 2px 10px #001e2630;border:1px solid #acddd566;border-radius:14px;font:600 14px/20px system-ui;padding:9px 15px;margin:3px;white-space:nowrap;cursor:pointer';
  b.onclick=()=>{fn();b.blur()};bar.append(b);return b
 };
 S.embark=button(boat74);S.dive=button(()=>dive74());
 S.fbutton=button(fish74);S.abutton=button(greet74);S.out=button(return74);
 document.body.append(bar);
 addEventListener('keydown',e=>{
  if(!playing||atlas.open||e.repeat||e.target.tagName==='INPUT')return;
  if(e.code==='KeyP')fish74();
  if(e.code==='KeyI')greet74();
  if(e.code==='KeyL')return74()
 })
}
function updateShore74(){
 const S=shore74;
 if(!S.hud)return;
 if(S.cast&&!foot74())finishFish74();
 S.rod.visible=!!(playing&&S.cast);
 if(!playing||!foot74()||atlas.open||challenges.solo){S.hud.hidden=true;return}
 if(S.cast)drawCast74(S.cast);
 if(S.lastScan>=0&&S.clock-S.lastScan<.11)return;
 S.lastScan=S.clock;
 const c=S.cast,a=closest74();
 function show(button,label,active=false){
  button.hidden=!label;if(!label)return;
  if(button.textContent!==label)button.textContent=label;
  button.style.background=active?'#a84719':'#143c40eb'
 }
 const bite=c&&!c.landed&&S.clock-c.start>=c.wait;
 const fight=c?.hooked&&!c.landed;
 const line=fight?'收线 '+Math.floor(c.progress*100)+'% · 张力 '+Math.round(c.tension*100)+'% · '+(c.tension>.67?'暂停收线':'点按 P'):'';
 show(S.fbutton,c?(c.landed?c.name+' · '+c.kg.toFixed(2)+' kg':fight?line:bite?'浮漂下沉！提竿 P':'等浮漂下沉 · P 收竿'):target74()?'钓鱼 P　·　步行入水游泳':'',bite&&(!fight||c.tension>.67));
 show(S.abutton,a?(a.react?'回应中':a.kind==='cat'?'逗猫 I':'呼唤黑天鹅 I'):'');
 show(S.embark,S.boat?'下船 E':launchNear74()?'驾驶游艇 E':'');
 show(S.dive,S.wet&&!S.boat?(S.diving?'上浮 空格':'潜水 C'):'');
 show(S.out,S.wet?'返回岸边 L':'');
 S.hud.hidden=S.embark.hidden&&S.dive.hidden&&S.abutton.hidden&&S.fbutton.hidden&&S.out.hidden
}
function animalTravel74(name){
 if(name==='人工湖游艇'){
  const list=shore74.fleet.boats,q=list.find(a=>a.b.id===12)||list[0];
  if(!q)return false;
  if(riding)toggleVehicle();
  Object.assign(q,q.home);
  applyLanding(q.x-5.45*Math.sin(q.angle),q.y-5.45*Math.cos(q.angle),q.angle);
  pitch=.2;refreshHud();return true
 }
 if(!['相思湖黑天鹅','湖畔猫咪','花江钓鱼'].includes(name))return false;
 const S=shore74,b=S.basins.find(b=>b.id===(name==='花江钓鱼'?13:12));
 const a=b.shore.find(a=>a.kind===(name==='湖畔猫咪'?'cat':'bank'));
 if(!a&&!b.spots.length)return false;
 const q=a||b.spots[0],x=a?a.X:q.x,y=a?a.Y:q.y;
 const dir=Math.atan2(q.nx,q.ny);
 if(riding)toggleVehicle();
 if(a&&name!=='花江钓鱼'){
  // Face the animal from a tested point on its own path.
  const k=clamp(1.13*Math.sin(a.phase),-1,1)*a.r;
  const sign=k<0?-1:1,offset=k-sign*Math.min(a.r,2.05);
  applyLanding(x+a.u*offset,y+a.v*offset,Math.atan2(a.u*sign,a.v*sign));
  pitch=first?.32:.37
 }else{applyLanding(x,y,dir);pitch=.28}
 refreshHud();return true
}


// Cut actual triangles in the original offline meshes, including broad walls crossing multiple bays.
const arcadeAxes=[[-3.489,132.202,1.74886,127,12],[13.4826,64.4282,.1761,57.41,6],[35.811,189.967,Math.PI+.1761,56.9,6]];
function walkBand(x,y,a,width,length){
 for(let u=-width/2;u<=width/2;u+=.18)for(let t=-length/2;t<=length/2;t+=.18){
  const [X,Y]=fromSite(x,y,a,u,t);
  navMap[Math.floor(2432-Y*2)*4864+Math.floor(2432+X*2)]=237
 }
}
function arcadeLevel(x,y){
 if(x< -16||x>65||y<58||y>197)return;
 for(const [X,Y,a,L] of arcadeAxes){
  const [u,v]=relative(x,y,X,Y,a);
  if(Math.abs(u)<L/2&&v>-.14&&v<3.42)return contour(18.4,128.5)+.419
 }
}
function returns(){
 const b=batch(new T.BoxGeometry(),2400,scanned(new T.MeshStandardMaterial()));
 const box=(...v)=>part(b,...v);
 const base=contour(18.4,128.5),pink=0xffd9c0,cream=0xfff7e7;
 for(const [X,Y,a,L,n] of arcadeAxes){
  const long=n===12;
  walkBand(...fromSite(X,Y,a,0,1.54),a,L,3.58);
  if(long)continue;
  origin(X,Y,a,base);
  const W=L/n,R=W*.409;
  const cut=new T.Shape();cut.moveTo(-R,4.37);cut.lineTo(-R,1.48);cut.absellipse(0,1.48,R,2.42,Math.PI,0,true);cut.lineTo(R,4.37);cut.closePath();
  const arches=batch(new T.ExtrudeGeometry(cut,{depth:.46,bevelEnabled:false,curveSegments:22}),n,scanned(new T.MeshStandardMaterial({side:T.DoubleSide})));
  box(cream,0,.228,-1.65,L,.37,3.34);
  box(cream,0,4.4,-1.44,L,.38,3.92);
  box(pink,0,2.35,-3.31,L-6.64,4.17,.18);
  box(cream,0,14.41,.237,L,19.45,.59);
  for(let i=0;i<n;i++){
   const u=(i+.5)*W-L/2;
   part(arches,pink,u,0,-.415,1,1,1);
   box(0x567284,u,2.01,-3.183,3.49,2.17,.081);
   for(let k=-7;k<=7;k++)box(cream,u+k*.23,2.01,-3.11,.046,2.19,.064);
   box(cream,u,4.04,-1.62,.29,.52,3.19);
   for(let f=0;f<5;f++){
    const h=6.57+3.91*f;
    box(i===0||i===n-1?pink:0xebb9a1,u,h-1.47,.61,W-.29,1.05,.24);
    for(let j=-1;j<2;j++){
     const x=u+2.36*j;
     box(0x607e92,x,h+.19,.588,2.04,2.31,.166);
     box(cream,x,h+.19,.706,.082,2.36,.089);
     box(cream,x,h+.81,.706,2.08,.085,.082)
    }
    box(cream,u,h-1.84,.734,W,.28,.48)
   }
  }
  for(let k=0;k<=n;k++){
   const edge=k===0||k===n,u=k*W-L/2+(edge?(k===0?1:-1)*(W-2*R)/4:0),pier=(W-2*R)*(edge?.5:1);
   box(pink,u,2.33,-.185,pier,4.06,.46);
   box(cream,u,.615,-.185,pier+.16,.57,.57);
   box(k===0||k===n?pink:cream,u,14.19,.62,1.21,19.62,.78)
  }
  finishBankBatch(arches)
 }
 for(const [X,Y,a,L,n] of arcadeAxes)for(let k=0;k<=n;k++)blockSite(...fromSite(X,Y,a,(k/n-.5)*L,.18),a,1.67,.58);
 finishBankBatch(b)
}
function diningFlights(box,m,base){
 origin(64,514,0,base);
 for(const s of [-1,1]){
  walkBand(64+8.38*s,536,0,5.54,46);
  box(0xc5b8a8,s*8.44,.272,-22,5.75,.34,44);
  box(0xe2b79e,s*11.33,4.63,-22,.36,8.77,44);
  box(0xe9dcc6,s*7,8.91,-22,2.97,.26,44);
  box(0xe9dcc6,s*9.84,8.91,-9,2.73,.26,18);
  box(0xe9dcc6,s*9.84,11.29,-24,2.73,.15,12);
  box(0xe9dcc6,s*9.84,8.91,-37,2.73,.26,14);
  for(let j=0;j<9;j++){
   box(0xcf8e6b,s*5.89,4.57,-1.14-j*5.17,.74,8.49,.71);
   if(j<3||j>5)box(0xe5d7c4,s*8.44,8.51,-1.14-j*5.17,5.64,.56,.42);
   box(0xfff1c9,s*7.27,8.71,-3.61-j*5.17,.39,.14,1.74);
   blockSite(64+5.89*s,515.14+j*5.17,0,.8,.82)
  }
  for(let j=0;j<2;j++){
   const z=-6-j*11.4,x=s*9.74,H=.44+j*3.85;
   for(let i=0;i<22;i++){
    box(0xc2b7a8,x,H+.064+i*.175,z-.19-i*.38,2.08,.222,.387);
    box(0x797570,x,H+.174+i*.175,z-.028-i*.38,2.09,.03,.06)
   }
   box(0xdbd2c2,x,H+1.74,z-4.18,2.07,.32,9.256,.4315);
   box(0xe1d4c3,x,H+3.71,z-9.88,2.09,.28,3.04);
   for(const v of [-1,1]){
    const u=x+v*.988;
    for(let i=0;i<=11;i++)part(m,0x48515a,u,H+.56+i*.35,z-.76*i,.038,1.12,.038);
    for(const y of [.62,1.11])box(0x48515a,u,H+y+1.925,z-4.18,.08,.086,9.24,.432);
    box(0x48515a,u,H+4.96,z-9.88,.08,.085,3.05);
    for(let i=1;i<4;i++)part(m,0x48515a,u,H+4.39,z-8.35-i*.98,.038,1.15,.038)
   }
   labelSign((j+2)+'F',s*10.98,H+4.12,z-9.47,.53,.39,'#32383b')
  }
  box(0x384850,s*9.73,9.24,-28.8,2.13,.12,.13);
  box(0xe0d7c5,s*9.83,9.74,-29.84,2.86,3.32,.18);
  box(0x40535a,s*9.74,9.39,-29.7,1.85,2.52,.16);
  box(0xefe7d6,s*9.74,9.38,-29.57,.08,2.49,.08);
  labelSign('3F',s*9.74,10.94,-29.71,.83,.38,'#165472');
  for(const v of [8.49,11.12])box(0xe5dbca,s*v,9.91,-24,.17,2.99,12);
  blockSite(64+s*9.74,542.83,0,2.14,.19);
  for(let z of [-1.14,-42.88]){
   box(0xeee7da,s*8.44,4.51,z,5.55,.58,1.12);
   box(0xae7159,s*8.44,4.99,z,5.55,.43,1.03)
  }
 }
}

const marketApron=[[78.93,82,.456,.582],[82,85,.582,.582],[85,89,.582,.449]];
function apronY(x){
 for(const [lo,hi,a,b] of marketApron)if(x>=lo&&x<=hi)return contour(82,589)+mix(a,b,(x-lo)/(hi-lo))
}
const marketPaving=[[107,588.74,.014,52,11.3],[140,581,.765,20.4,10.3],[165,573.85,-.015,36,9.86]];
function marketEntrance(box){
 const stone=batch(new T.CylinderGeometry(1,1,1,20),90,scanned(new T.MeshStandardMaterial(),'stone'));
 const steel=batch(new T.CylinderGeometry(1,1,1,8),160);
 const dark=0x414549;
 // Entry faces west. Keep a clear walking and cycling gap on the centreline.
 // Taper the full width of the entrance over the kerb and back to street level.
 for(const [lo,hi,a,b] of marketApron){
  const angle=Math.atan2(b-a,hi-lo),len=Math.hypot(hi-lo,b-a);
  origin((lo+hi)/2,588.86,Math.PI/2,contour(82,589)+(a+b)/2);
  box(0x777879,0,-.176,0,11.32,.352,len+.033,angle);
  for(let i=-5;i<=5;i++)box(0x696b6c,i,.001,0,.009,.003,len,angle);
  for(let k=1;k<=4;k++){
   const z=len*(k/5-.5);
   box(0x696b6c,0,.001-z*Math.sin(angle),z*Math.cos(angle),11.31,.003,.009,angle)
  }
 }
 origin(82,588.86,Math.PI/2,apronY(82));
 for(let i=-5;i<5;i++){
  const x=(i+.5)*1.04+Math.sign(i+.5)*.18;
  for(const [h,r,d,c] of [[.12,.165,.24,0x93918b],[.245,.152,.025,dark],[.334,.167,.153,0xb1aea7],[.426,.16,.029,0xbdbbb4]])
   part(stone,c,x,h,0,r,d,r);
 }
 for(let i=0;i<24;i++)box(0x343736,-1.9+i*.048,-.03,.84,.026,.018,.23,.041);
 box(0x58798a,4.3,-.04,1.15,.42,.02,2.11,.041);
 // White freezer cart, louvres, wire snack rack and sunshade.
 origin(84.4,591.54,Math.PI/2,apronY(84.4));
 box(0xe3e6e2,0,.478,0,1.37,.85,.69);
 box(0x97a6ac,0,.931,0,1.41,.069,.725);
 for(const k of [-1,1]){
  box(0x688395,.336*k,.969,0,.614,.019,.614);
  for(const s of [-1,1])box(dark,.55*k,.07,s*.241,.079,.14,.06)
 }
 for(let i=0;i<14;i++)box(0x6e7478,-.3+i*.022,.199,.351,.008,.129,.016);
 part(steel,0xb0b1b1,0,1.343,-.413,.029,2.665,.029);
 for(const [top,bot,h,y,c] of [[.05,.913,.34,2.807,0xecebea],[.913,1.56,.426,2.43,0xf1f3f6],[1.56,1.56,.153,2.142,0xd5dce4]]){
  const cloth=new T.Mesh(new T.CylinderGeometry(top,bot,h,10,1,false,Math.PI/10),new T.MeshStandardMaterial({color:c,flatShading:true,side:T.DoubleSide}));
  cloth.position.set(0,y,-.413).applyMatrix4(actorRoot.matrix);cloth.castShadow=cloth.receiveShadow=true;scene.add(cloth)
 }
 labelSign('元气森林',0,2.14,1.15,.719,.139,'#313437');
 blockSite(84.4,591.54,Math.PI/2,1.37,.69);
 origin(83.68,592.67,Math.PI/2,apronY(83.68));
 for(let j=0;j<6;j++){
  const y=.162+j*.292;
  box(dark,0,y,0,.94,.044,.38);
  for(let i=-3;i<=3;i++)box([0xca2421,0xffbc27,0x40805a,0xef8531,0xf2dba7][(i+8+j*3)%5],i*.129,y+.132,0,.116,.21,.155,0,0,i*.026)
 }
 for(const x of [-.46,.46])box(0x292f33,x,1,0,.035,2,.039);
 box(0xad1a34,0,2.215,0,1.01,.52,.38);labelSign('超 市',0,2.23,.201,.84,.336,'#fff4e5');
 blockSite(83.68,592.67,Math.PI/2,.94,.38);
 // Narrow lines sag between the two eaves.
 for(let j=0;j<2;j++){
  origin(106+j*6,588.53,Math.PI/2,0);
  const curve=new T.QuadraticBezierCurve3(new V(-4,6.86,0),new V(0,5.37,j),new V(4,7.76,0));
  const pts=curve.getPoints(16);
  for(let k=1;k<pts.length;k++)limb(steel,pts[k-1],pts[k],.013,dark,actorRoot.matrix)
 }
 // An overhanging branch frames the entrance without obstructing the street.
 const leaves=batch(new T.SphereGeometry(1,6,4),950);
 origin(78.4,595.26,Math.PI/2,contour(78.4,595.26));
 let seed=36;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pt=t=>new V(10.9*t,4.76+2.08*Math.sin(2.59*t)+.12*Math.sin(15*t),-.6*t);
 limb(steel,new V(),pt(0),.143,0x493729,actorRoot.matrix);
 blockSite(78.4,595.26,0,.31,.31);
 for(let i=0;i<22;i++){
  const p=pt(i/22),q=pt((i+1)/22);
  limb(steel,p,q,.128-.124*i/22,0x493729,actorRoot.matrix);
  const tip=q.clone().add(new V(.69,-.65*rand()-.13,1.9*(rand()-.5)));
  limb(steel,p,tip,.021,0x554636,actorRoot.matrix);
  const twig=tip.clone().add(new V(.54,-.29+.21*Math.sin(i),.36*Math.cos(i)));
  limb(steel,tip,twig,.012,0x574832,actorRoot.matrix);
  for(let j=0;j<37;j++){
   const l=(j<8?twig:tip).clone().lerp(p,rand()**1.7).add(new V(rand()-.5,rand()*.67-.26,rand()-.5));
   part(leaves,[0x305324,0x234623,0x4d7029,0x6d8b40][j%4],l.x,l.y,l.z,.078,.014,.143,rand()*2,rand()*6,rand())
  }
 }
 finishBankBatch(leaves);finishBankBatch(stone);finishBankBatch(steel)
}


// Bake local transforms once. A parked row shares buffers with rideable models.
const fleetMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.39,metalness:.23});
function vehicleMesh(root,shade){
 const positions=[],colors=[],normals=[],indices=[];
 const lightGeo={ball:new T.SphereGeometry(.5,9,6),pill:new T.CapsuleGeometry(.5,1,3,8),tube:new T.CylinderGeometry(.5,.5,1,18),ring:new T.TorusGeometry(.44,.06,6,22)};
 const v=new V(),normal=new T.Matrix3(),identity=new T.Matrix4();
 root.updateWorldMatrix(true,true);
 if(root.parent)identity.copy(root.parent.matrixWorld).invert();
 root.traverse(o=>{
  if(!o.isMesh||o.material.map)return;
  const kind=Object.keys(geometryCache).find(k=>geometryCache[k]===o.geometry);
  const g=kind==='tube'&&o.scale.x<.18?o.geometry:lightGeo[kind]||o.geometry,m=new T.Matrix4().multiplyMatrices(identity,o.matrixWorld);
  normal.getNormalMatrix(m);
  const color=shade&&o.userData.fairing?new T.Color(shade):o.material.color;
  const start=positions.length/3;
  for(let i=0;i<g.attributes.position.count;i++){
   v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m);positions.push(v.x,v.y,v.z);
   v.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(normal);normals.push(v.x,v.y,v.z);
   colors.push(color.r,color.g,color.b)
  }
  for(let i=0;i<g.index.count;i++)indices.push(start+g.index.getX(i))
 });
 const g=new T.BufferGeometry();
 for(const [name,a] of [['position',positions],['normal',normals],['color',colors]])g.setAttribute(name,new T.Float32BufferAttribute(a,3));
 g.setIndex(indices);g.computeBoundingSphere();
 const mesh=new T.Mesh(g,fleetMaterial);mesh.castShadow=mesh.receiveShadow=true;return mesh
}
function fleetLabel(root,text,w,h,x,y,z,bg,fg,angle=0){
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=Math.round(640*h/w);
 const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,640,canvas.height);
 ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='bold '+Math.floor(canvas.height*.67)+'px Microsoft YaHei';ctx.fillText(text,320,canvas.height*.515,606);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.61}));
 m.position.set(x,y,z);m.rotation.y=angle;root.add(m);return m
}
function seatedStudent(id,rider,driver=false){
 const m=new T.Group(),c=[0x387fa5,0xf3e9d9,0x256051,0xc85841,0xf0b942][id%5],skin=0xf0bb94,navy=0x23354b;
 const y=rider?.92:.565,z=rider?.116:0;
 const ball=(col,x,h,d,w,H,D)=>piece(m,'ball',col,x,y+h,z+d,w,H,D);
 ball(c,0,.25,0,.46,.68,.317);ball(navy,0,.01,0,.4,.236,.314);
 ball(skin,0,.717,-.03,.272,.331,.298);ball(0x292629,0,.799,0,.31,.227,.318);
 if(rider){
  piece(m,'ball',id%2?0xffa84b:0xeff4e4,0,y+.842,z,.367,.24,.377);
  piece(m,'box',0x254765,0,y+.28,z+.164,.315,.38,.168)
 }
 for(const s of [-1,1]){
  if(rider)rod(m,navy,.016,[.147*s,y+.781,z],[s*.057,y+.573,z-.096]);
  if(rider)rod(m,navy,.042,[.129*s,y+.496,z+.092],[.134*s,y+.252,z-.123]);
  const thigh=[s*.139,y+.024,z],knee=[s*.178,y+.042,z-.32],ankle=[s*.158,y-.442,z-.219];
  rod(m,navy,.171,thigh,knee,'pill');rod(m,navy,.139,knee,ankle,'pill');
  piece(m,'ball',0xf0f0ee,ankle[0],ankle[1],ankle[2]-.061,.15,.133,.283);
  const shoulder=[s*.166,y+.45,z],elbow=[s*.254,y+.238,z-.163],hand=[s*(driver?.172:.26),y+(rider?.211:driver?.274:.12),z-(rider?.442:driver?.48:.305)];
  rod(m,c,.14,shoulder,elbow,'pill');rod(m,skin,.093,elbow,hand,'pill');
  piece(m,'ball',skin,...hand,.107,.115,.117)
 }
 studentFace((col,x,h,d,w,H,D,rx=0,ry=0,rz=0)=>piece(m,'ball',col,x,h,d,w*2,H*2,D*2,rz,rx),id,skin,0x292629,y+.717,z-.03,1,rider);
 if(rider){
  piece(m,'ball',navy,0,y+.81,z-.135,.345,.026,.19);
  piece(m,'box',0xf8e9bd,0,y+.275,z+.25,.232,.032,.009)
 }
 return vehicleMesh(m)
}
function shuttleShell(){
 const m=new T.Group(),white=0xf7f6ed,black=0x1b252d,rail=0xf2b830,silver=0xa3acb1;
 const box=(...v)=>piece(m,'box',...v),oval=(...v)=>piece(m,'ball',...v);
 box(black,0,.268,0,1.446,.128,4.17);box(white,0,.357,0,1.45,.076,4.16);
 box(white,0,1.988,0,1.536,.101,4.334);box(silver,0,1.935,0,1.55,.035,4.35);
 box(white,0,.604,-1.869,1.462,.586,.456);box(black,0,.924,-1.905,1.474,.14,.427);
 box(white,0,.79,1.996,1.48,.985,.206);box(black,0,1.46,2.04,1.475,.899,.097);
 oval(black,0,.699,-2.103,.17,.157,.02);oval(silver,0,.706,-2.117,.104,.088,.019);
 for(const s of [-1,1]){
  for(const z of [-1.344,1.39]){
   piece(m,'tube',0x191d24,s*.672,.257,z,.514,.197,.514,Math.PI/2);
   piece(m,'tube',silver,s*.774,.257,z,.312,.028,.312,Math.PI/2);
   piece(m,'tube',0x47515b,s*.795,.257,z,.19,.031,.19,Math.PI/2);
   box(white,s*.72,.527,z,.096,.072,.642)
  }
  for(const z of [-1.769,-.977,.041,1.04,1.947])box(black,s*.694,1.147,z,.065,1.566,.07);
  rod(m,black,.084,[s*.691,.908,-2.091],[s*.691,1.945,-1.858]);
  rod(m,black,.03,[s*.696,1.36,-1.939],[s*.872,1.303,-1.965]);
  box(black,s*.882,1.336,-1.974,.137,.259,.088);
  box(black,s*.495,.585,-2.102,.378,.143,.026,s*.147);
  for(const d of [.414,.585]){
   oval(0xe0ebed,d*s,.588,-2.126,.105,.099,.04);
   oval(d>.55?0xf39927:0xc63231,d*s,.472,2.109,.126,.122,.039)
  }
  oval(0xff9027,s*.512,.414,-2.114,.097,.096,.042);
  for(const z of [-.518,.504,1.473]){
   box(white,s*.694,.45,z,.06,.207,.533);
   for(const h of [.782,1.135])rod(m,rail,.035,[s*.723,h,z-.451],[s*.723,h,z+.451]);
   rod(m,rail,.036,[s*.72,.47,z+.404],[s*.72,1.935,z+.404])
  }
  for(let i=0;i<9;i++)box(i%2?0x435e80:0x4f708f,s*.743,1.4,.18+.067*i,.035,1.043,.07);
  rod(m,black,.019,[.03*s,.968,-2.117],[s*.51,1.271,-2.049])
 }
 for(const z of [-1.155,-.22,.75,1.694]){
  box(black,0,.725,z,1.261,.109,.406);
  box(0x31444b,0,.974,z+.175,1.262,.456,.077);
  for(const x of [-.516,.516])box(silver,x,.55,z,.039,.319,.053)
 }
 box(black,0,1.042,-1.748,1.35,.158,.254);
 for(const side of [-1,1]){
  for(const z of [-1.344,1.39]){
   piece(m,'tube',0xb2bcc5,side*.807,.257,z,.082,.018,.082,Math.PI/2);
   for(let j=0;j<6;j++)piece(m,'tube',0x283039,side*.795,.257+.121*Math.sin(j*Math.PI/3),z+.121*Math.cos(j*Math.PI/3),.037,.014,.037,Math.PI/2)
  }
  box(white,side*.713,.733,-1.814,.069,.27,.565);
  box(silver,side*.706,.701,-1.559,.036,.03,.34);
  box(silver,side*.716,.211,-.785,.147,.064,.778);
  box(black,side*.679,1.857,-1.476,.053,.162,.875);
  for(const z of [-.22,.75,1.694])box(silver,side*.539,1.205,z+.173,.26,.045,.056)
 }
 piece(m,'ring',black,-.394,1.032,-1.542,.399,.399,.349,0,.88);
 rod(m,black,.041,[-.394,1.024,-1.544],[-.39,.912,-1.747]);
 box(silver,0,.34,-2.113,1.415,.052,.04);
 box(white,0,.451,-2.083,.739,.095,.099);
 for(let j=0;j<4;j++)box(0x293440,0,.46+j*.018,-2.14,.55,.007,.012);
 const root=new T.Group();root.add(vehicleMesh(m));
 const glass=new T.Mesh(new T.BoxGeometry(1.36,1.022,.019),new T.MeshStandardMaterial({color:0x7592a9,transparent:true,opacity:.42,roughness:.19,metalness:.28}));
 glass.rotation.x=.225;glass.position.set(0,1.442,-1.976);root.add(glass);
 fleetLabel(root,'桂林电子科技大学',1.26,.171,0,1.799,-1.93,'#f8fbfd','#245386',Math.PI).rotation.x=.225;
 fleetLabel(root,'花江校园接驳',1.34,.65,0,1.365,2.101,'#205489','#e9f5fa');
 fleetLabel(root,'乐学路  ·  怡园  ·  教学区',1.34,.16,0,.908,2.103,'#f5f7ed','#1b416a');
 return root
}

const transit={bays:[],stops:[],buses:[],riders:[],models:[]};
let aboard=null,borrowed=null,requestStop=false,race=null,streetNotice='',noticeEnd=0;
function mobilityNote(t,ms=2450){streetNotice=t;noticeEnd=performance.now()+ms}
function flatDistance(a,x=px,y=py){return Math.hypot(a.x-x,a.y-y)}
function track(points,loop){
 const path=new T.CatmullRomCurve3(points.map(([x,y])=>new V(x,y,0)),loop,'centripetal');
 // Round corners only in a short interval next to each junction.
 const nodes=[],n=points.length;
 for(let i=0;i<n;i++){
  const p=path.points[i];
  if(!loop&&(i===0||i===n-1)){nodes.push(p);continue}
  for(const k of [-1,1]){
   const q=path.points[(i+k+n)%n];
   nodes.push(p.clone().lerp(q,Math.min(.32,4.2/p.distanceTo(q))))
  }
 }
 path.points=nodes;path.arcLengthDivisions=nodes.length*18;
 const L=path.getLength(),count=Math.ceil(L/.65),p=path.getSpacedPoints(count);
 const sample=s=>{
  const u=(loop?(s%L+L)%L:clamp(s,0,L))*count/L,i=Math.min(count-1,Math.floor(u));
  return p[i].clone().lerp(p[i+1],u-i)
 };
 function at(s,side=0){
  const c=sample(s),d=sample(s+1.24).sub(sample(s-1.24)).normalize();
  // The steps at the signal engineering building project into the mapped lane.
  let y=c.y-d.x*side;
  if(loop&&c.y>325&&c.y<341&&side<5){
   const w=1-T.MathUtils.smoothstep(Math.abs(c.x-307.5),13,29);
   y=mix(y,(d.x<0?330.58:331.65)-d.x*side*.71,w)
  }
  return {x:c.x+d.y*side,y,angle:Math.atan2(d.x,d.y)}
 }
 return {at,L,p}
}
function locateVehicle(a,point){
 Object.assign(a,point);a.sin=Math.sin(a.angle);a.cos=Math.cos(a.angle);
 a.h=a.shuttle?(laneHeight48(a.x,a.y)??supportedHeight(a.x,a.y)):(flatDistance(a,cam.position.x,-cam.position.z)<70||(a.x>330&&a.x<730&&a.y>-80&&a.y<500))?supportedHeight(a.x,a.y):contour(a.x,a.y)+.389;
 a.root.position.set(a.x,a.h,-a.y);a.root.rotation.y=-a.angle
}
function placeStop(line,n,x,y,range){
 let last=-100;
 for(let i=1;i<line.p.length-1;i++){
  const dist=j=>Math.hypot(line.p[j].x-x,line.p[j].y-y);
  if(dist(i)>range||dist(i)>dist(i-1)||dist(i)>dist(i+1)||i-last<45)continue;
  last=i;
  const s=line.L*i/(line.p.length-1),a=line.at(s,1.94),post=line.at(s,5.63);
  const stop={...a,s,n,post};line.stops.push(stop);
  if(transit.stops.some(b=>flatDistance(b,a.x,a.y)<2))continue;
  transit.stops.push(stop);
  const root=new T.Group(),h=supportedHeight(post.x,post.y);
  root.position.set(post.x,h,-post.y);root.rotation.y=-post.angle;
  piece(root,'tube',0x174754,0,1,0,.065,2,.065);
  piece(root,'box',0x124d57,0,1.74,0,.99,.545,.079);
  fleetLabel(root,'校园摆渡',.95,.219,0,1.87,.046,'#184955','#fff6da');
  fleetLabel(root,n,.95,.26,0,1.625,.046,'#fff6da','#12444a');
  fleetLabel(root,n,.95,.29,0,1.74,-.046,'#184955','#fff6da',Math.PI);
  scene.add(root)
 }
}
// Join the two curb lanes with round turns inside the ends of each road.
function scooterCircuit(points){
 const line=track(points,false),r=3.42,run=line.L-2*r,arc=Math.PI*r;
 function at(s){
  const back=s>=run+arc,sign=back?-1:1,d=back?s-run-arc:s;
  const along=back?line.L-r-Math.min(run,d):r+Math.min(run,d);
  const turn=Math.max(0,d-run)/r;
  const center=line.at(along,0);
  const gap=center.x>275&&center.x<346?clamp((Math.abs(center.y+796)-10)/10,0,1):1;
  const p=line.at(along,sign*(1.54+(r-1.54)*gap)*Math.cos(turn));
  const advance=sign*r*Math.sin(turn);
  p.x+=advance*Math.sin(p.angle);p.y+=advance*Math.cos(p.angle);
  p.angle+= (back?Math.PI:0)-turn;
  return p
 }
 return {L:2*(run+arc),at}
}
function riderAhead(a){
 for(const b of transit.riders){
  if(a===b||Math.abs(a.x-b.x)>3||Math.abs(a.y-b.y)>3)continue;
  const dx=b.x-a.x,dy=b.y-a.y,gap=dx*a.sin+dy*a.cos;
  if(gap>0&&gap<2.35&&Math.abs(dx*a.cos-dy*a.sin)<.75&&Math.cos(a.angle-b.angle)>.4)return true
 }
 return false
}
function initTransit(){
 const outfits=Array.from({length:5},(_,i)=>seatedStudent(i,true));
 function addRiders(path,count,start){
  for(let i=0;i<count;i++){
   const id=transit.riders.length,root=new T.Group();
   const s=(start+(i+.15*Math.sin(i*8.32))*path.L/count)%path.L;
   const rider=outfits[id%5].clone();rider.scale.setScalar(.75);
   root.add(transit.models[id%2].clone(),rider);scene.add(root);
   const a={root,s,path,scooter:true,speed:4.8+1.1*(.5+.5*Math.sin(id*5.71)),halfWidth:.243,halfLength:.556};
   locateVehicle(a,path.at(s,3.71));transit.riders.push(a)
  }
 }
 const template=shuttleShell(),driver=seatedStudent(0,false,true),people=Array.from({length:5},(_,i)=>seatedStudent(i,false));
 for(const [i,line] of lines48.entries()){
   const path=track(line.points,true);
   // Tight bend on line 8. Keep the outer corners of the 4.28 m body inside
   // the carriageway. Boarding and stop locations use the same path.
   if(i===7){
    const point=path.at;
    path.at=(s,side=0)=>{
     const q=point(s,side);
     if(side===1.94&&q.x<200&&q.y< -320){
      const inward=.57*(1-T.MathUtils.smoothstep(Math.hypot(q.x-110,q.y+405),35,65));
      q.x-=Math.cos(q.angle)*inward;q.y+=Math.sin(q.angle)*inward
     }
     return q
    }
   }
   path.stops=[];
   for(const [name,x,y] of line.stops)placeStop(path,name,x,y,11);
   path.stops.sort((a,b)=>a.s-b.s);
   const start=path.stops.find(a=>a.n==='怡园食堂')??path.stops[i%path.stops.length];
   const id=transit.buses.length+1,root=template.clone(),passengers=[];
   fleetLabel(root,'桂电 '+String(id).padStart(2,'0'),.413,.129,0,.472,2.117,'#f4b535','#242e33');
   for(const z of [-1.155,-.22,.75,1.694])for(const x of [-.394,0,.394]){
    if(z===-1.155&&x!==-.394||z===-.22&&x===.394)continue;
    const rider=(passengers.length?people[(id+passengers.length)%people.length]:driver).clone();
    rider.scale.setScalar(.75);rider.position.set(x,.399,z-.044);root.add(rider);passengers.push(rider)
   }
   const s=start.s;
   const bus={root,path,id,s,shuttle:true,speed:i?6.5:0,wait:i?0:10,current:i?null:start,passengers,halfWidth:.763,halfLength:2.14};
   bus.next=path.stops.findIndex(a=>a.s>s+.1);if(bus.next<0)bus.next=0;
   setLoad(bus);locateVehicle(bus,path.at(s,1.94));scene.add(root);transit.buses.push(bus)
 }
 for(const direction of [1,-1]){
   const line=site.busLine.slice(0,-1),path=track(direction===1?line:line.reverse(),true);
   addRiders(path,28,direction<0?37:15)
 }
 addRiders(scooterCircuit(streetRoutes[0]),28,23);
 addRiders(scooterCircuit(streetRoutes[1]),14,49)
}
function showShuttle(){
 const bus=transit.buses.find(b=>!b.manual)??transit.buses[0];bus.manual=false;bus.slope=0;const i=bus.path.stops.findIndex(a=>a.n==='怡园食堂');
 stopAt(bus,i<0?0:i);bus.wait=12;bus.brake=0;
 locateVehicle(bus,bus.path.at(bus.s,1.94));return bus
}
function setLoad(bus){
 bus.passengers.forEach((p,j)=>p.visible=j===0||Math.random()<.66);
 bus.passengers[1].visible=bus.passengers[5].visible=true
}
function stopAt(bus,index){
 bus.current=bus.path.stops[index];bus.s=bus.current.s;bus.wait=6;bus.speed=0;
 bus.next=(index+1)%bus.path.stops.length;setLoad(bus)
}
// Exchange one occupant at a side door, reusing the existing walking batches.
function passengerExchange(){
 for(const a of transit.buses){
  if(!a.root.visible||!a.wait||a.wait>6)continue;
  const t=6-a.wait,leaving=t<2.8;
  a.passengers[5].visible=t<.32||t>=5.5;
  if(t<.32||t>=5.5)continue;
  const f=leaving?(t-.32)/2.48:(5.5-t)/2.7;
  const [x,y]=fromSite(a.x,a.y,a.angle,.71+3.37*f,-.54+(leaving?-1:1)*1.27*f);
  const h=mix(a.h+.385,supportedHeight(x,y),clamp(f*5,0,1));
  origin(x,y,a.angle+(leaving?1.93:-1.93),h);
  actorRoot.scale.setScalar(.74*Math.min(1,(1-f)*8));actorRoot.updateMatrix();
  student({id:a.id+(leaving?2:3),stride:t*9,paused:false})
 }
}
function checkImpact(a,ds){
 if(!playing||hall||linkFloor||atlas.open||race)return false;
 if(!aboard&&flatDistance(a)<9&&Math.abs(ground-a.h)<1.5){
  nearbyCars.push(a);
  if(waitingForPlayer(a))return true;
  const before=carDistance(a,px,py),after=carDistance(a,px-a.sin*ds,py-a.cos*ds);
  if(after<(riding?.66:.315)&&after<before){
   if(a.speed>3&&!a.brake){
    if(a.scooter&&(driving||riding))strike79(a,false,a.angle,Math.max(4,Math.abs(speed)));
    knockDown(a)
   }
   return true
  }
 }
 return false
}
function transitStep(dt){
 if(!transit.buses.length)return;
 for(const a of transit.buses){
  if(a.impulse79){animateHit79(a,dt);continue}
  if(a.manual){
   a.root.visible=playing&&!race&&!(a===driving&&first)&&flatDistance(a,cam.position.x,-cam.position.z)<188;
   a.root.position.set(a.x,a.h,-a.y);a.root.rotation.set(a.slope||0,-a.angle,0,'YXZ');
   if(a!==driving&&a!==aboard&&flatDistance(a)<10)nearbyCars.push(a);
   continue
  }
  const {path}=a,next=path.stops[a.next],gap=(next.s-a.s+path.L)%path.L;
  const near=flatDistance(a,cam.position.x,-cam.position.z)<(playing?188:540);
  a.root.visible=playing&&near&&!race;
  a.brake=Math.max(0,(a.brake||0)-dt);

  if(a.wait>0){
   if(playing||a.id!==1||active!=='校园摆渡站')a.wait=Math.max(0,a.wait-dt);a.speed=0;

  }else if(!a.brake){
   const target=Math.min(7.4,Math.sqrt(gap*5.1)+.38);
   a.speed+=clamp(target-a.speed,-dt*3.25,dt*2.23)
  }
  const ds=a.brake?0:a.speed*dt;
  const behindCar=life.actors.some(b=>{
   if(!b.car||!b.framePos)return false;
   const [x,y,t]=b.framePos;
   if(Math.abs(a.x-x)>8||Math.abs(a.y-y)>8||Math.cos(t-a.angle)<.5)return false;
   const [side,dist]=relative(x,y,a.x,a.y,a.angle);return dist>0&&dist<6.65&&Math.abs(side)<1.8
  });
  a.paused=behindCar||checkImpact(a,ds)||a.brake>0||a.wait>0;
  if(!a.paused&&ds>0){
   for(const other of transit.buses){
    if(a===other||flatDistance(other,a.x,a.y)>5.35)continue;
    const [u,t]=relative(other.x,other.y,a.x,a.y,a.angle);
    if(t>0&&Math.abs(u)<1.51&&Math.cos(other.angle-a.angle)>.65){a.paused=true;a.speed=0;break}
   }
  }
  if(!a.paused&&ds>0){
   a.current=null;
   if(gap<=ds+.002)stopAt(a,a.next);else a.s=(a.s+ds)%path.L
  }
  locateVehicle(a,path.at(a.s,1.94));
  if(near&&!race&&study.enabled)strikeWalkers(a);
  if(a===aboard&&requestStop&&a.wait>0)exitShuttle()
 }
 for(const a of transit.riders){
  if(a.impulse79){animateHit79(a,dt);continue}
  const competing=race?.rival===a;
  a.root.visible=playing&&(competing||!race&&flatDistance(a,cam.position.x,-cam.position.z)<(playing?95:175));
  if(competing)continue;
  a.brake=Math.max(0,(a.brake||0)-dt);
  a.paused=checkImpact(a,a.speed*dt)||a.brake>0||!!a.tip||riderAhead(a);
  if(!a.paused&&transit.buses.some(b=>b.wait&&b.wait<6&&flatDistance(b,a.x,a.y)<4&&relative(b.x,b.y,a.x,a.y,a.angle)[1]>0))a.paused=true;
  if(!a.paused)a.s=(a.s+a.speed*dt)%a.path.L;
  locateVehicle(a,a.path.at(a.s,3.71));
  if(a.tip){
   a.tip=Math.max(0,a.tip-dt);
   a.root.rotation.order='YXZ';
   a.root.rotation.z=-1.08*Math.min(1,(1.65-a.tip)*4,a.tip*2);
   a.root.position.y+=.18*Math.abs(a.root.rotation.z)
  }
  if(a.root.visible&&!race&&study.enabled)strikeWalkers(a)
 }
}
function strikeWalkers(a){
 if(a.paused||a.speed<3)return;
 for(const b of life.actors){
  if(b.car||b.fall||b.grace||!b.rendered||Math.abs(a.x-b.x)>3||Math.abs(a.y-b.y)>3)continue;
  if(Math.abs(a.h-b.h)>1.1||carDistance(a,b.x,b.y)>.29)continue;
  if((b.x-a.x)*a.sin+(b.y-a.y)*a.cos<0)continue;
  if(conversation?.person===b)finishChat();
  b.fall={t:0,facing:b.angle,heading:fallDirection(b.x,b.y,b.h,a.angle+1.14)};
  a.brake=1.96;break
 }
}
function boardingBus(){
 if(driving||hall||linkFloor||fallen||air||race||riding)return null;
 let best=null,gap=Infinity;
 for(const b of transit.buses){
  const d=carDistance(b,px,py);
  if(Math.abs(ground-b.h)>1.15||d>=(b.wait?4.7:2.15)||d>=gap)continue;
  best=b;gap=d
 }
 return best
}
function driveBus(){if(civilianState||shore74.wet||elevated76())return;clearGear76();
 const bus=aboard||boardingBus();
 if(!bus||resting||driving)return;
 aboard=null;requestStop=false;takeCar(bus)
}
function exitShuttle(){
 const a=aboard;if(!a)return;
 if(!a.manual&&!a.wait){requestStop=!requestStop;mobilityNote(requestStop?'已预约下一站下车':'已取消下车预约');return}
 for(const side of [3.99,3.55,3,2.57,1.85])for(const d of [0,1,-1,2,-2]){
  const [x,y]=fromSite(a.x,a.y,a.angle,side,d),h=supportedHeight(x,y);
  if(!clearBody(x,y,h,.365)||parkedContact(x,y,.36)||transit.riders.some(b=>flatDistance(b,x,y)<1.65))continue;
  aboard=null;requestStop=false;keys={};applyLanding(x,y,a.angle);place=a.current?a.current.n+'站':'校园摆渡车旁';refreshHud();return
 }
 mobilityNote('车门前有障碍，请稍后再试');a.wait=Math.max(a.wait,1.5)
}
function shuttleView(dt){
 const a=aboard;speed=0;if(keys.KeyC)orbit=0;
 const [x,y]=fromSite(a.x,a.y,a.angle,.394,.264);
 px=x;py=y;ground=a.h+.4;yaw=a.angle;bodyHeading=yaw;
 player.position.set(px,ground,-py);player.rotation.set(0,-yaw,0);pose(dt,0);
 const dir=yaw+orbit;
 if(first){
  cam.position.set(px,ground+1.09,-py);
  cam.lookAt(px+Math.sin(dir),cam.position.y-Math.tan(pitch),-py-Math.cos(dir))
 }else{
  const d=dist+2.7;
  cam.position.set(a.x-Math.sin(dir)*d,a.h+2.17+d*Math.sin(pitch),-a.y+Math.cos(dir)*d);
  cam.lookAt(a.x,a.h+1.27,-a.y)
 }
 $('velocity').textContent='校园摆渡 '+String(a.id).padStart(2,'0')+'  ·  '+(a.speed*3.6).toFixed(0)+' km/h';
 $('where').textContent=a.manual?'摆渡车已停放':a.wait&&a.current?a.current.n+'站 · 停靠中':'下一站  '+a.path.stops[a.next].n;
 if(performance.now()-lastRadar>100){lastRadar=performance.now();drawRadar();mobilityHud()}
 renderDay()
}

function setupSharing(){
 for(const [i,model] of [bicycle,bicycle,pedalBike].entries()){
  const mesh=vehicleMesh(model,scooterColors[i]);mesh.scale.setScalar(.75);
  if(i===2)fleetLabel(mesh,'美团',.265,.111,0,.818,-.766,'#ffcb05','#25281d',Math.PI);
  transit.models.push(mesh)
 }
 const paintLine=batch(new T.BoxGeometry(),450);
 for(const [name,x,y,a] of site.cycleBays){
  const bay={x,y,name,a,slots:[]};transit.bays.push(bay);
  const positions=[0,1,2,3,4,5,6,7];
  for(let i=7;i>0;i--){const j=Math.floor(Math.random()*(i+1));[positions[i],positions[j]]=[positions[j],positions[i]]}
  // Assign the rentable bikes to clear slots first, keeping both bike types.
  const clear=positions.map((_,j)=>!trunkObstacle(...fromSite(x,y,a,(j-3.5)*.72,0),.56));
  const order=positions.map((_,i)=>i).sort((i,j)=>clear[j]-clear[i]||positions[i]-positions[j]);
  order.forEach((slot,rank)=>positions[slot]=rank);
  const count=Math.min(5+Math.floor(Math.random()*4),clear.filter(Boolean).length);
  const kinds=[0,1,2,...Array.from({length:5},()=>Math.random()<.45?0:Math.random()<.8?1:2)];
  for(let j=0;j<8;j++){
   const t=(j-3.5)*.72;
   const [u,v]=fromSite(x,y,a,t,0),h=supportedHeight(u,v);
   origin(u,v,a,h+.012);
   for(const k of [-1,1])part(paintLine,0xeaf4e6,0,0,k*.699,.721,.012,.043);
   part(paintLine,0xeaf4e6,-.36,0,0,.031,.012,1.42);
   if(j===7)part(paintLine,0xeaf4e6,.36,0,0,.031,.012,1.42);
   const rank=positions[j];if(rank>=count)continue;
   const kind=kinds[rank],root=transit.models[kind].clone();
   root.position.set(u,h+.006,-v);root.rotation.y=-a+(Math.random()-.5)*.147;
   scene.add(root);bay.slots.push({x:u,y:v,a,kind,root,bay})
  }
  const [p,q]=fromSite(x,y,a,-3.15,-.52);
  const pole=new T.Group();pole.position.set(p,supportedHeight(p,q),-q);pole.rotation.y=-a+Math.PI;
  piece(pole,'tube',0x4b555a,0,.8,0,.048,1.61,.048);
  fleetLabel(pole,'P',.45,.42,0,1.56,-.04,'#126b97','#ffffff',Math.PI);
  fleetLabel(pole,'共享车位',.59,.185,0,1.246,-.04,'#f8ffff','#135c75',Math.PI);
  fleetLabel(pole,'P',.45,.42,0,1.56,.04,'#126b97','#ffffff');
  fleetLabel(pole,'共享车位',.59,.185,0,1.246,.04,'#f8ffff','#135c75');
  scene.add(pole);bay.pole=pole
 }
 finishBankBatch(paintLine);initTransit();
 const b=transit.bays[0],station=transit.buses[0].current;
 for(const [key,x,y,a,d,el,az] of [
  ['共享停车区',b.x,b.y,b.a+Math.PI,5.58,.198,.55],
  ['校园摆渡站',station.x,station.y,station.angle+Math.PI,7.75,.132,.732],
  ['骑行邀约',b.x,b.y,b.a+Math.PI,7.2,.318,-.69]]){
  db.push([key,x,y,1,d]);places.set(key,{x,y,a,d,el,az,offset:-1.6})
 }
 $('challenge').onclick=challenge;
 $('mobility').onclick=()=>race||riding&&!pedalling?challenge():interactVehicle()
}
function updateParking(){
 for(const b of transit.bays){
  const d=flatDistance(b,cam.position.x,-cam.position.z);
  b.pole.visible=d<90;
  for(const a of b.slots)a.root.visible=a!==borrowed&&d<(playing?56:117)
 }
}
function parkedContact(x,y,r){
 for(const b of transit.bays){
  if(Math.abs(x-b.x)>4.7||Math.abs(y-b.y)>4.7)continue;
  for(const a of b.slots){
   if(borrowed===a)continue;
   const [u,v]=relative(x,y,a.x,a.y,a.a);
   if(Math.max(0,Math.abs(u)-.176)**2+Math.max(0,Math.abs(v)-.496)**2<r*r)return true
  }
 }
 return false
}
function nearestCycle(bike){
 let best=null,d=2.35;
 for(const b of transit.bays)if(flatDistance(b)<6)for(const c of b.slots){
  if(bike!==undefined&&bike!==(c.kind===2))continue;
  const l=flatDistance(c);
  if(l<d&&Math.abs(c.root.position.y-ground)<.81){best=c;d=l}
 }
 return best
}
function returnCycle(){
 if(borrowed){borrowed.root.visible=true;borrowed=null}
}
function boardCycle(slot){
 if(!slot||hall||fallen||resting||air||linkFloor||riding||aboard)return;
 const [x,y]=fromSite(slot.x,slot.y,slot.a,0,1.53);
 if(!clearBody(x,y,supportedHeight(x,y),.46)||transit.buses.some(b=>carDistance(b,x,y)<.72)){
  mobilityNote('车位前方有障碍，请换一辆');return
 }
 finishChat();toggleVehicle(slot.kind===2,scooterColors[slot.kind]);
 if(!riding)return;
 borrowed=slot;slot.root.visible=false;
 px=x;py=y;ground=supportedHeight(x,y);bodyHeading=yaw=slot.a;orbit=0;
 mobilityNote(pedalling?'美团单车 · F 下车':'电动车 · J 邀请骑行同学竞速')
}
function interactVehicle(){if(shore74.wet||elevated76())return;clearGear76();
 if(driving){exitCar();return}
 const target=nearestCar();if(target){takeCar(target);return}
 if(aboard){exitShuttle();return}
 if(fallen||hall||air||linkFloor)return;
 if(riding){toggleVehicle(pedalling);return}
 if(resting)toggleRest();
 const c=nearestCycle(),bus=boardingBus();
 if(bus&&(!c||flatDistance(bus)<3.3)){
  finishChat();resetMotion();aboard=bus;requestStop=false;orbit=.56;pitch=.201;
  $('sit').hidden=$('hallDoor').hidden=true;refreshHud();mobilityHud();return
 }
 if(c){boardCycle(c);return}
 const stop=transit.stops.find(q=>flatDistance(q)<5.5);
 if(stop){mobilityNote('正在候车 · 车辆停稳后按 F 上车');return}
 mobilityNote('请靠近车位或停靠的摆渡车 · E 快捷骑行')
}
function mobilityTravel(name){
 if(!['共享停车区','校园摆渡站','骑行邀约'].includes(name))return false;
 if(riding)toggleVehicle(pedalling);
 if(name==='校园摆渡站'){
  const bus=showShuttle();
  applyLanding(...fromSite(bus.x,bus.y,bus.angle,3.85,-.53),bus.angle-Math.PI/2);
  mobilityNote('怡园食堂站 · F 上车');return true
 }
 const b=transit.bays[0],slot=b.slots.filter(a=>a.kind!==2).sort((a,c)=>flatDistance(a,b.x,b.y)-flatDistance(c,b.x,b.y))[0];
 applyLanding(...fromSite(slot.x,slot.y,b.a,0,1.57),b.a+Math.PI);
 if(name==='骑行邀约'){boardCycle(slot);mobilityNote('按 J 邀请同学参加随机路段竞速',6500)}
 return true
}
function cancelTrip(){
 parkCar();
 aboard=null;requestStop=false;endRace();noticeEnd=0;
 if(borrowed){returnCycle();riding=pedalling=false}
 if($('mobility'))$('mobility').hidden=true;
 if(playing)refreshHud()
}
function arrivalEstimate(stop){
 let seconds=Infinity;
 for(const b of transit.buses){
  if(b.manual)continue;
  let elapsed=b.wait,at=b.s;
  for(let k=0;k<b.path.stops.length;k++){
   const q=b.path.stops[(b.next+k)%b.path.stops.length];
   elapsed+=(q.s-at+b.path.L)%b.path.L/7.4+2;
   if(flatDistance(q,stop.x,stop.y)<2){seconds=Math.min(seconds,elapsed);break}
   elapsed+=6;at=q.s
  }
 }
 return Number.isFinite(seconds)?'约 '+Math.ceil(seconds)+' 秒到站':'候车中'
}
function mobilityHud(){
 const panel=$('mobility'),button=$('challenge');
 button.hidden=challenges.active||!riding||pedalling||!!aboard;button.textContent=race?'退出比赛 J':'邀约竞速 J';
 let label='';
 if(aboard)label=aboard.manual?'F 下车　·　H 驾驶摆渡车':aboard.wait?'F 下车　·　'+Math.ceil(aboard.wait)+' 秒后发车':requestStop?'下一站下车　·　F 取消':'F 预约下一站下车';
 else if(race)label=raceLabel();
 else if(driving)label=performance.now()<noticeEnd?streetNotice:driving.mech?'空格跳跃 · 长按飞行 · X 下降 · F 离开':driving.heli?'空格上升 · X 下降 · R 导弹 · G 降落 · F 离开':driving.tank?'拖动或方向键瞄准 · G 开炮 · F 下车':driving.custom77?'G 鸣笛 · L 车灯 · F 下车':'F 停稳下车　·　V 切换视角';
 else if(nearestCar())label='F 接管汽车驾驶';
 else if(performance.now()<noticeEnd)label=streetNotice;
 else if(!riding&&!hall&&!resting&&!fallen){
  const bus=boardingBus(),c=nearestCycle();
  if(bus&&(!c||flatDistance(bus)<3.3))label='H 驾驶　·　F 搭乘 '+String(bus.id).padStart(2,'0')+' 号摆渡车　·　下一站 '+bus.path.stops[bus.next].n;
  else if(c)label='F 骑行　·　'+['珊瑚橙电动车','青绿电动车','美团单车'][c.kind];
  else{
   const stop=transit.stops.find(a=>flatDistance(a)<5.5);
   if(stop)label=stop.n+'站　·　'+arrivalEstimate(stop)
  }
 }else if(riding&&!pedalling&&transit.riders.some(a=>flatDistance(a)<15))label='J 邀请附近同学竞速';
 panel.hidden=!label;if(label&&panel.textContent!==label)panel.textContent=label
}

// A race uses a randomly selected, temporarily closed segment of the road network.
let previousCourse=-1;
// The course uses the same spline length as the previous short event, times four.
// Leave an equal lead-in and run-out on the longer OSM chain.
function raceTrack58(i,reverse){
 const original=site.courses[i][1],points=raceRoutes58[i];
 const raw=track(reverse?points.slice().reverse():points,false);
 const L=4*track(reverse?original.slice().reverse():original,false).L,offset=(raw.L-L)/2;
 if(offset<0)throw Error('Short course '+i);
 // The two events sharing the bend by the south forecourt have a narrower lane.
 function width(p){
  return .60+.40*T.MathUtils.smoothstep(Math.hypot(p.x-351,p.y+110),46,68)
 }
 function at(s,u=0){
  const p=raw.at(offset+clamp(s,0,L));
  u*=width(p);
  return {x:p.x+u*Math.cos(p.angle),y:p.y-u*Math.sin(p.angle),angle:p.angle}
 }
 const top=8.3*speedFactor*3,limit=[];
 // Brake before a corner. Both vehicles use the same curvature profile.
 for(let s=Math.ceil(L);s>=0;s--){
  const bend=Math.abs(angleDelta(at(s+4).angle-at(s-4).angle));
  const corner=clamp(Math.sqrt(8*26/Math.max(.01,bend)),9,top);
  limit[s]=Math.min(corner,Math.sqrt((limit[s+1]??top)**2+2*25))
 }
 return {L,at,top,limit,width}
}
function courseBlocks58(path,root){
 const result=[];
 for(let s=68;s<path.L-38;s+=74){
  let bend=Infinity,station=s;
  for(let j=s-12;j<=s+12;j+=3){
   const angle=Math.abs(angleDelta(path.at(j+11).angle-path.at(j-17).angle));
   if(angle<bend){station=j;bend=angle}
  }
  const side=result.length%2?-1:1,center=side*.98;
  const p=path.at(station,center);
  const bar=group(root,p.x,supportedHeight(p.x,p.y)+.025,-p.y);
  bar.rotation.y=-p.angle;bar.scale.x=path.width(p);
  // A breakaway striped barrier closes one side. The open lane is 2.7 m wide.
  for(const dx of [-1.13,1.13]){
   piece(bar,'box',0x2d3641,dx,.07,0,.43,.14,.64);
   piece(bar,'tube',0xf56a1b,dx,.56,0,.105,1,.105);
   piece(bar,'ball',0xffcd48,dx,1.09,0,.16,.16,.16)
  }
  for(let j=0;j<9;j++)piece(bar,'box',j%2?0xfffaf0:0xed5115,(j-4)*.313,.67,0,.315,.46,.14);
  result.push({s:station,side,center,bar,hit:false})
 }
 return result
}
function challenge(){if(challenges.active)return;if(shore74.wet||elevated76())return;clearGear76();
 if(race){endRace();mobilityNote('已退出竞速');return}
 if(!riding||pedalling||fallen||air||hall||linkFloor||aboard||resting||atlas.open)return;
 const rival=transit.riders.reduce((a,b)=>flatDistance(a)<flatDistance(b)?a:b);
 const local=rival.loaded&&flatDistance(rival)<26;
 let i=Math.floor(Math.random()*site.courses.length);
 if(i===previousCourse)i=(i+1)%site.courses.length;
 previousCourse=i;
 const name=site.courses[i][0],path=raceTrack58(i,Math.random()<.5);
 const root=new T.Group();scene.add(root);
 const n=Math.ceil(path.L/41),gates=[];
 const pale=0xc3fff4,green=0x00b99b;
 const markerMaterial=new T.MeshBasicMaterial({color:0x57ffda,transparent:true,opacity:.69,depthWrite:false});
 for(let j=0;j<=n;j++){
  const s=path.L*j/n,p=path.at(s),gate=group(root,p.x,supportedHeight(p.x,p.y)+.057,-p.y);
  gate.rotation.y=-p.angle;gate.scale.x=path.width(p);
  const flag=j===n?0xffc338:green;
  for(const k of [-1,1]){
   piece(gate,'tube',flag,k*3,1.26,0,.119,2.5,.119);
   piece(gate,'ball',pale,k*3,2.52,0,.24,.24,.24)
  }
  const light=new T.Mesh(new T.BoxGeometry(5.95,.088,.085),markerMaterial);
  light.position.y=2.52;gate.add(light);
  fleetLabel(gate,j===0?'起 点':j===n?'终 点':String(j).padStart(2,'0')+' / '+n,1.41,.456,0,2.794,.028,j===n?'#ffe196':'#12565c',j===n?'#132c39':'#ffffff');
  gate.visible=j<=3;gates.push({...p,gate,s})
 }
 const p=path.at(0,-.93);place=name+'竞速';
 finishChat();resetMotion();px=p.x;py=p.y;ground=supportedHeight(px,py);
 yaw=bodyHeading=p.angle;orbit=0;pitch=.146;viewFloor=NaN;
 race={name,path,rival,root,gates,next:1,t:-3.2,s:0,v:0,pace:path.top*.972,local,
  travel:0,side:-.93,npcSide:.93,blocks:courseBlocks58(path,root),hits:0,wasLoaded:rival.loaded,tip:rival.tip};
 if(!rival.root.parent)scene.add(rival.root);
 rival.tip=0;rival.root.rotation.z=0;locateVehicle(rival,path.at(0,.93));rival.root.visible=true;
 nearbyCars.length=nearbyStudents.length=0;noticeEnd=0;mobilityHud()
}
function endRace(){
 if(!race)return;
 const {root,rival,wasLoaded,tip}=race;
 if(place===race.name+'竞速')place=race.name;
 impactGrace=1.4;speed=0;
 scene.remove(root);
 const disposed=new Set();
 root.traverse(o=>{if(o.isMesh&&!Object.values(geometryCache).includes(o.geometry)){
  o.geometry.dispose();if(!disposed.has(o.material)){o.material.map?.dispose();o.material.dispose();disposed.add(o.material)}
 }});
 rival.tip=tip;locateVehicle(rival,rival.path.at(rival.s,3.71));
 if(!wasLoaded){rival.root.removeFromParent();rival.root.visible=false}
 race=null;if(playing)mobilityHud()
}
// Always advance along the road in short steps. Steering moves across
// lanes, allowing the player to dodge the barriers while the road bends.
function raceStep(dt,forward,steer,brake){
 const a=race;if(!a||atlas.open)return 0;
 const {path,blocks}=a;
 const elapsed=Math.max(0,a.t+dt)-Math.max(0,a.t);
 a.t+=dt;
 if(a.t<0)return 0;
 for(let left=elapsed;left>.000001;){
  const step=Math.min(1/90,left);left-=step;
  const cap=path.limit[Math.floor(a.travel)],npcCap=path.limit[Math.floor(a.s)]*.972;
  const target=brake?0:forward<0?forward*4:forward*cap;
  speed+=clamp(target-speed,-step*(brake?37:26),step*speedFactor*3.35*3);
  if(a.travel<=0&&speed<0)speed=0;
  a.v+=clamp(npcCap-a.v,-step*26,step*speedFactor*3.35*3*.972);
  const prev=a.travel;
  a.travel=clamp(prev+speed*step,0,path.L);
  a.side=clamp(a.side+steer*step*6.35*Math.min(1,Math.abs(speed)/3),-2.22,2.22);
  a.s=Math.min(path.L,a.s+a.v*step);
  const upcoming=blocks.find(b=>b.s>a.s-5);
  const aim=upcoming&&upcoming.s-a.s<36?-upcoming.side*1.68:Math.sign(a.npcSide||1)*1.48;
  a.npcSide+=clamp(aim-a.npcSide,-step*4.35,step*4.35);
  for(const b of blocks){
   if(!b.hit&&prev<=b.s+1&&a.travel>=b.s-1&&Math.abs(a.side-b.center)<1.76){
    b.hit=true;b.bar.visible=false;speed*=.36;a.hits++;a.hitUntil=a.t+1.1
   }
  }
  while(a.next<a.gates.length&&a.travel>=a.gates[a.next].s-.001)a.next++;
  if(a.s>=path.L&&!a.finish)a.finish=a.t-left;
  if(a.next>=a.gates.length){a.playerTime=a.t-left;break}
 }
 for(let j=0;j<a.gates.length;j++)a.gates[j].gate.visible=(j>=a.next&&j<=a.next+3);
 for(const b of blocks)b.bar.visible=!b.hit&&b.s>a.travel-18&&b.s<a.travel+170;
 const p=path.at(a.travel,a.side),other=path.at(a.s,a.npcSide);
 px=p.x;py=p.y;ground=supportedHeight(px,py);
 bodyHeading=p.angle+steer*.14;
 const look=path.at(a.travel+Math.min(9,Math.abs(speed)*.3),a.side);
 const heading=a.travel>path.L-2||Math.abs(speed)<2?p.angle:Math.atan2(look.x-px,look.y-py);
 yaw+=angleDelta(heading-yaw)*(1-Math.exp(-dt*14));
 locateVehicle(a.rival,other);
 if(a.playerTime){
  const result=(a.finish&&a.finish<a.playerTime?'同学先到':'你赢了')+' · '+a.name+'  '+a.playerTime.toFixed(2)+' 秒 · 碰撞 '+a.hits+' 次';
  endRace();mobilityNote(result,6200)
 }else if(a.finish&&a.t>a.finish+30){
  endRace();mobilityNote('同学已先到终点 · J 再赛一场',5600)
 }
 return steer
}
function raceLabel(){
 const a=race;
 if(a.t<0)return a.name+' · '+Math.round(a.path.L)+' 米 · W 加速　A/D 避障　Ctrl 刹车　'+Math.min(3,Math.ceil(-a.t));
 const next=a.blocks.find(b=>!b.hit&&b.s>=a.travel),d=next?next.s-a.travel:Infinity;
 const hint=a.t<a.hitUntil?'碰撞减速':d<55?(next.side>0?'← 靠左':'靠右 →')+' '+Math.ceil(d)+' m':'弯道辅助';
 return a.name+'　剩余 '+Math.ceil(a.path.L-a.travel)+' m　｜　'+hint+'　｜　'+a.t.toFixed(1)+' 秒　·　'+(a.finish?'对手已到达':'对手 '+Math.floor(a.s/a.path.L*100)+'%')
}


function transportRadar(ctx){
 const dot=(a,c,r)=>{
  const x=120+(a.x-px)*240/325,y=120-(a.y-py)*240/325;
  if(Math.hypot(x-120,y-120)>115)return;
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle='#fff';ctx.stroke()
 };
 if(challenges.active){challenges.radar(dot,ctx);return}
 for(const q of shore74.fleet?.boats||[])dot(q,'#0373db',6);
 if(race){
  ctx.beginPath();
  for(const a of race.gates)ctx.lineTo(120+(a.x-px)*240/325,120-(a.y-py)*240/325);
  ctx.strokeStyle='#047c74';ctx.lineWidth=4;ctx.stroke();
  dot(race.gates[race.next],'#00bb9c',7);dot(race.rival,'#9a3288',6)
 }else{
  for(const b of transit.bays)dot(b,'#116599',4);
  for(const a of transit.buses)dot(a,'#00816f',6)
 }
}

let sunTile='';
function renderDay(){
 if(playing&&shore74.depth>.4&&shore74.wet){
  const now=performance.now(),dt=Math.min(.16,(now-life.last)/1000);
  life.last=now;life.clock.value+=dt;life.swim(dt);
  (shore74.underwater??=makeDive())(r,cam,player,surface74(shore74.wet,px,py),shore74.clock);
  return
 }
 study.growGrass?.();
 syncLOD();
 atmosphere(performance.now());
 // Snap local shadow coverage, reusing the map across frames and camera turns.
 const eye=playing?player.position:controls.target;
 updateLampLights(eye);
 if(climate.snowfall){
  climate.snowfall.visible=climate.snowLevel.value>.01;
  if(climate.snowfall.visible){
   climate.snowfall.visible=!hall&&!indoor;
   climate.snowfall.position.copy(cam.position)
  }
 }
 if(climate.roadVolumes)climate.roadVolumes.visible=playing||controls.getDistance()<320;
 const closeLib=!playing&&study.enabled && Math.abs(eye.x-221)<106 && Math.abs(eye.z+175)<103 && (playing||controls.getDistance()<175);
 // A close view needs a local light footprint even in orbit mode.
 // Discrete bands and a snapped centre avoid rebuilding shadows every frame.
 const distance=controls.getDistance();
 const local=!playing&&distance<140;
 const radius=local?(distance<20?25:distance<42?46:distance<78?80:125):closeLib?(eye.x>247?46:78):playing?e25QualityProfile().shadowRange:controls.getDistance()<258?193:controls.getDistance()<691?376:526;
 const snap=local?Math.round(radius*.38):!playing?(controls.getDistance()>=691?124:62):14;
 const x=closeLib&&!local?(radius===46?265:201):Math.round(eye.x/snap)*snap;
 const z=closeLib&&!local?-175:Math.round(eye.z/snap)*snap;
 const key=x+','+z+','+radius;
 // Hysteresis prevents repeated shadow redraws when the player straddles a tile edge.
 const center=light.target.position;
 const reuse=(local||playing&&!closeLib)&&sunTile&&light.shadow.camera.right===radius&&
   Math.abs(eye.x-center.x)<snap*.7&&Math.abs(eye.z-center.z)<snap*.7;
 if(!reuse&&sunTile!==key){
  sunTile=key;
  light.target.position.set(x,0,z);light.position.copy(light.target.position).addScaledVector(sunshine,radius+175);
  const sc=light.shadow.camera;
  Object.assign(sc,{left:-radius,right:radius,bottom:-radius,top:radius,near:.5,far:2*radius+350});sc.updateProjectionMatrix();
  light.shadow.normalBias=Math.min(.30,.016+.9*radius/light.shadow.mapSize.x);light.shadow.bias=-(.011+2.0*radius/light.shadow.mapSize.x)/(sc.far-sc.near);
  r.shadowMap.needsUpdate=true;
 }
 if(foliage){
  leafMaterial.uniforms.screenY.value=r.domElement.height;
  foliage.visible=objects['行道树 · 湖岸 · 山林'].visible&&(playing||controls.getDistance()<860);
 }
 // Use a small view-independent caster set only when refreshing the sun tile.
 if(r.shadowMap.needsUpdate&&plants.visible&&radius<=193){
  for(const {caster,p,matrices} of casterRows){
   caster.count=0;
   for(let j=0;j<p.length;j+=3)if(Math.abs(p[j]-x)<radius+14&&Math.abs(p[j+2]-z)<radius+14){
    const k=j/3*16;caster.instanceMatrix.array.set(matrices.subarray(k,k+16),caster.count++*16)
   }
   caster.visible=caster.count>0;caster.instanceMatrix.needsUpdate=true
  }
 }
 try{renderStudy(closeLib)}finally{for(const {caster} of casterRows)caster.visible=false}
}

// Small ripples and grazing-angle sky light on the stream and the campus lakes.
function waterSurface(mat){
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 wp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;');
  shader.fragmentShader='varying vec3 wp;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   if(wp.y>.213 && wp.y<.245){
    vec3 v=normalize(cameraPosition-wp);
    float w=sin(wp.x*2.27+wp.z*15.3+sin(wp.z*2.1+wp.x*1.43)*1.4);
    float k=sin(wp.z*8.7-wp.x*.81+sin(wp.x*.533+wp.z*1.33)*2.1);
    float glow=pow(max(0.,w*k),7.);
    float fres=pow(1.-abs(v.y),3.);
    vec3 sky=mix(vec3(.215,.411,.487),vec3(.691,.86,.951),smoothstep(.02,.43,v.y));
    outgoingLight=mix(outgoingLight,sky,(.55+.07*w+.085*k)*fres);
    outgoingLight+=.012*(w+k)+glow*.083;
   }
   #include <opaque_fragment>
  `);
 };
}
let bloomMat;
const petalClock104={value:0};
// Keep the loose spring sprites small when a walking camera passes through them.
function softenFlakes101(material,falling=false){
 material.onBeforeCompile=shader=>{
  const key='#include <logdepthbuf_vertex>';
  if(falling){
   shader.vertexShader='attribute float petalFade; varying float sightFade;\n'+shader.vertexShader;
   shader.fragmentShader='varying float sightFade;\n'+shader.fragmentShader.replace(
    '#include <alphatest_fragment>','diffuseColor.a *= sightFade;\n#include <alphatest_fragment>');
  }else{
   // Small, coherent wind ripples on the outer sprays. No per-sprite CPU updates.
   shader.uniforms.petalClock=petalClock104;
   shader.vertexShader='uniform float petalClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float gust=petalClock*1.46+position.x*.92+position.z*.64;
    transformed.xz += vec2(.031*sin(gust), .019*cos(gust*.85));
    transformed.y += .016*sin(gust*1.32+position.y);
   `);
  }
  shader.vertexShader=shader.vertexShader.replace(key,`
   ${falling?'gl_PointSize = max(gl_PointSize, clamp(scale*.029,7.,14.)*(1.-smoothstep(12.,24.,-mvPosition.z)));':'gl_PointSize = max(gl_PointSize, clamp(scale*.021,5.,10.)*(1.-smoothstep(11.,28.,-mvPosition.z)));'}
   gl_PointSize = min(gl_PointSize, clamp(scale * .041, 9., 21.))
    * smoothstep(.6, 1.8, -mvPosition.z);
   ${falling?`
    vec2 ndc=gl_Position.xy/max(gl_Position.w,.001);
    float focus=length(ndc*vec2(1.42,1.));
    sightFade=smoothstep(.13,.44,focus)*smoothstep(1.3,3.1,-mvPosition.z);
    gl_PointSize *= petalFade;
    if(petalFade < .04 || sightFade < .04) gl_Position = vec4(2.,2.,2.,1.);
   `:''}
   if (-mvPosition.z < .61) gl_Position = vec4(2.,2.,2.,1.);
   ${key}`);
 };
}
// Old ground petals were baked into the asphalt. Rebuild a single spring
// mesh on the walking surface by the tree pits, after grading and curb work.
function plantLitter102(){
 const xyz=[],rgb=[],ix=[];
 const palette=[0xde779f,0xffc3dc,0xea94bc,0xb85576].map(n=>new T.Color(n));
 let seed=452391;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(const tree of flowerCrownCenters){
  for(let j=0;j<44;j++){
   const a=6.283*random(),r=.53+1.17*random();
   const x=tree.x+r*Math.cos(a),z=tree.z+r*Math.sin(a);
   if(!clearOfLane102(x,z,.19))continue;
   const h=pathTop102(x,-z);if(!Number.isFinite(h))continue;
   const angle=random()*6.283,w=.034+.029*random(),u=w*Math.cos(angle),v=w*Math.sin(angle);
   const first=xyz.length/3,col=palette[j%palette.length];
   for(let k=0;k<6;k++){
    const c=Math.cos(k*Math.PI/3),s=.64*Math.sin(k*Math.PI/3);
    const X=x+u*c-v*s,Z=z+v*c+u*s,Y=pathTop102(X,-Z);
    if(!Number.isFinite(Y)||Math.abs(Y-h)>.007)break;
    xyz.push(X,Y+.011,Z);rgb.push(col.r,col.g,col.b)
   }
   if(xyz.length!==3*(first+6)){xyz.length=rgb.length=first*3;continue}
   for(let k=1;k<=4;k++)ix.push(first,first+k+1,first+k)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setIndex(ix);g.computeVertexNormals();
 litter102=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.96,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 litter102.name='紫荆路 · 树下落花';litter102.receiveShadow=true;
 litter102.visible=climate.seasonId.value===0;plants.add(litter102)
}
function addCrownFlakes98(){
 if(!bloomMat){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  let c=canvas.getContext('2d');c.translate(32,32);
  for(let i=0;i<5;i++){
   c.rotate(Math.PI*.4);
   c.fillStyle=i%2?'#fff0fc':'#ffffff';
   c.beginPath();c.ellipse(15,0,15,10,.14,0,Math.PI*2);c.fill()
  }
  c.fillStyle='#ffacd4';c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.fill();
  let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  bloomMat=new T.PointsMaterial({size:.21,map:tex,vertexColors:true,alphaTest:.43,depthWrite:true,sizeAttenuation:true})
 }
 softenFlakes101(bloomMat);
 const group=new T.Group();group.name='紫荆路 · 树冠碎花';
 const shades=[0xffdae9,0xffbfdf,0xffe3f3,0xb979a4,0xec9ccd,0xf1c0df].map(n=>new T.Color(n));
 let seed=239951;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let start=0;start<flowerCrownCenters.length;start+=12){
  const xyz=[],rgb=[];
  for(const tree of flowerCrownCenters.slice(start,start+12)){
   // Follow the exposed tips of the final crown, including its underside.
   const src=tree.blooms||[],tips=[];
   for(let j=0;j<src.length;j+=3){
    const x=src[j],y=src[j+1],z=src[j+2];
    const dx=x-tree.x,dz=z-tree.z,dy=y-(tree.top-1.93);
    const rim=Math.hypot(dx/3.6,dy/1.98,dz/3.6);
    if(rim<.76)continue;
    const dir=Math.atan2(dz,dx);
    if(dy<-.64&&clearOfLane102(x,z,.56)){
     const floor=pathTop102(x,-z);
     if(Number.isFinite(floor)&&y>floor+2)tips.push([x,y,z,floor])
    }
    const n=dy<-.7?6:4;
    for(let k=0;k<n;k++){
     const a=dir+(rand()-.5)*1.75,r=.18+rand()*.34;
     const X=x+r*Math.cos(a),Z=z+r*Math.sin(a);
     if(!clearOfLane102(X,Z,.18))continue;
     const drop=dy<-.7?-.34-rand()*.48:dy>.65?.12+rand()*.38:(rand()-.5)*.85;
     xyz.push(X,y+drop,Z);
     const color=shades[Math.floor(rand()*shades.length)];
     rgb.push(Math.round(color.r*255),Math.round(color.g*255),Math.round(color.b*255))
    }
   }
   tips.sort((a,b)=>a[1]-b[1]);
   const count=tips.length?16:0;
   tree.tips=new Float32Array(count*4);
   for(let j=0;j<count;j++){
    const k=Math.floor(((j+rand())/count)*tips.length);
    tree.tips.set(tips[k],j*4)
   }
   delete tree.blooms
  }
  if(!xyz.length)continue;
  const coords=new Float32Array(xyz),colors=new Uint8Array(rgb);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(coords,3));
  geo.setAttribute('color',new T.BufferAttribute(colors,3,true));
  const points=new T.Points(geo,bloomMat);points.name='树梢散花';group.add(points)
 }
 bloomMat.visible=climate.seasonId.value===0;plants.add(group)
}
// Seeded clusters in world space. Near trees resolve into shaded sprays of leaves.
let foliage=new T.Group(),leafMaterial={uniforms:{screenY:{value:0},leafRange:{value:new T.Vector2()}}};
function plantLeaves(){
 let seed=71893;
 function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const canvas=document.createElement('canvas');canvas.width=canvas.height=192;
 const ctx=canvas.getContext('2d');ctx.translate(96,96);
 function sprig(a,x,y,len){
  const dx=Math.cos(a),dy=Math.sin(a);
  ctx.strokeStyle='#666152';ctx.lineWidth=1.85;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*len,y+dy*len);ctx.stroke();
  for(let i=0;i<9;i++){
   let side=i%2?1:-1,t=(i+1)/10;
   ctx.save();ctx.translate(x+dx*len*t,y+dy*len*t);ctx.rotate(a+side*(.45+rand()*.81));
   let l=12+rand()*15,w=5+rand()*7;
   for(let j of [-1,1]){
    let c=Math.floor(147+rand()*71+21*j);
    ctx.fillStyle='rgb('+c+','+(c+6)+','+(c-9)+')';ctx.beginPath();ctx.moveTo(0,0);
    ctx.quadraticCurveTo(l*.41,w*j,l,0);ctx.closePath();ctx.fill();
   }
   ctx.restore()
  }
 }
 for(let j=0;j<14;j++){
  const side=j%2?1:-1,y=49-Math.floor(j/2)*15;
  sprig(-1.57+side*(.5+rand()*.98),side*rand()*12,y,33+rand()*34)
 }
 sprig(-1.62,-2,7,70);sprig(-1.53,0,68,76)
 const texture=new T.CanvasTexture(canvas);
 leafMaterial=new T.ShaderMaterial({
  uniforms:{leafRange:{value:new T.Vector2(181,374)},vegetation:climate.plants,leafFog:climate.fog,weatherLight:climate.sky,seasonId:climate.seasonId,atlasLeaves:{value:texture},screenY:{value:innerHeight}},
  vertexShader:`
   attribute vec4 tint;
   attribute float roll;
   varying vec4 leaf;
   varying vec2 rot;
   uniform float screenY,seasonId;uniform vec2 leafRange;
   void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mv;
    float fade=1.-smoothstep(leafRange.x,leafRange.y,length(mv.xyz));
    float sparse=fract(sin(roll*53.12)*638.45);
    if(seasonId>2.5 && sparse<.34)fade=0.;
    float sz=tint.w*.5*screenY*projectionMatrix[1][1]*fade/max(1.,-mv.z);
    if(sz<2.1)gl_Position=vec4(2.,2.,2.,1.);
    leaf=vec4(tint.xyz,sz);
    gl_PointSize=clamp(sz,1.,360.);
    rot=vec2(cos(roll),sin(roll));
   }`,
  fragmentShader:`
   varying vec4 leaf;
   varying vec2 rot;
   uniform sampler2D atlasLeaves; uniform vec4 leafFog,vegetation,weatherLight;uniform float seasonId;
   void main(){
    vec2 uv=mat2(rot.x,rot.y,-rot.y,rot.x)*(gl_PointCoord-.5)+.5;
    vec4 col=texture2D(atlasLeaves,uv);
    if(col.a<mix(.115,.36,smoothstep(6.,39.,leaf.a))+.18*(1.-vegetation.w)||leaf.a<2.1) discard;
    vec3 tone=leaf.rgb;
    if(tone.g>tone.r && tone.g>tone.b)tone*=vec3(.72,.66,.52)*vegetation.rgb;else if(seasonId>.5)tone=vec3(.113,.23,.057)*vegetation.rgb;
    if(seasonId>2.5){
     float cap76=smoothstep(.25,.8,1.-gl_PointCoord.y+.26*(col.g-.42));
     tone=mix(tone,vec3(.68,.77,.86),cap76*.94);
    }
    float fogDepth=leafFog.a/max(.00001,gl_FragCoord.w);
    vec3 litLeaf=tone*mix(.21,1.63,col.g)*(.075+.925*weatherLight.x)*(1.-.28*weatherLight.z);
    gl_FragColor=vec4(mix(leafFog.rgb,litLeaf,exp(-fogDepth*fogDepth)),1.);
    #include <colorspace_fragment>
   }`
 });
 foliage=new T.Group();scene.add(foliage);
 const tiles=new Map(),color=new T.Color();
 for(let [x,y,z,w,h,red,green,blue,kind] of navData.canopies){
  let key=Math.floor(x/74)+','+Math.floor(z/74);
  if(!tiles.has(key))tiles.set(key,{v:[],c:[],r:[]});
  const {v,c,r}=tiles.get(key),N=kind===1?256:kind===2?26:132;
  color.setRGB(red/255,green/255,blue/255,T.SRGBColorSpace);
  for(let j=0;j<N;j++){
   const t=rand()*2-1,a=2.4*j+rand()*.51,b=Math.sqrt(1-t*t),dx=Math.cos(a)*b,dz=Math.sin(a)*b;
   let rad=kind===1?.97+rand()*.082:.63+rand()*.34+.135*Math.sin(a*5.+x)*Math.cos(t*3.+z)+.08*Math.sin(a*3.+z),light=.45+.49*(t*.69-dx*.52+dz*.48)+rand()*.54;
   light=Math.max(.28,light);
   v.push(x+w*rad*dx,y+h*rad*t,z+w*rad*dz);
   c.push(color.r*light*(.96+rand()*.51),color.g*light,color.b*light*(.67+rand()*.41),w*(kind===1?.36:kind===2?.75:.435)*(.76+rand()*.56));
   r.push(rand()*6.28)
  }
 }
 for(const {v,c,r} of tiles.values()){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('tint',new T.Float32BufferAttribute(c,4));g.setAttribute('roll',new T.Float32BufferAttribute(r,1));
  g.computeBoundingSphere();g.boundingSphere.radius+=12;
  const pts=new T.Points(g,leafMaterial);pts.renderOrder=2;foliage.add(pts)
 }
}

// Tileable vein clusters and grit. World-space coordinates stay fixed on moving views.
let grain,leafTile;
function surfaceDetail(mat,road){
 if(!grain){
  let seed=5242;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const values=Uint8Array.from({length:256*256},()=>rand()*256);
  grain=new T.DataTexture(values,256,256,T.RedFormat);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
  const c=canvas.getContext('2d');c.fillStyle='#292929';c.fillRect(0,0,512,512);
  for(let k=0;k<1850;k++){
   const x=rand()*512,y=rand()*512,angle=rand()*6.28,tone=rand()*86+68;
   for(let j=0;j<7;j++){
    const a=angle+1.4*j+rand(),d=rand()*14,L=6+rand()*10,w=L*(.19+rand()*.26);
    const u=x+d*Math.cos(a),v=y+d*Math.sin(a),lit=tone+rand()*86-29;
    for(let i of [-512,0,512])for(let l of [-512,0,512]){
     if(u+i < -18||u+i>530||v+l < -18||v+l>530)continue;
     c.save();c.translate(u+i,v+l);c.rotate(a);
     for(let s of [-1,1]){
      const f=lit+s*22;c.fillStyle='rgb('+f+','+f+','+f+')';
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.55*L,w*s,L,0);c.fill();
     }
     c.restore()
    }
   }
  }
  leafTile=new T.CanvasTexture(canvas);
  for(const tex of [grain,leafTile]){
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.needsUpdate=true;
   tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4
  }
 }
 mat.customProgramCacheKey=()=>road?'pavement':'botanic';
 mat.onBeforeCompile=shader=>{
  if(road)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   {
    float aggregate=texture2D(grain,worldP.xz*.24).r-.5;
    float pores=texture2D(grain,worldP.xz*.54).r-.5;
    float worn=texture2D(grain,worldP.xz*.009).r;
    float irregularity=aggregate+.63*pores+.23*(worn-.5);
    diffuseColor.rgb*=(.91+.16*worn)*(1.-.29*weatherLight.w);
    diffuseColor.rgb*=1.+.22*aggregate+.18*pores;
    roughnessFactor=mix(clamp(.976+.12*irregularity,.86,.998),.28+.32*worn,weatherLight.w);
    normal=normalize(normal-vec3(dFdx(irregularity),dFdy(irregularity),0.)*.30);
   }
  `);
  shader.uniforms.weatherLight=climate.sky;shader.uniforms.vegetation=climate.plants;shader.uniforms.grain={value:grain};shader.uniforms.leafTile={value:leafTile};
  shader.vertexShader='varying vec3 worldP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworldP=position;');
  shader.fragmentShader='varying vec3 worldP; uniform sampler2D grain,leafTile; uniform vec4 weatherLight,vegetation;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',(road?`
   if(worldP.y<7. && abs(vColor.r-vColor.b)<.29 && vColor.r>.39){
    float speckle=texture2D(grain,worldP.xz*.22).r-.5;
    float age=texture2D(grain,worldP.xz*.0026).r;
    outgoingLight*=(.914+age*.131+.19*speckle)*(1.-.26*weatherLight.w);
   }
   if(distance(vColor.rgb,vec3(.235,.271,.278))<.023||distance(vColor.rgb,vec3(.447,.455,.408))<.024){
    vec2 uv=worldP.xz;
    float grit=texture2D(grain,uv*.179).r-.5;
    float patches=texture2D(grain,uv*.0027).r-.5;
    float sand=texture2D(grain,uv*.061).r-.5;
    outgoingLight*=mix(vec3(.43,.404,.436),vec3(.83,.758,.703),
      (1.-smoothstep(4.,6.,abs(dot(worldP.xz-vec2(-442.94,-288.89),vec2(.644,.765)))))*
      (1.-smoothstep(230.,290.,abs(worldP.x+442.94))))*(1.+.94*grit+.19*patches+.42*sand);
   }
  `:`
   if(worldP.y<8. && vColor.r>.34 && abs(vColor.r-vColor.g)<.12){
    float dust=texture2D(grain,worldP.xz*.057).r-.5;
    outgoingLight*=(.98+dust*.26)*(1.-weatherLight.w*.23);
   }
   if(worldP.y>1.18 && vColor.r>vColor.g*1.4&&vColor.b>vColor.g*1.12&&vColor.r>.28){
     if(vegetation.w!=1.)outgoingLight=vegetation.rgb*vec3(.061,.177,.042)*(.08+.92*weatherLight.x);
     else outgoingLight*=.14+.86*weatherLight.x;
   }
   if(worldP.y>1.18 && vColor.g>1.1*vColor.r && vColor.g>1.12*vColor.b){
    vec2 st=vec2(worldP.x+.57*worldP.z,worldP.y-.62*worldP.z);
    vec2 ts=vec2(worldP.z-.77*worldP.x,worldP.y+.57*worldP.x);
    vec3 axis=abs(cross(dFdx(worldP),dFdy(worldP)));
    axis*=axis;axis/=max(1.e-24,axis.x+axis.y+axis.z);
    float vein=dot(vec3(texture2D(leafTile,worldP.zy*.31).g,texture2D(leafTile,worldP.xz*.28).g,texture2D(leafTile,worldP.xy*.33).g),axis);
    float lightPatch=texture2D(grain,st*.012).r;
    float glint=texture2D(grain,ts*.041).r;
    float dTree=distance(cameraPosition,worldP);
    float holes=(1.-smoothstep(85.,208.,dTree));
    if(vein+glint*.18 < holes*(.693-.25*(vegetation.w-1.)))discard;
    float shade=max(.19,1.+2.05*(vein-.52)+.55*(lightPatch-.5)+.35*(glint-.5));
    outgoingLight=(outgoingLight*.71+vColor.rgb*.34)*shade*vec3(.72,.68,.50)*vegetation.rgb*(.19+.81*weatherLight.x);
   }
  `)+'\n#include <opaque_fragment>');
 }
}


let playing=false,first=false,riding=false,run=false,player,bicycle,dummy,minimap,navMap,navAlpha87,trunkBins=null,pose,handle,keys={},roll=0,yaw=0,orbit=0,pitch=.185,dist=4.6,speed=0,step=0,px=302,py=172,ground=.42,last=0,drag=null,stick={x:0,y:0},place='图书馆',obstacle=false;
const speedFactor=1.25;
let pivotRig,air=0,vertical=0,lift=0,liftTime=0;
function resetAction(){motionDelta=0;followDistance=0;walkingInput=bodyHeading=null;
 air=vertical=lift=liftTime=landingTime=0;
 keys.Space=keys.touchAction=false;
}
function performAction(){if(kit76.flight||kit76.drone||kit76.tool==='jet')return;if(shore74.wet)return;if(driving)return;if(fallen)return;if(resting){toggleRest();return}
 if(!playing||atlas.open)return;
 if(riding){liftTime=.42;return}
 if(air===0&&vertical===0)vertical=4.55
}
function integrateAction(dt,brake){
 if(riding){
  if(brake)liftTime=0;
  const up=!brake&&(keys.Space||keys.touchAction||liftTime>0);
  liftTime=Math.max(0,liftTime-dt);
  lift=clamp(lift+dt*(up?2.15:-2.6),0,1);
 }else{
  landingTime=Math.max(0,landingTime-dt);
  const dropping=air>0&&vertical<0;
  air=Math.max(0,air+vertical*dt-4.905*dt*dt);
  if(dropping&&!air)landingTime=.29;
  vertical=air>0?vertical-9.81*dt:0
 }
 // Rotate the rider and bike around the rear axle, leaving the contact shadow on the road.
 pivotRig.rotation.x=.63*lift*lift*(3-2*lift);
 pivotRig.position.y=(pedalling?.315:.267*cycleScale)+air/.75;
 
}
const navData=campusNav;
const clamp=(x,a,b)=>Math.min(b,Math.max(x,a)),mix=(a,b,k)=>a+(b-a)*k;
const geometryCache={},paint={};
function group(parent,x=0,y=0,z=0){const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function piece(parent,type,c,x,y,z,w,h,d,rz=0,rx=0){
 const geom=geometryCache[type]??=(type==='ball'?new T.SphereGeometry(.5,16,12):type==='tube'?new T.CylinderGeometry(.5,.5,1,16):type==='ring'?new T.TorusGeometry(.44,.06,9,32):type==='pill'?new T.CapsuleGeometry(.5,1,5,14):new T.BoxGeometry());
 const mat=paint[c]??=new T.MeshStandardMaterial({color:c,roughness:.78,metalness:.04});
 const m=new T.Mesh(geom,mat);parent.add(m);m.scale.set(w,h,d);m.position.set(x,y,z);m.rotation.z=rz;m.rotation.x=rx;return m
}
function rod(parent,c,r,a,b,t='tube'){
 let A=new V(...a),B=new V(...b),u=B.clone().sub(A),m=piece(parent,t,c,0,0,0,r,u.length()/(t==='pill'?2:1),r);
 m.position.copy(A).lerp(B,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),u.normalize());return m
}
function link(m,a,b){let u=b.clone().sub(a);m.position.copy(a).lerp(b,.5);m.scale.y=u.length()*.59;m.quaternion.setFromUnitVectors(new V(0,1,0),u.normalize())}
const profileKey='huajiang-profile-v1';
let frog,human,prepareMounts,previewPose=false,landingTime=0;
const avatarThemes={
 milkfrog:{label:'奶蛙'},
 boy:{label:'男生',navy:0x203b53,hair:0x30282b,skin:0xf1ba89,cloth:0xf5f1df,blue:0x217c97,pants:0x31445b,pack:0xcf6c31},
 girl:{label:'女生',navy:0x5b3b65,hair:0x33272d,skin:0xf3bd98,cloth:0xffd4e5,blue:0xd65a98,pants:0x72516f,pack:0xf18fb3},
};
function readProfile(){
 try{
  const p=window.readHuajiangProfile?.()??JSON.parse(localStorage.getItem(profileKey)||'null');
  if(p&&!Object.hasOwn(avatarThemes,p.avatar))p.avatar='milkfrog';
  if(p&&avatarThemes[p.avatar])return {name:String(p.name||'花江同学').slice(0,16),avatar:p.avatar,initialized:true}
 }catch{}
 return {name:'花江同学',avatar:'boy',initialized:false}
}
let activeProfile=readProfile(),avatarPalette=null,avatarExtras=null;
function applyAvatarProfile(profile=readProfile()){
 if(!avatarThemes[profile.avatar])profile={...profile,avatar:'boy'};
 activeProfile={name:String(profile.name||'花江同学').slice(0,16),avatar:profile.avatar,initialized:profile.initialized!==false};
 const theme=avatarThemes[activeProfile.avatar];
 if(frog){
  frog.root.visible=activeProfile.avatar==='milkfrog';human.visible=!frog.root.visible;
  if(human.visible)for(const [mat,key] of avatarPalette)mat.color.setHex(theme[key])
 }
 if(avatarExtras){avatarExtras.girl.visible=activeProfile.avatar==='girl'}
 const chip=$('profileChip'),text=$('profileChipText');
 if(chip&&text){chip.hidden=false;chip.dataset.avatar=activeProfile.avatar;text.textContent='已初始化 · '+theme.label+' · '+activeProfile.name;chip.onclick=()=>window.openProfileSetup?.()}
 window.avatarProfile=()=>({...activeProfile,label:theme.label});
 return activeProfile
}
function makeAvatar(){
 player=group(scene);player.visible=false;player.scale.setScalar(.75);
 const theme=avatarThemes.boy,navy=theme.navy,hair=theme.hair,skin=theme.skin,cloth=theme.cloth,blue=theme.blue,pants=theme.pants,shoe=0xfdf9ee,pack=theme.pack,black=0x263540,turq=0x13ac98,gold=0xffb42d;
 avatarPalette=new Map();
 pivotRig=group(player,0,.267,.533);const riderFrame=group(pivotRig,0,-.267,-.533);
 dummy=group(riderFrame);human=group(dummy);frog=milkFrog(dummy);let body=group(human),head=group(body,0,.676,-.032),limbs=[];
 piece(body,'tube',cloth,0,.301,0,.426,.347,.284);
 piece(body,'tube',blue,0,.079,0,.439,.116,.287);
 piece(body,'ball',cloth,0,.471,0,.52,.198,.31);
 piece(body,'tube',skin,0,.563,0,.138,.174,.127);
 piece(head,'ball',skin,0,.026,-.016,.287,.331,.288);
 piece(head,'ball',hair,0,.095,.022,.329,.292,.327);
 piece(head,'ball',hair,0,.024,.09,.296,.226,.188);
 for(let i=-2;i<3;i++)piece(head,'ball',hair,i*.052,.128,-.106,.112,.101+.028*Math.cos(i*4),.113,i*.1);
 piece(head,'ball',hair,0,.153,.01,.308,.156,.305);
 const mouth=piece(head,'ball',0xb06452,0,-.051,-.154,.049,.01,.009);
 const smile=new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(
  new V(-.035,-.038,-.146),new V(0,-.069,-.156),new V(.035,-.038,-.146)
 ),12,.0053,7,false),mouth.material);
 smile.visible=false;head.add(smile);
 for(let s of [-1,1]){

  piece(head,'ball',skin,.143*s,.012,.005,.04,.071,.044);
  piece(body,'pill',navy,.153*s,.349,-.096,.055,.204,.069,-s*.173);
  piece(body,'pill',pack,.15*s,.47,.107,.076,.118,.113,s*.12,-.6);
  let u=piece(body,'pill',cloth,0,0,0,.14,.1,.14),l=piece(body,'pill',blue,0,0,0,.111,.13,.11),hand=piece(body,'ball',skin,0,0,0,.096,.127,.099);
  let thigh=piece(human,'pill',pants,0,0,0,.169,.23,.169),shin=piece(human,'pill',pants,0,0,0,.133,.21,.133),foot=group(human);
  piece(foot,'pill',shoe,0,-.034,-.058,.134,.133,.112,0,Math.PI/2);
  piece(foot,'box',navy,0,-.085,-.059,.134,.028,.264);
  piece(foot,'box',pack,0,-.027,.047,.133,.042,.035);
  hand.userData.grip77=s>0;l.userData.gauntlet76=hand.userData.gauntlet76=true;limbs.push({s,u,l,hand,thigh,shin,foot});
 }
 piece(body,'pill',navy,0,.295,.203,.366,.23,.176);
 piece(body,'pill',pack,0,.312,.228,.347,.211,.184);
 piece(body,'pill',0xe68a43,0,.226,.304,.278,.098,.094);
 piece(body,'box',navy,0,.27,.347,.231,.016,.009);
 piece(body,'box',cloth,0,.405,.317,.097,.04,.009);
 piece(body,'box',blue,0,.405,.322,.066,.018,.007);
 piece(body,'ring',navy,0,.552,0,.189,.192,.161,0,Math.PI/2);
 piece(head,'ball',skin,0,.001,-.158,.036,.043,.034);
 for(let s of [-1,1]){
  piece(head,'ball',hair,.058*s,.058,-.148,.048,.01,.009,-s*.135);

  piece(body,'pill',navy,.163*s,.299,.267,.026,.176,.067,-s*.042);
  piece(body,'box',gold,.101*s,.247,.355,.013,.046,.012);
  piece(body,'pill',blue,.167*s,.177,.227,.061,.094,.117);
  piece(body,'box',cloth,.093*s,.178,.343,.058,.017,.008);
  const foot=limbs.find(l=>l.s===s).foot;
  for(let j=0;j<3;j++)piece(foot,'box',blue,0,.016,-.079-j*.029,.096,.013,.012,s*.11)
 }
 rod(body,navy,.023,[-.061,.497,.219],[-.043,.581,.211]);
 rod(body,navy,.023,[.061,.497,.219],[.043,.581,.211]);
 rod(body,navy,.023,[-.043,.581,.211],[.043,.581,.211]);
 avatarExtras={girl:group(head)};
 // Profile-only accents stay in two lightweight groups and switch without rebuilding the rig.
 for(const s of [-1,1]){
  const lock=piece(avatarExtras.girl,'ball',hair,.149*s,-.121,.043,1,1,1,s*.10,-.14);
  lock.geometry=new T.LatheGeometry([[-.195,.002],[-.16,.034],[-.09,.053],[-.02,.061],[.06,.058],[.11,.036],[.13,.014],[.136,0]].map(([y,r])=>new T.Vector2(r,y)),14);
  piece(avatarExtras.girl,'ball',blue,.151*s,.015,.012,.105,.103,.105);
  piece(avatarExtras.girl,'ball',blue,.146*s,-.017,.017,.091,.032,.087,-s*.18)
 }
 applyAvatarProfile(activeProfile);
 bicycle=group(riderFrame);let wheels=[];
 handle=group(bicycle,0,0,-.49);
 for(let s of [-1,1]){
  const front=s<0,frame=front?handle:bicycle,wheel=group(frame,0,.267,front?0:.533);wheels.push(wheel);
  let tire=piece(wheel,'ring',0x1d2b34,0,0,0,.534,.534,.76);tire.rotation.y=Math.PI/2;
  let rim=piece(wheel,'ring',0xc3d2ce,0,0,0,.426,.426,.27);rim.rotation.y=Math.PI/2;
  piece(wheel,'tube',black,0,0,0,.16,.143,.16,Math.PI/2);
  for(let j=0;j<5;j++)piece(wheel,'box',0x9aacae,0,0,0,.022,.406,.019,0,j*Math.PI/5);
  for(let side of [-1,1]){
   let x=.079*side;
   if(front)rod(handle,turq,.049,[x,.26,0],[x,.666,.067]);else rod(bicycle,black,.05,[x,.26,.533],[x,.345,-.055]);
  }
 }
 piece(bicycle,'box',black,0,.236,.119,.31,.111,.694);
 piece(bicycle,'box',turq,0,.309,.124,.33,.055,.7);
 piece(bicycle,'pill',turq,0,.477,.283,.33,.246,.392,0,.14);
 piece(bicycle,'pill',black,0,.758,.177,.325,.249,.136,0,Math.PI/2);
 piece(bicycle,'ball',turq,0,.534,.512,.249,.09,.47);
 piece(bicycle,'box',0xfe5740,0,.547,.744,.158,.066,.036);
 piece(bicycle,'box',gold,0,.426,.736,.167,.122,.026);
 rod(bicycle,turq,.121,[0,.295,-.178],[0,.674,-.42]);
 rod(handle,black,.064,[0,.622,.07],[0,1.113,.14]);
 rod(handle,black,.039,[-.359,1.13,.137],[.359,1.13,.137]);
 for(let s of [-1,1]){
  rod(handle,0x283138,.054,[.24*s,1.13,.137],[.368*s,1.13,.137]);
  rod(bicycle,0xd1e7dd,.043,[.174*s,.508,.173],[.174*s,.57,.381]);
 }
 piece(handle,'ball',gold,0,1.101,.09,.218,.158,.198);
 piece(handle,'ball',0xfff8d0,0,1.102,.015,.144,.104,.073);
 piece(handle,'box',black,0,.75,-.083,.4,.036,.285);
 for(let y of [.82,.953])for(let s of [-1,1]){
  piece(handle,'box',black,0,y,-.083+s*.137,.41,.018,.018);
  piece(handle,'box',black,.197*s,y,-.083,.019,.018,.285);
 }
 for(let s of [-1,1])for(let j=-3;j<=3;j++)piece(handle,'box',black,.064*j,.858,-.083+s*.137,.012,.213,.011);
 pedalBike=new T.Group();prepareMounts=()=>prepareCycles(riderFrame);
 dressJoints(limbs,body,human,cloth,blue,pants,skin,navy);
 tagArms(limbs);
 const expressions=dressStudent({head,body,limbs,girl:avatarExtras.girl,piece,rod,vehicleMesh});
 // Isolate character colours from shared NPC, bike and street materials.
 for(const key of ['navy','hair','skin','cloth','blue','pants','pack']){
  const src=paint[theme[key]],mat=src.clone();avatarPalette.set(mat,key);
  human.traverse(o=>{if(o.material===src)o.material=mat})
 }
 applyAvatarProfile(activeProfile);
 let pace=0,sprintBlend=0,lean=0,look=0;
 pose=(dt,turn)=>{
  const active=!riding&&!(resting||aboard)&&!fallen,vel=active?Math.abs(speed):0;
  const a=1-Math.exp(-dt*13),smoothing=1-Math.exp(-dt*9);
  pace+=((active?clamp(vel/1.47,0,1):0)-pace)*a;
  sprintBlend+=(T.MathUtils.smoothstep(vel,2.17,5.25)-sprintBlend)*smoothing;
  lean+=(turn*pace-lean)*smoothing;
  const fs=fallen?fallState(fallen):null,impact=fs?fs.amount:0,brace=fs?fs.brace:0,push=fs?fs.push:0,crouch=fs?fs.crouch:0;
  const jog=sprintBlend,amount=active?pace:0;
  // Distance-based cadence keeps the support foot moving opposite ground travel.
  const period=.75*2*(.388+.093*jog)/(.51-.246*jog);
  if(active)step+=Math.PI*2*dt*speed/period*(1-.56*clamp(air/.5,0,1));
  roll-=dt*speed/(.75*(pedalling?.315:.267*cycleScale));
  for(const w of wheels)w.rotation.x=roll;
  handle.rotation.y=-turn*.245;player.rotation.z=riding?-turn*clamp(Math.abs(speed)*.021,0,.14):0;
  bicycle.visible=riding&&!pedalling;pedalBike.visible=riding&&pedalling;dummy.visible=!first&&!kit76.scoped;
  if(pedalBike.visible){for(const w of pedalBike.userData.wheels)w.rotation.x=roll;pedalBike.userData.crank.rotation.x=roll*.41}

  const breath=.005*Math.cos(performance.now()*.0026)*(1-amount);
  const wave=Math.cos(step-.12),sway=.027*Math.sin(step)*amount*(1-.63*jog);
  const land=active?Math.sin(Math.PI*clamp(1-landingTime/.29,0,1))**2:0;
  const tuck=active?T.MathUtils.smoothstep(air,0,.85):0;
  const low=!previewPose&&crouching();
  const jumpPhase=!previewPose&&challenges.solo?.flight.phase;
  const hip=(low?-.36:0)-.148*land-.045*tuck+((resting||aboard)?.698:riding?(pedalling?.911:.861*cycleScale):.953+breath*.44+amount*(-.043-.037*jog-(.029+.023*jog)*Math.cos(2*step-.15-1.38*jog)))-(fs?fs.crouch*.135:0)-brace*.03;
  body.position.set(sway,hip,(resting||aboard)?-.016:riding?(pedalling?.16:.13*cycleScale):0);
  const torsoX=(jumpPhase==='fall'?-1.09:low?-.21:0)-.21*land-.095*tuck+((resting||aboard)?-.08:riding?-.17:-.021-(.036+.195*jog)*amount)+(fs?impact*(.12-.055*crouch)+.145*crouch:0);
  body.rotation.set(torsoX,-wave*amount*(.095+.077*jog)+push*.055,-.038*amount*Math.sin(step)-lean*.088+impact*.065);
  const selfie=!previewPose&&active&&kit76.tool==='camera'&&kit76.camera.selfie&&!shore74.wet;
  const gesture=selfie?kit76.camera.gesture:'';
  const glance=angleDelta(yaw+orbit-bodyHeading);
  const glanceLimit=riding?.68:1.08;
  const gaze=clamp(glance,-glanceLimit,glanceLimit)*(1-T.MathUtils.smoothstep(Math.abs(glance),2.16,Math.PI));
  if(selfie)look=0;else look+=(gaze-look)*smoothing;
  head.rotation.set(-body.rotation.x*.81-pivotRig.rotation.x*.78+.014*Math.sin(2*step)*amount+(fs?impact*.2+crouch*.11:0),-look-.56*body.rotation.y,-body.rotation.z*.65);
  if(!previewPose&&active&&!fs&&isGun(kit76.tool)){
   const kick=Math.sin(Math.PI*kit76.shot/.22);
   body.rotation.set(-.096-(low?.11:0)-amount*.062+kick*.034,.115,-.012*Math.sin(step)*amount);
   head.rotation.set(-body.rotation.x*.88-clamp(pitch,-.96,.96)*.7,-.115,-.077)
  }
  if(!previewPose&&challenges.solo?.flinch){
   const k=challenges.solo.flinch,angle=(challenges.solo.hitBearing??bodyHeading)-bodyHeading;
   body.rotation.x+=.225*k*Math.cos(angle);body.rotation.z+=.24*k*Math.sin(angle);body.position.y-=.069*k;
   head.rotation.x-=.127*k
  }
  expressions(dt,amount,step,selfie||previewPose);
  smile.visible=!!gesture;mouth.visible=!smile.visible;
  if(selfie){
   head.rotation.y=-body.rotation.y;
   head.rotation.x-=clamp(pitch,-.32,.75)*.51;
   if(gesture==='peace')head.rotation.z+=.115;
   if(gesture==='wave')head.rotation.z-=.064
  }
  for(const j of limbs){
   const {s,u,l,hand,thigh,shin,foot}=j;
   const phase=step+(s<0?Math.PI:0),g=footCycle(phase,jog,amount);
   const A=new V(s*.095+sway,hip+.018,riding?body.position.z:-s*.037*wave*amount);
   const ankle=new V(s*(.108-.029*amount),g.y,g.z);
   if(!previewPose&&active&&!air&&!fallen&&!hall&&!linkFloor){
    const a=bodyHeading,c=Math.cos(a),d=Math.sin(a);
    const x=px+.75*(c*ankle.x-d*ankle.z),y=py-.75*(d*ankle.x+c*ankle.z);
    const top=Math.max(height(x,y),height(x+.135*d,y+.135*c));
    const rise=top-ground;
    if(rise>0&&rise<.39)ankle.y+=rise/.75
   }
   if(fs){
    ankle.x+=s*(.105*impact+.045*crouch);
    ankle.z=mix(ankle.z,s>0?.025:-.065,impact*.82)-crouch*.07;
    ankle.y+=(s>0?.062*brace+.07*crouch:.04*crouch)+.18*fs.twist;ankle.z+=s*.2*crouch
   }
   if(jumpPhase==='fall'||jumpPhase==='chute'){
    ankle.y+=jumpPhase==='fall'?.47:.14;ankle.x+=s*.11;
    ankle.z+=jumpPhase==='fall'?.64:-.15+s*.14
   }
   if(air>0){ankle.y+=tuck*(s>0?.31:.19);ankle.z=mix(ankle.z,s>0?.29:-.21,tuck)}
   if(riding)ankle.set(.168*s,.336*cycleScale+.098,-.076*cycleScale);
   if(riding&&pedalling)ankle.set(.139*s,.413+s*.142*Math.cos(roll*.41),.076+s*.142*Math.sin(roll*.41));
   if((resting||aboard))ankle.set(.149*s,.105,-.489);
   if(!previewPose&&s===1&&play32.court?.sport==='soccer'&&play32.action>0&&allowed32()){const kick=Math.sin(play32.action*Math.PI*2);ankle.z-=.69*kick;ankle.y+=.36*kick}
   const knee=(resting||aboard)?new V(.143*s,.658,-.425):solveLeg(A,ankle,.4365+.0025*amount,s);
   poseLink(thigh,A,knee);poseLink(shin,knee,ankle);
   j.hip.position.copy(A);j.knee.position.copy(knee);
   foot.position.copy(ankle);foot.rotation.set(active?g.angle:0,-.055*s,0);
   const swing=amount*Math.cos(phase-.16);
   const shoulder=.124+(.33+.49*jog)*swing+.229*jog;
   const fore=shoulder-.25-.98*jog+.08*amount*Math.sin(phase);
   const sh=new V(.208*s,.46,0),el=new V(.246*s,sh.y-.266*Math.cos(shoulder),.266*Math.sin(shoulder));
   const end=new V(s*(.237-.05*jog),el.y-.252*Math.cos(fore),el.z+.252*Math.sin(fore));
   if(fs){
    el.x+=s*(.105*brace+.045*push);
    end.x+=s*(.205*brace+.085*push);
    el.z=mix(el.z,.1,brace*.72);
    end.z=mix(end.z,.2*fs.back+.09*push,brace*.94);end.y+=.29*fs.twist+.11*fs.side*s*fs.roll;
    end.y+=push*.11;el.y+=push*.07;
    end.y+=.075*brace-.04*push
   }
   if(tuck||land){
    el.y+=tuck*.135;end.y+=tuck*(s>0?.33:.45);end.x+=s*(tuck*.13+land*.09);
    end.z+=tuck*.18*s-land*.18
   }
   if(riding){
    const mount=pedalling?pedalBike.userData.bar:handle;
    const grip=new V(.298*s,pedalling?0:1.13,pedalling?0:.137).applyEuler(mount.rotation).add(mount.position);
    grip.multiplyScalar(pedalling?1:cycleScale).sub(body.position).applyQuaternion(body.quaternion.clone().invert());
    el.copy(sh).lerp(grip,.51);el.y-=.127;el.x+=s*.041;
    end.copy(grip).addScaledVector(el.clone().sub(grip).normalize(),.03)
   }
   if((resting||aboard)){el.set(.218*s,.181,-.095);end.set(.139*s,.102,-.348)}
   if(jumpPhase==='chute'){
    el.set(.38*s,.59,.04);end.set(.33*s,.81,-.05)
   }else if(jumpPhase==='fall'){
    el.set(.45*s,.38,0);end.set(.65*s,.45,-.08)
   }
   hand32(s,el,end);
   poseHand(j,el,end,human.visible?gesture:'');
   j.shoulder.position.copy(sh);j.elbow.position.copy(el);
   poseLink(u,sh,el);poseLink(l,el,end);
   hand.position.copy(end).addScaledVector(end.clone().sub(el).normalize(),.03);
   hand.rotation.set(-fore,0,0);
   j.thumb.position.copy(hand.position).add(new V(-.034*s,.006,-.026))
  }
  waterPose74(body,head,limbs);pose76(limbs);
  if(frog.root.visible)frog.pose(body,limbs,shore74.wet||shore74.cast?1:amount,step,riding,resting||aboard,fs,tuck,land,gesture,poseHand,!previewPose&&handTool(kit76.tool)?kit76.objects[kit76.tool]:null,pitch,glance,kit76.shot)
 }
}
function characterCards(){
 const view=$('avatarPreview'),stage=new T.Scene(),camera=new T.OrthographicCamera(-1.22,1.22,1.22,-1.22,.1,12);
 const sun=new T.DirectionalLight(0xfff3da,2.15);
 sun.position.set(3,5,-4);stage.add(new T.HemisphereLight(0xfffaff,0xffdfbe,1.63),sun,dummy);
 camera.position.set(-4.7,1.41,-4.4);camera.lookAt(0,.95,0);
 const parent=pivotRig.children[0],saved=activeProfile,shadow=r.shadowMap.enabled;
 previewPose=true;r.shadowMap.enabled=false;r.setSize(540,540,false);
 try{
  for(const avatar of Object.keys(avatarThemes)){
   applyAvatarProfile({...saved,avatar});pose(0,0);(kit76.templates??={})[avatar]=dummy.clone();
   r.render(stage,camera);
   const c=document.createElement('canvas');c.width=c.height=540;c.dataset.model=avatar;
   c.setAttribute('aria-label',avatarThemes[avatar].label+'三维模型');
   c.getContext('2d').drawImage(r.domElement,0,0);view.append(c)
  }
  view.classList.add('modeled')
 }finally{
  parent.add(dummy);previewPose=false;applyAvatarProfile(saved);r.shadowMap.enabled=shadow;updateSize()
 }
}
function makeMap(){
 const c=document.createElement('canvas');c.width=c.height=4864;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.setTransform(2,0,0,-2,2432,2432);
 function polygons(p,col){
  ctx.fillStyle=col;for(let loops of p){ctx.beginPath();for(let [a,...pts] of loops){ctx.moveTo(...a);for(let v of pts)ctx.lineTo(...v);ctx.closePath()}ctx.fill('evenodd')}
 }
 polygons(navData.boundary,'#99c38c');riverMap(ctx,7.2,'#99c38c');
 ctx.globalCompositeOperation='source-atop';
 polygons(navData.sub,'#d1cbb8');polygons(navData.main,'#faf3d8');polygons(navData.walk,'#ede4ce');polygons(navData.courts,'#c6855a');
 streetMap(ctx,polygons);polygons(navData.water,'#3499bb');polygons(navData.bridge,'#ffd497');polygons(navData.build,'#465b77');polygons(navData.library,'#e6d6bc');polygons(navData.extra,'#465b77');
 drawNorthGate(ctx,polygons,osm33);
 minimap=document.createElement('canvas');
 minimap.width=minimap.height=2432;
 minimap.getContext('2d').drawImage(c,0,0,2432,2432);
 const full=$('mapImage').getContext('2d');full.imageSmoothingQuality='high';
 full.drawImage(c,32,32,4800,4800,0,0,1800,1800);
 navMap=new Uint8Array(4864*4864);
 navAlpha87=new Uint8Array(navMap.length/8);
 for(let row=0;row<4864;row+=128){
  const data=ctx.getImageData(0,row,4864,128).data;
  for(let j=0,i=row*4864;j<data.length;j+=4,i++){
   const a=data[j+3],r=data[j];
   if(a>=128)navAlpha87[i>>>3]|=1<<(i&7);
   if(a>140&&r>=128)navMap[i]=r
  }
 }
 c.width=c.height=1;
 // Exact circular trunk tests replace coarse raster holes, avoiding square air walls.
}
function pixel(x,y){if(Math.abs(x)>1215||Math.abs(y)>1215)return 0;return navMap[Math.floor(2432-2*y)*4864+Math.floor(2432+2*x)]}
function height(x,y){return hall?(hall.track?ground:hall.level):linkFloor&&onLink(x,y)?linkFloor:doorAtDining(x,y)?.h??supportedHeight(x,y)}
function baseHeight(x,y){
 let a=(x+1120)/20,b=(y+1020)/20,i=Math.floor(a),j=Math.floor(b),t=navData.terrain;
 if(!t[j]||!t[j+1])return 0;
 if(Math.abs(x-307.5)<8.13&&y>333.8&&y<344.09)return Math.min(1.84,.483+.378*(y-333.8));
 if(x>564&&x<710&&y>770&&y<810){
  const dx=x-636.80445,dy=y-790.4978,L=Math.hypot(73.3439,9.7484),u=Math.abs((dx*73.3439-dy*9.7484)/L),v=Math.abs((dx*9.7484+dy*73.3439)/L);
  if(v<5.54&&u<L/2+29)return (u<L/2?6.82-1.43*(u/(L/2))**2:.394+4.996*(1-(u-L/2)/29))+(v>4.1?.171:.02)
 }
 if(x>302&&x<318&&y>=-285&&y< -281)return .36+.101*(y+285);
 if(x>299&&x<315&&y>=-239&&y< -235)return .765-.093*(y+239);
 if(x>=266.37&&x<272&&y>163.27&&y<186.73)return 1.565-.12*clamp(Math.floor((x-266.37)/.56),0,9);
 if(pixel(x,y)===230)return 1.588;
 a-=i;b-=j;
 let z=a>b?t[j][i]*(1-a)+t[j][i+1]*(a-b)+t[j+1][i+1]*b:t[j][i]*(1-b)+t[j+1][i]*(b-a)+t[j+1][i+1]*a;
 let k=pixel(x,y);return Math.max(z||0,k===255?.765:k===250?.389:k===234?pavementTop(x,y,.515):k===233?pavementTop(x,y,.475):k===236||k===235?pathLevel():k===237?.455:k===198?.462:k===209?.333:.16);
}
function legal(x,y,margin=.34){
 return pixel(x,y)&&pixel(x-margin,y)&&pixel(x+margin,y)&&pixel(x,y+margin)&&pixel(x,y-margin)&&!trunkObstacle(x,y,margin)
}
function landing(x,y){
 // Seek a flat landing with clearance for the rider on all sides.
 for(let r=0;r<195;r+=1.25){
  const samples=Math.max(1,Math.ceil(Math.PI*r));
  for(let k=0;k<samples;k++){
   const a=k*2*Math.PI/samples,u=x+r*Math.sin(a),v=y+r*Math.cos(a);
   if(y>885&&deckHeight(x,y)!==undefined&&clearBody(x,y,supportedHeight(x,y),.52))return [x,y];
     if(!legal(u,v,1.15)||baseHeight(u,v)>2||!clearBody(u,v,supportedHeight(u,v),.52))continue;
   if(!legal(u-.7,v-.7,.38)||!legal(u+.7,v-.7,.38)||!legal(u-.7,v+.7,.38)||!legal(u+.7,v+.7,.38))continue;
   return [u,v]
  }
 }
 return null
}
function applyLanding(u,v,angle){
 const tool=kit76.drone?droneReturn:handTool(kit76.tool)?kit76.tool:'rifle';
 resetKit76();leaveWater74();end32();cancelTrip();resetImpact();finishChat();clearHall();linkFloor=0;resting=null;
 resetAction();px=u;py=v;ground=height(u,v);yaw=angle;speed=0;orbit=0;pitch=first?(riding?.278:.025):.13;
 if(challenges.active){
  riding=pedalling=false;bodyHeading=yaw;
  select76(tool);challenges.transfer()
 }
}
function locate(x,y,angle){
 const dest=landing(x,y);if(!dest)return false;
 const [u,v]=dest;
 applyLanding(u,v,angle??Math.atan2(x-u,y-v));return true
}
function travel(n,guard=true){
 if(challenges.solo)return false;
 if(guard)guardTravel();
 if(n==='全校'){leave();return}
 let d=lookup(n);if(!d)return;
 place=n;select(null);note(null);$('tips').hidden=true;
 let special={'篮球练习场':[25,748,Math.PI],'足球练习场':[-232,115,Math.PI/2],'排球练习场':[-379,73,0],'主席台':[102,706.56,-Math.PI/2],'图书馆':[284,175,-Math.PI/2],'图书馆一楼':[221,175,-Math.PI/2],'紫荆花大道':[-458.66,275.69,.872],'孔子雕像':[308.37,193.5,.025],'食堂背面':[67,581,Math.PI],'第十七教学楼':[285,-249,-1.44],'A区宿舍':[-159,623,0],'B区宿舍':[-111,811,.1],'C区宿舍':[128,828,0],'D区宿舍':[-644,37,-1.54],'F区宿舍':[-464,-436,-.71],'正德广场':[307,278,0],'思援湖':[-185,183,.02],'思援桥':[-141.9,205.03,1.736],'北门后街':[-3.53,868.35,-.706],'北门':[-7.31,858.5,.3674],'商业街':[89.8,589.4,1.59],'后街美食城':[-47.1,913.15,-.499],'阳光广场':[-47.1,913.15,-.499],'弘大花江荟谷':[22,924,.08],'彩虹大道':[-185,74,0],'中央食堂':[61,485,0],'食堂左通道':[61,485,0],'食堂右通道':[67,485,0],'红亮':[-87,436,.17],'花江慧谷':[-260,398,1.57],'信通楼':[307.5,312,0],'文科楼':[62,120,-1.394],'东门花园':[272.76,175.2,1.62],'南门':[320.3,-820,-.087],'迎宾桥':[310,-288,0],'相思湖':[350,173,1.57],'花江桥':[576.1,798.57,1.70294],'花江步道':[602.62,724,.15],'国防生训练场':[492,208,-.32],'相思湖畔林荫道':[495,202,-.24],'花江运动区':[104,653,0],'思齐湖运动区':[48,-726,.23],'思进湖':[-78,-22,Math.PI]};
 special['食堂路口']=[64,436,-.922];
 if(n==='图书馆侧景')n='图书馆';
 if(n==='一楼')n='图书馆一楼';
 if(playing&&n==='图书馆一楼')return enterLibrary();
 if(n==='十七教')n='第十七教学楼';
 if(n.includes('中央食堂')||n==='食堂正门')n='中央食堂';
 if(n.includes('主席台'))n='主席台';
 for(const label of ['信通楼','文科楼','红亮','东门花园'])if(!places.has(n)&&n.includes(label))n=label;
 const ok=places.has(n)?siteTravel(n):special[n]?locate(...special[n]):locate(d[1],d[2],null);
 if(!ok){announce('附近没有可通行的落点');return false}
 if(n==='图书馆'||n==='图书馆一楼')pitch=first?.04:.1;
 if(n==='紫荆路'||n==='食堂背面')pitch=first?-.154:-.057;
 if(n==='孔子雕像'){yaw=first?-.158:.025;pitch=first?-.121:-.049}
 if(n==='主席台')pitch=first?-.082:-.044;
 if(['文科楼','信通楼','红亮'].includes(n))pitch=first?-.26:-.097;
 if(n==='中央食堂'||n.includes('通道')||n==='花江慧谷')pitch=first?-.14:-.032;
 if(n==='南门')pitch=first?-.17:-.109;
 $('where').textContent=place;
 for(let el of $('nav').children)el.classList.toggle('on',el.innerText===n)
}
function drawRadar(){
 radarX=px;radarY=py;
 let ctx=$('radar').getContext('2d');ctx.fillStyle='#d4e3d7';ctx.fillRect(0,0,240,240);ctx.drawImage(minimap,1216+px-162.5,1216-py-162.5,325,325,0,0,240,240);
 transportRadar(ctx);ctx.save();ctx.translate(120,120);ctx.rotate(yaw+(challenges.solo?orbit:0));ctx.fillStyle='#ff6026';ctx.strokeStyle='white';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-18);ctx.lineTo(13,13);ctx.lineTo(0,7);ctx.lineTo(-13,13);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
 ctx.fillStyle='#183838';ctx.font='bold 21px Arial';ctx.fillText('N',112,26)
}
function enter(){
 if(playing)return;
 guardTravel();
 if(!navMap)makeMap();
 let initial=focus?.name||(active==='全校'?'图书馆':active);
 playing=true;updateSize();player.visible=true;controls.enabled=false;flying=null;keys={};last=performance.now();
 document.body.classList.add('playing');$('pins').hidden=true;
 cam.fov=64;cam.far=e25QualityProfile().far;cam.near=.125;cam.updateProjectionMatrix();
 scene.fog=new T.FogExp2(0xc4e1e8,.00138);
 travel(initial,false);refreshHud()
}
function leave(){challenges.stop();letter100.hide();resetKit76();leaveWater74();end32();cancelTrip();resetImpact();finishChat();clearHall();linkFloor=0;resting=null;$('sit').hidden=true;
 if(!playing)return;
 first=false;riding=false;pedalling=false;run=false;playing=false;updateSize();player.visible=false;controls.enabled=true;keys={};drag=null;document.body.classList.remove('playing');$('pins').hidden=false;
 scene.fog=null;setScene(false);go('全校',true)
}
function refreshHud(){
 if(shore74.wet){
  $('switch').innerText=first?'第三人称 V':'第一人称 V';
  for(const id of ['bike','action','ride'])$(id).hidden=true;
  $('run').innerText='加速';$('motionHint').textContent=shore74.boat?'W/S 前进倒退　A/D 转向　Shift 加速　E 下船':'WASD 游泳　Shift 加速　C 潜水　L 回岸';
  $('runHint').hidden=true;$('spaceHint').textContent=shore74.boat?'刹车':'上浮';return
 }
 $('ride').hidden=false;
 $('runHint').hidden=!!(driving||aboard||riding);
 $('switch').innerText=first?'第三人称 V':'第一人称 V';
 if(driving){
  $('bike').hidden=$('run').hidden=true;$('action').hidden=false;
  $('ride').textContent='下车 F';$('action').textContent=driving.mech?'跳跃 / 飞行':driving.heli?'升高 · 空格':'刹车 · 空格';
  $('motionHint').textContent='W 加速　S 倒车　A D 转向　V 视角';
  $('spaceHint').textContent=driving.mech?'跳跃 / 长按飞行':driving.heli?'上升 · X 下降':'刹车';return
 }
 for(const id of ['bike','action','run'])$(id).hidden=!!aboard;
 if(aboard){
  $('ride').innerText='下车 F';$('motionHint').textContent='F 下车或预约下车　鼠标环顾';$('spaceHint').textContent='';
  $('switch').innerText=first?'第三人称 V':'第一人称 V';return
 }
 $('motionHint').textContent=riding?'W S 加减速　A D 转向':'WASD 移动　鼠标环顾　C 回正';
 $('bike').textContent=pedalling?'下单车 B':'单车 B';
 $('switch').innerText=first?'第三人称 V':'第一人称 V';
 $('ride').innerText=riding?'下车 F':'上车 F';$('ride').classList.toggle('on',riding);
 $('action').innerText=riding?'翘头 · 空格':'跳跃 · 空格';
 $('spaceHint').textContent=riding?'翘头　Ctrl 刹车':'跳跃';
 $('run').innerText=riding?'刹车 Ctrl':'跑步';$('run').classList.toggle('on',run&&!riding)
}
function ride(){if(aboard)exitShuttle();else toggleVehicle(riding?pedalling:false)}
function view(){if(kit76.drone)return;
 const prev=first,angle=pitch;
 watchdog.arm('视角切换',()=>{first=prev;pitch=angle});
 first=!first;if(!challenges.active&&!handTool(kit76.tool))pitch=driving?(first?.035:.23):first?(riding?.278:.025):.158;refreshHud()}
let lastRadar=-100;
// World coordinates are metres east/north. Never project a roof onto a walker below it.
const kit76={cells:new Map(),buildings:new Map(),tool:'',roof:false,flight:false,vel:new V(),anchor:null,
 drone:null,time:0,pulse:0,shot:0,open:false,objects:{},fans:[],buttons:[]};
const tile76=(x,y)=>Math.floor(x/10)*4096+Math.floor(y/10);
function buildSurfaces76(){
 const K=kit76,owned=new Set(clickable);
 for(const o of world.children){
  if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.position)continue;
  const name=o.name,stand=name==='场景细节.570',cover=name==='场景细节.576',lib=name==='图书馆';
  const shell=owned.has(o)||/独栋|蓝瓦住宅|南门 · 东侧值班楼|玻璃岗亭|屋面|屋顶|坡顶|蓝瓦顶|检修露台|廊顶|折脊|后街上层|其他校门|门卫|小楼|附楼|礼堂双屋|十一教 .*天井|北门 · .*岗亭|后街.*顶棚|后街.*屋脊/.test(name);
  if(!shell&&!stand&&!cover)continue;
  const g=o.geometry,p=g.attributes.position,idx=g.index?.array;
  let best=null,score=0;
  for(let k=0;k<(idx?.length??p.count);k+=3){
   const i=idx?idx[k]:k,j=idx?idx[k+1]:k+1,l=idx?idx[k+2]:k+2;
   const x=p.getX(i),y=-p.getZ(i),h=p.getY(i);
   if((stand||cover)&&(x<38||x>59||y<632||y>781))continue;
   const u=p.getX(j)-x,v=-p.getZ(j)-y,s=p.getX(l)-x,t=-p.getZ(l)-y,d=u*t-v*s;
   if(Math.abs(d)<.055)continue;
   const H=p.getY(j)-h,E=p.getY(l)-h;
   if((t*H-v*E)**2+(u*E-s*H)**2>1.7*d*d)continue;
   const stair=(stand&&h<=7&&d>0)||(lib&&x>=264&&x<274&&h>0&&h<2&&d>0&&y>157&&y<193)||name==='花江田径场看台与主席台'&&d>0;
   if(!stair&&(h<2||Math.abs(d)<.21))continue;
   const f=[x,y,u,v,s,t,1/d,h,H,E,stair,name];
   for(let a=Math.floor((x+Math.min(0,u,s))/10);a<=Math.floor((x+Math.max(0,u,s))/10);a++)
    for(let b=Math.floor((y+Math.min(0,v,t))/10);b<=Math.floor((y+Math.max(0,v,t))/10);b++){
     const id=a*4096+b;if(!K.cells.has(id))K.cells.set(id,[]);
     K.cells.get(id).push(f)
    }
   const weight=Math.abs(d)*Math.max(1,h);
   if(!stair&&weight>score){best=[x+(u+s)/3,y+(v+t)/3,h+(H+E)/3];score=weight}
  }
  if(best)K.buildings.set(name,best)
 }
 // Read the topmost triangle below the previous foot position. The stands
 // and library also use their own treads when starting from ground level.
 const prev=supportedHeight;
 supportedHeight=(x,y)=>{
  const step=thresholdHeight(x,y);if(step!==undefined)return step;
  if(x>39&&x<56&&y>632&&y<781||x>=265&&x<273&&y>163.2&&y<186.8){
   const z=top76(x,y,Infinity,true);if(z!==-Infinity)return z
  }
  return prev(x,y)
 };
 setupKit76()
}
function top76(x,y,max=Infinity,steps=false){
 const bin=kit76.cells.get(tile76(x,y));if(!bin)return -Infinity;
 let result=-Infinity;
 for(const f of bin){
  if(steps&&!f[10])continue;
  const X=x-f[0],Y=y-f[1],a=(X*f[5]-Y*f[4])*f[6],b=(Y*f[2]-X*f[3])*f[6];
  if(a<-.00002||b<-.00002||a+b>1.00002)continue;
  const z=f[7]+a*f[8]+b*f[9];
  if(z<=max&&z>result)result=z
 }
 return result
}
function tread76(x,y,h){
 return (x>39&&x<56&&y>632&&y<781&&Math.abs(top76(x,y,Infinity,true)-h)<.04)
  ||(x>259&&x<272.6&&Math.abs(y-175)<(x<266.35?3.2:11.68)&&h<1.7)
}
function portal76(x,y){
 for(const d of entries){
  if(Math.abs(x-d.x)>7||Math.abs(y-d.y)>7)continue;
  const [u,t]=relative(x,y,d.x,d.y,d.a);
  if(t>=-.8&&t<=d.end+2.45&&Math.abs(u)<1.58)return d
 }
}
// The lakeside monument shares two geometry buffers with remote objects.
// Only move the vertices inside its surveyed plinth footprint.
function inMonument(x,y,pad=0){
 return Math.abs(x-433)<=2.26+pad&&Math.abs(y-303)<=1.325+pad
}
function seatMonument(){
 const parts=[],ground=site.soil(433,-303,false);
 if(!Number.isFinite(ground))return;
 const base=ground-.017,step=.229,cap=base+3*step;
 let lower=Infinity,blade=Infinity;
 world.traverse(o=>{
  if(!o.isMesh||!/^场景细节\.(42\d|430)$/.test(o.name))return;
  const g=o.geometry,p=g.attributes.position,ids=[],id=Number(o.name.slice(-3)),bottom=new Map();
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=-p.getZ(i),z=p.getY(i);
   if(!inMonument(x,y,.055))continue;
   ids.push(i);
   if(id===420){
    const k=x+','+y;bottom.set(k,Math.min(bottom.get(k)??Infinity,z))
   }else if(id===421)lower=Math.min(lower,z);
   else if(id!==430)blade=Math.min(blade,z)
  }
  if(ids.length)parts.push({id,p,g,ids,bottom})
 });
 if(!Number.isFinite(lower+blade))return;
 for(const {id,p,g,ids,bottom} of parts){
  for(const i of ids){
   const x=p.getX(i),y=-p.getZ(i),z=p.getY(i);
   if(id===420){
    const u=Math.abs(x-433),tier=u>2.1?0:u>1.83?1:2;
    const floor=bottom.get(x+','+y);
    const bottomHeight=tier?base+step*tier:Math.min(base,site.soil(x,-y,false)??ground)-.008;
    p.setY(i,z-floor>.1?base+(tier+1)*step:bottomHeight)
   }else if(id===430)p.setY(i,cap-.118+(z-g.boundingBox.min.y)*.84);
   else p.setY(i,cap-.012+z-lower)
  }
  p.needsUpdate=true;
  if(id===420)g.computeVertexNormals();
  g.computeBoundingBox();g.computeBoundingSphere()
 }
}
// Grade the apron after road fitting, before baking the ground queries.
function gradeArtsCourt(o){
 const ring=navData.build.find(q=>inside74(q[0],51,176)&&inside74(q[0],1,79))?.[0];
 if(!ring)return;
 function distance(x,y){
  if(inside74(ring,x,y))return 0;
  let d=Infinity;
  for(let i=1;i<ring.length;i++){
   const [X,Y]=ring[i-1],u=ring[i][0]-X,v=ring[i][1]-Y;
   const t=clamp(((x-X)*u+(y-Y)*v)/(u*u+v*v||1),0,1);
   d=Math.min(d,(x-X-u*t)**2+(y-Y-v*t)**2)
  }
  return Math.sqrt(d)
 }
 const yard=objects['校内景观'];
 {
  const g=o.geometry,p=g.attributes.position,c=g.attributes.color;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=-p.getZ(i),z=p.getY(i);
   if(x< -23||x>72||y<51||y>203||z>2.81||z<-.05)continue;
   const red=c.array[i*c.itemSize];
   if(o===yard&&![48,128,173].includes(red))continue;
   const target=o!==yard?2.49:red===48?2.53:red===128?2.715:2.70;
   if(z>=target)continue;
   const d=distance(x,y);
   if(d>=7.4)continue;
   const fade=1-T.MathUtils.smoothstep(d,.76,7.4);
   p.setY(i,mix(z,target,fade))
  }
  p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()
 }
 if(o!==yard)return;
 // Close the foundation beneath the arched walk, with the courtyard left open.
 const shape=new T.Shape(ring.map(([x,y])=>new T.Vector2(x,y)));
 const g=new T.ExtrudeGeometry(shape,{depth:2.67,bevelEnabled:false});
 g.rotateX(-Math.PI/2);g.translate(0,.079,0);
 const footing=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.85,color:0xb7afa1}));
 footing.name='文科楼 · 拱廊基础';footing.receiveShadow=true;world.add(footing)
}
// Register the independently exported arcade walking deck, excluding the
// tops of its decorative plinths and all overhead surfaces.
function indexArtsCourt(){
 const g=world.getObjectByName('场景细节.300')?.geometry;if(!g)return;
 const p=g.attributes.position,ix=g.index?.array;
 for(let k=0;k<(ix?.length??p.count);k+=3){
  const a=ix?ix[k]:k,b=ix?ix[k+1]:k+1,c=ix?ix[k+2]:k+2;
  if([a,b,c].some(i=>Math.abs(p.getY(i)-2.862)>.006))continue;
  const x=p.getX(a),y=-p.getZ(a),u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(c)-x,t=-p.getZ(c)-y,det=u*t-s*v;
  if(Math.abs(det)<.0001||x< -17||x>66||y<57||y>197)continue;
  binSurface(x+Math.min(0,u,s),y+Math.min(0,v,t),x+Math.max(0,u,s),y+Math.max(0,v,t),'decks',[x,y,u,v,s,t,1/det,p.getY(a),0,0])
 }
}
function alignContacts(){
 const previous=supportedHeight;
 supportedHeight=function(x,y){
  const value=previous(x,y),k=pixel(x,y);
  if(k!==0&&k!==153&&k!==230&&k!==198&&k!==234&&k!==250&&!(k>0&&k<153))return value;
  const road=pathTop102(x,y),soil=site.soil(x,-y,false);
  const top=Math.max(road??-Infinity,soil??-Infinity);
  if(!Number.isFinite(top)||Math.abs(top-value)<.005)return value;
  if(gallery33(x,y)!==undefined||shoreSupport(x,y)!==undefined||thresholdHeight(x,y)!==undefined||
     cafeStep(x,y)!==undefined||arcadeLevel(x,y)!==undefined||marketHeight(x,y)>top+.03)return value;
  if(k===230&&inside74(site.libOutline,x,y))return value;
  if(duplicateTurfArea(x,y)&&!Number.isFinite(road)&&k===153)return top;
  if(value>top+.03){
   const tile=collisionTiles.get(collisionKey(x,y));
   if(tile?.floor33)for(const f of tile.floor33){
    const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];
    if(a>=-.0001&&b>=-.0001&&a+b<=1.0001&&Math.abs(value-f[7]-a*f[8]-b*f[9])<.03)return value
   }
  }
  return top
 }
}
function openGround76(x,y,h){
 if(pixel(x,y)||tread76(x,y,h))return true;
 if(Math.abs(x)>1214||Math.abs(y)>1214||water74(x,y))return false;
 const soil=site.soil?.(x,-y,false);
 return Number.isFinite(soil)||Math.abs(x)<1050&&Math.abs(y)<1060&&
  (pixel(x+.82,y)||pixel(x-.82,y)||pixel(x,y+.82)||pixel(x,y-.82))
}
function elevated76(){const k=kit76;return k.roof||k.flight||!!k.drone}
function startAir76(){
 const k=kit76;
 if(k.flight)return;
 ground+=air;air=0;k.vel.set(Math.sin(yaw)*speed,vertical,-Math.cos(yaw)*speed);
 vertical=speed=0;pivotRig.position.y=.267;k.flight=true;k.roof=false;end32()
}
function walkTop76(x,y){
 const z=top76(x,y,ground+.54+air);
 if(z>ground-.66)return z;
 return -Infinity
}
function landTop76(x,y){
 const z=walkTop76(x,y);
 if(z===-Infinity){startAir76();return}
 ground=z
}
const tools76=[
 ['drone','遥控无人机','升空巡视校园','M8 12H3m13 0h5M8 10l-4-5m12 5 4-5M8 14l-4 5m12-5 4 5M1 5h6m10 0h6M1 19h6m10 0h6M8 9h8v6H8z'],
 ['web','蛛丝滑翔服','挂住建筑摆荡','M2 5l10 5L22 5l-4 13-6 3-6-3L2 5zm0 0 10 16L22 5M12 10v11M4 12l8 3 8-3'],
 ['bat','练习棍','挥击训练球','M2 20l2 2 6-7 11-9q3-4-2-5L9 13l-7 7zm5-4 2 2M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
 ['rod','钓鱼竿','岸边抛竿与收线','M3 22Q6 3 20 3v14a3 3 0 0 1-6 0l2 1M5 16l4 1M6 13l4 1'],
 ['torch','手电筒','照亮夜间道路','M4 3h12v4l-3.5 4v10h-5V11L4 7V3zm0 4h12m-8 5h4m7-9 3-1m-3 4h3'],
 ['camera','相机','拍摄风景和自拍','M3 6h4l2-3h6l2 3h4v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0M18 9h1'],
 ];
const weapons76=[
 ['rifle','M416','步枪','M2 10h13v4H2zM15 12h7M5 14l-1 5h3l2-5m2 0 1 5h3l-1-5M7 10V7h5v3M18 12V9'],
 ['ak','AK-47','步枪','M2 10h13v3H6l-4 3zM15 11h7M7 13l-1 5h2l2-5m2 0q0 5 5 6l1-2q-3-1-3-4M19 11V8'],
 ['pistol','M1911','手枪','M3 7h18v5H10l-2 8H4l2-8H3zM10 15h4v-3M6 8v3M8 8v3'],
 ['revolver','左轮手枪','手枪','M12 8h10v3H12M5 8H3l1-2m1 5-3 7 4 2 3-7h3M12 13l1 2h-3M8 7h4v6H8a3 3 0 0 1 0-6z'],
 ['grenade','手榴弹','抛物线投掷','M10 6h5l4 5-1 7-5 4-7-3-1-8zM10 6V3h5v3M15 3h4l3 6M8 11h9M8 16h9M12 8v11'],
 ['sniper','AWM','单发 · 六倍镜','M1 11h15v2H7l-5 3zm15 1h7M7 11V8m5 3V8M5 7h9v2H5zM10 13l-1 4m6-4 2 4'],
 ['rocket','火箭筒','飞行弹体 · 范围冲击','M2 8h19v6H2zm3 0v6m13-6v6M8 14v4h2v-4m4 0v3m-4-9V5h5v3m6 1 2 2-2 2']
];
const kitPage=index=>[tools76,vehicles77,weapons76][index];
let combatMouse,droneReturn='rifle';
function switchDrone(){
 if(kit76.drone)select76(droneReturn);
 else if(foot74()){
  droneReturn=handTool(kit76.tool)?kit76.tool:'rifle';
  select76('drone')
 }
}
function dronePulse(){
 const range=range88??=makeRange88(),eye=cam.position.clone();
 const end=eye.clone().addScaledVector(cam.getWorldDirection(new V()),85);
 challenges.pulse(trace88(range,eye,end)||{point:end})
}
function changeLook(dx,dy){
 if(kit76.scoped){const k=1/opticPower();dx*=k;dy*=k}
 const combat=challenges.active;
 if(challenges.filming)return;
 orbit=angleDelta(orbit+dx*(combat?.0026:.005));
 if(driving?.tank)aimTank(driving,-dy*.004);
 else if(combat||handTool(kit76.tool))pitch=clamp(pitch+dy*(combat?.0026:.004),-1.43,1.43);
 else pitch=clamp(pitch+dy*.004,first||driving?.heli||kit76.tool==='web'||kit76.drone?-.95:-.125,1.07)
}
function setupKit76(){
 combatMouse=makeMouseLook({
  canvas:r.domElement,turn:changeLook,
  blocked:()=>!playing||document.hidden||atlas.open||kit76.open||!$('profileSetup').hidden||!$('weatherBox').hidden||kit76.camera?.browsing,
  clear(){scope88(false);kit76.aimHeld=false;keys={};drag=walkingInput=kit76.press=null;last=performance.now();release76()},
  fire(){
   if(challenges.filming){challenges.skip();return false}
   if(kit76.drone)dronePulse();
   else if(driving?.tank||driving?.heli)fire88(driving);
   else if(handTool(kit76.tool))use76()
  }
 });
 const K=kit76,style=document.createElement('style');
 K.camera=createCamera({
  canvas:r.domElement,
  mode(selfie){first=!selfie;pitch=selfie?.13:.025;followDistance=0;refreshHud()},
  zoom(value){
   cam.fov=2*Math.atan(Math.tan(K.savedPhoto.fov*Math.PI/360)/value)*180/Math.PI;
   cam.updateProjectionMatrix()
  },
  exit:()=>select76(''),
  reset(){keys={};stick={x:0,y:0};drag=null;walkingInput=null;speed=0;last=performance.now()}
 });
 style.textContent=`
 #kit76{--orange:#ed640f;--tan:#ffe6cf;width:min(888px,95vw);max-width:none;box-sizing:border-box;max-height:93vh;overflow:auto;background:#fff;border:1px solid #fff;border-radius:26px;padding:0;box-shadow:0 24px 90px #27221d47;color:#292725;font:14px/1.5 "Microsoft YaHei",system-ui,sans-serif}
 #kit76.prewarm:not([open]){display:block;position:fixed;visibility:hidden;pointer-events:none}
 #kit76::backdrop{background:#1020278c}
 #kit76 *{box-sizing:border-box}
 #kit76 button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;transition:background .12s,border-color .12s,box-shadow .12s}
 #kit76 button:focus-visible{outline:3px solid #ffbb81;outline-offset:2px}
 #kit76 header,#kit76 footer,#kit76 .toolsTop,#kit76 .viewerTop{display:flex;align-items:center;justify-content:space-between;gap:8px}
 #kit76 header{padding:20px 26px 18px;border-bottom:1px solid #f2ede7}
 #kit76 header strong{font-weight:800;font-size:22px;display:flex;gap:11px;align-items:center}
 #kit76 .bagIcon{background:linear-gradient(140deg,#ff9637,#f16510);color:white;padding:7px;border-radius:12px;width:36px;height:36px}
 #kit76 header button{font-size:24px;border-radius:50%;background:#f6f5f3;color:#77716c;width:33px;height:33px;line-height:30px}
 #kit76 header .sound78{margin-left:auto;width:auto;padding:0 11px;height:30px;font-size:12px;font-weight:600;border-radius:12px}
 #kit76 header .sound78[aria-pressed=true]{color:#a43c02;background:#fff1df}
 #kit76 .layout{display:grid;grid-template-columns:41% 1fr;gap:26px;padding:22px 26px 26px}
 #kit76 .viewer{border-radius:19px;position:relative;min-width:0;isolation:isolate;background:radial-gradient(ellipse at 50% 62%,white 10%,#fff6e9 60%,#ffeedc);overflow:hidden;border:1px solid #ffead5}
 #kit76 .viewer:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(#ebbe8766 .85px,transparent 1px) 0 0 / 17px 17px;mask-image:linear-gradient(170deg,#0008,transparent 70%)}
 #kit76 .viewerTop{position:absolute;top:14px;left:16px;right:14px;pointer-events:none}
 #kit76 .viewerTop b{font-size:14px}#kit76 .viewerTop small{font-size:11px;color:#965228;background:#fff;padding:3px 9px;border-radius:20px}
 #kit76 .kitStage77{position:absolute;inset:37px 0 29px;cursor:grab;touch-action:none}
 #kit76 .kitStage77:active{cursor:grabbing}
 #kit76 .kitStage77 canvas{display:block;width:100%!important;height:100%!important;background:none!important;position:static!important}
 #kit76 .rotate{position:absolute;bottom:11px;left:0;right:0;text-align:center;pointer-events:none;font-size:12px;color:#956f53}
 #kit76 .toolsTop{font-size:16px;margin-bottom:13px}#kit76 .toolsTop span{font-size:12px;color:#867f78}
 #kit76 .tabs{display:flex;gap:5px;padding:4px;border-radius:12px;background:#f6f4f1}
 #kit76 .tabs button{font-weight:650;padding:6px clamp(7px,1.2vw,15px);white-space:nowrap;border-radius:9px;font-size:14px}
 #kit76 .tabs button[aria-selected=true]{color:#c64a05;background:white;box-shadow:0 1px 5px #a6805b36}
 #kit76 section .vacant{display:grid;place-items:center;min-height:79px;border:1px dashed #e7e2da;border-radius:15px;color:#d8d1c9;font-size:20px}
 #kit76 section{display:grid;grid-template-rows:repeat(3,1fr);grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 #kit76 section button{border:1px solid #ebe8e4;border-radius:15px;position:relative;background:#faf9f7;padding:14px 2px 9px;display:flex;align-items:center;flex-direction:column;gap:8px;font-size:14px}
 #kit76 section button:hover,#kit76 header button:hover{background:#fff4e7;border-color:#ffc696}
 #kit76 section svg{width:37px;height:35px;color:#635d56}
 #kit76 section i{position:absolute;left:10px;top:7px;font:12px monospace;color:#a1968a}
 #kit76 section button[aria-pressed=true]{background:#fff5e9;border-color:var(--orange);box-shadow:inset 0 0 0 1px var(--orange)}
 #kit76 section button[aria-pressed=true] svg,#kit76 section button[aria-pressed=true] i{color:var(--orange)}
 #kit76 section button[aria-pressed=true]:after{content:"✓";position:absolute;right:8px;top:7px;font:bold 11px/18px sans-serif;width:18px;height:18px;border-radius:50%;color:#fff;background:var(--orange)}
 #kit76 .desc{margin:16px 0;padding:12px 15px;border-radius:13px;background:#fff7ef;min-height:73px}
 #kit76 .desc b{color:#b44705;font-size:15px}#kit76 .desc p{margin:4px 0 0;color:#65594c;font-size:13px}
 #kit76 footer button{padding:11px 20px;border-radius:12px;font-weight:700}#kit76 footer button:hover{background:#f8f5f1}
 #kit76 footer .confirm{color:white;background:#ed640f;min-width:155px;box-shadow:0 4px 10px #e05f1729}
 #kit76 footer .confirm:hover{background:#d95306}#kit76 footer .confirm:disabled{background:#ddd7d1;box-shadow:none;cursor:default}
 #kit76 footer .empty{padding-left:8px;color:#726b65}
 #tool76{position:fixed;bottom:15%;left:50%;transform:translateX(-50%);max-width:78vw;z-index:31;line-height:1.6;border:1px solid #ffffff38;border-radius:14px;color:white;background:#17393ded;padding:8px 14px;cursor:pointer}
 @media(max-width:740px),(max-height:590px){#kit76 header{padding:10px 14px}#kit76 header strong{font-size:17px}
 #kit76 .layout{grid-template-columns:35% minmax(0,1fr);padding:12px;gap:12px}#kit76 section{gap:6px}
 #kit76 section button{padding:10px 1px 6px;font-size:12px;gap:3px}#kit76 section svg{width:25px;height:25px}#kit76 section .vacant{min-height:60px}#kit76 .tabs button{padding:4px 10px}
 #kit76 .desc{margin:9px 0;padding:8px 12px;min-height:58px}#kit76 .toolsTop{margin-bottom:7px}
 #kit76 footer button{padding:8px 10px}#kit76 footer .confirm{min-width:106px}}
 @media(max-width:530px){#kit76 .layout{display:flex;flex-direction:column}#kit76 .viewer{height:clamp(175px,31vh,280px)}
 #kit76 .kitStage77{inset:12px 0 19px}#kit76 .rotate{bottom:3px}#kit76 .viewerTop{top:9px}}
 `;
 document.head.append(style);
 const panel=K.panel=document.createElement('dialog');panel.id='kit76';panel.setAttribute('aria-label','人物背包');
 panel.innerHTML=`<header><strong><svg class="bagIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 21V9a8 6 0 0 1 16 0v12H4zm5-17V1h6v3M7 21v-8h10v8M8 9h8M8 16h8"/></svg>人物背包</strong><button aria-label="关闭背包">×</button></header>
 <div class="layout"><div class="viewer"><div class="viewerTop"><b></b><small>试装预览</small></div><div class="kitStage77"></div><div class="rotate">↔　拖动旋转人物</div></div>
 <div><div class="toolsTop"><div class="tabs" role="tablist"><button role="tab">工具</button><button role="tab">载具</button><button role="tab">武器库</button></div><span>点击试装</span></div><section></section>
 <div class="desc" aria-live="polite"><b></b><p></p></div><footer><button class="empty">卸下装备</button><button class="confirm">确认装备</button></footer></div></div>`;
 document.body.append(panel);
 const tab=document.createElement('button');tab.textContent='背包 Tab';$('exit').before(tab);tab.onclick=toggleKit76;
 const btn=K.hint=document.createElement('button');btn.id='tool76';btn.hidden=true;document.body.append(btn);
 panel.querySelector('header button').onclick=toggleKit76;
 soundUI78(panel);
 panel.querySelector('.empty').onclick=()=>trial76('');
 panel.querySelector('.confirm').onclick=confirm76;
 K.tabs=[...panel.querySelectorAll('.tabs button')];
 K.tabs.forEach((b,i)=>b.onclick=()=>category77(i));
 const slot=panel.querySelector('.kitStage77');
 let x=null;
 slot.onpointerdown=e=>{slot.setPointerCapture(e.pointerId);x=e.clientX};
 slot.onpointermove=e=>{if(x===null||!K.display)return;K.display.model.rotation.y+=(e.clientX-x)*.016;x=e.clientX;
 if(!K.draw87)K.draw87=requestAnimationFrame(()=>{K.draw87=0;if(K.open)paint77()})};
 slot.onlostpointercapture=()=>x=null;
 window.addEventListener('resize',()=>{if(K.open)paint77()});

 panel.oncancel=e=>{e.preventDefault();toggleKit76()};
 window.addEventListener('keydown',e=>{
  if(!playing||atlas.open||e.target.closest?.('input,textarea,[contenteditable=true]')||e.altKey||e.metaKey)return;
  const code=e.code,block=()=>{e.preventDefault();e.stopImmediatePropagation()};
  const match=challenges.solo;
  if(!combatMouse.paused&&!K.open&&(!match||!match.ended&&match.flight.phase==='ground')){
   if(code==='KeyE'&&(shore74.boat||launchNear74())){block();if(!e.repeat)boat74();return}
   if(shore74.wet&&!shore74.boat&&(code==='KeyC'||code==='Space')){
    block();if(!e.repeat)dive74(code==='Space');return
   }
  }
  if(match){
   if(match.ended)return;
   const flying=match.flight.phase!=='ground';
   if(['PageUp','PageDown','KeyF','KeyR','KeyH','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Tab','KeyZ','KeyO','KeyE','KeyB','KeyT','KeyP','KeyJ','KeyK','KeyL','KeyU','KeyQ','KeyI'].includes(code)
     ||flying&&['Space','KeyV','KeyG'].includes(code)){
    block();if(!e.repeat&&!combatMouse.paused)match.key(code);
    return
   }
  }
  if(challenges.filming&&!combatMouse.paused&&code!=='Escape'){
   block();if(!e.repeat&&['Space','Enter'].includes(code))challenges.skip();
   return
  }
  if(challenges.active&&!K.open&&!combatMouse.paused&&['KeyZ','KeyO'].includes(code)){
   block();if(!e.repeat){if(code==='KeyZ')challenges.command();else switchDrone()}
   return
  }
  if(K.tool==='camera'&&!K.open&&K.camera.key(e))return;
  if(code==='KeyX'&&canAim()){block();if(!e.repeat&&!K.aimHeld)scope88(!K.scoped);return}
  if(code==='KeyN'){block();if(!e.repeat)soundSwitch78();return}
  if(code==='Tab'){block();if(!e.repeat)toggleKit76();return}
  if(K.open){
   if(code==='Enter'){block();if(!e.repeat)confirm76();return}
   block();if(e.repeat)return;
   if(code==='Escape')toggleKit76();
   const i=Number(e.key)-1;if(K.buttons[i])K.buttons[i].click();
   return
  }
  if(driving?.custom77&&(['KeyG','KeyL'].includes(code)||driving.heli&&code==='KeyR')){block();if(!e.repeat)aux77(driving,code);return}
  if(code==='Escape'&&challenges.active&&$('weatherBox').hidden){
   block();combatMouse.pause();return
  }
  if(combatMouse.paused&&code==='KeyG'){block();return}
  if(code==='Escape'&&K.tool){block();if(!e.repeat)select76('');return}
  if(elevated76()&&['KeyT','KeyF','KeyR','KeyB','KeyH','KeyJ','KeyE','KeyP','KeyL','KeyI','KeyQ'].includes(code)){block();return}
  if((code==='KeyG'&&(!play32.court||handTool(K.tool))||code==='Space'&&['drone','jet'].includes(K.tool))&&K.tool){
   block();keys[code]=true;if(!e.repeat&&code==='KeyG')use76();return
  }
  if(K.drone&&code==='KeyV'){block();return}
  if(code==='KeyP'&&K.tool&&K.tool!=='rod')select76('')
 },true);
 window.addEventListener('keyup',e=>{if(e.code==='KeyG')release76()});
 const canAim=()=>playing&&isGun(K.tool)&&!K.open&&!atlas.open&&!combatMouse.paused&&
  !challenges.filming&&!challenges.solo?.ended&&!challenges.solo?.inventoryOpen&&!document.hidden;
 function releaseAim(){
  if(K.aimHeld){K.aimHeld=false;scope88(false)}
 }
 // Mouse events report each button independently, including left + right chords.
 r.domElement.addEventListener('mousedown',e=>{
  if(!canAim())return;
  if(e.button===2){e.preventDefault();K.aimHeld=true;scope88(true)}
  else if(e.button===0&&(e.buttons&2)&&!combatMouse.locked)use76()
 });
 window.addEventListener('mouseup',e=>{if(e.button===2)releaseAim()},true);
 window.addEventListener('mousemove',e=>{if(!(e.buttons&2))releaseAim()},true);
 window.addEventListener('pointercancel',releaseAim,true);
 r.domElement.addEventListener('contextmenu',e=>{if(canAim()||K.aimHeld)e.preventDefault()});
 window.addEventListener('blur',()=>{releaseAim();scope88(false);release76()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseAim()});
 const down=e=>{
  if(!playing||K.open||e.button!==0||!K.tool)return;
  if(e.currentTarget!==btn&&!handTool(K.tool)&&!['web','bat','rod'].includes(K.tool))return;
  if(e.currentTarget!==btn)K.press=[e.clientX,e.clientY];
  else e.currentTarget.setPointerCapture(e.pointerId);
  if(K.tool==='web')use76()
 };
 const up=e=>{
  if(K.tool==='web')release76();
  else if(e.currentTarget===btn||K.press&&Math.hypot(e.clientX-K.press[0],e.clientY-K.press[1])<5)use76();
  K.press=null
 };
 for(const el of [btn,r.domElement]){el.addEventListener('pointerdown',down);el.addEventListener('pointerup',up);el.addEventListener('lostpointercapture',release76)}
}
const vehicles77=[
 ['apc','装甲车','在附近空地驾驶六轮装甲车','M2 16V9l5-4h9l6 5v6H2zm1-6h18M8 6v4m7-4v4M3 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0m7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
 ['tank','坦克','方向键瞄准，G 开炮','M6 20a4 4 0 1 1 0-8h12a4 4 0 1 1 0 8H6zm-2-8 2-6h8l2 6M15 8l8-3M5 16h2m4 0h2m4 0h2'],
 ['fighter','战斗机','垂直起降，R 发射导弹','M12 2l2 4 1 5 7 5v2l-8-2v3l2 2v1l-4-1-4 1v-1l2-2v-3l-8 2v-2l7-5 1-5z'],
 ['heli','武装直升机','空格升高，R 发射导弹，G 自动降落','M3 4h14M10 4v4M4 17a4 4 0 0 1-2-6l4-3h7l3 7-2 2H4zm11-5 7-3V6m0 3v3M5 21h12m-9-4v4m5-4v4M8 8v5H2'],
 ['mech','小型机甲','短按空格跳跃，长按飞行','M8 5V2h8v3m-9 1h10v8H7zM9 9h6M4 6H2v7h2m16-7h2v7h-2M8 14l-2 7h4l2-5 2 5h4l-2-7'],
 ['jet','喷气飞行器','飞行与楼顶降落','M4 16V7l3-4 3 4v9H4zm10 0V7l3-4 3 4v9zm-4-7h4m-4 4h4M6 19l1 3 1-3m8 0 1 3 1-3'],
 ['sport','跑车','双门轿跑','M2 15l1-4 4-1 4-4h6l4 5 1 4v2h-3m-4 0H9m-4 0H2v-2m5-5h13m-6-4v4M9 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m10 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
 ['formula','F1 赛车','单座方程式赛车','M5 3h14M9 3v5l1 8v4h4v-4l1-8V3M4 21h16M3 6h4v5H3zM17 6h4v5h-4zM4 14h3v4H4zM17 14h3v4h-3zM7 8h2m6 0h2M7 16h10']
];
function seated77(id){return id!=='jet'&&vehicles77.some(v=>v[0]===id)}
const guide77={
 sniper:'单发狙击枪 · 按住右键开镜，松开退出，X 切换瞄准，左键或 G 射击。',
 rocket:'火箭筒 · 拖动瞄准，单击或按 G 发射。弹体命中后产生范围冲击。',
 grenade:'拖动瞄准，按 G 或单击投掷，碰到物体时引爆。',
 rifle:'步枪 · 深色护木与瞄具，按住 G 连发。',
 ak:'步枪 · 木色枪托与弧形弹匣，按住 G 连发。',
 pistol:'手枪 · 金属套筒与木色握把，单击或按 G 射击。',
 revolver:'手枪 · 银色转轮与木色握把，单击或按 G 射击。',
 sport:'W 加速，S 倒车，A / D 转向，空格刹车，L 前灯，G 鸣笛。',
 formula:'W 加速，S 倒车，A / D 转向，空格刹车，V 切换驾驶视角。',
 mech:'W / S 行走，A / D 转向，短按空格跳跃，长按飞行，X 下降，F 离开。' ,
 drone:'WASD 水平移动，↑ 上升，↓ 下降，G 收回。角色留在原地。',
 jet:'空格上升，WASD 移动，X 下降，G 自动降落。',
 web:'面向高处按住 G 或左键发射蛛丝，空格收绳，松手滑翔。',
 bat:'按 G 或点击挥棍击球。离开球场后自动配备训练球。',
 rod:'靠近水面确认装备即可抛竿，咬钩后按 P 收竿。',
 camera:'V 切换自拍，1–4 选姿势，滚轮变焦。G 拍照，O 查看相册。',
 torch:'按 G 开关照明，拖动视角调整光束方向。',
 apc:'W 加速，S 倒车，A / D 转向，空格刹车，停稳按 F 下车。',
 tank:'W / S 行驶，A / D 转向，拖动或方向键瞄准，G 开炮，空格刹车，F 下车。',
 fighter:'空格垂直起飞，W 加速，S 减速，A / D 转向，拖动瞄准，R 发射导弹，X 下降，G 降落。',
 heli:'空格上升，X 下降，WASD 飞行，拖动瞄准，R 发射导弹，G 降落。'
};
function category77(index,initial){
 const K=kit76,list=kitPage(index);
 if(K.tab===index&&K.buttons?.length&&K.buttons[0].isConnected){trial76(initial??list[0][0]);return}
 K.tab=index;K.tabs.forEach((b,i)=>b.setAttribute('aria-selected',String(i===index)));
 const grid=K.panel.querySelector('section');grid.replaceChildren();K.buttons=[];
 K.panel.querySelector('.toolsTop span').textContent='点击或按 1–'+list.length+' 预览';
 for(let i=0;i<9;i++){
  if(!list[i]){const empty=document.createElement('span');empty.className='vacant';empty.setAttribute('aria-hidden','true');empty.textContent='+';grid.append(empty);continue}
  const [id,name,,path]=list[i],b=document.createElement('button');
  b.innerHTML='<i>'+(i+1)+'</i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg><b>'+name+'</b>';
  b.dataset.item=id;b.onclick=()=>trial76(id);grid.append(b);K.buttons.push(b)
 }
 trial76(initial??list[0][0])
}
function toggleKit76(){
 if(challenges.solo){challenges.solo.key("Tab");return}
 scope88(false);
 const K=kit76;if(!playing||atlas.open)return;
 keys={};stick={x:0,y:0};drag=null;
 K.open=!K.open;if(K.open)stopLoop78(true);
 if(K.open){
  combatMouse.pause();
  watchdog.arm('背包打开',()=>{if(K.open)toggleKit76()});
  K.panel.showModal();document.activeElement?.blur();category77(handTool(K.tool)?2:K.tool==='jet'?1:0,K.tool||'')
 }else{K.panel.close();document.activeElement?.blur();last=performance.now()}
}
function confirm76(){
 const K=kit76;
 if(!K.open||K.panel.querySelector('.confirm').disabled)return;
 const old=K.tool,x=px,y=py,a=yaw,wasDriving=driving;
 watchdog.arm('装备切换',()=>{
  if(driving&&!wasDriving)locate(x,y,a);
  if(K.tool!==old)select76(old);
  if(K.open)toggleKit76()
 });
 if(seated77(K.trial)||K.trial==='jet'||K.trial==='drone'||handTool(K.trial))soundInit78();
 if(seated77(K.trial)){deploy77(K.trial);soundFrame78();return}
 if(K.tool===K.trial){toggleKit76();return}
 select76(K.trial);soundFrame78()
}
function trial76(id){
 const K=kit76,list=kitPage(K.tab),item=list.find(t=>t[0]===id);
 const seated=seated77(id);
 K.trial=id;
 K.buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(list[i][0]===id)));
 const p=K.panel;
 p.querySelector('.viewerTop b').textContent=seated?'载具预览':activeProfile.name;
 p.querySelector('.viewerTop small').textContent=seated?'三维模型':'试装预览';
 p.querySelector('.rotate').textContent='↔　拖动旋转'+(seated?'载具':'人物');
 p.querySelector('.empty').textContent=seated?'取消':'卸下装备';
 p.querySelector('.empty').onclick=seated?toggleKit76:()=>trial76('');
 p.querySelector('.desc b').textContent=item?item[1]:'日常装束';
 const locked=id&&(K.flight&&id==='camera'||driving||riding||aboard||hall&&!handTool(id)||linkFloor||race||resting||fallen||shore74.wet||((K.flight||K.roof||air>.03)&&(seated||['rod','bat','drone'].includes(id)&&!(id==='drone'&&K.roof))));
 p.querySelector('.desc p').textContent=locked?'可预览，请回到户外地面步行后再装备。':guide77[id]||'选择右侧工具查看佩戴效果，确认后生效。';
 const confirm=p.querySelector('.confirm');
 confirm.textContent=seated?'确认驾驶':id?'确认装备':K.tool?'确认卸下':'返回校园';confirm.disabled=!!locked;
 if(!K.open){preview77(id);return}
 if(!K.previewRequest)K.previewRequest=requestAnimationFrame(()=>{
  K.previewRequest=0;if(K.open)preview77(K.trial)
 })
}
function preview77(id){
 const K=kit76,seated=seated77(id);models76();
 if(!K.display){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
  const image=renderer.domElement;
  K.panel.querySelector('.kitStage77').append(image);
  renderer.setPixelRatio(Math.min(1.4,devicePixelRatio));
  const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.02,120);
  const sun=new T.DirectionalLight(0xfff4df,2.3);sun.position.set(4,7,-5);
  const rim=new T.DirectionalLight(0xffdfb6,1.7);rim.position.set(-4,4,3);
  stage.add(new T.HemisphereLight(0xfffaff,0xffe1bd,1.93),sun,rim);
  const base=new T.Mesh(new T.CylinderGeometry(.87,.91,.075,72),new T.MeshStandardMaterial({color:0xffdec0}));
  base.position.y=-.042;stage.add(base);
  const rimLine=new T.Mesh(new T.TorusGeometry(.806,.008,8,80),new T.MeshBasicMaterial({color:0xffac64}));
  rimLine.rotation.x=Math.PI/2;stage.add(rimLine);
  const shade=document.createElement('canvas');shade.width=shade.height=96;const ctx=shade.getContext('2d');
  const glow=ctx.createRadialGradient(48,48,1,48,48,47);glow.addColorStop(0,'#593a2877');glow.addColorStop(1,'#593a2800');ctx.fillStyle=glow;ctx.fillRect(0,0,96,96);
  const shadow=new T.Mesh(new T.PlaneGeometry(1.1,.78),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.005;stage.add(shadow);
  K.display={renderer,image,stage,camera,model:group(stage)};
  image.addEventListener('webglcontextrestored',()=>{K.display.lastFrame=null;if(K.open)paint77()})
 }
 const {model,stage}=K.display;
 if(K.display.id===id&&K.display.avatar===activeProfile.avatar){paint77();return}
 K.display.id=id;K.display.avatar=activeProfile.avatar;K.display.lastFrame=null;
 stage.environment=seated||id==='jet'||isGun(id)?baySky78():null;stage.environmentIntensity=.92;
 model.clear();model.rotation.y=isGun(id)?1.04:seated?-.68:id==='jet'?2.48:id==='bat'||id==='rod'?.6:-.45;
 if(seated){
  const asset=vehicle77(id).root.clone();asset.visible=true;asset.rotation.set(0,0,0);asset.position.set(0,0,0);asset.scale.setScalar(id==='mech'?.865:id==='fighter'?.189:id==='heli'?.226:id==='tank'?.287:id==='sport'?.392:id==='formula'?.366:.344);model.add(asset)
 }else{
  const body=K.templates[activeProfile.avatar].clone();model.add(body);
  if(id==='web'){
   body.traverse(o=>{if(o.isMesh)o.material=suitPaint77(o)});
  }
  let grip;
  body.traverse(o=>{if(o.userData.grip77)grip=o});
  if(id){
   const m=K.objects[id].clone();model.add(m);m.visible=true;
   if(id==='camera'&&activeProfile.avatar==='milkfrog')m.position.set(0,1.21,-.416);
   if(id==='drone'){m.position.set(.54,1.46,-.55);m.rotation.y=.17;m.scale.setScalar(.67)}
   if(id==='jet')for(const f of m.children)if(f.material?.isMeshBasicMaterial)f.visible=false;
   if(id==='web')for(const f of m.children)if(f.isGroup)f.rotation.z=Math.sign(f.position.x)*.42;
   if(isGun(id))previewArms(body,m,activeProfile.avatar==='milkfrog');
   else if(handTool(id)||['bat','torch','rod'].includes(id)){
    m.position.set(.35,.98,-.18);if(grip&&activeProfile.avatar!=='milkfrog')m.position.copy(model.worldToLocal(grip.getWorldPosition(new V())));
    m.rotation.set(id==='torch'?1.36:-.36,0,id==='torch'?-.46:-.35);
    if(handTool(id)){m.rotation.set(.1,0,0);if(activeProfile.avatar==='milkfrog')m.position.set(.145,1.05,-.49)}if(id==='rod')m.scale.setScalar(.71)
   }
  }
 }
 paint77()
}
function paint77(){
 const K=kit76,{camera,renderer,stage,image,model}=K.display,node=image.parentElement;
 const w=node.clientWidth,h=node.clientHeight;if(!w||!h)return;
 const seated=seated77(K.display.id);
 const key=[K.display.id,K.display.avatar,model.rotation.y,w,h].join('|');
 if(K.display.lastFrame===key)return;
 const radius=Math.max(1.155,(['sniper','rocket'].includes(K.display.id)?1.75:isRifle(K.display.id)?(K.display.avatar==="milkfrog"?1.43:1.23):seated?1.26:.97)*h/w);
 camera.left=-radius*w/h;camera.right=-camera.left;camera.top=radius;camera.bottom=-radius;
 const target=seated&&K.display.id!=='mech'?.51:.91;camera.position.set(0,seated?4.4:2.41,-7);camera.lookAt(0,target,0);camera.updateProjectionMatrix();
 if(renderer.getSize(new T.Vector2()).x!==w||renderer.getSize(new T.Vector2()).y!==h)renderer.setSize(w,h,false);
 renderer.render(stage,camera);K.display.lastFrame=key;

}
function suitPaint77(o){
 const styles=kit76.styles??=[0x133c94,0xd82d3c,0x102554].map(color=>new T.MeshStandardMaterial({color,roughness:.69}));
 return styles[o.userData.gauntlet76?1:o.geometry.type==='BoxGeometry'?2:0]
}

function models76(...args){return models76Impl({kit76,group,dummy,piece,rod,scene,trimFleet78},...args)}
function dress76(active){
 const K=kit76;
 if(K.saved){for(const [m,mat] of K.saved)m.material=mat;K.saved=null}
 if(!active)return;
 K.saved=[];
 for(const root of [human,frog.root])root.traverse(o=>{
  if(!o.isMesh)return;
  K.saved.push([o,o.material]);o.material=suitPaint77(o)
 })
}
function release76(){
 const K=kit76;K.anchor=null;
 if(K.line)K.line.visible=K.tip.visible=false
}
function opticPower(){return challenges.solo?.magnification||guns[kit76.tool]?.zoom||1.65}
function scope88(active){
 const k=kit76;
 if(active===!!k.scoped)return;
 if(active){
  k.scopeFov=cam.fov;
  cam.fov=360/Math.PI*Math.atan(Math.tan(cam.fov*Math.PI/360)/opticPower())
 }else cam.fov=k.scopeFov;
 k.scoped=active;cam.updateProjectionMatrix();
 if(!active){if(k.optic)k.optic.hidden=true;return}
 if(!k.optic){
  const o=k.optic=document.createElement('div');
  o.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:80vmin;height:80vmin;pointer-events:none;z-index:4;border-radius:50%;border:5px solid #15191c;box-shadow:0 0 0 140vmax #070a0cef,inset 0 0 7vmin #10182088;background:linear-gradient(#101820,#101820) center/1px 100% no-repeat,linear-gradient(#101820,#101820) center/100% 1px no-repeat';
  o.id='battleOptic';
  const marks=Array.from({length:6},(_,j)=>'<path d="M'+(196-2*j)+' '+(222+17*j)+'h'+(8+4*j)+'"/>').join('');
  o.innerHTML='<svg viewBox="0 0 400 400" width="100%" height="100%" fill="none"><g stroke="#15212a" stroke-width="1.2">'+marks+'<path stroke-width="4" d="M0 200h127M273 200h127M200 400v-72"/></g><circle cx="200" cy="200" r="2.3" fill="#fb4932" stroke="#641f14"/></svg><b></b>';
  o.lastChild.style.cssText='position:absolute;top:69%;left:56%;color:white;text-shadow:0 1px 2px black'
  document.body.append(o)
 }
 const power=opticPower();
 k.optic.hidden=false;k.optic.classList.toggle('reflex',power<3);
 k.optic.lastChild.textContent=power===1?'红点':power+'×'
}
function clearGear76(){
 kit76.aimHeld=false;scope88(false);
 const K=kit76;
 if(K.viewGun)K.viewGun.visible=false;
 if(K.open)toggleKit76();
 release76();dress76(false);
 if(K.tool==='camera'){
  K.camera.stop();const v=K.savedPhoto;first=v.first;pitch=v.pitch;orbit=v.orbit;
  cam.fov=v.fov;cam.updateProjectionMatrix();followDistance=0;player.rotation.y=-bodyHeading
 }
 for(const o of Object.values(K.objects))o.visible=false;
 if(K.lamp){K.lamp.intensity=0;K.ball.visible=false}
 if(K.drone){first=K.savedFirst;orbit=K.savedOrbit;pitch=K.savedPitch;K.drone=null;followDistance=0}
 if(K.hint)K.hint.hidden=true;
 hideSight();K.tool='';K.shot=0;K.press=null;K.pulse=0;K.thrust=false
}
function resetKit76(){
 hideSight();
 if(range88){
  if(range88.shot)range88.shot.model.visible=false;range88.shot=null;range88.age=Infinity;
  for(const b of range88.clouds)b.t=Infinity;
  for(const o of range88.root.children)if(!range88.marks?.includes(o))o.visible=false
 }
 clearGear76();kit76.flight=kit76.roof=false;kit76.vel.set(0,0,0)
}
function select76(id){
 const K=kit76;
 if(K.open)toggleKit76();
 if(id&&(K.flight&&id==='camera'||!playing||driving||riding||aboard||hall&&!handTool(id)||linkFloor||race||resting||fallen||shore74.wet)){announce('请先回到户外步行状态');return}
 if((K.flight||K.roof||air>.03)&&(['drone','rod','bat'].includes(id)||handTool(id))&&!(K.roof&&!K.flight&&(id==='drone'||handTool(id)))){announce('请先降落到地面');return}
 if(shore74.cast)finishFish74();
 if(id==='drone'&&challenges.active&&!K.drone)droneReturn=handTool(K.tool)?K.tool:'rifle';
 clearGear76();keys={};walkingInput=null;
 if(!id){refreshHud();return}
 models76();K.tool=id;
 if(K.objects[id])K.objects[id].visible=true;
 if(id==='camera'){
  K.savedPhoto={first,pitch,orbit,fov:cam.fov};K.objects.camera.visible=false;
  end32();speed=0;K.camera.start()
 }
 if(id==='drone'){
  K.savedFirst=first;K.savedPitch=pitch;K.savedOrbit=orbit;
  const bearing=yaw+orbit;first=false;pitch=.32;orbit=bearing-yaw;speed=0;
  K.drone=K.objects.drone;K.drone.position.set(px,ground+2.25,-py);K.dv=new V();end32()
 }
 if(id==='web')dress76(true);
 if(id==='torch'){
  K.lamp.color.setHex(0xfff3d5);K.lamp.distance=47;K.lamp.angle=.35;K.lamp.penumbra=.52;K.lamp.intensity=95
 }
 if(id==='bat')serve76();
 if(id==='rod'&&target74())fish74();
 refreshHud();hint76()
}
function hint76(){
 const K=kit76,b=K.hint;
 if(!K.tool||K.tool==='camera'||shore74.cast){b.hidden=true;return}
 const text=challenges.active&&handTool(K.tool)
  ? (isGun(K.tool)?'按住右键开镜 · ':'')+(combatMouse.locked?'移动鼠标瞄准 · 左键'+(K.tool==='grenade'?'投掷':isRifle(K.tool)?'连发':'射击')+' · Esc 释放鼠标':'拖动瞄准 · 点击使用')
  : K.tool==='sniper'?'狙击枪　按住右键开镜 · X 切换瞄准 · 左键 / G 射击':K.tool==='rocket'?'火箭筒　左键 / G 发射':isGun(K.tool)?gunNames[K.tool]+'　按住右键开镜 · 单击射击'+(isRifle(K.tool)?' · 按住 G 连发':'')
  : ({grenade:'手榴弹　拖动瞄准 · 单击或 G 投掷',drone:'无人机　WASD 平移 · ↑ 上升 · ↓ 下降 · G 收回',jet:'喷气飞行器　空格上升 · X 下降 · WASD 移动 · G 降落',
 web:'蛛丝　面向高楼按住 G 或鼠标左键 · 松开滑翔 · 空格收绳',bat:'练习棍　左键或 G 挥击 · 再次使用可召回训练球',
 rod:'钓鱼竿　靠近岸边按 P 或 G 抛竿',torch:'手电筒　G 开关 · 拖动调整方向'})[K.tool];
 b.hidden=false;if(b.textContent!==text)b.textContent=text
}
function web76(){
 const K=kit76;if(K.anchor)return;
 const origin=new V(px,ground+air+1.15,-py),a=yaw+orbit,ray=new T.Raycaster();
 ray.near=.65;ray.far=83;
 const nearby=world.children.filter(o=>o.isMesh&&K.buildings.has(o.name));
 let hit;
 // Prefer the actual aimed facade, then search up and slightly to either side.
 for(const offset of [0,-.17,.17,-.34,.34]){
  for(const el of [clamp(-pitch,.23,1.24),.44,.65,.91,.13]){
   ray.set(origin,new V(Math.sin(a+offset)*Math.cos(el),Math.sin(el),-Math.cos(a+offset)*Math.cos(el)));
   const contact=ray.intersectObjects(nearby,false)[0];
   if(contact&&contact.point.y>origin.y+3.4){hit=contact;break}
  }
  if(hit)break
 }
 if(!hit){announce('面向附近的楼房，瞄准高处再发射');return}
 startAir76();K.reel=0;K.anchor=hit.point.clone();K.length=hit.distance;K.tip.position.copy(K.anchor);
 K.vel.y=Math.max(K.vel.y,6.7);K.vel.x+=3*Math.sin(a);K.vel.z-=3*Math.cos(a);
 K.tip.visible=K.line.visible=true
}
function floor76(x,y,limit){
 const z=top76(x,y,limit),b=water74(x,y);
 const base=b?surface74(b,x,y):supportedHeight(x,y);
 return [Math.max(base,z),z>base+.06]
}
function collision76(p,dx,dz,r){
 const x=p.x+dx,y=-p.z-dz;
 if(Math.abs(x)>1200||Math.abs(y)>1200)return true;
 if(civilianState&&r<=.46&&opening(x,y,p.y,r))return false;
 const top=top76(x,y),old=top76(p.x,-p.z);
 if(top>p.y+.49&&old<=p.y+.49&&top76(x,y,p.y+.49)<p.y-.54)return true;
 const walls=collisionTiles.get(collisionKey(x,y))?.walls;
 if(walls)for(const [X,Y,u,v,ll,lo,hi] of walls){
  if(hi<p.y+.42||lo>p.y+1.3)continue;
  const a=x-X,b=y-Y,t=clamp((a*u+b*v)/ll,0,1);
  if((a-u*t)**2+(b-v*t)**2<r*r)return true
 }
 return false
}
function fly76(dt,f,s,boost){
 const K=kit76,drone=K.drone,jet=K.tool==='jet',v=drone?K.dv:K.vel;
 const p=drone?drone.position:new V(px,ground,-py),a=yaw+orbit;
 const up=keys.Space||keys.touchAction||(drone&&keys.ArrowUp),down=keys.ControlLeft||keys.ControlRight||keys.KeyX||(drone&&keys.ArrowDown);
 const cap=boost?26:13,w=Math.min(1,1/Math.max(.01,Math.hypot(f,s)));
 const dx=(Math.sin(a)*f+Math.cos(a)*s)*w,dz=(-Math.cos(a)*f+Math.sin(a)*s)*w;
 K.thrust=jet&&!down;
 if(drone||jet){
  const k=1-Math.exp(-dt*(f||s?6:14));
  v.x=mix(v.x,cap*dx,k);v.z=mix(v.z,cap*dz,k);
  if(up||down)K.auto=false;
  v.y=mix(v.y,up&&down?0:up?boost?16:9:down||K.auto?-9:0,1-Math.exp(-dt*9))
 }
 const web=!jet&&!drone&&K.tool==='web',n=K.anchor?new V():null;
 const steps=Math.max(1,Math.ceil(dt*(web?Math.max(120,(v.length()+4)/.15):v.length()/.15))),step=dt/steps;
 for(let i=0;i<steps;i++){
  if(!drone&&!jet){
   v.y-=step*(web&&!K.anchor?7.2:12);
   v.x+=dx*step*9;v.z+=dz*step*9;v.clampLength(0,34)
  }
  // Limit only outward motion. Pay out slack at a wall instead of storing
  // an ever larger correction and kicking the player vertically on release.
  if(K.anchor&&step>0){
   n.set(p.x,p.y+1.15,p.z).sub(K.anchor);
   const d=n.length();n.normalize();
   const target=Math.min(up?14:4,Math.max(0,(K.length-3.2)*5));
   K.reel=mix(K.reel,target,1-Math.exp(-step*10));
   K.length=Math.max(3.2,K.length-step*K.reel,d-step*(K.reel+.55));
   const out=v.dot(n),tangent2=Math.max(0,v.lengthSq()-out*out);
   const limit=(Math.sqrt(Math.max(0,K.length*K.length-tangent2*step*step))-d)/step;
   if(out>limit)v.addScaledVector(n,limit-out);
   v.clampLength(0,34)
  }
  if(!collision76(p,v.x*step,0,.17))p.x+=v.x*step;else v.x=0;
  if(!collision76(p,0,v.z*step,.17))p.z+=v.z*step;else v.z=0;
  const [floor,roof]=floor76(p.x,-p.z,p.y+.48);
  p.y+=v.y*step;
  if(p.y>175){p.y=175;v.y=0}
  if(p.y<=floor+(drone?.55:.015)&&v.y<=0){
   p.y=floor+(drone?.55:0);v.y=0;
   if(!drone){
    K.roof=roof;K.flight=false;K.auto=false;release76();landingTime=.22;
    speed=0;walkingInput=null;followDistance=0;break
   }
  }
 }
 if(drone){
  drone.rotation.y=-a;for(const rotor of K.fans)rotor.rotation.y+=dt*41;
  const aim=new V(Math.sin(a)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(a)*Math.cos(pitch));
  if(challenges.active){
   drone.visible=false;cam.position.copy(p);cam.lookAt(p.clone().add(aim));
   $('velocity').textContent='无人机 · ↑↓ 升降';drawSight();renderDay();return
  }
  cam.position.copy(p).addScaledVector(aim,-2.7);cam.position.y=Math.max(cam.position.y,p.y+.18);
  cam.lookAt(p.clone().addScaledVector(aim,4));$('velocity').textContent='遥控无人机';
  renderDay();return
 }
 px=p.x;py=-p.z;ground=p.y;bodyHeading=a;
}
function serve76(){
 const K=kit76,a=yaw+orbit,b=K.ball;
 b.visible=true;K.ballV.set(0,0,0);
 const x=px+.94*Math.sin(a),y=py+.94*Math.cos(a);
 b.position.set(x,supportedHeight(x,y)+.135,-y)
}
function use76(){
 if(combatMouse.paused||challenges.filming)return;
 const K=kit76;
 if(K.open||!playing||atlas.open)return;
 switch(K.tool){
  default:if(handTool(K.tool))fire88(null);break;
  case 'jet':if(K.flight)K.auto=true;else{startAir76();K.vel.y=9}break;
  case 'drone':if(challenges.active)switchDrone();else select76('');break;
  case 'torch':K.lamp.intensity=K.lamp.intensity?0:95;break;
  case 'web':web76();break;
  case 'rod':fish74();break;
  case 'bat':{
   if(K.shot>0)return;
   const a=yaw+orbit;
   if(play32.court){launch32(.94);K.ball.visible=false}
   else{
    if(!K.ball.visible||K.ball.position.distanceTo(new V(px,ground,-py))>1.65)serve76();
    K.ballV.set(Math.sin(a)*11,4.6,-Math.cos(a)*11)
   }
   K.shot=.43;break
  }
 }
}
function gearFrame76(dt){
 const K=kit76;
 if(!K.tool)return;
 if(driving||riding||aboard||hall&&!handTool(K.tool)||resting||fallen||shore74.wet){clearGear76();return}
 if(isRifle(K.tool)&&(keys.KeyG||combatMouse.firing))fire88(null);
 K.time+=dt;hint76();if(K.tool==='rod')K.objects.rod.visible=!shore74.cast;
 if(K.tool==='web')for(const [m,s] of K.fins)m.rotation.z=s*(K.flight?(K.anchor?.66:1.19):.13);
 if(K.tool==='jet')for(const f of K.flames){f.visible=K.flight&&K.thrust;f.scale.y=.34+.12*Math.sin(K.time*40)}
 if(K.tool==='torch'){
  K.lamp.position.copy(cam.position);
  K.lamp.target.position.copy(cam.position).addScaledVector(cam.getWorldDirection(new V()),16);
  K.objects.torch.rotation.x=Math.PI*.5+pitch
 }
 if(K.tool==='bat'&&K.ball.visible){
  const b=K.ball.position,v=K.ballV;
  v.y-=9.81*dt;
  if(collision76(b,v.x*dt,v.z*dt,.135)){v.x*=-.46;v.z*=-.46}
  b.addScaledVector(v,dt);
  const floor=supportedHeight(b.x,-b.z)+.135;
  if(b.y<floor){b.y=floor;v.y=Math.abs(v.y)>.65?-v.y*.45:0;v.multiplyScalar(Math.exp(-dt*3))}
  K.ball.rotation.x+=v.z*dt/.135;K.ball.rotation.z-=v.x*dt/.135
 }
 K.shot=Math.max(0,K.shot-dt)
}
function pose76(limbs){
 const K=kit76;if(previewPose||!K.tool||!playing)return;
 if(isGun(K.tool)){
  if(human.visible)holdGun(K.objects[K.tool],limbs,false,pitch,angleDelta(yaw+orbit-bodyHeading),K.shot);
  return
 }
 for(const j of limbs){
  const s=j.s,armed=handTool(K.tool),hold=s>0&&(armed||['bat','torch','rod'].includes(K.tool))&&!shore74.cast;
  if(armed&&s>0){
   const el=j.elbow.position,end=j.hand.position,k=K.shot/.22;
   el.set(.29,.21+.21*k,-.12);end.set(.163,.09+k*.4,-.39+k*.06);
   poseLink(j.u,j.shoulder.position,el);poseLink(j.l,el,end);j.thumb.position.copy(end);
   const m=K.objects[K.tool];
   m.position.copy(end).applyQuaternion(j.hand.parent.quaternion).add(j.hand.parent.position);
   m.rotation.set(-pitch+k*.14,-angleDelta(yaw+orbit-bodyHeading),0,'YXZ');
   m.visible=K.shot<.04;continue
  }
  if(!hold&&!K.flight)continue;
  const el=j.elbow.position,end=j.hand.position;
  const swing=K.shot?Math.sin(Math.PI*K.shot/.43):0;
  const lift=K.anchor&&s>0;
  el.set(.324*s,lift?.65:.238,-.14);
  end.set(.28*s-.47*swing,lift?.844:hold?.11+.18*swing:.06,lift?-.316:hold?-.35:-.032);
  if(K.flight){
   const hip=j.hip.position,knee=j.knee.position,ankle=j.foot.position;
   const flex=K.tool==='web'?(s>0?.34:-.06):.06;
   knee.set(.135*s,hip.y-.41+flex*.46,-flex);
   ankle.set(.149*s,knee.y-.386,flex+.073);
   poseLink(j.thigh,hip,knee);poseLink(j.shin,knee,ankle);j.foot.rotation.x=-.42
  }
  poseLink(j.u,j.shoulder.position,el);poseLink(j.l,el,end);
  j.thumb.position.copy(end);
  if(lift){
   j.hand.updateWorldMatrix(true,false);
   const start=new V().setFromMatrixPosition(j.hand.matrixWorld);
   const delta=K.anchor.clone().sub(start);K.line.position.copy(start).lerp(K.anchor,.5);
   K.line.scale.y=delta.length();K.line.quaternion.setFromUnitVectors(new V(0,1,0),delta.normalize())
  }
  if(hold){
   const m=K.objects[K.tool];m.position.copy(end).applyQuaternion(j.hand.parent.quaternion).add(j.hand.parent.position);
   m.rotation.set(-.49-1.15*swing,0,-.64+1.85*swing)
  }
 }
}


// Longitudinal cross-sections keep the wheelbase and cockpit independent of the paint.
function racer79(...args){return getVehicleModels().racer79(...args)}


// Local Web Audio motor loops. Open the context only from an equipment action.
const audio78={muted:false,loop:null,volume:.48};
function soundInit78(){
 const a=audio78;
 if(a.muted)return;
 if(!a.ctx){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  let ctx;
  try{ctx=new Context()}catch{return}
  a.ctx=ctx;
  const master=a.master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  const data=a.noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),samples=data.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  document.addEventListener('visibilitychange',soundFrame78);
  window.addEventListener('pagehide',()=>stopLoop78(true))
 }
 if(a.ctx.state==='suspended')a.ctx.resume().catch(()=>{})
}
function soundSwitch78(){
 const a=audio78;a.muted=!a.muted;
 try{localStorage.setItem('huajiang.motorMuted',String(a.muted))}catch{}
 if(a.button)a.button.textContent=a.muted?'音效关 · N':'音效开 · N';
 a.button?.setAttribute('aria-pressed',String(!a.muted));
 if(!a.muted)soundInit78();
 soundFrame78();
 if(!kit76.open)mobilityNote(a.muted?'音效已关闭':'音效已开启')
}
function soundUI78(panel){
 const a=audio78;
 try{a.muted=localStorage.getItem('huajiang.motorMuted')==='true'}catch{}
 const b=a.button=document.createElement('button');
 b.className='sound78';b.textContent=a.muted?'音效关 · N':'音效开 · N';
 b.setAttribute('aria-label','载具音效');b.setAttribute('aria-pressed',String(!a.muted));
 panel.querySelector('header strong').after(b);b.onclick=soundSwitch78
}
function stopLoop78(immediate=false){
 const a=audio78,l=a.loop;if(!a.ctx)return;
 const t=a.ctx.currentTime;
 if(immediate){a.master.gain.cancelScheduledValues(t);a.master.gain.setValueAtTime(0,t);a.on=false}
 if(!l)return;
 l.gate.gain.cancelScheduledValues(t);l.gate.gain.setTargetAtTime(0,t,.025);
 for(const node of l.sources)node.stop(t+.15);
 a.loop=null
}
// Short filtered transients for latches, impacts, the training round and the horn.
function cue78(...args){return cue78Impl({audio78,kit76,atlas},...args)}
function motor78(...args){return motor78Impl({audio78,cue78},...args)}
function soundFrame78(){
 const a=audio78;if(!a.ctx)return;
 const k=kit76,v=driving?.custom77||driving?.solo?driving:null;
 const phase=challenges.solo?.flight.phase;
 const id=phase&&phase!=='ground'?phase:shore74.boat?'boat':shore74.wet?(shore74.depth>.4?'dive':'swim'):v?.solo?'car':v?.custom77||(handTool(k.tool)||challenges.solo?'hand':k.drone?'drone':k.tool==='jet'?'jet':'');
 if(!id||a.muted||!playing||document.hidden||k.open||atlas.open||combatMouse?.paused||challenges.solo?.ended){
  if(a.loop||a.on)stopLoop78(true);return
 }
 if(!a.on){a.master.gain.setTargetAtTime(a.volume,a.ctx.currentTime,.026);a.on=true}
 if(id==='hand'){if(a.loop)stopLoop78();return}
 if(a.loop?.id!==id)stopLoop78();
 const l=a.loop??motor78(id),time=a.ctx.currentTime;
 const air=v?v.alt>.035:k.flight,power=id==='jet'?air&&k.thrust:v?.solo?!!keys.KeyW:!!v?.power;
 if(v?.solo){
  const braking=!!keys.Space&&Math.abs(speed)>3;
  if(braking&&!l.braking)cue78('brake');
  l.braking=braking
 }
 if(id==='mech'&&!air&&Math.abs(v.stride-l.step)>Math.PI){cue78('step');l.step=v.stride}
 if(l.air&&!air&&id!=='drone')cue78('land');
 if(!l.air&&air&&(id==='jet'||id==='mech'))cue78('lift');
 l.air=air;
 if(time-l.last<.034)return;
 l.last=time;
 const level=shore74.wet?Math.abs(speed)/(shore74.boat?10:2.65):id==='plane'?.84:v?Math.abs(speed)/(v.fighter?43:v.formula?32:v.sport?26:14)+Math.abs(v.vSpeed||0)/12:id==='drone'?k.dv.length()/16:air?k.vel.length()/17:0;
 l.tune(clamp(level+(power?.31:0),0,1),power)
}


// Vehicle finishes. One packed wear tile and a single PBR material for all five models.
let cachedVehicleModels;
function getVehicleModels(){return cachedVehicleModels??=createVehicleModels({kit76,group,scene,piece,rod,mix,garageScale78,vehicles77})}
function fleetPaint78(...args){return getVehicleModels().fleetPaint78(...args)}
// The second WebGL context needs its own neutral reflection source.
function baySky78(...args){return getVehicleModels().baySky78(...args)}


// Bake only siblings into one draw. Wheels, rotors, joints and the turret keep their pivots.
function batchFleet78(...args){return getVehicleModels().batchFleet78(...args)}


function trimFleet78(...args){return getVehicleModels().trimFleet78(...args)}



const garageScale78=2;
// The showroom and the deployable vehicles share the same local meshes.
function vehicle77(...args){return getVehicleModels().vehicle77(...args)}
function pad77(a,x,y,angle,h,checkTraffic=true){
 const w=a.model77.sx*.976,l=a.model77.sz*2.23;
 for(const u of [-w,-w*.5,0,w*.5,w])for(const v of [-l,-l*.5,0,l*.5,l]){
  const [X,Y]=fromSite(x,y,angle,u,v);
  if(top76(X,Y)>h+.75||!clearBody(X,Y,h,.58))return false;
  if(a.heli&&(Math.abs(u)>1.4||Math.abs(v)>2.8))continue;
  if(!pixel(X,Y)||water74(X,Y)||parkedContact(X,Y,.47)||Math.abs(supportedHeight(X,Y)-h)>.46)return false;
 }
 if(a.heli){
  for(const u of [-1.19,1.19])for(const v of [-1.57,0,2.19]){
   const [X,Y]=fromSite(x,y,angle,u,v);
   if(!pixel(X,Y)||water74(X,Y)||parkedContact(X,Y,.5)||Math.abs(supportedHeight(X,Y)-h)>.22)return false
  }
 }
 if(!checkTraffic)return true;
 if(nearbyCars.some(b=>b!==a&&separation(x,y,angle,w,l,b)<.65))return false;
 return !nearbyStudents.some(b=>{const [u,v]=relative(b.x,b.y,x,y,angle);return Math.abs(u)<w+.56&&Math.abs(v)<l+.56})
}
function deploy77(id){
 const K=kit76,a=vehicle77(id),heading=yaw+orbit;
 for(let d=0;d<=24;d+=3)for(let j=0;j<(d?12:1);j++){
  const x=px+d*Math.sin(heading+j*Math.PI/6),y=py+d*Math.cos(heading+j*Math.PI/6),h=supportedHeight(x,y);
  if(Math.abs(ground-h)>1.2||!pad77(a,x,y,heading,h))continue;
  if(shore74.cast)finishFish74();
  clearGear76();end32();Object.assign(a,{x,y,h,angle:heading,alt:0,vSpeed:0,land:false,stride:0,power:false,held:0,noExit:false});
  takeCar(a);followDistance=0;drawVehicle77(a,0);
  mobilityNote(a.tank?'拖动或方向键瞄准 · G 开炮 · 空格刹车 · F 下车':a.mech?'空格跳跃 · 长按飞行 · X 下降 · F 离开':a.heli?'空格升高 · X 下降 · R 导弹 · G 降落 · F 离开':'W / S 行驶 · A / D 转向 · 空格刹停 · F 离开');return
 }
 K.panel.querySelector('.desc p').textContent='附近空间不足，请移到宽阔的路面或草坪再试。'
}
function drawVehicle77(a,dt){
 special77(a,dt);
 const g=a.root;g.visible=!first;g.position.set(px,ground,-py);g.rotation.set(a.slope||0,-yaw,0,'YXZ');
 suspension79(a,dt);
 for(const w of a.wheels)w.rotation.x=a.stride/(3.08*g.scale.x*(a.sport?(a.formula?.365:.36):a.tank?.365:.51));
 if(a.fighter){a.gear.visible=a.alt<3;g.rotation.z=a.bank||0}
 else if(a.heli){a.rotors[0].rotation.y+=dt*31;a.rotors[1].rotation.x+=dt*42}
}
function heliBlocked78(a,x,y){
 for(const u of [-1,-.5,0,.5,1])for(const v of [-1,-.5,0,.5,1]){
  const [X,Y]=fromSite(x,y,yaw,u*a.halfWidth,v*a.halfLength);
  if(top76(X,Y)>ground+.2)return true
 }
 return false
}
function landHeli78(a){
 if(a.alt<=.01)return;
 // Check the space swept by the rotors and the route to each nearby pad.
 for(let d=0;d<=12;d+=1.5)for(let j=0;j<(d?12:1);j++){
  const x=px+d*Math.sin(j*Math.PI/6),y=py+d*Math.cos(j*Math.PI/6);
  const h=supportedHeight(x,y);
  if(h>ground+.1||!pad77(a,x,y,yaw,h))continue;
  let clear=true;
  for(let t=1;t<d&&clear;t++)clear=!heliBlocked78(a,mix(px,x,t/d),mix(py,y,t/d));
  if(!clear)continue;
  a.pad={x,y};a.land=true;
  if(d)mobilityNote('正在移向附近空地降落');
  return
 }
 a.land=false;mobilityNote('附近没有足够的降落空间，请移动后再试')
}
function heli77(dt,f,s){
 const a=driving,up=keys.Space||keys.touchAction,down=keys.KeyX||keys.ControlLeft||keys.ControlRight;
 if(up||down||f||s)a.land=false;
 if(a.land){
  const dx=a.pad.x-px,dy=a.pad.y-py,d=Math.hypot(dx,dy);
  speed=0;
  if(d>.001){
   const k=Math.min(1,dt*5/d);
   px+=dx*k;py+=dy*k
  }
 }
 const approaching=a.land&&Math.hypot(a.pad.x-px,a.pad.y-py)>.01;
 const target=up?10:down||a.land&&(!approaching||a.alt>6)?-7:0;
 a.vSpeed=mix(a.vSpeed,target,1-Math.exp(-dt*5));
 speed=mix(speed,a.alt>.3&&!a.land?(a.fighter?Math.max(0,12+f*31):f*23):0,1-Math.exp(-dt*(a.fighter?1.9:3.8)));
 yaw+=s*dt*(a.fighter?1.14:1.72);
 if(a.fighter)a.bank=mix(a.bank||0,a.alt>2?-s*.5:0,1-Math.exp(-dt*5));
 const steps=Math.max(1,Math.ceil(Math.abs(dt*speed)/.29));
 for(let i=0;i<steps;i++){
  const x=px+Math.sin(yaw)*dt*speed/steps,y=py+Math.cos(yaw)*dt*speed/steps;
  if(Math.abs(x)>1170||Math.abs(y)>1170||heliBlocked78(a,x,y)){speed=0;break}
  px=x;py=y
 }
 const h=supportedHeight(px,py);
 const ok=a.alt<.01&&!a.land||ground>h+3||pad77(a,px,py,yaw,h,Boolean(a.land||down));
 const minimum=h+(ok?0:2.8);
 ground=clamp(ground+dt*a.vSpeed,minimum,168);a.alt=ground-h;
 if(!ok&&ground<=minimum+.01){a.land=false;mobilityNote('下方有障碍，请移至空地降落')}
 if(a.alt<.01){a.land=false;speed=0;if(a.vSpeed<0)a.vSpeed=0}
 a.slope=a.fighter?a.vSpeed*.019:-speed*.006;carLocation(a,px,py,ground,yaw);
 player.position.set(px,ground,-py);bodyHeading=yaw;drawVehicle77(a,dt)
}
function store77(a){
 a.root.visible=false;
 if(a.light){a.light.intensity=0;a.light=null}
 a.cool=a.bank=a.slope=a.elevation=0;
 if(a.turret)a.turret.rotation.y=a.barrel.rotation.x=0;
 if(a.gear)a.gear.visible=true;
 hideSight()
}
// Web-only training rounds. All coordinates are Three world coordinates (Y up).
// Reuse one projectile and two short-lived impact clouds. No lights are added
// to the campus shader variants, and no per-shot resources go into the scene.
let range88;
$('modeMenu').addEventListener('close',()=>{keys={};last=performance.now()});
addEventListener('keydown',e=>{
 if($('modeMenu').open){e.stopImmediatePropagation();return}
 if(challenges.solo?.ended){
  e.stopImmediatePropagation();
  if(e.code==='Enter'||e.code==='Space'){e.preventDefault();challenges.stop()}
  return
 }
 if(!combatMouse?.paused||atlas.open||kit76.open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.target.closest?.('input,textarea,select,[contenteditable=true],#weatherBox')||['Tab','KeyK','KeyM','Escape'].includes(e.code))return;
 if(e.target.closest?.('button')&&['Enter','Space'].includes(e.code)){e.stopImmediatePropagation();return}
 e.stopImmediatePropagation();e.preventDefault()
},true);
const challenges=makeModes({
 travel:choosePoint,vehicle:vehicle77,routes:()=>civilianState.buses.map(a=>a.path),
 road:(x,y)=>laneHeight48(x,y)??supportedHeight(x,y),
 drone:()=>kit76.drone?{x:kit76.drone.position.x,y:-kit76.drone.position.z,h:kit76.drone.position.y}:null,
 scene:()=>scene,player:()=>({x:px,y:py,h:ground+air-(crouching()?.3:0),angle:yaw+orbit,low:crouching(),room:hall?.row[8],floor:hall?.floor,car:driving,wet:!!shore74.wet,boat:!!shore74.boat,deep:shore74.depth>.65,
   waterLabel:shore74.wet?waterLabel74():'',launch:!!launchNear74(),velocity:speed,grounded:!fallen&&air<=.03}),ground:validWalker,
 ready:()=>foot74()&&!shore74.wet&&air<=.03&&!atlas.open&&!kit76.open&&!kit76.roof&&!kit76.flight&&!play32.court&&!conversation&&!kit76.drone,
 soloControls(){
  const saved={px,py,ground,yaw,orbit,pitch,first,place,run};
  const moorings=shore74.fleet.boats.map(({x,y,angle})=>({x,y,angle}));
  shore74.fleet.reset();
  resetMotion();end32();run=false;first=false;pitch=.52;
  return {
   boats:shore74.fleet.boats,
   mineSite(x,y){
    if(pixel(x,y)!==153||pixel(x-.6,y)!==153||pixel(x+.6,y)!==153||pixel(x,y-.6)!==153||pixel(x,y+.6)!==153)return;
    return this.coverSite(x,y,true)
   },
   burst(m){
    burst88(range88??=makeRange88(),{point:new V(m.x,m.h+.09,-m.y),normal:new V(0,1,0),mine:true},true)
   },
   stopAim(){kit76.aimHeld=false;scope88(false)},
   unarm:clearGear76,
   coverSite(x,y,across){
    if(!pixel(x,y)||pixel(x,y)===230||water74(x,y)||inside74(site.libOutline,x,y)||!clearOfLane102(x,-y,3.6))return;
    if(laneHeight48(x,y)!=null||!legal(x,y,3.7)||doorAtDining(x,y)||residenceAt(x,y))return;
    const h=validWalker(x,y);
    if(!Number.isFinite(h))return;
    for(const u of [-2.6,0,2.6])for(const v of [-1.4,1.4]){
     const X=x+(across?u:v),Y=y+(across?v:u),z=validWalker(X,Y);
     if(!Number.isFinite(z)||Math.abs(z-h)>.15||laneHeight48(X,Y)!=null)return
    }
    return h
   },
   layout(room){
    const row=room.row,id=room.id,dining=diningPlans[id],count=row[7];
    if(room.library||dining){
     const [x,y,W,D,alpha]=dining||[240,175,0,0,0];
     const [X,Y]=dining?fromSite(x,y,alpha,-W/2+2.48,-1.35):[240,175];
     const a=dining?alpha-Math.PI/2:Math.PI;
     const model={dining,structure:schoolStructures.get(id)?.structure,stair:{x:X,y:Y,a},floor:1,count,tables:[]};
     if(dining)eachDiningTable(W,D,(u,v)=>model.tables.push([u,v]));
     return {straight:true,stairs:[{x:X,y:Y,c:Math.cos(a),s:Math.sin(a)}],
      walk(u,v,floor){
       model.floor=floor;
       const [side,t]=hallCoords(model,u,v);
       if(Math.abs(side)<flightRun/2+.13&&t>(dining?.11:-.4)&&t<(dining?2.04:2.58))return false;
       if(dining)return diningSpace(u,v,model);
       if(hall?.library)return librarySpace({...hall,floor},u,v,false);
       return inside74(site.libOutline,u,v)&&!(floor>1&&Math.abs(u-211)<12.4&&Math.abs(v-175)<13.4)
      }}
    }
    const path=site.halls[id],dorm=row[5]==='学生公寓';
    let model;
    if(isTeachingHall(id))model=schoolStructures.get(id);
    else{
     const [a,b]=site.doors[id];
     model=dormLayout([a,...path,b],dorm,1)
    }
    return {stairs:model.stairs,walk(x,y,floor=1){
     if(model.eleven)return wingSpace(model,x,y,floor,false,true);
     if(!schoolSpace(model,x,y,floor,.31))return false;
     if(model.classroom){
      const result=classroomSpace(model,x,y);
      if(result!==undefined)return result
     }
     return hallDistance(x,y,path)<1.43
    }}
   },
   rooms:field=>buildings({db:buildingRegister,site,isTeachingHall,diningPlans,foodDoors,contour,fromSite,storey,residences,schoolStructures},field),
   roads:[site.busLine,...raceRoutes58,...streetRoutes,...site.courses.map(q=>q[1])],
   locate:carLocation,
   pass(car,p,angle){
    const h=supportedHeight(p.x,p.y);
    return !gateVehicle62(p.x,p.y,h,angle,car.halfWidth,car.halfLength)&&
     groundPass79(p.x,p.y,h,angle,car.halfWidth,car.halfLength,car,car.h)
   },
   drive(car){
    if(!foot74()||air>.03||driving||car.driver)return false;
    clearGear76();takeCar(car);car.driver='player';return true
   },
   park(){
    const c=driving;if(!c)return false;
    exitCar();if(driving)return false;
    c.driver=null;return true
   },
   door(room,walk=false){
    if(!room||air>.03||driving||fallen)return false;
    scope88(false);resetMotion();
    if(hall){
     const back=walk&&hall.door?.back;
     clearHall();[px,py,yaw]=back||[room.x,room.y,room.at(0).angle+Math.PI];ground=height(px,py);place=room.name+'门前'
    }else{
     if(room.library)enterLibrary(true);else buildHall(room.row,1);
     hall.back=[room.x,room.y,room.at(0).angle+Math.PI,room.name];
     const entry=room.at(0);
     px=entry.x;py=entry.y;ground=hall.level;yaw=entry.angle;place=room.name
    }
    viewFloor=ground;bodyHeading=yaw;orbit=0;pitch=.09;lastRadar=-100;
    player.position.set(px,ground,-py);refreshHud();return true
   },
   walkable:(x,y)=>!!pixel(x,y)&&!water74(x,y),
   steer:()=>({x:Number(!!keys.KeyD)-Number(!!keys.KeyA)+stick.x,
    y:Number(!!keys.KeyW)-Number(!!keys.KeyS)-stick.y,angle:yaw+orbit}),
   fly(f){
    px=f.x;py=f.y;ground=f.h;
    if(f.phase==='plane')yaw=f.angle;
    player.visible=f.phase!=='plane';player.position.set(px,f.h,-py);
    player.rotation.y=-(yaw+orbit);pose(0,0);
    const a=yaw+orbit,d=f.phase==='plane'?24:10;
    const tilt=clamp(pitch,.15,1.31),span=d*Math.cos(tilt);
    cam.position.set(px-span*Math.sin(a),f.h+1.3+d*Math.sin(tilt),-py+span*Math.cos(a));
    cam.lookAt(px,f.h+1.3,-py)
   },
   land(f){
    px=f.x;py=f.y;ground=viewFloor=height(px,py);player.visible=true;
    yaw+=orbit;orbit=0;pitch=.11;bodyHeading=yaw;followDistance=0;lastRadar=-100
   },
   equip(tool){
    if(!tool)return false;
    if(air>.03)return false;
    const held=keys;select76(tool);keys=held;
    return kit76.tool===tool
   },
   refreshScope(){if(kit76.scoped){scope88(false);scope88(true)}},
   pause:()=>combatMouse.pause(),
   restore(){
    if(driving?.solo)parkCar();
    leaveWater74();shore74.fleet.reset(moorings);clearHall();resetImpact();
    resetKit76();resetMotion();
    ({px,py,ground,yaw,orbit,pitch,first,place,run}=saved);
    viewFloor=ground;lastRadar=-100;player.visible=true;player.position.set(px,ground,-py);
    player.rotation.y=-yaw;bodyHeading=yaw;noticeEnd=0
   }
  }
 },
 arm(solo){
  const previous=kit76.tool;
  noticeEnd=0;streetNotice="";$("mobility").hidden=true;
  civilians(false);battleWear.value=solo?1:0;setDamageSession(true,range88,solo);
  keys={};soundInit78();droneReturn=isGun(previous)?previous:'rifle';if(solo)resetKit76();else select76(droneReturn);combatMouse.start();return previous
 },
 disarm(previous){
  combatMouse.stop();civilians(true);battleWear.value=0;setDamageSession(false,range88);applyClimate();
  if(!kit76.flight&&!kit76.roof&&!driving&&!riding&&!aboard){
   clearGear76();
   if(previous&&foot74())select76(previous)
  }
  refreshHud()
 },
 clear:(p,a)=>!trace88(range88??=makeRange88(),new V(p.x,p.h+1,-p.y),new V(a.x,a.h+a.height*.55,-a.y),true),
 notify:mobilityNote,sound:cue78
});

function makeRange88(...args){return makeRange88Impl({scene,effectMap88},...args)}
// Broad phase uses the existing roaming tiles, not the large untiled originals.
// The auxiliary double-sided mesh shares vertex storage and never changes a
// visible material. Window recesses, sloped roofs and openings remain intact.
// Large campus meshes span many blocks. Cache only per-block bounds, keyed by
// geometry so unloading a region also releases its acceleration data.
const blocks88=new WeakMap();
function largeHit88(...args){return largeHit88Impl({blocks88},...args)}
function trace88(f,from,to,worldOnly=false){
 const d=f.delta.subVectors(to,from),len=d.length();
 if(len<1e-6)return;
 const cast=f.ray;cast.set(from,d.divideScalar(len));cast.near=0;cast.far=len;
 const box=f.swept.makeEmpty().expandByPoint(from).expandByPoint(to).expandByScalar(.001);
 let best;
 function check(o){
  if(!o.layers.isEnabled(0)||o.name.startsWith("花江群山")||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry.drawRange.count)return;
  const g=o.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  const bounds=f.bounds.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
  if(!box.intersectsBox(bounds)||!cast.ray.intersectsBox(bounds))return;
  const probe=f.surface;probe.geometry=g;probe.matrixWorld.copy(o.matrixWorld);
  f.hits.length=0;
  if(g.index?.count>2100)largeHit88(f,g,o.matrixWorld);
  else probe.raycast(cast,f.hits);
  for(const hit of f.hits){
   if(hit.distance>cast.far)continue;
   cast.far=hit.distance;
   const n=hit.face.normal.applyNormalMatrix(f.normalMatrix.getNormalMatrix(o.matrixWorld));
   if(n.dot(d)>0)n.negate();
   best={point:hit.point,normal:n,object:o,name:o.name||o.parent.name}
  }
 }
 world.traverseVisible(check);
 for(const h of elevenPlans)check(h.structure.frame);
 if(hall?.structure&&!hall.eleven)check(hall.structure.frame);
 if(hall?.meshes)for(const o of hall.meshes){
  if(!o.visible||!o.isMesh||o.userData.libraryDecor)continue;
  if(!o.isInstancedMesh){check(o);continue}
  f.hits.length=0;
  o.raycast(cast,f.hits);
  for(const h of f.hits){
   if(!h.face||h.distance>cast.far)continue;
   o.getMatrixAt(h.instanceId,f.inv);f.inv.premultiply(o.matrixWorld);
   const n=h.face.normal.clone().applyNormalMatrix(f.normalMatrix.getNormalMatrix(f.inv));
   if(n.dot(d)>0)n.negate();
   cast.far=h.distance;best={point:h.point,normal:n,object:o,instanceId:h.instanceId}
  }
 }
 for(const o of scene.children){
  if(!o.visible||o===world||o===f.root)continue;
  if(o.isMesh&&/桥|岗亭|水渠|公园|围墙|楼体|门卫|看台|雕塑|后街|铺装|广场|球场/.test(o.name))check(o)
 }
 if(challenges.solo&&!hall)best=challenges.solo.cover.trace(cast)||best;
 if(!worldOnly)best=hitTraffic(cast,eachTarget)||best;
 f.hits.length=0;f.surface.geometry=null;
 return best
}
function burst88(f,hit,secondary=false){
 const b=f.clouds[f.next++%f.clouds.length],n=hit.normal;
 b.point.copy(hit.point);b.normal.copy(n);b.t=0;
 const tangent=new V().crossVectors(n,Math.abs(n.y)>.85?new V(1,0,0):f.up).normalize();
 const side=new V().crossVectors(n,tangent);
 function spread(list,speed){
  for(let i=0;i<list.length;i++){
   const a=i*2.4+Math.random()*.5,r=speed*(i===0?0:.24+.76*Math.random());
   const item=list[i];
   item.v.copy(n).multiplyScalar(speed*(.19+.71*Math.random()))
    .addScaledVector(tangent,Math.cos(a)*r).addScaledVector(side,Math.sin(a)*r);
   item.span=.67+.5*Math.random();
   if(item.o.isSprite)item.o.material.rotation=a
  }
 }
 const scale=b.size=secondary?1.23:f.tool==='grenade'?1.42:1.85;
 spread(b.fire,3.7*scale);spread(b.smoke,1.55*scale);spread(b.sparks,11*scale);
 b.glow.position.copy(hit.point).addScaledVector(n,.12);b.glow.material.color.setHex(0xffbd58);
 cue78('impact88');
 if(hit.mine)return;
 if(!secondary){
  const breach=blastFacade(scene,world,hit);
  if(!challenges.active||!breach)addScorch(f,hit,false,challenges.active);
  else if(hit.object&&!hit.object.isInstancedMesh){
   const parent=hit.object.userData.damageParent||hit.object;
   const rim=parent.children.find(m=>m.name==='破损边缘');
   if(rim?.visible){rim.updateWorldMatrix(true,false);addScorch(f,{...hit,object:rim},false,true)}
  }
 }
 if(challenges.solo&&!secondary&&f.tool==='grenade'){
  const eye=new V(px,ground+air+.8,-py),d=eye.distanceTo(hit.point);
  if(d<8&&!trace88(f,hit.point.clone().addScaledVector(n,.06),eye,true))challenges.solo.blast(110*(1-d/8))
 }
 const count=hitImpulse(f,hit,true,secondary);
 mobilityNote(count?'冲击波命中 '+count+' 个目标':'命中')
}

function eachTarget(visit){
 for(const a of challenges.targets)if(a.hp>0&&(!challenges.solo||challenges.solo.visible(a)))visit(a,false);
 if(!civilianState&&hall?.walkers)for(const b of hall.walkers.values())visit(b,true);
 for(const b of life.actors)if(b!==driving&&(b.rendered||b.manual||b.impulse79))visit(b,!b.car);
 for(const list of [transit.buses,transit.riders])for(const b of list)
  if(b!==driving&&b!==aboard&&b.root.visible&&b.root.parent&&b!==race?.rival)visit(b,false)
}
function hitImpulse(f,hit,blast,secondary=false){
 const p=hit.point;let count=0;
 const radius=secondary?5.8:f.tool==='grenade'?8:f.tool==='missile'?11:10;
 const power=secondary?65:f.tool==='grenade'?90:f.tool==='missile'?160:140;
 eachTarget((a,person)=>{
  const dx=a.x-p.x,dy=a.y+p.z,h=a.h+.76-p.y;
  const d=Math.hypot(dx,dy,h);
  if(hit.actor!==a){
   if(!blast||d>radius||dx*hit.normal.x-dy*hit.normal.z+h*hit.normal.y<-.25&&!hit.actor)return;
   const start=p.clone().addScaledVector(hit.normal,.06);
   if(trace88(f,start,new V(a.x,a.h+.76,-a.y),true))return
  }
  const dir=blast?Math.atan2(dx,dy):Math.atan2(f.dir.x,-f.dir.z);
  const falloff=hit.actor===a?1:clamp(1-d/radius,0,1);
  const hitPower=blast?power*falloff:f.power??36;
  if(a.enemy){challenges.hit(a,hitPower,!blast&&p.y-a.h>1.21);count++;return}
  const now=performance.now(),repeat=now-(a.lastImpact88??-Infinity)<980;
  a.lastImpact88=now;
  const flinch=person&&(blast?falloff<.24:!repeat&&f.tool!=='sniper');
  const hold=flinch?.72:blast?2.5+falloff*4.4:person?3.4:a.scooter?3.1:1.32;
  if(a.indoor){
   if(!a.fall||a.fall.flinch||!flinch)a.fall={t:0,hold,flinch,heading:dir,facing:a.angle};
   count++;return
  }
  if(a.burning)return;
  if(!person)hurtVehicle(a,hitPower,blast?null:p);
  const shock={at:0,angle:dir-a.angle,strength:blast?.22*falloff:.038};
  if(a.impulse79?.flinch&&!flinch)a.impulse79=null;
  if(a.impulse79){
   const q=a.impulse79;
   q.destroyed||=!!a.burning;
   q.hold=Math.max(q.hold,q.t+(a.burning?15:hold));
   if(!person)q.shock={...shock,at:q.t};
   if(a.scooter)a.root.children[1].visible=false;
   count++;return
  }
  a.cool79=0;
  strike79(a,person,dir,blast?1+10*falloff:flinch?.67:person?1.8:1,p,hold);
  if(a.impulse79){
   Object.assign(a.impulse79,{shock,flinch});
   if(a.fall)Object.assign(a.fall,{hold,flinch});
   count++
  }
 });
 return count
}
function aimTank(a,delta){
 a.elevation=clamp((a.elevation||0)+delta,-.124,.77);
 a.turret.rotation.y=-orbit;a.barrel.rotation.x=a.elevation;
 pitch=(first?0:.215)-a.elevation*.94
}
const handTool=id=>id==='grenade'||isGun(id);
let sight;
function hideSight(){if(sight)sight.hidden=true}
function aimShot(a,range){
 let start,tip,dir;
 const tool=a?.tank?'shell':a?.heli?'missile':kit76.tool==='rocket'?'rocket':scoped(kit76.tool)?'sniper':isRifle(kit76.tool)?'rifle':isGun(kit76.tool)?'pistol':kit76.tool;
 if(a?.tank){
  aimTank(a,0);
  start=a.barrel.localToWorld(new V());tip=a.barrel.localToWorld(new V(0,0,-2.61));
  dir=tip.clone().sub(start).normalize()
 }else{
  dir=cam.getWorldDirection(new V());
  if(a){
   const rack=a.rack.clone();rack.x*=a.side||1;
   tip=a.root.localToWorld(rack);
   start=a.root.localToWorld(new V(0,1.35,0));
  }else{
   start=new V(px,ground+air+1.12-(crouching()?.3:0),-py);
   if(range&&isGun(kit76.tool)&&tool!=='rocket'){
    const weapon=kit76.objects[kit76.tool];
    tip=weapon.localToWorld(muzzle(new V(),kit76.tool));
    if(!Number.isFinite(tip.x)||tip.distanceTo(start)>2)tip=null
   }
   if(range&&tool!=='grenade'){
    // Resolve parallax only when firing. Ignore the part of the camera ray
    // behind the player. The separate muzzle sweep still stops at cover.
    const depth=Math.max(0,start.clone().sub(cam.position).dot(dir)-.32);
    const eye=cam.position.clone().addScaledVector(dir,depth);
    const end=eye.clone().addScaledVector(dir,guns[kit76.tool]?.range??180);
    const target=trace88(range,eye,end);
    const offset=(target?.point||end).clone().sub(tip||start);
    if(offset.dot(dir)>.001)dir.copy(offset).normalize()
   }
   tip??=start.clone().addScaledVector(dir,.42)
  }
  if(tool==='grenade'){dir.y+=.39;dir.normalize()}
  else if(a)dir.multiplyScalar(58).add(start).sub(tip).normalize()
 }
 return {start,tip,dir,tool}
}
function drawSight(){
 if(kit76.scoped){hideSight();return}
 if((!driving?.tank&&!driving?.heli&&!handTool(kit76.tool)&&!(kit76.drone&&challenges.active))||!playing){hideSight();return}
 if(!sight){
  sight=document.createElement('div');sight.setAttribute('aria-hidden','true');
  sight.style.cssText='position:fixed;z-index:5;pointer-events:none;width:19px;height:19px;border-radius:50%;border:1.6px solid #fff;box-shadow:0 0 3px #172329,inset 0 0 2px #172329;transform:translate(-50%,-50%);background:radial-gradient(#ffbd55 0 2px,transparent 2.5px)';
  document.body.append(sight)
 }
 if(challenges.active||handTool(kit76.tool)){
  sight.hidden=false;sight.style.left=sight.style.top='50%';
  sight.style.opacity=range88?.shot?'.48':'1';return
 }
 cam.updateMatrixWorld();
 const {tip,dir,tool}=aimShot(driving),dist=tool==='grenade'?11:tool==='shell'?32:58;
 tip.addScaledVector(dir,dist);tip.y-=tool==='shell'?4.9*(dist/59)**2:tool==='grenade'?4.9*(dist/15)**2:0;
 tip.project(cam);sight.hidden=tip.z>1||tip.z< -1;
 sight.style.left=(50+50*tip.x)+'%';sight.style.top=(50-50*tip.y)+'%';
 sight.style.opacity=range88?.shot?'.48':'1'
}
function fire88(a){
 if(fallen||kit76.open||atlas.open)return;
 const f=range88??=makeRange88();
 if(f.shot||f.age<(f.cool??0))return;
 if(challenges.solo&&!challenges.solo.shoot(kit76.tool))return;
 const {start,tip,dir,tool}=aimShot(a,f),grenade=tool==='grenade',missile=tool==='missile';
 const gun=tool==='pistol'||tool==='rifle'||tool==='sniper',rocket=tool==='rocket';
 if(a?.heli)a.side=-(a.side||1);
 const hit=trace88(f,start,tip);
 const spec=gun?guns[kit76.tool]:null;
 f.power=spec?.power;
 f.age=0;f.cool=rocket?1.55:spec?.interval??.92;f.origin=hit?hit.point.clone():tip;
 f.flash.position.copy(f.origin);f.flash.material.color.setHex(0xffd890);
 f.gas.material.color.setHex(0xc3b6a4);f.dir=dir;f.tool=tool;
 if(!a)kit76.shot=.22;
 if(challenges.solo&&gun){
  const kick=spec.kick*(kit76.scoped?.65:1)*(crouching()?.68:1);
  pitch=Math.max(-1.43,pitch-kick);orbit+=(Math.random()-.5)*kick*.65
 }
 cue78(grenade?'latch':missile?'lift':gun&&tool!=='sniper'?tool:'round');
 if(gun){
  const target=hit||trace88(f,tip,tip.clone().addScaledVector(dir,spec.range));
  if(!hit&&spec.pellets>1){
   const right=new V().crossVectors(dir,f.up).normalize(),up=new V().crossVectors(right,dir);
   const phase=Math.random()*Math.PI*2;
   for(let i=1;i<spec.pellets;i++){
    const a=phase+i*2.4,r=Math.sqrt(i/spec.pellets)*(kit76.scoped?.036:.053);
    const ray=dir.clone().addScaledVector(right,r*Math.cos(a)).addScaledVector(up,r*Math.sin(a)).normalize();
    const pellet=trace88(f,tip,tip.clone().addScaledVector(ray,spec.range));
    if(pellet?.actor)hitImpulse(f,pellet,false)
   }
  }
  if(target){
   hitImpulse(f,target,false);
   target.heavy=tool==="sniper";
   if(fracture(scene,target,false,h=>addScorch(f,h,true,challenges.active)))mobilityNote(target.finish==='glass'?'玻璃碎裂':'墙面剥落');
   f.tracer.position.copy(target.point);f.tracer.scale.setScalar(.32);f.tracer.visible=true;
   if(target.actor)mobilityNote('命中目标')
  }
  return
 }
 if(hit){burst88(f,hit);return}
 f.tracer.material.color.setHex(0xffbd53);
 const model=missile||rocket?f.missile:grenade?f.grenade:f.shell;
 if(model===f.missile)model.scale.setScalar(rocket?.52:1);
 f.shot={model,p:tip.clone(),v:dir.clone().multiplyScalar(missile?94:rocket?54:grenade?15:59),gravity:missile||rocket?0:9.8,next:new V()};
 mobilityNote(rocket?'火箭弹已发射':missile?'导弹已发射':grenade?'已投掷手榴弹':'已开炮')
}
function update88(dt){
 tickSurfaces(dt);
 tickVehicles(dt,scene,a=>{
  const f=range88??=makeRange88();
  burst88(f,{actor:a,point:new V(a.x,a.h+(a.scooter?.42:.87),-a.y),normal:new V(0,1,0)},true)
 });
 const f=range88;
 if(!challenges.active&&f?.marks)for(const o of f.marks)if(o.visible){
  o.life-=dt;o.visible=o.life>0;o.material.opacity=.93*clamp(o.life/12,0,1)
 }
 if(!f||(!f.shot&&f.age>2.7&&f.clouds.every(b=>b.t>2.6)))return;
 f.age+=dt;
 const t=f.age;
 const gun=f.tool==='rifle'||f.tool==='pistol'||f.tool==='sniper';
 if(gun&&t>.085)f.tracer.visible=false;
 f.flash.visible=f.tool!=='grenade'&&t<(gun?.065:.14);
 if(f.flash.visible){
  f.flash.scale.setScalar(gun?.4:2.8-10*t);f.flash.material.opacity=1-t/.14
 }
 f.gas.visible=!gun&&f.tool!=="grenade"&&t<.75;
 if(f.gas.visible){
  f.gas.position.copy(f.origin).addScaledVector(f.dir,Math.min(.65,t*2));f.gas.position.y+=t*.64;
  f.gas.scale.setScalar(.52+2.1*t);f.gas.material.opacity=.46*(1-t/.75)
 }
 const s=f.shot;
 if(s){
  // Sweep through thin geometry, including the last partial frame of flight.
  s.next.copy(s.p).addScaledVector(s.v,dt);s.next.y-=s.gravity*.5*dt*dt;
  s.v.y-=s.gravity*dt;
  const hit=trace88(f,s.p,s.next);
  if(hit||t>3.6){
   if(hit)burst88(f,hit);
   f.shot=null;s.model.visible=f.tail.visible=f.tracer.visible=false
  }else{
   const forward=f.temp.copy(s.v).normalize();s.p.copy(s.next);
   s.model.visible=true;f.tail.visible=f.tracer.visible=f.tool!=='grenade';
   s.model.position.copy(s.p).addScaledVector(forward,s.model===f.missile?-.72*s.model.scale.y:s.model===f.grenade?0:-.3);
   s.model.quaternion.setFromUnitVectors(f.up,forward);
   f.tracer.position.copy(s.p).addScaledVector(forward,s.model===f.missile?-1.4:-.46);f.tracer.scale.setScalar(s.model===f.missile?1.1:.53);
   const length=Math.min(s.model===f.missile?5.5:2.6,t*50);
   f.tail.quaternion.copy(s.model.quaternion);f.tail.material.opacity=.72;
   f.tail.scale.set(.095,length,.095);f.tail.position.copy(f.tracer.position).addScaledVector(forward,-length*.5)
  }
 }
 for(const b of f.clouds)animateBurst88(f,b,dt)
}


function aux77(a,key){
 if(a.heli&&key==='KeyR'){fire88(a);return}
 if(a.heli&&key==='KeyG'){landHeli78(a);return}
 if(a.mech&&key==='KeyG'){a.land=true;return}
 if(key==='KeyL'){
  models76();
  const lamp=a.light=kit76.lamp;
  lamp.color.setHex(0xfff0d8);lamp.distance=55;lamp.angle=.48;lamp.penumbra=.56;
  lamp.intensity=lamp.intensity?0:185;cue78('latch');return
 }
 if(!a.tank){
  cue78('horn');
  mobilityNote('装甲车 · 鸣笛');return
 }
 fire88(a)
}
function special77(a,dt){
 const angle=yaw+(a.tank?orbit:0);
 if(a.light?.intensity){
  const reach=a.tank?2.48:2.55;
  a.light.position.copy(a.root.localToWorld(new V(0,a.sport?.52:1.24,-reach)));
  a.light.target.position.set(px+Math.sin(angle)*13,ground-(a.heli?12:.55),-py-Math.cos(angle)*13)
 }
 if(a.turret)aimTank(a,0);
}
function mechModel77(...args){return getVehicleModels().mechModel77(...args)}
function mech77(dt,f,s){
 const a=driving,up=keys.Space||keys.touchAction,down=keys.KeyX||keys.ControlLeft||keys.ControlRight;
 if(up&&!a.held){
  if(!a.alt)a.vSpeed=5.98;
  a.held=0
 }
 a.held=up?(a.held||0)+dt:0;
 if(a.held>.24)a.power=true;
 if(up||down)a.land=false;
 if(a.power||a.land)a.vSpeed=mix(a.vSpeed,up?8:down||a.land?-6:0,1-Math.exp(-dt*9));
 else a.vSpeed-=dt*12;
 speed=mix(speed,a.land?0:f*(a.power?15:5),1-Math.exp(-dt*8));
 yaw+=s*dt*2.17;
 const steps=Math.max(1,Math.ceil(Math.abs(speed)*dt/.13));
 for(let i=0;i<steps;i++){
  const x=px+Math.sin(yaw)*speed*dt/steps,y=py+Math.cos(yaw)*speed*dt/steps;
  const h=supportedHeight(x,y);
  if(collision76(new V(px,ground,-py),x-px,py-y,.44*garageScale78)||ground<h+.42&&(!clearBody(x,y,h,a.halfWidth)||water74(x,y)||water74(x,y))){speed=0;break}
  px=x;py=y
 }
 const [h,roof]=floor76(px,py,ground+.46);
 const blocked=roof||!!water74(px,py)||!clearBody(px,py,h,a.halfWidth);
 ground=Math.min(152,ground+dt*a.vSpeed);
 if(ground<=h+.01){
  ground=h;a.vSpeed=0;a.power=a.land=false
 }
 a.alt=Math.max(0,ground-h);a.noExit=blocked||a.alt>.05;
 a.stride+=dt*speed*2.9;
 for(let i=0;i<2;i++){
  const stride=a.alt>.04?.22:Math.sin(a.stride)*Math.min(.37,Math.abs(speed)*.13);
  const angle=stride*(i?1:-1);
  a.legs[i].rotation.x=angle;a.arms[i].rotation.x=-angle+.14;
  a.boost[i].visible=!!a.power;a.boost[i].scale.y=.35+.08*Math.sin(performance.now()*.038)
 }
 carLocation(a,px,py,ground,yaw);player.position.set(px,ground,-py);bodyHeading=yaw;drawVehicle77(a,dt)
}

function tick(){paceWalk(performance.now());if(!driving&&!elevated76()){chatFrame();if(!aboard)sitFrame()}
 let now=performance.now(),dt=motionTime(now-last);last=now;challenges.tick(dt);
 if(challenges.filming){keys={};return}
 if(challenges.solo?.ended)return;
 if(challenges.solo&&challenges.solo.flight.phase!=='ground'){
  if(now-lastRadar>95){drawRadar();lastRadar=now}
  renderDay();return
 }
 update88(dt);
 if(aboard){end32();shuttleView(dt);return}
 const key=(...k)=>k.some(v=>keys[v])?1:0;
 let forward=clamp(key('KeyW','ArrowUp')-key('KeyS','ArrowDown')-stick.y,-1,1);
 let steer=clamp(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')+stick.x,-1,1);
 if(driving?.tank){
  forward=clamp(key('KeyW')-key('KeyS')-stick.y,-1,1);
  steer=clamp(key('KeyD')-key('KeyA')+stick.x,-1,1);
  orbit+=(key('ArrowRight')-key('ArrowLeft'))*dt*1.12;
  aimTank(driving,(key('ArrowUp')-key('ArrowDown'))*dt*.51)
 }
 const sprint=key('ShiftLeft','ShiftRight')||run;
 const brake=riding&&(key('ControlLeft','ControlRight')||keys.touchBrake);
 const gear=kit76;
 if(gear.drone){fly76(dt,clamp(key('KeyW')-key('KeyS')-stick.y,-1,1),steer,sprint);return}
 if(driving)driveFrame(dt,forward,steer,key('Space','ControlLeft','ControlRight')||keys.touchAction);
 else{
 let turn;
 if(gear.tool==='jet'&&(keys.Space||keys.touchAction)&&!gear.flight&&!fallen)startAir76();
 if(shore74.boat){
  const q=shore74.boat;
  speed=shore74.fleet.move(q,dt,forward,steer,speed,sprint,keys.Space||keys.touchAction);
  px=q.x;py=q.y;yaw=bodyHeading=q.angle;turn=steer;obstacle=false
 }else if(gear.flight){fly76(dt,forward,steer,sprint);turn=0;obstacle=false}
 else if(race){turn=raceStep(dt,forward,steer,brake);if(keys.KeyC)orbit=0}
 else{
 syncEleven();
 integrateAction(dt,brake);
 updateImpact(dt);turn=fallen?0:moveInput(dt,forward,steer,sprint,brake);
 if(keys.KeyC&&!challenges.active)orbit=0;
 let stride=speed*dt,steps=Math.max(1,Math.ceil(Math.abs(stride)/.17)),dx=Math.sin(yaw)*stride/steps,dy=Math.cos(yaw)*stride/steps;
 obstacle=false;
 for(let j=0;j<steps&&Math.abs(stride)>0;j++){
  const can=canMoveTo;
  if(can(px+dx,py+dy)){px+=dx;py+=dy}
  else if(fallen){break}
  else if(!riding&&Math.abs(dx)>.001&&can(px+dx,py))px+=dx;
  else if(!riding&&Math.abs(dy)>.001&&can(px,py+dy))py+=dy;
  else{obstacle=true;speed=0;break}
  if(gear.roof){landTop76(px,py);if(gear.flight)break;continue}
  syncEleven();
  if(challenges.solo)walkDining(px,py);else throughDoor(px,py);
  if(hall?.stair)advanceStair();
  if(hall?.stairs)ground=stepFloor(hall,px,py,delta=>{
   if(hall.levels){showStorey(hall.floor+delta);hall.walkers?.clear();return}
   const {row,back,floor}=hall;
   clearHall();buildHall(row,floor+delta);hall.back=back
  });
  else if(!hall&&!linkFloor)ground=doorAtDining(px,py)?.h??supportedHeight(px,py);
 }
 if(!resting&&!elevated76())ground=height(px,py);
 }
 shoreStep74(dt);player.position.set(px,ground,-py);player.rotation.y=-bodyHeading;pose(dt,turn);poseImpact();
 }
 updatePlay32(dt);letter100.tick(dt);
 if(gear.tool==='web'&&(gear.flight||gear.roof||landingTime>0)&&Math.abs(viewFloor-ground)<8)
  viewFloor=mix(viewFloor,ground,1-Math.exp(-dt*26));
 else if(!Number.isFinite(viewFloor)||Math.abs(viewFloor-ground)>1)viewFloor=ground;else viewFloor=mix(viewFloor,ground,1-Math.exp(-dt*16));
 let dir=yaw+orbit+(first?0:hitView*.75),at=driving?.sport?(first?(driving.formula?.86:1.08):.76):driving?.custom77?(first?(driving.mech?1.8:driving.heli?1.06:1.37):.95)*garageScale78:driving?(first?1.39:1.08):resting?(first?1.08:.77):first?(riding?1.11:1.23):.9,focusP=new V(px,viewFloor+at-(fallen?(first?.78:.38)*fallBlend(fallen):0)+air*(first?1:.77),-py);
 if(crouching())focusP.y-=.3;
 const tilt=pivotRig.rotation.x;
 if(first&&riding){
  const back=.533*(1-Math.cos(tilt))+(at-.267)*Math.sin(tilt);
  focusP.x-=Math.sin(yaw)*back;focusP.z+=Math.cos(yaw)*back;
  focusP.y+=.533*Math.sin(tilt)-(at-.267)*(1-Math.cos(tilt))
 }
 const shoulder=!shore74.wet&&!driving&&!riding&&!aboard&&!fallen&&(handTool(gear.tool)||challenges.active&& !gear.tool);
 const lookPitch=pitch-(first?tilt*.46:0)+(first?0:hitView*.38);
 let aim=new V(Math.sin(dir)*Math.cos(lookPitch),-Math.sin(lookPitch),-Math.cos(dir)*Math.cos(lookPitch));
 if(gear.tool==='camera'&&gear.camera.selfie){
  const angle=clamp(pitch,-.32,.75),d=1.84,span=d*Math.cos(angle);
  focusP.set(px,viewFloor+air+1.01+(1-cam.fov/gear.savedPhoto.fov)*.31,-py);
  cam.position.set(px+Math.sin(dir)*span,focusP.y+Math.sin(angle)*d,-py-Math.cos(dir)*span);
  cam.lookAt(focusP);player.rotation.y=-dir
 }else if(first){cam.position.copy(focusP).addScaledVector(aim,riding?-.104:.124);cam.lookAt(cam.position.clone().add(aim))}
 else{
  let len=hall?2.79:(dist+(shore74.boat?2:0)+(driving?.heli?6:driving?3:riding?.64:0))*(driving?.custom77&&!driving.sport?garageScale78:1);
  if(shoulder){
   // Leave the centre clear of the avatar, retreating less when looking up
   // so the camera cannot go underground or tilt back toward the horizon.
   len=Math.min(len,3.65);
   focusP.y=viewFloor+1.44+air-(crouching()?.3:0);
   if(aim.y>0)len=Math.min(len,Math.max(.25,(focusP.y-ground-.29)/aim.y));
   if(aim.y<0&&(hall||linkFloor))len=Math.min(len,Math.max(.25,(ground+3.25-focusP.y)/-aim.y));
   const sideX=Math.cos(dir)*.64,sideZ=Math.sin(dir)*.64;
   if(hall){
    // In narrow openings the shoulder can cross the jamb before the avatar.
    for(let j=1;j<=8;j++){
     if(!cameraSpace89(px+sideX*j/8,py-sideZ*j/8))break;
     focusP.x+=sideX/8;focusP.z+=sideZ/8
    }
   }else if(!collision76(focusP,sideX,sideZ,.12)){
    focusP.x+=sideX;focusP.z+=sideZ
   }
  }
  if(shoulder&&!hall&&!linkFloor&&!elevated76()){
   // The walk mask excludes the wall core but some facades project beyond it.
   for(let d=.32;d<len+.8;d+=.2){
    if(challenges.solo?.cover.blocked(focusP.x-aim.x*d,-focusP.z+aim.z*d,.18)||collision76(focusP,-aim.x*d,-aim.z*d,.18)){
     len=Math.max(.26,d-.89);break
    }
   }
  }
  if(hall){
   for(let d=.08;d<=len+.08;d+=.08){
    const u=Math.min(d,len);
    if(!cameraSpace89(focusP.x-aim.x*u,-focusP.z+aim.z*u)){
     len=Math.max(0,u-.08);break
    }
   }
  }else for(let d=.52;d<len;d+=.23)if(elevated76()){break}else if(driving?.heli||driving?.mech){break}else if(linkFloor){if(!onLink(px-aim.x*d,py+aim.z*d)){len=Math.max(.39,d-.24);break}}else if(!pixel(px-aim.x*d,py+aim.z*d)){
   let xx=px-aim.x*d,yy=py+aim.z*d;
   if(yy>884&&yy<1020&&Math.abs(xx)<105&&deckHeight(xx,yy)!==undefined&&clearBody(xx,yy,supportedHeight(xx,yy),.15))continue;
   if(bankAt(xx,yy)>=0&&!pixel(xx+.34,yy)&&!pixel(xx-.34,yy)&&!pixel(xx,yy+.34)&&!pixel(xx,yy-.34)){len=Math.max(1.24,d-.26);break}
  }
  if(!followDistance||len<followDistance)followDistance=len;
  else followDistance+=(len-followDistance)*(1-Math.exp(-dt*10));
  len=followDistance;
  // When the wall leaves no room behind the backpack, look over the shoulders.
  if(hall&&len<1.12){
   if(!shoulder)focusP.y+=.45*(1-T.MathUtils.smoothstep(len,.25,1.12));
   if(len<.86)dummy.visible=false;
   len=Math.max(.01,len)
  }
  if(!shoulder&&!shore74.wet)focusP.y+=Math.min(1.13,Math.max(0,(len-2.5)*.45));
  cam.position.copy(focusP).addScaledVector(aim,-len);
  cam.position.y=Math.max(ground+(shore74.wet?1.23:.38),cam.position.y);
  if(shore74.boat)cam.position.y=Math.max(ground+1.78,cam.position.y);if(linkFloor||hall)cam.position.y=Math.min(ground+3.27,cam.position.y);
  if(!hall&&!driving?.heli&&!driving?.mech&&!elevated76()&&(pixel(px,py)===230||pixel(cam.position.x,-cam.position.z)===230))cam.position.y=Math.min(cam.position.y,5.56);
  if(shoulder)cam.lookAt(cam.position.clone().add(aim));
  else cam.lookAt(focusP)
 }
 if(shore74.depth>.4){
  const top=surface74(shore74.wet,px,py);
  focusP.set(px,ground+(first?1.03:.94),-py);
  if(first){
   cam.position.copy(focusP).addScaledVector(aim,.22);cam.position.y=Math.min(top-.2,cam.position.y);
   cam.lookAt(cam.position.clone().add(aim))
  }else{
   cam.position.copy(focusP).addScaledVector(aim,-3.06);
   cam.position.y=clamp(cam.position.y,top-4.52,top-.22);cam.lookAt(focusP)
  }
 }
 gearFrame76(dt);drawSight();
 if(gear.viewGun)gear.viewGun.visible=false;
 if(first&&isGun(gear.tool)&&!gear.scoped&&!fallen)gear.viewGun=viewWeapon(scene,cam,gear.objects[gear.tool],activeProfile.avatar,gear.shot);
 if(now-lastRadar>95){
  drawRadar();
  if(!challenges.solo){if(!driving&&!elevated76())hallPrompt();mobilityHud()}
  lastRadar=now
 }
 if(elevated76())for(const id of ['hallDoor','sit','mobility','challenge'])$(id).hidden=true;
 const status=gear.flight?(gear.anchor?'蛛丝摆荡':gear.tool==='jet'?'喷气飞行':'滑翔下降'):gear.roof?'屋顶':shore74.wet?waterLabel74():driving?carProfile(driving).name+' · '+(speed<-.02?'倒车 ':'')+(Math.abs(speed)*3.6).toFixed(1)+' km/h':resting?(hall?.dining?'就餐区 · R 起身':'休息中 · R 起身'):(riding?(pedalling?'共享自行车':'共享电动车'):sprint?'跑步':'步行')+'  ·  '+(Math.abs(speed)*3.6).toFixed(1)+' km/h';
 const label=fallen?(fallen.t<1.55?'被车辆撞倒':'正在起身'):obstacle?'前方受阻，请转向':place;
 if($('velocity').textContent!==status)$('velocity').textContent=status;
 if($('where').textContent!==label)$('where').textContent=label;
 renderDay();if(gear.tool==='camera')gear.camera.frame()
}
// Both map views use east/north coordinates in metres. Keep the displayed radar
// centre, since the avatar can move between two refreshes of the mini map.
let radarX=0,radarY=0,noticeTimer;
const atlas=$('atlas');
function resetMotion(){
 resetAction();
 keys={};speed=0;obstacle=false;drag=null;stick={x:0,y:0};$('knob').style.transform='none';
}
function announce(text){
 clearTimeout(noticeTimer);
 $('mapNotice').textContent=text;$('mapNotice').hidden=false;
 noticeTimer=setTimeout(()=>$('mapNotice').hidden=true,2100)
}
function openAtlas(){
 if(atlas.open)return;
 combatMouse.pause();
 watchdog.arm('地图打开',()=>{if(atlas.open)atlas.close()});
 if(!navMap)makeMap();
 resetMotion();$('find').blur();$('res').replaceChildren();$('mapNotice').hidden=true;
 $('mapHint').textContent=playing?'点击地图或地名即传送，橙点为当前位置。':'点击地图或地名，直接进入校园。';
 $('you').hidden=!playing;
 $('you').style.left=(50+px/24)+'%';$('you').style.top=(50-py/24)+'%';
 atlas.showModal();
 if(challenges.map($('sheet')))$('mapHint').textContent='点击字母部署 · 橙色待夺回，青色已夺回 · 每章夺回一个新据点';
 arrangeLabels()
}
function arrival(text){
 if(atlas.open)atlas.close();
 resetMotion();last=performance.now();lastRadar=-100;
 drawRadar();$('where').textContent=place;announce(text)
}
function choosePoint(x,y,face){
 if(challenges.solo){challenges.solo.mark(x,y);return}
 // Alpha is zero beyond the campus, including the transparent margin of the atlas.
 let i=Math.floor(2432+x*2),j=Math.floor(2432-y*2);
 if(i<0||i>=4864||j<0||j>=4864||!(navAlpha87[(j*4864+i)>>>3]&(1<<(i&7)))){
  const msg='校界外无法传送，请点击校内区域';
  if(atlas.open)$('mapHint').textContent=msg;else announce(msg);
  return
 }
 let dest=landing(x,y);
 if(!dest){
  const msg='附近没有可通行的落点，请换个位置';
  if(atlas.open)$('mapHint').textContent=msg;else announce(msg);
  return
 }
 if(!playing)enter();else guardTravel();
 const [u,v]=dest,shifted=Math.hypot(x-u,y-v)>1;
 applyLanding(u,v,face?Math.atan2(face.x-u,face.y-v):shifted?Math.atan2(x-u,y-v):yaw);
 let near=null,best=130;
 for(let d of db){
  if(d[0].startsWith('附属用房'))continue;
  let dist=Math.hypot(d[1]-u,d[2]-v);
  if(dist<best){best=dist;near=d[0]}
 }
 place=face?.name?face.name+' · '+face.id+' 据点':near?near+'附近':'花江校区';
 for(let b of $('nav').children)b.classList.remove('on');
 arrival(face?.name?'已部署至'+face.name:shifted?'已移至附近可通行的位置':'已传送至所选位置')
}
function mapClick(e){
 const c=e.currentTarget,rect=c.getBoundingClientRect();
 const du=(e.clientX-rect.left-c.clientLeft)/c.clientWidth-.5;
 const dv=.5-(e.clientY-rect.top-c.clientTop)/c.clientHeight;
 if(c===$('radar'))choosePoint(radarX+du*325,radarY+dv*325);
 else if(challenges.solo){const p=challenges.solo.point(du,dv);challenges.solo.mark(p.x,p.y)}
 else choosePoint(du*2400,dv*2400)
}
function arrangeLabels(...args){return arrangeLabelsImpl({atlas,$,playing},...args)}
function setupMap(){
 addEventListener('resize',arrangeLabels);
 $('mapTop').onclick=$('mapButton').onclick=openAtlas;
 $('mapClose').onclick=()=>atlas.close();
 atlas.addEventListener('close',()=>{if(!atlas.open)$('frontFlags')?.remove();last=performance.now()});
 atlas.onclick=e=>{
  if(e.target!==atlas)return;
  const b=atlas.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)atlas.close()
 };
 $('radar').onclick=$('mapImage').onclick=mapClick;
 for(const n of ['图书馆','中央食堂','紫荆花大道','南门','花江桥','花江慧谷','北门','主席台','红亮','文科楼','信通楼','东门花园','润苑','彩虹大道','正德广场','思进湖','迎宾桥','花江智慧谷','思齐湖','花江步道','相思湖','西门','科技楼','思援湖运动区','思援湖','行政楼','思贤湖','球类馆','国际学院','师生情广场','工程实训中心']){
  const d=lookup(n);if(!d)continue;
  const b=document.createElement('button');b.textContent=n;b.title='传送至'+n;
  if(['相思湖','思援湖运动区','思援湖','行政楼','思贤湖','球类馆','师生情广场','工程实训中心'].includes(n))b.className='minor';
  b.style.left=(50+d[1]/24)+'%';b.style.top=(50-d[2]/24)+'%';
  b.onclick=()=>{if(!playing)enter();if(travel(n)!==false)arrival('已传送至'+n+'附近');else $('mapHint').textContent='请在附近选取其他位置'};
  $('sheet').append(b)
 }
}

function setupPlay(){
 function blockPlayInput(e){
  if(!(combatMouse?.paused||challenges.filming))return;
  if(e.target.closest?.('#action,#run,#ride,#bike,#switch,#challenge,#joy,#mobility')){
   e.stopImmediatePropagation();e.preventDefault()
  }
 }
 for(const event of ['click','pointerdown'])window.addEventListener(event,blockPlayInput,true);
 setupMap();
 prepareMounts();
 $('enter').onclick=enter;$('exit').onclick=leave;$('ride').onclick=interactVehicle;$('bike').onclick=()=>toggleVehicle(true);$('switch').onclick=view;
 $('action').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);keys.touchAction=true;performAction()};
 $('action').onlostpointercapture=()=>keys.touchAction=false;
 $('run').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);if(riding)keys.touchBrake=true;else run=!run;refreshHud()};
 $('run').onlostpointercapture=()=>keys.touchBrake=false;
 addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.code==='KeyM'){
   if(!e.repeat){if(atlas.open)atlas.close();else openAtlas()}
   e.preventDefault();return
  }
  if(atlas.open)return;
  if(!playing){if(e.code==='KeyG')enter();return}
  if(['Space','KeyF','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyE','KeyV'].includes(e.code))e.preventDefault();
  keys[e.code]=true;if(e.repeat)return;
  if(e.code==='KeyR')toggleRest();if(e.code==='Space')performAction();
  if(e.code==='KeyH')driveBus();if(e.code==='KeyJ')challenge();if(e.code==='KeyF')interactVehicle();if(e.code==='KeyE')ride();if(e.code==='KeyB')toggleVehicle(true);if(e.code==='KeyV')view();if(e.code==='Escape')leave();
 });
 addEventListener('keyup',e=>keys[e.code]=false);
 addEventListener('blur',()=>{walkingInput=null;keys={};speed=0;drag=null;stick={x:0,y:0}});
 const area=r.domElement;
 area.addEventListener('pointerdown',e=>{if(playing){drag=[e.clientX,e.clientY,e.pointerId];area.setPointerCapture(e.pointerId)}});
 area.addEventListener('pointermove',e=>{if(!playing||!drag||e.pointerId!==drag[2])return;
  changeLook(e.clientX-drag[0],e.clientY-drag[1]);
  drag=[e.clientX,e.clientY,e.pointerId]
 });
 area.addEventListener('lostpointercapture',()=>drag=null);
 area.addEventListener('wheel',e=>{if(challenges.solo&&kit76.scoped&&!combatMouse.paused&&!atlas.open){
  e.preventDefault();challenges.solo.cycleLens(-Math.sign(e.deltaY),false);return
 }if(kit76.tool==='camera'){kit76.camera.scroll(e.deltaY);return}if(playing)dist=clamp(dist+e.deltaY*.004,2.5,8.2)});
 function joy(e){
  let b=$('joy').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1,d=Math.max(1,Math.hypot(x,y));
  stick={x:Math.abs(x)<.15?0:x/d,y:Math.abs(y)<.15?0:y/d};
  $('knob').style.transform='translate('+x/d*36+'px,'+y/d*36+'px)'
 }
 $('joy').onpointerdown=e=>{$('joy').setPointerCapture(e.pointerId);joy(e)};
 $('joy').onpointermove=e=>{if($('joy').hasPointerCapture(e.pointerId))joy(e)};
 $('joy').onlostpointercapture=()=>{stick={x:0,y:0};$('knob').style.transform='none'};
 window.walkCheck=()=>({riders:transit.riders.length,visibleRiders:transit.riders.filter(a=>a.root.visible).length,playing,riding,driving:driving?.id??null,first,px,py,speed,yaw,place,air,lift,tilt:pivotRig.rotation.x,shuttle:aboard?.id,requested:requestStop,race:race?.name,gate:race?.next})
}

// Only record reversible actions. The watchdog does not rewind saves or reload the map.
const watchdog=createWatchdog({
 ready:()=>window.__campusReady&&window.__warmReady,
 recovered(label){
  resetMotion();last=performance.now();dirty=true;
  if(playing)refreshHud();
  announce('检测到长时间卡顿，已撤回'+label);
 }
});
function guardTravel(){
 const walk=playing,x=px,y=py,a=yaw,f=first,t=pitch,o=orbit,name=place,old=active;
 const eye=cam.position.clone(),target=controls.target.clone();
 watchdog.arm(walk?'位置切换':'场景切换',()=>{
  if(atlas.open)atlas.close();
  if(walk){
   if(!playing)enter();
   locate(x,y,a);place=name;$('where').textContent=name;
   first=f;pitch=t;orbit=o;drawRadar()
  }else{
   if(playing)leave();
   flying=null;active=old;cam.position.copy(eye);controls.target.copy(target);controls.update()
  }
  for(const b of $('nav').children)b.classList.toggle('on',b.innerText===(walk?name:old))
 })
}
function frame(){
 watchdog.frame();
 if(!$('profileSetup').hidden){countView(true);requestAnimationFrame(frame);return}
 if(!playing)letter100.tick(0);else if(atlas.open||kit76.open)letter100.hide();
 soundFrame78();
 if(document.hidden||atlas.open||kit76.open||$('modeMenu').open||combatMouse?.paused||kit76.camera?.browsing){countView(true);requestAnimationFrame(frame);return}
 if(playing){requestAnimationFrame(frame);tick();return}
 if(flying){let a=Math.min(1,(performance.now()-flying.start)/flying.duration);a=a*a*(3-2*a);cam.position.lerpVectors(flying.from,flying.to,a);controls.target.lerpVectors(flying.origin,flying.target,a);if(a>=1)flying=null;dirty=true}
 controls.update();
 if(cam.position.y<.9){cam.position.y=.9;cam.lookAt(controls.target);dirty=true}
 const idleStep=hardwareProfile.tier===0?60:hardwareProfile.tier===2?34:45;
 if(study.enabled&&(controls.getDistance()<980||climate.cycle)&&performance.now()-life.last>idleStep)dirty=true;
 if(dirty){cam.near=indoor?.03:Math.max(.07,controls.getDistance()*.009);cam.updateProjectionMatrix();renderDay();updatePins();dirty=false}
 requestAnimationFrame(frame)
}
function btn(t,cb,el){let b=document.createElement('button');b.innerText=t;b.onclick=cb;el.append(b)}
function query(){let q=$('find').value.trim().toLowerCase();$('res').innerHTML='';if(!q)return;
 const nums=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九'];
 if(q==='小食堂')q='馨园';let alias=q.replace(/^(?:第)?(\d+)(?:教|教学楼)$/,(s,n)=>'第'+(nums[+n]||n)+'教学楼');
 if(q==='图书馆一层'||q==='图书馆1楼')alias='图书馆一楼';
 alias=alias.replace('思源湖','思援湖');if(q.includes('紫荆'))alias='紫荆路';
 if(/^[abcdf]区?$/.test(q))alias=q[0].toUpperCase()+'区宿舍';
 if(q==='通信楼'||q==='通讯楼')alias='信通楼';
 if(['操场','操场主席台','体育场','运动场'].includes(q))alias='主席台';
 const match=db.filter(d=>name33(d).toLowerCase().includes(q)||d[0].toLowerCase().includes(q)||d[0].includes(alias)||d[0].includes(q.replace(/^(\d+)$/,'$1号学生公寓'))).slice(0,35);
 for(let d of match)btn(name33(d),()=>go(d[0]),$('res'));if(!match.length)$('res').innerText='没有找到该名称'}
async function loadingPhase(text){
 $('loading').textContent=text;
 await new Promise(ok=>setTimeout(ok,16))
}
async function start(){
 scene=new T.Scene();cam=new T.PerspectiveCamera(37,1,1,11000);
 r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false,desynchronized:true,stencil:false});r.setPixelRatio(Math.min(devicePixelRatio,1.8));document.body.appendChild(r.domElement);
 hardwareProfile=detectHardware(r);updateSize();window.hardwareCheck=hardwareSummary;
 if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
  screenVisible86=entry.isIntersecting;
  if(screenVisible86)dirty=true
 }).observe(r.domElement);
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
 controls=new OrbitControls(cam,r.domElement);controls.maxPolarAngle=1.696;controls.screenSpacePanning=false;controls.zoomToCursor=true;
 controls.addEventListener('start',()=>{flying=null});controls.addEventListener('change',()=>dirty=true);
 updateSize();addEventListener('resize',updateSize);
 scene.add(new T.HemisphereLight(0xe4f4ff,0xe2dbcb,1.79));
 light=new T.DirectionalLight(0xfff1d9,2.51);light.castShadow=true;light.shadow.mapSize.set(hardwareProfile.tier===0?512:1024,hardwareProfile.tier===0?512:1024);scene.add(light,light.target);addSky();
 $('loading').textContent='正在载入花江校区-3D版…';
 makeAvatar();characterCards();
 addEventListener('huajiang:profile',e=>{
  applyAvatarProfile(e.detail||readProfile());last=life.last=performance.now();dirty=true
 });
 addEventListener('huajiang:selecting',()=>{
  combatMouse?.pause();
  keys={};stick.x=stick.y=0;drag=walkingInput=null;stopLoop78(true)
 });
 const finishes=loadFinishes();await new Promise(ok=>setTimeout(ok,60));world=await decode();
 cut89(world);rebuildStreets33();world.traverse(o=>{o.updateMatrix();o.matrixAutoUpdate=false});await loadingPhase('正在布置校园道路和植被…');scene.add(world,plants);objects['行道树 · 湖岸 · 山林']=plants;landscape();
 setupPlay();
 const quick=['全校','十一教俯视','图书馆','紫荆路','中央食堂','北门后街','南门'];
 for(const n of quick)btn(n,()=>go(n),$('nav'));
 const other=document.createElement('optgroup');
 other.label='更多校园地点';
 const existing=new Set([...quick,...Array.from($('extras').options,o=>o.value)]);
 for(const n of ['十一教弧廊',...presets]){
  if(existing.has(n))continue;
  other.append(new Option(n,n));existing.add(n)
 }
 $('extras').append(other);
 $('extras').onchange=e=>{const v=e.target.value;e.target.selectedIndex=0;if(v.startsWith('lib'))$(v).click();else if(v)go(v)};
 for(let n of ['图书馆','主席台','花江智慧谷','南门','思进湖','思援湖','思齐湖','思援湖运动区','花江桥','润苑','科技楼','思贤湖','正德广场'])pin(n);
 pin('中央食堂');pin('信通楼');pin('红亮','红亮学生活动中心');pin('紫荆路');pin('花江慧谷');pin('文科楼');
 $('find').oninput=query;$('find').onfocus=query;
 $('find').onkeydown=e=>{if(e.key=='Enter')$('res').firstElementChild?.click();if(e.key=='Escape')$('find').blur()};
 document.addEventListener('pointerdown',e=>{if(!$('search').contains(e.target))$('res').innerHTML=''});
 $('trees').onclick=()=>{if(indoor)return;let obj=objects['行道树 · 湖岸 · 山林'];obj.visible=!obj.visible;for(const o of world.children)if(/^紫荆 · /.test(o.name))o.visible=obj.visible;$('trees').classList.toggle('on',obj.visible);r.shadowMap.needsUpdate=true;dirty=true};
 $('labels').onclick=()=>{showPins=!showPins;$('labels').classList.toggle('on',showPins);dirty=true};
 $('about').onclick=()=>{$('detail').hidden=true;$('tips').hidden=!$('tips').hidden};
 function pivot(az,angle,factor=1){let t=controls.target.clone();fly(t,new V().setFromSphericalCoords(controls.getDistance()*factor,angle,az).add(t),380)}
 $('over').onclick=()=>pivot(0,.001);$('comp').onclick=()=>pivot(0,controls.getPolarAngle());
 for(let [n,f] of [['plus',.68],['minus',1.47]])$(n).onclick=()=>pivot(controls.getAzimuthalAngle(),controls.getPolarAngle(),f);
 // The exterior roofs, street pavilions and galleries are separate meshes.
 // Pick them as part of their wing without changing the collision registry.
 const wingDetails=new Map();
 for(const o of world.children){
  if(!o.isMesh||!o.name.startsWith('十一教 '))continue;
  const match=o.name.match(/^十一教 (?:· )?([ABC])(?:翼| · )/);
  wingDetails.set(o,'第十一教学楼'+(match?.[1]||'B'))
 }
 let down=null;
 r.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
 r.domElement.addEventListener('pointerup',e=>{if(playing||indoor||e.button!==0||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
 let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam);
 const hit=ray.intersectObjects([...clickable,...wingDetails.keys()],false)[0];
 const d=hit?lookup(wingDetails.get(hit.object)||hit.object.name):null;
 select(d);note(d);$('tips').hidden=true});
 window.navigateTo=go;window.renderCheck=()=>({rootReport,models:world.children.length,playing,draws:r.info.render.calls,triangles:r.info.render.triangles,active});
 await finishes;await loadingPhase('正在准备校园光影…');await initStudy();
 build89();prepareSchoolStructures();
 await loadingPhase('正在准备建筑材质…');finishPBR();applySnow();go('十一教俯视',true);$('detail').hidden=true;
 await loadingPhase('正在准备航拍和漫游画面…');
 await e25EnableVisuals();
 window.__campusReady=true;window.dispatchEvent(new Event('campus-ready'));frame();$('loading').remove()
}
// 场地坐标、球门和网高直接来自渲染模型。一个活动球，独立于车辆和地图的输入状态。
const play32={fields:[],balls:{},court:null,ball:null,scores:{basket:0,soccer:0,volley:0},
 timer:0,charge:null,action:0,mode:'held',spin:0,vel:new V(),note:'',notice:0};
function field32(type,center,x,z,W,L,targets){
 if(!targets.length)return;
 const sport=/basket|half/.test(type)?'basket':type==='volley'?'volley':'soccer';
 play32.fields.push({type,sport,center,x,z,W,L,targets});
}
function makeBall32(...args){return makeBall32Impl({scene},...args)}
const ballNames99={basket:'篮球',soccer:'足球',volley:'排球'};
function chooseCourt99(start){
 const s=play32,c=s.invite;
 if(!c&&!s.court)return;
 if(!start){
  const skipped=c||s.court;end32();s.skipped=skipped;return
 }
 if(!c||!allowed32()||atlas.open||kit76.open||!inField32(c,px,py))return;
 s.invite=null;s.showInvite(false);
 s.court=c;s.ball=s.balls[c.sport]??=makeBall32(c.sport);
 s.ui.hidden=false;s.ui.dataset.kind=c.sport;hold32();
 $('hit32').textContent={basket:'投篮 Q',soccer:'射门 Q',volley:'发球 Q'}[c.sport]
}
function setupPlay32(){
 const ui=document.createElement('div');ui.id='sports32';ui.hidden=true;
 ui.innerHTML='<div class="ballInfo"><strong></strong><span aria-live="polite"></span></div><div class="ballControls"><button id="aim32">对准 G</button><button id="hit32"></button><button id="recall32">取球 X</button></div><div class="ballMeter"><i></i></div>';
 document.body.appendChild(ui);
 const s=play32;s.ui=ui;s.label=ui.querySelector('strong');s.tip=ui.querySelector('span');s.meter=ui.querySelector('i');
 $('aim32').onclick=aim32;$('recall32').onclick=()=>hold32();
 const ask=s.ask=document.createElement('div');
 ask.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap';
 ask.innerHTML='<strong></strong><button type="button" style="background:#9ae9ce;color:#12382d">开始 Y</button><button type="button">暂不 Esc</button>';
 ui.append(ask);ask.hidden=true;
 const controls=[...ui.children].slice(0,3);
 s.showInvite=on=>{
  for(const el of controls)el.style.display=on?'none':'';
  ask.style.display=on?'flex':'none';ask.hidden=!on
 };
 s.showInvite(false);
 ask.children[1].onclick=()=>chooseCourt99(true);
 ask.children[2].onclick=()=>chooseCourt99(false);
 const stop=document.createElement('button');stop.textContent='退出 Esc';stop.onclick=()=>chooseCourt99(false);
 ui.querySelector('.ballControls').append(stop);
 window.addEventListener('keydown',e=>{
  if(!playing||atlas.open||kit76.open||!s.invite&&!s.court||e.ctrlKey||e.metaKey||e.altKey||
    e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  const yes=s.invite&&(e.code==='KeyY'||e.code==='Enter'&&!e.target.closest?.('button'));
  if(!yes&&e.code!=='Escape')return;
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)chooseCourt99(!!yes)
 },true);
 const btn=$('hit32');
 btn.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();btn.setPointerCapture(e.pointerId);press32()};
 btn.onpointerup=e=>{e.preventDefault();release32()};
 btn.onpointercancel=()=>s.charge=null;
 window.addEventListener('blur',()=>s.charge=null);
 window.addEventListener('keydown',e=>{
  if(!playing||!s.court||atlas.open||e.repeat||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(e.code==='KeyG')aim32();
  if(e.code==='KeyX')hold32();
  if(e.code==='KeyQ')press32()
 });
 window.addEventListener('keyup',e=>{if(e.code==='KeyQ')release32()});
}
function end32(){
 const s=play32;
 s.invite=s.skipped=null;if(s.ui){s.ui.hidden=true;s.showInvite(false)}
 if(s.ball)s.ball.visible=false;
 s.ball=s.court=s.charge=null;s.action=0;s.note='';s.mode='held'
}
function hold32(note=''){
 const s=play32;if(!s.court)return;
 s.mode='held';s.vel.set(0,0,0);s.charge=null;s.action=0;s.timer=0;s.volleyBuffer=0;
 s.note=note;s.notice=note?1.65:0;s.combo=0;s.ball.visible=true
}
function focus32(){
 const c=play32.court,dir=new V(Math.sin(yaw+orbit),0,-Math.cos(yaw+orbit));
 const playerP=new V(px,c.center.y,-py);
 if(c.sport==='volley'){
  const end=playerP.sub(c.center).dot(c.z)<0?1:-1;
  return {end,pos:c.center.clone().addScaledVector(c.z,end*c.L*.32)}
 }
 let target,best=-Infinity;
 for(const t of c.targets){
  const d=t.pos.clone().sub(playerP);d.y=0;
  const rating=d.normalize().dot(dir);
  if(rating>best){best=rating;target=t}
 }
 return target
}
function aim32(){
 const s=play32;if(!s.court||atlas.open)return;
 const p=focus32().pos;
 yaw=bodyHeading=Math.atan2(p.x-px,-p.z-py);orbit=0;walkingInput=null;
 pitch=s.court.sport==='soccer'?.055:first?-.18:-.09;
 s.note='已对准 · 轻按出手';s.notice=1.1
}
function press32(){
 const s=play32;if(!s.court||s.charge!==null||atlas.open)return;
 if(s.mode==='return'){s.volleyBuffer=.28;receive32();return}
 if(s.mode!=='held')return;
 s.charge=performance.now()
}
function charge32(){
 const s=play32;if(s.charge===null)return 0;
 return clamp((performance.now()-s.charge-180)/850,0,1)
}
function release32(){
 const s=play32;if(s.charge===null)return;
 const power=charge32();s.charge=null;
 if(!s.court||!playing||s.mode!=='held'||atlas.open||!allowed32())return;
 launch32(power>0?.75+power*.5:1)
}
function allowed32(){return !challenges.solo&&kit76.tool!=='camera'&&!shore74.wet&&!shore74.cast&&!elevated76()&&playing&&!driving&&!riding&&!aboard&&!hall&&!linkFloor&&!fallen&&!resting&&!race}
function inField32(c,x,y,margin=0){
 const a=x-c.center.x,b=-y-c.center.z;
 return Math.abs(a*c.x.x+b*c.x.z)<=c.W*.5+margin&&Math.abs(a*c.z.x+b*c.z.z)<=c.L*.5+margin
}
function readyPos32(){
 const c=play32.court,k=c.sport,a=bodyHeading??yaw,d=k==='soccer'?.44:.37;
 const h=k==='soccer'?.113:k==='basket'?1.04:1.02;
 return new V(px+Math.sin(a)*d,ground+h+(k==='soccer'?0:air),-py-Math.cos(a)*d)
}

// A bounded bell-shaped error keeps most releases near the intended line.
function scatter99(){return (Math.random()+Math.random()+Math.random()+Math.random()-2)*.5}
function launch32(power,returning=false){
 const s=play32,c=s.court,t=focus32(),k=c.sport;
 const from=returning?s.ball.position.clone():readyPos32();
 const dest=t.pos.clone();
 if(k==='soccer')dest.y+=1.17;
 if(k==='volley')dest.y+=.14;
 if(!returning&&k==='basket')from.y+=.35;
 const dx=dest.x-from.x,dz=dest.z-from.z,D=Math.max(.3,Math.hypot(dx,dz));
 const aim=Math.atan2(dx,-dz),facing=yaw+orbit;
 const corrected=returning||Math.abs(angleDelta(aim-facing))<.17;
 const effort=Math.abs(power-1),moving=Math.min(1,Math.abs(speed)/5);
 const error=(k==='basket'?.026:k==='soccer'?.075:.105)*(1+.95*moving+effort*2);
 const heading=(corrected?aim:facing)+scatter99()*error;
 if(k==='soccer')dest.y=clamp(dest.y+scatter99()*.98,c.center.y+.22,c.center.y+2.32);
 s.rollAxis=new V(-Math.cos(heading),0,-Math.sin(heading));
 // 以预计落点求初速度。排球在本侧靠网时给出上手托球的出手高度。
 if(k==='volley'&&!returning)from.y=Math.max(from.y,c.center.y+1.43);
 const time=k==='basket'?1.09+D*.035:k==='soccer'?Math.max(.64,D/19+.23):1.48+D*.025;
 const v=Math.min(k==='soccer'?32:k==='basket'?13:16,D/time*power*
  (1+scatter99()*(k==='basket'?.034:.085)*(1+moving)));
 s.curve=k==='soccer'?scatter99()*1.7:0;
 s.vel.set(Math.sin(heading)*v,(dest.y-from.y)/time+4.905*time,-Math.cos(heading)*v);
 s.ball.position.copy(from);
 s.mode='flight';s.timer=0;s.action=.5;s.power=power;s.end=t.end;s.distance=D;
 s.target=t;s.note='';s.notice=0;
 s.origin=from.clone();s.lastHit=0;s.defended=0
}
function message32(text,t=1.55){
 const s=play32;s.note=text;s.notice=t
}
function finish32(text){
 const s=play32;s.mode='dead';s.timer=0;
 message32(text,1.8);s.charge=null;
}
function receive32(){
 const s=play32;
 const p=s.ball.position,h=p.y-ground;
 if(Math.hypot(p.x-px,p.z+py)>1.85||h>2.65+air||h<.26){
  message32('靠近来球再按 Q',.55);return
 }
 s.volleyBuffer=0;s.combo++;s.scores.volley++;letter100.unlock(3);launch32(1,true);message32('连续回球 × '+s.combo,.9)
}
function volley32(prev){
 const s=play32,c=s.court,p=s.ball.position,v=s.vel,r=s.ball.userData.radius;
 const a=p.clone().sub(c.center),z=a.dot(c.z),x=a.dot(c.x),h=a.y,net=c.targets[0];
 const before=prev.clone().sub(c.center).dot(c.z);
 if(before*z<=0&&Math.abs(x)<=net.width/2+r&&h<net.height+r&&h>net.height-1-r){
  p.copy(prev);v.addScaledVector(c.z,-1.32*v.dot(c.z));v.y*=.34;finish32('触网 · 再试一次');return
 }
 // 单人练习时，对侧在落地前把界内球垫回玩家起球一侧。
 if(s.mode==='flight'&&z*s.end>1.4&&h<=1.95&&v.y<0&&Math.abs(x)<=c.W*.41&&Math.abs(z)<c.L*.43){
  // A deep or off-centre shot is harder for the opponent to return.
  if(!s.defended){
   const reach=Math.min(1,Math.abs(x)/(.41*c.W));
   s.defended=Math.random()<.93-.39*reach-.08*Math.min(s.combo,3)?1:-1
  }
  if(s.defended<0&&h>r+.002)return;
  if(s.defended>0){
  const home=s.origin.clone().addScaledVector(c.x,scatter99()*3.1).addScaledVector(c.z,scatter99()*1.72);
  const side=home.clone().sub(c.center).dot(c.x);
  home.addScaledVector(c.x,clamp(side,-c.W*.39,c.W*.39)-side);
  home.y=c.center.y+.75;
  const t=1.5+Math.random()*.35;
  s.vel.copy(home).sub(p).multiplyScalar(1/t);s.vel.y+=4.905*t;
  s.mode='return';s.timer=0;message32('准备接球 · 来球时按 Q',2);return
  }
 }
 if(h<=r+.002&&v.y<0){
  if(s.mode==='flight'&&z*s.end>0&&Math.abs(x)<=c.W*.41&&Math.abs(z)<c.L*.43){
   s.scores.volley++;letter100.unlock(3);finish32('落在对场 · 得分')
  }else finish32(s.mode==='return'?'本次连续回球 '+s.combo+' 次':'球未落入对场')
 }
}
function stepBall32(dt){
 const s=play32,c=s.court,p=s.ball.position,v=s.vel,r=s.ball.userData.radius;
 const prev=p.clone();s.timer+=dt;
 if(c.sport==='soccer'&&p.y>c.center.y+r+.03&&s.mode==='flight'){
  v.addScaledVector(s.rollAxis,dt*s.curve*Math.min(1,Math.hypot(v.x,v.z)/13))
 }
 p.addScaledVector(v,dt);p.y-=4.905*dt*dt;v.y-=9.81*dt;
 if(s.mode!=='dead'){
  if(c.sport==='volley'){
   volley32(prev);
   if(s.mode==='return'&&s.volleyBuffer>0){
    s.volleyBuffer-=dt;
    if(p.y-ground<2.6+air&&v.y<0&&Math.hypot(p.x-px,p.z+py)<1.85)receive32()
   }
  }
  else for(const t of c.targets){
   const q=p.clone().sub(t.pos),z=q.dot(c.z)*t.end,w=q.dot(c.x),old=prev.clone().sub(t.pos);
   if(c.sport==='basket'){
    const dist=Math.hypot(z,w);
    if(old.y>=0&&q.y<0&&dist<.235-r&&v.y<0){
     const points=s.distance>6.75?3:2;s.scores.basket+=points;letter100.unlock(3);
     p.x=t.pos.x;p.z=t.pos.z;v.x*=.17;v.z*=.17;v.y*=.54;
     finish32('空心入篮  +'+points);break
    }
    if(Math.abs(q.y)<r+.013&&dist>.229-r-.013&&dist<.229+r+.013){
     const normal=new V(q.x*(1-.229/dist),q.y,q.z*(1-.229/dist));
     const len=normal.length();normal.normalize();
     if(len<r+.013&&v.dot(normal)<0){v.addScaledVector(normal,-1.62*v.dot(normal));p.addScaledVector(normal,r+.013-len)}
    }
    if(z>.345-r&&old.dot(c.z)*t.end<=.345-r&&Math.abs(w)<.91&&q.y>-.11&&q.y<1.02){
     v.addScaledVector(c.z,-1.65*v.dot(c.z));p.copy(prev)
    }
   }else{
    const a=t.width*.5,post=Math.abs(Math.abs(w)-a)<r+.045&&q.y<t.height+.1;
    const bar=Math.abs(q.y-t.height)<r+.05&&Math.abs(w)<a+.1;
    if((post||bar)&&Math.abs(z)<r+.05&&v.dot(c.z)*t.end>0){
     v.addScaledVector(c.z,-1.75*v.dot(c.z));p.copy(prev);message32('击中门框');continue
    }
    if(old.dot(c.z)*t.end<r&&z>=r&&Math.abs(w)<a-r&&q.y<t.height-r&&q.y>0){
     s.scores.soccer++;letter100.unlock(3);v.multiplyScalar(.12);finish32('进球！  +1');break
    }
   }
  }
 }
 if(p.y<=c.center.y+r){
  p.y=c.center.y+r;
  const rebound=c.sport==='basket'?.77:c.sport==='volley'?.61:.52;
  const hit=Math.abs(v.y);
  v.y=hit*rebound;
  if(hit>1.4){v.x*=.86;v.z*=.86}
  if(v.y<.42)v.y=0;
  const friction=Math.exp(-dt*(v.y===0?(c.sport==='soccer'?1.12:1.85):.35));v.x*=friction;v.z*=friction;
  if(s.mode==='flight'&&v.lengthSq()<.08&&s.timer>.7)finish32('取回球再试')
 }
 if(s.mode!=='dead'&&(!inField32(c,p.x,-p.z,1.4)||s.timer>5)){
  v.multiplyScalar(.12);finish32('出界')
 }
 s.ball.rotateOnWorldAxis(s.rollAxis,Math.hypot(v.x,v.z)*dt/r*
  (c.sport==='basket'&&p.y>c.center.y+r+.02?-.32:.75));
 if(s.mode==='dead'&&s.timer>1.36)hold32()
}

function updatePlay32(dt){
 const s=play32;
 if(!allowed32()){if(s.court||s.invite)end32();return}
 if(s.court&&!inField32(s.court,px,py,.82))end32();
 if(!s.court){
  if(s.skipped&&!inField32(s.skipped,px,py,.82))s.skipped=null;
  const c=s.fields.find(f=>Math.abs(f.center.y-ground)<.45&&inField32(f,px,py));
  if(!c||c===s.skipped){
   if(s.invite){s.invite=null;s.ui.hidden=true;s.showInvite(false)}
   return
  }
  if(s.invite!==c){
   s.invite=c;s.ask.firstElementChild.textContent='开始'+ballNames99[c.sport]+'练习吗？';
   s.ui.hidden=false;s.showInvite(true)
  }
  return
 }
 const c=s.court,k=c.sport;
 s.notice=Math.max(0,s.notice-dt);s.action=Math.max(0,s.action-dt);
 if(s.mode==='held'){
  s.ball.position.copy(readyPos32());
  if(k==='basket'&&s.charge===null){
   s.ball.position.x+=.237*Math.cos(bodyHeading);s.ball.position.z+=.237*Math.sin(bodyHeading)
  }
  if(k==='basket'&&s.charge===null&&Math.abs(speed)>.16){
   s.spin+=dt*(5+Math.abs(speed)*1.1);
   s.ball.position.y-=.88*(1-Math.abs(Math.cos(s.spin)));

  }
  if(k==='soccer'){
   const angle=bodyHeading??yaw;
   s.spin+=dt*Math.abs(speed)*2.2;
   s.ball.position.addScaledVector(new V(Math.sin(angle),0,-Math.cos(angle)),Math.min(.32,Math.abs(speed)*.08)*(.5-.5*Math.cos(s.spin)));
   s.ball.rotateOnWorldAxis(new V(-Math.cos(angle),0,-Math.sin(angle)),dt*speed/.11)
  }
  if(s.charge!==null&&k!=='soccer')s.ball.position.y+=.17*charge32()
 }else{
  const n=Math.max(1,Math.ceil(dt*120));
  for(let j=0;j<n&&s.mode!=='held';j++)stepBall32(dt/n);
  if(s.mode==='flight'&&s.timer>.5&&s.ball.position.y<c.center.y+.38&&
     Math.hypot(px-s.ball.position.x,py+s.ball.position.z)<.63)hold32()
 }
 const score={basket:'篮球',soccer:'足球',volley:'排球'}[k]+'  '+s.scores[k];
 if(s.label.textContent!==score)s.label.textContent=score;
 const prompt=s.notice?s.note:s.mode==='held'?'轻按标准力度 · 长按蓄力':s.mode==='return'?'按 Q 垫球':'球在场上';
 if(s.tip.textContent!==prompt)s.tip.textContent=prompt;
 if(k==='volley'){
  const text=s.mode==='return'?'接球 Q':'发球 Q';
  if($('hit32').textContent!==text)$('hit32').textContent=text
 }
 s.meter.style.transform='scaleX('+charge32()+')'
}
function obstacle32(x,y){
 const c=play32.court;if(!c)return false;
 const p=new V(x,c.center.y,-y);
 if(c.sport==='volley'){
  const d=p.sub(c.center);return Math.abs(d.dot(c.z))<.28&&Math.abs(d.dot(c.x))<c.targets[0].width/2+.2
 }
 for(const t of c.targets){
  const d=p.clone().sub(t.pos),u=d.dot(c.x),z=d.dot(c.z)*t.end;
  if(c.sport==='basket'&&Math.hypot(u,z-t.back)<.38)return true;
  if(c.sport==='soccer'&&Math.abs(Math.abs(u)-t.width/2)<.29&&Math.abs(z)<.28)return true
 }
 return false
}
function hand32(s,el,end){
 const a=play32;
 if(!a.court||previewPose||a.court.sport==='soccer'||!allowed32())return;
 if(a.action<=0&&a.mode!=='held')return;
 const volley=a.court.sport==='volley',hit=Math.sin(Math.PI*a.action*2);
 const lift=volley?.23*hit:.48*hit+.19*charge32();
 const y=volley?.38:.51;
 el.set(.216*s,.31+lift*.72,-.215);
 end.set(.132*s,y+lift,-.44+.21*lift);
 if(!volley&&a.charge===null&&a.mode==='held'){
  if(s>0){el.x=.32;end.set(.341,.56,-.326)}else{el.set(-.224,.20,.037);end.set(-.237,-.045,-.029)}
 }
}

// OpenStreetMap contributors · ODbL · generated by osm33.py

// Local axes and original foundation heights from the three classroom shells.
// East library forecourt 0.412 m, classroom apron 0.174 m above its datum.
const schoolApron68=.412,schoolDatum68=schoolApron68-.174;
const schoolPlots68=[
 [106.53,313.41,.7158,.6983,0],
 [73,273.6,.8289,.5594,2.90],
 [45.5,227.4,.8998,.4363,2.38]
];
function courtWeight66(x,y){
 if(x< -60||x>218||y<126||y>432)return 0;
 const smooth=T.MathUtils.smoothstep;
 let best=0;
 for(let i=0;i<3;i++){
  const p=schoolPlots68[i],a=x-p[0],b=y-p[1];
  const u=a*p[2]-b*p[3],v=a*p[3]+b*p[2];
  if(v< -64||v>69||u< -92||u>94)continue;
  // The inside courts overlap. Fade only outside the three building plots.
  const edge=smooth(u,-89,-55)*(1-smooth(u,57,91))*
    smooth(v,i===2?-61:-52,i===2?-22:-35)*
    (1-smooth(v,i===0?22:35,i===0?66:52));
  if(edge>best)best=edge;
  if(best>=1)break
 }
 return best
}
function contour(x,y){
 const w=courtWeight66(x,y);
 return w===1?schoolDatum68:mix(sourceContour33(x,y),schoolDatum68,w)
}
function plotAt68(x,y){
 for(const p of schoolPlots68){
  const a=x-p[0],b=y-p[1];
  if(Math.abs(a*p[2]-b*p[3])<45&&Math.abs(a*p[3]+b*p[2])<18)return p
 }
}
function repairClassrooms68(g,arr,region){
 const done=new Set();
 for(const n of g.nodes){
  if(n.mesh==null)continue;
  const inst=n.extensions?.EXT_mesh_gpu_instancing?.attributes;
  const detail=/^场景细节\.(041|042|089|19[0-9]|262|264|265|279|28[0-8]|30[3-6]|31[5-9]|320|375|376|38[3-8]|415)$/.test(n.name);
  const block=/第([四五六])教学楼/.exec(n.name);
  if(!inst&&!block&&!detail)continue;
  const id=inst?inst.TRANSLATION:g.meshes[n.mesh].primitives[0].attributes.POSITION;
  if(id==null||done.has(id))continue;
  done.add(id);
  const p=arr(id),fixed=block&&schoolPlots68['四五六'.indexOf(block[1])];
  for(let i=0;i<p.length;i+=3){
   const x=p[i],y=-p[i+2];
   if(x< -60||x>218||y<126||y>432)continue;
   const plot=fixed||plotAt68(x,y);
   if(plot&&(block||detail||p[i+1]>7))p[i+1]+=schoolDatum68-plot[4];
   else if(inst&&!/阔叶树样株|样丛|池杉|苏铁/.test(n.name)){
    const w=courtWeight66(x,y);
    if(w)p[i+1]+=w*(schoolDatum68-sourceContour33(x,y))
   }
  }
 }
 if(region)return;
 for(const q of navData.canopies){
  const w=courtWeight66(q[0],-q[2]);
  if(w)q[1]+=w*(schoolDatum68-sourceContour33(q[0],-q[2]))
 }
}

// The old entrance flights were baked into a campus-wide mesh with unequal
// drops. Remove only those six flights and use the actual navigation treads.
function resetSchoolSteps69(){
 const doors=entries.filter(d=>/^第[四五六]教学楼$/.test(d.row[0]));
 const old=objects['场景细节.304'];
 if(!old||doors.length!==6)return;
 const g=old.geometry,idx=g.index.array,p=g.attributes.position,c=g.attributes.color;
 const keep=new idx.constructor(idx.length);let count=0;
 for(let j=0;j<idx.length;j+=3){
  const i=idx[j],shade=c.array[i*c.itemSize],x=p.getX(i),y=-p.getZ(i);
  if((shade===147||shade===168)&&doors.some(d=>{
   if(Math.abs(d.x-x)>6||Math.abs(d.y-y)>6)return false;
   const [u,t]=relative(x,y,d.x,d.y,d.a);
   return Math.abs(u)<1.62&&t>1.05&&t<4.54
  }))continue;
  keep[count++]=i;keep[count++]=idx[j+1];keep[count++]=idx[j+2]
 }
 g.setIndex(new T.BufferAttribute(keep.slice(0,count),1));
 const stone=new T.MeshStandardMaterial({roughness:.92,metalness:0});
 const flights=new T.InstancedMesh(new T.BoxGeometry(),stone,doors.reduce((n,d)=>n+d.steps,0));
 const box=new T.Object3D();let k=0;
 for(const d of doors)for(let j=0;j<d.steps;j++){
  const height=d.level-j*d.rise,bottom=schoolApron68-.12;
  const [x,y]=fromSite(d.x,d.y,d.a,0,1.08+d.run*(j+.5));
  box.position.set(x,(height+bottom)/2,-y);
  box.scale.set(3.16,height-bottom,d.run);box.rotation.y=-d.a;
  box.updateMatrix();flights.setMatrixAt(k,box.matrix);
  flights.setColorAt(k++,new T.Color(j%2?0xa5a5a1:0xb5b3ab))
 }
 flights.name='四至六教 · 门前花岗岩踏步';flights.castShadow=flights.receiveShadow=true;
 flights.userData.solid33=true;world.add(flights);
 // The fifth building's west apron ends short of the raised sidewalk.
 // Carry the landing across that grass seam, with both ends seated in paving.
 const west=doors.find(d=>d.row[0]==='第五教学楼'&&d.x<50);
 if(west){
  const [x,y]=fromSite(west.x,west.y,west.a,0,5.34);
  const slab=new T.BoxGeometry(3.16,.16,1.56);
  slab.rotateY(-west.a).translate(x,schoolApron68+.003-.08,-y);
  const link=new T.Mesh(slab,new T.MeshStandardMaterial({color:0xbdbdb6,roughness:.94}));
  link.name='第五教学楼 · 西门接路铺装';
  link.receiveShadow=true;link.userData.solid33=true;world.add(link)
 }
 window.entranceReport69={removed:(idx.length-count)/3,treads:k};
}

start().catch(e=>{console.error(e);$('loading').textContent='无法加载模型，请使用支持 WebGL 2 的新版 Edge 或 Chrome 浏览器。'+e.message})


// Runtime enhancement layer: stronger PBR contrast, tree shadows, realistic
// lamp pools and a more articulated player/NPC fall-and-recover motion.
// Allocation-free gait and IK helpers replace per-frame clones in the original
// pose loop, removing garbage-collection hitches while sprinting or jumping.
// “紫荆花大道”统一更名为“紫荆路”：同步地图地标、导航列表、视角预设、搜索与静态菜单。
;(function e25RenameZijingRoad(){
 const oldName='紫荆花大道',newName='紫荆路';
 for(const row of db)if(row[0]===oldName)row[0]=newName;
 for(let i=0;i<presets.length;i++)if(presets[i]===oldName)presets[i]=newName;
 for(const [name] of savedShots.places||[])if(name===oldName)name=newName;
 for(const dict of [savedShots.schoolShots,schoolShots])if(dict){
  for(const key of Object.keys(dict))if(key===oldName){dict[newName]=dict[key];delete dict[key]}
 }
 if(places.has(oldName)){places.set(newName,places.get(oldName));places.delete(oldName)}
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let n;(n=walker.nextNode());)if(n.nodeValue.includes(oldName))n.nodeValue=n.nodeValue.split(oldName).join(newName)
})();
const e25Delta=new V(),e25Knee=new V(),e25Flex=new V(),e25Foot={z:0,y:0,angle:0};
poseLink=function(m,a,b){
 e25Delta.subVectors(b,a);m.position.lerpVectors(a,b,.5);m.scale.y=e25Delta.length();
 m.quaternion.setFromUnitVectors(upAxis,e25Delta.normalize())
};
solveLeg=function(a,b,length,side){
 e25Delta.subVectors(b,a);e25Flex.set(0,-e25Delta.z,e25Delta.y).normalize();
 const reach=Math.sqrt(Math.max(.0009,length*length-.25*e25Delta.lengthSq()));
 return e25Knee.lerpVectors(a,b,.5).addScaledVector(e25Flex,reach).add(e25Delta.set(side*.006,0,0))
};
footCycle=function(phase,run,amount){
 const stance=.51-.246*run,reach=(.388+.093*run)*amount,cycle=((phase/(Math.PI*2))%1+1)%1;
 let z,heel=0,angle;
 if(cycle<stance){
  const f=cycle/stance;z=(2*f-1)*reach;angle=.185*Math.max(0,1-f*5)**2-.31*Math.max(0,(f-.75)*4)**2
 }else{
  const f=(cycle-stance)/(1-stance),arc=Math.sin(Math.PI*f);
  z=reach*(1-2*f*f*(3-2*f)+(.16+.47*run)*Math.sin(2*Math.PI*f)*arc);
  heel=arc**2*(.117+.258*run)*(1+.44*Math.cos(Math.PI*f));
  angle=-.31+.495*f-.49*arc*(.46+run)
 }
 angle*=amount;e25Foot.z=z;e25Foot.angle=angle;
 e25Foot.y=.1+amount*heel+Math.max(0,.07*Math.sin(angle),-.19*Math.sin(angle))+.099*(Math.cos(angle)-1);
 return e25Foot
};
// Running and jumping need a stable render target and stable vegetation LOD.
// Debounce both kinds of work: rebuild LOD at most ~14-22 times/s and only
// change quality after several consecutive slow samples while not sprinting
// or airborne, avoiding visible pops and periodic hitches in motion.
const e25OldSyncLOD=syncLOD;
let e25NextLodSync=0,e25SlowSamples=0,e25FastSamples=0;
window.__e25MotionPerf={lodCalls:0,lodAirCalls:0,lodMs:0,lodMax:0};
syncLOD=function(){
 const now=performance.now();
 const airborne=air>0||vertical>0||landingTime>0;
 // A jump changes camera height by roughly 1.5-2 m while horizontal movement is
 // continuous. Do not rebuild any instance buffers for that vertical motion;
 // the guard band around the last ground-level LOD remains valid until landing.
 if(airborne){e25NextLodSync=Math.max(e25NextLodSync,now+180);return}
 if(now<e25NextLodSync){walkTrimUpdate();return}
 const movingFast=air>0||vertical>0||run||keys.ShiftLeft||keys.ShiftRight||Math.abs(speed)>3.15;
 e25NextLodSync=now+(movingFast?130:52);
 const t0=performance.now();e25OldSyncLOD();
 const spent=performance.now()-t0,stat=window.__e25MotionPerf;
 stat.lodCalls++;if(airborne)stat.lodAirCalls++;stat.lodMs+=spent;stat.lodMax=Math.max(stat.lodMax,spent)
};
paceWalk=function(now){
 if(lastSample){
  const dt=now-lastSample;
  if(dt>0&&dt<400){
   avgFrame+=(dt-avgFrame)*.095;
   if(++frameCount>=30){
    frameCount=0;
    const moving=air>0||vertical!==0||run||keys.ShiftLeft||keys.ShiftRight||Math.abs(speed)>3.15||driving||aboard||riding;
    const preset=e25QualityProfile();
    e25SlowSamples=avgFrame>20.5?e25SlowSamples+1:0;
    e25FastSamples=avgFrame<15.2?e25FastSamples+1:0;
    if(!moving&&preset.autoWalk&&(e25SlowSamples>=2||e25FastSamples>=4)){
     const floor=hardwareProfile.tier===0?.8:hardwareProfile.tier===2?.9:.86;
     const next=e25SlowSamples>=2?Math.max(floor,walkScale-.05):Math.min(1,walkScale+.02);
     if(next!==walkScale){walkScale=next;updateSize();e25SlowSamples=0;e25FastSamples=0}
    }
    if(!moving&&preset.autoDetail&&(e25SlowSamples>=4||e25FastSamples>=6)){
     const floor=preset.detail*.9;
     const next=e25SlowSamples>=4?Math.max(floor,detailScale-.04):Math.min(preset.detail,detailScale+.025);
     if(next!==detailScale){detailScale=next;scaleDynamicDetail();e25SlowSamples=0;e25FastSamples=0}
    }
   }
  }else{frameCount=0;avgFrame=20;e25SlowSamples=e25FastSamples=0}
 }
 lastSample=now
};

const e25OldApplyClimate=applyClimate;
applyClimate=function(){
 e25OldApplyClimate();
 const winter=climate.snowLevel.value>.5;
 // Keep a strong key-to-fill ratio: sunlit planes stay bright while shade,
 // canopy undersides and building recesses gain readable depth.
 light.intensity*=winter?1.09:1.14;
 study.hemi.intensity*=winter?.9:.82;
 light.color.lerp(new T.Color(0xfff1d8),.08);
 r.toneMappingExposure=1.015;
 r.shadowMap.needsUpdate=true;
};

// Coalesce range-slider/preset bursts: update the clock immediately, but run
// the expensive lighting + shadow-tile refresh once after input settles.
let toggleLighting;
const pendingClimate={};
window.__e25EnvPerf={updates:0,applied:0};
const commitClimate=afterInput(()=>{
 const changed=Object.keys(pendingClimate).some(k=>climate[k]!==pendingClimate[k]);
 if(changed||!study.enabled){
  const {minute,cycle,weather,season}=climate,enabled=study.enabled;
  watchdog.arm('环境切换',()=>{
   for(const key of Object.keys(pendingClimate))delete pendingClimate[key];
   Object.assign(climate,{minute,cycle,weather,season,last:performance.now()});showClock();
   if(study.enabled!==enabled)$('compare').click();else lighting()
  })
 }
 Object.assign(climate,pendingClimate);
 for(const key of Object.keys(pendingClimate))delete pendingClimate[key];
 climate.last=performance.now();
 if(changed||!study.enabled){
  window.__e25EnvPerf.applied++;
  if(!study.enabled)toggleLighting();else lighting()
 }
},86);
setClimate=function(change){
 window.__e25EnvPerf.updates++;
 Object.assign(pendingClimate,change);
 showClock({...climate,...pendingClimate});
 commitClimate()
};

updateLampLights=function(eye){
 // Keep the shader light count constant through daylight and quality changes.
 const COUNT=6;
 if(!climate.e25LampPool){
  climate.e25LampPool=Array.from({length:COUNT},()=>{
   const l=new T.PointLight(0xffdcaa,0,32,2);scene.add(l);return l
  });
  climate.e25LampEye=new V(Infinity,0,0);climate.e25LampPower=-1
 }
 const power=1-T.MathUtils.smoothstep(climate.sky.value.x,.14,.60);
 if(power<=.01){
  if(climate.e25LampPower!==0)for(const l of climate.e25LampPool)l.intensity=0;
  climate.e25LampPower=0;return
 }
 if(climate.e25LampPower>0&&Math.abs(climate.e25LampPower-power)<.015&&climate.e25LampEye.distanceToSquared(eye)<1)return;
 climate.e25LampPower=power;climate.e25LampEye.copy(eye);
 const near=[];
 for(const p of climate.lampSites){
  const d=(p[0]-eye.x)**2+(p[1]+eye.z)**2;
  if(d<52*52)near.push([d,p])
 }
 near.sort((a,b)=>a[0]-b[0]);
 const limit=Math.min(COUNT,e25QualityProfile().lamps),end=near[limit]?.[0]??52*52;
 for(let i=0;i<COUNT;i++){
  const l=climate.e25LampPool[i],hit=near[i];
  if(!hit||i>=limit){l.intensity=0;continue}
  const [x,y,h]=hit[1];
  l.position.set(x,h-.12,-y);
  l.intensity=(climate.zjSites28?.has(hit[1])?48:104)*power*(1-T.MathUtils.smoothstep(hit[0],end*.48,end))
 }
};

// Five render presets span battery-saving laptops through high-refresh GPUs.
// Each preset changes several independent budgets, not just blur alone.
/*
 * 漫游画质参数备注（修改 e25Quality 数组即可新增或调整档位）
 * name/memory   : 天气面板显示名称、内存等级提示；数组顺序就是按钮顺序。
 * pixels        : 第三人称目标像素数；实际倍率还受 minRatio、DPR、窗口面积限制。
 * minRatio      : 该档最低像素倍率；均衡及以上尽量不低于原生清晰度。
 * detail        : 树木、灌木、远景轮廓的LOD距离倍率，也控制细叶/草叶可见距离。
 * world         : 视野内灯具、路缘、栏杆、标牌等非结构装饰的保留距离倍率。
 * shadow/Radius : 方向光阴影贴图边长为512/1024/2048；Radius为PCF柔化程度。
 * snow          : 冬季飘雪粒子绘制比例(上限2200)，不改变雪面PBR材质。
 * clarity       : 行走后处理局部对比度；0关闭，越高明暗层次越强。
 * lamps         : 夜间真实PointLight点亮上限；固定保留6个对象避免着色器重编译。
 * foliage       : 细叶点实际绘制比例；只改drawRange，不重建几何、不产生卡顿。
 * reflection    : 行走时平面倒影目标宽度(px)，越高倒影越清楚、显存/镜像成本越高。
 * roughMul/Add  : 建筑粗糙度=原值*roughMul+roughAdd；低档哑光，高档反射更清楚。
 * env           : 建筑环境反射倍率，与粗糙度共同控制玻璃、金属和潮湿地面的光泽。
 * autoWalk/Detail: 是否允许连续慢帧后在非跑跳状态自动微调像素倍率或远景LOD。
 */
const e25QualityKey='huajiang-walk-quality-v3';
// Linear steps in physical settings. Pixel and geometry costs are nonlinear.
const e25Quality=['流畅','标准','均衡','高清'].map((name,i)=>{
 const scale=(60+20*i)/100,far=250+150*i,shadow=512+256*i,reflection=192+128*i;
 const leaves=46+18*i,lamps=3+i;
 return {name,scale,far,shadow,reflection,lamps,shadowRange:34+9*i,aoSamples:i*2,
  memory:['低内存','中低内存','中内存','中高内存'][i],
  pixels:Math.round(2600000*scale*scale),detail:(62+18*i)/100,world:(68+16*i)/100,
  shadowRadius:.92+.14*i,snow:.4+.2*i,clarity:.14*i,foliage:leaves/100,
  roughMul:1.12-.06*i,roughAdd:.03-.015*i,env:.76+.12*i,autoWalk:i<2,autoDetail:i<2,
  note:Math.round(scale*100)+'% 渲染 · 视距 '+far+' m · 阴影 '+shadow+' px · 倒影 '+reflection+' px · '+lamps+' 盏近景灯'}
});
// 建筑材质初始粗糙度/环境反射只记录一次；切档只改PBR uniform，不重建材质。
const e25BuildingRough=new WeakMap(),e25BuildingMaterials=[];
function e25QualityProfile(){return e25Quality[walkQuality]||e25Quality[2]}
try{
 const old=localStorage.getItem('huajiang-walk-quality-v2'),saved=localStorage.getItem(e25QualityKey);
 const balanced=new URLSearchParams(location.search).get('quality')==='balanced';
 const index=balanced?2:saved===null?([1,0,2,3,3][old]??2):Number(saved);
 walkQuality=Number.isInteger(index)&&index>=0&&index<4?index:2;
 if(!balanced&&saved===null&&old!==null)localStorage.setItem(e25QualityKey,String(walkQuality))
}catch{walkQuality=2}
function e25ApplyLodQuality(){
 if(!linked.length)return;
 const scale=e25QualityProfile().detail;
 for(const item of linked){
  item.baseRanges??=item.ranges;
  const near=Math.max(.68,Math.sqrt(scale));
  const mid=item.baseRanges.length-2;
  item.ranges=item.baseRanges.map((v,i)=>(i?Math.max(i===1?10:150,v*scale):v*near)*(i===mid?middleScale(hardwareProfile):1))
 }
 if(typeof lastEye!=='undefined')lastEye.set(NaN,NaN,NaN)
}
scaleDynamicDetail=e25ApplyLodQuality;
updateSize=function(){
 const dpr=Math.max(1,devicePixelRatio),area=Math.max(1,innerWidth*innerHeight),q=e25QualityProfile();
 // Distinct scales even at DPR 1. Limit backing pixels on large displays.
 const ratio=Math.min(q.scale*Math.min(dpr,1.21),Math.sqrt(q.pixels/area))*(playing?walkScale:1);
 const sz=r.getSize(new T.Vector2());
 if(sz.x!==innerWidth||sz.y!==innerHeight||r.getPixelRatio()!==ratio){
  r.setDrawingBufferSize(innerWidth,innerHeight,ratio);
  r.domElement.style.width=innerWidth+'px';r.domElement.style.height=innerHeight+'px'
 }
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();dirty=true
};
function e25ApplyRenderQuality(){
 if(!r||!light)return;
 const p=e25QualityProfile();
 climate.e25LampPower=-1;
 if(playing){cam.far=p.far;cam.updateProjectionMatrix()}
 sunTile='';detailEye.set(NaN,NaN,NaN);life.mirrorTime=0;
 if(light.shadow.mapSize.x!==p.shadow){
  light.shadow.mapSize.set(p.shadow,p.shadow);
  if(light.shadow.map){light.shadow.map.dispose();light.shadow.map=null}
 }
 if(climate.snowfall){
  const n=climate.snowfall.geometry.attributes.position.count;
  climate.snowfall.geometry.setDrawRange(0,Math.max(1,Math.floor(n*Math.min(1,p.snow))))
 }
 for(const pts of foliage.children){
  const g=pts.geometry,full=g.userData?.e25LeafFullCount||g.attributes?.position?.count||0;
  if(full)g.setDrawRange(0,Math.max(1,Math.floor(full*p.foliage)))
 }
 light.shadow.radius=p.shadowRadius;
 for(const m of e25BuildingMaterials){
  const base=e25BuildingRough.get(m);if(!base)continue;
  m.roughness=clamp(base.rough*p.roughMul+p.roughAdd,.12,.99);
  m.envMapIntensity=clamp(base.env*p.env,.35,2.4)
 }
 r.shadowMap.needsUpdate=true;dirty=true
}
function e25UpdateQualityButtons(level=walkQuality){
 const host=$('walkQuality');if(!host)return;
 host.style.gridTemplateColumns='repeat('+e25Quality.length+',1fr)';
 Array.from(host.children).forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===level));b.title=e25Quality[i]?.note||''});
 const hint=$('qualityHint'),p=e25Quality[level];
 if(hint){
  const gpu=hardwareProfile.gpu,card=gpu.match(/(?:GeForce|Radeon|Intel|Apple M)[^(),]*/i)?.[0]?.trim();
  const mode=hardwareProfile.software?'软件渲染':card||'WebGL 2';
  hint.textContent=p.memory+' · '+p.note+' · '+mode;
  hint.title=gpu
 }
}
let requestedQuality=null;
const commitQuality=afterInput(()=>{
 const next=requestedQuality;requestedQuality=null;
 if(next!==null&&next!==walkQuality){
  const prev=walkQuality;
  watchdog.arm('画质切换',()=>{requestedQuality=null;setWalkQuality(prev)});
  setWalkQuality(next)
 }
},120);
function chooseQuality(i){
 requestedQuality=i;
 e25UpdateQualityButtons(i);
 commitQuality()
}
function e25BuildQualityUI(){
 const host=$('walkQuality');if(!host)return;
 host.replaceChildren();
 host.style.gridTemplateColumns='repeat('+e25Quality.length+',1fr)';
 e25Quality.forEach((p,i)=>{
  const b=document.createElement('button');b.textContent=p.name;b.title=p.note;b.onclick=()=>chooseQuality(i);host.appendChild(b)
 })
}
setWalkQuality=function(level,save=true){
 walkQuality=Number.isInteger(level)?clamp(level,0,e25Quality.length-1):2;
 const p=e25QualityProfile();walkScale=1;detailScale=p.detail;frameCount=lastSample=0;avgFrame=20;
 if(save)try{localStorage.setItem(e25QualityKey,String(walkQuality))}catch{}
 e25UpdateQualityButtons();
 if(window.__e25VisualsReady)e25ApplyLodQuality();
 e25ApplyRenderQuality();updateSize();if(typeof dirty!=='undefined')dirty=true
};
renderFinal=function(){
 if(!study.enabled||!r.capabilities.isWebGL2){r.render(scene,cam);return}
 const lightweight=playing||controls.getDistance()>230;
 const {target,post,ortho,u}=playing?(life.walkFx??=makePost(true)):lightweight?(life.farFx??=makePost(true)):(life.fx??=makePost());
 const sz=study.eyeSize.value;target.setSize(sz.x,sz.y);u.clarity.value=playing?e25QualityProfile().clarity:0;
 u.inside.value=!!hall||indoor;u.walk.value=lightweight;u.clipZ.value.set(cam.near,cam.far);
 if(u.contactSamples)u.contactSamples.value=playing?e25QualityProfile().aoSamples:lightweight?0:6;
 u.lens.value=cam.projectionMatrix.elements[5]*.5*sz.y;u.warm.value=challenges.active?0:study.warm||0;challenges.grade(u.missionGrade.value);
 const pos=u.hot.value.copy(cam.position).addScaledVector(sunshine,800).project(cam),f=cam.getWorldDirection(new V()).dot(sunshine);
 pos.set(.5*pos.x+.5,.5*pos.y+.5,clamp((f-.76)*4.2,0,1)*climate.sky.value.x*(1-climate.sky.value.z));
 r.setRenderTarget(target);r.render(scene,cam);r.setRenderTarget(null);r.render(post,ortho)
};
// 相思湖环湖步道单独校平到 -1.156 m。普通道路网格含几毫米宽、近 30 m
// 长的细长三角面；后续只对临湖厚学路及其相接路网按真实中心线做缓坡，
// 并把坡度骤增的异常细长面退化，避免再次出现近竖直尖刺。
const e25XiangsiRoad={level:-1.10,ringTriangles:0,roadTriangles:0,regularRoadVerticesPreserved:0,baseSupported:null};
// 仅处理相思湖与国防生训练基地之间的厚学路及 OSM 中实际相接的路口、支路。
// 主段横断面同为 -1.10 m，左右路缘等高；各支路从路口沿自身行进方向用
// 180 m 五次曲线回到原高。训练基地侧草地仿主路平台，向外 150 m 渐抬，
// 外坡再柔和下沉最多 0.28 m（四周均衰减到零）。
const e25XiangsiGrade={level:-1.10,rampLength:180,roadFlatRadius:26,roadFade:22,lawnFlatRadius:35,lawnFade:150,armLawnFade:50,hillLowering:.28,hillLowerFlat:24,hillLowerRamp:26,hillLowerOuter:120,hillLowerFade:55,roadVertices:0,terrainVertices:0,terrainTriangles:0,roadTrianglesKept:0,roadTrianglesRetired:0,grassMatrices:0,floraMatrices:0,objectsAdapted:0,collisionRebuilt:false,treePairs:0,treeInstancesRelocated:0,treesGrounded:0,terrainGradOver26:0,terrainGradOver40:0,maxRoadGradient:0,maxTerrainGradient:0,maxTerrainGradientAt:null,adaptedObjects:[]};
function e25GradeSmooth(t){t=clamp(t,0,1);return t*t*t*(t*(t*6-15)+10)}
// 坐标来自随项目提供的 map.osm（OpenStreetMap），按校园模型同一投影换算到米。
// 主段是厚学路夹在相思湖与国防生训练基地之间的弯道；其余为首尾相接的
// 真实支路。缓坡权重沿每条路自己的弧长计算，不再用东西向矩形硬切。
const e25OsmRoad={
 main:[[510.0,101.8],[506.5,145.9],[498.4,186.8],[486.8,233.2],[472.5,275.8],[449.9,326.8]],
 arms:[
  // 厚学路南延段（主段起点外侧）
  [[510.0,101.8],[508.1,41.5],[504.3,20.5],[490.3,-55.9],[473.2,-105.7],[447.8,-165.0],[427.5,-201.5]],
  // 正德路西向接入口
  [[510.0,101.8],[494.1,84.9],[473.1,68.3],[446.7,51.9],[420.1,42.3],[395.5,37.5],[368.3,36.6],[341.3,37.3]],
  // 圣人山路东向接入口（含训练基地侧回路的外缘）
  [[510.0,101.8],[529.5,122.7],[565.0,151.2],[600.3,169.1],[631.7,181.0],[670.9,188.6]],
  // 厚学路西北延续
  [[449.9,326.8],[424.2,369.1],[390.2,407.5],[343.2,453.3],[281.9,511.5],[275.3,517.9]],
  // 致新路西向支路
  [[449.9,326.8],[444.0,323.7],[414.4,307.4],[386.5,314.3],[377.3,316.6],[336.9,324.0],[311.5,324.7],[278.7,322.9]]
 ]
};
function e25OsmNearest(line,x,y){
 let best=1e12,bx=0,by=0,bs=0,tx=1,ty=0,s=0,cap=0;
 for(let i=1;i<line.length;i++){const ax=line[i-1][0],ay=line[i-1][1],dx=line[i][0]-ax,dy=line[i][1]-ay,L2=dx*dx+dy*dy,L=Math.sqrt(L2),raw=((x-ax)*dx+(y-ay)*dy)/L2,t=clamp(raw,0,1),px=ax+dx*t,py=ay+dy*t,d2=(x-px)*(x-px)+(y-py)*(y-py);if(d2<best){best=d2;bx=px;by=py;bs=s+L*t;tx=dx/L;ty=dy/L;cap=raw<=0?-1:raw>=1?1:0}s+=L}
 return {dist:Math.sqrt(best),x:bx,y:by,s:bs,tx,ty,cap}
}
function e25XiangsiGradeWeight(x,y,terrain=false){
 if(x<330||x>730||y<-90||y>530)return 0;
 const main=e25OsmNearest(e25OsmRoad.main,x,y);let w=0;
 if(!terrain){
  // 路面横向在 26 m 内保持同一标高；再向外 22 m 同高收边，防止截到路缘。
  if(main.dist<e25XiangsiGrade.roadFlatRadius+e25XiangsiGrade.roadFade)w=1-e25GradeSmooth((main.dist-e25XiangsiGrade.roadFlatRadius)/e25XiangsiGrade.roadFade);
  for(const line of e25OsmRoad.arms){const q=e25OsmNearest(line,x,y);if(q.dist>=e25XiangsiGrade.roadFlatRadius+e25XiangsiGrade.roadFade)continue;const along=1-e25GradeSmooth((q.s-15)/(e25XiangsiGrade.rampLength-15)),lateral=1-e25GradeSmooth((q.dist-e25XiangsiGrade.roadFlatRadius)/e25XiangsiGrade.roadFade);w=Math.max(w,along*lateral)}
  return w*e25GradeSmooth((x-330)/28)*e25GradeSmooth(Math.min(y+80,500-y)/25)
 }
 // 草地：主路旁整片平台向训练基地外坡缓慢抬回原高；各相接支路沿自己的
 // 行程方向衰减，支路两旁的草坡随支路一起渐变回校园原地势。
 // 主路西侧仅处理紧邻路缘的 35 m；更远的西侧是湖面/图书馆一侧，
 // 不再用圆形搜索半径越过湖面影响无关草坪。外坡长过渡只向训练基地一侧展开。
 // 西岸只在岸边收坡，端头与东侧坡面连续混合。
 const east=e25GradeSmooth((x-main.x)/40);
 w=1-e25GradeSmooth((main.dist-35)/(20+east*130));
 for(let ai=0;ai<e25OsmRoad.arms.length;ai++){const q=e25OsmNearest(e25OsmRoad.arms[ai],x,y),along=1-e25GradeSmooth((q.s-15)/(e25XiangsiGrade.rampLength-15)),lateral=ai===0||ai===2?1-e25GradeSmooth((q.dist-24)/e25XiangsiGrade.armLawnFade):1-e25GradeSmooth((q.dist-15)/15);w=Math.max(w,along*lateral)}
 return w*e25GradeSmooth((x-330)/28)*e25GradeSmooth(Math.min(y+80,500-y)/25)
}
function e25XiangsiHillLowering(x,y){const q=e25OsmNearest(e25OsmRoad.main,x,y);if(x<q.x)return 0;return e25GradeSmooth((x-q.x)/35)*e25XiangsiGrade.hillLowering*e25GradeSmooth((q.dist-e25XiangsiGrade.hillLowerFlat)/e25XiangsiGrade.hillLowerRamp)*(1-e25GradeSmooth((q.dist-e25XiangsiGrade.hillLowerOuter)/e25XiangsiGrade.hillLowerFade))}
// 返回“原地表高度 - 新地表高度”。正值表示地表下沉，负值表示抬高；没有
// 改形的区域返回 0。道路补高、建筑和全部植被实例都以同一插值结果为准。
function e25GroundDeltaAt(x,y){
 const bin=collisionTiles.get(collisionKey(x,y)),faces=bin?.gradeDelta;if(!faces?.length)return 0;let best=-Infinity;
 for(const f of faces){const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];if(a>=-.0001&&b>=-.0001&&a+b<=1.0001){const d=f[7]+a*f[8]+b*f[9];if(d>best)best=d}}
 return best>-Infinity?best:0
}
function e25NewTerrainAt(x,y,layer='grade'){
 const faces=collisionTiles.get(collisionKey(x,y))?.[layer];if(!faces?.length)return undefined;let best=-Infinity;
 for(const f of faces){const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];if(a>=-.0001&&b>=-.0001&&a+b<=1.0001){const top=f[7]+a*f[8]+b*f[9];if(top>best)best=top}}
 return best>-Infinity?best:undefined
}
// 以主体基础底面为基准。立面、门窗和分片屋顶沿用主体位移。
const lakePads=[
 {match:/泳馆/,x:560,y:84.8,w:35,d:34.5,level:-1.10},
 {match:/建交楼/,x:583.46,y:-19.2,w:68.5,d:36.5,level:.16}
];
function lakePadHeight(x,y,h){
 for(const a of lakePads){
  const dist=Math.max(0,Math.abs(x-a.x)-a.w,Math.abs(y-a.y)-a.d);
  if(dist<15)h+=(a.level-h)*(1-e25GradeSmooth(dist/15));
 }
 return h
}
function e25LowerXiangsiRoad(){

 const ring=world.getObjectByName('环湖步道 12'),road=world.getObjectByName('道路与人行道'),hill=objects['山体与校园绿地'];if(!ring?.geometry||!road?.geometry||!hill?.geometry)return;
 e25XiangsiRoad.regularRoadVerticesPreserved=road?.geometry?.attributes?.position?.count||0;
 function roadFace(height,ax,ay,az,bx,by,bz,cx,cy,cz,category='xiangsi',d0,d1,d2){
  const x=ax,y=-az,u=bx-ax,v=-bz-y,s=cx-ax,t=-cz-y,det=u*t-v*s;if(det<=.00001)return;
  const x0=ax+Math.min(0,u,s)-.03,x1=ax+Math.max(0,u,s)+.03,y0=-az+Math.min(0,-bz+az,-cz+az)-.03,y1=-az+Math.max(0,-bz+az,-cz+az)+.03;
  for(let i=Math.floor(x0/8);i<=Math.floor(x1/8);i++)for(let j=Math.floor(y0/8);j<=Math.floor(y1/8);j++){const k=i*4096+j;let bin=collisionTiles.get(k);if(!bin)collisionTiles.set(k,bin={paving:[],walls:[],decks:[],ramps:[],xiangsi:[],grade:[],gradeRoad:[],gradeDelta:[]});(bin[category]??=[]).push([x,y,u,v,s,t,1/det,ay,by-ay,cy-ay]);if(d0!==undefined)(bin.gradeDelta??=[]).push([x,y,u,v,s,t,1/det,d0,d1,d2])}
 }
 // 环湖步道整圈为单一平面，不存在纵向断层。
 const rp=ring.geometry.attributes.position,rix=ring.geometry.index?.array,rt=rix?rix.length:rp.count;
 for(let i=0;i<rp.count;i++)rp.setY(i,e25XiangsiRoad.level);rp.needsUpdate=true;ring.geometry.computeBoundingBox();ring.geometry.computeBoundingSphere();
 for(let k=0;k<rt;k+=3){const a=rix?rix[k]:k,b=rix?rix[k+1]:k+1,c=rix?rix[k+2]:k+2;roadFace(e25XiangsiRoad.level,rp.getX(a),rp.getY(a),rp.getZ(a),rp.getX(b),rp.getY(b),rp.getZ(b),rp.getX(c),rp.getY(c),rp.getZ(c));e25XiangsiRoad.ringTriangles++}
 // 不删原路面三角形。步行分块与全景共享顶点，但各自有索引。
 const g=road.geometry,p=g.attributes.position,ix=g.index?.array,total=ix?ix.length:p.count,changed=new Uint8Array(p.count);
 // 同一高度场作用于草地：东岸临水草抬到平台，外侧高地按横向权重降低并
 // 用长缓坡回接，外坡再柔和下沉最多 0.28 m；湖内水床不参与，仍由
 // e25RaiseXiangsiLibrarySide 单独抬升。
 const hp=hill.geometry.attributes.position,hi=hill.geometry.index?.array,hc=new Uint8Array(hp.count),hillOldY=new Float32Array(hp.count);let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 for(let i=0;i<hp.count;i++){const x=hp.getX(i),my=-hp.getZ(i),w=e25XiangsiGradeWeight(x,my,true);if(w<=.0001&&!(x>498&&x<670&&my>-75&&my<140))continue;if(my<-80||my>500||x<330||x>730)continue;const r=Math.hypot(x-e25XiangsiLift.cx,my-e25XiangsiLift.cy);if(e25XiangsiLift.built&&hp.getY(i)<e25XiangsiWaterLevel&&r<=e25XiangsiLiftRadius(x,my)+.045)continue;const y=hp.getY(i);if(y< -8)continue;const lower=e25XiangsiHillLowering(x,my),ny=lakePadHeight(x,my,y+(e25XiangsiGrade.level-.042-y)*w-lower*w);if(Math.abs(ny-y)<.00005)continue;hillOldY[i]=y;hp.setY(i,ny);hc[i]=1;e25XiangsiGrade.terrainVertices++;if(x<minX)minX=x;if(x>maxX)maxX=x;if(my<minY)minY=my;if(my>maxY)maxY=my}
 // 草地网格参与实际碰撞：记录每块已改形的朝上三角面及新高度，避免人物仍按
 // 旧栅格站在原地面而悬空，也让草叶、碰撞面与可见地表使用同一份高度。
 if(hi)for(let k=0;k<hi.length;k+=3){const a=hi[k],b=hi[k+1],c=hi[k+2];if(!(hc[a]||hc[b]||hc[c]))continue;const ax=hp.getX(a),az=hp.getZ(a),bx=hp.getX(b),bz=hp.getZ(b),cx=hp.getX(c),cz=hp.getZ(c),u=bx-ax,v=-bz+az,s2=cx-ax,t=-cz+az,det=u*t-v*s2;if(det<=.00001)continue;const ya=hp.getY(a),dyb=hp.getY(b)-ya,dyc=hp.getY(c)-ya,gx=(dyb*t-v*dyc)/det,gy=(u*dyc-dyb*s2)/det,grad=Math.hypot(gx,gy);if(grad>.26)e25XiangsiGrade.terrainGradOver26++;if(grad>.4)e25XiangsiGrade.terrainGradOver40++;if(grad>e25XiangsiGrade.maxTerrainGradient){e25XiangsiGrade.maxTerrainGradient=grad;e25XiangsiGrade.maxTerrainGradientAt=[+(ax+bx+cx)/3,+(-az-bz-cz)/3]}const d0=(hc[a]?hillOldY[a]:hp.getY(a))-hp.getY(a),d1=(hc[b]?hillOldY[b]:hp.getY(b))-hp.getY(b),d2=(hc[c]?hillOldY[c]:hp.getY(c))-hp.getY(c);roadFace(0,ax,ya,az,bx,hp.getY(b),bz,cx,hp.getY(c),cz,'grade',d0,d1,d2);e25XiangsiGrade.terrainTriangles++}
 hp.needsUpdate=true;hill.geometry.computeVertexNormals();hill.geometry.computeBoundingBox();hill.geometry.computeBoundingSphere();e25XiangsiGrade.terrainBounds=[minX,maxX,minY,maxY];
 // 路面第二次定高：以原地表下沉量为共同基准，再沿缓坡权重靠近平台。
 // w=0 的普通/外圈道路精确跟随新地表，w=1 的临湖主段仍为 -1.10 m；
 // 过渡段在“贴地原路”和“平台”之间连续插值，不再靠旧路基悬空。
 for(const bin of collisionTiles.values())if(bin.gradeRoad)bin.gradeRoad=[];
 e25XiangsiGrade.roadVertices=0;e25XiangsiGrade.roadTrianglesKept=0;e25XiangsiGrade.maxRoadGradient=0;
 // 原始网格含机动车道、铺装底层和支路，路口沥青必须盖过底层。
 const colors=g.attributes.color;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),my=-p.getZ(i);
  if(x<330||x>730||my< -80||my>500)continue;
  const w=e25XiangsiGradeWeight(x,my),delta=e25GroundDeltaAt(x,my);
  if(w<=.0001&&Math.abs(delta)<.00002)continue;
  const original=p.getY(i),ground=e25NewTerrainAt(x,my);
  const red=colors.getX(i),inset=red<.46?0:red<.78?.020:.011;
  const base=Math.max(original-delta,(ground??-100)+.042);
  const ny=base+(e25XiangsiGrade.level-base)*w-inset*w;
  p.setY(i,ny);changed[i]=1;e25XiangsiGrade.roadVertices++
 }
 for(let k=0;k<total;k+=3){
  const a=ix?ix[k]:k,b=ix?ix[k+1]:k+1,c=ix?ix[k+2]:k+2;
  if(!changed[a]&&!changed[b]&&!changed[c])continue;
  roadFace(0,p.getX(a),p.getY(a),p.getZ(a),p.getX(b),p.getY(b),p.getZ(b),p.getX(c),p.getY(c),p.getZ(c),'gradeRoad');
  e25XiangsiGrade.roadTrianglesKept++
 }
 p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
 // 贴着实际车道重新放置标线，保留与沥青的净间隔。
 const markings=world.getObjectByName('车道标线与人行横道');
 if(markings){
  const mg=markings.geometry,mv=mg.attributes.position;
  for(let i=0;i<mv.count;i++){
   const x=mv.getX(i),y=-mv.getZ(i);
   if(x<330||x>730||y< -80||y>500)continue;
   const roadY=e25NewTerrainAt(x,y,'gradeRoad'),delta=e25GroundDeltaAt(x,y);
   const h=mv.getY(i)-delta;
   mv.setY(i,roadY===undefined?h+(e25XiangsiGrade.level+.016-h)*e25XiangsiGradeWeight(x,y):roadY+.016)
  }
  mv.needsUpdate=true;mg.computeBoundingBox();mg.computeBoundingSphere()
 }
 // 独立步道使用相邻路面标高，同一位置的上下表面保持原有厚度。
 const walk=world.getObjectByName('道路两侧 · 人行道与路缘石');
 if(walk){
  const geo=walk.geometry,v=geo.attributes.position,ids=geo.index?.array,levels=new Map();
  const key=i=>Math.round(v.getX(i)*100)*1000000+Math.round(v.getZ(i)*100);
  const inside=i=>v.getX(i)>330&&v.getX(i)<730&&v.getZ(i)>-500&&v.getZ(i)<80;
  for(let i=0;i<v.count;i++)if(inside(i))levels.set(key(i),Math.max(levels.get(key(i))??-Infinity,v.getY(i)));
  const moved=new Uint8Array(v.count);
  for(let i=0;i<v.count;i++){
   if(!inside(i))continue;
   const x=v.getX(i),y=-v.getZ(i),w=e25XiangsiGradeWeight(x,y),delta=e25GroundDeltaAt(x,y);
   if(!w&&!delta)continue;
   const roadY=e25NewTerrainAt(x,y,'gradeRoad'),land=e25NewTerrainAt(x,y);
   const old=levels.get(key(i)),base=roadY??land;
   if(base===undefined)continue;
   const target=base+.125,blend=Math.min(1,w*3+Math.abs(delta)*2);
   v.setY(i,v.getY(i)-delta+(target-old+delta)*blend);moved[i]=1
  }
  e25XiangsiGrade.walkVertices=moved.reduce((a,b)=>a+b,0);
  for(let k=0;k<(ids?.length??v.count);k+=3){
   const a=ids?ids[k]:k,b=ids?ids[k+1]:k+1,c=ids?ids[k+2]:k+2;
   if(moved[a]||moved[b]||moved[c])roadFace(0,v.getX(a),v.getY(a),v.getZ(a),v.getX(b),v.getY(b),v.getZ(b),v.getX(c),v.getY(c),v.getZ(c),'gradeRoad')
  }
  v.needsUpdate=true;geo.computeBoundingBox();geo.computeBoundingSphere()
 }
 // 草簇是独立实例，必须随地面上移/下沉，否则平台抬高后草叶会埋进草地。
 for(const root of [world,plants])root.traverse(o=>{if(!o.isInstancedMesh||!/样丛/.test(o.name)||!o.instanceMatrix?.array)return;const m=o.instanceMatrix.array;let dirty=false;for(let k=0;k<m.length;k+=16){const x=m[k+12],z=m[k+14],delta=e25GroundDeltaAt(x,-z);if(Math.abs(delta)<=.00001)continue;m[k+13]-=delta;dirty=true}if(dirty)o.instanceMatrix.needsUpdate=true});
 // syncLOD 每次从 linked[].matrices 重新复制实例变换，因此权威矩阵也必须同步；
 // 只改当前 GPU 缓冲会在玩家移动后被旧矩阵覆盖。
 for(const item of linked){if(!/样丛/.test(item.parts[0]?.name||''))continue;const total=item.p.length/3;for(let i=0;i<total;i++){const x=item.p[i*3],my=-item.p[i*3+2],delta=e25GroundDeltaAt(x,my);if(Math.abs(delta)<=.00001)continue;item.matrices[i*16+13]-=delta;e25XiangsiGrade.grassMatrices++}}
 // 阔叶树、柳树枝叶、池杉、苏铁、灌木都由实例矩阵定位。植被冠幅本身
 // 可高于地面，不能拿叶簇高度与地表比较；统一减去其水平位置对应的
 // 地表下沉量，才能让整株树（含枝梢）随新地面一起移动并保持原有形态。
 for(const item of linked){if(/样丛|垂柳/.test(item.parts[0]?.name||''))continue;const total=item.p.length/3;for(let i=0;i<total;i++){const x=item.p[i*3],my=-item.p[i*3+2],delta=e25GroundDeltaAt(x,my);if(Math.abs(delta)<=.00001)continue;item.matrices[i*16+13]-=delta;item.p[i*3+1]=item.matrices[i*16+13];e25XiangsiGrade.floraMatrices++}}
 plants.traverse(o=>{if(!o.isInstancedMesh||/样丛|垂柳/.test(o.name)||!o.instanceMatrix?.array)return;const m=o.instanceMatrix.array;let dirty=false;for(let k=0;k<m.length;k+=16){const x=m[k+12],z=m[k+14],delta=e25GroundDeltaAt(x,-z);if(Math.abs(delta)<=.00001)continue;m[k+13]-=delta;dirty=true}if(dirty)o.instanceMatrix.needsUpdate=true});
 // 所有落在改形范围内的静态建筑、场馆部件、场地设施、灯杆标牌、座椅栏杆
 // 和零散场景细节均按自身平面中心的地表变化量整体平移。只移动局部对象，
 // 不用顶点缩放，因此建筑层高、屋面、车辆和设施自身比例完全不变。
 for(const pad of lakePads){
  let base=Infinity;
  for(const o of world.children)if(o.isMesh&&pad.match.test(o.name)){
   o.geometry.computeBoundingBox();base=Math.min(base,o.geometry.boundingBox.min.y+o.position.y)
  }
  pad.delta=base-pad.level;
 }
 for(const o of world.children){if(!o.isMesh||o.isInstancedMesh||o===hill||o===road||o===ring||/花江与湖泊|天空|远景/.test(o.name)||!o.geometry)continue;const g0=o.geometry;if(!g0.boundingBox)g0.computeBoundingBox();const b=g0.boundingBox;if(!b)continue;const minXw=b.min.x+o.position.x,maxXw=b.max.x+o.position.x,minZw=b.min.z+o.position.z,maxZw=b.max.z+o.position.z,width=maxXw-minXw,depth=maxZw-minZw,cx=(minXw+maxXw)*.5,cy=-(minZw+maxZw)*.5;if(cx<325||cx>735||cy<-90||cy>535||width>180||depth>180)continue;const pad=lakePads.find(a=>a.match.test(o.name));
 if(/^场景细节\.(42\d|430)$/.test(o.name)&&inMonument(cx,cy,.1))continue;
 let delta=pad?pad.delta:e25GroundDeltaAt(cx,cy);
 if(/办公大楼北侧 · 停车/.test(o.name))delta=e25GroundDeltaAt(370.3,18.7);
 if(/横桥/.test(o.name)){
  // 两端按上岸点的地形变化接坡，桥跨保留原有纵断面。
  const alongX=width>=depth,L=alongX?width:depth;
  if(L>.01){
   const left=e25GroundDeltaAt(alongX?minXw:cx,alongX?cy:-minZw);
   const right=e25GroundDeltaAt(alongX?maxXw:cx,alongX?cy:-maxZw);
   const pos=g0.attributes.position;
   for(let k=0;k<pos.count;k++){
    const t=(alongX?pos.getX(k)-b.min.x:pos.getZ(k)-b.min.z)/L;
    pos.setY(k,pos.getY(k)-left-(right-left)*e25GradeSmooth(t))
   }
   pos.needsUpdate=true;g0.computeBoundingBox();g0.computeBoundingSphere();
   e25XiangsiGrade.bridgeEnds=[left,right];continue
  }
 }
 if(!Number.isFinite(delta)||Math.abs(delta)<.002)continue;const pp=g0.attributes.position?.array;if(!pp)continue;for(let j=1;j<pp.length;j+=3)pp[j]-=delta;g0.attributes.position.needsUpdate=true;g0.computeBoundingBox();g0.computeBoundingSphere();e25XiangsiGrade.objectsAdapted++;if(e25XiangsiGrade.adaptedObjects.length<160)e25XiangsiGrade.adaptedObjects.push({name:o.name,delta:+delta.toFixed(3),at:[+cx.toFixed(1),+cy.toFixed(1)]})}
 // 新栽树的可见位置与碰撞位置一致，不挪用其他道路的树。
 for(const pair of e25XiangsiGrade.treePairsDetail){
  const [x,y]=pair.inner;
  if(!navData.trunks.some(([tx,ty])=>(tx-x)**2+(ty-y)**2<.36))navData.trunks.push([x,y])
 }
 trunkBins=null;
 seatLakeWillows();
 e25XiangsiRoad.baseSupported=supportedHeight;supportedHeight=function(x,y){
  // 东侧球场的固定面层优先于场地下方的岸坡。
  if(x>456&&x<659&&y>4&&y<384){const deck=deckHeight(x,y);if(deck!==undefined)return deck}
  const h=e25XiangsiRoad.baseSupported(x,y),bin=collisionTiles.get(collisionKey(x,y));if(!bin)return h;let best=-Infinity,bestRoad=-Infinity,bestRing=-Infinity;for(const cat of ['xiangsi','grade','gradeRoad'])for(const f of bin[cat]||[]){const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];if(a<-.0001||b<-.0001||a+b>1.0001)continue;const top=f[7]+a*f[8]+b*f[9];if(top>best)best=top;if(cat==='gradeRoad'&&top>bestRoad)bestRoad=top;if(cat==='xiangsi'&&top>bestRing)bestRing=top}if(bestRoad>-Infinity||bestRing>-Infinity)return Math.max(bestRoad,bestRing);return best>-Infinity?best:h}
 // 建筑和设施几何已经写入新的真实标高，重新登记一次静态碰撞，旧高度墙体
 // 不再残留。缓坡专用面先暂存，重建后合并回新的碰撞桶。
 // 重新安置后按每个根部实测，不能只移动当前显示层。
 for(const it of linked){
  if(!/阔叶树样株|池杉|苏铁/.test(it.parts[0]?.name||''))continue;
  for(let k=0;k<it.p.length/3;k++){
   const x=it.p[k*3],y=-it.p[k*3+2];
   if(x<330||x>730||y< -80||y>500)continue;
   const ground=e25NewTerrainAt(x,y);
   if(ground===undefined)continue;
   const root=Math.max(ground,e25NewTerrainAt(x,y,'gradeRoad')??-Infinity,e25NewTerrainAt(x,y,'xiangsi')??-Infinity);
   it.p[k*3+1]=it.matrices[k*16+13]=root-.025;
  }
 }

 // 单一路基由 buildVolumes 在最终高程确定后生成，避免旧侧壁留在空中。
 for(const it of linked){
  if(!/阔叶树样株|垂柳/.test(it.parts[0]?.name||''))continue;
  const tiles=new Map();
  for(let j=0;j<it.p.length;j+=3){
   const id=Math.floor(it.p[j]/42)*8192+Math.floor(it.p[j+2]/42);
   let tile=tiles.get(id);if(!tile)tiles.set(id,tile={box:new T.Box3(),items:[]});
   tile.items.push(j);
   lodMatrix.fromArray(it.matrices,j/3*16);lodBounds.copy(it.bounds).applyMatrix4(lodMatrix);
   tile.box.expandByPoint(lodBounds.center.addScalar(-lodBounds.radius));tile.box.expandByPoint(lodBounds.center.addScalar(2*lodBounds.radius))
  }
  it.tiles=[...tiles.values()];for(const tile of it.tiles)tile.box.expandByScalar(4)
 }
 lastEye.set(1e9,1e9,1e9);syncLOD();
 const e25CustomBins=new Map();for(const [key,bin] of collisionTiles){const copy={};let any=false;for(const cat of ['xiangsi','grade','gradeRoad','gradeDelta'])if(bin[cat]?.length){copy[cat]=bin[cat];any=true}if(any)e25CustomBins.set(key,copy)}
 collisionTiles.clear();paving87.reset();initContact();for(const [key,copy] of e25CustomBins){let bin=collisionTiles.get(key);if(!bin)collisionTiles.set(key,bin={paving:[],walls:[],decks:[],ramps:[]});for(const cat of Object.keys(copy))(bin[cat]??=[]).push(...copy[cat])}e25XiangsiGrade.collisionRebuilt=true;
}

// 相思湖原水面位于-1.158 m，其他湖泊/河流镜面基准约0.24 m。镜面必须使用
// 各自真实平面；同时允许相机在低水位湖岸降到0.26 m以下继续渲染倒影。
const e25XiangsiWaterLevel=-1.158;
// 仅远离图书馆一侧（东侧）抬高：x<=424 m的靠馆侧与湖心西半权重0完全不动，
// 向东侧岸线x=487 m平滑增至1。东侧水面最多+2 mm到-1.156 m，与道路同高；
// 东侧湖内地形最多+0.42 m，并钳制在局部水面以下至少8 cm，避免露出水面。
const e25XiangsiLift={maxWaterLift:.002,maxBedLift:.42,cx:424,cy:168.5,built:false,angles:null,radii:null,waterVertices:0,terrainVertices:0,grassInstances:0};
function e25XiangsiSideWeight(x){const t=clamp((x-424)/63,0,1);return t*t*(3-2*t)}
function e25XiangsiLiftRadius(x,y){
 const g=e25XiangsiLift;if(!g.built)return Infinity;const a=Math.atan2(y-g.cy,x-g.cx),ang=g.angles,rr=g.radii;let lo=0,hi=ang.length;while(lo<hi){const m=(lo+hi)>>1;if(ang[m]<a)lo=m+1;else hi=m}const i=(lo+ang.length)%ang.length,j=(i+ang.length-1)%ang.length;let da=ang[i]-ang[j];if(da<0)da+=Math.PI*2;const t=((a-ang[j]+Math.PI*2)%(Math.PI*2))/Math.max(1e-6,da);return rr[j]+(rr[i]-rr[j])*Math.min(1,Math.max(0,t))}
function e25InXiangsiLiftedWater(x,y){const g=e25XiangsiLift;if(!g.built||e25XiangsiSideWeight(x)<=.001)return false;return Math.hypot(x-g.cx,y-g.cy)<e25XiangsiLiftRadius(x,y)*.992}
function e25RaiseXiangsiLibrarySide(){
 const lake=objects['花江与湖泊'],hill=objects['山体与校园绿地'];if(!lake?.geometry?.attributes?.position||!hill?.geometry?.attributes?.position)return;
 const p=lake.geometry.attributes.position,shore=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),my=-p.getZ(i),y=p.getY(i);if(x>=360&&x<=488&&my>=76&&my<=289&&y>-1.25&&y<-1.05){shore.push({x,y:my});const w=e25XiangsiSideWeight(x);if(w>0){p.setY(i,y+e25XiangsiLift.maxWaterLift*w);e25XiangsiLift.waterVertices++}}}
 const by=new Map();for(const q of shore){const a=Math.atan2(q.y-e25XiangsiLift.cy,q.x-e25XiangsiLift.cx),r=Math.hypot(q.x-e25XiangsiLift.cx,q.y-e25XiangsiLift.cy),k=a.toFixed(5),old=by.get(k);if(!old||r>old.r)by.set(k,{a,r})}const ring=[...by.values()].sort((a,b)=>a.a-b.a);e25XiangsiLift.angles=ring.map(q=>q.a);e25XiangsiLift.radii=ring.map(q=>q.r);e25XiangsiLift.built=true;p.needsUpdate=true;lake.geometry.computeBoundingBox();lake.geometry.computeBoundingSphere();
 const hp=hill.geometry.attributes.position;for(let i=0;i<hp.count;i++){const x=hp.getX(i),my=-hp.getZ(i),w=e25XiangsiSideWeight(x),r=Math.hypot(x-e25XiangsiLift.cx,my-e25XiangsiLift.cy);if(w<=.001||r>e25XiangsiLiftRadius(x,my)+.03)continue;const y=hp.getY(i),water=e25XiangsiWaterLevel+e25XiangsiLift.maxWaterLift*w,target=Math.min(y+e25XiangsiLift.maxBedLift*w,water-.08);if(target>y+.001){hp.setY(i,target);e25XiangsiLift.terrainVertices++}}hp.needsUpdate=true;hill.geometry.computeBoundingBox();hill.geometry.computeBoundingSphere()
}
function e25LakePlaneY(pos){return Math.hypot(pos.x-424,pos.z+168.5)<145?e25XiangsiWaterLevel:.24}

// Reflection budget is part of the render preset: 256 / 320 / 448 / 576 / 768 px
// for the planar lake view while walking, with proportionally smaller targets
// in lightweight views. Cache lifetime rises slightly with higher presets.
renderLake=function(){
 const {lake,rt,mirror}=life;life.hasReflection=false;life.valid.value=0;
 if(!study.enabled||!lake.visible||cam.position.y<-3||cam.position.y>670)return;
 cam.updateMatrixWorld();
 const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 if(!life.bounds.some(b=>fr.intersectsBox(b)&&(!playing||b.distanceToPoint(cam.position)<68)))return;
 const overview=!playing&&controls.getDistance()>180,q=e25QualityProfile(),sz=study.eyeSize.value;
 const targetPx=playing?q.reflection:overview?Math.min(1040,q.reflection*1.38):Math.min(1560,q.reflection*2.25);
 const k=playing?Math.min(.85,targetPx/sz.x):overview?Math.min(.34,targetPx/sz.x):Math.min(.62,targetPx/sz.x);
 const w=Math.max(96,Math.ceil(sz.x*k)),h=Math.max(54,Math.ceil(sz.y*k));
 // 步行时每帧更新镜面相机。旧版0.66 m/约0.15 s缓存会让近岸路面和建筑的
 // 倒影错位成断续块；460像素目标以下镜像绘制成本仍远低于主画面。
 const moving87=playing&&(kit76.flight||kit76.drone||air>.1||Math.abs(speed)>3.15);
 const cache=playing?(moving87?42:0):overview?490:260;
 // Reproject the previous reflection for short aerial movements only.
 // Never recycle it across teleports, mode changes or shore-level movement.
 const now=performance.now();
 if(overview&&life.mirrorTime&&now-life.mirrorTime<112&&rt.width===w&&rt.height===h&&
    life.fov===cam.fov&&life.sunMode===study.mode&&Math.abs(life.orientation.dot(cam.quaternion))>.998&&
    life.eye.distanceToSquared(cam.position)<(controls.getDistance()*.15)**2){
  life.hasReflection=true;return
 }
 if(rt.width===w&&rt.height===h&&reuseMirror(life,cache)){life.hasReflection=true;return}
 rt.setSize(w,h);mirror.copy(cam);const planeY=e25LakePlaneY(cam.position);mirror.position.y=2*planeY-cam.position.y;
 const dir=cam.getWorldDirection(new V());dir.y*=-1;mirror.lookAt(mirror.position.clone().add(dir));
 if(playing){mirror.layers.set(0);mirror.far=410;mirror.updateProjectionMatrix()}
 mirror.updateMatrixWorld();life.mirrorVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 const pending=r.shadowMap.needsUpdate,oldPlanes=r.clippingPlanes,leaf=leafMaterial.uniforms.screenY;
 // Clip the reflected scene with the camera's near plane. This keeps the
 // same shader programs as the main pass when water enters the frustum.
 const plane=new T.Plane(new V(0,1,0),-planeY+.012).applyMatrix4(mirror.matrixWorldInverse);
 const v=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);
 const corner=new T.Vector4(Math.sign(v.x)||1,Math.sign(v.y)||1,1,1).applyMatrix4(mirror.projectionMatrixInverse);
 const denom=v.dot(corner);
 if(denom>.0001&&plane.constant<0){
  v.multiplyScalar(2/denom);
  const p=mirror.projectionMatrix.elements;
  p[2]=v.x;p[6]=v.y;p[10]=v.z+1;p[14]=v.w;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
 }else r.clippingPlanes=[new T.Plane(new V(0,1,0),-planeY+.012)];
 lake.visible=false;r.shadowMap.needsUpdate=false;leaf.value=rt.height;
 try{r.setRenderTarget(rt);r.render(scene,mirror);life.hasReflection=true}
 finally{leaf.value=sz.y;r.setRenderTarget(null);r.clippingPlanes=oldPlanes;lake.visible=true;r.shadowMap.needsUpdate=pending}
};
let e25LakeReflectionEnhanced=false;
function e25ImproveLakeReflection(){
 const m=life.lake?.material;if(!m?.onBeforeCompile)return false;
 const before=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
  before.call(this,s,r);
  // 降低高频波纹对镜像UV的撕裂，并把岸边镜面权重提高；建筑、柳树和道路
  // 的倒影更连续，同时保留轻微水波，不再像破碎的重复纹理。
  s.fragmentShader=s.fragmentShader
   .replace('clamp(uv+ripple*vec2(.00148,.0031),.001,.999)', 'clamp(uv+ripple*vec2(.00072,.00152),.001,.999)')
   .replace('mix(base+outgoingLight*.092,env*vec3(.88,.98,1.),.28+.54*edge)', 'mix(base+outgoingLight*.11,env*vec3(.94,1.02,1.04),.36+.50*edge)')
 };
 m.customProgramCacheKey=()=>key+'-e25-clear-reflection';m.needsUpdate=true;e25LakeReflectionEnhanced=true;return true
}

function e25PatchPost(fx){
 const quad=fx?.post?.children?.[0];
 if(!quad?.material?.fragmentShader||quad.material.fragmentShader.includes('e25 contrast grade'))return;
 const u=fx.u;
 u.contactSamples=quad.material.uniforms.contactSamples={value:0};
 quad.material.fragmentShader=quad.material.fragmentShader
  .replace('uniform float clarity,lens','uniform int contactSamples; uniform float clarity,lens')
  .replace('float depth=walk?999.:depthAt(coords);','float depth=walk&&contactSamples==0?999.:depthAt(coords);')
  .replace('if(!walk && depth<180.)','if(contactSamples>0 && depth<180.)')
  .replace('float span=radius*(.13+float(i)*.17);','if(i>=contactSamples)break; float span=radius*(.13+float(i)/float(contactSamples));');
 const anchor='color=mix(color,1.-exp(-color*1.18),.32);';
 if(!quad.material.fragmentShader.includes(anchor))return;
 quad.material.fragmentShader=quad.material.fragmentShader.replace(anchor,anchor+`
  // e25 contrast grade: preserve hue, deepen shade and open the sun highlights.
  color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,1.035);
  color=(color-.18)*1.025+.18;
  color=max(color,vec3(0.));
 `);
 quad.material.needsUpdate=true
}
const e25OldMakePost=makePost;
makePost=function(walk){const fx=e25OldMakePost(walk);e25PatchPost(fx);return fx};

// View-aware simplification for small, non-structural decoration. Three.js
// already frustum-culls normal meshes; this explicit pass also catches batches
// marked frustumCulled=false and drops sub-pixel details before the shadow
// pass. Foreground geometry and all clickable landmarks remain untouched.
const e25ViewDetails=[],e25ViewFrustum=new T.Frustum(),e25ViewVP=new T.Matrix4(),e25ViewSphere=new T.Sphere();
let e25ViewCamera=new V(),e25ViewCulled=0;
function e25UpdateViewDetails(){
 if(!cam)return;
 cam.updateMatrixWorld();
 e25ViewFrustum.setFromProjectionMatrix(e25ViewVP.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 e25ViewCamera.copy(cam.position);let culled=0;
 for(const d of e25ViewDetails){
  e25ViewSphere.copy(d.sphere).applyMatrix4(d.mesh.matrixWorld);
  const dist=e25ViewSphere.center.distanceTo(e25ViewCamera);
  const show=d.surface?(!playing||e25ViewSphere.distanceToPoint(e25ViewCamera)<d.maxDistance):e25ViewFrustum.intersectsSphere(e25ViewSphere)&&dist<d.maxDistance*e25QualityProfile().world;
  if(d.mesh.visible!==show)d.mesh.visible=show;
  if(!show)culled++
 }
 e25ViewCulled=culled
}
const e25OldRenderStudy=renderStudy;
renderStudy=function(local){e25UpdateViewDetails();streamView87();return e25OldRenderStudy(local)};
// Slightly thinner leaf cards and a shorter fine-leaf fade; silhouette, major
// boughs and the unified blossom colours remain unchanged.
const e25OldUpdateWalkDetail=updateWalkDetail;
updateWalkDetail=function(){
 e25OldUpdateWalkDetail();
 const scale=e25QualityProfile().detail*middleScale(hardwareProfile);
 leafMaterial.uniforms.leafRange.value.set((playing?72:168)*scale,(playing?132:350)*scale)
};

function e25DownscaleCanvasTexture(tex,maxSize){
 const src=tex?.image;
 if(!src||typeof src.getContext!=='function')return 0;
 const w=src.width||0,h=src.height||0,scale=Math.max(w,h)?Math.min(1,maxSize/Math.max(w,h)):1;
 if(scale>.96)return 0;
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);
 tex.image=c;tex.anisotropy=Math.min(tex.anisotropy||2,2);tex.needsUpdate=true;
 return Math.max(0,(w*h-c.width*c.height)*4)
}
const e25PBRMaterials=new WeakSet();
let e25TreeMaps=null;
const e25TreeMapsPromise=Promise.all([
 './web/textures/vegetation/bark_brown_02_arm_1k.jpg','./web/textures/vegetation/bark_brown_02_nor_gl_1k.jpg',
 './web/textures/vegetation/bark_willow_arm_1k.jpg','./web/textures/vegetation/bark_willow_nor_gl_1k.jpg',
 './web/textures/vegetation/leafy_grass_arm_1k.jpg','./web/textures/vegetation/leafy_grass_nor_gl_1k.jpg'
].map(url=>new T.TextureLoader().loadAsync(url))).then(([brownArm,brownNor,willowArm,willowNor,leafArm,leafNor])=>{
 for(const tex of [brownArm,brownNor,willowArm,willowNor,leafArm,leafNor]){
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=hardwareProfile.tier===0?1:2;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 }
 return {brownArm,brownNor,willowArm,willowNor,leafArm,leafNor}
}).catch(()=>null);
function e25ApplyPBRPack(mat,strength=.28,kind='auto'){
 if(!mat?.isMeshStandardMaterial||!finishMaps||e25PBRMaterials.has(mat))return false;
 // 树皮沿竖向连续投影。木纹穿过石灰涂白层，避开同一网格里的枝叶。
 const wood=kind==='wood'||kind==='willowWood',branch=wood||!(mat.map||mat.alphaTest>.02),online=e25TreeMaps;
 const armTex=branch?((kind==='willow'||kind==='willowWood')&&online?online.willowArm:online?online.brownArm:finishMaps[8]):online?online.leafArm:finishMaps[2];
 const normalTex=branch?((kind==='willow'||kind==='willowWood')&&online?online.willowNor:online?online.brownNor:finishMaps[7]):online?online.leafNor:finishMaps[1];
 const uvScale=wood?1.34:branch?1.18:.36,normalLift=branch?.13:.075,useStrength=branch?Math.max(.24,strength):Math.min(.24,strength);
 e25PBRMaterials.add(mat);mat.userData??={};mat.userData.e25PBR=branch?((kind==='willow'||kind==='willowWood')?'polyhaven-bark-willow':'polyhaven-bark-brown'):'polyhaven-leafy-grass';
 mat.envMapIntensity=Math.max(mat.envMapIntensity??1,1.18);
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>key+'-e25-pbr-pack-'+kind+'-'+uvScale;
 mat.onBeforeCompile=function(s,r){
  if(before)before.call(this,s,r);
  if(wood)s.uniforms.rind={value:study.noise};
  s.uniforms.e25Arm={value:armTex};s.uniforms.e25Normal={value:normalTex};
  s.vertexShader='varying vec3 e25PlantP;\n'+s.vertexShader.replace('#include <project_vertex>',`
   vec4 e25pv=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    e25pv=instanceMatrix*e25pv;
   #endif
   e25PlantP=(modelMatrix*e25pv).xyz;
   #include <project_vertex>
  `);
  if(!s.fragmentShader.includes('e25PlantP')){
   s.fragmentShader='uniform sampler2D e25Arm,e25Normal,rind;varying vec3 e25PlantP;\n'+
    s.fragmentShader.replace('#include <lights_physical_fragment>',`
    {
     vec3 e25n=inverseTransformDirection(normal,viewMatrix);
     vec2 e25uv=(abs(e25n.y)>.62?e25PlantP.xz:abs(e25n.x)>.72?e25PlantP.zy:e25PlantP.xy)*${uvScale.toFixed(3)};
     ${wood?`e25uv.y*=.56;`:''}
     vec3 e25arm=texture2D(e25Arm,e25uv).rgb;
     vec2 e25bump=texture2D(e25Normal,e25uv*${wood?'1.0':'1.17'}).xy*2.-1.;
     ${wood?`
     float timber=smoothstep(.002,.019,diffuseColor.r-diffuseColor.g)
                 *smoothstep(.005,.028,diffuseColor.r-diffuseColor.b)
                 *(1.-smoothstep(.29,.49,diffuseColor.g));
     float wash98=smoothstep(.42,.68,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));
     float trunk98=max(timber,wash98);
     vec2 st=e25uv*vec2(.59,.057/.7504);
     float groove=texture2D(rind,st*vec2(.25,.69)).r;
     float fleck=texture2D(rind,st*vec2(1.,4.1)).r;
     diffuseColor.rgb*=mix(1.,.71+groove*.37+fleck*.21,trunk98);
     e25bump*=1.+trunk98*.42;
     `:''}
     diffuseColor.rgb*=mix(vec3(1.),vec3(.82,.84,.78)+e25arm.r*.25,${useStrength.toFixed(3)});
     roughnessFactor=clamp(roughnessFactor*(.8+e25arm.g*.34),.38,.98);
     metalnessFactor*=mix(1.,.25+e25arm.b*.35,${useStrength.toFixed(3)});
     vec3 e25t=normalize(cross(abs(e25n.y)>.98?vec3(0.,0.,1.):vec3(0.,1.,0.),e25n));
     vec3 e25b=cross(e25n,e25t);
     normal=normalize(mat3(viewMatrix)*normalize(e25n+(e25t*e25bump.x+e25b*e25bump.y)*${normalLift.toFixed(3)}));
    }
    #include <lights_physical_fragment>`)
  }
 };
 mat.needsUpdate=true;return true
}
// Suspend simulation and rendering whenever the WebGL canvas is covered by the
// login view, the tab is hidden, or the canvas rectangle lies outside the
// display viewport. On resume, reset timing/input so there is no catch-up jump.
window.__e25ScreenPolicy={active:true,skipped:0};
let screenVisible86=true;
function e25ScreenVisible(){
 const overlay=$('profileSetup');
 if(overlay&&!overlay.hidden)return false;
 if(document.hidden||!r?.domElement)return false;
 return screenVisible86
}
const countView=frameMeter();
const e25OldRenderDay=renderDay;
renderDay=function(){
 const on=e25ScreenVisible();window.__e25ScreenPolicy.active=on;
 if(!on){window.__e25ScreenPolicy.skipped++;dirty=true;return}
 petalClock104.value=performance.now()*.001;
 const result=e25OldRenderDay();countView(false);return result
};
const e25OldTick=tick;
tick=function(){
 if(!e25ScreenVisible()){
  window.__e25ScreenPolicy.active=false;window.__e25ScreenPolicy.skipped++;
  last=performance.now();keys={};stick.x=stick.y=0;walkingInput=null;return
 }
 window.__e25ScreenPolicy.active=true;
 e25UpdateFallingPetals();
 e25OldTick()
};

// 除紫荆花树外，所有带 LOD 的树木与灌木共用同一套“近景包裹中景”规则。
// 外层只保留近景树冠的径向24%与顶部8%，原样提供近景叶片轮廓；
// 内部使用原中景模型。池杉、灌木等没有可用中景模型的树种，用完整木枝
// 加全树8%的稀疏叶片生成中景内芯。所有档位共用该结构，档位只改距离。
const e25HybridFoliageRule=Object.freeze({
 exteriorRadialFraction:.24,
 exteriorHeightFraction:.08,
 interiorLeafFraction:.08,
 geometryVersion:'near-shell-wraps-mid-core-v2'
});
function e25HybridWoodTone(r,g,b){return r>.045&&r>g*1.08&&r>b*1.35}
function e25GeometryBytes(g){return Object.values(g?.attributes||{}).reduce((n,a)=>n+(a?.array?.byteLength||0),0)+(g?.index?.array?.byteLength||0)}
function e25BuildHybridFoliageGeometry(src,midSrc){
 const pos=src?.attributes?.position,col=src?.attributes?.color;
 if(!pos||!col)return null;
 const rawIndex=src.index?.array||null,tris=rawIndex?rawIndex.length/3:pos.count/3;
 const vertex=t=>rawIndex?rawIndex[t]:t;
 const leafRadial=[],leafHeight=[],allRadial=[],allHeight=[];let rawWood=0;
 for(let t=0;t<tris;t++){
  let r=0,g=0,b=0,x=0,z=0,y=0;
  for(let k=0;k<3;k++){const i=vertex(t*3+k);r+=col.getX(i);g+=col.getY(i);b+=col.getZ(i);x+=pos.getX(i);y+=pos.getY(i);z+=pos.getZ(i)}
  const rho=Math.hypot(x,z)/3,height=y/3;allRadial.push(rho);allHeight.push(height);
  if(e25HybridWoodTone(r,g,b)){rawWood++;continue}
  leafRadial.push(rho);leafHeight.push(height)
 }
 // 个别秋色/枯叶变种整株偏棕，不能把“颜色偏棕”当成树干判定；这时改用
 // 纯空间外壳与均匀中景抽样，保证所有树木变种都得到同样的包裹结构。
 const colorReliable=rawWood/Math.max(1,tris)<.55;
 const quantile=(a,f)=>{if(!a.length)return Infinity;a.sort((x,y)=>x-y);return a[Math.min(a.length-1,Math.floor((a.length-1)*f))]};
 const radialCut=quantile(colorReliable?leafRadial:allRadial,1-e25HybridFoliageRule.exteriorRadialFraction);
 const heightCut=quantile(colorReliable?leafHeight:allHeight,1-e25HybridFoliageRule.exteriorHeightFraction);
 function classify(source,t){
  const p=source.attributes.position,c=source.attributes.color,ix=source.index?.array||null,at=k=>ix?ix[t*3+k]:t*3+k;
  let r=0,g=0,b=0,x=0,y=0,z=0;
  for(let k=0;k<3;k++){
   const i=at(k);r+=c.getX(i);g+=c.getY(i);b+=c.getZ(i);
   x+=p.getX(i);y+=p.getY(i);z+=p.getZ(i)
  }
  if(colorReliable&&e25HybridWoodTone(r,g,b))return 'wood';
  return Math.hypot(x,z)/3>=radialCut||y/3>=heightCut?'exterior':'interior'
 }
 function extract(source,accept,localClassify=false){
  const p=source.attributes.position,ix=source.index?.array||null,count=ix?ix.length/3:p.count/3;
  const remap=new Int32Array(p.count);remap.fill(-1);
  const indices=[],vertices=[];let kept=0;
  for(let t=0;t<count;t++){
   const type=localClassify?classify(source,t):'all';
   if(!accept(type,t))continue;
   kept++;
   for(let k=0;k<3;k++){
    const old=ix?ix[t*3+k]:t*3+k;let id=remap[old];
    if(id<0){id=vertices.length;remap[old]=id;vertices.push(old)}
    indices.push(id)
   }
  }
  return {source,indices,vertices,kept,count}
 }
 // 外壳只取近景叶片；木枝由内芯统一承担，避免内外重复叠加两套树干。
 const outer=extract(src,t=>t==='exterior',true);
 const useExistingMid=!!midSrc&&midSrc!==src&&midSrc.attributes?.position&&midSrc.attributes?.color;
 const syntheticRate=colorReliable?e25HybridFoliageRule.interiorLeafFraction:.16;
 const inner=useExistingMid?extract(midSrc,()=>true):extract(src,(type,t)=>type==='wood'||((Math.imul(t+131,2654435761)>>>0)/4294967296)<syntheticRate,true);
 if(!outer.kept||!inner.kept)return null;
 const totalVertices=outer.vertices.length+inner.vertices.length,totalIndices=outer.indices.length+inner.indices.length;
 const positions=new Float32Array(totalVertices*3),colors=new Uint8Array(totalVertices*4),finishRM=new Uint8Array(totalVertices*2),uvs=new Uint16Array(totalVertices*2),normals=new Int8Array(totalVertices*3);
 const fill=(part,offset)=>{
  const g=part.source,p=g.attributes.position,c=g.attributes.color,fin=g.attributes.finishRM,uv=g.attributes.uv,n=g.attributes.normal;
  for(let v=0;v<part.vertices.length;v++){
   const i=part.vertices[v],o=offset+v;
   positions[o*3]=p.getX(i);positions[o*3+1]=p.getY(i);positions[o*3+2]=p.getZ(i);
   colors[o*4]=Math.round(clamp(c.getX(i),0,1)*255);colors[o*4+1]=Math.round(clamp(c.getY(i),0,1)*255);colors[o*4+2]=Math.round(clamp(c.getZ(i),0,1)*255);colors[o*4+3]=c.itemSize>3?Math.round(clamp(c.getW(i),0,1)*255):255;
   finishRM[o*2]=fin?Math.round(clamp(fin.getX(i),0,1)*255):204;finishRM[o*2+1]=fin?Math.round(clamp(fin.getY(i),0,1)*255):0;
   uvs[o*2]=uv?Math.round(clamp(uv.getX(i),0,1)*65535):0;uvs[o*2+1]=uv?Math.round(clamp(uv.getY(i),0,1)*65535):0;
   normals[o*3]=n?Math.round(clamp(n.getX(i),-1,1)*127):0;normals[o*3+1]=n?Math.round(clamp(n.getY(i),-1,1)*127):0;normals[o*3+2]=n?Math.round(clamp(n.getZ(i),-1,1)*127):0
  }
 };
 fill(outer,0);fill(inner,outer.vertices.length);
 const IndexArray=totalVertices>65535?Uint32Array:Uint16Array,indices=new IndexArray(totalIndices),off=outer.vertices.length;
 indices.set(outer.indices,0);for(let i=0;i<inner.indices.length;i++)indices[outer.indices.length+i]=inner.indices[i]+off;
 const fresh=new T.BufferGeometry();
 fresh.setAttribute('position',new T.BufferAttribute(positions,3));
 fresh.setAttribute('color',new T.BufferAttribute(colors,4,true));
 fresh.setAttribute('finishRM',new T.BufferAttribute(finishRM,2,true));
 fresh.setAttribute('uv',new T.BufferAttribute(uvs,2,true));
 fresh.setAttribute('normal',new T.BufferAttribute(normals,3,true));
 fresh.setIndex(new T.BufferAttribute(indices,1));
 fresh.userData.e25Hybrid={nearShellTriangles:outer.kept,midCoreTriangles:inner.kept,midSource:useExistingMid?'original-mid':'synthetic-mid'};
 fresh.computeBoundingBox();fresh.computeBoundingSphere();
 return {geometry:fresh,trianglesBefore:outer.count+(useExistingMid?inner.count:0),trianglesAfter:outer.kept+inner.kept,outerTriangles:outer.kept,innerTriangles:inner.kept,syntheticMid:!useExistingMid,beforeBytes:e25GeometryBytes(src)+(useExistingMid?e25GeometryBytes(midSrc):0),afterBytes:e25GeometryBytes(fresh)}
}

const e25BauhiniaTwigs=0;

// 紫荆路步行落花：仅当人物位于两排紫荆树之间时启用。花瓣从下缘花簇向树池飘落，在路面前淡出，
// 按与行人的距离淡入淡出；使用单次Points绘制与
// 顶点色，不建逐瓣网格、不投影、不参与碰撞。离开花道后约0.45秒平滑淡出。
let e25FallingPetals=null,e25PetalLast=0,e25PetalBlend=0,e25PetalTime=0;
function e25OnZijingRoad(x,y){
 for(const c of flowerCrownCenters){
  const dx=x-c.x,dz=-y-c.z;
  if(dx*dx+dz*dz<8.35*8.35)return true
 }
 return false
}
function e25BuildFallingPetals(){
 if(e25FallingPetals)return e25FallingPetals;
 const count=224,c=document.createElement('canvas');c.width=c.height=64;
 const g=c.getContext('2d');g.translate(32,32);g.rotate(-.48);
 const grad=g.createLinearGradient(-18,0,20,0);
 grad.addColorStop(0,'#c85387');grad.addColorStop(.42,'#f6a6cd');grad.addColorStop(.78,'#ffe6f2');grad.addColorStop(1,'#fffafd');
 g.fillStyle=grad;g.beginPath();g.moveTo(-22,0);g.bezierCurveTo(-10,-18,12,-17,23,-2);g.bezierCurveTo(17,14,-8,19,-22,0);g.fill();
 g.strokeStyle='rgba(125,55,90,.28)';g.lineWidth=1.5;g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(2,4,18,-1);g.stroke();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
 const positions=new Float32Array(count*3),colors=new Float32Array(count*3);
 const palette=[[1,.42,.65],[.94,.26,.5],[1,.69,.83],[.88,.39,.68],[1,.84,.92]];
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('color',new T.BufferAttribute(colors,3));
 const mat=new T.PointsMaterial({map:tex,size:.177,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,alphaTest:.06,vertexColors:true,fog:true});
 softenFlakes101(mat,true);mat.customProgramCacheKey=()=>'petalFade102';
 const fade=new Float32Array(count);geo.setAttribute('petalFade',new T.BufferAttribute(fade,1));
 const points=new T.Points(geo,mat);points.name='紫荆路 · 行人落花';points.frustumCulled=false;points.visible=false;points.renderOrder=3;scene.add(points);
 e25FallingPetals={count,points,positions,colors,geo,mat,fade};
 for(let i=0;i<count;i++){const p=palette[i%palette.length];colors[i*3]=p[0];colors[i*3+1]=p[1];colors[i*3+2]=p[2]}
 return e25FallingPetals
}
function e25UpdateFallingPetals(){
 const now=performance.now(),dt=Math.min(.06,Math.max(0,(now-e25PetalLast)/1000));e25PetalLast=now;
 const s=e25FallingPetals||(playing?e25BuildFallingPetals():null);if(!s)return;
 const inside=playing&&climate.seasonId.value===0&&!hall&&!atlas?.open&&e25OnZijingRoad(px,py),target=inside?1:0;
 e25PetalBlend+=(target-e25PetalBlend)*(1-Math.exp(-dt*(target?5.5:8)));
 s.points.visible=e25PetalBlend>.012;
 if(!s.points.visible){s.mat.opacity=0;return}
 e25PetalTime+=dt;
 let i=0;
 for(const tree of flowerCrownCenters){
  if(!tree.tips)continue;
  const d2=(tree.x-px)**2+(tree.z+py)**2;
  if(d2>18*18)continue;
  const weight=1-T.MathUtils.smoothstep(d2,144,324);
  for(let j=0;j<tree.tips.length&&i<s.count;j+=4){
   const x=tree.tips[j],y=tree.tips[j+1],z=tree.tips[j+2],floor=tree.tips[j+3];
   const phase=x*1.83+z*.77+j*1.73;
   const span=y-floor-.18,rate=(.78+.22*Math.sin(phase))/span;
   const u=(e25PetalTime*rate+phase%1+1)%1;
   const wave=phase+12*u;
   s.positions[3*i]=x+.29*Math.sin(wave)+.055*Math.sin(3*wave);
   s.positions[3*i+1]=y-.12-span*u+.04*Math.cos(2*wave);
   s.positions[3*i+2]=z+.22*Math.cos(phase-9*u);
   s.fade[i++]=weight*T.MathUtils.smoothstep(u,0,.1)*(1-T.MathUtils.smoothstep(u,.85,1))*(.84+.16*Math.sin(3*wave))
  }
 }
 s.geo.setDrawRange(0,i);s.geo.attributes.petalFade.needsUpdate=true;
 s.geo.attributes.position.needsUpdate=true;s.mat.opacity=.89*e25PetalBlend
}

// 白天强化直射光、略收低天空环境光，让树冠投影在路面有清楚的明暗层次；
// 夜间和阴雨天只做很小调整，不把整张画面压黑。阴影相机在人物周围14 m
// 网格重新取景，依阴影贴图分辨率选择38、52或68 m步行半径。
const e25BaseApplyClimate=applyClimate;
applyClimate=function(){
 e25BaseApplyClimate();
 const day=climate.sky.value.x,clear=1-climate.sky.value.z;
 if(day>.01){
  light.intensity*=1+.12*day*(.45+.55*clear);
  study.hemi.intensity*=1-.06*day
 }
 r.shadowMap.needsUpdate=true
};

// 电动车NPC不再把70辆车常驻在主环线和两条街道上。改为覆盖校园环线、7条
// 校园道路（怡园/求实/彩虹/厚学/花江/乐学/致新）与4条外围街路的24名骑手。
// 每条路线只在主角距它112m以内时把骑手节点加入场景；超过128m后移除节点，
// 保留极小状态对象。骑手进入范围时定位到主角附近的最近路点，不瞬移到远处。
let e25RiderFleet=null;
function e25UpdateRiderFleet(){
 const f=e25RiderFleet;if(!f)return;
 const active=playing&&!race,pxm=px,pym=py;
 for(const route of f.routes){
  let nearest=null,min=Infinity;
  if(active)for(const q of route.samples){
   const dx=q.x-pxm,dy=q.y-pym,d=dx*dx+dy*dy;if(d<min){min=d;nearest=q}
  }
  const near=active&&min<(route.active?125*125:105*105);
  route.active=near;
  for(const a of route.riders){
   if(a.impulse79)continue;
   if(near){
    const relocate=!a.loaded||flatDistance(a)>90,offset=a.slot===0?4.5+(route.samples.indexOf(nearest)%4)*1.2:11.5+(a.slot%3)*1.2;
    if(relocate){a.s=(nearest.s+offset)%a.path.L;a.loaded=true;scene.add(a.root);locateVehicle(a,a.path.at(a.s,3.71))}
    a.root.visible=true
   }else if(a.loaded&&race?.rival!==a){
    scene.remove(a.root);a.root.visible=false;a.loaded=false
   }
  }
 }
 f.loaded=transit.riders.reduce((n,a)=>n+(a.loaded?1:0),0);f.activeRoutes=f.routes.reduce((n,r)=>n+(r.active?1:0),0)
}
function e25ConfigureWideRiders(){
 if(e25RiderFleet||!transit.riders.length)return;
 const roots=transit.riders.map(a=>a.root);
 for(const root of roots)root.removeFromParent(),root.visible=false;
 const routes=[{name:'校园环线',path:track(site.busLine.slice(0,-1),true)},{name:'紫荆路',path:scooterCircuit([[-297.4,361.1],[-343.0,360.6],[-382.8,341.6],[-416.7,310.9],[-451.6,281.6],[-486.5,252.2],[-544.8,200.0],[-583.4,155.8],[-605.8,116.2],[-621.6,76.9],[-631.4,29.1],[-634.1,6.4]])}];
 for(const [name,points] of site.courses)routes.push({name,path:scooterCircuit(points)});
 for(let i=0;i<streetRoutes.length;i++)routes.push({name:'校外联络道'+(i+1),path:scooterCircuit(streetRoutes[i])});
 for(const r of routes){
  r.samples=[];
  for(let s=0;s<r.path.L;s+=1.15){const q=r.path.at(s,3.71);r.samples.push({s,x:q.x,y:q.y})}
  r.samples.push({s:0,...r.path.at(0,3.71)});r.riders=[]
 }
 transit.riders.length=0;
 for(let id=0;id<roots.length&&id<routes.length*2;id++){
  const ri=id%routes.length,slot=Math.floor(id/routes.length),route=routes[ri],root=roots[id];
  const a={root,s:0,path:route.path,scooter:true,speed:4.4+.83*(.5+.5*Math.sin(id*5.71)),halfWidth:.243,halfLength:.556,loaded:false,slot,route:ri};
  root.visible=false;route.riders.push(a);transit.riders.push(a)
 }
 e25RiderFleet={routes,total:transit.riders.length,loaded:0,activeRoutes:0,loadRadius:105,unloadAt:125,previousStep:transitStep};
 transitStep=function(dt){e25RiderFleet.previousStep(dt);e25UpdateRiderFleet()}
}

// 户外运动场地实体化：把跑道、足球场、篮球场等实际朝上的地面三角面加入
// 可站立“decks”体积。排除小面积篮网/器材面和游泳池水域；跳高、平台、
// 看台台阶等大面自然保留。人物脚底高度直接取三角面真实高度，不再落回
// 低于场地的地形/导航栅格。另将足球场白线从1.18–1.20 m压到草皮1.101 m。
const e25SportsAudit={triangles:0,flattened:0,flattenedTop:0,poolSkipped:0};
const e25CanteenRepair={curtainTriangles:0,redBannerTriangles:0,forecourtFloorTriangles:0,filledFootprint:0};
const e25CanteenTrees={front:0,back:0,trunks:0,crowns:0};
const e25SignCleanup={panels:0,entries:0,shopSigns:0};
// The two curtains and their gold studs share a mesh with unrelated signs.
function trimCanteen56(name,g){
 const back=name==='怡园北门 · 花树与铺装';
 if(!back&&name!=='场景细节.262')return;
 const p=g.attributes.position,c=g.attributes.color,ix=g.index.array,keep=[];
 const palette=new Set(back?[0xff9cdc,0xffe7f8,0xe74d97,0x2f4917,0xdc5fb8,0x25160d,0x191109,0x20130d]:[0xe96d12,0xba1203,0x850702]);
 for(let i=0;i<ix.length;i+=3){
  const j=ix[i],k=j*c.itemSize,x=p.getX(j),y=-p.getZ(j);
  const color=c.array[k]*65536+c.array[k+1]*256+c.array[k+2];
  if(palette.has(color)&&(back||x>46&&x<82&&y>513.7&&y<513.9)){
   if(!back)e25CanteenRepair.curtainTriangles++;
   continue
  }
  keep.push(j,ix[i+1],ix[i+2])
 }
 g.setIndex(keep)
}
// Reuse the campus tree prototypes, including their bark, seasonal foliage,
// shadow and distance levels. These are the centres of the actual planters.
const planters56=[
 [51,505,.902],[52.2,491.9,.902],[76.3,501.4,.902],[91,500.2,.902],
 [29.62,493.52,.902],[35.24,492.26,.902],[46.48,489.08,.902],
 [56.49,566.9,.691],[71.51,566.9,.69],[56.82,574.8,.95],[71.18,574.8,.933],
 [56.32,582.43,1.205],[71.68,582.43,1.176]
];
const pinkTips56=[];
function plantCanteen56(g,read,extra){
 // The previous flower cards are independent glTF instances. Suppress only
 // the high tufts in the six replaced crowns, leaving ground shrubs intact.
 for(const n of g.nodes){
  if(!/^样株 · 簇生枝叶 [56]$/.test(n.name))continue;
  const a=n.extensions.EXT_mesh_gpu_instancing.attributes,p=read(a.TRANSLATION),scale=read(a.SCALE).slice();
  for(let i=0;i<p.length;i+=3)if(p[i]>51&&p[i]<77&&p[i+1]>2&&p[i+2]<-562&&p[i+2]>-587)scale.fill(0,i,i+3);
  extra.set(a.SCALE,scale)
 }
 const types=g.nodes.filter(n=>/^阔叶树样株 [0-5]$/.test(n.name)&&n.extensions?.EXT_mesh_gpu_instancing);
 for(const [k,n]of types.entries()){
  const ids=n.extensions.EXT_mesh_gpu_instancing.attributes;
  const rows=planters56.map(([x,y,h],i)=>({x,y,h,i})).filter(t=>t.i%types.length===k);
  const pos=read(g.meshes[n.mesh].primitives[0].attributes.POSITION);
  for(const [attr,size]of [['TRANSLATION',3],['ROTATION',4],['SCALE',3]]){
   const id=ids[attr],src=read(id),out=new Float32Array(src.length+rows.length*size);out.set(src);
   rows.forEach(({x,y,h,i},j)=>{
    const phi=i*2.398,wide=y>550?1.19:.98+.06*(i%3),height=.96+.04*(i%4);
    const v=attr==='SCALE'?[wide,height,wide]:attr==='TRANSLATION'?[x,h,-y]:[0,Math.sin(phi/2),0,Math.cos(phi/2)];
    out.set(v,src.length+j*size);
    if(attr!=='TRANSLATION'||y<550)return;
    // Flower clusters follow the branch tips of the same 15 x 7 crown.
    for(let a=0;a<15;a++)for(let b=0;b<7;b++){
     const base=66+a*(20+7*542)+20+b*542+10;
     for(let m=0;m<4;m++){
      const offset=(base+((a*53+b*29+m*131)%532))*3;
      if(offset+2>=pos.length)continue;
      const u=pos[offset]*wide,w=pos[offset+2]*wide;
      pinkTips56.push([x+u*Math.cos(phi)+w*Math.sin(phi),h+pos[offset+1]*height,-y+w*Math.cos(phi)-u*Math.sin(phi)])
     }
    }
   });
   extra.set(id,out)
  }
 }
}
function e25BuildCanteenTrees(){
 for(const [x,y]of planters56)if(!navData.trunks.some(([X,Y])=>Math.hypot(x-X,y-Y)<.38))navData.trunks.push([x,y]);
 trunkBins=null;
 const geo=new T.PlaneGeometry(1,1);const uv=geo.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*256/288);
 const mat=new T.MeshStandardMaterial({map:sprayMap(true),side:T.DoubleSide,alphaTest:.28,roughness:.95,metalness:0,color:0xffe9ef});
 const mesh=new T.InstancedMesh(geo,mat,pinkTips56.length),dummy=new T.Object3D();
 mesh.name='怡园北门 · 枝端小花';mesh.receiveShadow=true;
 pinkTips56.forEach(([x,h,z],i)=>{
  dummy.position.set(x,h,z);dummy.rotation.set(Math.sin(i*2.4)*1.15,i*2.398,i*.73);
  dummy.scale.setScalar(.49+.17*Math.sin(i*4.3));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 });
 mesh.computeBoundingSphere();foliage.add(mesh);
 climate.canteenBloom=mesh;mesh.visible=climate.season===0;
 e25CanteenTrees.front=7;e25CanteenTrees.back=6;e25CanteenTrees.trunks=planters56.length;e25CanteenTrees.crowns=pinkTips56.length
}

// Generated against the final graded lane triangles. The cut rings are in
// campus metres. Keep UVs, surface categories and shared normals on new edges.
function cutFrontages99(cuts){
 for(const [name,faces] of Object.entries(cuts)){
  const g=objects[name].geometry,src=g.index.array,p=g.attributes.position,c=g.attributes.color;
  const removed=new Set(),next=[],attrs=Object.values(g.attributes),extras=attrs.map(()=>[]);
  let count=p.count;
  // Face numbers change whenever grading subdivides or removes an earlier
  // triangle. Reattach each clipped polygon to its actual source in map space.
  const anchors=new Map(),pending=[],buckets=new Map();
  function bucket(x,y){return Math.floor(x/8)*4096+Math.floor(y/8)}
  for(const [k,red,...rings] of faces){
   const pts=rings.flat(2);if(!pts.length)continue;
   const q={k,red,pts};pending.push(q);
   const key=bucket(...pts[0]);if(!buckets.has(key))buckets.set(key,[]);
   buckets.get(key).push(q)
  }
  for(let i=0;i<src.length;i+=3){
   const a=src[i],b=src[i+1],d=src[i+2],red=c.array[a*c.itemSize];
   const x=p.getX(a),y=-p.getZ(a),u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(d)-x,t=-p.getZ(d)-y,det=u*t-v*s;
   if(Math.abs(det)<.0001)continue;
   const dx=Math.min(0,u,s),dy=Math.min(0,v,t),X=x+Math.max(0,u,s),Y=y+Math.max(0,v,t);
   for(let m=Math.floor((x+dx-.001)/8);m<=Math.floor((X+.001)/8);m++)
   for(let n=Math.floor((y+dy-.001)/8);n<=Math.floor((Y+.001)/8);n++){
    const list=buckets.get(m*4096+n);if(!list)continue;
    for(const q of list){
     if(q.red!==red||Math.abs(i-q.k)>=Math.abs((anchors.get(q.k)??Infinity)-q.k))continue;
     if(q.pts.every(([r,h])=>{
      const A=((r-x)*t-(h-y)*s)/det,B=(u*(h-y)-v*(r-x))/det;
      return A>=-.001&&B>=-.001&&A+B<=1.001
     }))anchors.set(q.k,i)
    }
   }
  }
  const sorted=pending.map(q=>q.k).sort((a,b)=>a-b);
  let cursor=0;
  for(const [old,red,...rings] of [...faces].sort((a,b)=>a[0]-b[0])){
   while(cursor<sorted.length&&sorted[cursor]<old)cursor++;
   let k=anchors.get(old);
   if(!rings.length){
    // Fully deleted triangles have no coordinates. Only accept runs between
    // verified anchors with identical offsets. Never guess across a mesh edit.
    const left=sorted[cursor-1],right=sorted[cursor];
    const shift=anchors.get(left)-left;
    if(shift!==anchors.get(right)-right||old-left>12000||right-old>12000)continue;
    k=old+shift
   }
   if(k==null||k<0||k+2>=src.length||removed.has(k))continue;
   const a=src[k],b=src[k+1],d=src[k+2];
   if(c.array[a*c.itemSize]!==red)continue;
   const x=p.getX(a),y=-p.getZ(a),u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(d)-x,t=-p.getZ(d)-y,det=u*t-v*s;
   if(Math.abs(det)<.0001)continue;
   removed.add(k);
   binSurface(x+Math.min(0,u,s),y+Math.min(0,v,t),x+Math.max(0,u,s),y+Math.max(0,v,t),
    'cleared99',[x,y,u,v,s,t,1/det]);
   for(const ring of rings){
    const paths=ring.map(loop=>loop.map(([x,y])=>new T.Vector2(x,y)));
    const tris=T.ShapeUtils.triangulateShape(paths[0],paths.slice(1));
    const ids=paths.flat().map(q=>{
     const U=((q.x-x)*t-(q.y-y)*s)/det,W=(u*(q.y-y)-v*(q.x-x))/det;
     const weights=[1-U-W,U,W];
     for(let j=0;j<attrs.length;j++){
      const {array,itemSize:n}=attrs[j];
      for(let i=0;i<n;i++){
       const value=array[a*n+i]*weights[0]+array[b*n+i]*U+array[d*n+i]*W;
       extras[j].push(array instanceof Float32Array?value:Math.round(value))
      }
     }
     return count++
    });
    for(const [i,j,l] of tris)next.push(ids[i],ids[det>0?j:l],ids[det>0?l:j])
   }
  }
  const dst=new Uint32Array(src.length-removed.size*3+next.length);
  let offset=0;
  for(let k=0;k<src.length;k+=3)if(!removed.has(k)){
   dst[offset++]=src[k];dst[offset++]=src[k+1];dst[offset++]=src[k+2]
  }
  dst.set(next,offset);
  for(const [i,attr] of attrs.entries()){
   const array=new attr.array.constructor(attr.array.length+extras[i].length);
   array.set(attr.array);array.set(extras[i],attr.array.length);
   attr.array=array;attr.count=count;attr.needsUpdate=true
  }
  g.setIndex(new T.BufferAttribute(dst,1))
 }
}

// Keep the car park entrance outside the through lane. Grade its western
// edge and the parking paint together, preserving the rest of the lot.
function alignParking99(){
 for(const suffix of ['停车场接路','停车场沥青铺装','停车标线']){
  const g=objects['办公大楼北侧 · '+suffix].geometry,p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   let x=p.getX(i);const y=-p.getZ(i),h=p.getY(i);
   if(suffix==='停车场接路'){
    x=342.0+(x-338)*3.4/7.4;p.setX(i,x)
   }
   if(x>=354||y<14)continue;
   const lane=laneHeight48(340,y);
   if(!Number.isFinite(lane))continue;
   const ramp=lane+.008+.045*(x-342.4)+(suffix==='停车标线'?.018:0);
   const w=(1-T.MathUtils.smoothstep(x,346,354))*T.MathUtils.smoothstep(y,14,21.5);
   p.setY(i,mix(h,ramp,w))
  }
  p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()
 }
}
function e25RepairCanteenFront(cuts){
 const o=world.getObjectByName('怡园 · 通道与前庭');if(!o?.geometry)return;
 const g=o.geometry,p=g.attributes.position,c=g.attributes.color,src=g.index?.array;
 if(src&&c){
  const keep=[];let removed=0;
  for(let k=0;k<src.length;k+=3){
   let red=0;
   for(let j=0;j<3;j++){const i=src[k+j];if(c.getX(i)>.42&&c.getY(i)<.14&&c.getZ(i)<.12)red++}
   if(red===3){removed++;continue}
   keep.push(src[k],src[k+1],src[k+2])
  }
  if(removed){g.setIndex(keep);g.index.needsUpdate=true;e25CanteenRepair.redBannerTriangles=removed;g.computeBoundingBox();g.computeBoundingSphere()}
 }
 for(const layer of cuts)cutFrontages99(layer);
 alignParking99();
 const ix=g.index?.array,total=ix?ix.length:p.count;
 for(let k=0;k<total;k+=3){
  const ia=ix?ix[k]:k,ib=ix?ix[k+1]:k+1,ic=ix?ix[k+2]:k+2;
  const ax=p.getX(ia),ay=p.getY(ia),az=p.getZ(ia),bx=p.getX(ib),by=p.getY(ib),bz=p.getZ(ib),cx=p.getX(ic),cy=p.getY(ic),cz=p.getZ(ic);
  const acy=(ay+by+cy)/3;
  const x=ax,y=-az,u=bx-ax,v=-bz-y,s=cx-ax,t=-cz-y,det=u*t-v*s;
  if(det<=.0001||acy<.32||acy>.6)continue;
  binSurface(ax+Math.min(0,u,s)-.02,-az+Math.min(0,-bz+az,-cz+az)-.02,ax+Math.max(0,u,s)+.02,-az+Math.max(0,-bz+az,-cz+az)+.02,'decks',[x,y,u,v,s,t,1/det,ay,by-ay,cy-ay]);e25CanteenRepair.forecourtFloorTriangles++
 }
 // Match the inner edge of the pavement to the existing forecourt, leaving
 // the asphalt and crossing clear. Each row is [east, sidewalk, forecourt].
 const edge=[[40.468,469.033,469.642],[54.162,474.468,475.435],
  [54.981,474.794,475.782],[100,491.153,494.83]];
 const pos=[],uv=[],tri=[];
 for(const [x,walk,court] of edge){
  const i=pos.length/3;
  pos.push(x,.497,-(walk-.025),x,.412,-court);
  uv.push(x/6,walk/6,x/6,court/6);
  if(i)tri.push(i-2,i,i-1,i-1,i,i+1)
 }
 const strip=new T.BufferGeometry();
 strip.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 strip.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 strip.setIndex(tri);strip.computeVertexNormals();
 const apron=new T.Mesh(strip,stoneSurface('pavement'));
 apron.name='怡园餐厅前庭 · 人行道接坡';apron.receiveShadow=true;
 scene.add(apron);indexSurfaces(apron,false,'decks',true);
 for(let i=1;i<edge.length;i++){
  const [x,a,b]=edge[i-1],[u,c,d]=edge[i];
  e25CanteenRepair.filledFootprint+=(u-x)*(b-a+d-c+.05)*.5
 }
}
function e25InstallSportsVolumes(){
 const outdoor=world.getObjectByName('室外球场 · 分区器材与面层');
 const panels=outdoor?.children.filter(o=>o.name.startsWith('球场铺装 · '))||[];
 for(const o of [objects['跑道 · 球场 · 游泳池'],objects['西区 · 双篮球场'],objects['四十五教北 · 篮球组团'],...panels]){
  if(!o?.geometry?.attributes?.position)continue;
  const name=o.name;
  if(name==='跑道 · 球场 · 游泳池'&&o.geometry.attributes.color){
   const p=o.geometry.attributes.position,c=o.geometry.attributes.color;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),my=-p.getZ(i),r=c.getX(i),g=c.getY(i),b=c.getZ(i);
    if(x>90.2&&x<126.6&&my>657.5&&my<756.4&&y>1.115&&y<1.205&&r>.82&&g>.8&&b>.72&&Math.max(r,g,b)-Math.min(r,g,b)<.15){
     p.setY(i,1.101);e25SportsAudit.flattened++
    }
   }
   p.needsUpdate=true;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere()
  }
  const p=o.geometry.attributes.position,ix=o.geometry.index?.array,total=ix?ix.length:p.count;
  for(let k=0;k<total;k+=3){
   const ia=ix?ix[k]:k,ib=ix?ix[k+1]:k+1,ic=ix?ix[k+2]:k+2;
   const ax=p.getX(ia),ay=p.getY(ia),az=p.getZ(ia),bx=p.getX(ib),by=p.getY(ib),bz=p.getZ(ib),cx=p.getX(ic),cy=p.getY(ic),cz=p.getZ(ic);
   const x=ax,y=-az,u=bx-ax,v=-bz-y,s=cx-ax,t=-cz-y,det=u*t-v*s;
   if(det<=.00001)continue;
   const lo=Math.min(ay,by,cy),hi=Math.max(ay,by,cy),mx=(ax+bx+cx)/3,my=(y+(-bz)+(-cz))/3;
   if(hi-lo>=2.6||det<.12)continue;
   // 室外泳池是水域，不作为可站立地板。
   if(name==='跑道 · 球场 · 游泳池'&&mx>528&&mx<596&&my>42&&my<128){e25SportsAudit.poolSkipped++;continue}
   const x0=ax+Math.min(0,u,s),x1=ax+Math.max(0,u,s),y0=-az+Math.min(0,-bz+az,-cz+az),y1=-az+Math.max(0,-bz+az,-cz+az);
   binSurface(x0-.02,y0-.02,x1+.02,y1+.02,'decks',[x,y,u,v,s,t,1/det,ay,by-ay,cy-ay]);e25SportsAudit.triangles++
  }
 }
 const field=world.getObjectByName('跑道 · 球场 · 游泳池')?.geometry?.attributes;
 if(field?.position&&field?.color)for(let i=0;i<field.position.count;i++){
  const x=field.position.getX(i),my=-field.position.getZ(i),r=field.color.getX(i),g=field.color.getY(i),b=field.color.getZ(i);
  if(x>90.2&&x<126.6&&my>657.5&&my<756.4&&field.position.getY(i)>1.102&&field.position.getY(i)<=1.205&&r>.82&&g>.8&&b>.72&&Math.max(r,g,b)-Math.min(r,g,b)<.15)e25SportsAudit.flattenedTop++
 }
}

async function e25EnableVisuals(){
 e25TreeMaps=await e25TreeMapsPromise;
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.015;
 r.outputColorSpace=T.SRGBColorSpace;
 scene.environmentIntensity=.235;
 e25RaiseXiangsiLibrarySide();
 // 必须在东侧湖内抬升完成后执行：陆地缓坡需读取已经建立的真实岸线半径。
 const sportGrade=seatSports(objects['跑道 · 球场 · 游泳池'].geometry);
 e25LowerXiangsiRoad();
 riverside43();resetSchoolSteps69();seatRoads48(sportGrade);paintRoads30(await lanes30Promise);
 e25ImproveLakeReflection();
 // The web export stores loose ground petals as individual quads and hexagon fans.
 // Remove the baked layer before tiling. The animated crown meshes stay intact.
 for(const [name,o] of Object.entries(objects)){
  const sides=name==='行道树 · 湖岸 · 山林.002'?8:/^紫荆(路|花大道) · 盛花 /.test(name)?4:0;
  if(!sides)continue;
  const g=o.geometry,ix=g?.index?.array,stride=sides===8?18:6;
  if(!ix||ix.length*sides!==g.attributes.position.count*stride||ix.length%stride)continue;
  g.setIndex([])
 }
 plantLitter102();addCrownFlakes98();e25BuildFallingPetals();

 finishStreets33();
 e25RepairCanteenFront(await frontages99);study.reindexGround();study.reindexGround=null;buildVolumes();
 e25BuildCanteenTrees();
 fitCourts30();
 e25InstallSportsVolumes(); installGround33();
 const support99=supportedHeight;
 supportedHeight=function(x,y){
  const value=support99(x,y),cuts=collisionTiles.get(collisionKey(x,y))?.cleared99;
  if(!cuts)return value;
  const level=laneHeight48(x,y);
  if(!Number.isFinite(level)||Math.abs(value-level)>.38)return value;
  for(const [X,Y,u,v,s,t,inv] of cuts){
   const a=((x-X)*t-(y-Y)*s)*inv,b=(u*(y-Y)-v*(x-X))*inv;
   if(a>=0&&b>=0&&a+b<=1)return level
  }
  return value
 };
 study.plantAfterGrade();study.plantAfterGrade=null;
 seatLakeLamps(objects["街道 · 白色弯臂与灯罩"]);prepareWalkTiles72();buildSurfaces76();shoreSetup74();indexArtsCourt();alignContacts();seatMonument();buildFoodDoors();buildResidenceFronts();setupSharing();e25ConfigureWideRiders();
 // Slab undersides share their vertices and stay in the model.
 let freedBottomBytes=0,freedBottomTriangles=0;
 let leafPointsBefore=0,leafPointsAfter=0,leafTextureBytes=0;
 const leafPointScaleBoost=1.16,grassScaleBoost=1.18;
 let grassInstancesBefore=0,grassInstancesAfter=0,willowInstancesBefore=0,willowInstancesAfter=0,willowSouthBefore=0,willowSouthAfter=0;
 let branchLodsRepaired=0,branchSpikeTrianglesRemoved=0;
 let shrubSpikeLodsReplaced=0,shrubInstancesBefore=0,shrubInstancesAfter=0,foliagePBRMaterials=0;
 let hybridFoliagePrototypes=0,hybridTrianglesBefore=0,hybridTrianglesAfter=0;
 let hybridOuterTriangles=0,hybridInnerTriangles=0,hybridSyntheticMidPrototypes=0;
 let hybridBytesBefore=0,hybridBytesAfter=0,hybridDroppedMidMeshes=0;const hybridFoliageReport=[];
 // Uniformly compact leaf points (not a draw-range truncation): retain roughly
 // half, enlarge each remaining cluster slightly, and cover a wider crown area.
 let leafSeed=41;
 for(const pts of foliage.children){
  const old=pts.geometry,p=old?.attributes?.position,t=old?.attributes?.tint,r=old?.attributes?.roll;
  const count=p?.count||0;leafPointsBefore+=count;if(!count||!t||!r)continue;
  const ratio=pts.material===leafMaterial ? .52 : .78;
  const pp=new Float32Array(count*3),tt=new Float32Array(count*4),rr=new Float32Array(count);let out=0;
  for(let i=0;i<count;i++){
   if(((Math.imul(i+leafSeed,2654435761)>>>0)/4294967296)>=ratio)continue;
   pp.set(p.array.subarray(i*3,i*3+3),out*3);tt.set(t.array.subarray(i*4,i*4+4),out*4);
   tt[out*4+3]*=leafPointScaleBoost;rr[out]=r.array[i];out++
  }
  leafSeed+=97;leafPointsAfter+=out;
  const fresh=new T.BufferGeometry();fresh.setAttribute('position',new T.BufferAttribute(pp.slice(0,out*3),3));
  fresh.setAttribute('tint',new T.BufferAttribute(tt.slice(0,out*4),4));fresh.setAttribute('roll',new T.BufferAttribute(rr.slice(0,out),1));
  fresh.userData.e25LeafFullCount=out;
  fresh.computeBoundingSphere();fresh.boundingSphere.radius+=12;pts.geometry=fresh;old.dispose()
 }
 if(leafMaterial?.uniforms?.atlasLeaves)leafTextureBytes+=e25DownscaleCanvasTexture(leafMaterial.uniforms.atlasLeaves.value,144);
 if(typeof canopyMaps!=='undefined')for(const tex of canopyMaps.values())leafTextureBytes+=e25DownscaleCanvasTexture(tex,384);
 // Slightly reduce lawn-tuft distribution and willow twig density with a
 // stable, spatially uniform hash. The PBR lawn base remains continuous.
 for(const item of linked){
  const name=item.parts[0]?.name||'';
  // 紫荆花树有独立的花冠、花色和10 cm花形逻辑，明确排除。
  // 其余阔叶树、池杉、垂柳、灌木与苏铁使用同一种“外细内粗”混合几何：
  // 把原近景的外表层和木色骨架保留下来，内部叶片降到中景级稀疏度，
  // 随后将原近景/中景两个层级合并成一个近中景层，只保留远处轮廓层。
  const willowModel=/垂柳/.test(name);
  const hybridTarget=!/(?:紫荆|五瓣花|花序|花梗)/.test(name)&&/(?:阔叶树|池杉|簇生枝叶|苏铁)/.test(name);
  if(willowModel&&item.parts.length>2){
   // 同一连续垂枝用于近中景，远处改用交叉的透明叶片。
   const near=item.parts[0],oldNear=near.geometry,oldMid=item.parts[1],far=item.parts[item.parts.length-1],oldBase=item.baseRanges||item.ranges;
   const before=e25GeometryBytes(oldNear)+e25GeometryBytes(oldMid.geometry),after=e25GeometryBytes(oldNear);
   const trianglesBefore=(oldNear.index?.count||oldNear.attributes.position.count)/3+(oldMid.geometry.index?.count||oldMid.geometry.attributes.position?.count||0)/3;
   const trianglesAfter=(oldNear.index?.count||oldNear.attributes.position.count)/3;
   if(oldMid.geometry!==oldNear)oldMid.geometry.dispose();if(oldMid.material!==near.material&&oldMid.material!==far.material)oldMid.material?.dispose?.();
   oldMid.removeFromParent();oldMid.instanceMatrix?.dispose?.();
   willowDistanceMesh(far,oldNear);
   item.parts.length=0;item.parts.push(near,far);item.baseRanges=[oldBase[1],oldBase[oldBase.length-1]];item.ranges=item.baseRanges.slice();
   hybridFoliagePrototypes++;hybridTrianglesBefore+=trianglesBefore;hybridTrianglesAfter+=trianglesAfter;hybridOuterTriangles+=trianglesAfter;hybridDroppedMidMeshes++;
   hybridBytesBefore+=before;hybridBytesAfter+=after;
   hybridFoliageReport.push({name,before:trianglesBefore,after:trianglesAfter,outer:trianglesAfter,inner:0,midSource:climate.frame29?'curved-willow':'original-clean-willow',materials:1,geometryCount:2,parts:item.parts.map(o=>o.name),ranges:item.baseRanges})
  }
  if(hybridTarget){
   const near=item.parts[0],oldNear=near.geometry,oldNearMat=near.material;
   const oldMid=item.parts.length>2?item.parts[1]:null;
   const officialMid=/阔叶树|垂柳/.test(name)&&oldMid?.geometry&&oldMid.geometry!==oldNear?oldMid:null;
   const hybrid=e25BuildHybridFoliageGeometry(oldNear,officialMid?.geometry||null);
   if(hybrid){
    // 阔叶树中景有独立叶片贴图和透明度，保留两套材质并按几何组提交；
    // 池杉、灌木、苏铁内芯与外壳同材质，合并成单次材质绘制。
    const keepMidMaterial=officialMid?.material&&officialMid.material!==oldNearMat&&(officialMid.material.map||officialMid.material.alphaTest>.01)?officialMid.material:null;
    const hybridMaterial=keepMidMaterial?[oldNearMat,keepMidMaterial]:oldNearMat;
    if(Array.isArray(hybridMaterial)){hybrid.geometry.addGroup(0,hybrid.outerTriangles*3,0);hybrid.geometry.addGroup(hybrid.outerTriangles*3,hybrid.innerTriangles*3,1)}
    near.geometry=hybrid.geometry;near.material=hybridMaterial;
    const dropped=item.parts.length>2?item.parts.slice(1,-1):[],far=item.parts[item.parts.length-1];
    const oldBase=item.baseRanges||item.ranges;
    const disposeGeometry=new Set([oldNear]),disposeMaterial=new Set([oldNearMat]);
    for(const part of dropped){
     if(part.geometry&&part.geometry!==oldNear&&part.geometry!==far?.geometry)disposeGeometry.add(part.geometry);
     if(part.material&&part.material!==oldNearMat&&part.material!==far?.material&&part.material!==keepMidMaterial)disposeMaterial.add(part.material);
     part.removeFromParent();part.instanceMatrix?.dispose?.();hybridDroppedMidMeshes++
    }
    for(const g of disposeGeometry)g.dispose?.();
    for(const m of disposeMaterial)m.dispose?.();
    if(dropped.length&&item.parts.length>2){
     item.parts.length=0;item.parts.push(near,far);
     // ranges[1] 原本是“中景→远景轮廓”的切换距离；合并后近景和粗中景
     // 共用同一几何，因此从角色脚下一直用到这个距离才切远景轮廓。
     item.baseRanges=[oldBase[1],oldBase[oldBase.length-1]];item.ranges=item.baseRanges.slice()
    }
    hybridFoliagePrototypes++;hybridTrianglesBefore+=hybrid.trianglesBefore;hybridTrianglesAfter+=hybrid.trianglesAfter;
    hybridOuterTriangles+=hybrid.outerTriangles;hybridInnerTriangles+=hybrid.innerTriangles;if(hybrid.syntheticMid)hybridSyntheticMidPrototypes++;
    hybridBytesBefore+=hybrid.beforeBytes;hybridBytesAfter+=hybrid.afterBytes;
    hybridFoliageReport.push({name,before:hybrid.trianglesBefore,after:hybrid.trianglesAfter,outer:hybrid.outerTriangles,inner:hybrid.innerTriangles,midSource:hybrid.syntheticMid?'synthetic-mid':'original-mid',materials:Array.isArray(hybridMaterial)?2:1,geometryCount:item.parts.length,parts:item.parts.map(o=>o.name),ranges:item.baseRanges||item.ranges})
   }
  }
  if(/样丛/.test(name)){
   const total=item.p.length/3;let kept=0;
   const keep=i=>((Math.imul(i+91,2654435761)>>>0)/4294967296)<.42;
   // Fewer, larger tufts cover more ground per remaining cluster and extend
   // from 14 m to 18 m while the continuous PBR lawn supplies the broad base.
   for(let i=0;i<total;i++){
    const k=i*16;item.matrices[k]*=grassScaleBoost;item.matrices[k+1]*=grassScaleBoost;item.matrices[k+2]*=grassScaleBoost;
    item.matrices[k+4]*=grassScaleBoost;item.matrices[k+5]*=grassScaleBoost;item.matrices[k+6]*=grassScaleBoost;
    item.matrices[k+8]*=grassScaleBoost;item.matrices[k+9]*=grassScaleBoost;item.matrices[k+10]*=grassScaleBoost
   }
   if(item.ranges.length===1)item.ranges[0]=Math.max(item.ranges[0],18);
   item.baseRanges=item.ranges.slice();
   grassInstancesBefore+=total;
   for(const tile of item.tiles)tile.items=tile.items.filter(j=>{const mx=item.p[j],my=-item.p[j+2],wet=e25InXiangsiLiftedWater(mx,my),ok=keep(j/3)&&!wet;if(wet)e25XiangsiLift.grassInstances++;
    if(!ok||item.p[j+1]<-30||inMonument(mx,my,.18))return false;
    const h=site.soil(mx,-my,true);
    if(h===undefined||laneHeight48(mx,my)!=null||deckHeight(mx,my)!=null)return false;
    item.matrices[j/3*16+13]=item.p[j+1]=h-.016;
    kept++;return true});
   compactGrass(item,kept,Math.ceil(item.baseRanges[0]*Math.sqrt(Math.max(...e25Quality.map(q=>q.detail))))+1);
   grassInstancesAfter+=kept
  }else if(/垂柳/.test(name)){
   // 新挂点已经精简，不能再随机删除整束，否则枝端会露出孤立的木梢。
   const total=item.p.length/3;let kept=0;
   const keep=i=>!!climate.frame29||((Math.imul(i+193,2654435761)>>>0)/4294967296)<.82;
   willowInstancesBefore+=total;
   for(let i=0;i<total;i++)if(Math.hypot(item.p[i*3]-310,item.p[i*3+2]-804)<145)willowSouthBefore++;
   for(const tile of item.tiles)tile.items=tile.items.filter(j=>{
    const ok=keep(j/3);if(ok){kept++;if(Math.hypot(item.p[j]-310,item.p[j+2]-804)<145)willowSouthAfter++}return ok
   });
   willowInstancesAfter+=kept
  }else if(/簇生枝叶/.test(name)){
   // 灌木近中景已由上面的混合几何合并；这里只稀疏整株数量。
   shrubSpikeLodsReplaced++;
   // Trim roughly one quarter of whole shrub instances uniformly; the PBR
   // leaf-point cloud is independently thinned to 64% above.
   const total=item.p.length/3;let kept=0,keep=i=>((Math.imul(i+337,2654435761)>>>0)/4294967296)<.75;
   shrubInstancesBefore+=total;
   for(const tile of item.tiles)tile.items=tile.items.filter(j=>{const ok=keep(j/3);if(ok)kept++;return ok});
   shrubInstancesAfter+=kept
  }
 }
 // The active render preset chooses the shadow map budget (512/1024/2048).
 const shadowSize=e25QualityProfile().shadow;
 light.shadow.mapSize.set(shadowSize,shadowSize);
 if(light.shadow.map){light.shadow.map.dispose();light.shadow.map=null}
 light.shadow.normalBias=.026;light.shadow.bias=-.00016;
 let pbr=0,casters=0;
 const seen=new Set();
 const plantName=/(?:阔叶树|池杉|垂柳|簇生枝叶|样株|紫荆|渐细枝干|花序|花梗|行道树|树干|乔木)/;
 const buildingName=/(?:楼|馆|学院|公寓|宿舍|食堂|餐厅|中心|礼堂|看台|塔|大门|校门)/;
 scene.traverse(o=>{
  if(!o.isMesh)return;
  // 混合几何的阔叶树使用 [近景外壳, 中景内芯] 两套材质，两套都要接入PBR。
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m?.isMeshStandardMaterial)continue;
   if(!m.userData.petalAtlas&&plantName.test(o.name)&&e25ApplyPBRPack(m,.28,o.name==='行道树 · 湖岸 · 山林.005'||/柳.*(枝干|树干|主枝)/.test(o.name)?'willowWood':/垂柳/.test(o.name)?'willow':/行道树|渐细枝干|树干|阔叶树|池杉|补枝|乔木/.test(o.name)?'wood':'auto'))foliagePBRMaterials++;
   if(!plantName.test(o.name)&&buildingName.test(o.name)&&!e25BuildingRough.has(m)){
    if(m.flatShading)alignFacadeShadow(m);
    e25BuildingRough.set(m,{rough:m.roughness??.76,env:m.envMapIntensity??1});e25BuildingMaterials.push(m)
   }
   if(!seen.has(m)){
    seen.add(m);pbr++;
    if(m.userData.petalAtlas){m.roughness=.92;m.metalness=0;m.envMapIntensity=.84}
    else if('envMapIntensity' in m)m.envMapIntensity=clamp(Math.max(m.envMapIntensity??1,1.2),.9,1.8)
   }
  }
  if((o.isInstancedMesh||o.isMesh)&&/(?:阔叶树|池杉|垂柳|簇生枝叶|苏铁|行道树|紫荆|渐细枝干)/.test(o.name)&&!/(?:样丛|花草|花丛)/.test(o.name)){
   o.castShadow=true;casters++
  }
 });
 // The GPU leaf-card points also consume the same existing ARM pack as a
 // micro-roughness/shading grain so they share the branches' PBR response.
 let leafAtlasPBR=false;
 if(leafMaterial?.fragmentShader&&!leafMaterial.fragmentShader.includes('e25LeafArm')){
  leafMaterial.uniforms.e25LeafArm={value:e25TreeMaps?.leafArm||finishMaps[5]};
  leafMaterial.fragmentShader='uniform sampler2D e25LeafArm;\n'+leafMaterial.fragmentShader.replace(
   'vec3 litLeaf=tone*mix(.21,1.63,col.g)',
   'float leafArmGrain=texture2D(e25LeafArm,gl_PointCoord*.82+vec2(.13,.27)).g;\n    vec3 litLeaf=tone*mix(.21,1.63,col.g)*mix(.77,1.08,leafArmGrain)'
  );
  leafMaterial.customProgramCacheKey=()=>'e25-leaf-pbr';
  leafMaterial.needsUpdate=true;leafAtlasPBR=true
 }
 leafAtlasPBR=leafMaterial?.fragmentShader?.includes('e25LeafArm')||leafAtlasPBR;
  for(const item of linked){
  if(!/(?:阔叶树|池杉|垂柳|簇生枝叶|苏铁)/.test(item.parts[0]?.name||''))continue;
   // 混合近中景层负责真实树影；合并后的远轮廓层不进入阴影通道。
   const detailed=item.parts.length===2?1:2;
   for(const partMesh of item.parts.slice(0,detailed)){partMesh.castShadow=true;casters++}
 }
 for(const o of world.children)if(/双坡屋顶|屋檐|檐口/.test(o.name)){o.castShadow=true;casters++}
 const fineDetail=/窗扇|窗框|栏杆|扶手|门把|排水沟|路缘石|道路标线|车道标线|灯罩|弯臂|井盖|垃圾桶|长椅|座椅|花梗|花序|标牌|提示牌|装饰/;
 for(const o of world.children){
  // 分块网格由 walkChunks 逐格剔除。按整张地图中心距离会让近处人行道消失。
  if(!o.isMesh||o.isInstancedMesh||clickable.includes(o)||!o.geometry||!fineDetail.test(o.name)||walkChunks.some(([parent])=>parent===o))continue;
  const g=o.geometry;g.computeBoundingSphere();
  const r=g.boundingSphere.radius;
  // Anything under ~7 m radius is already sub-pixel beyond roughly 100 m.
  const maxDistance=(r<1.2?46:r<3.2?72:r<7?112:190)*middleScale(hardwareProfile);
  e25ViewDetails.push({mesh:o,sphere:g.boundingSphere.clone(),maxDistance})
 }
 // 所有道路、人行道、广场与铺装必须接收实时树影。
 world.traverse(o=>{if(o.isMesh&&/道路与人行道|人行道|广场|铺装|步道|停车场/.test(o.name)&&!/标线|标牌|文字|侧壁|底面/.test(o.name))o.receiveShadow=true});
 lakeside31();
 campusReceivers28();
 avenueLightField28();
 e25ViewDetails.sort((a,b)=>a.maxDistance-b.maxDistance);
 for(const fx of [life.walkFx,life.farFx,life.fx])e25PatchPost(fx);
 // Static normals use normalized 16-bit components. Preserve shared attributes.
 const packedNormals=new WeakMap();
 world.traverse(o=>{
  const g=o.geometry,n=g?.attributes.normal;
  if(!n||n.isInterleavedBufferAttribute||!(n.array instanceof Float32Array)||n.itemSize!==3||
     n.count<256||n.usage!==T.StaticDrawUsage||o.isSkinnedMesh||g.morphAttributes.normal)return;
  let packed=packedNormals.get(n);
  if(!packed){
   const a=n.array,b=new Int16Array(a.length);
   for(let i=0;i<a.length;i++)b[i]=Math.round(Math.max(-1,Math.min(1,a[i]))*32767);
   packed=new T.BufferAttribute(b,3,true);packedNormals.set(n,packed)
  }
  g.setAttribute('normal',packed)
 });
 finishCampusSurfaces();e25BuildQualityUI();window.__e25VisualsReady=true;setWalkQuality(walkQuality,false);
 sunTile='';r.shadowMap.needsUpdate=true;applyClimate();dirty=true;
  window.visualEnhanceAudit=()=>{const q=e25QualityProfile(),leafRendered=foliage.children.reduce((n,p)=>{const full=p.geometry?.userData?.e25LeafFullCount||p.geometry?.attributes?.position?.count||0,draw=p.geometry?.drawRange?.count??Infinity;return n+Math.min(full,draw)},0);const mr=e25BuildingMaterials.map(m=>m.roughness);return {quality:{level:walkQuality,name:q.name,memory:q.memory,note:q.note,pixelRatio:+r.getPixelRatio().toFixed(3),detailScale:+detailScale.toFixed(3),walkScale:+walkScale.toFixed(3),shadow:q.shadow,shadowRadius:q.shadowRadius,snowRatio:q.snow,clarity:q.clarity,world:q.world,lamps:q.lamps,foliageDensity:q.foliage,reflection:q.reflection,roughMul:q.roughMul,roughAdd:q.roughAdd,buildingEnv:q.env},toneMapping:r.toneMapping,exposure:r.toneMappingExposure,environment:scene.environmentIntensity,shadowMap:[light.shadow.mapSize.x,light.shadow.mapSize.y],shadowRadius:light.shadow.radius,reflectionTarget:[life.rt.width,life.rt.height],lakeReflectionEnhanced:e25LakeReflectionEnhanced,buildingMaterials:e25BuildingMaterials.length,buildingRough:mr.length?[+Math.min(...mr).toFixed(3),+Math.max(...mr).toFixed(3)]:[],pbrMaterials:pbr,treeShadowCasters:casters,lampCount:climate.e25LampPool?.length||0,lampPools:climate.e25LampPools?.filter(m=>m.visible).length||0,lampIntensity:climate.e25LampPool?.filter(l=>l.visible && l.intensity>0).map(l=>Math.round(l.intensity))||[],viewDetailMeshes:e25ViewDetails.length,viewDetailsCulled:e25ViewCulled,leafPointsBefore,leafPointsAfter,leafPointsRendered:leafRendered,leafPointsSaved:leafPointsBefore-leafPointsAfter,leafPointScaleBoost,leafTextureBytes,leafRange:leafMaterial?.uniforms?.leafRange?.value.toArray()||[],grassInstancesBefore,grassInstancesAfter,grassScaleBoost,grassRange:linked.filter(x=>/样丛/.test(x.parts[0]?.name||'')).map(x=>x.ranges[0]),willowInstancesBefore,willowInstancesAfter,willowSouthBefore,willowSouthAfter,branchLodsRepaired,branchSpikeTrianglesRemoved,hybridFoliageRule:e25HybridFoliageRule,hybridFoliagePrototypes,hybridTrianglesBefore,hybridTrianglesAfter,hybridTrianglesSaved:hybridTrianglesBefore-hybridTrianglesAfter,hybridOuterTriangles,hybridInnerTriangles,hybridSyntheticMidPrototypes,hybridBytesBefore,hybridBytesAfter,hybridBytesSaved:hybridBytesBefore-hybridBytesAfter,hybridDroppedMidMeshes,hybridFoliageReport,flowerCrownRefill:{...flowerCrownRefill},flowerCrownCenters:flowerCrownCenters.length,bauhiniaCrownTwigs:e25BauhiniaTwigs,fallingPetals:e25FallingPetals?{count:e25FallingPetals.count,visible:e25FallingPetals.points.visible,opacity:+e25FallingPetals.mat.opacity.toFixed(3),blend:+e25PetalBlend.toFixed(3),inside:e25OnZijingRoad(px,py),positionsUpdated:e25FallingPetals.geo.attributes.position.needsUpdate,sample:Array.from(e25FallingPetals.positions.slice(0,9)).map(v=>+v.toFixed(2))}:null,zijingRoad:{newName:!!db.find(d=>d[0]==='紫荆路'),oldName:!!db.find(d=>d[0]==='紫荆花大道'),searched:lookup('紫荆路')?.[0]||'',dom:Array.from(document.querySelectorAll('option')).some(o=>o.textContent==='紫荆路')},riderFleet:e25RiderFleet?{total:e25RiderFleet.total,routes:e25RiderFleet.routes.map(x=>x.name),loaded:e25RiderFleet.loaded,activeRoutes:e25RiderFleet.activeRoutes,loadRadius:e25RiderFleet.loadRadius,inScene:transit.riders.filter(a=>a.root.parent===scene).length}:null,sportsVolumes:{...e25SportsAudit},canteenRepair:{...e25CanteenRepair},canteenTrees:{...e25CanteenTrees},signCleanup:{...e25SignCleanup},shrubSpikeLodsReplaced,shrubInstancesBefore,shrubInstancesAfter,foliagePBRMaterials,treeTexturePack:!!e25TreeMaps,leafAtlasPBR,freedBottomTriangles,freedBottomBytes,rendererMemory:{...r.info.memory},jsHeap:performance.memory?.usedJSHeapSize||0}}
 window.__warmReady=false;
 // Compile against the same linear render target used for both camera modes.
 // Compiling against the canvas would leave all the offscreen variants cold.
 const prevTarget=r.getRenderTarget();
 try{
  if(!scene.fog)scene.fog=new T.FogExp2(0xc5dae8,.001);
  models76();
  updateLampLights(controls.target);
  const posts=[life.walkFx??=makePost(true),life.farFx??=makePost(true),life.fx??=makePost()];
  r.setRenderTarget(posts[0].target);
  const ready=r.compileAsync(scene,cam);
  r.setRenderTarget(prevTarget);
  await Promise.all([ready,...posts.map(fx=>r.compileAsync(fx.post,fx.ortho))]);
  // A compile alone does not upload vertex buffers or textures. Prime the
  // opening zoom footprint once, offscreen, without advancing game time.
  const probe=cam.clone(),shadow=r.shadowMap.needsUpdate;
  probe.position.sub(controls.target).setLength(980).add(controls.target);
  probe.near=6;probe.updateProjectionMatrix();
  syncLOD();updateWalkDetail();e25UpdateViewDetails();
  const target=posts[1].target;
  try{
   const shadowCamera=light.shadow.camera;
   const cx=Math.round(controls.target.x/124)*124,cz=Math.round(controls.target.z/124)*124;
   light.target.position.set(cx,0,cz);light.position.copy(light.target.position).addScaledVector(sunshine,701);
   Object.assign(shadowCamera,{left:-526,right:526,bottom:-526,top:526,near:.5,far:1402});
   shadowCamera.updateProjectionMatrix();r.shadowMap.needsUpdate=true;
   target.setSize(128,80);r.setRenderTarget(target);r.render(scene,probe)
  }finally{r.setRenderTarget(prevTarget);r.shadowMap.needsUpdate=shadow}
 }catch(e){console.warn('shader warm-up',e)}
 finally{
  r.setRenderTarget(prevTarget);
  window.__warmReady=true;r.shadowMap.needsUpdate=true;dirty=true;
  const prepareBag=()=>{
   const K=kit76;
   if(K.open||K.display||!K.templates?.[activeProfile?.avatar]||document.hidden)return;
   try{
    category77(0,'');
    const {renderer,stage,camera}=K.display;
     camera.position.set(0,2.41,-7);camera.lookAt(0,.91,0);
     renderer.compileAsync(stage,camera).then(()=>{
      if(K.open||K.display.id!==''||document.hidden)return;
      // Prime the actual preview size without opening a modal or moving focus.
      K.panel.classList.add('prewarm');
      try{paint77()}finally{K.panel.classList.remove('prewarm')}
     }).catch(()=>{})
   }catch(e){console.warn('工具预览将在打开时加载',e)}
  };
  if(window.requestIdleCallback)requestIdleCallback(prepareBag,{timeout:2300});
  else setTimeout(prepareBag,1100)
 }
}


function southStreetTrees(g,arr){
 const gate=g.nodes.find(n=>n.name==='南门 · 入口乔木');
 const types=g.nodes.filter(n=>/^阔叶树样株 [0-5]$/.test(n.name)&&n.extensions?.EXT_mesh_gpu_instancing);
 if(!gate||!types.length)return new Map();
 const coords=arr(g.meshes[gate.mesh].primitives[0].attributes.POSITION),sites=new Map(),overrides=new Map();
 for(let i=0;i<coords.length;i+=3){
  if(coords[i+1]>.6)continue;
  const x=Math.round(coords[i]),z=Math.round(coords[i+2]),key=x+','+z;
  if(!sites.has(key))sites.set(key,[x,coords[i+1],z])
 }
 const rows=[...sites.values(),...parkGroves43];
 for(const [j,n] of types.entries()){
  const a=n.extensions.EXT_mesh_gpu_instancing.attributes;
  for(const [attr,size] of [['TRANSLATION',3],['ROTATION',4],['SCALE',3]]){
   const id=a[attr],src=arr(id),out=[...src];
   for(let i=j;i<rows.length;i+=types.length){
    const angle=i*1.2;
    if(size===4)out.push(0,Math.sin(angle),0,Math.cos(angle));
    else if(attr==='TRANSLATION')out.push(...rows[i]);
    else out.push(1.04,1.22+.05*(i%4),1.04)
   }
   overrides.set(id,new Float32Array(out))
  }
 }
 // 清理旧树的独立冠层实例，保留低矮花坛与地被。
 for(const n of g.nodes){
  const a=n.extensions?.EXT_mesh_gpu_instancing?.attributes;
  if(!a||!n.name.includes('簇生枝叶'))continue;
  const coords=arr(a.TRANSLATION),drop=[];
  for(let j=0;j<coords.length;j+=3){
   const x=coords[j],z=coords[j+2];
   if(coords[j+1]>2&&x>267&&x<365&&z>743&&z<822)drop.push(j/3)
  }
  if(!drop.length)continue;
  const skip=new Set(drop);
  for(const id of Object.values(a)){
   const src=arr(id),size=src.length/(coords.length/3);
   if(!Number.isInteger(size))continue;
   const dst=new src.constructor(src.length-drop.length*size);
   for(let j=0,k=0;j<coords.length/3;j++)if(!skip.has(j)){
    dst.set(src.subarray(j*size,(j+1)*size),k);k+=size
   }
   overrides.set(id,dst)
  }
 }
 if(rows.length)g.nodes=g.nodes.filter(n=>n!==gate);
 window.southGateTreeCount=sites.size;
 return overrides
}

// 在实例分块前补齐湖侧行道树，保留外排的树种、朝向、尺度和自然株距。
function lakeStreetTrees(g,arr,extra){
 const pairs=e25XiangsiGrade.treePairsDetail=[];
 for(const n of g.nodes){
  if(!/^阔叶树样株 [0-7]$/.test(n.name))continue;
  const a=n.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!a)continue;
  const p=arr(a.TRANSLATION),scale=arr(a.SCALE),rows=[];
  for(let i=0;i<p.length;i+=3){
   const x=p[i],y=-p[i+2];
   if(x<450||x>530||y<129||y>291||!scale[i])continue;
   const q=e25OsmNearest(e25OsmRoad.main,x,y);
   if(x<q.x||q.dist<6||q.dist>10.6||y<137&&q.dist>9)continue;
   const u=q.x-q.ty*8.65,v=q.y+q.tx*8.65;
   if(pairs.some(t=>Math.hypot(t.inner[0]-u,t.inner[1]-v)<5))continue;
   rows.push([i/3,u,v]);pairs.push({name:n.name,outer:[x,y],inner:[u,v],axis:[q.x,q.y]})
  }
  if(!rows.length)continue;
  for(const [attr,size] of [['TRANSLATION',3],['ROTATION',4],['SCALE',3]]){
   const id=a[attr],src=arr(id),dst=new Float32Array(src.length+rows.length*size);dst.set(src);
   rows.forEach(([idx,u,v],k)=>{
    const j=src.length+k*size;
    if(attr==='TRANSLATION')dst.set([u,e25XiangsiGrade.level,-v],j);
    else dst.set(src.subarray(idx*size,idx*size+size),j)
   });
   extra.set(id,dst)
  }
 }
 e25XiangsiGrade.treePairs=pairs.length
}
// 每株垂柳的枝干与其三组垂枝来自同一导出顺序。以刷白段为识别点，整株平移。
function seatLakeWillows(){
 const tree=objects['行道树 · 湖岸 · 山林.005']||world.getObjectByName('行道树 · 湖岸 · 山林.005');
 if(!tree?.geometry)return;
 const g=tree.geometry,v=g.attributes.position,c=g.attributes.color.array,roots=[];
 for(let i=0;i<v.count;i++)if(c[4*i]===141&&(i===0||c[4*i-4]!==141))roots.push(i);
 if(!roots.length)return;
 const sprays=linked.filter(t=>/^相思湖垂柳/.test(t.parts[0]?.name));
 const anchors=[];
 for(let i=0;i<roots.length;i++){
  const first=roots[i],end=roots[i+1]??v.count;
  let x=0,z=0,n=0,bottom=Infinity;
  for(let k=first;k<end&&c[k*4]===141;k++){
   x+=v.getX(k);z+=v.getZ(k);n++;bottom=Math.min(bottom,v.getY(k))
  }
  x/=n;z/=n;
  const floor=e25NewTerrainAt(x,-z),dy=floor===undefined?0:clamp(floor-.085-bottom,-.35,.48);
  anchors.push({x,z,dy});
  for(let k=first;k<end;k++)v.setY(k,v.getY(k)+dy)
 }
 v.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
 let moved=0;
 for(const t of sprays){
  const count=t.p.length/3;
  for(let j=0;j<count;j++){
   let a=anchors[Math.floor(j*anchors.length/count)];
   if(Math.hypot(t.p[j*3]-a.x,t.p[j*3+2]-a.z)>5)continue;
   t.p[j*3+1]=t.matrices[j*16+13]+=a.dy;moved++
  }
 }
 e25XiangsiGrade.willows={trees:anchors.length,branches:moved}
}

// 以灯座为锚点整体移动灯身、弯臂和发光面；不允许沿高度场拉歪灯杆。
function seatLakeLamps(o){
 if(!o||!climate.lampSites)return;
 const g=o.geometry,v=g.attributes.position,col=g.attributes.color.array,starts=[];
 for(let i=0;i<v.count;i++)if(col[4*i]===61&&(i===0||col[4*i-4]!==61))starts.push(i);
 let count=0,lights=0;
 for(let i=0;i<starts.length;i++){
  const start=starts[i],end=starts[i+1]??v.count;
  if(end-start<100)continue;
  let x=0,z=0,n=0,base=Infinity;
  for(let j=start;j<end&&col[4*j]===61;j++){
   x+=v.getX(j);z+=v.getZ(j);n++;base=Math.min(base,v.getY(j))
  }
  x/=n;z/=n;
  const h=supportedHeight(x,-z),dy=h-.035-base;
  if(!Number.isFinite(dy))continue;

  let head;
  for(let j=start;j<end;j++){
   if(col[4*j]===168&&col[4*j+1]===161)head=new V().fromBufferAttribute(v,j);
   v.setY(j,v.getY(j)+dy)
  }
  count++;
  if(head){
   const id=climate.lampSites.findIndex(([u,t,y])=>Math.abs(u-head.x)<.7&&Math.abs(t+head.z)<.7&&Math.abs(y-head.y)<.7);
   if(id>=0){
    const pt=climate.lampSites[id];pt[2]+=dy;
    climate.lamps.geometry.attributes.position.setY(id,pt[2]);
    climate.bulbs.instanceMatrix.array[id*16+13]=pt[2];lights++
   }
  }
 }
 v.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
 climate.lamps.geometry.attributes.position.needsUpdate=true;climate.bulbs.instanceMatrix.needsUpdate=true;
 e25XiangsiGrade.lamps={count,lights}
}
// 远景垂柳沿原枝向下展开，使用交叉的叶串代替整团多面体。
let lakeWillowMap;
function willowDistanceMesh(far,source){
 if(!lakeWillowMap){
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=320;
  const c=canvas.getContext('2d');
  for(let k=0;k<12;k++){
   const u=(k+.5)/12,x=t=>64+(u-.5)*112*(1-Math.exp(-9*t))+.046*128*Math.sin(8*t+k),len=.67+.32*(.5+.5*Math.sin(k*17));
   c.strokeStyle='#635d32';c.lineWidth=1.65;c.beginPath();
   for(let j=0;j<=32;j++){const t=len*j/32;c.lineTo(x(t),319*t)}c.stroke();
   for(let j=1;j<35;j++){
    const t=j*len/35,dir=(j%2?1:-1),a=x(t),b=t*319;
    c.fillStyle=['#688d38','#96ad4d','#54822d','#81a83d','#739a43'][(j+k*2)%5];
    c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+dir*10,b+4,a+dir*9,b+17);c.quadraticCurveTo(a+dir*2,b+10,a,b);c.fill()
   }
  }
  lakeWillowMap=new T.CanvasTexture(canvas);lakeWillowMap.colorSpace=T.SRGBColorSpace
 }
 source.computeBoundingBox();const b=source.boundingBox,v=[],uv=[],ids=[];
 for(let i=0;i<3;i++){
  const a=i*Math.PI/3,dx=Math.cos(a)*.84,dz=Math.sin(a)*.84,k=i*4;
  v.push(-dx,b.min.y,-dz,dx,b.min.y,dz,dx,b.max.y,dz,-dx,b.max.y,-dz);
  uv.push(0,0,1,0,1,1,0,1);ids.push(k,k+1,k+2,k,k+2,k+3)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();
 far.geometry.dispose();far.material.dispose();far.geometry=geo;
 far.material=new T.MeshStandardMaterial({side:T.DoubleSide,map:lakeWillowMap,alphaTest:.29,roughness:.9})
}

// 用低差异序列分层布置花团，保留原来的旋转、大小、花色和两档 LOD。
function balanceCrown28(ids,center,p,tree,variety,rand){
 const n=ids.length,phase=tree*2.17+variety*1.257;
 const width=3.65+.14*Math.sin(tree*1.79),mid=center.top-1.93;
 flowerCrownRefill.trees++;
 for(let k=0;k<n;k++){
  const h=((k+.5+.45*(rand()-.5))/n*2-1)*.965;
  const theta=k*2.399963+phase+(rand()-.5)*.23;
  const rho=(k*.754877666+variety*.21+tree*.372)%1;
  const r=width*Math.sqrt(1-.88*h*h)*Math.cbrt(.035+.965*rho)*(1+.045*Math.cos(theta*5-phase));
  const x=center.x+Math.cos(theta)*r,y=mid+1.98*h,z=center.z+Math.sin(theta)*r;
  // 最近枝头优先，避免跨树挪动与平铺成环。
  let best=k,min=Infinity;
  for(let j=k;j<n;j++){
   const a=ids[j]*3,dx=p[a]-x,dy=p[a+1]-y,dz=p[a+2]-z;
   const d=dx*dx+dy*dy+dz*dz;
   if(d<min){min=d;best=j}
  }
  const m=ids[best]*3;ids[best]=ids[k];
  const retain=Math.min(.24,.38/Math.sqrt(min+.001));
  p[m]=x+(p[m]-x)*retain;p[m+1]=y+(p[m+1]-y)*retain;p[m+2]=z+(p[m+2]-z)*retain;
  clearShades28(p,m);
  // Use the final instanced blossom positions, after slope and lamp adjustments.
  (center.blooms??=[]).push(p[m],p[m+1],p[m+2]);
  flowerCrownRefill.moved++;
  if(h>.6)flowerCrownRefill.apex++;
  if(r<1.25)flowerCrownRefill.core++
 }
}

// 平面着色的校园网格在片元阶段求面法线，不一定有顶点法线。
// 给投影坐标提供有效的上方向，避免零法线归一化，保留原表面着色。
function campusReceivers28(){
 const seen=new Set();
 scene.traverse(o=>{
  if(!o.isMesh)return;
  // 路缘和铺地分块继承父网格语义，防止平行的接缝和地砖互投阴影。
  const name=o.name||o.parent?.name||'';
  if(/^(道路与人行道|道路两侧 · 人行道与路缘石|车道标线与人行横道|环湖步道|山体与校园绿地)|广场铺装|人行铺装|前庭铺地|铺装地面|校园步道/.test(name)){
   o.castShadow=false;o.receiveShadow=true
  }
  if(!o.receiveShadow||o.geometry.attributes.normal)return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m?.isMeshStandardMaterial||seen.has(m))continue;
   seen.add(m);
   const before=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.customProgramCacheKey=()=>key+'-shadow-up28';
   m.onBeforeCompile=function(shader,renderer){
    before.call(this,shader,renderer);
    shader.vertexShader=shader.vertexShader.replace('#include <shadowmap_vertex>',
     T.ShaderChunk.shadowmap_vertex.replace('inverseTransformDirection( transformedNormal, viewMatrix )','vec3(0.,1.,0.)'))
   };
   m.needsUpdate=true
  }
 })
}

// 从模型中读取双侧灯罩，并将原来位于杆脚正上方的估算光源移到出光面。
function findAvenueLamps28(g,arr){
 const n=g.nodes.find(n=>n.name==='紫荆路 · 步道与路灯');
 const groups=climate.zjHeads28=[];
 if(!n)return;
 const a=g.meshes[n.mesh].primitives[0].attributes;
 const p=new T.BufferAttribute(arr(a.POSITION),3),c=new T.BufferAttribute(arr(a.COLOR_0),4);
 for(let i=0;i<p.count;i++){
  if(c.array[i*4]!==231||c.array[i*4+1]!==224||c.array[i*4+2]!==204)continue;
  const x=p.getX(i),z=p.getZ(i),h=p.getY(i);
  let group=groups.find(g=>(x-g.x)**2+(z-g.z)**2<1.44);
  if(!group)groups.push(group={x,z,h,n:0});
  group.n++;group.x+=(x-group.x)/group.n;group.z+=(z-group.z)/group.n;group.h=Math.min(h,group.h)
 }
 // 蓝色灯座确定每支灯臂的朝向，向车道侧延伸，保持灯杆、灯罩和原净高。
 const poles=[];
 for(let i=0;i<p.count;i++){
  if(c.array[i*4]!==21||c.array[i*4+1]!==65||c.array[i*4+2]!==105)continue;
  const x=p.getX(i),z=p.getZ(i);
  let pole=poles.find(q=>(x-q.x)**2+(z-q.z)**2<.25);
  if(!pole)poles.push(pole={x,z,n:0});
  pole.n++;pole.x+=(x-pole.x)/pole.n;pole.z+=(z-pole.z)/pole.n
 }
 for(const g of groups){
  const pole=poles.find(q=>(q.x-g.x)**2+(q.z-g.z)**2<2.25);
  if(!pole)continue;
  const dx=g.x-pole.x,dz=g.z-pole.z,len=Math.hypot(dx,dz);
  if(len<.25)continue;
  const ux=dx/len,uz=dz/len,extra=1.28;
  for(let i=0;i<p.count;i++){
   const col=c.array[i*4];
   if(col!==231&&col!==233)continue;
   const x=p.getX(i),z=p.getZ(i);
   if((x-g.x)**2+(z-g.z)**2>2.89)continue;
   const d=(x-pole.x)*ux+(z-pole.z)*uz;
   const delta=extra*(col===231?1:T.MathUtils.smoothstep(d,.12,len-.12));
   p.setX(i,x+delta*ux);p.setZ(i,z+delta*uz)
  }
  g.x+=extra*ux;g.z+=extra*uz;
  g.pole=pole
 }

}
// 灯头下方不应被低枝堵住，局部抬高花团，外缘平缓过渡。
function clearShades28(p,m){
 for(const g of climate.zjHeads28){
  const dx=p[m]-g.x,dz=p[m+2]-g.z,d=dx*dx+dz*dz;
  if(d>=8.4)continue;
  p[m+1]+=Math.max(0,g.h+1.37-p[m+1])*(1-T.MathUtils.smoothstep(d,2.7,8.4))
 }
}
function alignAvenueLamps28(){
 const groups=climate.zjHeads28;
 climate.zj28=[];
 for(const {x,z,h,pole} of groups){
  let chosen=null,dist=1.8**2;
  for(const q of climate.lampSites){
   const d=(q[0]-(pole?.x??x))**2+(q[1]+(pole?.z??z))**2;
   if(d<dist){dist=d;chosen=q}
  }
  if(!chosen)climate.lampSites.push(chosen=[]);
  chosen[0]=x;chosen[1]=-z;chosen[2]=h-.055;
  climate.zj28.push(chosen)
 }
 climate.zjSites28=new Set(climate.zj28)
}

// Position the actual fixtures before deriving their emitters or slicing road tiles.
// Each offset comes from the opposing kerb on this export's road polygons.
function stagger93(g,arr){
 const routes=[[[1,-11.96,1.025,1],[3,-11.583,3.12,1],[5,-9.948,6.71,1],[7,-9.746,7.055,1],[9,-9.738,7.028,1],[11,-10.551,5.737,1],[14,-2.889,-11.647,1],[17,-0.202,-12.231,1],[19,2.635,-11.712,1],[21,-6.025,10.38,1],[23,-6.511,10.078,1],[25,-7.958,8.99,1],[27,-8.372,8.597,1],[29,-9.357,7.509,1],[31,-10.376,6.032,1],[33,-11.495,3.436,1],[35,-11.697,2.685,1],[37,-11.696,2.684,1],[39,-11.677,2.751,1],[42,11.983,0.443,1],[45,-11.752,-2.432,1],[47,-11.189,-4.343,1],[49,-11.1,-4.561,1],[52,6.019,-10.383,1],[54,6.017,-10.381,1],[57,-7.322,-9.512,1],[59,-7.659,-9.23,1],[61,-7.245,-9.559,1],[65,-11.655,-2.865,1],[67,-11.951,1.056,1],[69,-11.072,4.61,1],[72,1.032,11.929,1],[75,11.026,4.728,1],[77,11.845,-1.705,1],[79,9.885,6.799,1],[84,8.242,8.723,1],[86,8.365,8.596,1],[88,8.963,7.973,1],[92,-4.51,12.188,1],[94,-7.103,10.888,1],[96,-9.646,8.721,1],[98,-9.77,8.63,1],[100,-10.464,7.723,1],[102,-11.344,6.347,1],[106,-7.491,9.374,1],[110,10.961,4.882,1],[112,11.638,2.928,1],[114,11.769,2.329,1],[118,11.781,-2.169,1],[120,11.801,-2.17,1],[123,11.016,-4.73,1],[125,10.468,-5.843,1],[128,7.988,-8.934,1],[142,-0.416,14.99,1],[148,-0.417,14.994,1],[155,2.349,15.344,1],[167,-3.863,-14.495,1],[175,2.907,-14.711,1],[177,-9.594,11.703,1],[180,-11.684,-2.726,1],[182,-11.69,-2.728,1],[184,0.475,11.989,1],[186,-0.016,11.998,1],[206,11.929,-1.3,1],[210,-7.103,-9.675,1],[214,-10.765,5.295,1],[216,-10.252,6.24,1],[219,-11.921,-1.361,1],[221,-9.957,7.803,1],[223,-11.864,-1.795,1],[238,11.026,-4.729,1],[240,11.037,-4.704,1],[242,10.998,-4.794,1],[244,11.001,-4.795,1],[248,13.742,-2.633,1],[250,13.455,-3.849,1],[252,12.88,-5.483,1],[254,11.61,-7.823,1],[256,11.412,-8.11,1],[258,10.281,-9.492,1],[261,8.33,-11.255,1],[263,6.834,-12.213,1],[265,6.795,-12.239,1],[267,9.099,-10.639,1],[269,13.243,-4.549,1],[271,13.385,4.087,1],[273,12.832,5.594,1],[277,7.808,-11.625,1],[279,9.731,-10.065,1],[282,11.864,-7.436,1],[284,13.193,-4.678,1],[286,13.756,-2.585,1],[288,13.97,0.867,1],[290,13.999,-0.019,1],[292,14.0,-0.019,1],[294,10.096,6.492,1],[296,10.096,6.491,1],[298,10.153,6.402,1],[300,10.153,6.403,1],[302,10.154,6.403,1],[304,-2.692,-11.693,1],[306,-2.692,-11.697,1],[308,-3.375,-11.511,1],[310,-3.562,-11.464,1],[312,-3.562,-11.462,1],[316,7.245,9.567,1],[319,-3.705,-11.412,1],[321,-4.084,-11.286,1],[323,-2.37,11.76,1],[326,4.514,11.119,1],[329,4.113,-11.252,1],[331,0.398,-11.977,1],[333,-1.537,-11.901,1]],[[21,13.04,-0.416,0],[22,12.963,1.127,0],[23,10.908,7.183,0],[24,9.807,8.54,0],[25,10.158,8.121,0],[26,10.143,8.138,0],[27,10.149,8.132,0],[28,9.91,8.422,0],[29,8.402,7.106,0],[30,9.864,8.475,0],[31,9.402,9.01,0],[32,8.935,9.467,0],[33,8.307,10.005,0],[34,6.858,11.049,0],[35,5.865,11.606,0],[36,4.647,12.145,0],[37,1.468,8.885,0]]];
 for(const [id,name] of ['街道 · 白色弯臂与灯罩','紫荆路 · 步道与路灯'].entries()){
  const node=g.nodes.find(n=>n.name===name);
  if(!node)continue;
  const a=g.meshes[node.mesh].primitives[0].attributes,p=arr(a.POSITION),c=arr(a.COLOR_0);
  const base=id?21:61,length=id?216:144,starts=[];
  for(let i=0;i<c.length;i+=4)if(c[i]===base&&c[i-4]!==base)starts.push(i/4);
  if(starts.length!==(id?38:336))continue;
  for(const [k,dx,dy,flip] of routes[id]){
   const start=starts[k],end=start+length;
   let x=0,y=0,n=0;
   for(let j=start;j<end&&c[4*j]===base;j++){
    x+=p[3*j];y-=p[3*j+2];n++
   }
   x/=n;y/=n;
   if(id){
    const siteLamp=site.lamps.find(([u,v])=>Math.hypot(u-x,v-y)<.4);
    if(siteLamp){siteLamp[0]+=dx;siteLamp[1]+=dy}
   }
   const dh=contour(x+dx,y+dy)-contour(x,y);
   for(let j=3*start;j<3*end;j+=3){
    p[j]=dx+(flip?2*x-p[j]:p[j]);p[j+1]+=dh;p[j+2]=(flip?-2*y-p[j+2]:p[j+2])-dy
   }
  }
 }
}

// One red channel for the whole campus. Ground receives light on both sides
// of the kerb at any elevation, even outside the dynamic light budget.
function avenueLightField28(...args){return avenueLightField28Impl({climate,world},...args)}



// 相思湖岸。沿用导入的根点、下干倾角和每株树高，树身和垂枝使用同一组连接点。


// 每束只有一个挂点，折线以缓弧过渡到垂直。叶片沿枝条交替生长。




// 校园道路补漆。沿实际坡道顶面插值，不在场景中另铺一层路。
function paintRoads30(...args){return paintRoads30Impl({objects,world,e25ViewDetails},...args)}

// 运动场模型按 GLB 的场地面定位，单位为米。保留异形场地边界、看台、泳池和跑道。


// 从 B 区样板提取一副完整篮架，套用支柱、护垫、篮板、篮圈、编网各自的饰面。

function fitCourts30(...args){return fitCourts30Impl({objects,hoopModel30,study,courtMap30:type=>courtMap30(type,r),field32,world,setupPlay32},...args)}

// 羽状小枝取样自原树冠，沿不同方向舒展。与树身共用实例矩阵和可见范围。


// 清理旧路网在思贤湖主步道外侧露出的断续灰色窄条，保留垂直接入的支路。
function trimPath31(){
 const path=objects['环湖步道 2']?.geometry.attributes.position;
 const road=objects['道路与人行道']?.geometry;if(!path||!road)return;
 const bank=new Map(),p=road.attributes.position,c=road.attributes.color;
 for(let j=0;j<path.count;j++){
  const x=Math.floor(path.getX(j)),z=path.getZ(j);
  if(x>=142&&x<284&&z<266)bank.set(x,Math.max(z,bank.get(x)||0))
 }
 const ix=road.index.array,ids=[];
 for(let i=0;i<ix.length;i+=3){
  const a=ix[i],b=ix[i+1],d=ix[i+2];
  if(c.array[a*c.itemSize]===210){
   const x=(p.getX(a)+p.getX(b)+p.getX(d))/3,z=(p.getZ(a)+p.getZ(b)+p.getZ(d))/3;
   const edge=bank.get(Math.floor(x));
   if(edge&&z>edge-2.55&&z<edge+2.75)continue
  }
  ids.push(a,b,d)
 }
 road.setIndex(ids)
}
// 第十七教学楼南侧的思贤湖步道。复用校园已有的沥青颗粒，保持其他人行道的拼砖。
function lakeside31(...args){return lakeside31Impl({objects,finishMaps,study,climate,cypressMask31,linked,sprays31,invalidate:()=>{dirty=true}},...args)}

// Local sign ownership. Coordinates are east/north metres; keep original UVs and supports.
const street33={obstacles:[],labels:[],doors:new Set(),cache:new Map(),fronts:[],fixtures:[],stairs:[],old:0};
const bays33=new Map();
function fascia33(start,names){
 names.split('|').forEach((s,i)=>{const [text,base,ink]=s.split(':');bays33.set(start+i,{text,base:base&&'#'+base,ink:ink?'#'+ink:'#fff8e8',kind:'店招'})})
}
// Central canteen arcade. Same bay numbers as the physical signs, including upper fasciae.
fascia33(434,'创美便利店:653435|烘焙坊:ba7337|图文快印:285782|益禾堂:246449|校园文创:623952|茶饮:222c38');
fascia33(440,'糕点:98441f|万盛超市:1f4187|奥明眼镜:963231|生活用品:385450');
fascia33(444,'零|食|饮|料|百|货|超市|生活用品');
fascia33(452,'生活超市:a62732|零食饮料:9b3d35|数码电脑:204886|打印复印:803e33|糖水铺:98563c|学友眼镜:8e3232|发型设计:373740|中国联通:ae2832|手机维修:294379');
fascia33(461,'生活超市:9a2939|文具书店:204953|甜品:85583f|春和堂药房:1d6646|水果店:5d6e33|快递服务:2e4762|茶饮:263e38|烘焙坊:a45b35|自助打印:245882|眼镜:623433');
fascia33(471,'万盛超市:1b408c|奥明眼镜:8e222f|验光 配镜:614033|校园快印:304052|打印 · 复印 · 装订:64393c');
for(const [start,main,caption,vertical,tag] of [
 [476,'中国联通','通信服务','校园业务','5G'],[488,'晨光文具','书写 · 文具','学习用品','M&G'],
 [500,'礼品饰品','创意礼品','礼品饰品','礼品'],[512,'校园营业厅','中国电信','宽带业务','5G']]){
 for(let i=0;i<2;i++)fascia33(start+i*5,[tag,...vertical].join('|'));
 if(start<512)fascia33(start+10,main+(start===476?':a92330':':932234')+'|'+caption+':523534')
}
fascia33(522,'校园营业厅:1a4b81|佳丽:eee8d8:8c2633|中国电信:194887|中国电信:134885|CHINA TELECOM:134885');
fascia33(527,'中国移动 5G:185e97|蛋糕烘焙:eae4d8:493b36|瑞幸咖啡:172134|蜜雪冰城:b32530|图书文具:305953|糕点:955338|照相打印:255378|奶茶:296445|糖水铺:8b5232|水果店:45643e|零食专卖:982431');
function signPlan33(name,g){
 if(!/^场景细节\.\d+$/.test(name))return;
 const id=Number(name.slice(5));
 if(id>=43&&id<=67)return {text:['相思湖','思援湖','思进湖','思贤湖','思齐湖'][Math.floor((id-43)/5)],ink:'#fffbeb',base:'#365253',kind:'湖岸'};
 if(bays33.has(id))return bays33.get(id);
 if(id<307||id>374)return;
 g.computeBoundingBox();const c=g.boundingBox.getCenter(new V());let dist=2.5,owner;
 for(const [key,doors] of Object.entries(site.doors))for(const [x,y] of doors){
  const d=Math.hypot(c.x-x,c.z+y);
  if(d<dist){owner=key;dist=d}
 }
 const full=name33(db.find(d=>d[8]===owner));if(!full)return;
 const parts=full.replace(/）$/,'').split(/（| · /);
 street33.doors.add(owner);
 return {text:full,title:parts[0],sub:parts[1],base:'#183d4c',ink:'#fff5d7',kind:'楼名',owner}
}
function signMap33(plan,geo){
 const p=geo.attributes.position,ratio=Math.max(1,Math.hypot(p.getX(1)-p.getX(0),p.getZ(1)-p.getZ(0))/Math.max(.01,Math.abs(p.getY(2)-p.getY(0))));
 const key=[plan.text,plan.base,plan.ink,Math.round(10*ratio)].join('|');
 if(street33.cache.has(key))return street33.cache.get(key);
 const c=document.createElement('canvas');c.width=Math.min(1024,Math.round(144*ratio));c.height=144;
 const ctx=c.getContext('2d'),w=c.width;
 if(plan.base){
  ctx.fillStyle=plan.base;ctx.fillRect(0,0,w,144);
  ctx.strokeStyle='rgba(255,246,211,.55)';ctx.lineWidth=2;ctx.strokeRect(5,5,w-10,134)
 }
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=plan.ink;
 const line=(t,y,h)=>{ctx.font='bold '+h+'px "Microsoft YaHei",sans-serif';ctx.fillText(t,w*.5,y,w*.91)};
 if(plan.sub){line(plan.title,47,73);line(plan.sub,110,43)}else line(plan.title||plan.text,77,plan.base?98:119);
 const map=new T.CanvasTexture(resizeSign87(c,704));map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 map.name=plan.text;street33.cache.set(key,map);return map
}
function auditSign33(name,view,plan,map){
 e25SignCleanup.panels++;
 if(plan?.owner)e25SignCleanup.entries++;
 if(plan?.kind==='店招')e25SignCleanup.shopSigns++;
 street33.labels.push([name,plan?.text||'',plan?.owner||'',view,map.id])
}
function oldShopText33(n,arr){
 if(!/^(面馆|烘焙|便利店?|茶饮|餐厅|图文快印|图文|米粉|数码|花 江 宾 馆|书店|药房|眼镜|文具)(\.\d+)?$/.test(n.name))return false;
 const a=arr(n.extensions.EXT_mesh_gpu_instancing.attributes.TRANSLATION);
 if(a.length!==3||-a[2]<881||-a[2]>1018||Math.abs(a[0])>77)return false;
 street33.old++;return true
}

// Street axes are the measured north gate alignment and the kink behind the canteen.
const backAngle33=.49872466442156493;
const back33=(x,y)=>[-52.3645+x*Math.cos(backAngle33)-y*Math.sin(backAngle33),922.7995+x*Math.sin(backAngle33)+y*Math.cos(backAngle33)];
function mesh33(name,positions,indices,colors,uv,mat){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);
 if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
 const o=new T.Mesh(g,mat||new T.MeshStandardMaterial({vertexColors:true,roughness:.78}));
 o.name=name;o.receiveShadow=true;world.add(o);objects[name]=o;return o
}
// Batch solid elements in world coordinates so rendering and contact use the same vertices.
function parts33(){
 const p=[],ix=[],c=[],cube=new T.BoxGeometry(),b=cube.attributes.position,col=new T.Color();
 function box(point,angle,z,w,d,h,color){
  const [x,y]=point,U=Math.cos(angle),V=Math.sin(angle),j=p.length/3;col.setHex(color);
  for(let i=0;i<b.count;i++){
   const dx=w*b.getX(i),dz=d*b.getZ(i);
   p.push(x+dx*U+dz*V,z+b.getY(i)*h,-y-dx*V+dz*U);c.push(col.r,col.g,col.b)
  }
  for(const i of cube.index.array)ix.push(j+i)
 }
 return {box,finish(name){cube.dispose();return mesh33(name,p,ix,c)}}
}
function lettering33(){
 const cv=document.createElement('canvas');cv.width=2048;cv.height=4096;
 const ctx=cv.getContext('2d'),p=[],ix=[],uv=[],cells=new Map();
 ctx.font='bold 56px "Microsoft YaHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 function put(point,t,h,w,H,label,ink='#fffaee'){
  let slot=cells.get(label+ink);
  if(slot===undefined){
   slot=cells.size;if(slot>=256)throw Error('店招图集容量不足');cells.set(label+ink,slot);
   const x=slot%4*512,y=(slot>>2)*64;ctx.fillStyle=ink;ctx.fillText(label,x+256,y+33,494)
  }
  const [x,y]=point,u=slot%4/4,v=(slot>>2)/64,k=p.length/3;
  // Crop the atlas to each run. One large rooftop character must fill its support.
  const extent=Math.min(255,ctx.measureText(label).width/2+5);
  w=Math.min(w,H*extent/27);
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   p.push(x+a*w*.5*Math.cos(t),h+b*H*.5,-y-a*w*.5*Math.sin(t));
   uv.push(u+(256+a*extent)/2048,v+(b>0?1:63)/4096)
  }
  ix.push(k,k+1,k+2,k,k+2,k+3);
  street33.fronts.push([label,x,y,h])
 }
 return {put,finish(){
  const rows=Math.max(1,Math.ceil(cells.size/4));
  for(let i=1;i<uv.length;i+=2)uv[i]*=64/rows;
  const sheet=document.createElement('canvas');
  sheet.width=1536;sheet.height=48*rows;
  const pen=sheet.getContext('2d');pen.imageSmoothingQuality='high';
  pen.drawImage(cv,0,0,2048,64*rows,0,0,sheet.width,sheet.height);
  cv.width=cv.height=1;
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.flipY=false;map.anisotropy=4;
  return mesh33('商街 · 立体店招文字',p,ix,null,uv,new T.MeshStandardMaterial({map,alphaTest:.36,roughness:.91}))
 }}
}
function shopFloor33(kind){
 const p=[],c=[],uv=[],ix=[];
 function slab(points,top,depth,color){
  const n=points.length;
  for(const [x,y] of points){const h=top(x,y);p.push(x,h,-y,x,h-depth,-y);
   for(const m of [1,.64]){const col=new T.Color(color);c.push(col.r*m,col.g*m,col.b*m);uv.push((x*Math.cos(kind)+y*Math.sin(kind))/4,(y*Math.cos(kind)-x*Math.sin(kind))/4)}}
  const k=p.length/3-n*2;
  for(let i=0;i<n;i++){
   const a=k+2*i,b=k+2*((i+1)%n);
   ix.push(a,a+1,b+1,a,b+1,b);
   if(i>0&&i<n-1)ix.push(k,a,b,k+1,b+1,a+1)
  }
 }
 function finish(name){
  const cv=document.createElement('canvas');cv.width=cv.height=512;
  const ctx=cv.getContext('2d'),img=ctx.createImageData(512,512);
  let seed=412;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   const joint=kind?(x%128===0||y%64===0):(x%256===0||y%256===0);
   const a=(x+y*512)*4,t=238+(rand()-.5)*21+(rand()-.5)*12-(joint?43:0)+4*Math.cos(x*Math.PI/64)*Math.cos(y*Math.PI/128);
   img.data.set([t,t,t,255],a)
  }
  ctx.putImageData(img,0,0);const map=new T.CanvasTexture(cv);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
  const mesh=mesh33(name,p,ix,c,uv,new T.MeshStandardMaterial({map,flatShading:true,vertexColors:true,roughness:.91}));
  mesh.userData.solid33=true;return mesh
 }
 return {slab,finish}
}
function campusShops33(details,sign){
 const grade=x=>x<89?apronY(Math.max(78.93,x)):mix(apronY(89),.70,clamp((x-89)/64,0,1));
 const pts=[[89,583.20,89,596.96],[128.7,582.1,135.2,596.4],[146.1,568.4,151.2,581.65],[182.5,568.8,182.5,582.1]];
 const paving=shopFloor33(0);
 // The arcade follows the new grade, retaining its two 15 cm exposed risers.
 const anchors=[];
 for(let id=434;id<=534;id++){
  if(!(id<=443||id>=452&&id<=472||[474,486,498,510,522,523].includes(id)||id>=527))continue;
  const g=objects['场景细节.'+id].geometry;g.computeBoundingBox();const v=g.boundingBox.getCenter(new V());
  anchors.push([v.x,-v.z,v.y-4.23,id])
 }
 for(let id=431;id<=537;id++){
  const o=objects['场景细节.'+id];if(!o)continue;
  const g=o.geometry,p=g.attributes.position,boxes=id<=433,step=boxes?24:p.count,drop=new Set();
  for(let j=0;j<p.count;j+=step){
   let x=0,y=0,z=-Infinity,lo=Infinity;
   for(let i=j;i<j+step;i++){x+=p.getX(i);y-=p.getZ(i);z=Math.max(z,p.getY(i));lo=Math.min(lo,p.getY(i))}
   x/=step;y/=step;if(x<80||x>190||y<525||y>606)continue;
   // Preserve the entrance ramp, its expansion joints and bollards as a unit.
   if(id===433&&j>=593*24)continue;
   if(id===431&&Math.abs(z-lo-.529)<.002){drop.add(j);continue}
   let dist=Infinity,base;
   for(const [X,Y,h] of anchors){const d=(X-x)**2+(Y-y)**2;if(d<dist){base=h;dist=d}}
   if(dist>48||x<122&&y<578)continue;
   for(let i=j;i<j+step;i++)p.setY(i,p.getY(i)+grade(p.getX(i))-.318-base);
   if(id===433&&Math.abs(z-lo-1.15)<.01){
    const row=anchors.findIndex(([X,Y])=>Math.hypot(X-x,Y-y)<.65);
    const tint=bays33.get(anchors[row]?.[3])?.base;
    if(tint){const c=new T.Color(tint);for(let i=j;i<j+step;i++)g.attributes.color.setXYZ(i,c.r,c.g,c.b)}
   }
  }
  if(drop.size)g.setIndex(Array.from(g.index.array).filter(i=>!drop.has(i-i%24)));
  p.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox()
 }
 // Cut the bend at shared sections, with kerb drainage following each frontage.
 const sections=[];
 for(let i=1;i<pts.length;i++){
  const u=pts[i-1],v=pts[i],n=Math.ceil((v[0]-u[0])/3);
  if(i===1)sections.push(u);
  for(let j=1;j<=n;j++)sections.push(u.map((a,k)=>mix(a,v[k],j/n)))
 }
 for(let i=1;i<sections.length;i++){
  const a=sections[i-1],b=sections[i];
  paving.slab([a.slice(0,2),b.slice(0,2),b.slice(2),a.slice(2)],grade,.38,0xb6aea1);
  for(const k of [0,2]){
   const u=a[k],v=b[k],Y=a[k+1],Z=b[k+1];
   const j=k===0?2.1:-2.1;
   const X=(u+v)*.5;
   const l=Math.hypot(v-u,Z-Y);
   for(let r=0;r<8;r++){
    const t=(r+.5)/8,x=mix(u,v,t);
    details.box([x,mix(Y,Z,t)+j],Math.atan2(Z-Y,v-u),grade(x)-.011,l/8,.105,.031,0x665e56)
   }
  }
 }
 paving.finish('商业街 · 暖灰混凝土步行路');
 // Keep only the genuine platform and entrance ramp tops for contact.
 for(const id of [431,433])street33.stairs.push(objects['场景细节.'+id]);
 for(const [id,label,color] of [[529,'文登考研',0x577fa1],[471,'奥明眼镜',0x973525],[527,'中国移动  5G',0x205690]]){
  const g=objects['场景细节.'+id].geometry,p=g.attributes.position,q=g.boundingBox.getCenter(new V());
  const t=Math.atan2(p.getZ(0)-p.getZ(1),p.getX(1)-p.getX(0));
  const at=(u,d)=>[q.x+u*Math.cos(t)+d*Math.sin(t),-q.z+u*Math.sin(t)-d*Math.cos(t)];
  details.box(at(0,-.8),t,q.y+1.96,4.1,.2,1.03,color);
  for(const u of [-1.7,1.7])details.box(at(u,-1.49),t,q.y+1.65,.09,1.3,.10,0x504f50);
  sign.put(at(0,-.68),t,q.y+1.96,3.7,.83,label)
 }
}

// The closed OSM rings define each shell, with the six holes in the east complex left open.
function hull33(name,rings,h,z,shade,gap=false,paving=false){
 const p=[],ix=[],c=[],uv=[];
 const col=new T.Color(shade),at=(x,y,H,k)=>{
  p.push(x,H,-y);c.push(col.r*k,col.g*k,col.b*k);uv.push((x*.878+y*.478)/4,(y*.878-x*.478)/4)
 };
 for(const poly of rings){
  const loops=poly.map(r=>r.map(([x,y])=>new T.Vector2(x,y)));
  const tri=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1)),v=loops.flat(),start=p.length/3;
  for(const {x,y} of v){
   const a=h(x,y);at(x,y,a,paving?1:.70);at(x,y,z(x,y),.62)
  }
  for(const [a,b,d] of tri)ix.push(start+2*a,start+2*b,start+2*d,start+2*d+1,start+2*b+1,start+2*a+1);
  for(const loop of loops)for(let j=0;j<loop.length;j++){
   const a=loop[j],b=loop[(j+1)%loop.length];
   function panel(A,B,cap){
    const k=p.length/3;
    for(const q of [A,B]){
     at(q.x,q.y,cap??z(q.x,q.y),.94);at(q.x,q.y,h(q.x,q.y),1)
    }
    ix.push(k,k+2,k+1,k+1,k+2,k+3)
   }
   if(gap&&loop===loops[0]&&(j===3||j===29)){
    const U=q=>alleyPosition33(q.x,q.y)[0],cut=u=>a.clone().lerp(b,(u-U(a))/(U(b)-U(a)));
    const A=cut(j===3?4:-4),B=cut(j===3?-4:4);
    panel(a,A);if(j===3)panel(A,B,6.64);panel(B,b)
   }else panel(a,b)
  }
 }
 const mesh=mesh33(name,p,ix,c,uv,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91,flatShading:true}));
 if(!paving){
  const packed=new Float32Array(4*p.length/3);
  for(let i=0;i<c.length;i+=3)packed.set([c[i],c[i+1],c[i+2],1],i/3*4);
  mesh.geometry.setAttribute('color',new T.BufferAttribute(packed,4))
 }
 mesh.userData.solid33=true;return mesh
}
function name33(d){
 if(!d)return '';
 const official=osm33.buildings[d[8]]?.[0];
 return official||d[0]
}
const northGrade33=northBridgeHeight33;
function backShops33(d,sign){
 for(const o of [...world.children])if(o.name.startsWith('后街商铺 ')||o.name==='后街 · 北门广场与主巷'||o.name==='后街 · 商铺前通行带与排水沟'){
  world.remove(o);delete objects[o.name];o.geometry.dispose()
 }
 const grade=2.315;
 const names=['后街 · 北门广场与主巷','后街 · 商业街步道','后街 · 院落广场'];
 for(let i=0;i<3;i++){
  const mesh=hull33(names[i],osm33.areas[i],northGrade33,(x,y)=>northGrade33(x,y)-(y>=908?3.4:1.36),[0x999388,0xb6a996,0xbcb3a9][i],false,true);
  mesh.material.map=objects['商业街 · 暖灰混凝土步行路'].material.map
 }
 const west=osm33.buildings['1491123861'][3][0][0],east=osm33.buildings.r20356353[3][0][0];
 const outer=parts33();
 for(const [id,[official,tag,levels,rings]] of Object.entries(osm33.buildings)){
  const existing=db.find(d=>d[8]===id);
  if(existing){
   const ob=objects[existing[0]];
   if(ob)ob.userData.osmId=id;
   continue
  }
  const isWest=id==='1491123861',isEast=id==='r20356353',commercial=isEast||isWest;
  const ring=rings[0][0],x=ring.reduce((a,p)=>a+p[0],0)/ring.length,y=ring.reduce((a,p)=>a+p[1],0)/ring.length;
  const home=+id>=1491123878&&+id<=1491123888;
  const floor=+levels||(home?[6,6,7,7,6,8,6,7,8,6,6][+id-1491123878]:tag==='apartments'?4:2);
  const shade=isWest?0xd3ba98:isEast?0xb6b5ad:home?[0xc4b8ab,0xdbbe9e,0xcdaba0,0xbac3c7,0xd5b69b,0xc5b395][+id%6]:0xc8bbaa;
  const body=official||((tag==='apartments'?'住宅':tag==='retail'?'沿街商铺':'附属建筑')+' · '+id);
  const h=commercial||home?grade:contour(x,y)+.23,H=h+4.3+3.28*(floor-1);
  const mesh=hull33(body,rings,()=>H,()=>h-(home||commercial?3.4:1.37),shade,isWest);
  mesh.userData.osmId=id;
  navData.build.push(...rings);
  const size=mesh.geometry.boundingBox.getSize(new V());
  const peak=Math.max(floor,...(osm33.upper[id]||[]).map(v=>v[0]));
  db.push([body,+x.toFixed(1),+y.toFixed(1),+(4.3+3.28*(peak-1)).toFixed(1),+Math.max(size.x,size.z).toFixed(1),commercial?'商业建筑':tag==='apartments'?'住宅':'配套建筑',levels?'地图楼层':'轮廓来自 OSM，层数估算',peak,id]);
  clickable.push(mesh);mesh.castShadow=true;
  if(home){
   backWindows33(outer,ring,h,floor,0,shade,'home');
   backRoof33(outer,id,ring,H,shade);continue
  }
  if(commercial){
   addTiers33(outer,id,h);
   for(const hole of rings[0].slice(1))backWindows33(outer,hole,h,floor,0,shade,'court');
   backWindows33(outer,ring,h,floor,0,shade,'low',isWest?[2,3,6,7,29,30]:[35,36,37,40,45]);continue
  }
  for(let j=0;j<ring.length;j++){
   const [a,b]=ring[j],[A,B]=ring[(j+1)%ring.length],L=Math.hypot(A-a,B-b);
   if(L<3)continue;
   const t=Math.atan2(B-b,A-a),n=Math.max(1,Math.floor(L/3.9)),w=L/n;
   for(let i=0;i<n;i++){
    const u=(i+.5)*w,ax=a+u*Math.cos(t),ay=b+u*Math.sin(t),loc=(d)=>[ax+d*Math.sin(t),ay-d*Math.cos(t)];
    for(let f=0;f<floor;f++){
     const z=h+2.05+f*3.28;
     if(!i&&!f&&!commercial){
      outer.box(loc(.08),t,h+1.38,1.68,.16,2.76,0x334856);
      outer.box(loc(.5),t,h+2.92,2.8,1.08,.17,0x826b58);
      if(official)sign.put(loc(.1),t,h+3.57,Math.min(w-.2,5),.64,official,'#4c281e')
     }else{
      outer.box(loc(.05),t,z,w*.63,.105,1.68,0x405363);
      outer.box(loc(.13),t,z,.066,.07,1.69,0xe6e0cd);
      outer.box(loc(.12),t,z-.89,w*.68,.28,.11,0x8c847c)
     }
    }
   }
  }
 }
 outer.finish('沿街楼宇 · 窗台与窗格');
 const frame=0xddd5c5,steel=0x4e5659,dark=0x334656;
 const colors=[0x8e3326,0x214637,0xa0332b,0x544333,0x214376,0x81342b,0x97502d,0x313338];
 let count=0;
 function row(x,y,a,w,depth,floors,bays,hero='',upper=[]){
  const t=a,at=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)];
  const box=(u,v,z,W,D,H,color,solid=false)=>d.box(at(u,v),t,grade+z,W,D,H,color);
  const text=(u,v,z,W,H,name,ink)=>sign.put(at(u,v),t,grade+z,W,H,name,ink);
  const hotel=hero.startsWith('hotel'),food=hero==='food',h=4.3+(floors-1)*3.28,b=w/bays.length;
  count++;
  box(0,-.09,h+.11,w,.52,.22,steel);
  box(0,.07,h+.42,w,.18,.64,frame);
  for(let i=0;i<bays.length;i++){
   const u=b*(i+.5)-w/2,label=bays[i];
   const paint=({'蜜雪冰城':0xba2529,'零食优选':0xefba32,'海天考研':0xad2923,'零食搭档':0xf1c33b,'遇见':0x303034,'肠粉王':0xeec039})[label]||colors[(count*3+i)%8];
   box(u,-.075,1.51,b-.25,.15,2.96,0x253644);
   // Recessed shopfront with a central double door, display lights and low panels.
   const dw=Math.min(b*.36,2.13);
   for(const s of [-1,1]){
    const span=(b-dw-.39)/2;
    box(u+s*(dw+span)*.5,-.172,1.385,span,.052,1.84,[0x455a61,0x344859,0x515651][(count+i)%3]);
    box(u+s*dw/2,-.205,1.285,.074,.109,2.57,0x9e998c);
    box(u+s*dw*.25,-.19,1.245,dw*.48,.08,2.41,0x23323e);
    box(u+s*(dw+span)*.5,-.21,.245,span,.12,.47,steel);
    box(u+s*(dw+span)*.5,-.255,2.71,span*.78,.07,.062,0xe7dabe)
   }
   box(u,-.237,1.24,.048,.045,2.45,0x979591);
   box(u,-.16,.057,b-.06,.53,.115,0x7c756d);
   for(const k of [-.45,-.17,.17,.45])box(u+k*b,-.166,1.53,.055,.07,2.97,steel);
   box(u,-.17,2.48,b-.18,.082,.076,0x9e9b8c);
   for(const k of [-1,1])box(u+k*.16,-.235,1.29,.041,.11,.57,0xc3bcac);
   box(u,-.38,3.65,b-.036,.76,1.18,paint);
   if(bays[i-1]!==label)text(u+(bays[i+1]===label?b/2:0),-.785,3.65,b*(bays[i+1]===label?1.59:.91),.84,label,paint>0xdfaf00?'#3a2820':'#fff9ec');
   if(!hotel&&(food||i%2===0)){
    box(u,-.78,3.03,b-.25,1.55,.09,0x37383a);
    box(u,-1.52,2.95,b-.25,.08,.21,0x474848)
   }
   for(let f=1;f<floors;f++){
    const z=6+(f-1)*3.28,glazed=hotel&&(f===1||f<5&&Math.abs(i+.5-bays.length/2)<1.26),W=glazed?b-.02:b*.79,H=glazed?3.26:2.12;
    for(const side of [1]){
     const v=side>0?0:depth;
     box(u,v-.08*side,z,W,.16,H,glazed?0x304c6e:0x465b65);
     for(const du of [-.48,0,.48])box(u+W*du,v-.19*side,z,.066,.084,H,glazed?steel:frame);
     box(u,v-.19*side,z+.48,W,.1,.08,glazed?steel:frame);
     if(glazed){
      for(const du of [-.25,.25])box(u+W*du,-.18,z,.054,.07,H,steel);
      for(const dh of [-1.57,-.59,1.57])box(u,-.18,z+dh,W,.07,.066,steel)
     }
    }
    if(f===1&&upper[i]){
     box(u,-.35,5.38,b-.055,.31,1.48,colors[(i*3+count)%8]);
     text(u,-.527,5.38,b*.934,.92,upper[i])
    }
   }
   if(hotel)box(u-b/2+.07,-.28,(h+4.2)/2,.145,.16,h-4.2,frame)
  }
  if(hero==='hotel'){
   const u=-1;
   for(let j=0;j<2;j++){
    const off=1.56+3.13*j,ct=t+u*Math.PI/2;
    box(u*(w/2+.045),off,14.55,.085,3.1,16,0xac3025);
    const message=j?'上岸自习室':'海天考研';
    [...message].forEach((l,i)=>textSide(l,14.6+((message.length-1)/2-i)*2.68));
    function textSide(l,h){sign.put(at(u*(w/2+.11),off),ct,grade+h,2.48,2.27,l)}
   }
  }
  if(hotel){
   const title=hero==='hotel'?'花   江   荟   谷':'海   天   考   研';
   for(const k of [-.26,0,.26])box(k*w,.02,h+.86,.078,.1,1.26,steel);
   box(0,.01,h+1.14,w*.68,.11,.098,steel);
   text(0,-.099,h+1.37,Math.min(17,w*.76),2.05,title,'#a52a20')
  }
 }
 // First row always uses the south-facing outer edges. The side lane gets its own retail bays.
 const edge=(ring,j,n,lines,hero='',upper=[],cut=0)=>{
  const a=ring[j],b=ring[(j+1)%ring.length],t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  const L=Math.hypot(b[1]-a[1],b[0]-a[0]),w=cut?(L-8)/2:L;
  if(hero&&Math.cos(t)<=0)throw Error('后街正面方向错误');
  row((a[0]+b[0])/2+cut*(w/2+4)*Math.cos(t),(a[1]+b[1])/2+cut*(w/2+4)*Math.sin(t),t,w-.06,6,n,lines.split('|'),hero,upper)
 };
 edge(west,29,2,'便利店|茶饮|米粉|烧烤|肠粉王|遇见','food',['酒湘烤肉','','纸包鱼','烧烤','',''],-1);
 edge(west,29,2,'零食搭档|零食搭档|98K|兄弟车行|便利店','food',['叫了个鸡','老学长','麻辣烫','烧烤',''],1);
 edge(east,36,7,'烤肉|烘焙坊|零食优选|零食优选|蜜雪冰城|热卤|超市入口|水果店','hotel');
 edge(east,37,7,'图文快印|饮品|便利店|数码维修','hotelR');
 edge(east,40,2,'药房|眼镜|快递|水果店|文具书店');
 edge(east,45,2,'快餐|茶饮|烘焙坊|便利店|餐厅|图文|理发店|面馆|药房|照相馆|甜品|文具');
 edge(west,30,2,'桂林米粉|面馆|米线|快餐|烤鱼|水果|小吃|便利店|茶饮|理发店|烧烤|米粉|副食|餐厅');
 edge(east,35,2,'文具|图文快印|美发|便利店|水果店|茶饮|眼镜|快餐|数码|书店|奶茶|蛋糕|餐厅|甜品');
 edge(west,2,2,'古井烧烤|铜锅涮|烤肉|家常菜|饺子馆|米线|酸辣粉|螺蛳粉|炒饭');
 edge(west,6,2,'小吃|面馆|快餐|餐馆');
 edge(west,7,2,'东北方春饼|川菜|烤鱼|烘焙|饮品');
 for(const side of [-1,1]){
  const [x,y]=back33(side*4,9.3);
  row(x,y,backAngle33-side*Math.PI/2,17.96,2,2,side<0?['小吃','面馆','烧烤']:['米粉','炒饭','茶饮'])
 }
 const floor=parts33();
 const B=(x,y,z,w,l,h,color,set=d)=>set.box(back33(x,y),backAngle33,grade+z,w,l,h,color);
 // Open the arcade from the public square through to the courtyard under the upper floor.
 B(0,14.3,4.17,8.02,8.62,.30,0xaaa193,floor);
 B(0,9.3,-.67,8.02,18.66,1.34,0xbab4a9,floor);
 for(let i=0;i<24;i++)B(-9.2,29.99-i*.34,(i+1)*.09,2.45,.34,(i+1)*.18,0xb1a99b,floor);
 B(-5.74,20.14,4.18,38.12,3.72,.28,0xb6aa99,floor);
 for(const x of [-24,-19,-14,-5,1,6,12]){
  B(x,21.73,2.02,.28,.31,4.04,steel);
  street33.fixtures.push([x,21.73,.14,.16])
 }
 for(const [x,w] of [[-17.7,13.8],[2.65,21]]){
  for(let i=0;i<=Math.floor(w);i++)B(x-w/2+i,21.9,4.85,.045,.055,1.06,steel);
  for(const z of [4.48,4.87,5.38])B(x,21.9,z,w,.065,.062,steel)
 }
 for(const x of [-10.39,-8.01])for(let i=0;i<24;i++){
  B(x,29.99-i*.34,(i+1)*.18+.51,.05,.05,1.02,steel);
  B(x,29.99-i*.34,(i+1)*.18+1.02,.063,.343,.063,steel)
 }
 for(let i=0;i<8;i++){
  const x=-22.7+4.75*i;
  B(x,18.68,5.56,4.55,.16,2.48,dark);
  for(const s of [-1,0,1])B(x+s*2.03,18.81,5.56,.08,.085,2.52,frame);
  B(x,18.84,7.11,4.69,.52,1.12,colors[i]);
  sign.put(back33(x,19.13),backAngle33+Math.PI,grade+7.11,4.15,.85,['快餐','自助餐','烤鱼','川菜','奶茶','家常菜','东北菜','烧烤'][i])
 }
 street33.gallery=floor.finish('后街美食城 · 二层外廊与实心楼梯');
 for(const y of [-.16,.63]){
  for(const h of [4.65,6.73])B(0,y,h,8.3,.085,.092,0xa29d94);
  for(let i=0;i<=8;i++)B(i-4,y,5.68,.055,.085,2.1,0x939999)
 }
 for(let i=0;i<=8;i++)B(i-4,.23,6.73,.073,.82,.091,steel);
 for(let j=0;j<16;j++){
  const x=-3.75+j*.5;
  B(x,-.18,4.72-.053*x*x,.52,.095,.08,0xc6b8a3)
 }
 sign.put(back33(0,-.28),backAngle33,grade+5.65,6.3,1.33,'美 食 城','#9f2820');
 for(const x of [-17,-6,6,17]){
  B(x,0,8.84,.12,.17,2.02,steel);B(x,-.03,9.25,2.05,.13,.105,steel);
  sign.put(back33(x,-.151),backAngle33,grade+9.28,1.85,1.89,'阳光广场'[[-17,-6,6,17].indexOf(x)],'#9d2b23')
 }
 backMarket33(d,sign);
 // Narrow landscaped strips frame the entrance and stop before the OSM footpath.
 for(const x of [-18,17]){
  B(x,-5.8,.17,10,2.1,.34,0x97856e);
  for(let i=0;i<15;i++)B(x+(i-7)*.628,-5.8,.59,.662,1.89,.66+.12*Math.cos(i*2),[0x576038,0x707340,0x75473e][i%3]);
  B(x,-5.8,1.95,.095,.095,3.9,steel);B(x,-5.8,3.9,.32,.32,.46,0xffedc1);B(x,-5.8,4.18,.49,.49,.12,steel);
  street33.fixtures.push([x,-5.8,5,1.05])
 }
}
function rebuildStreets33(){
 const d=parts33(),sign=lettering33();
 campusShops33(d,sign);backShops33(d,sign);buildDrain33();
 d.finish('商街 · 骑楼雨棚与店面构件');sign.finish()
}
function finishStreets33(){
 window.streetSignAudit=()=>({...e25SignCleanup,bindings:street33.labels,fronts:street33.fronts,buildings:street33.doors.size,old:street33.old})
}




// Index the actual treads and plaza faces after the final lake, road and court grading.
// The entries here are surface triangles in campus coordinates, not bounding rectangles.
const paved33=/人行桥|道路与人行道|人行道与路缘石|加宽人行道|广场|步道|石阶|门阶|外阶|踏步|台阶|阶梯|坡道|坡口|停车场.*铺装|停车场接路|小区路与路缘|铺装|前庭|门下平台|通行带|路基面|石铺|地坪|地板|连桥|步行路|地砖|桥面|栈道|过街|石板路|步行巷|桥头顺坡|双侧连续草坡|深灰跑道与草岸/;
function solidTarget33(o){
 return o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.position&&!o.material.map?.isVideoTexture&&paved33.test(o.name)&&!/侧壁|窗扇|底面|入口乔木|花树|排水沟|雕像|护栏|雕塑|标线|路基$/.test(o.name)
}
function alleyPosition33(x,y){
 const dx=x+52.3645,dy=y-922.7995,c=Math.cos(backAngle33),s=Math.sin(backAngle33);
 return [dx*c+dy*s,dy*c-dx*s]
}
function gallery33(x,y){
 if(y<918||y>970||x< -100||x> -40)return;
 const [u,v]=alleyPosition33(x,y);
 if(Math.abs(u+9.2)<=1.225&&v>22&&v<=30.16)return 2.315+.18*Math.min(24,1+Math.floor((30.16-v)/.34));
 if(u>=-24.8&&u<=13.32&&v>=18.28&&v<=22&&ground>5.92)return 6.635
}
function shopBlocked33(x,y,h,r){
 if(y<863||y>986||x< -109||x>65)return false;
 const [u,v]=alleyPosition33(x,y);
 for(const [X,Y,w,d,c,s] of street33.obstacles){
  const a=x-X,b=y-Y;
  if(Math.abs(a*c+b*s)<w+r&&Math.abs(b*c-a*s)<d+r)return true
 }
 for(const [X,Y,w,d] of street33.fixtures)if(Math.abs(u-X)<w+r&&Math.abs(v-Y)<d+r)return true;
 if(v>22&&v<30.16&&Math.abs(Math.abs(u+9.2)-1.19)<r)return true;
 if(h>6.12&&v>21.9-r&&v<=22.1&&Math.abs(u+9.2)>1.19-r&&u>=-24.8&&u<=13.32)return true;
 if(h>6.12&&v<=22&&(u< -24.8+r||u>13.32-r||v<18.87+r))return true;
 return false
}
function installGround33(){
 buildPark43();
 const previous=supportedHeight,oldClear=clearBody;
 const info={faces:0,areas:[],steps:0};
 function add(o,arcade=false,shell=false){
  const doors=shell?entries.filter(q=>q.row[0]===o.name):null;
  const g=o.geometry,p=g.attributes.position,idx=g.index?.array,total=idx?.length??p.count;
  const name=o.name,lib=/^图书馆$|图书馆东门|图书馆 ·|正德广场/.test(name);
  const step=/石阶|台阶|门阶|踏步|阶梯|外阶|门下平台|坡道/.test(name);
  const count=info.faces;
  for(let k=0;k<total;k+=3){
   const i=idx?idx[k]:k,j=idx?idx[k+1]:k+1,l=idx?idx[k+2]:k+2;
   const x=p.getX(i),y=-p.getZ(i),z=p.getY(i),u=p.getX(j)-x,v=-p.getZ(j)-y,s=p.getX(l)-x,t=-p.getZ(l)-y;
   const H=p.getY(j)-z,K=p.getY(l)-z,det=u*t-v*s;
   // Flush inlays on the plaza are visual details, not separate steps.
   if(name==='正德广场与中心轴线'&&y>258)continue;
   if(det<.018||z>8||z< -3)continue;
   const gx=(t*H-v*K)/det,gy=(u*K-s*H)/det;if(gx*gx+gy*gy>.51)continue;
   const library=lib&&x>=268&&x<=376&&y>46&&y<307;
   if(shell){
    if(!library&&!doors.some(q=>Math.abs(x-q.x)<7&&Math.abs(y-q.y)<7))continue;
    if(library&&(x>273||y<159||y>190||z>1.4)||!library&&(z-contour(x,y)>1.65||z<contour(x,y)+.02))continue;
    if(Math.abs(H)+Math.abs(K)>.03)continue
   }
   if(library&&z>1.95)continue;
   if(arcade&&(x<77||x>188||y<525||y>608||z>1.85))continue;
   if(!step&&!library&&!arcade&&det<.095)continue;
   const zone=shell||library||arcade||o.userData.solid33||step||name.includes('停车场沥青铺装');
   const a=x+Math.min(0,u,s),b=x+Math.max(0,u,s),c=y+Math.min(0,v,t),d=y+Math.max(0,v,t);
   const face=[x,y,u,v,s,t,1/det,z,H,K,zone];
   for(let m=Math.floor(a/8);m<=Math.floor(b/8);m++)for(let n=Math.floor(c/8);n<=Math.floor(d/8);n++){
    const key=m*4096+n;
    if(!collisionTiles.has(key))collisionTiles.set(key,{paving:[],walls:[],decks:[],ramps:[]});
    const bin=collisionTiles.get(key);(bin.floor33??=[]).push(face)
   }
   info.faces++;if(step||shell)info.steps++
  }
  if(info.faces>count)info.areas.push([name,info.faces-count])
 }
 for(const o of world.children)if(solidTarget33(o)&&o!==street33.gallery&&o.name!=='阳光广场'&&!/^道路两侧 · 人行道与路缘石$|^道路与人行道$/.test(o.name))add(o);
 for(const o of clickable)if(o.isMesh&&!o.isInstancedMesh&&!o.userData.solid33)add(o,false,true);
 for(const o of street33.stairs)add(o,true);
 const sample=(x,y,h)=>{
  const faces=collisionTiles.get(collisionKey(x,y))?.floor33;
  if(!faces)return;
  let high=-Infinity;
  for(const f of faces){
   const dx=x-f[0],dy=y-f[1],a=(dx*f[5]-dy*f[4])*f[6],b=(dy*f[2]-dx*f[3])*f[6];
   if(a<-.00002||b<-.00002||a+b>1.00002)continue;
   const top=f[7]+a*f[8]+b*f[9];
   if(top>high&&(f[10]&&top<=h+1.4||top<=h+.86&&top>=h-.42))high=top
  }
  return high===-Infinity?undefined:high
 };
 supportedHeight=function(x,y){
  const gallery=gallery33(x,y);if(gallery!==undefined)return gallery;
  const h=previous(x,y),floor=sample(x,y,h);
  if(floor===undefined)return h;
  if(x>269&&x<376&&y>46&&y<307||x>=78&&x<188&&y>525&&y<608)return floor;
  if(deckHeight(x,y)!==undefined)return h;
  return Math.max(h,floor)
 };
 clearBody=function(x,y,h,radius,clearance=0){
  if(gateSolid62(x,y,h,radius)||parkBlock43(x,y,radius)||drainBlocked33(x,y,radius)||shopBlocked33(x,y,h,radius))return false;
  return oldClear(x,y,h,radius,clearance)
 };
 window.floorAudit33=()=>info
}


// Campus XY, half-extents and vertical interval. Keep the gate lanes open.
function gateBoxes62(x,y){
 if(x>270&&x<360&&y< -769&&y> -830)return gateBoxes62.south??=[
  [325.7,-796.5,2.535,3.235,.1,.55],[294.3,-796.5,2.535,3.235,.1,.55],
  [325.7,-796.5,1.84,2.32,.53,3.42],[294.3,-796.5,1.84,2.32,.53,3.42],
  [336.14,-794,5.06,4.30,.48,5.79],[336,-794,6,5.25,.12,.6],
  [310.05,-803.96,1.46,1.38,.3,10.79],
  ...[314.15,322.23,305.85,297.77].map(u=>[u,-790.55,.29,.32,.1,1.45]),
  ...[316,322,298,304].map(u=>[u,-797.7,.13,.13,.1,1.06])
 ];
 if(Math.abs(x-306)<12&&Math.abs(y-208)<12)return gateBoxes62.statue??=[
  [306,208,1.57,1.27,.35,2.46],[306,208,.85,.68,2.46,7.02]
 ];
 if(Math.abs(x+200.9)<12&&Math.abs(y-349.1)<12)return gateBoxes62.art??=[
  [-200.9,349.1,2.8,2.47,1.32,2.76],[-200.9,349.1,1.43,1.35,2.76,9.27]
 ];
}
function gateSolid62(x,y,h,r=.32){
 const boxes=gateBoxes62(x,y);
 if(!boxes)return false;
 for(const [u,v,w,l,base,top] of boxes){
  if(h>=top-.015||h+1.7<base)continue;
  const dx=Math.max(0,Math.abs(x-u)-w),dy=Math.max(0,Math.abs(y-v)-l);
  if(dx*dx+dy*dy<=r*r)return true
 }
 return false
}
// Oriented rectangle vs solid footprints, including the corners between wheel probes.
function gateVehicle62(x,y,h,angle,w,l){
 const boxes=gateBoxes62(x,y);
 if(!boxes)return false;
 const s=Math.sin(angle),c=Math.cos(angle),S=Math.abs(s),C=Math.abs(c);
 for(const [u,v,a,b,base,top] of boxes){
  if(h>top+.04||h+1.85<base)continue;
  const dx=x-u,dy=y-v;
  if(Math.abs(dx)>a+w*C+l*S||Math.abs(dy)>b+w*S+l*C)continue;
  if(Math.abs(dx*c-dy*s)<=w+a*C+b*S&&Math.abs(dx*s+dy*c)<=l+a*S+b*C)return true
 }
 return false
}


// Transform the existing gate and the separate GPU-instanced lettering together.
// The centre aisle, not the canopy centroid, is anchored to the road axis.
function alignGate33(g,arr){
 const [X,Y,c,s]=drain33.origin,t=-Math.atan2(s,c),depth=-11.85;
 const place=(x,y)=>gateXY33((x+5.67)*.615,depth+(y-863)*.92);
 for(const node of g.nodes){
  if(node.name==='北门 · 双层金属檐与门禁'){
   const a=g.meshes[node.mesh].primitives[0].attributes,p=arr(a.POSITION),col=arr(a.COLOR_0);
   for(let i=0;i<p.length;i+=3){
    const [x,y]=place(p[i],-p[i+2]);
    if(p[i+1]>6.91){const j=i/3*4;col[j]=40;col[j+1]=85;col[j+2]=145}
    p[i]=x;p[i+2]=-y
   }
  }else if(node.name.trim()==='桂林电子科技大学    北门'){
   const a=node.extensions.EXT_mesh_gpu_instancing.attributes;
   const p=arr(a.TRANSLATION),q=arr(a.ROTATION),k=arr(a.SCALE);
   const [x,y]=place(p[0],-p[2]);p[0]=x;p[2]=-y;k[0]*=.615;
   new T.Quaternion().setFromAxisAngle(new V(0,1,0),t).multiply(new T.Quaternion().fromArray(q)).toArray(q)
  }
 }
 const gate=db.find(q=>q[0]==='北门');
 if(gate)[gate[1],gate[2]]=gateXY33(0,depth)
}
function gateSurface33(){
 const [X,Y,c,s]=drain33.origin,axis=-Math.atan2(s,c),apron=parts33();
 apron.box(gateXY33(.41,-11.85),axis,1.364,13.36,7.62,.512,0xa39e94);
 // Remove only the centre divider and its two swing flaps, leaving a real opening.
 const gate=objects['北门 · 双层金属檐与门禁'].geometry,p=gate.attributes.position,idx=gate.index.array,keep=[];
 for(let k=0;k<idx.length;k+=3){
  const tri=[idx[k],idx[k+1],idx[k+2]];
  const mid=tri.map(i=>gateUV33(p.getX(i),-p.getZ(i))[0]).reduce((a,b)=>a+b)/3;
  if(Math.abs(mid)<.678&&tri.every(i=>p.getY(i)<2.9))continue;
  keep.push(...tri)
 }
 gate.setIndex(keep);
 const front=apron.finish('北门 · 门下平台');
 front.userData.solid33=true;
 // Meet the campus spur at the kerb, tapering to its width.
 const toe=-27.88,lip=-15.66;
 const ramp=hull33('北门 · 校内侧坡道',[[[gateXY33(-2.81,toe),gateXY33(2.81,toe),gateXY33(6.49,lip),gateXY33(-5.78,lip)]]],
  (x,y)=>mix(1.255,1.62,(gateUV33(x,y)[1]-toe)/(lip-toe)),()=>.55,0xa39e94,false,true);
 ramp.userData.solid33=true;
 // The triangular island is on the plaza side, outside the bridge approach.
 const region=[[-30.6,911.85],[-29.1,910.1],[-16.9,900.7],[-12.3,899.6],[-11.9,901.2],[-16.9,912.24],[-18.45,913.62],[-29.41,913.32]];
 const turf=hull33('北门路口 · 三角绿地',[[region]],(x,y)=>northGrade33(x,y)+.117,(x,y)=>northGrade33(x,y)-.21,0x799054);
 turf.receiveShadow=true;
 const line=parts33();
 for(let i=0;i<region.length;i++){
  const [a,b]=region[i],[A,B]=region[(i+1)%region.length],L=Math.hypot(A-a,B-b),n=Math.ceil(L/1.6);
  for(let j=0;j<n;j++){
   const x=mix(a,A,(j+.5)/n),y=mix(b,B,(j+.5)/n);
   line.box([x,y],Math.atan2(B-b,A-a),northGrade33(x,y)+.084,L/n+.025,.168,.182,0xcac4b8)
  }
 }
 line.finish('北门路口 · 路沿')
}

const parkGroves43=[[542,0.488,-629],[560,0.39,-618],[567,0.265,-622],[516.1,0.6,-623.88],[524.48,0.583,-622.93],[572.8,0.152,-623.25],[511.69,0.82,-602.29],[566.54,0.377,-600.96],[529.66,0.607,-612.97],[510.11,0.573,-631.23],[537.14,0.661,-597.45],[514.08,0.52,-646.5],[566.88,0.317,-612.07],[556.22,0.527,-594.14],[524.25,0.519,-644.16],[543.21,0.464,-643.43],[510.1,0.635,-622.8],[564.56,0.446,-593.51],[572.7,0.315,-594.27],[530.56,0.507,-647.97],[561.44,0.422,-604.7],[556.46,0.449,-609.42],[558.25,0.346,-646.72],[550.08,0.537,-600.49],[542.38,0.559,-605.75],[540.45,0.67,-592.57],[533.4,0.563,-616.97],[514.13,0.878,-596.02],[524.62,0.621,-615.18],[524.33,0.526,-638.63],[518.42,0.773,-601.47],[537.12,0.514,-625.65],[571.69,0.287,-603.6],[530.45,0.68,-602.78],[523.82,0.83,-593.07],[572.95,0.126,-629.97],[548.29,0.459,-626.31],[518.59,0.665,-612.48],[551.12,0.485,-611.37],[536.26,0.597,-608.09],[538.75,0.526,-619.49],[531.41,0.529,-626.8],[549.71,0.471,-616.89],[533.8,0.5,-642.8],[572.11,0.202,-615.27],[544.49,0.612,-596.31]];
const parkBeds43=[[542,623.4],[553,620.5],[569,629.5],[555,644.2],[538,642.9],[529.6,623.2]];
function parkBlock43(x,y,r){
 if(x<505||x>580||y<584||y>657)return false;
 const a=x-562,b=y-625;
 if(Math.abs(a*.809+b*.588)<1.69+r&&Math.abs(-a*.588+b*.809)<1.49+r)return true;
 return parkBeds43.some(([u,v])=>((x-u)/(2.35+r))**2+((y-v)/(1.44+r))**2<1)
}
function buildPark43(...args){return buildPark43Impl({contour,parts33,mesh33,parkBeds43,world},...args)}


// All five pieces use one world-space UV field. Split off the original plants
// and bollards before applying the concrete scan to the deck alone.
function riverside43(){
 const mat=stoneSurface('river');
 mat.name='花江 · 暖砂方砖';
 mat.flatShading=true; // Packed paths have no vertex normals.
 mat.color.setRGB(.84,.79,.73);
 for(const name of ['花江步道南段','花江步道北段','花江步道 · 南段连续铺装','花江步道 · 北段平交与缘石坡口','花江西岸 · 亲水步道']){
  const o=objects[name];if(!o?.isMesh)continue;
  const g=o.geometry,p=g.attributes.position,uv=new Float32Array(p.count*2);
  if(name==='花江西岸 · 亲水步道'){
   const keep=[],trim=[],idx=g.index.array,c=g.attributes.color;
   for(let i=0;i<idx.length;i+=3){
    const a=idx[i],b=idx[i+1],d=idx[i+2],id=c.array[a*c.itemSize];
    // Omit the raised dark tile seams on the original middle reach.
    if(id===104)continue;
    (id===175?keep:trim).push(a,b,d)
   }
   if(!keep.length)continue;
   const props=o.clone(false);props.name='西岸石柱与绿植';
   props.geometry=g.clone();props.geometry.setIndex(trim);o.parent.add(props);
   g.setIndex(keep)
  }
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=-p.getZ(i);
   // One metre-scale grid even on long, diagonally triangulated bends.
   uv[2*i]=(x*.988686-y*.15)/4.38;uv[2*i+1]=(y*.988686+x*.15)/4
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
  for(const entry of study.materials)if(entry.o===o)entry.orig=entry.fresh=mat;
  o.material=mat;o.receiveShadow=true
 }
}


// Road-side farm crossings follow the closest straight section of the actual
// open ditch. Positive t points from the street into the plots.
const foot43=[
 [229.49,582.59,[238,590.83],[253,595.12]],
 [302.84,541.20,[293,561],[289.88,571.85]],
 [367.74,568.12,[367,585.8],[364.19,595.55]],
 [549.66,635.85,null,null]
].map(([X,Y,b,end],i)=>{
 const [x,y,z,u,v]=osm33.drain.sections.reduce((a,p)=>Math.hypot(p[0]-X,p[1]-Y)<Math.hypot(a[0]-X,a[1]-Y)?p:a);
 const arch=i===3,L=arch?6.3:1.85,w=arch?1.84:2;
 const xy=(t,q=0)=>[x+t*u+q*v,y+t*v-q*u];
 return {x,y,z,u,v,arch,L,w,xy,b,end}
});
function bankWidth43(i){
 const [x,y]=drain33.sections[i];
 return y>626&&y<642&&x>518&&x<563?1.22+2.94*T.MathUtils.smoothstep(x,518,539)*(1-T.MathUtils.smoothstep(x,556,563)):1.22
}
function footBlock43(x,y,r){
 if(y<532||y>654||x<218||x>565)return;
 for(const f of foot43){
  const dx=x-f.x,dy=y-f.y,t=dx*f.u+dy*f.v,s=Math.abs(dx*f.v-dy*f.u);
  if(Math.abs(t)>f.L+r+.1||s>f.w+r)continue;
  if(f.arch&&s>f.w-.19-r)return true;
  if(s<=f.w-r)return false
 }
}
function buildFoot43(...args){return buildFoot43Impl({foot43,contour,mesh33},...args)}


// Only the B dormitory bank has an open drain. Coordinate u is right on
// leaving school, v is forward along OSM way 724218276.
const drain33=osm33.drain;
function gateXY33(u,v){
 const [x,y,c,s]=drain33.origin;return [x+c*u+s*v,y-s*u+c*v]
}
function gateUV33(x,y){
 const [X,Y,c,s]=drain33.origin;return [(x-X)*c-(y-Y)*s,(x-X)*s+(y-Y)*c]
}
function bankPoint33(i,r){
 const [x,y,h,a,b]=drain33.sections[i];return [x+r*a,y+r*b]
}
function northBridgeHeight33(x,y){
 const grade=1.62+.695*clamp((y-866)/42,0,1);
 if(x< -13||x>11||y>885||y<864)return grade;
 const [u,v]=gateUV33(x,y);
 return mix(1.77,grade,clamp(Math.max(Math.abs(u)-6.22,Math.abs(v)-4.82)/2.3,0,1))
}
const cuts33=(()=>{
 const rects=[];
 for(let i=0;i<drain33.opened.length;i++)if(drain33.opened[i])rects.push([bankPoint33(i,-bankWidth43(i)),bankPoint33(i+1,-bankWidth43(i+1)),bankPoint33(i+1,bankWidth43(i+1)),bankPoint33(i,bankWidth43(i))]);
 rects.push([gateXY33(-6.2,-4.8),gateXY33(6.2,-4.8),gateXY33(6.2,4.8),gateXY33(-6.2,4.8)]);
 return rects.map(q=>({
  left:Math.min(...q.map(p=>p[0])),right:Math.max(...q.map(p=>p[0])),
  low:Math.min(...q.map(p=>p[1])),high:Math.max(...q.map(p=>p[1])),
  edges:q.map(([x,y],i)=>{const [X,Y]=q[(i+1)%4];return [x,y,X-x,Y-y,(X-x)**2+(Y-y)**2]}),
  lines:q.map(([x,y],i)=>{
   const [X,Y]=q[(i+1)%4];
   return (a,b)=>(X-x)*(b-y)-(Y-y)*(a-x)
  })
 }))
})();
// Clip the original soil, path and road triangles, preserving interpolated
// vertex colours and surface parameters. No second ground plane inside the channel.
function drainTile33(x,y){return Math.floor(x/8)*4096+Math.floor(y/8)}
const drainTiles33=new Map();
for(const [i,r] of cuts33.entries()){
 for(let x=Math.floor((r.left-2)/8);x<=Math.floor((r.right+2)/8);x++)for(let y=Math.floor((r.low-2)/8);y<=Math.floor((r.high+2)/8);y++){
  const k=x*4096+y;if(!drainTiles33.has(k))drainTiles33.set(k,[]);
  drainTiles33.get(k).push(r)
 }
}
function cutBanks33(o){
 const g=o.geometry,idx=g.index.array,attrs=Object.entries(g.attributes);
 const p=g.attributes.position,extra=attrs.map(()=>[]),tail=[];
 const vertex=i=>[p.getX(i),-p.getZ(i),i];
 function intersection(a,b,t){
  const k=p.count+extra[0].length/attrs[0][1].itemSize;
  attrs.forEach(([,attr],j)=>{
   const n=attr.itemSize,read=(i,m)=>i<p.count?attr.array[i*n+m]:extra[j][(i-p.count)*n+m];
   for(let m=0;m<n;m++)extra[j].push(mix(read(a[2],m),read(b[2],m),t))
  });
  return [mix(a[0],b[0],t),mix(a[1],b[1],t),k]
 }
 function subtract(poly,rect){
  const outside=[];
  for(const side of rect.lines){
   const keep=[],remove=[];
   let a=poly[poly.length-1],da=side(a[0],a[1]);
   for(const b of poly){
    const db=side(b[0],b[1]);
    if((da<0)!==(db<0)){
     const v=intersection(a,b,da/(da-db));keep.push(v);remove.push(v)
    }
    (db<0?remove:keep).push(b);a=b;da=db
   }
   if(remove.length>=3)outside.push(remove);
   if(keep.length<3)break;
   poly=keep
  }
  return outside
 }
 const retained=new idx.constructor(idx.length);let pos=0;
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2];
  const x=p.getX(a),X=p.getX(b),z=p.getX(c),y=-p.getZ(a),Y=-p.getZ(b),w=-p.getZ(c);
  const lo=Math.min(x,X,z),hi=Math.max(x,X,z),min=Math.min(y,Y,w),max=Math.max(y,Y,w);
  let parts;
  if((hi>=-173&&lo<10&&max>=865&&min<940||hi>185&&lo<620&&max>528&&min<731&&(o.name==='山体与校园绿地'||o.name==='校内景观'))){
   const bins=hi-lo<=4&&max-min<=4?(drainTiles33.get(drainTile33((lo+hi)/2,(min+max)/2))||[]):cuts33;
   for(const rect of bins){
   if(hi<rect.left||lo>rect.right||min>rect.high||max<rect.low)continue;
   parts=(parts??[[vertex(a),vertex(b),vertex(c)]]).flatMap(poly=>subtract(poly,rect))
  }
  }
  if(!parts){retained[pos++]=a;retained[pos++]=b;retained[pos++]=c;continue}
  for(const poly of parts)for(let j=2;j<poly.length;j++)tail.push(poly[0][2],poly[j-1][2],poly[j][2])
 }
 attrs.forEach(([name,attr],j)=>{
  const arr=new attr.array.constructor(attr.array.length+extra[j].length);
  arr.set(attr.array);arr.set(extra[j],attr.array.length);
  g.setAttribute(name,new T.BufferAttribute(arr,attr.itemSize,attr.normalized))
 });
 const indices=new Uint32Array(pos+tail.length);
 indices.set(retained.subarray(0,pos));indices.set(tail,pos);
 g.setIndex(new T.BufferAttribute(indices,1));
}

function drainBlocked33(x,y,r){
 if(y<528||y>945||x< -174||x>620)return false;
 const crossing=footBlock43(x,y,r);
 if(crossing!==undefined)return crossing;
 if(y>855&&y<872&&x>-15&&x<7){
  const [s,t]=gateUV33(x,y);
  if(Math.abs(t+11.85)<2.81+r&&(s< -2.84+r&&s> -5.66-r||s>6.15-r&&s<6.57+r))return true;
  if(Math.abs(t+12.8)<.83+r&&[-2.39,-1.60,-.80,.80,1.60,2.39,3.2,4.23,5.97].some(a=>Math.abs(s-a)<.098+r))return true
 }
 const near=drainTiles33.get(drainTile33(x,y));if(!near)return false;
 const [u,v]=gateUV33(x,y);
 if(Math.abs(v)<=4.82+r&&Math.abs(u)<6.21+r)return Math.abs(u)>5.96-r;
 for(const q of near){
  if(q===cuts33[cuts33.length-1])continue;
  if(q.lines.every(f=>f(x,y)>=0))return true;
  if(q.edges.some(([a,b,dx,dy,L])=>{
   const t=clamp(((x-a)*dx+(y-b)*dy)/L,0,1);
   return (x-a-t*dx)**2+(y-b-t*dy)**2<(r+.05)**2
  }))return true
 }
 return false
}

function buildDrain33(){
 for(const name of ['山体与校园绿地','校内景观','道路与人行道','道路两侧 · 人行道与路缘石'])cutBanks33(objects[name]);
 const wall=0x97968f,lining=0xa8a59b,cap=0xb9b6aa;
 const rail=parts33(),p=[],ix=[],colors=[],uv=[];
 function face(a,b,c,d,color){
  const k=p.length/3,col=new T.Color(color);
  for(const [x,y,h] of [a,b,c,d]){
   p.push(x,h,-y);colors.push(col.r,col.g,col.b);uv.push(x*.4+y*.23+h*.45,y*.4-x*.23+h*.4)
  }
  ix.push(k,k+1,k+2,k,k+2,k+3)
 }
 function openStart33(i,low){return low===0&&drain33.opened[i-1]||low===-.105&&!drain33.opened[i-1]}
 function element(i,l,r,low,high,color){
  const z=k=>drain33.sections[k][2],pt=(k,t,d)=>[...bankPoint33(k,t),z(k)+d];
  const a=pt(i,l,low),b=pt(i+1,l,low),c=pt(i+1,r,low),d=pt(i,r,low);
  const A=pt(i,l,high),B=pt(i+1,l,high),C=pt(i+1,r,high),D=pt(i,r,high);
  face(A,B,C,D,color);face(a,d,c,b,color);
  face(a,b,B,A,color);face(c,d,D,C,color);
  if(i===0||i>0&&openStart33(i,low))face(d,a,A,D,color);
  if(i===drain33.sections.length-2||low===0&&drain33.opened[i+1])face(b,c,C,B,color)
 }
 for(let i=0;i<drain33.sections.length-1;i++){
  const open=drain33.opened[i];
  // 2 m clear between the inner faces. Invert is 2 m below the coping.
  element(i,-1.33,1.33,-2.25,-2,wall);
  const a=bankWidth43(i),b=bankWidth43(i+1);
  if(open&&Math.max(a,b)>1.221){
   // Low-flow concrete bed, sloped stone protection and grass shoulder.
   const pt=(k,r,d)=>[...bankPoint33(k,r),drain33.sections[k][2]+d];
   const strip=(x,X,z,Z,y,Y,h,H,c)=>face(pt(i,x,z),pt(i+1,X,Z),pt(i+1,Y,H),pt(i,y,h),c);
   strip(-.96,-.96,-1.87,-1.87,.96,.96,-1.87,-1.87,0x487066);
   for(const dir of [-1,1]){
    const A=-2+.41+1.59*(1-clamp((a-1.22)/1.4,0,1)),B=-2+.41+1.59*(1-clamp((b-1.22)/1.4,0,1));
    strip(dir,dir,-2,-2,dir,dir,A,B,lining);
    strip(dir,dir,A,B,dir*1.2,dir*1.2,A,B,cap);
    strip(dir*1.2,dir*1.2,A,B,dir*(a+.12),dir*(b+.12),-.09,-.09,0xa39b85);
    strip(dir*(a+.12),dir*(b+.12),-.09,-.09,dir*(a+.12),dir*(b+.12),-.48,-.48,wall)
   }
   continue
  }
  for(const dir of [-1,1]){
   const x=dir*1,y=dir*1.33;
   element(i,x,y,-2,open?-.105:0,lining);
   if(open)element(i,x,dir*1.39,-.105,0,cap)
  }
  if(!open)element(i,-1.33,1.33,0,.225,wall);

 }
 const concrete=mesh33('后街至花江 · 水泥明渠与校内地下箱涵',p,ix,colors,uv);
 concrete.material.side=T.DoubleSide;concrete.material.flatShading=true;concrete.material.roughness=.94;
 concrete.userData.channel={width:2,depth:2,openSegments:drain33.opened.filter(Boolean).length};
 const deck=parts33(),angle=-Math.atan2(drain33.origin[3],drain33.origin[2]);
 deck.box(gateXY33(0,0),angle,1.635,12.4,9.6,.27,0xa09c93);
 for(const s of [-1,1]){
  // Seat the bridge slab on two banks. The return to the sewer stays open.
  rail.box(gateXY33(0,1.59*s),angle,.56,12.4,.48,1.88,wall);

 }
 const o=deck.finish('北门 · B区明渠平桥');
 o.userData.solid33=true;
 rail.finish('北门桥座');gateSurface33();buildFoot43()
}

// Upper floors use the intersected OSM polygons. Only a subset of the
// ground-floor commercial footprint reaches the height of the corner block.
function backRoof33(d,id,ring,H,shade){
 const [a,b,c,e]=ring;
 // The eleven apartment lots are rectangular in the source. Follow their
 // surveyed long side instead of a bounding box aligned with world north.
 const A=[a,b,c,e].reduce((p,q)=>[p[0]+q[0]/4,p[1]+q[1]/4],[0,0]);
 const t=Math.atan2(c[1]-b[1],c[0]-b[0]);
 const L=Math.hypot(c[0]-b[0],c[1]-b[1]),D=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const at=(u,v)=>[A[0]+u*Math.cos(t)-v*Math.sin(t),A[1]+u*Math.sin(t)+v*Math.cos(t)];
 const box=(u,v,z,w,h,l,col)=>d.box(at(u,v),t,H+z,w,h,l,col);
 const r=+id%5;
 const canopy=[0x314257,0x394762,0x273a53,0x596575,0x303d54][r];
 const ax=L*.5-2.65,ay=D*.5-2.68;
 for(const dir of [-1,1]){
  box(0,dir*(D/2-.09),.28,L,.18,.56,0xb1aaa1);
  box(dir*(L/2-.09),0,.28,.18,D,.56,0xb1aaa1)
 }
 box(ax,ay,1.31,4.58,4.61,2.62,shade);box(ax,ay,2.73,4.97,5.02,.22,0x8a8880);
 box(ax,ay-2.34,1.05,1.25,.08,2.1,0x48545b);
 if(r===2){
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)
   box(-L*.36+i*1.14,-D*.31+j*1.93,.34,1.11,1.9,.16,0x293a55)
 }else{
  const width=L-5.8,depth=D*(r===3?.57:.85),cx=-2.38;
  for(const u of [-1,0,1])for(const v of [-1,1]){
   box(cx+u*(width*.5-.23),v*(depth*.5-.36),1.18,.14,.14,2.36,0x46505a)
  }
  box(cx,0,2.4,width,depth,.19,canopy);
  for(const v of [-1,1])box(cx,v*depth*.49,2.25,width,.14,.18,0x27384c)
 }
 if(L>20){
  box(ax,-ay,.59,3.2,2.72,1.17,0xada69b);
  for(const u of [-.85,.85])box(ax+u,-ay,1.21,1.43,1.42,.13,0x3c4750)
 }
}
function backWindows33(d,ring,h,floor,from,shade,style,skip=[]){
 const edge=0xd9d4c7,steel=0x47515a;
 for(let j=0;j<ring.length;j++){
  if(skip.includes(j))continue;
  const [x,y]=ring[j],[X,Y]=ring[(j+1)%ring.length],L=Math.hypot(X-x,Y-y),t=Math.atan2(Y-y,X-x);
  if(L<2.4)continue;
  const at=(u,v)=>[x+u*Math.cos(t)+v*Math.sin(t),y+u*Math.sin(t)-v*Math.cos(t)];
  const box=(u,v,z,W,D,H,col)=>d.box(at(u,v),t,h+z,W,D,H,col);
  const n=Math.max(1,Math.floor(L/3.47)),b=L/n,top=4.3+3.28*(floor-1);
  box(L*.5,0,top+.13,L+.14,.42,.26,edge);
  box(L*.5,.04,top-.19,L,.19,.18,0x8e8479);
  const bays=style==='home';
  if(!bays)box(L*.5,-.09,top+.43,L,.19,.49,0xb0aba2);
  for(let k=0;k<n;k++){
   const u=b*(k+.5),balcony=bays&&L>9&&(k===1||k===n-2);
   if(k===0||k===n-1||k%4===2)box(u-b*.46,.067,top*.5,.158,.155,top,edge);
   for(let f=from;f<floor;f++){
    const z=2.11+f*3.28,w=Math.min(2.57,b*.652);
    const tone=[0x394857,0x4b5d67,0x526876,0x364854][(j+f*7+k*11)%4];
    if(!f&&k===Math.floor(n/2)&&L>7){
     box(u,.072,1.36,2.15,.16,2.72,0x29353d);
     box(u,.65,2.88,2.87,1.42,.23,0x8c8376);
     box(u,.17,1.36,.063,.075,2.72,edge);continue
    }
    box(u,.04,z,w+.19,.15,2.03,edge);
    box(u,.14,z,w,.084,1.86,tone);
    box(u,.2,z-.955,w+.27,.43,.135,0x99948c);
    box(u,.2,z,.073,.073,1.86,edge);box(u,.185,z+.53,w,.068,.067,edge);
    if(f&&balcony){
     box(u,.13,z-.79,.94,.17,2.49,tone);
     box(u,.59,z-1.55,w+.66,1.26,.18,0xbab5a8);
     box(u,1.16,z-1.28,w+.62,.13,.51,shade);
     box(u,1.16,z-.66,w+.62,.081,.08,steel);
     for(const a of [-1,1]){
      box(u+a*(w*.5+.28),.62,z-1.055,.092,1.12,.88,steel);
      box(u+a*w*.28,1.16,z-.9,.061,.073,.47,steel)
     }
    }else if(f&&k%3===0&&b>3.28){
     box(u+1.23,.26,z-.92,.74,.55,.55,0xbbb8ad);
     box(u+1.23,.55,z-.92,.48,.05,.39,0x656b70)
    }
   }
  }
 }
}
function addTiers33(d,id,h){
 for(const [n,rings] of osm33.upper[id]||[]){
  const east=id==='r20356353',shade=east?0xc4c0b3:n===6?0xe0c197:0xc7b29a;
  const top=h+4.3+3.28*(n-1);
  const body=hull33('后街上层 · '+id+' · '+n,rings,()=>top,()=>h+7.58,shade);
  body.castShadow=true;
  const p=rings[0][0];
  backWindows33(d,p,h,n,2,shade,'upper',east?[6,7]:[]);
  for(const [u,v,w,l] of east?[[53,6,6,4],[76,7,4,5],[89,1,4,5]]:
   n===7?[[18,76,5,4]]:n===6?[[22,53,5,5]]:[[-47,78,4,4]]){
   d.box(back33(u,v),backAngle33,top+1.03,w,l,2.06,shade);
   d.box(back33(u,v),backAngle33,top+2.16,w+.5,l+.48,.2,0x89857e);
   d.box(back33(u,v-l/2),backAngle33,top+.96,1.2,.12,1.92,0x364352)
  }
 }
}

// Freestanding street furniture along the photographed north gate approach.
// All positions use the same north/east metre coordinates as the OSM polygons.
function backMarket33(d,sign){
 const obstacles=street33.obstacles;
 const dark=0x35383a,metal=0x898b87;
 const around=(x,y,a=0)=>{
  const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[x+u*c-v*s,y+u*s+v*c];
  const box=(u,v,h,w,l,H,t)=>{const xy=at(u,v);d.box(xy,a,northGrade33(...xy)+h,w,l,H,t)};
  const post=(u,v,w,l)=>obstacles.push([...at(u,v),w*.5,l*.5,c,s]);
  const label=(u,v,h,w,l,t,ink)=>sign.put(at(u,v),a,northGrade33(...at(u,v))+h,w,l,t,ink);
  return {at,box,post,label}
 };
 const p=[],ix=[],colors=[];
 function face(points,color){
  const k=p.length/3,c=new T.Color(color);
  for(const [x,y,h] of points){p.push(x,h,-y);colors.push(c.r,c.g,c.b)}
  for(let j=1;j<points.length-1;j++)ix.push(k,k+j,k+j+1)
 }
 function canopy(at,r,R,low,high,col){
  for(let j=0;j<4;j++){
   const pt=(i,w,h)=>[...at(i===0||i===3?-w:w,i<2?-w:w),h];
   const next=(j+1)%4;
   face([pt(j,r,low),pt(next,r,low),pt(next,R,high),pt(j,R,high)],col)
  }
  face([[-R,-R],[R,-R],[R,R],[-R,R]].map(q=>[...at(...q),high]),col)
 }
 function lamp(x,y){
  const {at,box,post}=around(x,y);
  box(0,0,1.68,.083,.083,3.42,dark);box(0,0,.27,.17,.17,.58,dark);
  const h=northGrade33(x,y)+3.29;
  canopy(at,.078,.184,h,h+.38,0xf1dcab);canopy(at,.263,.053,h+.38,h+.55,dark);
  box(0,0,3.915,.057,.057,.2,dark);post(0,0,.21,.21)
 }
 const foliage=[],geo=new T.SphereGeometry(1,8,6);
 let seed=4403;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function hedge(A,B,width,burgundy=false){
  const x=(A[0]+B[0])/2,y=(A[1]+B[1])/2,L=Math.hypot(A[0]-B[0],A[1]-B[1]);
  const a=Math.atan2(B[1]-A[1],B[0]-A[0]),{at,box,post}=around(x,y,a);
  post(0,0,L,width);
  const sections=Math.ceil(L/1.5);
  for(let i=0;i<sections;i++){
   const u=L*((i+.5)/sections-.5);
   box(u,0,.042,L/sections+.012,width,.172,0x827563);
   box(u,0,.264,L/sections+.018,width-.19,.32,burgundy?0x543537:0x455230)
  }
  for(let i=0;i<L/.36;i++)for(const m of [-1,1]){
   const [X,Y]=at(.18+i*.36-L/2,m*width*.21+.14*rnd()-.07);
   foliage.push([X,northGrade33(X,Y)+.46+rnd()*.104,-Y,a,.32+rnd()*.16,.327+rnd()*.155,width*.302,burgundy?[0x643f41,0x583639,0x673f38][i%3]:[0x687538,0x546630,0x626e31,0x596536][i%4]])
  }
 }
 hedge([-15.2,904.4],[-30,913],2.45);
 hedge([-18,906],[-29.2,912.5],.95,true);
 hedge([-23.9,898.6],[-39.5,906.5],1.52);
 hedge([-28,900.2],[-38.1,905.25],.92,true);
 hedge([14.9,906.8],[20.1,911.3],1.87);
 hedge([13.7,938.5],[22.1,943.1],1.68,true);
 hedge([3,932.7],[9.3,935.9],1.76);
 for(const a of [[-16,904.7],[-26.6,911],[-34,903.1],[16.1,907.8],[5,933.6],[20,942]])lamp(...a);
 for(let j=0;j<3;j++){
  const {at,box,post,label}=around(-37.5+j*4.44,905.76-j*2.26,-2.23);
  for(const u of [-1.24,1.24])box(u,0,1.55,.105,.105,3.19,metal);
  box(0,0,2.13,2.87,.2,1.85,metal);box(0,-.11,2.13,2.76,.04,1.73,[0x324866,0x823528,0x227074][j]);
  label(0,-.147,2.48,2.45,.54,['阳光广场','美 食 城','花江荟谷'][j]);box(0,.11,2.13,2.76,.04,1.73,[0x452c24,0x2a4961,0x742c27][j]);
  label(0,-.147,1.8,2.47,.32,['商业街  →','餐饮 · 小吃','购物 · 餐饮'][j]);
  sign.put(at(0,.15),-2.23+Math.PI,northGrade33(...at(0,0))+2.13,2.51,.48,['美食城','后街商业区','北门'][j]);
  post(0,0,2.92,.24)
 }
 // Rows of individual square canopies face the plaza. Keep the centreline clear.
 const colors33=[0x304c72,0xd4ccbb,0x974434,0x414d6c,0x2f568c,0xc8b99c,0x395888];
 for(let j=0;j<7;j++){
  // Right of the outgoing gate road 692519517, open counters towards the plaza.
  const t=-1.1387,x=-3.46+j*3.26*Math.cos(t),y=914.29+j*3.26*Math.sin(t);
  const {at,box,post,label}=around(x,y,t),col=colors33[j],h=northGrade33(x,y);
  canopy(at,1.605,.085,h+2.26,h+3.13,col);
  for(const u of [-1,1]){
   box(0,1.52*u,2.16,3.19,.063,.216,col);box(u*1.52,0,2.16,.063,3.1,.216,col);
   for(const v of [-1.46,1.46])box(u*1.46,v,1.134,.054,.054,2.31,metal)
  }
  box(0,1.46,.62,2.95,.08,1.22,0x727476);box(0,-.8,.43,2.6,.8,.884,0x423b39);
  box(0,-.8,.9,2.78,.93,.074,0xd8cec1);box(0,-1.25,.48,2.5,.07,.65,[0x963124,0x3d625e,0xb67b25][j%3]);
  label(0,-1.295,.5,2.18,.39,['米粉','小吃','奶茶','烤串','饮品','水果','煎饼'][j]);
  for(let m=-2;m<=2;m++)box(.44*m,-.84,1.04,.36,.45,.23,[0xc69447,0x74854f,0xab6541][(m+j+3)%3]);
  post(0,0,3.14,3.06)
 }
 const can=mesh33('后街 · 摊棚与庭院灯',p,ix,colors);can.material.side=T.DoubleSide;can.castShadow=true;
 const bush=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.98}),foliage.length);
 const o=new T.Object3D();
 foliage.forEach(([x,y,z,t,a,b,c,color],i)=>{
  o.position.set(x,y,z);o.rotation.y=t;o.scale.set(a,b,c);o.updateMatrix();bush.setMatrixAt(i,o.matrix);bush.setColorAt(i,new T.Color(color))
 });
 bush.name='后街 · 沿路绿篱';bush.castShadow=bush.receiveShadow=true;world.add(bush)
}

// Eight closed loops along campus carriageways in map.osm.
const lines48=[{"points":[[34.316,458.575],[-33.389,508.281],[-40.448,513.831],[-76.757,542.4],[-68.863,551.827],[-60.546,562.883],[-55.149,572.82],[-51.222,581.184],[-48.664,590.411],[-46.711,601.389],[-46.499,613.11],[-47.748,623.999],[-51.091,639.297],[-54.192,651.915],[-58.23,668.255],[-60.093,683.741],[-60.254,690.056],[-61.221,701.466],[-60.183,713.208],[-58.925,721.738],[-55.954,732.085],[-52.309,743.639],[-48.523,753.576],[-45.422,762.305],[-41.908,769.018],[-38.666,776.806],[-23.683,812.122],[-18.547,820.585],[-6.263,825.692],[14.943,828.639],[22.102,829.58],[34.93,831.463],[59.428,833.856],[80.0,834.643],[97.278,833.147],[106.713,830.876],[115.101,827.885],[127.184,821.205],[137.696,814.027],[146.486,807.048],[156.193,799.094],[164.56,789.7],[171.589,779.354],[177.127,768.209],[181.849,757.198],[184.558,745.345],[186.239,732.605],[187.921,719.999],[187.115,703.748],[185.222,690.587],[183.329,678.236],[182.796,668.565],[182.121,656.612],[184.276,641.17],[188.475,621.861],[192.734,612.567],[198.01,604.336],[211.724,585.925],[240.663,557.4],[272.532,526.47],[259.714,524.044],[209.67,514.595],[188.324,510.563],[159.043,503.606],[140.002,497.635],[125.079,492.34],[57.525,467.792]],"stops":[["怡园食堂",101,484],["沁园食堂",205,514],["淑苑",103,832],["乐学路",187,707],["清苑",-35,784],["泾苑",-50,620]]},{"points":[[447.836,335.49],[441.875,332.311],[412.191,316.026],[384.149,322.983],[374.915,325.276],[334.357,332.632],[308.902,333.374],[275.956,331.513],[240.995,323.648],[216.658,318.164],[202.682,328.788],[187.307,340.054],[141.24,375.514],[133.124,381.684],[113.58,398.489],[77.553,425.796],[76.385,426.682],[34.316,458.575],[57.525,467.792],[125.079,492.34],[140.002,497.635],[159.043,503.606],[188.324,510.563],[209.67,514.595],[259.714,524.044],[272.532,526.47],[279.218,520.079],[340.741,461.943],[387.864,416.081],[421.979,377.729]],"stops":[["厚学路",380,422],["信通楼",290,332],["第一教学楼",165,356],["怡园路",91.3,480.07],["致新路",427.03,324.17]]},{"points":[[-305.478,299.709],[-295.379,334.05],[-290.113,360.902],[-283.628,400.118],[-282.833,403.917],[-278.231,426.04],[-273.912,437.992],[-268.645,449.668],[-262.292,460.824],[-254.196,471.425],[-249.766,476.676],[-245.013,482.303],[-234.743,492.107],[-223.536,500.438],[-211.251,507.55],[-197.748,513.731],[-183.974,518.694],[-166.625,521.973],[-152.105,523.535],[-136.306,523.668],[-122.663,523.801],[-108.485,525.817],[-94.711,531.998],[-76.757,542.4],[-40.448,513.831],[-33.389,508.281],[34.316,458.575],[2.688,440.13],[-36.168,414.031],[-94.831,357.313],[-98.476,352.594],[-130.799,310.731],[-144.664,288.609],[-153.253,273.045],[-163.503,251.476],[-251.155,279.935],[-302.427,298.49]],"stops":[["博学路",-207.33,265.71],["求实路",0.46,483.43],["彩虹大道",-65.5,385.67],["依山路",-286.87,380.51]]},{"points":[[-456.305,-35.67],[-450.464,32.48],[-447.434,65.414],[-442.006,85.565],[-434.897,104.973],[-411.718,139.336],[-364.192,204.994],[-335.162,245.217],[-312.164,287.412],[-305.478,299.709],[-302.427,298.49],[-251.155,279.935],[-163.503,251.476],[-168.759,236.654],[-176.251,210.887],[-180.782,197.062],[-185.303,173.001],[-187.84,154.125],[-187.699,124.724],[-184.648,75.55],[-184.789,-26.077],[-346.369,-30.564]],"stops":[["正德路",-265.58,-28.32],["彩虹大道",-184.72,24.74],["博学路",-207.33,265.71],["求学路",-387.96,172.17]]},{"points":[[441.875,332.311],[447.836,335.49],[470.552,284.488],[484.851,241.85],[496.521,195.456],[504.606,154.601],[508.11,110.534],[492.231,93.563],[471.126,76.957],[444.614,60.551],[417.871,51.035],[394.832,46.482],[393.211,46.161],[365.893,45.275],[338.807,45.973],[326.855,47.789],[287.062,53.86],[273.338,56.585],[261.174,60.185],[214.252,74.066],[190.599,80.369],[159.234,82.131],[130.919,79.572],[103.249,70.388],[94.288,82.33],[85.588,93.806],[78.972,106.136],[74.754,113.957],[72.478,121.966],[71.723,132.302],[73.304,146.802],[75.338,155.055],[77.956,165.657],[81.882,179.216],[89.173,198.558],[103.37,225.864],[124.415,254.644],[136.085,267.794],[152.276,282.405],[170.874,294.835],[175.465,297.504],[216.658,318.164],[240.995,323.648],[275.956,331.513],[308.902,333.374],[334.357,332.632],[374.915,325.276],[384.149,322.983],[412.191,316.026]],"stops":[["厚学路",459.19,309.99],["正德路",237.71,67.13],["致新路",196.06,307.83]]},{"points":[[-184.789,-26.077],[-164.349,-26.044],[-151.027,-25.523],[-120.095,-15.265],[-92.818,-0.222],[-64.996,15.354],[-51.977,19.375],[-42.895,22.178],[-37.498,23.285],[-19.736,25.224],[0.352,26.908],[28.717,31.738],[53.487,39.06],[66.205,44.976],[81.389,51.8],[103.249,70.388],[130.919,79.572],[159.234,82.131],[190.599,80.369],[214.252,74.066],[221.804,24.161],[220.907,3.933],[218.582,-8.441],[213.195,-21.303],[208.17,-29.013],[200.84,-35.371],[146.758,-71.141],[149.175,-92.311],[149.507,-113.469],[148.289,-135.847],[144.573,-158.29],[136.991,-176.314],[125.502,-197.239],[112.724,-218.232],[105.545,-229.088],[97.449,-241.418],[83.463,-263.296],[71.944,-286.715],[63.516,-309.335],[-26.895,-288.52],[-104.911,-270.563],[-133.175,-262.277],[-146.013,-258.511],[-245.255,-227.67],[-241.287,-219.295],[-221.33,-172.414],[-213.758,-150.691],[-205.834,-122.985],[-195.745,-83.26]],"stops":[["厚学路",-195.63,-243.09],["前程路",173.8,-53.26],["彩虹大道",-190.27,-54.67],["正德路",-78.91,7.57]]},{"points":[[-514.957,-44.012],[-456.305,-35.67],[-346.369,-30.564],[-184.789,-26.077],[-195.745,-83.26],[-205.834,-122.985],[-213.758,-150.691],[-221.33,-172.414],[-241.287,-219.295],[-245.255,-227.67],[-263.48,-261.358],[-294.523,-307.43],[-321.297,-345.105],[-350.739,-380.831],[-381.42,-414.064],[-384.542,-416.823],[-397.38,-427.325],[-492.382,-276.667],[-575.604,-147.223],[-560.198,-129.211],[-546.222,-110.855],[-538.469,-95.357],[-532.105,-82.385]],"stops":[["劝学路",-444.88,-352.0],["正德路",-265.58,-28.32],["彩虹大道",-279.0,-284.39]]},{"points":[[313.735,-504.991],[307.935,-507.406],[219.739,-507.528],[114.94,-503.373],[84.762,-488.817],[103.904,-443.997],[122.069,-399.741],[40.196,-363.705],[63.516,-309.335],[75.398,-315.362],[98.356,-326.628],[133.588,-339.024],[163.211,-342.458],[192.261,-344.009],[224.895,-342.923],[250.652,-336.631],[279.107,-326.229],[306.294,-314.763],[313.947,-310.709],[343.308,-287.512],[370.294,-263.385],[400.642,-230.661],[425.382,-192.742],[445.732,-156.285],[471.207,-96.953],[488.365,-47.18],[502.411,29.201],[665.723,-15.575],[658.604,-45.795],[636.009,-144.243],[618.569,-202.579],[602.479,-242.104],[573.782,-291.467],[528.863,-347.443],[482.142,-392.939],[431.333,-434.702],[382.518,-466.241],[337.841,-492.174]],"stops":[["恒学路",167.34,-505.45],["圣人山路",647.31,-95.02],["厚学路",495.39,-8.99],["明学路",51.86,-336.52]]}];

// Auto-generated by work/grid48.cjs from half-metre road and forecourt samples.



// Local shoulder offsets in millimetres, sampled by work/verge53.cjs.


// Signed coordinates, metric vertical offsets. Re-evaluate only triangles
// touching a changed patch. Split both sides of a shared edge identically.
let laneHeight48=()=>undefined,terrainBase48=()=>undefined;
function seatRoads48(sportGrade){
 const str=atob(levels48),data=new DataView(Uint8Array.from(str,c=>c.charCodeAt(0)).buffer);
 const grid=new Map(),active=new Set(),floorBins=new Map(),roads87=faceStore87(),key=(x,y)=>x*4096+y;
 const cell=(x,y)=>key(Math.floor(x/8),Math.floor(y/8));
 const report=window.roadReport48={surface:[],trees:0,tufts:0};
 for(let j=0;j<data.byteLength;j+=8){
  const k=data.getInt32(j,true),x=Math.round(k/4096),y=k-4096*x;
  grid.set(k,data.getUint32(j+4,true));
  for(const i of [-2,2])for(const t of [-2,2])active.add(cell(x+i,y+t))
 }
 const base=new Map(),roadData=new DataView(Uint8Array.from(atob(bases48),c=>c.charCodeAt(0)).buffer);
 for(let i=0;i<roadData.byteLength;i+=6)base.set(roadData.getInt32(i,true),roadData.getUint16(i+4,true));
 const fine=[new Set(),new Set(),new Set()];
 for(const [j,m]of [grid,grid,base].entries())for(const [k,d]of m){
  if(j===0&&!(d&65535)||j===1&&!(d>>>16))continue;
  const x=Math.round(k/4096),y=k-4096*x;
  for(const a of [-1,1])for(const b of [-1,1]){
   fine[j].add(key(Math.floor((x+a)/2),Math.floor((y+b)/2)));
   active.add(cell(x+a,y+b))
  }
 }
 // The older raised lawn at the east lip of the plaza overlaps the
 // lakeside slope. Blend its edge to the final terrain underneath.
 for(let i=62;i<=107;i++)for(let j=347;j<=382;j++){
  fine[0].add(key(Math.floor(i/2),Math.floor(j/2)));active.add(cell(i,j))
 }
 for(let i=364;i<415;i++)for(let j=253;j<337;j++){
  fine[1].add(key(Math.floor(i/2),Math.floor(j/2)));active.add(cell(i,j))
 }
 function at(x,y,s){
  const k=key(x,y);
  if(s===32)return (base.get(k)||0)*.001;
  return (((grid.get(k)>>>s)&65535)-(s===0?(verge53.get(k)||0):0))*.001
 }
 function delta(x,y,s){
  const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;
  
  return mix(mix(at(X,Y,s),at(X+1,Y,s),u),mix(at(X,Y+1,s),at(X+1,Y+1,s),u),v)
 }
 function graded(x,y,z,layer){
  if(layer===64||layer===80){
   const w=1-T.MathUtils.smoothstep(Math.hypot(x-76,y-359),5,11);
   if(!w)return z;
   const [soil,road]=sample(x,y)??[];
   if(layer===64&&isFinite(soil))return mix(z,Math.min(z,soil+.115),w);
   if(layer===80&&isFinite(road)&&isFinite(soil))return mix(z,Math.min(z,Math.max(soil+.19,road+.134)),w);
   return z
  }
  if(layer===48)return inlay(x,y,z);
  const h=z-delta(x,y,layer);
  if(layer===0)return sportGrade(x,y,h);
  if(layer!==16||x<364||x>414||y<253||y>336)return h;
  const soil=sample(x,y)?.[0];if(!isFinite(soil))return h;
  const w=T.MathUtils.smoothstep(Math.min(x-364,414-x,y-253,336-y),0,12);
  return mix(h,Math.min(h,soil-.035),w)
 }
 function overlaps(x,X,y,Y){
  for(let a=Math.floor(x/8);a<=Math.floor(X/8);a++)
   for(let b=Math.floor(y/8);b<=Math.floor(Y/8);b++)if(active.has(key(a,b)))return true;
  return false
 }
 function register(a,b,c,kind){
  const [x,y,z]=a,u=b[0]-x,v=b[1]-y,s=c[0]-x,t=c[1]-y,d=u*t-v*s;
  if(d<.00001)return;
  const face=roads87.insert(x,y,z,b[0],b[1],b[2],c[0],c[1],c[2])*4+kind;
  for(let l=Math.floor((x+Math.min(0,u,s))/8);l<=Math.floor((x+Math.max(0,u,s))/8);l++)
   for(let m=Math.floor((y+Math.min(0,v,t))/8);m<=Math.floor((y+Math.max(0,v,t))/8);m++){
    const k=key(l,m);if(kind<2&&!active.has(k))continue;
    if(!floorBins.has(k))floorBins.set(k,[]);
    floorBins.get(k).push(face)
   }
 }
 // Resample only paving within the three classroom blocks. Keep the
 // designed offset of the curb base, reveals and verge below their tops.
 for(let x=-60;x<218;x+=4)for(let y=126;y<432;y+=4){
  if(courtWeight66(x,y))active.add(cell(x,y))
 }
 function patch(o,layer){
  const local=layer===96;
  const g=o.geometry,p=g.attributes.position,c=g.attributes.color,idx=g.index.array,attrs=Object.entries(g.attributes);
  const top=new Map(),column=(x,y)=>Math.round(x*1000)*1000000+Math.round(y*1000);
  const curb=local&&o===objects['道路两侧 · 人行道与路缘石'],trim=local&&o.name==='四至六教 · 铺装收边';
  if(curb||trim)for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=-p.getZ(i);if(!courtWeight66(x,y))continue;
   const k=column(x,y);top.set(k,Math.max(top.get(k)??-Infinity,p.getY(i)))
  }
  function relief(i,x,y,h){
   const red=c?.array[i*c.itemSize];
   if(curb||trim)return (curb?.29:.184)+h-(top.get(column(x,y))??h);
   if(o===objects['山体与校园绿地'])return .065;
   if(o===objects['校内景观'])return red===48?.077:red===128?.185:.174;
   return red===114||red===60?.15:red===210?.133:.105
  }
  function level(x,y,h,up){
   if(!local)return graded(x,y,h,layer);
   const w=courtWeight66(x,y),z=mix(h,schoolDatum68+up,w);
   // The lake path crosses the taper. Its old grade and the lawn are
   // triangulated separately. Seat it above both final turf layers.
   if(up===.133&&w>0&&w<1){
    const ground=sample(x,y)?.[0];
    if(Number.isFinite(ground))return Math.max(z,ground+.055*Math.min(1,w*20))
   }
   return z
  }
  function near(x,X,y,Y){
   if(local){
    if(x>218||X< -60||y>432||Y<126)return false;
    const r=(X-x+Y-y)*.5;
    for(const plot of schoolPlots68){
     const a=(x+X)*.5-plot[0],b=(y+Y)*.5-plot[1];
     if(Math.abs(a*plot[2]-b*plot[3])<92+r&&Math.abs(a*plot[3]+b*plot[2])<67+r)return true
    }
    return false
   }
   if(layer===0&&x<666&&X>455&&y<390&&Y>2&&sportGrade.near(x,X,y,Y))return true;
   if(layer===48)return true;
   if(layer>=64)return x<87&&X>65&&y<370&&Y>348;
   const m=fine[layer/16];
   for(let i=Math.floor(x/2);i<=Math.floor(X/2);i++)
    for(let j=Math.floor(y/2);j<=Math.floor(Y/2);j++)if(m.has(key(i,j)))return true;
   return false
  }
  const retained=new idx.constructor(idx.length),extra=attrs.map(()=>[]),sub=[],mid=new Map();
  let end=0,changed=0;
  const original=i=>[p.getX(i),-p.getZ(i),p.getY(i),i];
  const newVertex=(x,y,z,a,b=a)=>{
   const k=p.count+extra[0].length/attrs[0][1].itemSize;
   attrs.forEach(([name,attr],j)=>{
    const n=attr.itemSize,read=(i,m)=>i<p.count?attr.array[i*n+m]:extra[j][(i-p.count)*n+m];
    if(name==='position')extra[j].push(x,z,-y);
    else for(let m=0;m<n;m++)extra[j].push((read(a,m)+read(b,m))*.5)
   });
   return k
  };
  function split(a,b){
   const k=Math.min(a[3],b[3])*16777216+Math.max(a[3],b[3]);
   if(mid.has(k))return mid.get(k);
   const x=(a[0]+b[0])*.5,y=(a[1]+b[1])*.5,z=(a[2]+b[2])*.5;
   const lift=local?(a[4]+b[4])*.5:0;
   const q=[x,y,z,newVertex(x,y,level(x,y,z,lift),a[3],b[3]),lift];mid.set(k,q);return q
  }
  function length(a,b){return (a[0]-b[0])**2+(a[1]-b[1])**2}
  function divide(a,b,c){
   const ab=length(a,b),bc=length(b,c),ca=length(c,a);
   if(Math.max(ab,bc,ca)>(local?2.0:layer>=64?.185:2.15)&&near(Math.min(a[0],b[0],c[0]),Math.max(a[0],b[0],c[0]),Math.min(a[1],b[1],c[1]),Math.max(a[1],b[1],c[1]))){
    if(bc>ab&&bc>=ca)[a,b,c]=[b,c,a];else if(ca>ab&&ca>bc)[a,b,c]=[c,a,b];
    const v=split(a,b);divide(a,v,c);divide(v,b,c);return
   }
   sub.push(a[3],b[3],c[3])
  }

  const edits=new Map();
  function source(i){
   if(!edits.has(i)){
    const q=original(i);edits.set(i,q);
    q[4]=local?relief(i,q[0],q[1],q[2]):0;
    p.setY(i,level(q[0],q[1],q[2],q[4]))
   }
   return edits.get(i)
  }
  for(let j=0;j<idx.length;j+=3){
   const a=idx[j],b=idx[j+1],d=idx[j+2];
   // A former retaining wall crossing the lawn outside the classroom apron.
   if(trim&&(p.getX(a)-106.53)*.7158+(p.getZ(a)+313.41)*.6983< -51&&
     Math.abs((p.getX(a)-106.53)*.6983-(p.getZ(a)+313.41)*.7158)<17){changed++;continue}
   if((local?(o!==objects['校内景观']||[48,128,173].includes(c.array[a*c.itemSize])):layer>=64?(layer===80||c.array[a*c.itemSize]===210):layer===48?[136,147,79].includes(c.array[a*c.itemSize]):!layer||(layer===16?c.array[a*c.itemSize]===48:[179,192].includes(c.array[a*c.itemSize])))&&p.getY(a)>-5&&p.getY(a)<12&&
     near(Math.min(p.getX(a),p.getX(b),p.getX(d)),Math.max(p.getX(a),p.getX(b),p.getX(d)),
      -Math.max(p.getZ(a),p.getZ(b),p.getZ(d)),-Math.min(p.getZ(a),p.getZ(b),p.getZ(d)))){
    divide(source(a),source(b),source(d));changed++
   }else{retained[end++]=a;retained[end++]=b;retained[end++]=d}
  }
  for(const [j,[name,attr]] of attrs.entries()){
   const array=new attr.array.constructor(attr.array.length+extra[j].length);
   array.set(attr.array);array.set(extra[j],attr.array.length);
   g.setAttribute(name,new T.BufferAttribute(array,attr.itemSize,attr.normalized))
  }
  const out=new Uint32Array(end+sub.length);out.set(retained.subarray(0,end));out.set(sub,end);
  g.setIndex(new T.BufferAttribute(out,1));g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
  report.surface.push([o.name,changed,sub.length/3])
 }
 const hill=objects['山体与校园绿地'],yard=objects['校内景观'];
 const rim=objects['四至六教 · 铺装收边'];if(rim)patch(rim,96);
 for(let x=454;x<688;x+=4)for(let y=-16;y<395;y+=4)if(sportGrade.near(x,x+4,y,y+4))active.add(cell(x,y));
 patch(hill,0);alignSeams(hill.geometry);patch(objects["道路与人行道"],32);
 for(const o of [hill,yard,objects['道路与人行道'],objects['道路两侧 · 人行道与路缘石'],...world.children.filter(o=>/^环湖步道 |^花江步道|亲水步道/.test(o.name))]){
  if(o===yard)patch(yard,16);
  if(o===objects['道路与人行道'])patch(o,64);
  if(o===objects['道路两侧 · 人行道与路缘石'])patch(o,80);
  if(!o?.isMesh||!o.geometry.index)continue;
  if(o===hill||o===yard||o===objects['道路与人行道']||o===objects['道路两侧 · 人行道与路缘石'])patch(o,96);
  if(o===hill||o===yard)gradeArtsCourt(o);
  const g=o.geometry,idx=g.index.array,p=g.attributes.position,c=g.attributes.color;
  const point=i=>[p.getX(i),-p.getZ(i),p.getY(i)];
  for(let j=0;j<idx.length;j+=3){
   const a=idx[j],b=idx[j+1],d=idx[j+2];
   if(p.getY(a)<-5||p.getY(a)>10)continue;
   if((o===hill||o===yard)&&!overlaps(Math.min(p.getX(a),p.getX(b),p.getX(d)),Math.max(p.getX(a),p.getX(b),p.getX(d)),
       -Math.max(p.getZ(a),p.getZ(b),p.getZ(d)),-Math.min(p.getZ(a),p.getZ(b),p.getZ(d))))continue;
   if(o.name.includes('亲水步道')&&c&&c.array[a*c.itemSize]!==175)continue;
   register(point(a),point(b),point(d),o===hill?0:o===yard?(c.array[a*c.itemSize]===48?0:1):o===objects['道路与人行道']&&[60,114].includes(c.array[a*c.itemSize])?3:2)
  }
 }
 function sample(x,y){
  const bin=floorBins.get(cell(x,y));if(!bin)return;
  let road=-Infinity,lane=-Infinity,land=-Infinity,apron=-Infinity;
  for(const code of bin){
   const kind=code&3,h=pavingTop87(code>>>2,x,y,.00001,roads87);
   if(!kind)land=Math.max(land,h);else if(kind>=2){road=Math.max(road,h);if(kind===3)lane=Math.max(lane,h)}else apron=Math.max(apron,h)
  }
  return [land,road,apron,lane]
 }
 function inlay(x,y,h){
  const z=sample(x,y)?.[1];
  return isFinite(z)?z+.012:h
 }
 patch(objects['正德广场与中心轴线'],48);
 // Conservative padded triangle edges. Only queried while preparing spring meshes.
 pathTop102=(x,y)=>sample(x,y)?.[1];
 clearOfLane102=(x,z,pad)=>{
  const y=-z;
  for(let i=Math.floor((x-pad)/8);i<=Math.floor((x+pad)/8);i++)
   for(let j=Math.floor((y-pad)/8);j<=Math.floor((y+pad)/8);j++){
    const bin=floorBins.get(key(i,j));if(!bin)continue;
    for(const code of bin){
     if((code&3)!==3)continue;
     const id=code>>>2,p=roads87.pages[id>>>14],k=(id&16383)*9;
     let outside=false;
     for(let a=k;a<k+9;a+=3){
      const b=a===k+6?k:a+3,u=p[b]-p[a],v=p[b+1]-p[a+1];
      const cross=u*(y-p[a+1])-v*(x-p[a]);
      if(cross<0&&cross*cross>pad*pad*(u*u+v*v)){outside=true;break}
     }
     if(!outside)return false
    }
   }
  return true
 };
 laneHeight48=(x,y)=>{
  const h=sample(x,y)?.[3];
  if(isFinite(h))return h
 };
 terrainBase48=(x,y)=>{
  const h=sample(x,y)?.[0];
  return isFinite(h)?h:site.soil?.(x,-y,false)
 };
 const old=supportedHeight;
 supportedHeight=function(x,y){
  const original=old(x,y);
  if(!floorBins.has(cell(x,y))||deckHeight(x,y)!==undefined)return original;
  const q=sample(x,y);if(!q)return original;
  const [h,road,apron]=q;
  if(courtWeight66(x,y)>0){
   const step=thresholdHeight(x,y);
   if(step!==undefined)return step;
   const height=Math.max(h,road,apron);
   if(isFinite(height))return height
  }
  if(isFinite(road))return road;
  if(!isFinite(h))return original;
  if(isFinite(apron))return Math.max(h,apron);
  return sportGrade.near(x,x,y,y)||delta(x,y,0)||delta(x,y,16)||x>63&&x<106&&y>348&&y<381||x>318&&x<415&&y>259&&y<335?h:original
 };
 for(const it of linked){
  const name=it.parts[0]?.name||'',grass=/样丛/.test(name);
  if(!grass&&!/阔叶树样株|池杉|苏铁/.test(name))continue;
  for(let i=0;i<it.p.length;i+=3){
   const x=it.p[i],y=-it.p[i+2],j=i/3*16,bin=drainTiles33.get(drainTile33(x,y));
   if(grass&&bin?.some(q=>q.lines.every(f=>f(x,y)>=-.24))){
    it.matrices[j+13]=it.p[i+1]=-42;report.tufts++;continue
   }
   if(!sportGrade.near(x,x,y,y)&&!courtWeight66(x,y)&&(!active.has(cell(x,y))||!(delta(x,y,0)||delta(x,y,16)||x>364&&x<414&&y>253&&y<336)))continue;
   const q=sample(x,y);if(!q||!isFinite(q[0]))continue;
   it.p[i+1]=it.matrices[j+13]=grass&&q[1]>q[0]?-42:Math.max(...q)-.025;
   if(grass)report.tufts++;else report.trees++
  }
 }
}

// OSM road nodes for the seven extended events, in site.courses order.
const raceRoutes58=[[[348.373,547.075],[314.933,534.701],[279.218,520.079],[272.532,526.47],[259.714,524.044],[209.67,514.595],[188.324,510.563],[159.043,503.606],[140.002,497.635],[125.079,492.34],[57.525,467.792],[34.316,458.575],[-33.389,508.281],[-40.448,513.831],[-76.757,542.4],[-94.711,531.998],[-108.485,525.817],[-122.663,523.801],[-136.306,523.668],[-152.105,523.535],[-166.625,521.973],[-183.974,518.694],[-197.748,513.731],[-211.251,507.55],[-223.536,500.438],[-234.743,492.107],[-245.013,482.303],[-249.766,476.676],[-254.196,471.425],[-262.292,460.824],[-268.645,449.668],[-273.912,437.992],[-278.231,426.04],[-282.833,403.917],[-283.628,400.118],[-290.113,360.902],[-306.717,361.434]],[[275.956,331.513],[240.995,323.648],[216.658,318.164],[202.682,328.788],[187.307,340.054],[141.24,375.514],[133.124,381.684],[113.58,398.489],[77.553,425.796],[76.385,426.682],[34.316,458.575],[2.688,440.13],[-36.168,414.031],[-94.831,357.313],[-98.476,352.594],[-130.799,310.731],[-144.664,288.609],[-153.253,273.045],[-163.503,251.476],[-251.155,279.935],[-302.427,298.49],[-305.478,299.709],[-295.379,334.05],[-290.113,360.902],[-306.717,361.434],[-321.71,361.977]],[[421.979,377.729],[447.836,335.49],[441.875,332.311],[412.191,316.026],[384.149,322.983],[374.915,325.276],[334.357,332.632],[308.902,333.374],[275.956,331.513],[240.995,323.648],[216.658,318.164],[202.682,328.788],[187.307,340.054],[141.24,375.514],[133.124,381.684],[113.58,398.489],[77.553,425.796],[76.385,426.682],[34.316,458.575],[2.688,440.13],[-36.168,414.031],[-94.831,357.313],[-98.476,352.594],[-130.799,310.731],[-144.664,288.609],[-153.253,273.045],[-163.503,251.476],[-251.155,279.935],[-302.427,298.49],[-305.478,299.709],[-295.379,334.05]],[[187.307,340.054],[202.682,328.788],[216.658,318.164],[240.995,323.648],[275.956,331.513],[308.902,333.374],[334.357,332.632],[374.915,325.276],[384.149,322.983],[412.191,316.026],[441.875,332.311],[447.836,335.49],[470.552,284.488],[484.851,241.85],[496.521,195.456],[504.606,154.601],[508.11,110.534],[492.231,93.563],[471.126,76.957],[444.614,60.551],[417.871,51.035],[394.832,46.482],[393.211,46.161],[365.893,45.275],[338.807,45.973],[338.787,33.854],[338.807,29.234],[339.059,-46.737],[339.089,-56.397],[339.331,-125.699],[406.18,-125.334]],[[600.133,795.372],[572.231,798.463],[570.569,798.441],[569.15,798.219],[568.002,797.798],[567.206,797.189],[566.441,796.28],[565.716,795.184],[564.76,793.378],[552.465,766.437],[528.611,723.81],[506.046,693.235],[471.882,654.552],[433.911,611.658],[409.866,585.061],[394.873,571.812],[380.796,562.628],[348.373,547.075],[314.933,534.701],[279.218,520.079],[272.532,526.47],[259.714,524.044],[209.67,514.595],[188.324,510.563],[159.043,503.606],[140.002,497.635],[125.079,492.34],[57.525,467.792],[34.316,458.575],[-33.389,508.281],[-40.448,513.831],[-76.757,542.4],[-68.863,551.827],[-60.546,562.883],[-55.149,572.82],[-51.222,581.184],[-48.664,590.411],[-46.711,601.389]],[[380.796,562.628],[348.373,547.075],[314.933,534.701],[279.218,520.079],[272.532,526.47],[259.714,524.044],[209.67,514.595],[188.324,510.563],[159.043,503.606],[140.002,497.635],[125.079,492.34],[57.525,467.792],[34.316,458.575],[-33.389,508.281],[-40.448,513.831],[-76.757,542.4],[-68.863,551.827],[-60.546,562.883],[-55.149,572.82],[-51.222,581.184],[-48.664,590.411],[-46.711,601.389],[-46.499,613.11],[-47.748,623.999],[-51.091,639.297],[-54.192,651.915],[-58.23,668.255],[-60.093,683.741],[-60.254,690.056],[-61.221,701.466],[-60.183,713.208],[-58.925,721.738],[-55.954,732.085],[-52.309,743.639],[-48.523,753.576],[-45.422,762.305],[-41.908,769.018],[-38.666,776.806],[-23.683,812.122],[-18.547,820.585],[-6.263,825.692],[14.943,828.639],[22.102,829.58]],[[406.18,-125.334],[339.331,-125.699],[339.089,-56.397],[339.059,-46.737],[338.807,29.234],[338.787,33.854],[338.807,45.973],[326.855,47.789],[287.062,53.86],[273.338,56.585],[261.174,60.185],[214.252,74.066],[190.599,80.369],[159.234,82.131],[130.919,79.572],[103.249,70.388],[94.288,82.33],[85.588,93.806],[78.972,106.136],[74.754,113.957],[72.478,121.966],[71.723,132.302],[73.304,146.802],[75.338,155.055],[77.956,165.657],[81.882,179.216],[89.173,198.558],[103.37,225.864],[124.415,254.644],[136.085,267.794],[152.276,282.405],[170.874,294.835],[175.465,297.504],[216.658,318.164],[222.75,313.556]]];




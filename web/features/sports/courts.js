import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function fitCourts30Impl({objects,hoopModel30,study,courtMap30,field32,world,setupPlay32},){
 const field=objects['跑道 · 球场 · 游泳池'],west=objects['西区 · 双篮球场'],xin=objects['四十五教北 · 篮球组团'],original=objects['B区 · 十二片球场篮架与编网'];
 if(!field||field.geometry.attributes.position.count!==12295||!original||original.geometry.attributes.position.count!==22464||
   west?.geometry.attributes.position.count!==7336||xin?.geometry.attributes.position.count!==29320){console.warn('球场源模型已经改变，请重新核对场地索引');return}
 const hoop=hoopModel30(original.geometry),batches=new Map(),audit={counts:{},boards:0,goals:0,nets:0,areas:[],tables:2};
 const solid=new T.MeshStandardMaterial({roughness:.72,metalness:.13,vertexColors:true,side:T.DoubleSide,flatShading:true});
 const box=new T.BoxGeometry(),steel=new T.MeshStandardMaterial({roughness:.71,metalness:.17});
 const netCanvas=document.createElement('canvas');netCanvas.width=netCanvas.height=64;
 const pen=netCanvas.getContext('2d');pen.fillStyle='#fff';pen.fillRect(0,0,64,7);pen.fillRect(0,0,7,64);
 const gridTex=new T.CanvasTexture(netCanvas);gridTex.wrapS=gridTex.wrapT=T.RepeatWrapping;
 const cord=new T.MeshStandardMaterial({map:gridTex,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.94});
 cord.forceSinglePass=true;
 const materials={};
 function rubber(mat,key){
  mat.customProgramCacheKey=()=>key;
  mat.onBeforeCompile=sh=>{
   sh.uniforms.grit30={value:study.noise};
   sh.vertexShader='varying vec2 floor30;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloor30=position.xz;');
   sh.fragmentShader='varying vec2 floor30;uniform sampler2D grit30;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float grit=texture2D(grit30,floor30*.237).r;
    float fleck=texture2D(grit30,mat2(.7,.71,-.71,.7)*floor30*.087).r;
    diffuseColor.rgb*=.80+.26*grit+.14*fleck;
    roughnessFactor=clamp(.86+.11*grit,.83,1.);
   `)
  };
  return mat
 }
 function frame(g,start,count,type){
  const p=g.attributes.position,pt=i=>new V().fromBufferAttribute(p,start+i),pts=Array.from({length:count},(_,j)=>pt(j));
  // 以最长边定向。斜切角使用长边切向与法向投影，避免篮筐朝向场外。
  const z=pts.map((q,i)=>q.clone().sub(pts[(i+1)%count])).sort((a,b)=>b.lengthSq()-a.lengthSq())[0].normalize();
  const x=new V(z.z,0,-z.x),us=pts.map(q=>q.dot(x)),vs=pts.map(q=>q.dot(z)),u=Math.min(...us),v=Math.min(...vs);
  const W=Math.max(...us)-u,L=Math.max(...vs)-v,h=pt(0).y;
  const center=x.clone().multiplyScalar(u+W/2).addScaledVector(z,v+L/2);center.y=h;
  const targets=[];
  const zone=Math.floor(center.x/140)+','+Math.floor(center.z/140);
  if(!batches.has(zone))batches.set(zone,{hoops:[],bars:[],nets:[],faces:{}});
  const b=batches.get(zone),loc=(a,j,d)=>center.clone().addScaledVector(x,a).addScaledVector(z,d).add(new V(0,j,0));
  if(!materials[type])materials[type]=rubber(new T.MeshStandardMaterial({map:courtMap30(type),side:T.DoubleSide,roughness:.94}),'sport30');
  const surf=b.faces[type]??={pos:[],uv:[]};
  for(let i=1;i<count-1;i++)for(const k of [0,i,i+1]){
   surf.pos.push(...pts[k].toArray());surf.uv.push((us[k]-u)/W,1-(vs[k]-v)/L)
  }
  audit.counts[type]=(audit.counts[type]||0)+1;
  audit.areas.push([type,start,center.x,-center.z,h,W,L].map(n=>typeof n==='number'?+n.toFixed(3):n));
  function bar(a,j,d,w,t,l,col=0xf6f3e8){
   b.bars.push([loc(a,j,d),Math.atan2(z.x,z.z),new V(w,t,l),col])
  }
  function net(A,B,C,D,cell,col=0xe9efdc){
   const w=A.distanceTo(B)/cell,t=A.distanceTo(D)/cell;
   for(const [P,a,j] of [[A,0,0],[B,w,0],[C,w,t],[A,0,0],[C,w,t],[D,0,t]]){
    b.nets.push([P,a,j,col])
   }
  }

  if(type==='basket'||type==='half'){
   for(const end of [-1,1]){
    if(type==='half'&&end===1)continue;
    const distance=type==='half'?L/2-.02:L/2+Math.min(.41,1.93-1.58*L/28);
    b.hoops.push([loc(0,0,end*distance),Math.atan2(z.x,z.z)+(end===1?Math.PI:0),new V(1,1,1)]);
    const [base,rot]=b.hoops.at(-1);
    const pos=hoop.userData.rim.clone().applyAxisAngle(new V(0,1,0),rot).add(base);
    targets.push({pos,end,back:base.clone().sub(pos).dot(z)*end});
    audit.boards++
   }
  }else if(/football|small|five/.test(type)){
   const [width,H,depth]=type==='football'?[7.32,2.44,1.72]:type==='small'?[5,2.1,1.23]:[3,2,1.05],a=width/2;
   for(const end of [-1,1]){
    const base=(L/2-.095)*end,back=base+end*depth;
    bar(0,H+.055,base,width+.2,.11,.11);
    bar(0,.035,back,width+.14,.07,.07);bar(0,H,back,width+.14,.05,.05);
    for(const side of [-1,1]){
     const s=side*(a+.05);
     bar(s,H/2,base,.1,H,.1);bar(s,H/2-.01,back,.052,H+.02,.052);
     for(const y of [.034,H])bar(s,y,(base+back)/2,.065,.064,depth);
     net(loc(s,0,base),loc(s,0,back),loc(s,H,back),loc(s,H,base),.125)
    }
    for(const [j,d] of [[0,back],[H,base]])net(loc(-a,j,d),loc(a,j,d),loc(a,H,back),loc(-a,H,back),.125);
    targets.push({pos:loc(0,0,base),end,width,height:H});audit.goals++
   }
  }else{
   const [width,H,drop,sz]=({tennis:[12.72,1.07,1.03,.053],pickle:[6.7,.915,.88,.05],volley:[10,2.38,1,.101],badminton:[6.12,1.55,.76,.039]})[type];
   const a=Math.min(W*.49,width/2),col=0x1d4553;
   for(const j of [-a,a]){
    bar(j,(H+.06)/2,0,.082,H+.06,.082,col);bar(j,.045,0,.21,.09,.21,col);
    if(type==='volley')bar(j,.78,0,.2,1.56,.2,0x146b91)
   }
   bar(0,H,0,2*a,.049,.045);bar(0,H-drop,0,2*a,.028,.024,col);
   net(loc(-a,H-drop,0),loc(a,H-drop,0),loc(a,H,0),loc(-a,H,0),sz,0x0c242d);
   if(type==='volley')targets.push({width:a*2,height:H});audit.nets++
  }
  field32(type,center,x,z,W,L,targets)
 }
 // 分组索引来自这个版本的 Blender 场地面。B 区两处不规则多边形是乒乓球场。
 const groups={
  basket:[159,2213,2305,2398,2490,2582,2674,2766,2858,2950,3042,3134,3346,3478,3610,3802,3934,4231,4363,4496,4681,4813,5763,5895,6027,6159,6291,6423,6555,6687,6819,6951,7083,7215],
  half:[4946],football:[705,1533],small:[5083,5219],five:[5355,5491,5627],
  tennis:[280,301,321,341,361,381,402,424],pickle:[444,1385,1405,1425,1445,1465,1485,1505],
  volley:[251,3226,3246,3266,3286,3306,3326,3742,3762,3782,7347,7367,7387,7407,7427,7447],
  badminton:[4066,4086,4111,4131,4151,4171,4191,4211]
 };
 for(const [type,ids] of Object.entries(groups))for(const index of ids)frame(field.geometry,index,[4086,4496,4946].includes(index)?5:4,type);

 for(const [o,count] of [[west,2],[xin,8]]){
  for(let i=0;i<count;i++)frame(o.geometry,12+3664*i,4,'basket');
  const g=o.geometry,ix=g.index.array,v=g.attributes.position;
  for(let i=4;i<8;i++)v.setY(i,v.getY(12)-.004);
  v.needsUpdate=true;
  g.setIndex(Array.from(ix).filter(j=>j<8));o.material=rubber(new T.MeshStandardMaterial({color:0x954c40,side:T.DoubleSide,flatShading:true}),'pad30');
  o.castShadow=false;o.receiveShadow=true
 }
 // 只保留底板、跑道和原有非球场设施。原有板框和实心球门不得与新件叠放。
 original.visible=false;
 const g=field.geometry,c=g.attributes.color,raw=g.index.array,keep=[];
 // 两个乒乓区保留原有裁角、桌台和球网。原始底板与面层均用独立的灰青色防滑铺装。
 for(const [start,top,end] of [[106,119,135],[577,580,585]]){
  for(let i=start;i<end;i++){
   const col=new T.Color(i<top?0x547571:0x66968d);
   c.setXYZ(i,col.r,col.g,col.b)
  }
 }
 c.needsUpdate=true;
 for(let j=0;j<raw.length;j+=3){
  const i=raw[j],k=c.array[c.itemSize*i];
  if((i>=7463&&k!==231)||i>=460&&i<577||i>=106&&i<135||i>=577&&i<585||![27,22,33,45,183,208,216,202,231].includes(k))keep.push(i,raw[j+1],raw[j+2])
 }
 // 原底板低于面层 6 cm，调整到面层下 4 mm。B 区原本已有齐平底板。
 const v=g.attributes.position;
 for(let i=0;i<v.count;i++){
  const r=c.array[c.itemSize*i],h=v.getY(i);
  if((r===138&&Math.abs(h-1.033)>.001&&h>.8)||r===88&&h>.3)v.setY(i,h+.056)
 }
 v.needsUpdate=true;g.setIndex(keep);
 field.material=rubber(new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}),'track30');
 field.receiveShadow=true;
 const group=new T.Group();group.name='室外球场 · 分区器材与面层';world.add(group);
 function instances(name,items,geo,mat){
  if(!items.length)return;
  const inst=new T.InstancedMesh(geo,mat,items.length);
  items.forEach(([pos,yaw,scale,tint],i)=>{
   inst.setMatrixAt(i,new T.Matrix4().makeRotationY(yaw).scale(scale).setPosition(pos));
   if(tint!==undefined)inst.setColorAt(i,new T.Color(tint))
  });
  inst.computeBoundingSphere();inst.name=name;inst.castShadow=true;inst.receiveShadow=true;group.add(inst)
 }
 cord.vertexColors=true;
 for(const b of batches.values()){
  instances('篮球架 · 护垫与编网',b.hoops,hoop,solid);instances('球门与立柱',b.bars,box,steel);
  if(b.nets.length){
   const g=new T.BufferGeometry(),xyz=[],uv=[],rgb=[];
   for(const [p,u,v,col] of b.nets){xyz.push(...p.toArray());uv.push(u,v);rgb.push(...new T.Color(col).toArray())}
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
   const o=new T.Mesh(g,cord);o.name='球网 · 网眼';group.add(o)
  }
  for(const [type,f] of Object.entries(b.faces)){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(f.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(f.uv,2));
   g.computeVertexNormals();const o=new T.Mesh(g,materials[type]);o.name='球场铺装 · '+type;o.receiveShadow=true;group.add(o)
  }
 }
 setupPlay32();world.userData.sport30=audit
}

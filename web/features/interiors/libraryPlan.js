import * as T from '../../vendor/three.js';

// Inner curtain wall, traced from the 28 vertical glass panels of the campus
// mesh. The podium footprint and the upper perimeter live in nav and site.
export const court=[
 [169.33,179.17],
 [174.02,185.19],
 [185.11,186.4],
 [194.44,189.37],
 [199.71,193.67],
 [205.92,199.31],
 [210.89,205.88],
 [217.63,208.02],
 [224.89,206.83],
 [230.69,201.88],
 [232.99,195.61],
 [230.15,189.56],
 [226.63,182.16],
 [224.88,172.62],
 [225.55,163.47],
 [229.07,155.28],
 [231.89,149.52],
 [231.1,140.97],
 [226.4,135.87],
 [218.32,133.32],
 [211.47,135.04],
 [207.14,142.84],
 [201.6,148.76],
 [194.97,154.4],
 [186.45,158.03],
 [176.88,159.51],
 [169.87,164.44],
 [167.85,171.4]
];
export const libraryRise=4.25;
export const libraryStair={x:240,y:176.09,a:Math.PI,at:(s,t)=>[240-s,176.09-t],depth:0};
const squareGates=new Set([0,7,12,18]);
const portal=(x,y)=>Math.abs(y-175)<2.1&&x>265.8&&x<267.15;

export function libraryLayout(site,nav){
 const ground=nav.library[0][0],upper=site.libOutline;
 const walls=[];
 for(const [index,ring] of [ground,upper,court].entries()){
  const segments=[];
  for(const [i,[x,y]] of ring.entries()){
   const [X,Y]=ring[(i+1)%ring.length],length=Math.hypot(X-x,Y-y);
   if(length<.01)continue;
   const cx=(x+X)/2,cy=(y+Y)/2,dx=(X-x)/length,dy=(Y-y)/length;
   const door=index===0&&cx>266&&Math.abs(cy-175)<.1?2.48:index===2&&squareGates.has(i)?1.86:0;
   segments.push({cx,cy,dx,dy,a:Math.atan2(-dy,dx),half:length/2,door})
  }
  walls.push(segments)
 }
 function clear(x,y,floor,r,inside){
  if(!inside(floor===1?ground:upper,x,y)&&!(floor===1&&portal(x,y)))return false;
  if(floor>1&&inside(court,x,y))return false;
  for(const edges of [walls[floor===1?0:1],walls[2]])for(const w of edges){
   const u=x-w.cx,v=y-w.cy;
   if(Math.abs(u)>w.half+1||Math.abs(v)>w.half+1)continue;
   const depth=Math.abs(u*w.dy-v*w.dx),side=Math.abs(u*w.dx+v*w.dy);
   if(side>w.half+r)continue;
   if(floor===1&&side<w.door-r-.08)continue;
   if(depth<r+(floor>1&&edges===walls[2]?.32:.12))return false
  }
  return true
 }
 return {ground,upper,walls,clear}
}

// Retain the surveyed roof, stone fascia, projecting entrance, steps and
// metalwork. Drop the baked solid glazing, proxy desks and solid floor caps.
export function libraryShell(original){
 const g=original.geometry,p=g.attributes.position,finish=g.attributes.finish;
 const index=g.index.array,keep=[],skinPosition=p.clone(),colors=g.attributes.color.array;
 for(let j=0;j<index.length;j+=3){
  const a=index[j],b=index[j+1],c=index[j+2];
  const lo=Math.min(p.getY(a),p.getY(b),p.getY(c)),hi=Math.max(p.getY(a),p.getY(b),p.getY(c));
  const x=Math.min(p.getX(a),p.getX(b),p.getX(c)),k=finish.getX(a);
  // The entrance canopy in the export extended four metres into the
  // second-floor reading area. Keep its outside edge and cap at the facade.
  if(colors[4*a]===171&&colors[4*a+1]===171&&colors[4*a+2]===159&&x>261){
   for(const k of [a,b,c])skinPosition.setX(k,Math.max(265.88,p.getX(k)))
  }
  const front=x>266.5||x>262.2&&Math.abs(p.getZ(a)+175)<11.7;
  const wide=Math.max(Math.abs(p.getX(b)-p.getX(a)),Math.abs(p.getZ(b)-p.getZ(a)),
   Math.abs(p.getX(c)-p.getX(a)),Math.abs(p.getZ(c)-p.getZ(a)))>3;
  if(lo>=22.99||hi<1.56&&front||x>266.55&&hi<2||
    (k!==1&&(front||lo>=6||lo>=1.5&&k===5)&&
     !(wide&&(hi-lo<.03||hi-lo>15))&&!(k===6||k===7)&&
     !(lo<5.72&&x>262&&Math.abs(p.getZ(a)+175)<2.5&&hi>1.63)))keep.push(a,b,c)
 }
 const skin=new T.BufferGeometry();
 skin.setAttribute('position',skinPosition);
 for(const name of ['normal','color'])skin.setAttribute(name,g.attributes[name]);
 skin.setIndex(keep);
 const m=new T.Mesh(skin,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65,emissive:0x181719}));
 m.name='图书馆 · 原有幕墙骨架与屋面';m.receiveShadow=true;m.castShadow=true;
 return m
}

export function glazing({layout,n,level,ceiling,frame,glass,origin,part,labelSign}){
 const put=(...v)=>part(frame,...v),ivory=0xe9e6dc,dark=0x344955;
 const courtyard=n>1;
 for(const edges of [layout.walls[n===1?0:1],layout.walls[2]])for(const w of edges){
  const {cx,cy,half,a}=w,inward=edges===layout.walls[2];
  const gap=n===1?w.door:0;
  origin(cx,cy,a,level);
  const base=n===1?.15:.68,top=ceiling-.16;
  put(ivory,0,ceiling-.075,0,half*2+.04,.17,.28);
  const ranges=gap?[[-half,-gap],[gap,half]]:[[-half,half]];
  for(const [l,r] of ranges){
   const length=r-l,mid=(l+r)/2;
   put(ivory,mid,base/2,0,length+.02,base,.19);
   put(dark,mid,.059,0,length,.118,.207);
   put(0xb7b6ac,mid,base,0,length,.058,.231);
   part(glass,0xffffff,mid,(base+top)/2,0,length,top-base,1);
   put(0x98a5ab,mid,top-.79,0,length,.063,.111);
   const bays=Math.ceil(length/(inward?2.24:2.85));
   for(let i=0;i<=bays;i++)put(i===0?ivory:0xa3afb1,l+i*length/bays,ceiling/2,0,i===0?.135:.074,ceiling,.145);
   if(inward&&courtyard){
    for(const z of [.78,.93,1.097])put(0x7a888d,mid,z,-.261,length,z>1?.06:.019,z>1?.065:.02);
    for(let j=0;j<bays;j++)put(dark,l+length*j/bays,.552,-.261,.038,1.1,.039)
   }
  }
  if(!gap)continue;
  put(dark,0,3.16,0,2*gap+.19,.54,.187);
  put(0xc5a771,0,2.91,0,2*gap+.19,.036,.194);
  for(const sign of [-1,1]){
   put(dark,gap*sign,1.5,0,.13,3,.21);
   put(0xae9769,gap*sign,1.03,.117,.138,.41,.022);
   origin(cx,cy,a+(sign<0?Math.PI:0),level);
   labelSign(inward?(sign<0?'露天广场':'阅览大厅'):(sign>0?'图书馆  ·  入口':'东门  ·  出口'),0,3.16,.103,gap*1.24,.323,'#fffbef');
   origin(cx,cy,a,level)
  }
 }
 origin(0,0,0,level)
}

// The court has its own paving. No lid or floor geometry spans this area above it.
export function plaza({scene,level,frame,part,origin,block,batch,finish}){
 const shape=new T.Shape(court.map(([x,y])=>new T.Vector2(x,y)));
 const geo=new T.ShapeGeometry(shape);geo.rotateX(-Math.PI/2);
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#99978c';ctx.fillRect(0,0,512,512);
 for(let j=0;j<8;j++)for(let i=0;i<4;i++){
  ctx.fillStyle=['#cfcbc1','#d6d1c5','#d4cdc1','#ddd7c9'][(i*17+j*13+i*j)%4];
  ctx.fillRect(i*128,64*j,126,62)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(.15,.15);map.anisotropy=4;
 const pavement=new T.Mesh(geo,new T.MeshStandardMaterial({map,roughness:.66}));
 pavement.position.y=level+.008;pavement.receiveShadow=true;pavement.name='图书馆 · 露天广场';scene.add(pavement);
 const foliage=batch(new T.IcosahedronGeometry(1,1),72,new T.MeshStandardMaterial({roughness:.92}));
 const stone=0xd3cbb7,wood=0x905530;
 for(const [x,y] of [[184,166],[188,180],[213,192],[222,193],[215,149],[223,152]]){
  block(x,y,4.24,3.2);
  const box=(...args)=>part(frame,...args);
  box(0x635f54,x,.265,-y,3.34,.53,2.02);
  box(stone,x,.49,-y,3.55,.13,2.19);
  box(0x594534,x,.557,-y,3.22,.023,1.94);
  box(0x664633,x,2.195,-y,.212,3.36,.212);
  for(let i=0;i<5;i++){
   const a=i*2.4;
   part(foliage,[0x457844,0x56883c,0x73964b,0x376746,0x80a655][i],x+Math.sin(a),3.6+i*.36,-y+Math.cos(a),1.57,1.34,1.51,0,a)
  }
  for(const sign of [-1,1]){
   for(let j=-1;j<=1;j++)box(wood,x,.454,-y+sign*(1.36+j*.156),4.22,.076,.145);
   for(const side of [-1,1])box(0x384949,x+side*1.6,.208,-y+sign*1.39,.13,.42,.45);
   part(foliage,0x648132,x+sign*.88,.76,-y,.87,.44,.81)
  }
 }
 foliage.name='图书馆 · 庭院绿化';finish(foliage);
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24;
  for(const r of [6.88,7.35]){
   origin(202+r*Math.sin(a),173+r*Math.cos(a),a,level);
   part(frame,0x897966,0,.016,0,r*.132,.008,.087)
  }
 }
 origin(0,0,0,level)
}

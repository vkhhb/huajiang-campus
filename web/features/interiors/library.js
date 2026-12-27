import * as T from '../../vendor/three.js';

// One repeated bay has many individual spines, with a shared atlas and
// irregular edges. Reuse the geometry on both sides and on all storeys.
function bookRow(seed){
 const c=document.createElement('canvas');c.width=1024;c.height=256;
 const g=c.getContext('2d'),pos=[],normal=[],uv=[],idx=[];
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const colors=['#dddbc9','#9eb6bf','#1f4466','#ece6d9','#f3eee4','#2d6584','#d4c7b4','#8e4637','#abc6d1','#295268','#4f6660','#eae2d5'];
 const topics=['建筑设计','电子技术','代数','信息工程','光学','理论力学','计算方法','工程制图','数理统计','现代通信','地理学','结构分析'];
 function quad(a,b,c,d,n,u,v,U,V){
  const k=pos.length/3;
  pos.push(...a,...b,...c,...d);
  for(let i=0;i<4;i++)normal.push(...n);
  uv.push(u,v,U,v,U,V,u,V);idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 g.fillStyle='#d3cbb6';g.fillRect(0,0,1024,256);
 for(let j=0;j<20;j++){
  if(random()<.065)continue;
  const l=j*50,w=46-Math.floor(random()*8);
  const shade=Math.floor(random()*colors.length);
  const ink=[2,5,7,9,10].includes(shade)?'#f4eee4':'#29374a';
  g.fillStyle=colors[shade];g.fillRect(l,0,w,256);
  const fade=g.createLinearGradient(l,0,l+w,0);
  for(const [t,col] of [[0,'#0009'],[.16,'#fff3'],[.49,'#fff0'],[1,'#0005']])fade.addColorStop(t,col);
  g.fillStyle=fade;g.fillRect(l,0,w,256);
  g.fillStyle=ink;g.font='bold 21px Microsoft YaHei';g.textAlign='center';
  g.fillRect(l+5,18,w-10,3);
  Array.from(topics[Math.floor(random()*topics.length)]).forEach((ch,i)=>g.fillText(ch,l+w/2,48+i*24));
  g.fillStyle='#faf6ea';g.fillRect(l,186,w,41);g.fillStyle='#2a3640';g.font='14px Arial';
  g.fillText('T'+Math.floor(random()*90),l+w/2,202);
  g.fillText(String(120+j),l+w/2,219);
  const a=(j-10)*.052,b=a+w*.00104,h=.242+random()*.092,z=.284+.048*random();
  const u=(l+1)/1024,U=(l+w-1)/1024;
  quad([a,0,z],[b,0,z],[b,h,z],[a,h,z],[0,0,1],u,0,U,1);
  quad([a,h,z],[b,h,z],[b,h,.024],[a,h,.024],[0,1,0],.98,0,.99,1);
  for(const sign of [-1,1]){
   const x=sign<0?a:b,f=sign<0?.024:z,r=sign<0?z:.024;
   quad([x,0,f],[x,0,r],[x,h,r],[x,h,f],[sign,0,0],u,.45,u+.004,.95)
  }
 }
 const geo=new T.BufferGeometry();
 for(const [key,data,size] of [['position',pos,3],['normal',normal,3],['uv',uv,2]])
  geo.setAttribute(key,new T.Float32BufferAttribute(data,size));
 geo.setIndex(idx);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return [geo,new T.MeshStandardMaterial({map,roughness:.76,emissive:0x101011})]
}

function contactTexture(){
 const c=document.createElement('canvas');c.width=c.height=128;
 const g=c.getContext('2d'),gradient=g.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'#fff');gradient.addColorStop(.47,'#ffffff9f');gradient.addColorStop(1,'#fff0');
 g.fillStyle=gradient;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)
}

export function readingRoom({h,n,level,batch,part,origin,finish,box,block,labelSign,ceiling}){
 const shadeMap=h.shadeMap??=contactTexture();
 const shadows=batch(new T.PlaneGeometry(),360,new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false,opacity:.48}));
 const shade=(x,y,w,d)=>part(shadows,0x292323,x,.009,-y,w,d,1,-Math.PI/2);
 const trim=batch(new T.BoxGeometry(),7200,new T.MeshStandardMaterial({roughness:.44,emissive:0x191514}));
 const tubes=batch(new T.CylinderGeometry(1,1,1,16),1400,new T.MeshStandardMaterial({metalness:.27,roughness:.32,emissive:0x1c1e20}));
 const panes=batch(new T.BoxGeometry(),50,new T.MeshStandardMaterial({transparent:true,opacity:.24,roughness:.17,depthWrite:false}));
 const lights=batch(new T.BoxGeometry(),800,new T.MeshBasicMaterial());
 const spots=batch(new T.CylinderGeometry(1,1,1,18),180,new T.MeshBasicMaterial());
 const rows=(h.bookRows??=Array.from({length:6},(_,i)=>bookRow(i+18))).map(([geo,mat])=>batch(geo,440,mat));
 const detail=(color,x,y,z,w,H,d)=>part(trim,color,x,z,-y,w,H,d);
 const post=(color,x,y,z,r,H)=>part(tubes,color,x,z,-y,r,H,r);
 const red=0x843829,brown=0x632920,cream=0xdad6c9,metal=0x929da2,dark=0x253039;
 const racks=[];
 let seq=0;
 function shelf(x,y,key){
  racks.push([x,y]);block(x,y,.84,6.6);shade(x,y,2.2,9.8);
  box(0x66574d,x,y,1.03,.048,1.94,6.53);
  box(brown,x,y,.08,.79,.16,6.59);
  box(brown,x,y,2.05,.84,.075,6.64);
  for(const side of [-1,1]){
   const Y=y+side*3.27;
   box(red,x,Y,1.075,.84,2.12,.094);
   detail(0x9f4631,x,Y+side*.054,1.37,.696,1.21,.026);
   detail(0x90402b,x,Y+side*.054,.39,.696,.59,.026);
   for(const z of [.72,1.99])detail(brown,x,Y+side*.062,z,.69,.026,.03);
   detail(brown,x,Y+side*.079,1.47,.43,.58,.023);
   detail(0xfff8ec,x,Y+side*.094,1.47,.37,.52,.018);
   origin(x,Y+side*.106,side>0?Math.PI:0,level);
   labelSign(key,0,1.54,0,.325,.122,'#243443');
   labelSign('第 '+String(seq+1).padStart(2,'0')+' 架',0,1.35,0,.292,.075,'#713725');
   origin(0,0,0,level)
  }
  for(let j=-2;j<=2;j++)detail(cream,x,y+j*1.073,1.06,.75,1.92,.032);
  for(let i=0;i<5;i++){
   const z=.16+i*.372;
   detail(cream,x,y,z,.8,.038,6.47);
   for(const side of [-1,1]){
    detail(0xb7b5aa,x+side*.396,y,z-.015,.024,.049,6.45);
    for(let j=0;j<6;j++){
     const m=rows[(seq*5+i*7+j*5+side+6)%rows.length];
     part(m,0xffffff,x,z+.019,-y+(j-2.5)*1.073,1,1,1,0,side*Math.PI/2)
    }
   }
  }
  seq++
 }
 function chair(x,y,side,steel=false){
  const wood=steel?dark:red;shade(x,y,1.16,1.25);
  for(const t of [-1,1])for(const j of [-1,1]){
   const H=t===1?.91:.44;
   if(steel)post(metal,x+side*t*.208,y+j*.219,H/2,.016,H);
   else detail(brown,x+side*t*.208,y+j*.219,H/2,.042,H,.042)
  }
  detail(wood,x,y,.445,.482,.055,.497);
  for(const z of [.61,.73,.875])detail(wood,x+side*.215,y,z,.048,z===.875?.121:.071,.476);
  if(!steel)detail(0xc29b59,x+side*.241,y,.887,.006,.039,.106)
 }
 function desk(x,y,screen,window=false){
  const oak=window?0xb8885e:red;
  block(x,y,3.24,3.54);shade(x,y,3.6,5.4);
  box(oak,x,y,.758,1.52,.075,3.5);
  detail(window?0x886542:brown,x,y,.68,1.39,.095,3.38);
  for(const side of [-1,1])for(const s of [-1,1]){
   detail(window?metal:brown,x+side*.643,y+s*1.57,.334,.074,.67,.081);
   const Y=y+s*.856;
   chair(x+side*1.138,Y,side,window);
   if(screen||window&&s===side){
    detail(dark,x+side*.31,Y,.836,.32,.062,.535);
    detail(0x465564,x+side*.18,Y,1.015,.035,.344,.54);
    detail(0x83aebf,x+side*.201,Y,1.02,.01,.297,.491)
   }else{
    detail(s===side?0x315071:0xd6ad83,x+side*.396,Y,.814,.3,.04,.442);
    for(const t of [-1,1])detail(0xede6cf,x+side*.39,Y+t*.101,.838,.28,.01,.195);
    post(metal,x+side*.49,Y+.366,.927,.043,.253);
    post(dark,x+side*.49,Y+.366,1.06,.046,.025)
   }
  }
 }
 function booth(y,i){
  const x=233;
  // The east entrance has a 1.3 m clear opening, including the jamb.
  function wall(x,y,w,d){block(x,y,w,d);box(cream,x,y,1.46,w,2.92,d)}
  wall(x-1.7,y,.12,3.74);
  for(const s of [-1,1]){
   wall(x,y+s*1.81,3.4,.116);
   detail(0x9f7251,x,y+s*1.731,1.16,3.37,.94,.06);
   for(let j=0;j<9;j++)detail(0x835238,x-.98+j*.238,y+s*1.69,1.158,.039,.93,.02)
  }
  detail(0x546e78,x-1.61,y,1.505,.065,1.47,3.25);
  box(0xb4855e,x-1.118,y,.752,.89,.069,2.89);
  block(x-1.1,y,1.04,2.89);
  for(const s of [-1,1]){
   detail(brown,x-1.1,y+s*1.32,.366,.75,.731,.07);
   chair(x-.435,y+s*.69,1);block(x-.435,y+s*.69,.51,.53);
   detail(cream,x-1.15,y+s*.692,.812,.29,.045,.395);
   post(metal,x-1.458,y+s*1.03,1.002,.017,.44);
   detail(dark,x-1.257,y+s*1.03,1.233,.441,.055,.09);
   part(lights,0xffefc7,x-1.247,1.201,-y-s*1.03,.354,.016,.076)
  }
  box(brown,x,y,2.94,3.62,.104,3.78);
  part(lights,0xfff6de,x,2.875,-y,.187,.027,1.55);
  for(const s of [-1.8,.4,1.8])detail(dark,x+1.69,y+s,1.443,.07,2.89,.064);
  block(x+1.69,y-.7,.08,2.21);
  part(panes,0x8ebed0,x+1.69,1.435,-y+.7,.044,2.86,2.17);
  for(const z of [.11,1.02,1.14,2.83])detail(z===.11||z>2?dark:cream,x+1.69,y-.7,z,.055,.053,2.2);
  detail(metal,x+1.758,y+.297,1.012,.045,.518,.036);
  detail(0x1d495c,x+1.731,y-.68,1.735,.055,.437,1.55);
  origin(x+1.766,y-.68,-Math.PI/2,level);
  labelSign('研讨间   0'+(i+1),0,1.73,0,1.275,.208,'#ffffff');origin(0,0,0,level)
 }
 function ceilingGrid(){
  const z=ceiling;
  for(const y of [139,208]){
   detail(0x353637,246,y,z-.02,18,.036,25);
   for(let j=0;j<80;j++){
    const x=237.1+j*.225;
    if(j%21===9)continue;
    detail(0xc5bfb2,x,y,z-.106,.139,.147,25)
   }
   for(let j=9;j<80;j+=21)for(let k=-10;k<=10;k+=4)
    part(lights,0xfffceb,237.1+j*.225,z-.161,-y-k,.199,.032,1.24);
   for(const k of [-12,0,12])detail(0x5a5855,246,y+k,z-.141,18,.181,.1)
  }
  for(const [x,y] of racks)for(const k of [-2,2]){
   detail(0x808383,x,y+k,z-.047,.832,.078,.767);
   for(const t of [-1,0,1])part(lights,0xf7fbff,x+t*.258,z-.093,-y-k,.156,.027,.681)
  }
  for(const x of [150,156,162])for(let y=161;y<190;y+=4.2)
   part(lights,0xfff7e8,x,z-.065,-y,.382,.065,1.26);
  for(let x=235;x<262;x+=4.2)for(let y=155;y<197;y+=4.2){
   if(Math.abs(x-240)<4&&Math.abs(y-174)<2)continue;
   post(dark,x,y,z-.034,.158,.061);part(spots,0xfff7e8,x,z-.07,-y,.125,.024,.125)
  }
 }
 function windows(){
  for(const y of [159,166,182,189]){
   const x=(n===1?258.7:262)-(y>185?.45:0);
   if(n<3)desk(x,y,false,true);
   else{
    block(x,y,2.55,1.36);
    post(dark,x,y,.745,.653,.051);post(metal,x,y,.379,.06,.71);post(dark,x,y,.044,.381,.079);
    for(const s of [-1,1])chair(x+s*.89,y,s,true)
   }
  }
 }
 function finishRoom(){
  ceilingGrid();windows();
  // Glazed balustrade backing on the north side of the open flight.
  for(let i=0;i<4;i++){
   const x=237.525+i*1.65;
   part(panes,0x9bbfce,x,ceiling/2,-176.295,1.61,ceiling,.034);
   detail(cream,x-.825,176.295,ceiling/2,.071,ceiling,.088);
   detail(cream,x,176.295,2.36,1.65,.059,.088)
  }
  detail(cream,243.3,176.295,ceiling/2,.071,ceiling,.088);
  for(const m of [trim,panes,lights,spots,tubes,shadows,...rows]){
   m.name='图书馆 · '+n+'F 阅览室细节';m.userData.libraryDecor=true;
   finish(m);m.castShadow=false
  }
 }
 return {shelf,desk,booth,finishRoom}
}

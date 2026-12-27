import {makeFighter,racks} from './aircraft.js?v=ac6ada53b7d3';
import * as T from '../../vendor/three.js';
const V=T.Vector3;

export function createVehicleModels({kit76,group,scene,piece,rod,mix,garageScale78,vehicles77}){
function fleetPaint78(){
 if(kit76.paint78)return kit76.paint78;
 let seed=3801;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const c=document.createElement('canvas'),n=512;c.width=c.height=n;
 const ctx=c.getContext('2d'),pixels=ctx.createImageData(n,n),buf=pixels.data;
 // R: broad dirt and grit, G: narrow scratches, B: irregular edge chips.
 const field=Array.from({length:32*32},rand);
 function noise(x,y){
  const a=Math.floor(x),b=Math.floor(y),at=(i,j)=>field[(i&31)+32*(j&31)];
  return mix(mix(at(a,b),at(a+1,b),x-a),mix(at(a,b+1),at(a+1,b+1),x-a),y-b)
 }
 for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4){
  buf[i]=255*(.6*noise(x/16,y/16)+.4*rand());
  buf[i+2]=255*(.7*noise(x/4,y/4)+.3*rand());buf[i+3]=255
 }
 ctx.putImageData(pixels,0,0);ctx.globalCompositeOperation='lighter';
 for(let i=0;i<98;i++){
  const x=rand()*n,y=rand()*n,a=rand()*6.28,d=3+rand()**3*53;
  for(let k=0;k<1+Math.floor(rand()*3);k++){
   ctx.strokeStyle='rgba(0,255,0,'+(.26+.7*rand())+')';ctx.lineWidth=.55+rand()*1.15;
   ctx.beginPath();ctx.moveTo(x+k*2,y+k*2);ctx.lineTo(x+Math.cos(a)*d+rand()*3,y+Math.sin(a)*d+rand()*3);ctx.stroke()
  }
 }
 const wear=new T.CanvasTexture(c);wear.wrapS=wear.wrapT=T.RepeatWrapping;wear.anisotropy=4;
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughnessMap:wear});
 mat.name='车库 · 烤漆、拉丝钢与橡胶';
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec4 finish78; varying vec4 vFinish78;\n'+shader.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n vFinish78=finish78;');
  shader.fragmentShader='varying vec4 vFinish78;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','').replace('#include <metalnessmap_fragment>',`
    vec3 mask78=texture2D(roughnessMap,vRoughnessMapUv).rgb;
    float grime78=vFinish78.w*smoothstep(.26,.95,mask78.r);
    float chip78=smoothstep(.43,.83,mask78.b)*vFinish78.z;
    float bare78=clamp(chip78+mask78.g*.68*step(.18,vFinish78.y),0.,1.);
    diffuseColor.rgb*=1.+(mask78.r-.5)*.18;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.55,.53),bare78);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.165,.115,.074),grime78);
    float roughnessFactor=clamp(mix(vFinish78.x,.34,bare78)+.16*(mask78.b-.5)+.31*grime78,.12,1.);
    float metalnessFactor=mix(vFinish78.y,.85,bare78)*(1.-grime78);
    if(vFinish78.z<0.)totalEmissiveRadiance+=diffuseColor.rgb*.55;
  `)
 };
 return kit76.paint78=mat
}

function baySky78(){
 if(kit76.baySky)return kit76.baySky;
 const c=document.createElement('canvas');c.width=256;c.height=128;
 const ctx=c.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,128);
 for(const [k,v] of [[0,'#ffffff'],[.41,'#b7cde0'],[.5,'#3e464e'],[.55,'#6c6462'],[1,'#dfd4c6']])grad.addColorStop(k,v);
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,128);ctx.fillStyle='#ffffff';
 for(const x of [12,84,169,224])ctx.fillRect(x,24,24,39);
 const sky=new T.CanvasTexture(c);sky.colorSpace=T.SRGBColorSpace;sky.mapping=T.EquirectangularReflectionMapping;
 return kit76.baySky=sky
}

function batchFleet78(root,id){
 const mat=fleetPaint78(),p=new V(),n=new V(),center=new V(),rot=new T.Matrix3();
 const bevel=kit76.bevel78??=new T.BoxGeometry(1,1,1,3,3,3);
 let serial=0;
 function bake(parent){
  const pos=[],norm=[],col=[],uv=[],fx=[],idx=[];
  for(const part of parent.children.slice()){
   if(part.isGroup){bake(part);continue}
   if(!part.isMesh||part.material.isMeshBasicMaterial)continue;
   const color=part.material.color,hex=color.getHex(),{x:w,y:h,z:d}=part.scale;
   const box=part.geometry.type==='BoxGeometry',tube=part.geometry.type==='CylinderGeometry';
   const rubber=hex===0x22262b,glass=hex===0x22495f;
   const steel=[0x748089,0x607886,0xb8c4c9,0x414d54,0x19232b,0x9ca9ae].includes(hex);
   const light=[0x76e4ea,0xfce5a0,0xb62b15,0xff9634].includes(hex);
   const rough=rubber?.9:glass?.16:steel?.32:light?.23:.49;
   const metal=rubber||light?.02:glass?.14:steel?.78:.36;
   const r=box&&Math.min(w,h,d)>.059?Math.min(.039,.13*Math.min(w,h,d)):0;
   const g=r?bevel:part.geometry,{position,normal,uv:coords}=g.attributes;
   const start=pos.length/3,ox=serial*.381%1,oy=serial++*.793%1;
   part.updateMatrix();rot.getNormalMatrix(part.matrix);
   const dirt=glass||light?0:rubber?.32:parent===root&&part.position.y<.91&&id!=='jet'?.34:.12;
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i);n.fromBufferAttribute(normal,i);
    let u=coords.getX(i),v=coords.getY(i),edge=0;
    if(box){
     let U=n.x?d:w,H=n.y?d:h;
     p.multiply(part.scale);
     if(r){
      let sides=0;
      for(const axis of ['x','y','z']){
       const sign=Math.sign(p[axis]),size=part.scale[axis]*.5;
       center[axis]=sign*(size-r);
       if(Math.abs(p[axis])>size*.9)sides++;
       else p[axis]=center[axis]
      }
      n.copy(p).sub(center).normalize();p.copy(center).addScaledVector(n,r);
      edge=sides>1?1:.035;
      u=u<.1?0:u>.9?U:u<.5?r:U-r;v=v<.1?0:v>.9?H:v<.5?r:H-r
     }else{u*=U;v*=H}
     p.applyQuaternion(part.quaternion).add(part.position);n.applyQuaternion(part.quaternion)
    }else{
     if(tube){edge=Math.abs(n.y)<.1?.06:.24;u*=Math.abs(n.y)<.1?w*3.14:w;v*=Math.abs(n.y)<.1?h:d}
     else{u*=w*3;v*=h*1.5}
     p.applyMatrix4(part.matrix);n.applyMatrix3(rot).normalize()
    }
    pos.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z);
    const scale=id==='jet'?2.8:id==='mech'?1.65:1;
    uv.push(ox+u*scale,oy+v*scale);col.push(color.r,color.g,color.b);
    fx.push(rough,metal,light?-1:glass||rubber?0:edge,dirt)
   }
   for(const i of g.index.array)idx.push(i+start);
   parent.remove(part)
  }
  if(!pos.length)return;
  const mesh=new T.BufferGeometry();
  for(const [key,values,dim] of [['position',pos,3],['normal',norm,3],['color',col,3],['uv',uv,2],['finish78',fx,4]])mesh.setAttribute(key,new T.Float32BufferAttribute(values,dim));
  mesh.setIndex(idx);mesh.computeBoundingSphere();
  const m=new T.Mesh(mesh,mat);m.castShadow=m.receiveShadow=true;parent.add(m)
 }
 bake(root)
}

function trimFleet78(id,root,motion={}){
 const steel=0x9ca9ae,alloy=0x607886,black=0x19232b,carbon=0x22262b,ice=0x76e4ea,amber=0xfba632;
 const slab=(p,c,...t)=>piece(p,'box',c,...t);
 const disc=(p,c,x,y,z,d,l,axis='y')=>piece(p,'tube',c,x,y,z,d,l,d,axis==='x'?Math.PI/2:0,axis==='z'?Math.PI/2:0);
 const panel=(p,x,y,z,w,h,c)=>{
  slab(p,black,x,y,z,w,h,.02);slab(p,c,x,y,z+Math.sign(z)*.014,w*.92,h*.91,.019);
  const r=Math.min(.039,w*.076,h*.08);
  for(const dx of [-1,1])for(const dy of [-1,1])disc(p,steel,x+dx*w*.374,y+dy*h*.34,z+Math.sign(z)*.025,r,.014,'z')
 };
 const sides=[-1,1];
 if(id==='jet'){
  panel(root,0,.016,.144,.37,.508,alloy);
  slab(root,black,0,.033,.176,.243,.318,.032);
  for(let i=0;i<6;i++)slab(root,steel,0,.135-.042*i,.198,.19,.017,.027,0,-.39);
  slab(root,amber,0,-.179,.179,.15,.033,.02);
  for(const s of sides){
   const x=s*.31;
   for(const y of [.245,-.172])disc(root,alloy,x,y,0,.253,.058);
   for(const y of [.275,.215,-.145,-.36])disc(root,steel,x,y,0,.256,.014);
   disc(root,black,x,.374,0,.133,.024);
   disc(root,steel,x,.389,0,.086,.012);
   disc(root,0x414d54,x,-.386,0,.209,.043);
   disc(root,ice,x,-.408,0,.157,.009);
   rod(root,steel,.03,[x,.215,.109],[s*.18,.27,.154]);
   rod(root,black,.035,[x,-.172,.117],[s*.17,-.257,.163]);
   slab(root,black,x,.053,.114,.047,.204,.019);
   for(let i=0;i<4;i++)slab(root,i===3?amber:ice,x,-.018+i*.047,.126,.025,.027,.009)
  }
 }else if(id==='mech'){
  const {legs,arms}=motion;
  for(const [i,s] of sides.entries()){
   const arm=arms[i],leg=legs[i];
   // Shoulder service covers, elbow pins, knee guards and heel dampers.
   slab(arm,black,s*.162,.004,0,.021,.208,.31);
   slab(arm,alloy,s*.177,.004,0,.018,.172,.279);
   for(let j=0;j<4;j++)slab(arm,black,s*.188,.003,-.087+j*.059,.014,.11,.023,0,-.32);
   for(const x of sides)disc(arm,steel,.108*x,-.106,-.242,.035,.018,'z');
   disc(arm,black,s*.119,-.369,0,.146,.046,'x');
   disc(arm,steel,s*.146,-.369,0,.079,.02,'x');
   for(let j=0;j<3;j++)slab(arm,alloy,(j-1)*.062,-.753,-.162,.047,.091,.052);
   disc(leg,black,s*.147,-.392,0,.192,.034,'x');
   disc(leg,steel,s*.167,-.392,0,.103,.018,'x');
   slab(leg,alloy,0,-.356,-.127,.223,.127,.093,0,-.16);
   for(const t of sides){
    disc(leg,steel,.088*t,-.58,.146,.042,.391);
    disc(leg,black,.088*t,-.637,.146,.06,.22);
    disc(root,steel,s*.225,1.429+t*.224,.368,.315,.043)
   }
   for(let j=0;j<3;j++)slab(leg,alloy,(j-1)*.099,-.865,-.307,.068,.062,.029);
   disc(root,black,s*.225,1.764,.368,.23,.055);
   disc(root,ice,s*.225,1.797,.368,.127,.013);
   disc(root,steel,s*.315,1.586,-.403,.035,.026,'z');
   slab(root,steel,s*.187,1.918,-.308,.039,.073,.059);
   slab(root,black,s*.341,1.777,-.126,.051,.152,.16);
   rod(root,black,.025,[s*.281,1.532,.457],[s*.167,1.402,.451]);
   rod(root,alloy,.031,[s*.21,1.68,.47],[s*.094,1.584,.393])
  }
  slab(root,alloy,0,1.962,-.28,.175,.083,.084);
  slab(root,black,0,1.974,-.329,.123,.034,.022);
  for(const s of sides)slab(root,ice,s*.08,1.547,.423,.124,.028,.024)
 }else if(id==='heli'){
  const [main,tail]=motion.rotors;
  // Follow the curved windshield rather than cutting across the glass.
  const bow=a=>[0,1.48+.777*Math.sin(a),-1.21-1.219*Math.cos(a)];
  for(let i=0;i<10;i++)rod(root,black,.052,bow(-.68+.205*i),bow(-.68+.205*(i+1)));
  disc(main,steel,0,.013,0,.45,.109);
  disc(main,black,0,.09,0,.298,.076);
  disc(tail,steel,.018,0,0,.213,.11,'x');
  for(const s of sides){
   disc(root,black,s*.431,2.152,.693,.357,.214,'z');
   disc(root,steel,s*.431,2.152,.801,.314,.045,'z');
   disc(root,carbon,s*.431,2.152,.829,.237,.021,'z');
   const x=s*1.01;
   for(const z of [-.77,.214])slab(root,black,x,1.497,z,.031,.822,.049);
   slab(root,alloy,x,1.882,-.284,.048,.049,.991);
   slab(root,steel,x,1.048,-.583,.061,.047,.223);
   for(let i=0;i<5;i++)slab(root,black,s*.65,2.18,.025+i*.103,.04,.218,.051,0,-.23);
   slab(root,s<0?0xb62b15:ice,s*.869,2.106,3.42,.092,.084,.167);
   rod(root,black,.061,[s*.61,1.97,-1.8],[s*.86,1.166,-1.571]);
   rod(root,steel,.036,[s*.974,.48,-.931],[s*.974,.48,.55]);
   for(const z of [-.93,.55])rod(root,black,.052,[s*.973,.48,z],[s*.812,.654,z]);
   for(const t of sides){
    const x=.54*s,z=.54*t;rod(main,steel,.055,[0,.071,0],[x,0,z]);
    disc(main,black,x,0,z,.127,.083)
   }
  }
  for(let i=0;i<3;i++)disc(root,alloy,0,2.385+i*.103,-.18,.504-i*.078,.052);
  piece(root,'ball',black,0,.75,-1.977,.363,.318,.378);
  disc(root,0xfce5a0,0,.727,-2.156,.195,.063,'z')
 }else{
  const {turret,wheels}=motion,tank=id==='tank';
  for(const w of wheels){
   const s=Math.sign(w.position.x);
   if(!tank)for(let j=0;j<26;j++){
    const a=2*Math.PI*j/26;
    slab(w,carbon,0,.501*Math.cos(a),.501*Math.sin(a),.497,.044,.078,0,a)
   }
   disc(w,steel,s*(tank?.297:.31),0,0,tank?.107:.16,.044,'x')
  }
  if(tank){
   disc(turret,alloy,.32,2.235,.36,.673,.04);
   disc(turret,0x5a7055,.32,2.257,.36,.611,.034);
   slab(turret,black,.32,2.301,.36,.26,.053,.061);
   slab(turret,0x22495f,-.49,2.132,-.371,.314,.083,.034);
   for(const z of [-1.73,-2.88,-3.208])disc(motion.barrel,alloy,0,0,z+.95,.207,.081,'z');
   disc(motion.barrel,carbon,0,0,-2.568,.144,.022,'z');
   slab(turret,black,0,1.808,1.141,1.08,.4,.236);
   panel(turret,0,1.808,1.263,1.082,.406,0x5a7055);
   for(let i=0;i<8;i++)slab(root,black,0,1.588,1.32+i*.077,.97,.027,.039);
   for(const s of sides){
    for(let j=0;j<18;j++)slab(root,0x414d54,s*1.548,.823,-2.21+j*.26,.038,.126,.194);
    for(let j=0;j<6;j++){
     const z=-2+j*.8;
     slab(root,0x5a7055,s*1.573,1.075,z,.073,.266,.748);
     for(const t of sides)disc(root,steel,s*1.614,1.084,z+t*.236,.049,.022,'x')
    }
    rod(turret,black,.043,[s*.79,1.918,.63],[s*.79,2.112,.63]);
    rod(turret,steel,.043,[s*.79,2.112,.63],[s*.79,2.112,.283]);
    rod(turret,black,.043,[s*.79,2.112,.283],[s*.79,1.978,.283])
   }
  }else{
   disc(root,alloy,0,2.165,.457,1.126,.088);
   disc(root,0x395b71,0,2.214,.457,.962,.055);
   slab(root,black,0,2.285,.55,.319,.078,.076);
   for(const s of sides){
    panel(root,s*.498,1.685,2.114,.925,.641,0x395b71);
    slab(root,0x22495f,s*.498,1.784,2.151,.623,.257,.041);
    for(let j=0;j<3;j++){
     const z=-.931+j*1.151;
     slab(root,black,s*1.113,1.789,z,.044,.391,.931);
     for(const dz of [-.51,.51])slab(root,alloy,s*1.127,1.714,z+dz,.066,.564,.053);
     for(const dy of [1.468,1.937])slab(root,steel,s*1.172,dy,z+.484,.076,.064,.132)
    }
    for(const z of [-.627,.887]){
     slab(root,alloy,s*1.27,.527,z,.413,.087,.40);
     slab(root,black,s*1.222,.674,z,.061,.28,.238)
    }
 
    slab(root,alloy,s*.516,1.805,-1.468,.948,.395,.054);
    rod(root,black,.029,[s*.716,1.673,-1.536],[s*.372,1.827,-1.536])
   }
   for(const z of [-2.409,2.409])slab(root,black,0,.746,z,2.375,.157,.149)
  }
  for(const s of sides){
   panel(root,s*.438,1.115,2.363,.781,.406,tank?0x859278:0x395b71);
   for(const z of [-2.377,2.377])disc(root,alloy,s*.718,.888,z,.158,.107,'z');
   for(const dx of [-.098,.098])disc(root,0xfce5a0,s*.873+dx,1.161,-2.437,.114,.041,'z')
  }
 }
 batchFleet78(root,id)
}

function racer79(id){
 const formula=id==='formula',root=group(scene),wheels=[];
 const paint=formula?0x12bdb5:0xc7242d,carbon=0x19232b,tyre=0x22262b,glass=0x22495f,
  metal=0x9ca9ae,cream=0xffead7,amber=0xff9634,red=0xb62b15;
 const box=(c,...t)=>piece(root,'box',c,...t);
 const hull=(color,rings)=>{
  const pos=[],uv=[],idx=[];
  for(const [z,w,base,high,top] of rings){
   const start=pos.length/3;
   const section=[[.92,0],[1,.16],[1,.61],[top+.045,.93],[top,.99],[0,1],[-top,.99],[-top-.045,.93],[-1,.61],[-1,.16],[-.92,0],[0,0]];
   for(let j=0;j<12;j++){
    const [x,y]=section[j];pos.push(w*x,mix(base,high,y),z);uv.push(j/12,z*.6);
    if(start){
     const a=start+j,b=start+(j+1)%12;
     idx.push(a-12,b-12,b,a-12,b,a)
    }
   }
  }
  const n=pos.length/3-12;
  for(let j=1;j<11;j++)idx.push(0,j+1,j,n,n+j,n+j+1);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  const shell=piece(root,'box',color,0,0,0,1,1,1);shell.geometry=geo
 };
 const radius=formula?.365:.36;
 for(const side of [-1,1])for(const front of [false,true]){
  const thick=formula?(front?.32:.412):.289,x=side*(formula?.864:.911);
  const z=formula?(front?-1.56:1.65):(front?-1.368:1.38);
  const w=group(root,x,radius,z);wheels.push(w);
  const hub=(c,offset,d,t)=>piece(w,'tube',c,side*offset,0,0,d,t,d,Math.PI/2);
  hub(tyre,0,radius*2,thick);
  const f=thick*.5;
  hub(formula?amber:metal,f,.565,.018);hub(carbon,f+.012,.513,.018);
  hub(formula?metal:red,f+.021,.318,.017);
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4;
   piece(w,'box',formula?carbon:metal,side*(f+.036),.161*Math.cos(a),.161*Math.sin(a),.026,.195,.043,0,a+.14)
  }
  hub(carbon,f+.052,.151,.047);hub(formula?amber:metal,f+.077,.076,.016);
  if(formula)for(const y of [.173,.426])for(const dz of [-.278,.278])
   rod(root,carbon,.044,[side*.218,y,z+dz],[side*.834,.351,z]);
 }
 if(formula){
  hull(carbon,[[-2.48,.096,.167,.277,.8],[-1,.209,.12,.378,.7],[-.64,.834,.08,.237,.88],[1.65,.77,.083,.18,.9],[2.18,.511,.145,.26,.88]]);
  hull(paint,[[-2.46,.094,.235,.311,.82],[-1.64,.132,.243,.44,.7],[-.66,.312,.174,.656,.64],[-.13,.395,.124,.62,.8],[.77,.38,.103,.734,.78],[1.45,.233,.134,.55,.54],[2.128,.149,.152,.43,.59]]);
  hull(carbon,[[-.40,.217,.503,.675,.87],[.05,.305,.57,.735,.82],[.398,.249,.578,.774,.69]]);
  hull(paint,[[.291,.284,.607,.828,.79],[.453,.302,.514,1.064,.54],[.677,.267,.456,1.021,.58],[1.641,.119,.291,.61,.36]]);
  box(carbon,0,.939,.45,.262,.178,.097);
  piece(root,'ball',amber,0,.808,.114,.352,.341,.337);
  piece(root,'ball',glass,0,.827,.011,.341,.147,.199);
  rod(root,carbon,.041,[0,.683,-.398],[0,.919,-.279]);
  for(const s of [-1,1]){
   rod(root,carbon,.047,[0,.919,-.279],[s*.233,.908,-.13]);
   rod(root,carbon,.047,[s*.233,.908,-.13],[s*.284,.765,.357]);
   box(paint,s*.532,.372,.184,.49,.383,1.351);
   box(carbon,s*.518,.408,-.491,.348,.195,.038);
   box(cream,s*.785,.373,.146,.027,.082,1.123);
   for(let j=0;j<4;j++)box(carbon,s*.557,.571,.359+j*.095,.29,.023,.038);
   rod(root,carbon,.025,[s*.298,.598,-.297],[s*.492,.733,-.318]);
   box(amber,s*.502,.739,-.332,.151,.071,.097);
   box(paint,s*.965,.205,-2.289,.048,.268,.527);
   box(carbon,s*.571,.68,2.024,.041,.501,.488);
   rod(root,carbon,.07,[s*.13,.267,1.846],[s*.157,.828,2.033])
  }
  for(let j=0;j<3;j++)box(j===1?paint:carbon,0,.126+j*.067,-2.486+j*.17,1.91,.043,.199,0,-.19);
  box(paint,0,.856,2.016,1.155,.088,.378,0,.127);
  box(carbon,0,.948,2.145,1.178,.055,.122);
  box(red,0,.328,2.165,.125,.169,.027);
  for(const s of [-1,1])piece(root,'tube',metal,s*.215,.363,2.064,.139,.207,.139,0,Math.PI/2)
 }else{
  hull(paint,[[-2.302,.788,.158,.479,.87],[-2.07,.959,.152,.622,.9],[-1.39,.973,.155,.773,.86],[-.784,.902,.166,.735,.81],[.49,.909,.155,.761,.87],[1.38,.979,.187,.866,.89],[2.194,.946,.237,.759,.89]]);
  hull(glass,[[-.909,.749,.675,.779,.96],[-.365,.77,.711,1.118,.81],[-.081,.75,.73,1.217,.818],[.667,.751,.741,1.216,.81],[1.428,.767,.773,.886,.893]]);
  hull(paint,[[-.19,.61,1.167,1.215,.87],[.06,.663,1.192,1.26,.897],[.669,.666,1.169,1.249,.861],[.862,.579,1.112,1.155,.78]]);
  box(carbon,0,.149,-2.285,1.764,.069,.227);
  box(carbon,0,.334,-2.303,.985,.211,.052);
  for(let j=0;j<4;j++)box(0x414d54,0,.259+.047*j,-2.341,.894,.014,.023);
  for(const s of [-1,1]){
   rod(root,paint,.065,[s*.719,.723,-.89],[s*.622,1.209,-.087]);
   rod(root,paint,.094,[s*.62,1.199,.639],[s*.721,.825,1.421]);
   rod(root,carbon,.048,[s*.77,.748,.45],[s*.652,1.199,.405]);
   rod(root,carbon,.034,[s*.786,.75,-.5],[s*1.014,.832,-.579]);
   box(paint,s*1.021,.848,-.582,.198,.092,.129);
   box(carbon,s*.94,.177,.025,.13,.115,1.867);
   box(carbon,s*.917,.397,.697,.074,.306,.314,0,-.267);
   box(metal,s*.924,.655,.398,.035,.039,.183);
   box(carbon,s*.674,.472,-2.241,.472,.129,.123,0,-.211);
   box(0xfce5a0,s*.674,.496,-2.313,.381,.04,.032);
   box(carbon,s*.557,.607,2.203,.721,.116,.051);
   box(red,s*.547,.625,2.231,.675,.05,.028);
   piece(root,'tube',metal,s*.586,.302,2.251,.176,.196,.176,0,Math.PI/2);
   piece(root,'tube',carbon,s*.586,.302,2.352,.133,.025,.133,0,Math.PI/2);
   box(carbon,s*.581,.862,1.966,.048,.224,.151,0,.21)
  }
  box(carbon,0,.951,1.99,1.835,.065,.203,0,.1);
  for(let i=-2;i<=2;i++)box(carbon,.147*i,.21,2.174,.032,.169,.251)
 }
 batchFleet78(root,id);
 root.name=formula?'F1 赛车':'跑车';root.visible=false;
 return {root,wheels,rotors:[],custom77:id,sport:true,formula,car:true,id:formula?775:774,
  model77:{name:root.name,sx:1.18,sz:formula?1.17:1.08}}
}

function mechModel77(){
 const root=group(scene),armor=0xfba632,c=0x294054,steel=0x607886,lit=0x76e4ea;
 const legs=[],arms=[],boost=[];
 const shell=(p,col,x,y,z,w,h,d)=>piece(p,'box',col,x,y,z,w,h,d);
 shell(root,c,0,1.38,0,.81,.69,.57);
 shell(root,armor,0,1.448,-.16,.71,.39,.48);
 shell(root,c,0,1.44,-.409,.35,.21,.045);
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)shell(root,steel,s*.095,1.39+i*.053,-.437,.12,.023,.024);
  shell(root,0xfff2d9,s*.26,1.526,-.41,.116,.048,.027);
  shell(root,steel,s*.271,1.308,-.417,.091,.041,.036);
  piece(root,'tube',armor,s*.296,1.79,-.126,.196,.117,.196,Math.PI/2)
 }
 shell(root,steel,0,1.383,.319,.487,.407,.163);
 for(let j=0;j<4;j++)shell(root,c,0,1.262+j*.079,.405,.35,.04,.04);
 
 piece(root,'ball',c,0,1.78,-.08,.68,.54,.57);
 shell(root,c,0,1.805,-.346,.513,.152,.084);
 shell(root,lit,0,1.804,-.393,.438,.064,.018);
 shell(root,armor,0,1.955,-.103,.461,.077,.385);
 shell(root,steel,0,1.21,0,.67,.11,.62);
 shell(root,c,0,1.03,0,.57,.225,.373);
 for(const s of [-1,1]){
  const leg=group(root,s*.223,.97,0),arm=group(root,s*.55,1.584,0);
  legs.push(leg);arms.push(arm);
  piece(leg,'tube',steel,0,0,0,.25,.246,.25,1.571);
  shell(leg,c,0,-.214,0,.23,.39,.21);
  piece(leg,'tube',steel,0,-.392,0,.255,.285,.255,1.571);
  shell(leg,armor,0,-.58,0,.294,.35,.265);
  shell(leg,c,0,-.586,-.138,.161,.22,.044);
  shell(leg,steel,0,-.78,0,.221,.14,.18);
  shell(leg,c,0,-.886,-.067,.356,.168,.49);
  shell(leg,armor,0,-.85,-.225,.34,.128,.145);
  shell(arm,armor,0,0,0,.319,.33,.48);
  shell(arm,lit,0,.038,-.253,.169,.045,.029);
  shell(arm,c,0,-.235,0,.18,.30,.207);
  piece(arm,'tube',steel,0,-.369,0,.213,.232,.213,1.57);
  shell(arm,steel,0,-.53,-.052,.26,.312,.273);
  shell(arm,c,0,-.74,-.062,.194,.15,.207);
  for(let k=0;k<3;k++)shell(arm,armor,0,-.472-k*.058,-.198,.173,.025,.026);
  piece(root,'tube',steel,s*.225,1.429,.368,.298,.667,.298);
  piece(root,'tube',c,s*.225,1.145,.368,.321,.181,.321);
  const fire=piece(root,'ball',lit,s*.225,.87,.368,.173,.42,.173);
  fire.material=new T.MeshBasicMaterial({color:lit});fire.visible=false;boost.push(fire)
 }
 trimFleet78('mech',root,{legs,arms});
 root.scale.setScalar(garageScale78);root.name='小型机甲';root.visible=false;root.traverse(o=>{if(o.isMesh)o.castShadow=true});
 return {root,legs,arms,boost,mech:true,custom77:'mech',car:true,id:773,model77:{name:'小型机甲',sx:.76*garageScale78,sz:.31*garageScale78},rotors:[],wheels:[]}
}

function vehicle77(id){
 const K=kit76,cache=K.garage??={};if(cache[id])return cache[id];if(id==='mech')return cache[id]=mechModel77();
 if(id==='sport'||id==='formula')return cache[id]=racer79(id);
 if(id==='fighter')return cache[id]=makeFighter({group,scene,piece,rod,batchFleet78});
 let turret,barrel,rack;
 const root=group(scene),heli=id==='heli',tank=id==='tank',wheels=[],rotors=[];
 const dark=0x19232b,rubber=0x22262b,metal=0x748089,green=0x5a7055,olive=0x859278,glass=0x22495f,
 paint=heli?0x506254:tank?green:0x395b71,light=0xfce5a0;
 const box=(color,x,h,z,w,y,l,rx=0)=>piece(root,'box',color,x,h,z,w,y,l,0,rx);
 const wheel=(x,h,z,size,thick)=>{
  const g=group(root,x,h,z),s=Math.sign(x);
  piece(g,'tube',rubber,0,0,0,size,thick,size,Math.PI/2);
  piece(g,'tube',metal,s*thick*.51,0,0,size*.64,.05,size*.64,Math.PI/2);
  piece(g,'tube',paint,s*(thick*.53+.03),0,0,size*.37,.06,size*.37,Math.PI/2);
  for(let i=0;i<6;i++){
   const a=Math.PI/3*i;
   piece(g,'box',dark,s*(thick*.54+.04),size*.22*Math.sin(a),size*.22*Math.cos(a),.055,.054,.053,0,-a)
  }
  wheels.push(g)
 };
 if(heli){
  rack=racks(root,piece,rod);
  piece(root,'ball',paint,0,1.35,-.38,2.01,1.92,3.85);
  piece(root,'ball',glass,0,1.48,-1.21,1.89,1.54,2.42);
  box(paint,0,2.18,-.34,1.29,.39,1.98);
  box(dark,0,2.45,-.18,.34,.54,.32);
  rod(root,paint,.416,[0,1.39,.75],[0,2.08,4.52]);
  box(paint,0,2.37,4.44,.17,1.58,.58,.19);
  box(dark,0,2.04,3.42,1.82,.108,.41);
  const rotor=group(root,0,2.75,-.18),tail=group(root,.21,2.44,4.43);
  rotors.push(rotor,tail);
  for(const s of [-1,1]){
   const x=s*.86;
   rod(root,metal,.09,[s*.58,.99,-.93],[x,.067,-.95]);
   rod(root,metal,.09,[s*.58,.99,.66],[x,.067,.61]);
   rod(root,dark,.128,[x,.067,-1.59],[x,.067,1.14]);rod(root,dark,.128,[x,.067,-1.59],[x,.24,-1.92]);
   box(glass,s*.956,1.5,-.28,.079,.75,.97);
   box(0xffead7,s*.976,1.05,-.26,.06,.11,1.1);
   if(s===1)rod(root,paint,.063,[0,2.18,-1.44],[0,1.27,-2.42]);
   const blade=group(rotor);blade.rotation.y=s*.785;
   piece(blade,'box',dark,0,0,0,8.03,.055,.154);
   for(const t of [-1,1])piece(blade,'box',light,t*3.9,0,0,.249,.06,.16)
  }
  piece(tail,'box',dark,0,0,0,.06,1.26,.105);piece(tail,'box',dark,0,0,0,.06,.105,1.26);
  piece(root,'ball',light,0,.84,-2,.28,.21,.18)
 }else{
  box(dark,0,.63,0,2.17,.62,4.54);box(paint,0,1.09,0,2.51,.61,4.72);
  if(tank){
   box(olive,0,1.45,-.19,2.19,.26,3.85);
   const firstPiece=root.children.length;
   piece(root,'tube',green,0,1.78,.09,2.08,.64,2.33);
   piece(root,'tube',olive,.32,2.15,.36,.81,.156,.81);
   box(dark,-.49,2.113,-.2,.42,.175,.32);
   rod(root,dark,.28,[0,1.85,-.7],[0,1.85,-1.59]);
   rod(root,green,.158,[0,1.85,-1.4],[0,1.85,-3.46]);
   rod(root,dark,.213,[0,1.85,-3.18],[0,1.85,-3.51]);
   for(const side of [-1,1])for(let i=0;i<3;i++)box(olive,side*.969,1.81,-.47+i*.415,.19,.27,.32);
   turret=group(root);for(const part of root.children.slice(firstPiece,-1))turret.add(part);
   barrel=group(turret,0,1.85,-.95);
   for(const part of turret.children.slice())if(part.position.z < -1.1&&Math.abs(part.position.x)<.01){
    part.position.sub(barrel.position);barrel.add(part)
   }
   piece(turret,'ball',dark,0,1.85,-.95,.5,.48,.48)
  }else{
   box(paint,0,1.64,.34,2.22,.81,3.52);
   box(paint,0,1.51,-1.83,2.28,.29,1.23,-.34);
   box(dark,0,2.079,.33,2.35,.14,3.69);box(dark,0,.93,-2.404,.98,.36,.104);
   for(let i=0;i<4;i++)box(metal,0,.8+i*.082,-2.47,.86,.025,.03);
   box(0xff9634,0,2.22,-.58,.86,.11,.19);
   for(const s of [-1,1]){
    box(glass,s*.51,1.808,-1.458,.87,.31,.12);
    for(let j=0;j<3;j++)box(glass,s*1.132,1.79,-.93+j*1.151,.06,.32,.79)
   }
  }
  for(const s of [-1,1]){
   if(tank){
    box(rubber,s*1.272,.48,0,.54,.92,4.671);
    box(olive,s*1.276,1.02,0,.644,.134,4.9);
    for(let j=0;j<19;j++)box(rubber,s*1.28,.067,-2.22+.246*j,.585,.133,.153);
    for(let j=0;j<6;j++)wheel(s*1.34,.47,-1.9+.76*j,.73,.472)
   }else for(const z of [-1.48,.31,1.56])wheel(s*1.158,.51,z,1.02,.49);
   box(light,s*.873,1.161,-2.382,.334,.16,.085);
   box(0xb62b15,s*.93,1.13,2.377,.27,.17,.075);
   box(metal,s*1.26,1.313,.12,.12,.14,3.93)
  }
 }
 if(!heli)for(const s of [-1,1]){
  rod(root,dark,.034,[s*.73,1.4,1.78],[s*.78,2.62,1.82]);
  for(let i=0;i<5;i++)box(dark,s*.658,tank?1.44:2.16,1.12+i*.136,.549,.048,.064);
  if(!tank){
   box(dark,s*1.33,1.78,-1.29,.24,.27,.078);
   rod(root,metal,.044,[s*1.12,1.7,-1.15],[s*1.31,1.77,-1.29]);
   for(let i=0;i<3;i++)box(metal,s*1.16,1.55,-.92+i*1.15,.06,.05,.29)
  }
 }
 trimFleet78(id,root,{wheels,turret,rotors,barrel});
 const scale=garageScale78*(heli?.69:tank?.72:.78);root.scale.setScalar(scale);
 root.name=vehicles77.find(v=>v[0]===id)[1];root.visible=false;
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});
 const w=heli?4.1:tank?1.63:1.48,l=heli?5.1:tank?3.53:2.53;
 return cache[id]={root,rotors,wheels,turret,barrel,rack,heli,tank,custom77:id,car:true,id:770,model77:{name:root.name,sx:w*scale/.976,sz:l*scale/2.23},stride:0}
}
 return {fleetPaint78,baySky78,batchFleet78,trimFleet78,racer79,mechModel77,vehicle77}
}

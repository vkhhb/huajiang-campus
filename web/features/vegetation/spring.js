import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function springTreesImpl({climate,study,batch,objects,world,proxyPart,put,finishBankBatch,contour,origin,part},){
 let seed=14239;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const c=document.createElement('canvas');c.width=c.height=768;
 const g=c.getContext('2d');g.scale(2,2);g.translate(192,192);
 // Each cluster has a tapered stem and short pedicels. Keep the forks
 // visible at the silhouette and let the flowers overlap towards the centre.
 for(let k=0;k<17;k++){
  g.save();g.rotate(k*2.4);const length=88+random()*74;
  g.strokeStyle='#65503f';g.lineCap='round';
  const arc=t=>36*t*(1-t)-3*t*t;
  for(let j=0;j<4;j++){
   const t=j/4;
   g.beginPath();g.moveTo(length*t,arc(t));g.lineTo(length*(t+.25),arc(t+.25));
   g.lineWidth=3.8- .72*j;g.stroke()
  }
  for(let i=0;i<12;i++){
   const t=.2+.8*i/12,offset=random()*36-18;
   g.beginPath();g.moveTo(length*(t-.1),arc(t-.1));g.lineTo(length*t,arc(t)+offset);g.lineWidth=1.4;g.stroke();
   g.save();g.translate(length*t,arc(t)+offset);g.rotate(random()*3-1.5);
   if(random()<.21){
    g.scale(.68,.76);
    for(const side of [-1,1]){
     g.beginPath();g.moveTo(0,0);g.bezierCurveTo(14,side*17,34,side*10,43,0);g.lineTo(0,0);
     g.fillStyle=side>0?'#718a5f':'#4c6541';g.fill()
    }
   }else{
    const sz=6.6+random()*9.6;
    for(let j=0;j<5;j++){
     g.rotate(1.2566);g.beginPath();g.ellipse(sz*.54,0,sz*.59,sz*.377,.33,0,6.29);
     const fade=g.createLinearGradient(0,0,sz,0);
     fade.addColorStop(0,j===0?'#984b70':'#c991af');
     fade.addColorStop(.53,['#d39abc','#e2bdd4','#e6c5df','#f4e3ed','#f8edf4'][j]);fade.addColorStop(1,'#fbf3f8');
     g.fillStyle=fade;g.fill()
    }
    g.fillStyle='#a25478';g.fillRect(-2,-2,5,5)
   }
   g.restore()
  }
  g.restore()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const mat=new T.MeshStandardMaterial({map:tex,alphaTest:.18,emissive:0xfff1f7,emissiveMap:tex,emissiveIntensity:.31,side:T.DoubleSide,roughness:.83});
 climate.flowers=mat;
 mat.onBeforeCompile=s=>{
  s.uniforms.seasonId=climate.seasonId;
  s.fragmentShader='uniform float seasonId;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(seasonId>2.5 && diffuseColor.a<.47) discard;
   if(seasonId>.5){
    float val=dot(diffuseColor.rgb,vec3(.32,.55,.13));
    diffuseColor.rgb=(seasonId<1.5?vec3(.095,.32,.049):seasonId<2.5?vec3(.49,.227,.044):vec3(.41,.51,.53))*(.35+val);
   }`)
 };
 // Retain the existing tree bases and ground petals. Continuous, tapered rings
 // follow each branch centreline; a transported frame avoids twists at forks.
 const bark=new T.MeshStandardMaterial({vertexColors:true,roughness:.91});
 bark.onBeforeCompile=s=>{
  s.uniforms.rind={value:study.noise};
  s.vertexShader='varying vec2 grain;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngrain=uv;');
  s.fragmentShader='varying vec2 grain; uniform sampler2D rind;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 st=grain*vec2(1.,.057);
   float groove=texture2D(rind,st*vec2(.25,.69)).r;
   float fleck=texture2D(rind,st*vec2(1.,4.1)).r;
   diffuseColor.rgb*=.71+groove*.37+fleck*.21;`)
 };
 const treeSize=26+7*(10+3*(8+12+3*30))+140,tau=Math.PI*2;
 const litter=batch(new T.CircleGeometry(.5,6),19600,new T.MeshStandardMaterial({side:T.DoubleSide}));
 const blade=new T.BufferGeometry();
 blade.setAttribute('position',new T.Float32BufferAttribute([-.014,0,0,.014,0,0,.018,.64,.044,-.007,.64,.044,.017,1,.132],3));
 blade.setIndex([0,1,2,0,2,3,3,2,4]);blade.computeVertexNormals();
 const grass=batch(blade,33000,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.93}));
 climate.petals=objects['紫荆路 · 步道与路灯'];
 const drains=batch(new T.BoxGeometry(),1100);
 for(const o of world.children){
  if(!o.name.startsWith('紫荆花大道 · 盛花'))continue;
  const p=o.geometry.attributes.position,n=p.count/treeSize;
  if(!Number.isInteger(n))throw Error('紫荆树根数据异常');
  o.geometry.setIndex(new T.BufferAttribute(o.geometry.index.array.filter(i=>i%treeSize>=treeSize-140),1));
  const xyz=[],rgb=[],uv=[],indices=[];
  // Five scaffolds at most. Share the flower geometry across the entire section.
  const clusters=batch(new T.PlaneGeometry(),n*232,mat);
  const counts=[];
  function stem(points,radii,sides,col){
   const curve=new T.CatmullRomCurve3(points),steps=(points.length-1)*2;
   let axis,distance=0,prev;
   const C=new T.Color(col);
   for(let j=0;j<=steps;j++){
    const t=j/steps,pos=curve.getPoint(t),dir=curve.getTangent(t);
    if(prev)distance+=pos.distanceTo(prev);
    prev=pos;
    if(!axis)axis=new V(Math.abs(dir.x)<.86?1:0,0,Math.abs(dir.x)<.86?0:1);
    axis.addScaledVector(dir,-axis.dot(dir)).normalize();
    const side=new V().crossVectors(dir,axis);
    const i=Math.min(radii.length-2,j>>1),rad=T.MathUtils.lerp(radii[i],radii[i+1],j*.5-i);
    for(let l=0;l<sides;l++){
     const ang=tau*l/sides,r=rad*(1+.042*Math.cos(ang*3+.4*distance)+.025*Math.sin(ang*5));
     const v=pos.clone().addScaledVector(axis,Math.cos(ang)*r).addScaledVector(side,Math.sin(ang)*r);
     const a=xyz.length/3,b=l===sides-1?a-l:a+1;
     if(j)indices.push(a-sides,b-sides,a,a,b-sides,b);
     xyz.push(v.x,v.y,v.z);rgb.push(C.r,C.g,C.b);uv.push(l/sides,distance)
    }
   }
   return curve
  }
  function spray(pos,r){
   proxyPart.position.copy(pos);proxyPart.rotation.set(random()*3,random()*tau,random()*3);
   proxyPart.scale.set(r,r*(.8+.22*random()),1);
   put(clusters,[0xfffafa,0xfff6ff,0xffe2f6,0xf2e6ff,0xfffbfa][Math.floor(random()*5)])
  }
  for(let i=0;i<n;i++){
   const root=new V();
   for(let j=0;j<7;j++)root.add(new V().fromBufferAttribute(p,i*treeSize+j));
   root.multiplyScalar(1/7);
   // Ground petals are kept on the original road surface and become finer along the kerb.
   for(let j=0;j<35;j++){
    const start=(i+1)*treeSize-140+j*4,center=new V();
    for(let k=0;k<4;k++)center.add(new V().fromBufferAttribute(p,start+k));
    center.multiplyScalar(.25);
    for(let k=0;k<4;k++){
     const value=new V().fromBufferAttribute(p,start+k).lerp(center,.52);
     p.setXYZ(start+k,value.x,value.y,value.z)
    }
   }
   const sign=Number(o.name.split(' ').at(-2)),other=new V().fromBufferAttribute(p,(i<n-1?i+1:i-1)*treeSize);
   const delta=other.sub(new V().fromBufferAttribute(p,i*treeSize)).multiplyScalar(i<n-1?1:-1);
   const along=new V(delta.x,0,delta.z).normalize(),inside=new V(-along.z*sign,0,along.x*sign);
   const phase=Math.atan2(inside.z,inside.x)+(random()-.5)*.46,R=2.57+random()*.44,H=5.08+random()*.62;
   const count=3+Math.floor(random()*3);
   counts.push(count);
   const col=[0x615041,0x625044,0x514437,0x675342][i%4];
   const at=(a,d,h)=>root.clone().add(new V(d*Math.cos(a),h,d*Math.sin(a)));
   const waist=at(phase,.036,1.12);
   stem([root,at(phase,.01,.29),waist],[.246,.204,.184],12,0xe9e6d7);
   const trunk=stem([waist,at(phase,.104,1.93),at(phase+.6,.18,2.63),at(phase+.24,.29,3.25),at(phase,.47,H-.45)],[.184,.176,.138,.091,.013],12,col);
   const startCount=clusters.count;
   for(let k=0;k<count;k++){
    const a=phase+k*tau/count+.24*(random()-.5),start=trunk.getPoint(.185+.28*k/count+.068*random());
    const d=R*(.91+.13*random()+(k===0?.11:0)),h=H-.63+random()*.63;
    const tip=at(a,d,h),mid=at(a+.092,d*.51,h-.83);
    const branch=stem([start,start.clone().lerp(mid,.43).add(new V(.06,.16+random()*.21,-.07)),mid,at(a-.041,d*.82,h-.46),tip],[.102-.006*k,.084-.007*k,.047,.024,.008],9,col);
    for(let j=0;j<3;j++){
     const side=j===0?-1:j===1?1:0,t=branch.getPoint(.52+.19*j);
     const ang=a+side*(.31+.13*random()),end=at(ang,d+(j===2&&k===0?1.36:.55+.38*random()),h+.24+(j===2?.78:random()*.51));
     const elbow=t.clone().lerp(end,.51);elbow.y+=.145;
     stem([t,elbow,end],[.029,.017,.004],6,col);
     const spur=elbow.clone().lerp(end,.5).add(new V(.49*Math.sin(ang),.41,-.49*Math.cos(ang)));
     stem([elbow,spur],[.016,.003],5,col);
     for(const center of [elbow,end,spur]){
      spray(center,1.54+.47*random());spray(center,1.29+.38*random());
      spray(center.clone().add(new V(random()-.5,.5*random(),random()-.5)),1.23+.47*random())
     }
    }
    // Carry flowers back to the fork instead of forming a hollow outer shell.
    for(let f=0;f<10;f++){
     const center=branch.getPoint(.32+.068*f);
     center.x+=random()*.66-.33;center.z+=random()*.66-.33;
     center.y+=random()*.63+.15;
     spray(center,1.33+random()*.54)
    }
    const lower=branch.getPoint(.42),small=lower.clone().addScaledVector(along,(k%2?1:-1)*.89);
    small.y+=.62;
    stem([lower,small],[.027,.005],6,col);
    spray(small,1.32);spray(lower.clone().lerp(small,.68),1.13)
   }
   // Keep the smaller three-branch trees equally lush. Vary height and radius
   // around the leader to avoid radial gaps and a uniform line of crowns.
   const fill=215+Math.floor(random()*16)-(clusters.count-startCount);
   for(let k=0;k<fill;k++){
    const radius=.24+Math.sqrt(random())*2.37;
    spray(at(phase+k*2.4,radius,H+.72-1.24*random()-.19*radius),1.34+random()*.59)
   }
   verge(root,along,inside,i)
  }
  const g=new T.BufferGeometry();
  for(const [key,a,size] of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(a,size));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  p.needsUpdate=true;const branches=new T.Mesh(g,bark);branches.castShadow=branches.receiveShadow=true;
  branches.name='紫荆 · 渐细枝干';clusters.name='紫荆 · 花序';
  branches.userData.mainBranchCounts=counts;
  o.add(branches,clusters);finishBankBatch(clusters)
 }
 function verge(root,along,inside,index){
  const point=(a,d,h)=>{
   const v=root.clone().addScaledVector(along,a).addScaledVector(inside,d);
   v.y=contour(v.x,-v.z)+h;return v
  };
  for(let k=0;k<110;k++){
   const v=point((random()-.5)*6.42,1.24+random()**2*.88,.385+random()*.007);
   proxyPart.position.copy(v);proxyPart.rotation.set(-1.57,0,random()*6.28);
   const r=.013+random()*.032;proxyPart.scale.set(r,r*.69,1);
   put(litter,[0xffebee,0xf0c0de,0xcc94bc,0xfce6fc,0xf4d8da][k%5])
  }
  for(let k=0;k<30;k++){
   const base=point(random()*1.47-.735,random()*.75-.39,.48);
   for(let j=0;j<6;j++){
    const dir=random()*6.28,h=.09+.185*random();
    proxyPart.position.copy(base);proxyPart.rotation.set(0,dir,0);
    proxyPart.scale.set(.59+random()*.82,h,1);put(grass,[0x729543,0x537136,0x8da849,0x5d8738][k%4])
   }
  }
  if(index%3===1){
   const p=point(0,1.41,.382);
   origin(p.x,-p.z,Math.atan2(along.z,along.x),p.y);
   part(drains,0x353431,0,0,0,.82,.026,.368);
   for(let j=-6;j<=6;j++)part(drains,0x78766d,j*.062,.017,0,.024,.019,.356);
   for(const j of [-1,1])part(drains,0x898378,0,.018,.176*j,.82,.02,.021)
  }
 }
 climate.litter=litter;
 for(const m of [litter,drains,grass]){finishBankBatch(m);m.castShadow=false}
 objects['行道树 · 湖岸 · 山林'].add(grass,litter)
}

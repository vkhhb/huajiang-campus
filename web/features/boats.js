import * as T from '../vendor/three.js';

// Draw one shared launch model with the helm at the avatar's origin.
function launch(piece,rod,merge){
 const root=new T.Group(),blue=0x10526a,white=0xf5eedc,orange=0xfc8032,steel=0xb2c5c8,dark=0x243943;
 const box=(c,...p)=>piece(root,'box',c,...p);
 // Transverse sections from transom to stem. Each strip has its own bevel.
 const sections=[[1.61,.63],[1,.76],[-.5,.76],[-1.18,.6],[-1.76,.32],[-2.04,.045]];
 for(const s of [-1,1]){
  const levels=[[0,-.27],[.82,-.095],[.97,.19],[1,.249],[1,.33],[.92,.36],[.8,.34],[.74,.13],[0,.13]];
  const colours=[blue,blue,orange,blue,white,white,white,0xc3b395];
  for(let j=0;j<levels.length-1;j++){
   const pts=[],ix=[];
   for(const [z,w] of sections){
    for(const [k,h] of levels.slice(j,j+2))pts.push(k*w*s,h+Math.max(0,-z-.6)**2*.085,z);
    const n=pts.length/3-4;
    if(n>=0)ix.push(n,n+1,n+2,n+2,n+1,n+3)
   }
   if(s<0)ix.reverse();
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ix);g.computeVertexNormals();
   piece(root,'box',colours[j],0,0,0,1,1,1).geometry=g
  }
  for(let i=0;i<3;i++)rod(root,steel,.032,[s*.54,.33,-.48-i*.42],[s*(.54-i*.084),.55,-.48-i*.42]);
  rod(root,steel,.04,[s*.54,.55,-.48],[s*.372,.55,-1.32]);
  for(const z of [1.32,.56,-.25])box(0x162e38,s*.756,.19,z,.072,.07,.42);
  box(dark,s*.175,.335,0,.068,.38,.31);
  box(steel,s*.226,.41,-.59,.028,.54,.033);
  piece(root,'ball',s<0?0xfa3631:0x37e9a9,s*.405,.546,-1.26,.093,.064,.083)
 }
 box(blue,0,.08,1.565,1.25,.49,.098);
 box(white,0,.32,1.56,1.28,.055,.145);
 box(white,0,.32,-1.29,.74,.055,.22);
 box(white,0,.446,0,.59,.1,.39);box(blue,0,.47,0,.59,.07,.4);
 box(white,0,.58,.21,.56,.282,.081,.0,-.127);
 box(white,0,.36,1.06,1.29,.093,.32);
 box(blue,0,.423,1.06,1.31,.059,.32);
 box(white,0,.433,-.623,.64,.57,.28);
 box(dark,0,.731,-.613,.595,.055,.24);
 box(steel,0,.809,-.688,.6,.135,.034);
 rod(root,dark,.064,[0,.588,-.55],[0,.712,-.377]);
 piece(root,'ring',dark,0,.73,-.37,.358,.358,.295,0,-.53);
 box(dark,0,.12,1.767,.232,.91,.233);
 piece(root,'pill',dark,0,.493,1.79,.44,.244,.44);
 box(orange,0,.474,1.79,.446,.069,.452);
 const mesh=merge(root);mesh.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.61});
 mesh.castShadow=false;mesh.receiveShadow=true;mesh.name='人工湖 · 双座游艇';
 return mesh
}

export function makeFleet74({scene,basins,water,surface,piece,rod,merge}){
 const template=launch(piece,rod,merge),boats=[];
 function fits(b,x,y,a){
  const u=Math.sin(a),v=Math.cos(a);
  for(const f of [0,2.16,-2.02])for(const t of [-.79,.79])
   if(water(x+u*f+v*t,y+v*f-u*t)!==b)return false;
  return water(x,y)===b
 }
 for(const b of basins){
  const max=Math.min(4,Math.max(1,Math.ceil((b.x1-b.x0+b.y1-b.y0)/160)));
  for(const p of b.spots){
   if(boats.filter(q=>q.b===b).length>=max)break;
   const x=p.x+p.nx*5.45,y=p.y+p.ny*5.45,angle=Math.atan2(p.nx,p.ny);
   if(boats.some(q=>Math.hypot(q.x-x,q.y-y)<52)||!fits(b,x,y,angle)||water(x+p.nx*5,y+p.ny*5)!==b)continue;
   const mesh=template.clone();scene.add(mesh);
   const q={b,x,y,angle,mesh};
   q.home={x,y,angle};boats.push(q)
  }
 }
 const foam=new T.BufferGeometry(),vertices=[],indices=[];
 for(let i=0;i<=21;i++){
  const z=i/10.5-1,x=.09*Math.sin(z*5),w=.145*(1-z*z)*(.75+.24*Math.sin(23*z));
  vertices.push(x-w,0,z,x+w,0,z);
  const j=i*2;if(i)indices.push(j-2,j-1,j,j,j-1,j+1)
 }
 foam.setAttribute('position',new T.Float32BufferAttribute(vertices,3));foam.setIndex(indices);
 const wake=new T.InstancedMesh(foam,new T.MeshBasicMaterial({color:0xd0fffb,transparent:true,opacity:.43,depthWrite:false,side:T.DoubleSide}),32);
 wake.frustumCulled=false;wake.name='游艇尾浪';scene.add(wake);
 const o=new T.Object3D();
 function update(t,active,speed){
  wake.count=0;
  for(const q of boats){
   const h=surface(q.b,q.x,q.y);
   q.heave=.023*Math.sin(t*2.25+q.x*.06);
   q.mesh.position.set(q.x,h+q.heave,-q.y);
   q.mesh.rotation.set(.016*Math.cos(t*2.25+q.x*.06),-q.angle,.019*Math.sin(t*1.8),'YXZ');
   if(q!==active||Math.abs(speed)<.6)continue;
   for(let i=0;i<16;i++)for(const side of [-1,1]){
    const k=(t*.71+i/16)%1,z=1.65+k*Math.abs(speed)*.57,x=side*(.49+k*1.22+(i%2)*.32);
    o.position.set(q.x+x*Math.cos(q.angle)-z*Math.sin(q.angle),h+.04,-q.y+x*Math.sin(q.angle)+z*Math.cos(q.angle));
    o.scale.set((.72-.58*k)*(i%2?.52:1),1,.28+.15*Math.sin(i*4));o.rotation.y=-q.angle+side*.4;o.updateMatrix();
    wake.setMatrixAt(wake.count++,o.matrix)
   }
  }
  wake.visible=!!wake.count;if(wake.count)wake.instanceMatrix.needsUpdate=true
 }
 update(0);
 return {boats,update,
  reset(saved){boats.forEach((q,i)=>Object.assign(q,saved?.[i]||q.home));update(0)},
  nearest(x,y){return boats.find(q=>Math.hypot(x-q.x,y-q.y)<6.2)},
  move(q,dt,throttle,steer,speed,fast,brake){
   const target=brake?0:throttle*(throttle<0?3:fast?10:6);
   const dv=dt*(brake?13:throttle?4:2.4);
   speed+=T.MathUtils.clamp(target-speed,-dv,dv);
   const a=q.angle+steer*dt*(1.48-.044*Math.abs(speed));
   if(fits(q.b,q.x,q.y,a))q.angle=a;
   const steps=Math.ceil(Math.abs(speed*dt)/.24);
   for(let i=0;i<steps;i++){
    const x=q.x+Math.sin(q.angle)*speed*dt/steps,y=q.y+Math.cos(q.angle)*speed*dt/steps;
    if(!fits(q.b,x,y,q.angle)||boats.some(p=>q!==p&&Math.hypot(x-p.x,y-p.y)<3.7))return 0;
    q.x=x;q.y=y
   }
   return speed
  }
 }
}

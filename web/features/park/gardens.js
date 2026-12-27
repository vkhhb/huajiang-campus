import * as T from '../../vendor/three.js';
export function buildPark43Impl({contour,parts33,mesh33,parkBeds43,world},){
 const X=562,Y=625,H=contour(X,Y)+.08,T0=.628;
 const at=(a,b)=>[X+a*Math.cos(T0)-b*Math.sin(T0),Y+a*Math.sin(T0)+b*Math.cos(T0)];
 const kit=parts33(),wood=0x853b2a,dark=0x51291d,cream=0xe2d6bd,stone=0x999389;
 const box=(a,b,h,w,d,k,color,t=0)=>kit.box(at(a,b),T0+t,H+h,w,d,k,color);
 box(0,0,-.17,4.32,3.96,.38,stone);
 box(0,0,1.43,3.23,2.82,2.84,cream);
 box(0,0,.28,3.32,2.92,.52,stone);
 for(const a of [-1,1])for(const b of [-1,1]){
  box(1.7*a,1.51*b,1.5,.19,.19,3,wood);
  box(1.7*a,1.51*b,.17,.30,.30,.31,stone);
  box(1.7*a,1.51*b,2.77,.42,.39,.18,dark);
  box(1.7*a,1.51*b,2.91,.62,.56,.12,wood)
 }
 for(let side=0;side<4;side++){
  const angle=side*Math.PI/2,half=side%2?1.62:1.42;
  const pane=(x,z,w,h,c,dep=.04)=>box(x*Math.cos(angle)-(half+dep*.5)*Math.sin(angle),x*Math.sin(angle)+(half+dep*.5)*Math.cos(angle),z,w,dep,h,c,angle);
  pane(0,2.72,side%2?3.5:3.9,.19,wood,.21);
  const width=side%2?2.32:2.9;
  pane(0,1.62,width,1.36,0x344d57);
  for(let k=-4;k<=4;k++)pane(k*width/8,1.62,.041,1.43,dark,.082);
  for(const z of [.93,1.99,2.32])pane(0,z,width+.11,.068,wood,.11);
  if(side===0){
   pane(0,1.14,.87,2.22,wood,.125);
   pane(0,1.57,.70,1.08,0x314451,.13);
   pane(0,.54,.65,.68,dark,.137);
   pane(.31,1,.047,.25,0xc49044,.175)
  }
 }
 const hut=kit.finish('燕园 · 值守岗亭与格窗');hut.castShadow=true;
 const roof=[],tri=[],colors=[];
 function q(a,b,c,d,col){
  const id=roof.length/3,C=new T.Color(col);
  for(const [x,y,h]of[a,b,c,d]){const [u,v]=at(x,y);roof.push(u,H+h,-v);colors.push(C.r,C.g,C.b)}
  tri.push(id,id+1,id+2,id,id+2,id+3)
 }
 for(let k=0;k<4;k++){
  const pt=(t,v,dz=0)=>{
   const w=2.62-2.32*v,d=2.39*(1-v);
   const u=k%2?w*(k===1?1:-1):w*t,b=k%2?d*t:d*(k===0?1:-1);
   return [u,b,2.98+1.32*v**1.55+.36*(1-v)**3*Math.abs(t)**5+dz]
  };
  for(let i=0;i<32;i++){
   const a=i/16-1,b=(i+1)/16-1;
   for(let j=0;j<9;j++){
    const l=j/9,h=(j+1)/9;
    q(pt(a,l),pt(b,l),pt(b,h),pt(a,h),0x374552);
    q(pt(a,l,.045),pt(a+.014,l,.045),pt(a+.014,h,.045),pt(a,h,.045),0x53606a);
    q(pt(a,l),pt(a,l,.045),pt(a,h,.045),pt(a,h),0x475563)
   }
   q(pt(a,0),pt(b,0),pt(b,0,-.12),pt(a,0,-.12),0x30383f)
  }
 }
 const tile=mesh33('燕园 · 岗亭灰瓦翘檐',roof,tri,colors);
 tile.material.side=T.DoubleSide;tile.castShadow=true;

 const clumps=[],border=parts33(),mat=new T.Matrix4();
 const add=(x,y,h,a,b,c,color)=>clumps.push([x,h,-y,a,b,c,color]);
 let seed=491;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const [i,[x,y]]of parkBeds43.entries()){
  const h=contour(x,y);
  add(x,y,h-.01,2.31,.22,1.43,0x4b6332);
  for(let j=0;j<36;j++){
   const t=j*Math.PI/18,C=Math.cos(t),S=Math.sin(t);
   border.box([x+2.25*C,y+1.35*S],Math.atan2(1.35*C,-2.25*S),h+.052,Math.hypot(1.35*C,2.25*S)*.18,.145,.322,0xafa490)
  }
  for(let j=0;j<105;j++){
   const r=Math.sqrt(rand()),a=rand()*Math.PI*2,u=x+2.06*r*Math.cos(a),v=y+1.18*r*Math.sin(a),z=h+.24+.21*(1-r)+rand()*.11;
   add(u,v,z-.09,.24,.205,.22,[0x587134,0x426432,0x758332][j%3]);
   const tint=[[0xeaa08b,0xbc5455],[0xf2c15a,0xe48e36],[0xc995b6,0xf1dbce]][i%3][j%2];
   for(let k=0;k<3;k++)add(u+.12*Math.cos(k*2),v+.11*Math.sin(k*2),z+.117+rand()*.04,.091,.064,.089,tint)
  }
 }
 border.finish('燕园 · 花圃石沿');
 const blooms=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.92}),clumps.length);
 clumps.forEach(([x,h,z,a,b,c,color],i)=>{mat.makeScale(a,b,c);mat.setPosition(x,h,z);blooms.setMatrixAt(i,mat);blooms.setColorAt(i,new T.Color(color))});
 blooms.name='燕园 · 六处混色花圃';blooms.receiveShadow=true;world.add(blooms)
}

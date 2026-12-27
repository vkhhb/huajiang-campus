import * as T from '../vendor/three.js';

// An underwater pass keeps the opaque terrain apron and sky out of the dive camera.
// World coordinates remain identical to the surface pass for navigation and combat.
export function makeDive(){
 const scene=new T.Scene(),time={value:0},water=new T.Color(0x126572);
 scene.background=water;scene.fog=new T.FogExp2(water,.095);
 const sun=new T.DirectionalLight(0xbaeff7,2.05);
 sun.position.set(-5,9,-4);scene.add(sun,new T.HemisphereLight(0xbdf8ff,0x387b77,1.52));
 const surface=new T.Mesh(new T.PlaneGeometry(96,96).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0x74d7d4,side:T.DoubleSide}));
 const bottom=new T.Mesh(new T.PlaneGeometry(96,96,100,100).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x62958a,roughness:1}));
 const level=(x,z)=>-5.45+.22*Math.sin(x*.86+z*.17)+.18*Math.sin(z*1.44);
 for(const layer of [bottom,surface]){
  scene.add(layer);
  layer.material.onBeforeCompile=s=>{
   s.uniforms.lakeTime=time;
   s.vertexShader='varying vec2 lakeUV;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nlakeUV=(modelMatrix*vec4(transformed,1.)).xz;');
   s.fragmentShader='varying vec2 lakeUV;uniform float lakeTime;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 q=lakeUV*2.45;
    float t=lakeTime*.58;
    q+=.65*sin(q.yx*1.18+t)+.25*cos(q*.8-t);
    float bands=abs(sin(q.x+t)+sin(q.y-t)+.47*cos(q.x+q.y+t));
    outgoingLight*=.83+.22*sin(q.x+q.y);
    outgoingLight+=vec3(.22,.38,.32)*pow(1.-min(1.,bands),6.);
    #include <opaque_fragment>
   `)
  }
 }
 let seed=72;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const mesh=(g,n,mat=new T.MeshStandardMaterial())=>{
  const m=new T.InstancedMesh(g,mat,n);m.frustumCulled=false;scene.add(m);return m
 };
 const rock=mesh(new T.IcosahedronGeometry(1,0),380);
 const blade=mesh(new T.ConeGeometry(1,1,5),1100);
 const fish=mesh(new T.SphereGeometry(1,10,6),84),tails=mesh(new T.ConeGeometry(1,1,3).rotateX(-Math.PI/2),84);
 const bubble=mesh(new T.SphereGeometry(1,6,4),115,new T.MeshBasicMaterial({color:0xcbffff,transparent:true,opacity:.38,depthWrite:false}));
 const obj=new T.Object3D(),dye=new T.Color();
 function put(m,i,x,y,z,w,h,d,c,angle=0,lean=0){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,angle,lean,'YXZ');obj.updateMatrix();
  m.setMatrixAt(i,obj.matrix);if(c)m.setColorAt(i,dye.setHex(c))
 }
 const wrap=(n,p)=>n+Math.round((p-n)/38)*38;
 const points=Array.from({length:780},()=>[rand()*38,rand()*38,.12+rand()*.63,rand()*6.28]);
 let tile='';
 function terrain(x,z,h){
  const id=[Math.round(x/3),Math.round(z/3),h].join('/');
  if(id===tile)return;tile=id;
  const p=bottom.geometry.attributes.position;
  bottom.position.set(Math.round(x/3)*3,h,Math.round(z/3)*3);
  for(let i=0;i<p.count;i++)p.setY(i,level(p.getX(i)+bottom.position.x,p.getZ(i)+bottom.position.z));
  p.needsUpdate=true;bottom.geometry.computeVertexNormals();
  for(let i=0;i<600;i++){
   const [u,v,k,a]=points[i],X=wrap(u,x),Z=wrap(v,z),y=h+level(X,Z);
   if(i<380)put(rock,i,X,y-.06,Z,k,k*.61,k*.86,[0x506d69,0x315253,0x738473][i%3],a,k*.51);
   else for(let j=0;j<5;j++){
    const size=(.43+.15*j)*k;
    put(blade,(i-380)*5+j,X+.096*j,y+size*.41-.08,Z+.055*j,.047,size+.21,.06,[0x34815d,0x4f9e64,0x78ad64][j%3],a,(j-2)*.23)
   }
  }
  for(const m of [blade,rock]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 }
 return function render(r,cam,player,h,t){
  const {x,z}=player.position;time.value=t;surface.position.set(x,h,z);terrain(x,z,h);
  for(let i=0;i<84;i++){
   const [u,v,k,a]=points[600+i],group=points[600+i-i%7],phase=t*.34+group[3];
   const X=wrap(group[0]+3.4*Math.cos(phase)+Math.sin(a),x),Z=wrap(group[1]+3.4*Math.sin(phase)+Math.cos(a),z);
   const Y=h-1.05-4*group[2]+.34*Math.sin(t+a),d=.11+.22*k;
   const c=[0xf2b260,0xc6e1ce,0x58959c][Math.floor(i/7)%3],dir=-phase;
   put(fish,i,X,Y,Z,d*.25,d*.35,d,c,dir);
   put(tails,i,X-d*Math.sin(dir),Y,Z-d*Math.cos(dir),d*.09,d*.52,d*.49,c,dir+.42*Math.sin(t*9+v))
  }
  for(let i=0;i<115;i++){
   const [a,b,k]=points[i],d=i<18?.023:.012;
   const age=(t*.43+k*3)%1;
   put(bubble,i,i<18?x+.16*Math.sin(a+t):wrap(a,x),i<18?player.position.y+1.1+age*3:h-5*age,i<18?z+.2*Math.cos(b):wrap(b,z),d,d,d)
  }
  for(const m of [fish,tails,bubble]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
  const parent=player.parent;
  scene.add(player);
  try{r.render(scene,cam)}finally{parent.add(player)}
 }
}

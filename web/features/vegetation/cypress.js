import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function cypressMask31(){
 const c=document.createElement('canvas');c.width=c.height=256;const a=c.getContext('2d');
 let seed=319;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 a.lineCap='round';a.strokeStyle='white';
 function line(x,y,u,v,w){a.lineWidth=w;a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.stroke()}
 line(128,253,128,22,3.5);
 for(let i=0;i<26;i++){
  const k=i/26,side=i%2?1:-1,y=244-k*203,len=(47+47*Math.sin(Math.PI*k))*(.8+rand()*.35);
  const x=128+side*len,z=y-28-rand()*24;
  line(128,y,x,z,2);
  for(let j=0;j<19;j++){
   const t=j/19,s=128+(x-128)*t,b=y+(z-y)*t;
   const r=(6+rand()*11)*(1.05-.46*t);
   line(s,b,s+side*r,b+(j%2?-1.25:.87)*r,2.1+rand()*1.8)
  }
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;return map
}

export function sprays31(o,levels,map,variant){
 const pos=[],uv=[],tint=[],p=o.geometry.attributes.position;
 let seed=3234+variant;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(const samples of levels){
  if(samples.length<12)continue;
  for(let k=0;k<46;k++){
   const n=samples[Math.floor(samples.length*rand())],center=new V().fromBufferAttribute(p,n);
   if(center.y<2.22)continue;
   const angle=rand()*Math.PI*2,width=.19+.17*rand(),span=.42+.36*rand();
   const right=new V(Math.cos(angle)*width,0,Math.sin(angle)*width);
   const along=new V(-Math.sin(angle)*.62,.42+rand()*.64,Math.cos(angle)*.62).normalize().multiplyScalar(span);
   const q=.76+rand()*.44;
   for(const [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
    const v=center.clone().addScaledVector(right,2*x-1).addScaledVector(along,y-.29);
    pos.push(...v.toArray());uv.push(x,y);tint.push(q,q,q)
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({map,alphaTest:.33,side:T.DoubleSide,roughness:.93,vertexColors:true});
 const m=new T.InstancedMesh(g,mat,o.instanceMatrix.count);
 m.name='思贤湖 · 羽状杉叶';m.frustumCulled=false;m.instanceMatrix=o.instanceMatrix;m.count=0;
 m.onBeforeRender=()=>{m.count=o.count};
 o.add(m);return mat
}

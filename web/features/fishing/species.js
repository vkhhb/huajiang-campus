import * as T from '../../vendor/three.js';

// Head at the line endpoint, tail below. Share the mesh between casts.
const species={
 鲫鱼:[.093,.39,0x5e685b,0xc2c19f,0x737667],
 鲤鱼:[.089,.45,0x806141,0xd5a95c,0xb25e39],
 鲢鱼:[.082,.47,0x596f77,0xd3e1e6,0x87969a],
 草鱼:[.065,.51,0x435643,0xb3ba88,0x666e52],
 青鱼:[.063,.54,0x213139,0x667b7c,0x354247],
 鳜鱼:[.10,.415,0x594d38,0xbca866,0x8f7840]
};
export function fishModel(root,piece){
 const g=new T.BufferGeometry(),tri=[],points=[],colors=[];
 const body=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.41,side:T.DoubleSide}));
 root.add(body);
 const tail=new T.Group();root.add(tail);
 const fins=[],gills=[],barbels=[],rays=[];
 const fin=(p,...args)=>{
  const m=piece(p,'ball',0x65756b,...args);
  fins.push(m);return m
 };
 for(const s of [-1,1]){
  fin(tail,s*.059,-.055,0,.064,.185,.012,s*.79);
  piece(root,'ball',0x171b21,0,-.051,s*.032,.031,.031,.018);
  piece(root,'ball',0xfff7cd,.004,-.047,s*.042,.009,.009,.005);
  gills.push(fin(root,.017,-.058,s*.03,.009,.055,.012,-.58));
  barbels.push(piece(root,'ball',0x896e45,.035,-.023,.017*s,.076,.006,.006,-.49));
  fin(root,.021,-.158,s*.041,.045,.11,.011,.56).rotation.x=-s*.52
 }
 for(let j=0;j<10;j++)rays.push(fin(root,-.09,-.14-.014*j,0,.066,.021,.012,.47));
 fin(root,.043,-.269,0,.05,.076,.013,.64);
 const scales=new T.MeshStandardMaterial({roughness:.55});for(const f of fins)f.material=scales;
 for(let i=0;i<=32;i++)for(let k=0;k<24;k++){
  points.push(0,0,0);colors.push(0,0,0);
  const a=i*24+k,b=i*24+(k+1)%24;
  if(i)tri.push(a-24,b-24,a,b-24,b,a)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(tri);
 let last;
 function adapt(name){
  last=name;
  const [w,len,dark,bright,finColor]=species[name]||species.鲫鱼;
  const {position:p,color:c}=g.attributes,back=new T.Color(dark),belly=new T.Color(bright),tint=new T.Color();
  scales.color.setHex(finColor);tail.position.y=-len;
  for(const m of barbels)m.visible=name==='鲤鱼';
  for(const m of gills)m.position.x=name==='鲢鱼'?.032:.017;
  rays.forEach((m,j)=>{
   m.position.set(-w*(name==='鳜鱼'?1.15:1.01),-len*(.285+j*.035),0);
   m.scale.x=(name==='鳜鱼'?.109:.072)*(1-j*.045)
  });
  for(let i=0;i<=32;i++){
   const u=i/32,r=Math.pow(Math.sin(u*Math.PI),.69)*(1.22-.55*u)+.148*u;
   for(let k=0;k<24;k++){
    const angle=k*Math.PI/12,x=Math.cos(angle),index=i*24+k;
    p.setXYZ(index,w*x*r,-u*len,.045*Math.sin(angle)*r);
    tint.copy(back).lerp(belly,.51+.49*x);
    const patch=name==='鳜鱼'&&Math.sin(i*1.12+k*.58)*Math.cos(k*.9-i*.62)>.33;
    tint.multiplyScalar(patch?.28:i>7&&i<28?.965+.035*Math.sin(i*95.43+k*47.86):1);
    c.setXYZ(index,tint.r,tint.g,tint.b)
   }
  }
  p.needsUpdate=c.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
 }
 return (name,t)=>{
  if(last!==name)adapt(name);
  tail.rotation.x=.56*Math.sin(t*18);
  root.rotation.y+=.36*Math.sin(10*t)
 }
}
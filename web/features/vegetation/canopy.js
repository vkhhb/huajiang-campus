import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function sprayGeometryImpl({sprayMap},b,pink,far){
 const p=b.attributes.position,c=b.attributes.color,xyz=[],rgb=[],uv=[],ids=[];
 function wood(i,n){
  for(let j=0;j<n;j++){
   const k=i+j,m=i+(j+1)%n,t=xyz.length/3;
   for(const a of [k,m,m+n,k+n]){
    xyz.push(p.getX(a),p.getY(a),p.getZ(a));rgb.push(c.getX(a),c.getY(a),c.getZ(a));uv.push(.05,.955)
   }
   ids.push(t,t+1,t+2,t,t+2,t+3)
  }
 }
 function spray(lo,end,scale,num){
  const center=new V(),color=new T.Color(0,0,0);let cnt=0;
  for(let i=lo;i<end;i++){
   center.x+=p.getX(i);center.y+=p.getY(i);center.z+=p.getZ(i);
   const r=c.getX(i),g=c.getY(i),bl=c.getZ(i);
   if(g>r||Math.max(r,g,bl)>.28){color.r+=r;color.g+=g;color.b+=bl;cnt++}
  }
  center.multiplyScalar(1/(end-lo));
  if(pink)color.setRGB(1,1,1);else if(cnt)color.multiplyScalar(1.48/cnt);else color.setHex(0x5a823d);
  for(let k=0;k<num;k++){
   const i=xyz.length/3,angle=lo*2.39996+Math.PI*k/num;
   const u=new V(Math.cos(angle),0,Math.sin(angle)),v=new V(-u.z,(k%2?1:-1)*1.28,u.x).normalize();
   for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const a=center.clone().addScaledVector(u,x*scale).addScaledVector(v,y*scale);
    xyz.push(a.x,a.y,a.z);rgb.push(color.r,color.g,color.b);uv.push(.5+x*.49,(.5+y*.49)*256/288)
   }
   ids.push(i,i+1,i+2,i,i+2,i+3)
  }
 }
 if(pink){
  // Each detailed branch block spans roughly half a metre. Mid-range cards
  // use one 0.56 m card per block; far cards merge two blocks into a 1.12 m
  // card. The artwork scales with them, keeping every blossom at 10 cm.
  const groups=far?6:12,size=far?.56:.28,step=p.count/groups;
  for(let i=0;i<groups;i++)spray(i*step,(i+1)*step,size,2)
 }else{
  // Exact rings from blender_greenery.tree, including the lime-painted base.
  wood(0,12);wood(24,12);wood(48,9);
  let i=66;
  for(let j=0;j<15;j++){
   wood(i,5);wood(i+10,5);i+=20;
   const start=i;
   for(let k=0;k<7;k++){
    if(!far){wood(i,5);spray(i+10,i+542,.62,3)}
    i+=542
   }
   if(far)spray(start,i,1.18,3)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals();
 return [g,new T.MeshStandardMaterial({map:sprayMap(pink,far),side:T.DoubleSide,alphaTest:far?.27:.38,vertexColors:true,roughness:pink?.73:.84})]
}

import * as T from '../../vendor/three.js';
import {storey,stairSolids} from './stairs.js?v=a1e23c3b5271';

// Use the actual triangulated upper face, including concavities and stair wells.
function surface(geometry){
 const p=geometry.attributes.position,faces=[];
 for(let i=0;i<p.count;i+=3){
  if(Math.min(p.getY(i),p.getY(i+1),p.getY(i+2))<-.001)continue;
  const x=p.getX(i),y=-p.getZ(i),u=p.getX(i+1)-x,v=-p.getZ(i+1)-y,
        s=p.getX(i+2)-x,t=-p.getZ(i+2)-y,d=u*t-v*s;
  if(Math.abs(d)>1e-8)faces.push([x,y,u,v,s,t,1/d])
 }
 return (X,Y)=>{
  for(const [x,y,u,v,s,t,k] of faces){
   const a=((X-x)*t-(Y-y)*s)*k,b=((Y-y)*u-(X-x)*v)*k;
   if(a>=-.00001&&b>=-.00001&&a+b<=1.00001)return true
  }
  return false
 }
}
function posts(plan,distance,gate){
 const {path,stairs,classroom}=plan,posts=[];
 for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[X,Y]=path[i],len=Math.hypot(X-x,Y-y);
  if(len<5)continue;
  const n=Math.max(1,Math.floor(len/7)),c=(X-x)/len,s=(y-Y)/len;
  for(let j=0;j<n;j++)for(const t of [-1.58,1.58]){
   const u=len*(j+.5)/n,a=x+c*u+s*t,b=y-s*u+c*t;
   if(distance(a,b,path)<1.53||gate(a,b))continue;
   if(stairs.some(q=>Math.hypot(a-q.x,b-q.y)<3.3))continue;
   if(classroom&&Math.hypot(a-classroom.x,b-classroom.y)<3.45)continue;
   if(posts.some(q=>Math.hypot(a-q.x,b-q.y)<1))continue;
   posts.push({x:a,y:b,c,s})
  }
 }
 return posts
}
function hitsPost(p,x,y,r){
 const a=x-p.x,b=y-p.y;
 if(Math.abs(a)>r+.41||Math.abs(b)>r+.41)return false;
 const u=Math.max(0,Math.abs(a*p.c-b*p.s)-.28),v=Math.max(0,Math.abs(a*p.s+b*p.c)-.28);
 return u*u+v*v<r*r
}
// One indexed mesh per building, kept independent of the disposable furniture.
export function buildStructure(plan,slab,distance,gate){
 const base=slab(plan,false),cut=slab(plan,true),cube=new T.BoxGeometry();
 const full=surface(base),upper=surface(cut),columns=plan.columns||posts(plan,distance,gate);
 const position=[],colors=[],indices=[],color=new T.Color();
 function append(g,paint,level,q,u,t,w,h,d){
  const p=g.attributes.position,start=position.length/3;
  color.setHex(paint);
  for(let i=0;i<p.count;i++){
   if(q){
    const a=u+p.getX(i)*w,b=t+p.getZ(i)*d;
    position.push(q.x+q.c*a-q.s*b,level+p.getY(i)*h,-q.y+q.s*a+q.c*b)
   }else position.push(p.getX(i),level+p.getY(i),p.getZ(i));
   colors.push(color.r,color.g,color.b)
  }
  if(g.index)for(const i of g.index.array)indices.push(start+i);
  else for(let i=0;i<p.count;i++)indices.push(start+i)
 }
 const rise=plan.rise??storey,k=rise/storey;
 for(let j=0;j<=plan.count;j++){
  const level=plan.base+j*rise;
  if(j&&j<plan.count)append(cut,0xd3cbbb,level);
  else if(!plan.eleven)append(base,0xd3cbbb,level);
  if(j===plan.count)break;
  for(const p of columns){
   append(cube,0xeeeae2,level+rise/2,p,0,0,.48,rise,.48);
   append(cube,0x595755,level+.1,p,0,0,.56,.2,.56);
   append(cube,0xcac5ba,level+rise-.5,p,0,0,.56,.22,.56)
  }
  if(plan.stairs&&j+1<plan.count)for(const s of plan.stairs){
   stairSolids((paint,u,y,z,w,h,d)=>append(cube,paint,level+y*k,s,u,z,w,h*k,d))
  }
 }
 base.dispose();cut.dispose();cube.dispose();
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(position,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingBox();
 const frame=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.61,emissive:0x302e28,side:T.DoubleSide}));
 frame.name=plan.row[0]+' · 楼板楼梯与立柱';frame.receiveShadow=true;
 return {frame,columns,supports:(x,y,floor)=>floor===1?full(x,y):upper(x,y),
  blocked:(x,y,r)=>columns.some(p=>hitsPost(p,x,y,r))}
}

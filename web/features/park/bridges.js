import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function buildFoot43Impl({foot43,contour,mesh33},){
 for(const [i,f] of foot43.entries()){
  const {xy,z,arch,L,w,b,end}=f,geo=[],idx=[],col=[],uv=[];
  const name=arch?'燕园 · 石拱人行桥':'青葵微农场 · '+['西侧','中部','东侧'][i]+'人行桥';
  function quad(a,b,c,d,tint){
   const k=geo.length/3,C=new T.Color(tint);
   for(const [x,y,h] of [a,b,c,d]){
    geo.push(x,h,-y);col.push(C.r,C.g,C.b);uv.push(x*.5,y*.5)
   }
   idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  function slab(a,b,c,d,h,H,lo,hi,top,side){
   const A=[...a,h],B=[...b,h],C=[...c,H],D=[...d,H],e=[...a,lo],g=[...b,lo],l=[...c,hi],m=[...d,hi];
   quad(A,B,C,D,top);quad(m,l,g,e,side);
   quad(e,g,B,A,side);quad(g,l,C,B,side);quad(l,m,D,C,side);quad(m,e,A,D,side)
  }
  function strip(t,T,l,r,h,H,lo,hi,top,side){
   slab(xy(t,l),xy(t,r),xy(T,r),xy(T,l),h,H,lo,hi,top,side)
  }
  const deck=t=>arch?z+.028+.95*Math.cos(Math.PI*t/(2*L))**2:z+.275;
  const intr=t=>arch?z+.535-1.12*(t/L)**2:z+.005;
  const count=arch?48:1,stone=0xc4c1b8,edge=0xaba89f;
  for(let j=0;j<count;j++){
   const t=-L+2*L*j/count,T=-L+2*L*(j+1)/count,h=deck(t),H=deck(T);
   strip(t,T,-w,w,h,H,intr(t),intr(T),arch?0xc2bfb6:0xb5b2a9,0x999993);
   if(!arch)continue;
   for(const s of [-1,1]){
    const lip=s*w;
    const band=(offset,width,rise,base,color,side=edge)=>{
     const q=lip+s*offset;
     strip(t,T,q-width/2,q+width/2,h+rise,H+rise,h+base,H+base,color,side)
    };
    band(-.082,.252,.062,-.154,stone,0xb5b3ab);
    band(-.079,.135,.22,.061,0xd3cfc4);
    band(-.079,.086,.695,.299,0xbab8b1,0xbab8b1);
    band(-.079,.135,.745,.685,0xcbc9c2);
    band(-.079,.157,.979,.865,0xd6d3cb,stone);
    const l=lip+s*.011;
    strip(t,T,l-.024,l+.024,intr(t)+.205,intr(T)+.205,intr(t),intr(T),edge,j%2?0xaaa79e:0xafaDA5)
   }
  }
  if(arch)for(let j=0;j<=8;j++){
   const t=-L+.12+j*(2*L-.24)/8,h=deck(t);
   for(const s of [-1,1]){
    const q=s*(w-.085);
    for(const [a,b,r,c]of [[.02,1.086,.105,0xc9c7be],[1.086,1.135,.126,0xdedbd3],[1.135,1.221,.086,stone]]){
     strip(t-r,t+r,q-r,q+r,h+b,h+b,h+a,h+a,c,c)
    }
   }
  }
  function path(sign,targets){
   const points=[xy(sign*L),...targets],rows=[];
   for(let k=0;k<points.length;k++){
    const [x,y]=points[k],last=k===points.length-1,half=k===0?w:arch?1.55:sign<0?2:1.12;
    let U=f.u,V=f.v;
    if(k>1){
     const [a,b]=points[k-1],[c,d]=points[Math.min(k+1,points.length-1)],D=Math.hypot(c-a,d-b);
     U=sign*(c-a)/D;V=sign*(d-b)/D
    }
    const h=k===0?deck(sign*L):!arch&&sign<0?[1.502,2.804,3.657][i]:contour(x,y)+(last?(sign<0?.123:.028):.082);
    rows.push([[x-V*half,y+U*half],[x+V*half,y-U*half],h])
   }
   for(let j=1;j<rows.length;j++){
    const [a,b,h]=rows[j-1],[d,c,H]=rows[j];
    slab(sign===1?a:b,sign===1?b:a,sign===1?c:d,sign===1?d:c,h,H,h-.41,H-.41,0xb5b2a9,0x98958e)
   }
  }
  if(arch){
   path(-1,[xy(-7.6),[555.9,627.35]]);
   path(1,[xy(8.8),xy(11.7)])
  }else{
   path(-1,[xy(-2.74)]);
   path(1,[xy(4.7),b,end])
  }
  const m=mesh33(name,geo,idx,col,uv);
  m.material.side=T.DoubleSide;m.material.roughness=.94;
  m.userData.solid33=true;m.userData.crossing={width:w*2,span:2*L};
  m.castShadow=true;m.receiveShadow=true
 }
}

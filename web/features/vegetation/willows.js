import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function willowFrame29(g,arr){
 const node=g.nodes.find(n=>n.name==='行道树 · 湖岸 · 山林.005');
 if(!node)return null;
 const a=g.meshes[node.mesh].primitives[0].attributes,p=arr(a.POSITION),c=arr(a.COLOR_0);
 const roots=[],sockets=[[],[],[]],pos=[],col=[],ix=[];
 for(let i=0;i<p.length/3;i++)if(c[4*i]===141&&(!i||c[i*4-4]!==141))roots.push(i);
 // 新导出若改变根段拓扑，保持原网格和原实例一同显示。
 if(!roots.length||roots.some((i,j)=>(roots[j+1]??p.length/3)-i!==1508))return null;
 function ringCenter(index){
  const v=new V();
  for(let i=index;i<index+8;i++){v.x+=p[3*i];v.y+=p[3*i+1];v.z+=p[3*i+2]}
  return v.multiplyScalar(.125)
 }
 const up=new V(0,1,0);
 function stem(path,steps,sides,start,end,rgb){
  const curve=new T.CatmullRomCurve3(path),axis=new V(1,0,0);
  for(let j=0;j<=steps;j++){
   const t=j/steps,v=curve.getPoint(t),tangent=curve.getTangent(t);
   if(j===0&&Math.abs(tangent.x)>.83)axis.set(0,0,1);
   axis.addScaledVector(tangent,-axis.dot(tangent)).normalize();
   const cross=new V().crossVectors(tangent,axis),r=end+(start-end)*Math.pow(1-t,1.16);
   const base=pos.length/3;
   for(let k=0;k<sides;k++){
    const angle=2*Math.PI*k/sides;
    const pt=v.clone().addScaledVector(axis,r*Math.cos(angle)).addScaledVector(cross,r*Math.sin(angle));
    pos.push(pt.x,pt.y,pt.z);col.push(...rgb,255);
    if(j){
     const i=base+k,b=base+(k+1)%sides;
     ix.push(i-sides,b-sides,i,i,b-sides,b)
    }
   }
  }
  return curve
 }
 for(const [i,first] of roots.entries()){
  const root=ringCenter(first+9),white=ringCenter(first),joint=ringCenter(first+52);
  let top=joint.y;
  for(let k=first+104;k<first+1508;k++)top=Math.max(top,p[k*3+1]);
  const height=top-root.y,rot=i*2.39996,dir=new V(Math.cos(rot),0,Math.sin(rot));
  const tip=joint.clone().addScaledVector(dir,.34);tip.y=root.y+.82*height;
  const mid=joint.clone().lerp(tip,.55).addScaledVector(dir,-.095);
  // 同一条轴线贯穿白漆段和木质段。上下交接环轻微咬合，避免白漆上沿漏光。
  stem([root,white.clone().addScaledVector(up,.015)],2,10,.257,.194,[141,158,110]);
  const trunk=stem([white.clone().addScaledVector(up,-.012),joint,mid,tip],12,10,.199,.073,[23,16,9]);
  for(let k=0;k<5;k++){
   // 由低到高错开分枝，顶端顺着主干方向自然收梢。
   const angle=rot+[1,3,2,4,0][k]*Math.PI*.4+.095*Math.sin(3.4*i+k);
   const d=new V(Math.cos(angle),0,Math.sin(angle)),side=new V(-d.z,0,d.x);
   const start=trunk.getPoint([.26,.414,.57,.72,1][k]);
   const len=(k===4?1.88:2.74)+.19*Math.cos(i*1.63+k*3);
   const rise=top-start.y-(4-k)*.185;
   const at=(r,y,s)=>start.clone().addScaledVector(d,r*len).addScaledVector(up,rise*y).addScaledVector(side,s);
   const arc=stem([start,at(.22,.5,.05),at(.59,.92,-.06),at(.83,1,.025),at(1,.93,.12)],9,6,k===4?.073:.098,.012,[25,18,9]);
   const fork=stem([arc.getPoint(4/9),at(.59,.83,-.53),at(.77,.89,-1.11),at(.79,.84,-1.42)],5,5,.048,.009,[26,19,9]);
   const nodes=[arc.getPoint(5/9),fork.getPoint(.6),arc.getPoint(7/9),fork.getPoint(1),arc.getPoint(1),arc.getPoint(3/9)];
   nodes.forEach((v,j)=>{v.rootY=root.y;sockets[(k+j)%3].push(v)});
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Uint8BufferAttribute(col,4,true));
 geo.setIndex(ix);geo.computeVertexNormals();
 return {geo,sockets,count:roots.length}
}

export function willowSprig29(variant){
 const xyz=[],color=[],ids=[];
 function put(v,rgb){
  xyz.push(v.x,v.y,v.z);color.push(...rgb,255);return xyz.length/3-1
 }
 const palettes=[[32,63,12],[46,78,15],[53,90,19],[35,75,16],[60,93,17]];
 for(let k=0;k<9;k++){
  const angle=2.39996*k+variant*1.57,dx=Math.cos(angle),dz=Math.sin(angle);
  const out=new V(dx,0,dz),side=new V(-dz,0,dx);
  const span=.24+.83*Math.sqrt(k/8),phase=k*6.617+variant;
  const length=2.45+.73*(.5+.5*Math.sin(k*3.9+variant*2.48));
  const path=t=>out.clone().multiplyScalar(span*(1-Math.exp(-7*t))+.064*t*Math.sin(t*8+phase))
   .addScaledVector(side,.11*t*Math.sin(t*5+phase)).add(new V(0,-length*t*(.32+.68*Math.sqrt(t)),0));
  const line=[],wood=[31,26,10];
  for(let j=0;j<=10;j++){
   const t=j/10,r=.0095-.007*t,v=path(t);line.push(v);
   for(let f=0;f<3;f++){
    const a=f*2*Math.PI/3;
    put(v.clone().addScaledVector(side,r*Math.cos(a)).addScaledVector(out,r*Math.sin(a)),wood)
   }
   if(j){
    const b=xyz.length/3-3;
    for(let f=0;f<3;f++){
     const q=b+f,u=b+(f+1)%3;ids.push(q-3,u-3,q,u-3,u,q)
    }
   }
  }
  for(let j=0;j<19;j++){
   const t=.062+j*.049,f=Math.floor(10*t),v=line[f].clone().lerp(line[f+1],10*t-f);
   const a=angle+j*2.72+.31*Math.sin(j+phase),hand=new V(Math.cos(a),0,Math.sin(a));
   const lateral=new V(-hand.z,0,hand.x),l=.21+.055*Math.cos(j*2.38+k),w=.026+.006*Math.sin(j*1.7+phase);
   const b=v.clone().addScaledVector(hand,l*.43);b.y-=l*.36;
   const tip=v.clone().addScaledVector(hand,l*.63);tip.y-=l;
   const hue=palettes[(k+j*3+variant)%5];
   const n=put(v,hue);
   put(b.clone().addScaledVector(lateral,w),hue);put(b.clone().addScaledVector(lateral,-w),hue);
   put(tip,hue);ids.push(n,n+1,n+2,n+2,n+1,n+3)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Uint8BufferAttribute(color,4,true));
 g.setIndex(ids);g.computeVertexNormals();return g
}

export function willowArrays29(frame,variant){
 const nodes=frame.sockets[variant],n=nodes.length,p=new Float32Array(n*3),q=new Float32Array(n*4),s=new Float32Array(n*3);
 for(const [i,v] of nodes.entries()){
  v.toArray(p,i*3);
  const angle=.5*(i*2.39996+variant*1.76);
  q[4*i+1]=Math.sin(angle);q[4*i+3]=Math.cos(angle);
  s[i*3]=s[i*3+2]=.96+.11*Math.sin(3.7*i+variant);
  s[i*3+1]=Math.min(.97+.12*Math.sin(2.73*i+variant),(v.y-v.rootY-2.12)/3.46)
 }
 return [p,q,s,n]
}

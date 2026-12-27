import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function courtMap30(type,r){
 const canvas=document.createElement('canvas');
 canvas.width=768;canvas.height=1536;
 const ctx=canvas.getContext('2d');
 const [W,L]=({basket:[15,28],half:[13,13],football:[64,98],small:[40,60],five:[20,40],tennis:[15.6,31.6],volley:[12,22],badminton:[6.4,14],pickle:[14.3,26.2]})[type];
 ctx.scale(canvas.width/W,canvas.height/L);ctx.translate(W/2,L/2);
 const ball=type==='basket'||type==='half',pitch=/football|small|five/.test(type);
 const rect=(x,y,w,l)=>ctx.strokeRect(x-w/2,y-l/2,w,l);
 const stroke=(x,y,u,v)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()};
 const arc=(x,y,r,a=0,b=2*Math.PI)=>{ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.stroke()};
 ctx.fillStyle=ball?'#347f79':pitch?'#42824a':type==='badminton'?'#3b8470':type==='volley'?'#427f84':'#3e8288';
 ctx.fillRect(-W/2,-L/2,W,L);
 ctx.strokeStyle='#f4f2df';ctx.lineWidth=pitch?.14:.073;
 if(ball){
  for(const sign of [-1,1]){
   if(type==='half'&&sign===1)continue;
   ctx.save();ctx.scale(1,-sign);
   const y=-L/2+.06,cy=y+1.58;
   ctx.fillStyle='#ba674e';ctx.fillRect(-2.45,y,4.9,5.8);
   rect(0,y+2.9,4.9,5.8);arc(0,y+5.8,1.8,0,Math.PI);
   ctx.setLineDash([.27,.24]);arc(0,y+5.8,1.8,Math.PI,Math.PI*2);ctx.setLineDash([]);
   const R=Math.min(6.75,W*.46),q=.19;
   arc(0,cy,R,q,Math.PI-q);arc(0,cy,1.25,0,Math.PI);
   for(const j of [-1,1]){
    const x=j*R*Math.cos(q);stroke(x,y,x,cy+R*Math.sin(q));
    for(const d of [1.7,2.55,3.5,4.45])stroke(2.45*j,y+d,2.64*j,y+d)
   }
   ctx.restore()
  }
  if(type==='basket'){stroke(-W/2,0,W/2,0);arc(0,0,1.8)}
  rect(0,0,W-.12,L-.12)
 }else if(pitch){
  const k=type==='football'?1:type==='small'?.63:.39;
  ctx.fillStyle='#518c50';for(let n=0;n<12;n+=2)ctx.fillRect(-W/2,-L/2+n*L/12,W,L/12);
  rect(0,0,W-.19,L-.19);stroke(-W/2,0,W/2,0);arc(0,0,9.15*k);
  ctx.fillStyle=ctx.strokeStyle;
  for(const j of [-1,1]){
   ctx.save();ctx.scale(1,j);const y=-L/2+.095;
   rect(0,y+8.25*k,40.32*k,16.5*k);rect(0,y+2.75*k,18.32*k,5.5*k);
   arc(0,y+11*k,9.15*k,.65,Math.PI-.65);arc(0,y+11*k,.15);ctx.fill();
   arc(-W/2+.095,y,k,0,Math.PI/2);arc(W/2-.095,y,k,Math.PI/2,Math.PI);ctx.restore()
  }
  arc(0,0,.16);ctx.fill()
 }else{
  const [w,l]=({tennis:[10.97,23.77],volley:[9,18],pickle:[6.1,13.41],badminton:[6.05,13.35]})[type];
  ctx.fillStyle=type==='volley'?'#bd7952':type==='badminton'?'#337462':'#336598';
  ctx.fillRect(-w/2,-l/2,w,l);rect(0,0,w,l);stroke(-w/2,0,w/2,0);
  if(type==='tennis'){rect(0,0,8.23,l);rect(0,0,8.23,12.8);stroke(0,-6.4,0,6.4)}
  else for(const j of [-1,1]){
   const k=type==='volley'?3:type==='badminton'?1.98:2.13;
   stroke(-w/2,j*k,w/2,j*k);
   if(type!=='volley')stroke(0,j*k,0,j*l/2);
   if(type==='badminton'){rect(0,0,5.18,l);stroke(-w/2,j*(l/2-.76),w/2,j*(l/2-.76))}
  }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());return map
}

export function hoopModel30(g){
 const v=g.attributes.position,p=i=>new V().fromBufferAttribute(v,i);
 function centre(i){const q=new V();for(let n=0;n<8;n++)q.add(p(i+n));return q.multiplyScalar(.125)}
 const foot=centre(0),dir=centre(88).sub(foot),turn=-Math.atan2(dir.x,dir.z);
 foot.y=centre(160).y-3.05;
 const xyz=[],rgb=[],tri=[];
 for(let i=0;i<936;i++){
  const q=p(i).sub(foot).applyAxisAngle(new V(0,1,0),turn);
  q.y=i<4?-.028:Math.max(0,q.y);xyz.push(q.x,q.y,q.z);
  const col=i<8?0x486371:i<16?0x194353:i<24?0x1c747c:i<88?0x235a66:i<96?0x9ec8d8:i<128?0xf7f3df:i<160?0xcc321f:i<168||(i-168)%64<16?0xff4b0d:0xf8f7e8;
  rgb.push(...new T.Color(col).toArray())
 }
 const ix=g.index.array;
 for(let i=0;i<ix.length;i+=3)if(ix[i]<936&&ix[i+1]<936&&ix[i+2]<936)tri.push(ix[i],ix[i+1],ix[i+2]);
 const out=new T.BufferGeometry();
 const rim=new V();for(let n=0;n<12;n++)for(let j=0;j<16;j++)rim.add(new V().fromArray(xyz,3*(168+64*n+j)));
 out.userData.rim=rim.multiplyScalar(1/192);
 out.setAttribute('position',new T.Float32BufferAttribute(xyz,3));out.setAttribute('color',new T.Float32BufferAttribute(rgb,3));out.setIndex(tri);out.computeVertexNormals();return out
}

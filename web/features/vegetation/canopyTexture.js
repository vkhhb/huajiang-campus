import * as T from '../../vendor/three.js';
export function sprayMapImpl({canopyMaps},pink,far=false){
 const cacheKey=pink?(far?'spring-far':'spring-mid'):'foliage';
 if(canopyMaps.has(cacheKey))return canopyMaps.get(cacheKey);
 const c=document.createElement('canvas'),scale=pink?(far?2:4):1;
 c.width=256*scale;c.height=288*scale;
 const ctx=c.getContext('2d');let seed=pink?87:41;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,28*scale,28*scale);
 ctx.save();ctx.scale(scale,scale);ctx.translate(0,32);
 if(pink){
  // The mid card is 0.56 m wide and the far card is 1.12 m wide. Their
  // painted blossoms are scaled with those cards so each resolves to the same
  // 10 cm physical diameter as the detailed near geometry.
  const leaf=(x,y,a,len,wid,tone)=>{
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   const g=ctx.createLinearGradient(0,-wid,len*.8,wid*.8);
   g.addColorStop(0,tone?'#35552f':'#416238');
   g.addColorStop(.55,tone?'#5d7d4d':'#729263');
   g.addColorStop(1,tone?'#a7bb97':'#b8c9a7');
   ctx.beginPath();ctx.moveTo(0,0);
   ctx.bezierCurveTo(len*.16,-wid*1.05,len*.68,-wid*1.05,len,-wid*.08);
   ctx.bezierCurveTo(len*1.04,wid*.42,len*.64,wid*.88,len*.24,wid*.56);
   ctx.bezierCurveTo(len*.12,wid*.4,.03,wid*.1,0,0);
   ctx.fillStyle=g;ctx.fill();
   ctx.strokeStyle='rgba(35,58,29,.42)';ctx.lineWidth=.48;
   ctx.beginPath();ctx.moveTo(1,0);ctx.lineTo(len*.92,-wid*.03);ctx.stroke();
   ctx.restore()
  };
  const petal=(l,j,g)=>{
   ctx.save();ctx.rotate(j*Math.PI*.4+(j%2?.045:-.035));
   ctx.beginPath();ctx.moveTo(-l*.04,0);
   ctx.bezierCurveTo(l*.16,-l*.48,l*.61,-l*.55,l*.98,-l*.12);
   ctx.bezierCurveTo(l*1.04,-l*.01,l*1.02,l*.03,l*.95,l*.13);
   ctx.bezierCurveTo(l*.65,l*.57,l*.18,l*.5,-l*.04,0);
   ctx.closePath();ctx.fillStyle=g;ctx.fill();
   ctx.strokeStyle='rgba(145,72,101,.15)';ctx.lineWidth=.36;ctx.stroke();
   ctx.save();ctx.clip();
   const fold=ctx.createLinearGradient(0,-l*.38,0,l*.38);
   fold.addColorStop(0,'rgba(113,52,85,.14)');fold.addColorStop(.54,'rgba(244,209,222,.07)');fold.addColorStop(1,'rgba(122,55,88,.12)');
   ctx.fillStyle=fold;ctx.fillRect(-l,-l,2.1*l,2*l);
   for(let v=-2;v<=2;v++){
    ctx.beginPath();ctx.moveTo(.06*l,0);ctx.quadraticCurveTo(.37*l,.035*l*v,.85*l,.12*l*v);
    ctx.strokeStyle='rgba(133,57,91,.18)';ctx.lineWidth=.32;ctx.stroke()
   }
   ctx.restore();
   ctx.strokeStyle='rgba(122,46,79,.16)';ctx.lineWidth=.36;
   ctx.beginPath();ctx.moveTo(l*.08,0);ctx.lineTo(l*.82,l*.005);ctx.stroke();
   ctx.restore()
  };
  const flower=(x,y,l)=>{
   ctx.save();ctx.translate(x,y);
   const g=ctx.createRadialGradient(0,0,l*.06,0,0,l*1.15);
   g.addColorStop(0,'#984963');
   g.addColorStop(.3,['#b45c80','#c06e90','#b6597e'][Math.floor(random()*3)]);
   g.addColorStop(.68,['#dc9dbb','#e3acc7','#e6b5cf','#dd9fbc'][Math.floor(random()*4)]);
   g.addColorStop(1,'#edc6d6');
   const tilt=random()*6.28;
   ctx.save();ctx.rotate(tilt);for(let j=0;j<5;j++)petal(l,j,g);ctx.restore();
   ctx.fillStyle='#d8c28a';ctx.beginPath();ctx.arc(0,0,l*.09,0,6.29);ctx.fill();
   ctx.restore()
  };
  if(far){
   for(let i=0;i<4;i++){
    const a=i*1.5708+random()*.45,r=45+random()*48;
    leaf(128+Math.cos(a)*r,126+Math.sin(a)*r,a+random()*1.2-.6,26+random()*14,8+random()*5,i%3===0)
   }
   for(let i=0;i<13;i++){
    const a=i*2.39996+random()*.45,r=Math.sqrt((i+.7)/13)*(88+random()*8);
    flower(128+Math.cos(a)*r+(random()-.5)*14,126+Math.sin(a)*r*.9+(random()-.5)*12,10.8+random()*2.2)
   }
  }else{
   for(let i=0;i<3;i++){
    const a=i*2.0944+random()*.5,r=43+random()*50;
    leaf(128+Math.cos(a)*r,126+Math.sin(a)*r,a+random()*1.2-.6,38+random()*16,12+random()*6,i%3===0)
   }
   for(const [x,y,l] of [[58,173,25],[133,205,23],[202,161,25],[127,127,26],[55,94,24],[194,81,25],[120,49,23]])
    flower(x+(random()-.5)*6,y+(random()-.5)*6,l+random()*2.4)
  }
 }else{
  for(let i=0;i<175;i++){
   const phi=i*2.39996,d=Math.sqrt(random())*103;
   ctx.save();ctx.translate(128+Math.cos(phi)*d,128+Math.sin(phi)*d);ctx.rotate(random()*6.28);
   const l=11+random()*11,b=157+Math.floor(random()*99);ctx.fillStyle='rgb('+b+','+b+','+b+')';
   ctx.beginPath();ctx.ellipse(0,0,l*.48,l,0,0,6.29);ctx.fill();ctx.restore()
  }
 }
 ctx.restore();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=far?4:8;canopyMaps.set(cacheKey,tex);return tex
}

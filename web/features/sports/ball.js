import * as T from '../../vendor/three.js';
export function makeBall32Impl({scene},kind){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=384;
 const g=canvas.getContext('2d');
 const basket=kind==='basket',volley=kind==='volley';
 g.fillStyle=basket?'#ea7020':'#faf6e9';g.fillRect(0,0,768,384);
 if(basket){
  g.strokeStyle='#40251f';g.lineWidth=9;
  for(const u of [0,192,384,576,768]){
   g.beginPath();g.moveTo(u,0);g.lineTo(u,384);g.stroke()
  }
  for(const amp of [-98,0,98]){
   g.beginPath();for(let x=0;x<=768;x+=3)g.lineTo(x,192+amp*(.74+.26*Math.cos(Math.PI*x/192)));
   g.stroke()
  }
 }else if(volley){
  for(let j=-4;j<11;j++){
   g.fillStyle=['#ffcd32','#faf9e9','#205aa1'][(j+6)%3];
   const curve=y=>y*.52+47*Math.sin(y*.012);
   g.beginPath();for(let y=0;y<=384;y+=4)g.lineTo(j*128+curve(y),y);
   for(let y=384;y>=0;y-=4)g.lineTo((j+1)*128+curve(y),y);
   g.closePath();g.fill()
  }
 }else{
  g.fillStyle='#182632';g.lineWidth=2;g.strokeStyle='#65737b';
  for(let j=0;j<4;j++)for(let i=-1;i<=5;i++){
   const ox=153.6*(i+.5*(j%2)),oy=48+j*96;
   g.beginPath();for(let t=0;t<5;t++){
    const a=t*Math.PI*.4-1.57;
    g.lineTo(ox+Math.cos(a)*42,oy+Math.sin(a)*32)
   }
   g.closePath();g.fill();
   for(const dx of [-76.8,76.8]){g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+dx,oy+96);g.stroke()}
  }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const radius=basket?.12:volley?.105:.11;
 const ball=new T.Mesh(new T.SphereGeometry(radius,28,18),new T.MeshStandardMaterial({map,roughness:.68}));
 ball.name={basket:'篮球',soccer:'足球',volley:'排球'}[kind];ball.castShadow=true;ball.receiveShadow=true;ball.userData.radius=radius;
 scene.add(ball);return ball
}

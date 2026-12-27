import * as T from '../../../vendor/three.js';

// One tile shared by all facade LODs. R = smoke, G = broken render,
// B = branching cracks. Multiplying by world metres keeps their size stable.
let tile;
export function scarMap(){
 if(tile)return tile;
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=1024;
 const c=canvas.getContext('2d');
 c.fillStyle='#000';c.fillRect(0,0,1024,1024);
 c.globalCompositeOperation='lighter';
 let seed=7153;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function crater(x,y,r){
  c.save();c.translate(x,y);
  c.save();c.scale(1,1.67);
  const g=c.createRadialGradient(0,-r*.31,0,0,-r*.31,r*2.85);
  g.addColorStop(0,'#ff0000');g.addColorStop(.43,'#ae0000');g.addColorStop(1,'#000000');
  c.fillStyle=g;c.fillRect(-3*r,-3.2*r,6*r,6*r);c.restore();
  for(let i=0;i<35;i++){
   const dx=(rand()-.5)*r*2,dy=(rand()-.5)*r;
   c.fillStyle='rgba(255,0,0,.12)';
   c.fillRect(dx,dy,rand()*r*.21+1,-r*(.3+rand()*2.9))
  }
  c.beginPath();
  for(let i=0;i<54;i++){
   const a=i*.11636,d=r*(.54+rand()*.54);
   c.lineTo(Math.cos(a)*d,Math.sin(a)*d)
  }
  c.closePath();c.fillStyle='#00ed00';c.fill();
  for(let j=0;j<11;j++){
   let x=0,y=0,a=j*.571+rand()*.36;
   const count=6+rand()*9;
   c.strokeStyle='#0000ff';
   for(let i=0;i<count;i++){
    c.beginPath();c.moveTo(x,y);a+=(rand()-.5)*.85;
    const d=r*(.095+rand()*.21);
    x+=Math.cos(a)*d;y+=Math.sin(a)*d;
    c.lineTo(x,y);c.lineWidth=.7+(1-i/count)*r*.077;c.stroke();
    if(rand()<.38){
     c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a+1)*d*1.6,y+Math.sin(a+1)*d*1.6);c.lineWidth=.8;c.stroke()
    }
   }
  }
  c.restore()
 }
 for(let i=0;i<16;i++){
  const x=114+i%4*251+rand()*58,y=118+Math.floor(i/4)*244+rand()*41;
  crater(x,y,12+rand()**2*43);
  for(let j=0;j<5;j++)crater(x+(rand()-.5)*190,y+(rand()-.5)*131,1.7+rand()*5)
 }
 tile=new T.CanvasTexture(canvas);tile.wrapS=tile.wrapT=T.RepeatWrapping;
 return tile
}

export const scarsGLSL=`
 if(battleWear>.5){
  vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
  vec2 uvScar=wn.y>.72?surfaceP.xz:vec2(wn.x>wn.z?surfaceP.z:surfaceP.x,surfaceP.y);
  float depthScar=wn.y>.72?0.:wn.x>wn.z?surfaceP.x:surfaceP.z;
  vec2 qScar=uvScar/27.+vec2(.073,.037)*depthScar;
  // Warp the repeat gently and break up large, flat roofs with a second scale.
  qScar+=.038*sin(qScar.yx*vec2(4.33,3.76));
  vec3 maskScar=texture2D(scarAtlas,qScar).rgb;
  float densityScar=.19+.81*smoothstep(-.85,.72,sin(qScar.x*4.3+qScar.y*1.47)+cos(qScar.y*3.5-qScar.x));
  maskScar*=mix(densityScar,.96,wn.y>.72?.04:.37);
  float grainScar=texture2D(mineralPaint,uvScar*.38).b-.5;
  float soot=clamp(maskScar.r*(wn.y>.72?.81:1.12+grainScar*1.8),0.,1.);
  float edgeScar=smoothstep(.09,.68,maskScar.g+grainScar*.39);
  float crackScar=smoothstep(.04,.6,maskScar.b);
  outgoingLight*=1.-.82*soot;
  outgoingLight=mix(outgoingLight,vec3(.24,.205,.163)*(.62+grainScar),edgeScar);
  outgoingLight*=1.-.74*crackScar;
  outgoingLight*=1.-.83*smoothstep(.73,.98,maskScar.g+grainScar*.62);
  if(IS_GLASS){
   outgoingLight=mix(outgoingLight,vec3(.006,.01,.014),smoothstep(.31,.73,soot+maskScar.g));
   outgoingLight+=vec3(.26,.31,.33)*crackScar;
  }
 }
 #include <opaque_fragment>
`;

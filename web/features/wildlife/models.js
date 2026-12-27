// In actor space, +Y is up and the beak or muzzle points along -Z.
// All animals share the existing batches. Secondary anatomy is distance limited.
const coats=[[0xe3914a,0xa55430],[0x868d90,0x454852],[0xd4ac8a,0x714735],[0x494043,0x302d32]];
export function lakeModels({birds,neck,ears,ripples,part}){
 const oval=(c,...p)=>part(birds,c,...p);
 function cat(a,t,near){
  const id=Math.abs(Math.floor(31*a.Y+7*a.X)),[coat,mark]=coats[id%4],cream=0xf6e7cf,ink=0x30282b;
  const bob=a.bob*.024+.009*Math.cos(a.walk*2)*a.stride;
  const h=.377+bob,ear=Math.pow(Math.max(0,Math.sin(3.7*t+id)),18);
  oval(coat,0,.24+bob,0,.129,.139,.277);
  oval(coat,0,.232+bob,.137,.137,.145,.146);
  oval(cream,0,.237+bob,-.181,.105,.115,.121);
  oval(coat,0,h,-.223,.145,.135,.135);
  oval(cream,0,h-.049,-.326,.078,.054,.05);
  const blink=a.react?.22:1-.94*Math.max(0,1-Math.abs((t+id)%5.1-2.4)/.15);
  for(const s of [-1,1]){
   const tilt=-s*(.29+(s>0?.34*ear:0));
   part(ears,coat,s*.089,h+.119,-.207,.065,.136,.069,0,0,tilt);
   part(ears,0xeeac97,s*.09,h+.121,-.24,.036,.089,.045,0,0,tilt);
   oval(cream,s*.032,h-.041,-.346,.048,.032,.034);
   oval(ink,s*.061,h+.009,-.34,.023,.025*blink,.012);
   if(near){
    oval(id%2?0x9cb97c:0xd9af5e,s*.061,h+.009,-.345,.019,.022*blink,.011);
    oval(ink,s*.06,h+.009,-.355,.006,.019*blink,.004);
    if(blink>.6)oval(0xfff8e8,s*.06-.005,h+.018,-.359,.004,.004,.003);
    for(let j=0;j<3;j++){
     oval(cream,s*.117,h-.044+.012*j,-.372,.068,.0017,.002,0,s*.12,s*(j-1)*.23);
     oval(mark,s*(.098+j*.002),.311+bob,.107-.078*j,.008,.043,.018,-.21,0,s*.58)
    }
    oval(mark,s*.034,h+.084,-.32,.012,.031,.006,.69,0,-s*.32);
    oval(mark,s*.109,h-.026,-.304,.026,.007,.009,0,-s*.78,s*.24)
   }
   for(const k of [-1,1]){
    const phase=a.walk+(s*k<0?Math.PI:0),f=Math.sin(phase)*a.stride;
    const z=k*.161+.065*f,up=.046*Math.max(0,Math.cos(phase))*a.stride;
    oval(coat,s*.071,.149+up*.5,(z+k*.16)*.5,.048,.124-up*.28,.054,-.29*f);
    oval(cream,s*.071,.04+up,z-.022,.05,.04,.068);
    if(near)for(let i=-1;i<=1;i++)oval(cream,s*.071+.022*i,.028+up,z-.071,.017,.023,.027)
   }
  }
  oval(0xb06c61,0,h-.019,-.381,.018,.012,.01);
  // Tangent-aligned, tapered links keep the hooked tail attached at any speed.
  let x=0,y=.264+bob,z=.195;
  for(let j=1;j<=10;j++){
   const u=j/10,X=.102*u*u*Math.sin(t*(a.react?6:2)+u*2+id);
   const Y=.264+bob+(.32+(a.react?.105:0))*u*u,Z=.195+.229*Math.sin(u*2.15);
   const dx=X-x,dy=Y-y,dz=Z-z,r=.041-.017*u;
   oval(j===10?cream:j%3?coat:mark,(x+X)*.5,(y+Y)*.5,(z+Z)*.5,r,r,Math.hypot(dx,dy,dz)*.55+r*.55,
     Math.atan2(-dy,dz),Math.atan2(dx,Math.hypot(dy,dz)),0);
   x=X;y=Y;z=Z
  }
 }
 function swan(a,t,wet,near){
  const flutter=a.react?Math.sin(Math.PI*(1-a.react/3))**2*(.66+.34*Math.cos(t*9)):0;
  const tilt=.32*a.bob+.04*Math.sin(2*t+a.phase);
  const y=.12+.593*Math.cos(tilt)-.184*Math.sin(tilt),z=-.27-.593*Math.sin(tilt)-.184*Math.cos(tilt);
  oval(0x191c24,0,.086,0,.236,.193,.457);
  oval(0x23252a,0,.127,-.257,.178,.167,.191);
  part(neck,0x1d2025,0,.12-.12*Math.cos(tilt)+.27*Math.sin(tilt),-.27+.12*Math.sin(tilt)+.27*Math.cos(tilt),1,1,1,-tilt);
  oval(0x17181d,0,y,z,.072,.074,.114);
  oval(0xd53124,0,y-.026,z-.125,.048,.039,.096,-.163);
  oval(0xffeed9,0,y-.035,z-.186,.04,.031,.012,-.163);
  if(near)oval(0x632829,0,y-.053,z-.14,.038,.01,.068,-.13);
  for(const s of [-1,1]){
   if(!wet){
    const f=s*Math.sin(a.walk)*a.stride,up=Math.max(0,s*Math.cos(a.walk))*.044*a.stride;
    oval(0x333139,s*.094,-.116+up*.5,.01+.039*f,.03,.147,.035,-.34*f);
    oval(0x37363b,s*.094,-.236+up,-.048+.074*f,.067,.023,.101);
    if(near)for(let j=-1;j<=1;j++)oval(0x25242b,s*.094+.041*j,-.234+up,-.089+.074*f,.014,.019,.081,0,-j*.35)
   }
   oval(0xc86946,s*.066,y+.012,z-.035,.01,.012,.013);
   if(near){
    oval(0x151316,s*.074,y+.012,z-.036,.005,.008,.008);
    oval(0xfffaf4,s*.079,y+.016,z-.038,.002,.003,.003);
    oval(0x632829,s*.035,y-.009,z-.147,.005,.005,.013);
    for(let i=0;i<3;i++)oval(0x292c32,s*.061,.101+.024*i,.398,.077,.038,.15,-.17-.1*i)
   }
   oval(0x34373c,s*(.143+.062*flutter),.158+.044*flutter,.043,.106,.15,.341,-.17);
   for(let k=0;k<7;k++){
    const spread=flutter*(.06+.048*k);
    oval([0x1b1d24,0x30343c,0x25292f][k%3],s*(.2-.012*k+spread),.17+.011*k+.52*spread,.07+.048*k,.059,.079,.187,-.24-k*.053,s*flutter*.47);
    if(near){
     oval(k>2&&flutter>.26?0xf2efe6:0x3a3e46,s*(.227-.007*k+spread),.185+.012*k+.52*spread,.057+.041*k,.035,.055,.125,-.44,s*flutter*.47)
    }
   }
  }
  if(wet)for(let i=0;i<3;i++){
   const u=(t*.39+i/3)%1;
   part(ripples,0xc8d8ce,0,.023,.18+.8*u,.21+.52*u,.08,.48+.42*u)
  }
 }
 return {cat,swan}
}
import {drawBeacon} from './models/beacon.js?v=670db4ed51c7';
// Named relay points are shared by the atlas, HUD, radar and 3D flags.
const sites=[
 ['北门',1.25,860],['运动区',95,652],['中央食堂',64,436],['图书馆',284,175],
 ['紫荆路',-442,267],['西区宿舍',-644,37],['十七教',305,-242],['南门',320,-790],
 ['南区宿舍',-395,-399],['相思湖',491,188],['彩虹大道',-185,80]
];
export function makeFront(ground,travel){
 const flags=sites.map(([name,x,y],i)=>({name,x,y,h:ground(x,y)??0,angle:0,id:String.fromCharCode(65+i),progress:0}));
 let taken=0;
 function target(p){
  let best,d=Infinity;
  for(const f of flags)if(f.progress<1){
   const dist=Math.hypot(f.x-p.x,f.y-p.y);
   if(dist<d){d=dist;best=f}
  }
  return {flag:best,d}
 }
 function step(run,p,units,dt,box,notify){
  const {flag,d}=target(p);
  const inside=d<=24&&Math.abs(p.h-flag.h)<3.6;
  const rivals=inside?units.filter(a=>a.hp>0&&!a.air&&Math.hypot(a.x-flag.x,a.y-flag.y)<13).length:0;
  if(inside&&taken<=run.wave){
   flag.progress=Math.min(1,flag.progress+dt/(rivals>=2?15:6));
   if(flag.progress===1){taken++;notify(flag.name+' · 据点已夺回',2400)}
  }
  for(const f of flags){
   if(Math.hypot(f.x-p.x,f.y-p.y)>165)continue;
   const c=f.progress>=1?0x25f1d2:0xff6839;
   box(f,0,2.65,0,.095,5.3,.095,0xd3dad9);
   box(f,.86,4.7,0,1.69,.94,.06,c);
   drawBeacon({base:f,t:run.t},box);
   if(f===flag&&inside)box(f,0,5.58,0,Math.max(.02,f.progress*3),.15,.14,0x73ffdf)
  }
  const done=taken>run.wave;
  const bearing=Math.atan2(flag.x-p.x,flag.y-p.y)-p.angle;
  const arrow='↑↗→↘↓↙←↖'[(Math.round(bearing*4/Math.PI)%8+8)%8];
  return {done,focus:done?null:flag,text:done?'已夺回 '+taken+'/3 · 清理本区增援':flag.id+' '+flag.name+' '+(inside?'夺回 '+Math.floor(flag.progress*100)+'%':arrow+' '+Math.ceil(d)+' m · M 部署')}
 }
 function map(sheet){
  const layer=document.createElement('div');layer.id='frontFlags';sheet.append(layer);
  for(const f of flags){
   const b=document.createElement('button');b.type='button';b.textContent=f.id;
   b.title=f.name+(f.progress===1?' · 已夺回':' · 前往争夺');b.setAttribute('aria-label',b.title);
   b.style.left=(50+f.x/24)+'%';b.style.top=(50-f.y/24)+'%';
   if(f.progress===1)b.className='secured';
   b.onclick=()=>{
    // Land on a walkable approach and face the relay, clear of the flag itself.
    for(const d of [8,5,3])for(let i=0;i<12;i++){
     const a=i*Math.PI/6,x=f.x-d*Math.sin(a),y=f.y-d*Math.cos(a);
     if(Math.abs(ground(x,y)-f.h)<1.4&&Math.abs(ground((x+f.x)/2,(y+f.y)/2)-f.h)<1)
      return travel(x,y,f)
    }
    travel(f.x,f.y)
   };
   layer.append(b)
  }
 }
 return {flags,step,map}
}
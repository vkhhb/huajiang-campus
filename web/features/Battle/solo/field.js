export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const bearing=(a,b)=>Math.atan2(b.x-a.x,b.y-a.y);
export const offset=(p,angle,d)=>({x:p.x+Math.sin(angle)*d,y:p.y+Math.cos(angle)*d});
export const pick=list=>list[Math.floor(Math.random()*list.length)];
export const stages=[
 // radius, wait, shrink, damage per second
 [176,39,32,1],[110,28,27,2],[64,22,23,3],[34,18,18,5],[14,13,15,8],[0,9,14,14]
];
const sites=[['运动区',95,652],['彩虹大道',-185,80],['图书馆',284,175],['中央食堂',64,436],['紫荆路',-442,267],['十七教',305,-242]];

// Shared navigation field. Sample the light walk mask once, then flood from
// the new safe centre each round. Local steps still use full body collision.
export function makeField(ground,walkable){
 const [name,x,y]=pick(sites);
 const size=141,step=4,mid=70,grid=new Uint8Array(size*size);
 const index=p=>Math.round((p.y-y)/step+mid)*size+Math.round((p.x-x)/step+mid);
 const point=i=>({x:x+(i%size-mid)*step,y:y+(Math.floor(i/size)-mid)*step});
 const parent=new Int32Array(grid.length),queue=new Int32Array(grid.length);
 const directions=[1,-1,size,-size];
 for(let i=0;i<grid.length;i++){
  const p=point(i);
  if(distance(p,{x,y})<=272&&walkable(p.x,p.y))grid[i]=1
 }
 function route(target){
  parent.fill(-1);
  const root=index(target);
  queue[0]=parent[root]=root;
  let n=1;
  for(let j=0;j<n;j++){
   const k=queue[j];
   for(const d of directions){
    const next=k+d;
    if(parent[next]>=0||!grid[next])continue;
    const a=point(k),b=point(next);
    if(!walkable((a.x+b.x)/2,(a.y+b.y)/2))continue;
    parent[next]=k;queue[n++]=next
   }
  }
 }
 function waypoint(p){
  let i=index(p);
  if(parent[i]<0||parent[i]==null)return null;
  for(let n=0;n<3;n++){
   const j=parent[i];
   if(n&&parent[j]-j!==j-i)break;
   i=j
  }
  return point(i)
 }
 function valid(p){
  const h=ground(p.x,p.y);
  return Number.isFinite(h)?{...p,h,angle:0}:null
 }
 function nearby(p,max=60){
  for(let n=0;n<420;n++){
   const a=offset(p,n*2.4,max*n/420);
   const b=valid(a);
   if(b)return b
  }
 }
 const center=nearby({x,y})||valid({x,y});
 route(center);
 function sample(c,r,minimum=0){
  for(let n=0;n<110;n++){
   const p=offset(c,Math.random()*Math.PI*2,Math.sqrt(minimum**2+Math.random()*(r*r-minimum**2)));
   if(parent[index(p)]<0&&n<85)continue;
   const b=valid(p);
   if(b)return b
  }
  return nearby(c)||{...center}
 }
 function sight(a,b){
  const count=Math.ceil(distance(a,b)/.78);
  for(let k=1;k<count;k++)if(!walkable(a.x+(b.x-a.x)*k/count,a.y+(b.y-a.y)*k/count))return false;
  return true
 }
 return {name,center,sample,nearby,route,waypoint,sight}
}

export function makeZone(field){
 const current={...field.center,r:250};
 let from={...current},index=0,next,elapsed=0;
 function plan(){
  const r=stages[index][0];
  const p=field.sample(from,(from.r-r)*.87);
  next={...(distance(p,from)<=from.r-r?p:from),r};
  field.route(next)
 }
 plan();
 return {
  current,get next(){return next},get index(){return index},
  get damage(){return stages[index][3]},
  get moving(){return elapsed>=stages[index][1]},
  get seconds(){const [,wait,duration]=stages[index];return Math.max(0,Math.ceil(wait+(elapsed>=wait?duration:0)-elapsed))},
  step(dt){
   elapsed+=dt;
   const [,wait,duration]=stages[index];
   if(elapsed<wait)return;
   const t=Math.min(1,(elapsed-wait)/duration);
   for(const key of ['x','y','r'])current[key]=from[key]+(next[key]-from[key])*t;
   if(t===1&&index<stages.length-1){
    index++;elapsed=0;from={...current};plan();return true
   }
  }
 }
}

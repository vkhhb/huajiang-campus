import {axes} from './axes.js?v=7ed1fd001e47';
export const storey=3.95;
const N=12,run=.28,D=N*run,rise=storey/(2*N),W=1.86;
export function installAxes(db,site){
 for(const row of db){
  const id=row[8],pair=axes[id];if(!pair||site.halls[id])continue;
  const [[x,y],[X,Y]]=pair,a=Math.atan2(X-x,Y-y),dx=Math.sin(a)*2,dy=Math.cos(a)*2;
  site.halls[id]=[[x+dx,y+dy],[X-dx,Y-dy]];
  site.doors[id]=[[x,y,a+Math.PI],[X,Y,a]]
 }
}

// The same dimensioned tread index drives the solid top, stair collision and landing transfer.
export function stairAt(hall,x,y){
 for(const s of hall.stairs||[]){
  const X=x-s.x,Y=y-s.y,u=X*s.c-Y*s.s,t=X*s.s+Y*s.c;
  if(t>=-.69&&t<=D+1.68&&Math.abs(u)<=W+.02)return {s,u,t}
 }
}
export function canStep(hall,x,y,camera=false){
 const at=stairAt(hall,x,y);
 if(!at)return;
 const {s,u,t}=at;
 if(t<-.39)return true;
 if(Math.abs(u)>W-.2||t>D+1.39)return false;
 if(camera)return true;
 if(t<D+.32&&t>-.26&&Math.abs(u)<.32)return false;
 if(t>-.24&&(u<0?hall.floor===hall.row[7]:hall.floor===1)&&!hall.track)return false;
 if(t<=1e-6)return true;
 const track=hall.track;
 if(!track||track.s!==s)return u<0?hall.floor<hall.row[7]:hall.floor>1;
 return t>D||track.side===Math.sign(u)
}
export function stepFloor(hall,x,y,transfer){
 const at=stairAt(hall,x,y);
 if(!at||at.t<=1e-6){
  const q=hall.track;hall.track=null;
  if(q&&q.side===q.delta){const height=hall.level+q.delta*(hall.rise??storey);transfer(q.delta);return height}
  return hall.level
 }
 const {s,u,t}=at;
 const q=hall.track??={s,side:Math.sign(u),delta:u<0?1:-1};
 if(t>D+.19&&Math.abs(u)>.16)q.side=Math.sign(u);
 const n=Math.min(N,Math.ceil((t-1e-7)/run));
 const returning=q.side===q.delta;

 return hall.level+q.delta*(returning?2*N-n:n)*(hall.rise??storey)/(2*N)
}
export function stairSites(outline,count,floor){
 // Ignore the short entrance extensions on the ground floor.
 const sides=[];
 for(let j=floor===1?1:0;j<count-(floor===1?2:1);j++){
  const [x,y]=outline[j],[X,Y]=outline[j+1],len=Math.hypot(X-x,Y-y);
  if(len>6.4)sides.push({j,x,y,len,c:(X-x)/len,s:(y-Y)/len})
 }
 const a=sides[0],b=sides.at(-1);
 if(!a)return [];
 return [a,b].map((e,i)=>{
  const inset=Math.min(e.len*(a===b?.24:.5),4.65),at=i?e.len-inset:inset;
  return {...e,at,x:e.x+e.c*at,y:e.y-e.s*at,number:i+1}
 })
}

// t measures distance into the stairwell. Use the same slope for the
// handrail and the top of each post, with a flat return at each landing.
function flightRails(tube,base){
 const steel=0xa3a8aa,post=0x68757b,grip=0x62696a,half=storey/2;
 const edge=.09,end=D-edge;
 for(const s of [-1,1]){
  const x=s*edge,wall=s*(W-.104);
  const start=base+.975+(s<0?0:storey);
  const z=t=>start-s*half*(t-edge)/(end-edge);
  for(const u of [x,wall])tube(grip,.038,[u,z(edge),-edge],[u,z(end),-end]);
  tube(post,.017,[x,z(edge)-.71,-edge],[x,z(end)-.71,-end]);
  for(let i=0;i<N;i++){
   const floor=base+rise*(s<0?i+1:2*N-1-i),strong=i===0||i===N-1||i%4===0;
   for(const fraction of [.25,.75]){
    const t=Math.max(edge,Math.min(end,(i+fraction)*run));
    const pillar=strong&&fraction===(i===N-1?.75:.25);
    tube(pillar?post:steel,pillar?.026:.013,[x,floor,-t],[x,z(t),-t]);
    if(pillar)tube(post,.041,[x,floor,-t],[x,floor+.045,-t])
   }
   if(strong){
    const t=(i+.5)*run,h=z(t);
    tube(post,.018,[wall,h,-t],[wall,h-.105,-t]);
    tube(post,.018,[wall,h-.105,-t],[s*W,h-.105,-t])
   }
  }
  for(const t of [edge,end])tube(grip,.038,[wall,z(t),-t],[s*W,z(t),-t])
 }
}
function turnRail(tube,height,platform){
 const radius=.09,t=platform?D-radius:radius;
 for(let i=0;i<8;i++){
  const at=j=>[-radius*Math.cos(j*Math.PI/8),height+.975,-t+(platform?-1:1)*radius*Math.sin(j*Math.PI/8)];
  tube(0x62696a,.038,at(i),at(i+1))
 }
}
// Shared solid steps for permanent school structures and streamed dorms.
export function stairSolids(box,base=0){
 const stone=0xc0b9ae;
 box(stone,0,base+storey/2-.1,-D-.84,W*2,.2,1.68);
 for(const sign of [-1,1])for(let i=0;i<N;i++){
  const h=base+rise*(sign<0?i+1:2*N-1-i);
  box(stone,sign*W/2,h-.155,-(i+.5)*run,W-.018,.31,run+.001)
 }
}
export function makeStair(s,level,floor,total,origin,box,label,tube,stacked=false){
 const paint=0xf2f1e9,tile=0xdadbd5;
 origin(s.x,s.y,Math.atan2(s.s,s.c),level);
 const lo=!stacked&&floor>1?-storey:0,hi=!stacked&&floor<total?storey:0;
 for(let base=lo;base<=hi+.1;base+=storey){
  for(const sign of [-1,1]){
   box(paint,sign*(W+.085),base+1.975,-2.60,.17,storey,5.20);
   box(tile,sign*W,base+.68,-2.56,.027,1.36,5.11)
  }
  box(paint,0,base+1.975,-5.11,4.06,storey,.18);
  box(tile,0,base+.68,-5,3.73,1.36,.04);
  if(base!==0)box(tile,0,base-.1,1.93,3.74,.2,3.86);
  if(stacked?floor>=total:base>=hi)break;
  if(!stacked)stairSolids(box,base);
  box(0x427365,0,base+storey/2+1.49,-4.99,.9,1.19,.035);
  label('小心台阶',0,base+storey/2+1.5,-4.955,.74,.18,'#fffef1');
  for(const sign of [-1,1]){
   for(let i=0;i<N;i++){
    const h=base+rise*(sign<0?i+1:2*N-1-i),z=-(i+.5)*run;
    box(0x655e58,sign*W/2,h-.002,z-sign*.105,W-.065,.009,.027)
   }
  }
  flightRails(tube,base);
  turnRail(tube,base+storey/2,true)
 }
 if(floor>1&&floor<total)turnRail(tube,0,false);
 if(!stacked)box(paint,0,hi+3.67,-2.5,3.75,.22,5.1);
 box(paint,0,3.39,-.102,3.76,1.125,.205);
 box(0x215955,0,3.08,.016,3.66,.39,.065);
 label((floor<total?'↑ 上楼':'顶层')+'     '+floor+'F     '+(floor>1?'↓ 下楼':'一层'),0,3.08,.055,3.16,.245,'#ffffff');
 if(floor===1||floor===total){
  const sign=floor===1?1:-1;
  box(tile,sign*.93,1.415,-.065,1.83,2.83,.13)
 }
}

export function gallery(len,box,tube){
 const steel=0x69737a,paint=0xf3f1e8;
 tube(0x949fa5,.039,[-len/2,1.14,0],[len/2,1.14,0]);
 tube(steel,.024,[-len/2,.13,0],[len/2,.13,0]);
 box(0xc2beb7,0,.054,0,len,.108,.19);
 const n=Math.ceil(len/.145);
 for(let i=0;i<=n;i++){
  const u=len*(i/n-.5),pillar=i%9===0||i===n;
  tube(pillar?steel:0x92989b,pillar?.025:.012,[u,.112,0],[u,1.14,0]);
  if(pillar)tube(steel,.041,[u,.108,0],[u,.152,0])
 }
 box(steel,0,2.64,.435,len,.042,.044);
 const bays=Math.ceil(len/4.8);
 for(let i=0;i<bays;i++){
  const x=len*(i/bays-.5);
  box(paint,x,1.8,0,.282,3.6,.37);
  box(steel,x,2.65,.23,.048,.048,.49);
  if(i%3===1)continue;
  for(let j=0;j<3;j++){
   const u=x+.75+j*.75;
   if(u>x+len/bays-.4)continue;
   const color=[0x3f4955,0x64aeb6,0xeae8dc,0x885352,0x424967][(i+j)%5];
   box(steel,u,2.57,.435,.024,.15,.024);
   for(const sign of [-1,1]){
    box(steel,u+.127*sign,2.46,.435,.29,.02,.02,0,0,-sign*.39);
    box(color,u+.283*sign,2.22,.435,.161,.317,.105,0,0,sign*.32)
   }
   box(color,u,2.04,.435,.447,.72,.117)
  }
 }
}

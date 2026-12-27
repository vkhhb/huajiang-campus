// Local coordinates of the original five-storey shells in eleven15.py.
// The two side wings share a mirrored footprint. The outside galleries and
// detached pavilions are separate slabs, never part of these stair cutouts.
const k=Math.hypot(8.5,18.8),c=18.8/k,s=8.5/k;
const main=[[574,373],[748,373],[726,551],[752,551],[752,634],[704,634],[704,698],[745,698],[745,991],[735,991],[735,1109],[575,1109],[575,991],[565,991],[565,698],[615,698],[615,589],[584,589],[584,470]];
const side=[[175,248],[291,278],[301,326],[296,326],[310,470],[382,470],[393,693],[203,708]];
export const lobby=2.6132;
export const pitch11=3.63;
export const mainWing=/^第十一教学楼[ABC]$/;
export const annex=/^十一教 [AC] · (转角|临街)独栋$/;
export const gallery=/^十一教 · [AC]翼[横短弧]廊 1层$/;
export function wingPlan(row,site,fromSite){
 const wing=row[0].at(-1),central=wing==='B',mirror=wing==='A'?-1:1;
 const at=(u,v)=>[210.85-s*mirror*(u-655)*.114+c*(v-1109)*.109,
                  31.4+c*mirror*(u-655)*.114+s*(v-1109)*.109];
 const axis=v=>at(central?655:227+(v-300)*.055,v);
 const path=central?[axis(407),axis(1073)]:[axis(300),axis(665)];
 const [[x,y],[X,Y]]=path,angle=Math.atan2(y-Y,X-x);
 const bay=(v,sign)=>{
  const a=angle+(sign<0?Math.PI:0),[x,y]=fromSite(...axis(v),a,0,1.97);
  return {a,x,y,c:Math.cos(a),s:Math.sin(a),at:(u,t)=>fromSite(x,y,a,u,t)}
 };
 const stairs=central?[bay(462,1),bay(890,-1)]:[bay(373,mirror),bay(630,mirror)];
 stairs.forEach((q,i)=>q.number=i+1);
 const rooms=[],columns=[];
 function room(v,sign,width,depth,empty=true){
  const a=angle+(sign<0?Math.PI:0),[x,y]=axis(v);
  const half=width/2;
  rooms.push({x,y,a,half,depth,empty,c:Math.cos(a),s:Math.sin(a),at:(u,t)=>fromSite(x,y,a,u,t)})
 }
 // Merge neighbouring bays while keeping the cross aisles to the galleries.
 if(central){
  room(450,-1,14.6,7.36,false);
  room(843,1,19,9.31,false);
  for(const sign of [-1,1])room(1040,sign,14.5,8.52)
 }else{
  room(466,mirror,14.5,7.28,false);
  room(480,-mirror,18,4.87)
 }
 for(const room of rooms){
  for(const u of [-room.half+.17,room.half-.17]){
   const [x,y]=room.at(u,1.76);
   columns.push({x,y,c:room.c,s:room.s})
  }
 }
 const rings=[(central?main:side).map(q=>at(...q))];
 return {row,path,rings,doors:site.doors[row[8]],stairs,rooms,columns,angle,base:lobby,rise:pitch11,
         count:row[7],eleven:true,slabDepth:.24,levels:[]}
}

// Replace just the four intermediate concrete decks. Keep the original base,
// roof, lintels, glazing and exterior masonry, including coplanar window trim.
export function openFloors(geometry){
 const {position:p,color}=geometry.attributes,ix=geometry.index.array,keep=[];
 for(let i=0;i<ix.length;i+=3){
  const a=ix[i],b=ix[i+1],d=ix[i+2],offset=a*color.itemSize;
  if(color.array[offset]===61&&color.array[offset+1]===59&&color.array[offset+2]===51){
   const j=Math.round((p.getY(a)-lobby)/pitch11),top=lobby+j*pitch11;
   const inside=v=>p.getY(v)<=top+.002&&p.getY(v)>=top-.242;
   if(j>=1&&j<=4&&inside(a)&&inside(b)&&inside(d))continue
  }
  keep.push(a,b,d)
 }
 geometry.setIndex(keep)
}

// A person can approach a stair only through its open front. The enclosing
// walls also block movement around the sides and behind the half landing.
export function partitionClear(h,x,y,r){
 for(const q of h.stairs){
  const dx=x-q.x,dy=y-q.y,u=Math.abs(dx*q.c-dy*q.s),t=dx*q.s+dy*q.c;
  if(t< -r||t>5.2+r||u>2.03+r)continue;
  if(u>1.86-r||t>5.02-r)return false;
  if(!h.track&&t>-.08-r&&((h.floor===1&&dx*q.c-dy*q.s> -r)||(h.floor===h.count&&dx*q.c-dy*q.s<r)))return false
 }
 return true
}

export function aisle(h,level,origin,box){
 const trim=0x647982,ceiling=pitch11-.24;
 const [[x,y],[X,Y]]=h.path,L=Math.hypot(X-x,Y-y);
 origin(x,y,h.angle,level);
 for(const side of [-1,1]){
  box(trim,L/2,.003,side*1.62,L,.006,.12);
  box(0xe1dbcb,L/2,.003,side*1.48,L,.006,.055)
 }
 for(let u=1;u<L;u+=4.2){
  box(trim,u,ceiling-.045,0,.48,.09,1.58);
  box(0xfffce8,u,ceiling-.098,0,.42,.024,1.50)
 }
}

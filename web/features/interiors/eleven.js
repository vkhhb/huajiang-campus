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
 function room(v,sign,depth,empty=true){
  const a=angle+(sign<0?Math.PI:0),[x,y]=axis(v);
  rooms.push({x,y,a,depth,empty,c:Math.cos(a),s:Math.sin(a),at:(u,t)=>fromSite(x,y,a,u,t)})
 }
 // Leave cross aisles to the actual openings of the transverse galleries.
 if(central){
  for(const v of [585,822,902,1020])room(v,1,7.4,v!==822);
  for(const v of [444,572,805,1022])room(v,-1,v===572?4:7.35,v!==444);
 }else{
  room(440,mirror,6.55,false);room(515,mirror,6.55);
  for(const v of [376,474,576])room(v,-mirror,4.65)
 }
 for(const room of rooms){
  const [x,y]=room.at(-3.42,1.76);
  columns.push({x,y,c:room.c,s:room.s})
 }
 const rings=[(central?main:side).map(q=>at(...q))];
 const exit=central?[...at(655,1134),Math.atan2(c,s),row[0]+'正门']:
  [...at(285,717),Math.atan2(c,s),row[0]+'连廊'];
 return {row,path,rings,exit,doors:site.doors[row[8]],stairs,rooms,columns,angle,base:lobby,rise:pitch11,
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
 for(const q of h.rooms){
  const dx=x-q.x,dy=y-q.y,u=Math.abs(dx*q.c-dy*q.s),v=dx*q.s+dy*q.c;
  if(v<1.9-r||v>q.depth+.07+r||u>3.65+r)continue;
  if(u>3.51-r||v>=q.depth-.07-r||v<=2.04+r&&u>.96-r)return false;
  if(!q.empty&&r>.2&&u>.62)for(let d=3.37;d<q.depth-1.1;d+=1.34)if(v>d-.83&&v<d+.54)return false
 }
 return true
}

// One continuous 3.94 m central aisle. Each front partition has a real
// 1.92 m opening. Empty rooms retain their board, lights and room number.
export function furnish(h,floor,level,origin,box,label){
 const ivory=0xf3f0e6,blue=0x20556b,trim=0x647982,wood=0x985f3d,ceiling=pitch11-.24;
 for(const [i,q] of h.rooms.entries()){
  origin(q.x,q.y,q.a,level);
  const depth=q.depth,mid=-(depth+1.97)/2;
  for(const side of [-1,1]){
   box(ivory,side*3.58,ceiling/2,mid,.14,ceiling,depth-1.97);
   const x=side*2.27;
   box(ivory,x,.64,-1.97,2.62,1.28,.14);
   box(0xb7ccc9,x,.55,-1.886,2.62,1.1,.03);
   box(blue,x,1.13,-1.876,2.62,.05,.04);
   box(trim,x,.07,-1.87,2.62,.14,.045);
   box(ivory,x,2.96,-1.97,2.62,.86,.14);
   for(const edge of [-1,1]){
    box(ivory,x+edge*1.1,1.905,-1.97,.42,1.25,.14);
    box(trim,x+edge*.48,1.905,-1.97,.04,1.25,.14)
   }
   for(const y of [1.28,2.53])box(trim,x,y,-1.97,1.8,.07,.16);
   box(wood,side*.975,1.26,-1.97,.072,2.52,.19);
   box(trim,side*1.85,ceiling-.04,mid,1.82,.08,.38);
   box(0xfffbe9,side*1.85,ceiling-.09,mid,1.75,.03,.32)
  }
  box(ivory,0,2.95,-1.97,1.92,.88,.14);
  box(wood,0,2.5,-1.97,2,.085,.19);
  box(blue,0,2.87,-1.867,1.72,.42,.065);
  label(String(floor*100+i+1)+(q.empty?'  空教室':'  教室'),0,2.87,-1.829,1.49,.30,'#ffffff');
  box(ivory,0,ceiling/2,-depth,7.28,ceiling,.14);
  box(0x274e47,0,1.73,-depth+.09,4.62,1.42,.05);
  box(0xb99368,0,1,-depth+.155,4.8,.07,.18);
  if(q.empty)continue;
  for(const side of [-1,1])for(let d=3.37;d<depth-1.1;d+=1.34){
   const u=side*1.91;
   box(0xc69663,u,.745,-d,2.03,.092,.57);
   box(wood,u,.43,-d+.46,1.86,.085,.27);
   for(const a of [-.84,.84]){
    box(trim,u+a,.35,-d,.072,.7,.48);
    box(trim,u+a,.2,-d+.46,.06,.4,.19)
   }
  }
 }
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

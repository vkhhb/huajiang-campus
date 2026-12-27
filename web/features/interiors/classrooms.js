// Each bay replaces at least two of the old 6.5 m door modules. Try
// both sides of the aisle before shortening the depth near a facade.
export function planRooms(runs,fromSite,fits){
 const rooms=[];
 for(const run of runs){
  const start=rooms.length;
  for(let n=Math.floor((run.len-2)/15);n>0&&rooms.length===start;n--){
   const width=(run.len-2)/n;
   for(let i=0;i<n;i++){
    const mid=1+(i+.5)*width,half=Math.min(8.5,(width-.5)/2);
    const sides=rooms.length%2?[run.a+Math.PI,run.a]:[run.a,run.a+Math.PI];
    choose:for(const span of [half,7.2])for(let depth=9.5;depth>=6;depth-=.5){
     for(const a of sides)for(const k of [0,1,-1]){
      const d=mid+k*(width/2-span-.16);
      const [x,y]=fromSite(run.x,run.y,run.a,d,0),at=(u,t)=>fromSite(x,y,a,u,t);
      if(!fits((u,v)=>at(u,1.97+v),span+.16,depth-1.82))continue;
      rooms.push({x,y,a,c:Math.cos(a),s:Math.sin(a),at,depth,half:span,empty:rooms.length%2===1});
      break choose
     }
    }
   }
  }
 }
 return rooms
}

// Test the same walls, central doorway and desk banks as the visible room.
// Undefined leaves the decision to the surrounding corridor or landing.
export function roomSpace(rooms,x,y,r){
 for(const q of rooms){
  const dx=x-q.x,dy=y-q.y,u=Math.abs(dx*q.c-dy*q.s),v=dx*q.s+dy*q.c;
  if(v<1.40||v>q.depth+.07+r||u>q.half+.07+r)continue;
  if(u>q.half-.07-r||v>=q.depth-.07-r||v<=2.04+r&&u>.96-r)return false;
  if(!q.empty&&r>.2&&u>.62&&u<6.36){
   for(let d=3.37;d<q.depth-1.1;d+=1.34)if(v>d-.83&&v<d+.54)return false
  }
  return true
 }
}
export function furnishRooms(h,floor,level,ceiling,origin,box,label){
 const ivory=0xf3f0e6,blue=0x20556b,trim=0x647982,wood=0x985f3d;
 for(const [i,q] of h.rooms.entries()){
  origin(q.x,q.y,q.a,level);
  const {depth,half}=q,mid=-(depth+1.97)/2,wall=half-.96;
  for(const side of [-1,1]){
   box(ivory,side*half,ceiling/2,mid,.14,ceiling,depth-1.97);
   const x=side*(half+.96)/2;
   box(ivory,x,.64,-1.97,wall,1.28,.14);
   box(0xb7ccc9,x,.55,-1.886,wall,1.1,.03);
   box(blue,x,1.13,-1.876,wall,.05,.04);
   box(trim,x,.07,-1.87,wall,.14,.045);
   box(ivory,x,(ceiling+2.53)/2,-1.97,wall,ceiling-2.53,.14);
   const windows=Math.round(wall/2.8),unit=wall/windows;
   for(let j=0;j<windows;j++){
    const u=side*(.96+(j+.5)*unit);
    for(const edge of [-1,1]){
     box(ivory,u+edge*(unit/2-.16),1.905,-1.97,.32,1.25,.14);
     box(trim,u+edge*.41,1.905,-1.97,.045,1.25,.14)
    }
    for(const y of [1.28,2.53])box(trim,u,y,-1.97,unit-.64,.07,.18)
   }
   box(wood,side*.975,1.26,-1.97,.072,2.52,.19);
   for(const u of [.26,.73])for(const d of depth>6?[.27,.73]:[.5]){
    const z=-1.97-d*(depth-1.97);
    box(trim,side*half*u,ceiling-.04,z,1.82,.08,.38);
    box(0xfffbe9,side*half*u,ceiling-.09,z,1.75,.03,.32)
   }
  }
  box(ivory,0,(ceiling+2.51)/2,-1.97,1.92,ceiling-2.51,.14);
  box(wood,0,2.5,-1.97,2,.085,.19);
  box(blue,0,2.87,-1.867,1.86,.42,.065);
  label(String(floor*100+i+1)+(q.empty?'  空教室':'  大教室'),0,2.87,-1.829,1.6,.30,'#ffffff');
  box(ivory,0,ceiling/2,-depth,half*2+.14,ceiling,.14);
  box(trim,0,1.73,-depth+.09,7.04,1.56,.06);
  for(const u of [-1.72,1.72])box(0x274e47,u,1.73,-depth+.135,3.39,1.45,.045);
  box(0xb99368,0,.97,-depth+.17,7.06,.07,.18);
  for(let u=1;u<half-.1;u+=1.1)for(const side of [-1,1])
   box(0xbab6ae,side*u,.002,mid,.012,.004,depth-2.1);
  if(q.empty)continue;
  for(const side of [-1,1])for(let d=3.37;d<depth-1.1;d+=1.34){
   for(const offset of [2.04,4.83]){
    const u=side*offset;
    box(0xc69663,u,.745,-d,2.38,.092,.57);
    box(wood,u,.43,-d+.46,2.24,.085,.27);
    for(const a of [-.99,.99]){
     box(trim,u+a,.35,-d,.072,.7,.48);
     box(trim,u+a,.2,-d+.46,.06,.4,.19)
    }
   }
  }
 }
}

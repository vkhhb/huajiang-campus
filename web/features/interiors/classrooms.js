function overlapsRoom(q,r){
 const a=(q.depth+1.97)/2,b=(r.depth+1.97)/2;
 const [x,y]=q.at(0,a),[X,Y]=r.at(0,b);
 const c=Math.abs(q.c*r.c+q.s*r.s),s=Math.abs(q.s*r.c-q.c*r.s);
 const across=(p,w,d,W,D)=>Math.abs((X-x)*p.c-(Y-y)*p.s)<w+W*c+D*s+.15&&
  Math.abs((X-x)*p.s+(Y-y)*p.c)<d+W*s+D*c+.15;
 return across(q,q.half,q.depth-a,r.half,r.depth-b)&&across(r,r.half,r.depth-b,q.half,q.depth-a)
}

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
      const room={x,y,a,c:Math.cos(a),s:Math.sin(a),at,depth,half:span,empty:rooms.length%2===1};
     if(rooms.some(other=>overlapsRoom(room,other)))continue;
     rooms.push(room);
      break choose
     }
    }
   }
  }
 }
 return rooms
}

// Work in (u,v): along the corridor and out toward the facade. Pick the
// exterior segment covering most of this room, also on bent/stepped wings.
export function teachingLayout(q,rings){
 const {depth,half}=q,deep=depth-1.97,mid=depth-deep/2;
 const edges=[],reach=[depth,depth];
 for(const ring of rings){
  let last=ring.at(-1);
  for(const pt of ring){
   const a=(last[0]-q.x)*q.c-(last[1]-q.y)*q.s,b=(pt[0]-q.x)*q.c-(pt[1]-q.y)*q.s;
   const v=(last[0]-q.x)*q.s+(last[1]-q.y)*q.c;
   if(Math.abs(b-a)>.001)edges.push({a,b,v,slope:((pt[0]-last[0])*q.s+(pt[1]-last[1])*q.c)/(b-a),hits:0});
   last=pt
  }
 }
 for(let j=-24;j<=24;j++){
  const u=(half-windowBay.jamb)*j/24;
  let distance=Infinity,wall;
  for(const e of edges){
   if((e.a<u)===(e.b<u))continue;
   const d=e.v+e.slope*(u-e.a);
   if(d>depth-.35&&d<distance){wall=e;distance=d}
  }
  if(!wall)continue;
  wall.hits++;
  const i=+(u>0);
  reach[i]=Math.max(distance,reach[i])
 }
 const face=edges.sort((a,b)=>b.hits-a.hits)[0];
 const angle=Math.atan(face?.slope??0),c=Math.cos(angle),s=Math.sin(angle),skew=Math.abs(s);
 // In room coordinates (c,s) runs along the outside wall. The writing
 // surface, lectern and desk long edges all use its normal (-s,c).
 const span=Math.min(4.94,deep-.48-1.6*skew);
 const board={u:-half+.28+span*skew/2,v:mid-s*.8,span};
 const podium={u:board.u+1.54*c,v:board.v+1.54*s,span:Math.min(1.8,span-.28)};
 const desks=[],furniture=[{...board,width:.29},{...podium,width:.78}];
 if(!q.empty){
  const paired=deep>=5.2,bank=paired?Math.min(2.38,(deep-2.95)/2):Math.min(2.42,deep-2.02);
  const offset=paired?.61+bank/2:0;
  const extent=.54*c+(offset+bank/2)*skew;
  const step=c>.69?1.35/c:2*extent+.25;
  for(const side of [-1,1])for(let d=1+extent;d+extent<half-.42;d+=step){
   const u=side*d;
   if((u-podium.u)*c+(mid-podium.v)*s<1.8)continue;
   for(const across of paired?[-offset,offset]:[0]){
    const desk={u:u-across*s,v:mid+across*c,span:bank,width:1.05};
    desks.push(desk);furniture.push(desk)
   }
  }
 }
 return {angle,c,s,board,podium,furniture,desks,reach}
}

function teachingEnd(q,box){
 const {angle,c,s,board,podium,desks}=q.layout;
 const metal=0x566a70,wood=0x925434,oak=0xc68f58;
 // Local +X faces the seats, local -Z runs along the blackboard.
 function place(o,color,x,y,z,w,h,d){
  box(color,o.u+c*x+s*z,y,-o.v-s*x+c*z,w,h,d,0,angle)
 }
 const w=board.span;
 place(board,metal,0,1.77,0,.103,1.62,w);
 for(const side of [-1,1]){
  place(board,0x20534b,.063,1.77,side*w*.242,.036,1.49,w*.473);
  place(board,metal,0,.49,side*(w/2-.15),.072,.98,.085);
  place(board,metal,0,.033,side*(w/2-.15),.32,.066,.21)
 }
 place(board,oak,.093,.982,0,.16,.062,w);
 place(board,0xf5f1db,.136,1.032,-.31,.043,.038,.16);
 place(board,0x487c91,.14,1.056,-.07,.061,.076,.185);
 const L=podium.span;
 place(podium,0x46494b,0,.074,0,.69,.148,L-.09);
 place(podium,wood,0,.544,0,.63,.86,L-.13);
 place(podium,0xb27848,.326,.561,0,.026,.68,L-.26);
 place(podium,0x245a5b,.35,.638,0,.034,.276,.52);
 place(podium,0xe4cd92,.373,.641,0,.016,.092,.29);
 place(podium,oak,0,1.018,0,.78,.105,L);
 place(podium,0x6b3929,.35,1.097,0,.043,.066,L);
 place(podium,0xefe9cf,-.065,1.082,-.085,.305,.021,.43);
 place(podium,metal,.17,1.183,L*.31,.018,.23,.018);
 place(podium,0x363f44,.132,1.298,L*.31,.108,.042,.044);
 for(const d of desks){
  place(d,0xc69663,-.23,.745,0,.57,.092,d.span);
  place(d,wood,.33,.43,0,.3,.085,d.span-.12);
  for(const side of [-1,1]){
   const z=side*(d.span/2-.16);
   place(d,metal,-.23,.35,z,.48,.7,.072);
   place(d,metal,.33,.2,z,.19,.4,.06)
  }
 }
}

// Test the same walls, central doorway and desk banks as the visible room.
// Undefined leaves the decision to the surrounding corridor or landing.
export function roomSpace(rooms,x,y,r){
 for(const q of rooms){
  const dx=x-q.x,dy=y-q.y,signed=dx*q.c-dy*q.s,u=Math.abs(signed),v=dx*q.s+dy*q.c;
  if(v<1.40||v>q.depth+.07+r||u>q.half+.07+r)continue;
  if(u>q.half-.07-r||v>=q.depth-.07-r||v<=2.04+r&&u>.96-r)return false;
  const {c,s,furniture}=q.layout;
  for(const f of furniture){
   const du=signed-f.u,dv=v-f.v;
   if(Math.abs(du*c+dv*s)<f.width/2+r&&Math.abs(dv*c-du*s)<f.span/2+r)return false
  }
  return true
 }
}
export const windowBay={sill:.86,top:2.86,pier:.23,jamb:.38};
export function furnishRooms(h,floor,level,ceiling,origin,box,label,glass){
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
    glass(u,1.905,-1.97,unit-.64,1.25);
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
  // Two full-height banks of glazing flank a central mullion. There is
  // no opaque box behind the panes. The sill remains a solid boundary.
  const z=-depth,{sill,top,pier,jamb}=windowBay,w=half-jamb-pier;
  box(ivory,0,ceiling/2,z,pier*2,ceiling,.16);
  for(const side of [-1,1]){
   const x=side*(pier+w/2),edge=side*(half-jamb/2);
   box(ivory,edge,ceiling/2,z,jamb+.02,ceiling,.16);
   box(ivory,x,sill/2,z,w,sill,.16);
   box(ivory,x,(ceiling+top)/2,z,w,ceiling-top,.16);
   box(trim,x,.065,z+.085,w,.13,.03);
   box(0xc9c3b4,x,sill-.035,z+.042,w+.12,.07,.38);
   box(0xebe6d4,x,sill+.009,z+.065,w+.17,.035,.36);
   for(const y of [sill,top,top-.46])box(trim,x,y,z,w+.06,.063,.117);
   const count=Math.round(w/1.33);
   for(let i=0;i<=count;i++){
    const u=side*(pier+w*i/count);
    box(trim,u,(sill+top)/2,z,.066,top-sill,.124);
    box(0xb5c5c6,u,(sill+top)/2,z+.065,.028,top-sill,.01)
   }
   glass(x,(sill+top)/2,z,w,top-sill)
  }
  teachingEnd(q,box);
  for(let u=1;u<half-.1;u+=1.1)for(const side of [-1,1])
   box(0xbab6ae,side*u,.002,mid,.012,.004,depth-2.1);
 }
}

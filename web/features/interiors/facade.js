// The hallway sets the door position. Trace outward to the first facade
// or courtyard edge, keeping each change of direction and every return.
export function outline(q,rings){
 const cuts=[-q.half,q.half],edges=[];
 for(const ring of rings){
  let last=ring.at(-1);
  for(const pt of ring){
   const a=(last[0]-q.x)*q.c-(last[1]-q.y)*q.s,b=(pt[0]-q.x)*q.c-(pt[1]-q.y)*q.s;
   const v=(last[0]-q.x)*q.s+(last[1]-q.y)*q.c;
   if(a>-q.half&&a<q.half)cuts.push(a);
   if(Math.abs(b-a)>.001){
    const slope=((pt[0]-last[0])*q.s+(pt[1]-last[1])*q.c)/(b-a);
    edges.push({a,b,slope,at:u=>v+slope*(u-a)})
   }
   last=pt
  }
 }
 cuts.sort((a,b)=>a-b);
 const spans=[];
 for(let k=1;k<cuts.length;k++){
  const lo=cuts[k-1],hi=cuts[k],u=(lo+hi)/2;
  if(hi-lo<.0001)continue;
  let distance=Infinity,edge;
  for(const e of edges){
   if((e.a<u)===(e.b<u))continue;
   const d=e.at(u);
   if(d>1.98&&d<distance){edge=e;distance=d}
  }
  if(!edge)continue;
  const prev=spans.at(-1);
  if(prev&&Math.abs(prev.edge.slope-edge.slope)<.001&&Math.abs(prev.edge.at(lo)-edge.at(lo))<.015)prev.hi=hi;
  else spans.push({lo,hi,edge})
 }
 return spans.map(({edge,lo,hi})=>{
  const u=(lo+hi)/2,v=edge.at(u),angle=Math.atan(edge.slope),c=Math.cos(angle),s=Math.sin(angle);
  const [x,y]=q.at(u,v);
  return {lo,hi,u,v,angle,c,s,x,y,length:(hi-lo)/c,at:edge.at,
   dx:q.c*c+q.s*s,dy:q.c*s-q.s*c}
 })
}

// Only vertical pane faces from the surveyed model, after its site height correction.
export function panes(group,row){
 const res=[];
 for (const m of group.children){
  if(!m.isMesh||m.isInstancedMesh||!m.geometry?.index||!m.geometry.attributes.color||!(m.name===row[0]||m.name.startsWith(row[0].split('（')[0]+' · ')))continue;
  const g=m.geometry,p=g.attributes.position,cols=g.attributes.color.array,index=g.index.array,seen=new Set();
  for(let i=0;i<index.length;i+=3){
   const a=index[i],r=cols[a*4];
   if(r>46||cols[a*4+2]-r<10)continue;
   const b=index[i+1],c=index[i+2],lo=Math.min(p.getY(a),p.getY(b),p.getY(c)),hi=Math.max(p.getY(a),p.getY(b),p.getY(c));
   if(hi-lo<1.34||hi-lo>3.15)continue;
   const x=p.getX(a),y=-p.getZ(a),u=p.getX(b)-x,v=-p.getZ(b)-y,s=p.getX(c)-x,t=-p.getZ(c)-y;
   const [dx,dy]=u*u+v*v>s*s+t*t?[u,v]:[s,t],len=Math.hypot(dx,dy);
   if(len<1.1||len>6.5||Math.abs(u*t-s*v)>.015)continue;
   const X=x+dx/2,Y=y+dy/2,key=[X,Y,lo,hi].map(v=>Math.round(v*80)).join(' ');
   if(seen.has(key))continue;seen.add(key);
   res.push({x:X,y:Y,dx:dx/len,dy:dy/len,lo,hi,len,trim:/立面/.test(m.name),r})
  }
 }
 return res
}

// Project each original pane into the local wall frame. Some buildings
// contain both a low-detail shell and detailed window bays in front of it.
// Select one front face per opening, never the opaque duplicate behind it.
export function openings(w,panes,level,ceiling){
 const candidates=[];
 for(const p of panes){
  if(level!==null&&(p.hi<level+1.39||p.lo>level+2.2))continue;
  const alignment=Math.abs(p.dx*w.dx+p.dy*w.dy);
  if(alignment<.97)continue;
  const x=p.x-w.x,y=p.y-w.y;
  const u=x*w.dx+y*w.dy,d=y*w.dx-x*w.dy;
  if(Math.abs(d)>2.5||Math.abs(u)>w.length/2+p.len/2)continue;
  const l=Math.max(-w.length/2+.1,u-p.len*alignment/2),r=Math.min(w.length/2-.1,u+p.len*alignment/2);
  const bottom=level===null?.86:Math.max(.48,p.lo-level),top=level===null?2.93:Math.min(ceiling-.14,p.hi-level);
  if(r-l<.48||top-bottom<.87)continue;
  candidates.push({l,r,d,top,bottom,whole:r-l>p.len*alignment-.05})
 }
 const windows=[];
 for(const p of candidates.sort((a,b)=>b.d-a.d)){
  if(windows.some(k=>Math.min(p.r,k.r)-Math.max(p.l,k.l)>-.012))continue;
  windows.push(p)
 }
 const full=windows.filter(p=>p.whole);
 return (full.length>=2?full:windows).sort((a,b)=>a.l-b.l)
}

// Large panels on the mechanical engineering building stand in front
// of its windows. Measure the cladding so the reveals meet its outer face.
function portalFaces(world){
 const g=world.children.find(m=>m.name==='场景细节.431')?.geometry;
 if(!g?.index)return [];
 const faces=[],p=g.attributes.position,index=g.index.array;
 for(let i=0;i<index.length;i+=3){
  const ids=[index[i],index[i+1],index[i+2]];
  const levels=ids.map(j=>p.getY(j)),lo=Math.min(...levels),hi=Math.max(...levels);
  if(hi-lo<6)continue;
  const x=p.getX(ids[0]),y=-p.getZ(ids[0]);
  for(const k of ids.slice(1)){
   const u=p.getX(k)-x,v=-p.getZ(k)-y;
   if(Math.hypot(u,v)>4)faces.push({x,y,u,v,lo,hi})
  }
 }
 return faces
}

function reveal(w,p,h,panels){
 let end=p.d;
 for(const f of panels){
  if(h<f.lo||h>f.hi||Math.abs(f.v*w.dx-f.u*w.dy)>.05)continue;
  const x=f.x-w.x,y=f.y-w.y,d=y*w.dx-x*w.dy;
  if(d<end+.05||d>4)continue;
  const a=x*w.dx+y*w.dy,b=a+f.u*w.dx+f.v*w.dy,mid=(p.l+p.r)/2;
  if(mid>Math.min(a,b)&&mid<Math.max(a,b))end=d
 }
 return end
}

export function bindWindows(plan,world,rise){
 const panels=plan.row[0]==='机电楼'?portalFaces(world):[];
 const source=panes(world,plan.row),ceiling=rise-(plan.slabDepth??.39);
 for(const q of plan.rooms){
  q.layout={walls:outline(q,plan.rings)};
  for(const wall of q.layout.walls){
   const stack=openings(wall,source,null,ceiling);
   wall.rows=Array.from({length:plan.count},(_,i)=>{
    const row=openings(wall,source,plan.base+i*rise,ceiling);
    const panes=row.length?row:stack;
    if(!panels.length)return panes;
    return panes.map(p=>({...p,end:reveal(wall,p,plan.base+i*rise+1.6,panels)}))
   });
   // Meet the inside of a recessed facade. Projecting trim is outside
   // the slab and gets a deep sill instead of extending the floor.
   wall.inner=Math.min(-.13*wall.c,...wall.rows.flat().map(p=>p.d-.085));
   const shift=wall.inner*wall.s/wall.c;
   for(const row of wall.rows)for(const p of row){
    p.l=Math.max(p.l,shift-wall.length/2+.06);
    p.r=Math.min(p.r,shift+wall.length/2-.06)
   }
   wall.rows=wall.rows.map(row=>row.filter(p=>p.r-p.l>.36))
  }
 }
}

// Local depth is a function of position along the corridor. Allow for
// the body's radius on slopes and on either side of a stepped facade.
export function backAt(q,u,r=0){
 let back=Infinity;
 for(const w of q.layout.walls){
  if(u+r<w.lo-.0001||u-r>w.hi+.0001)continue;
  const t=w.s>0?Math.max(w.lo,u-r):Math.min(w.hi,u+r);
  back=Math.min(back,w.at(t)+(w.inner??-.13)/w.c)
 }
 return isFinite(back)?back:q.depth
}

// The colour pass reuses these exact window rectangles to open the
// original opaque facade. There is no intermediate wall or second pane.
export function drawFacade(q,floor,ceiling,box,glass){
 const walls=q.layout.walls,ivory=0xece9e0,trim=0x63757b;
 for(const [i,w] of walls.entries()){
  const {angle,c,s,inner}=w;
  const put=(color,t,y,d,width,height,thickness)=>{
   if(width>.001)box(color,w.u+c*t-s*d,y,-w.v-s*t-c*d,width,height,thickness,0,angle)
  };
  // Short returns close the corners where the building steps in or out.
  if(i){
   const prev=walls[i-1],v0=prev.at(prev.hi)+prev.inner/prev.c,v1=w.at(w.lo)+inner/c;
   if(Math.abs(v0-v1)>.02)box(ivory,w.lo,ceiling/2,-(v0+v1)/2,.15,ceiling,Math.abs(v1-v0)+.12)
  }
  const shift=inner*s/c;
  let start=-w.length/2+shift;
  const pier=end=>{
   put(ivory,(end+start)/2,ceiling/2,inner,end-start+.01,ceiling,.145);
   put(trim,(end+start)/2,.065,inner-.08,end-start,.13,.025)
  };
  for(const {l,r,top,bottom,d,end} of w.rows[floor-1]){
   const mid=(l+r)/2,width=r-l,h=top-bottom,y=(top+bottom)/2;
   pier(l);
   put(ivory,mid,bottom/2,inner,width,bottom,.145);
   put(ivory,mid,(top+ceiling)/2,inner,width,ceiling-top,.145);
   put(trim,mid,.065,inner-.08,width,.13,.025);
   const throat=Math.max(.14,d-inner+.16),centre=d-throat/2;
   put(0xd8d3c5,mid,bottom-.035,centre-.05,width+.1,.075,throat+.18);
   put(ivory,mid,top+.028,centre,width,.067,throat);
   for(const t of [l,r]){
    put(ivory,t,y,centre,.063,h,throat);
    put(trim,t,y,d-.035,.066,h+.034,.078)
   }
   for(const z of [bottom,top])put(trim,mid,z,d-.035,width,.056,.078);
   if(end>d){
    const depth=end-d+.05,z=(d+end)/2;
    for(const t of [l,r])put(ivory,t,y,z,.09,h,depth);
    for(const t of [bottom,top])put(0xd8d3c5,mid,t,z,width+.09,.09,depth)
   }
   glass(w.u+c*mid-s*d,y,-w.v-s*mid-c*d,width,h,angle);
   start=r
  }
  pier(w.length/2+shift)
 }
}

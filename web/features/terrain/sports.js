// The packaged sports mesh shares an index space for several distant facilities.
// Move the courts before building their nets, playable areas and floor collision.
export function seatSports(geometry){
 const p=geometry.attributes.position;
 if(p.count!==12295||Math.abs(p.getX(267)-596.82)>.1)return Object.assign((x,y,h)=>h,{near:()=>false});
 const pads=[];
 function terrace(ids,level){
  const ring=ids.map(i=>[p.getX(i),-p.getZ(i)]);
  const edges=ring.map(([x,y],i)=>{
   const [X,Y]=ring[(i+1)%ring.length],u=X-x,v=Y-y;
   return {x,y,u,v,L:u*u+v*v}
  });
  const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
  pads.push({edges,level,x0:Math.min(...xs)-13,x1:Math.max(...xs)+13,y0:Math.min(...ys)-13,y1:Math.max(...ys)+13})
 }
 terrace([267,268,269,270,271,272,273],-1.10);
 terrace([599,600,601,602,603,604],-1.10);
 terrace([1382,1383,443,440],-1.10);
 function place(start,end,h){
  const offset=h-p.getY(start);
  for(let i=start;i<end;i++)p.setY(i,p.getY(i)+offset)
 }
 place(267,440,-1.069);
 place(460,577,-1.075);
 place(599,701,-1.05);
 place(440,460,-1.045);
 place(1381,1521,-1.045);
 p.needsUpdate=true;geometry.computeBoundingBox();geometry.computeBoundingSphere();
 const grade=(x,y,h)=>{
  if(x<455||x>678||y< -10||y>390)return h;
  const edge=Math.min((x-600)/14,(678-x)/8,(y+10)/8,(390-y)/12,1);
  if(edge>0)h-=.19*edge;
  for(const {edges,level} of pads){
   let inside=false,d2=144;
   for(const {x:X,y:Y,u,v,L} of edges){
    const a=x-X,b=y-Y,t=Math.max(0,Math.min(1,(a*u+b*v)/L));
    if((Y>y)!==(Y+v>y)&&a<u*b/v)inside=!inside;
    d2=Math.min(d2,(a-u*t)**2+(b-v*t)**2)
   }
   if(inside||d2<4)return level;
   const t=(Math.sqrt(d2)-2)/10;
   h+=(level-h)*(1-t*t*(3-2*t))
  }
  return h
 }
 grade.near=(x,X,y,Y)=>x<682&&X>455&&y<394&&Y> -15&&(X>597||pads.some(p=>x<p.x1&&X>p.x0&&y<p.y1&&Y>p.y0));
 return grade
}

// Export tiles sometimes carry distinct vertices at a common boundary.
// Weld only heights, preserving per-face colour, UV and material attributes.
export function alignSeams(geometry){
 const p=geometry.attributes.position,rows=new Map();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=-p.getZ(i),h=p.getY(i);
  if(x<455||x>685||y< -15||y>395||h< -5||h>8)continue;
  let row=rows.get(x);
  if(!row)rows.set(x,row=new Map());
  const a=row.get(y);
  if(a===undefined)row.set(y,i);
  else if(typeof a==='number')row.set(y,[a,i]);
  else a.push(i)
 }
 for(const row of rows.values())for(const a of row.values()){
  if(typeof a==='number')continue;
  let h=Infinity;
  for(const i of a)h=Math.min(h,p.getY(i));
  for(const i of a)p.setY(i,h)
 }
 p.needsUpdate=true;geometry.computeVertexNormals()
}

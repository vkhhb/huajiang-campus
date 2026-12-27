export function createSoilIndex(objects,grounds,soil87,bins,tileKey){
 function indexGround(){
  soil87.reset();bins.clear();
  for(const name of grounds){
   const geo=objects[name].geometry,p=geo.attributes.position.array,ix=geo.index?.array,kind=geo.attributes.lawnKind?.array;
   for(let k=0,total=ix?.length??p.length/3;k<total;k+=3){
    const ia=ix?ix[k]:k,ib=ix?ix[k+1]:k+1,ic=ix?ix[k+2]:k+2,type=kind?.[ia]&&kind[ib]&&kind[ic];
   const ai=ia*3,bi=ib*3,ci=ic*3,x=p[ai],y=p[ai+1],z=p[ai+2],u=p[bi],Y=p[bi+1],v=p[bi+2],s=p[ci],Z=p[ci+1],t=p[ci+2];
   const det=(u-x)*(t-z)-(v-z)*(s-x);if(Math.abs(det)<1e-7)continue;
   const tri=soil87.insert(x,y,z,u,Y,v,s,Z,t)*2+(type?1:0);
   for(let a=Math.floor(Math.min(x,u,s)/8);a<=Math.floor(Math.max(x,u,s)/8);a++)
    for(let b=Math.floor(Math.min(z,v,t)/8);b<=Math.floor(Math.max(z,v,t)/8);b++){
     const key=a*4096+b;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(tri)
    }
   }
  }
 }
 function soil(x,z,walk=false,slope){
  const bin=bins.get(tileKey(x,z));if(!bin)return;
  let h=-Infinity,type=-1;
  for(const t of bin){
   const id=t>>>1,k=t&1,p=soil87.pages[id>>>14],i=(id&16383)*9;
   const ax=p[i],ay=p[i+1],az=p[i+2],bx=p[i+3],by=p[i+4],bz=p[i+5],cx=p[i+6],cy=p[i+7],cz=p[i+8];
   const det=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);
   const u=x-ax,v=z-az;
   const a=(u*(cz-az)-v*(cx-ax))/det;
   if(a<0||a>1)continue;
   const b=(v*(bx-ax)-u*(bz-az))/det;
   if(b<0||a+b>1)continue;
   const top=(1-a-b)*ay+a*by+b*cy;
   if(top>h||top===h&&k){
    h=top;type=k;
    if(slope){
     slope[0]=((by-ay)*(cz-az)-(cy-ay)*(bz-az))/det;
     slope[1]=((cy-ay)*(bx-ax)-(by-ay)*(cx-ax))/det
    }
   }
  }
  return h>-Infinity&&(!walk||type)?h:undefined
 }
 return {indexGround,soil}
}

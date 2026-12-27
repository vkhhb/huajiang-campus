export function scenery(x,y,h,base,box,points,params,i){
   box(x,h+.21,-y,2.18,.42,.69,0x484c48);
   box(x,h+.62,-y,1.99,.49,.41,0x98978b);
   for(const s of [-1,1]){
    const dx=Math.cos(base.angle)*s,dz=Math.sin(base.angle)*s;
    box(x+dx*.8,h+1.06,-y+dz*.8,.09,.57,.09,0x28383b);
    box(x+dx*.8,h+1.37,-y+dz*.8,.16,.19,.16,0xde3925);
    box(x+dx*.55,h+.63,-y+dz*.55,.42,.21,.43,0xd09327);
    points.push(x+dx*.8,h+1.39,-y+dz*.8);params.push(1,.5,1.5*i)
   }
}

export function scenery(x,y,h,base,box){
   box(x,h+.075,-y,2.1,.18,1.2,0x2b2423);
   for(let j=0;j<13;j++){
    const t=j*2.4,k=.3+Math.random()*.66;
    box(x+Math.sin(t)*k,h+.12+Math.random()*.11,-y+Math.cos(t)*k,
     .25+.44*Math.random(),.19+.26*Math.random(),.55,j%3?0x393637:0x594c3e,Math.sin(j)*.71)
   }
}

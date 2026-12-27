export function teammatePose(side,h,elbow,hand,part,box){
   elbow.set(side*.265,h+.22,-.22);hand.set(side*.13,h+.39,-.48);
   if(side>0)part(box,0x237f85,0,h+.39,-.47,.23,.17,.39)
}
export function teammateMarker(part,box,time){
 part(box,0x40ffdc,0,2.13,0,.143,.143,.143,.72,time*2)
}

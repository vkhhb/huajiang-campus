export function drawDrone(a,time,eye,box){
   box(a,0,.31,0,.85,.32,.62,0x283544);
   box(a,0,.42,0,.48,.19,.52,0xbd4d27);
   box(a,0,.28,-.325,.64,.095,.04,eye);
   for(const s of [-1,1])for(const side of [-1,1]){
    box(a,s*.45,.29,side*.27,.55,.09,.09,0x131f2c,0,s*side*.35);
    box(a,s*.68,.35,side*.35,.17,.21,.17,0xd86825);
    box(a,s*.68,.49,side*.35,.69,.033,.093,0x172434,0,time*36*s*side)
   }
}

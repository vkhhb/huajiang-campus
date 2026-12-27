export function drawBeacon(run,box){
   const b=run.base;
   box(b,0,.09,0,1.18,.18,1.18,0x173238);
   box(b,0,.21,0,.96,.08,.96,0x12d6ce);
   box(b,0,.31,0,.83,.14,.83,0x284853);
   for(const k of [-1,1])for(const j of [-1,1]){
    box(b,k*.36,.59,j*.36,.09,.52,.09,0x38494f);
    box(b,k*.36,.87,j*.36,.09,.08,.09,0x63fff3)
   }
   box(b,0,.68,0,.37,.64,.37,0x03d4bf,0,run.t);
   box(b,0,1.28+.06*Math.sin(run.t*3),0,.29,.29,.29,0xafffee,.76,-run.t)
}

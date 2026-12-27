// East/north coordinates in metres. Extend the atlas beyond the old campus clip.
export function drawNorthGate(ctx,polygons,osm){
 ctx.save();
 ctx.globalCompositeOperation='source-over';
 const [main,walk,yards]=osm.areas;
 polygons(yards,'#d1cbb8');
 polygons(main,'#faf3d8');
 polygons(walk,'#ede4ce');
 for(const [id,[,,,rings]] of Object.entries(osm.buildings)){
  const market=id==='1491123861'||id==='r20356353';
  if(market||(+id>=1491123878&&+id<=1491123890))polygons(rings,market?'#72596a':'#465b77')
 }
 ctx.restore()
}

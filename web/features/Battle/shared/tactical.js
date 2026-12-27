// Render only changes to sector ownership. The hit marker stays relative to the camera.
export function makeTactical(hud){
 const strip=document.createElement('div'),arc=document.createElement('span');
 strip.className='relayLine';arc.className='incomingArc';arc.setAttribute('aria-hidden','true');
 hud.querySelector('div').after(strip);hud.append(arc);
 let bearing;
 function begin(front){
  hud.dataset.theatre=front?'relay':'rescue';
  strip.hidden=!front;arc.hidden=true;strip.replaceChildren();
  for(const flag of front?.flags||[]){
   const cell=document.createElement('span');
   cell.textContent=flag.id;cell.title=flag.name;strip.append(cell)
  }
 }
 function update(run,point,angle){
  if(point)for(const [i,f] of run.front.flags.entries()){
   const cell=strip.children[i];
   const state=f.progress===1?'held':point.focus===f?'focus':'';
   if(cell.className!==state)cell.className=state
  }
  if(run.shock>0){
   arc.hidden=false;
   arc.style.transform='translate(-50%,-50%) rotate('+(bearing-angle)+'rad)';
   arc.style.opacity=run.shock
  }else if(!arc.hidden)arc.hidden=true
 }
 return {begin,update,hit(a,p){bearing=Math.atan2(a.x-p.x,a.y-p.y)}}
}

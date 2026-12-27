export function arrangeLabelsImpl({atlas,$,playing},){
 if(!atlas.open)return;
 const box=$('sheet').getBoundingClientRect();
 const occupied=playing?[$('you').getBoundingClientRect()]:[];
 for(const flag of $('sheet').querySelectorAll('#frontFlags button'))occupied.push(flag.getBoundingClientRect());
 const tags=Array.from($('sheet').querySelectorAll('button')).filter(tag=>!tag.closest('#frontFlags'));
 for(const tag of tags){tag.style.visibility='';tag.style.translate='none'}
 const boxes=tags.map(tag=>tag.getBoundingClientRect());
 for(let i=0;i<tags.length;i++){
  const tag=tags[i],b=boxes[i];
  if(!b.width)continue;
  let found=false;
  for(let [dx,dy] of [[0,0],[0,-12],[0,12],[-14,0],[14,0],[0,-25],[0,25],[-24,-15],[24,-15],[24,15],[-24,15]]){
   let q={left:b.left+dx,right:b.right+dx,top:b.top+dy,bottom:b.bottom+dy};
   if(q.left<box.left||q.right>box.right||q.top<box.top||q.bottom>box.bottom)continue;
   if(occupied.some(t=>q.left<t.right+3&&q.right>t.left-3&&q.top<t.bottom+3&&q.bottom>t.top-3))continue;
   tag.style.translate=dx+'px '+dy+'px';occupied.push(q);found=true;break
  }
  if(!found)tag.style.visibility='hidden'
 }
}

// Count submitted campus views, not idle callbacks, shadow passes or previews.
export function frameMeter(){
 const tag=document.createElement('span');
 tag.id='campusFPS';tag.setAttribute('aria-label','场景帧率');
 tag.style.cssText='position:fixed;left:7px;top:3px;z-index:29;padding:1px 5px;border-radius:4px;pointer-events:none;background:#10242996;color:#fff;font:500 11px/14px monospace;font-variant-numeric:tabular-nums';
 document.body.append(tag);tag.hidden=true;
 let count=0,start=0;
 function reset(){tag.hidden=true;count=start=0}
 document.addEventListener('visibilitychange',reset);
 return paused=>{
  if(paused){if(start)reset();return}
  const now=performance.now();
  if(!start){start=now;return}
  count++;
  if(now-start<500)return;
  const text=Math.round(count*1000/(now-start))+' FPS';
  if(tag.textContent!==text)tag.textContent=text;
  tag.hidden=false;start=now;count=0
 }
}
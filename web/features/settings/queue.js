// Keep the most recent requested values. Expensive WebGL changes only run
// once, on a frame after a burst of keyboard, slider or pointer events.
export function afterInput(commit,delay){
 let timer=0,frame=0;
 return ()=>{
  clearTimeout(timer);
  if(frame){cancelAnimationFrame(frame);frame=0}
  timer=setTimeout(()=>{timer=0;frame=requestAnimationFrame(()=>{frame=0;commit()})},delay)
 }
}

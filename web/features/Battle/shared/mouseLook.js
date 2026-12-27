// Pointer lock is requested only by the mode button or a deliberate resume click.
export function makeMouseLook({canvas,blocked,turn,fire,clear}){
 const resume=document.getElementById('modeResume');
 let active=false,paused=false,held=false,pending=false,fallback=false;
 const locked=()=>document.pointerLockElement===canvas;
 const mouse=()=>active&&!paused&&!blocked()&&(locked()||fallback);
 function reset(){
  held=false;clear();
  resume.hidden=!paused
 }
 function pause(){
  if(!active)return;
  paused=true;pending=false;reset();
  if(locked())document.exitPointerLock()
 }
 function unavailable(){
  if(!pending||!active||paused)return;
  pending=false;fallback=true;
  if(blocked())pause()
 }
 function acquire(){
  if(!active||pending||blocked())return;
  paused=false;fallback=false;reset();
  if(locked())return;
  pending=true;
  try{
   if(!canvas.requestPointerLock){unavailable();return}
   canvas.requestPointerLock()?.catch(unavailable)
  }catch{unavailable()}
 }
 document.addEventListener('pointerlockerror',unavailable);
 document.addEventListener('pointerlockchange',()=>{
  if(locked()){
   pending=false;fallback=false;
   if(!active||paused||blocked()){document.exitPointerLock();return}
   reset()
  }else if(active&&!fallback&&!pending)pause()
 });
 document.addEventListener('mousemove',e=>{
  if(!mouse()||(!locked()&&e.target!==canvas))return;
  turn(e.movementX,e.movementY)
 });
 // Consume the resume gesture and never treat it as a shot.
 canvas.addEventListener('pointerdown',e=>{
  if(!active||e.pointerType!=='mouse')return;
  if(paused){
   e.stopImmediatePropagation();
   if(e.button===0)acquire();
   return
  }
  if(!mouse())return;
  e.stopImmediatePropagation();
  if(e.button===0){held=fire()!==false}
 },true);
 canvas.addEventListener('mousedown',e=>{
  if(e.button===0&&(e.buttons&2)&&mouse()&&!held)held=fire()!==false
 });
 window.addEventListener('mouseup',e=>{if(e.button===0)held=false},true);
 window.addEventListener('pointerup',e=>{
  if(e.button===0)held=false
 },true);
 window.addEventListener('pointercancel',()=>{held=false});
 window.addEventListener('blur',pause);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 resume.onclick=acquire;
 return {
  start(){
   active=true;
   if(navigator.maxTouchPoints&&matchMedia('(pointer: coarse)').matches)return;
   acquire()
  },
  pause,
  stop(){
   active=paused=pending=fallback=false;
   if(locked())document.exitPointerLock();
   reset()
  },
  get paused(){return paused},
  get firing(){return held&&mouse()},
  get locked(){return locked()||fallback}
 }
}

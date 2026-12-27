// A watchdog independent of the rendering loop. Undo is always executed on
// the main thread, never by reloading the page or deleting player data.
export function createWatchdog({ready,recovered,timeout=3000,settle=2400}){
 let pending=null,serial=0,busy=false,worker=null,timer=0,lastSent=0;
 function monitor(){
  let alarm;
  self.onmessage=({data})=>{
   clearTimeout(alarm);
   if(data)alarm=setTimeout(()=>self.postMessage(data.id),data.timeout)
  }
 }
 function clear(){
  pending=null;
  clearInterval(timer);timer=0;
  worker?.postMessage(null)
 }
 function check(id,frame=false){
  if(!pending||id!==pending.id)return;
  if(document.hidden){clear();return}
  const now=performance.now();
  if(now-pending.beat>=pending.timeout){
   const {undo,label}=pending;
   clear();busy=true;
   try{undo();recovered(label)}
   catch(e){console.warn('回退失败',e)}
   finally{busy=false}
   return
  }
  if(!frame)return;
  pending.beat=now;
  if(now-pending.start>=settle){clear();return}
  if(worker&&now-lastSent>250){
   lastSent=now;worker.postMessage({id,timeout:pending.timeout})
  }
 }
 function start(){
  let url;
  try{
   url=URL.createObjectURL(new Blob(['('+monitor.toString()+')()'],{type:'text/javascript'}));
   worker=new Worker(url);
   worker.onmessage=({data})=>check(data);
   worker.onerror=()=>{worker?.terminate();worker=null}
  }catch{}finally{if(url)URL.revokeObjectURL(url)}
 }
 document.addEventListener('visibilitychange',clear);
 window.addEventListener('pagehide',()=>{clear();worker?.terminate();worker=null});
 return {
  arm(label,undo,limit=timeout){
   if(busy||!ready()||document.hidden)return;
   if(!worker&&!serial)start();
   const now=performance.now(),id=++serial;
   pending={id,label,undo,start:now,beat:now,timeout:limit};
   lastSent=now;worker?.postMessage({id,timeout:limit});
   // Also catch a stopped animation loop or a browser blocking blob workers.
   if(!timer)timer=setInterval(()=>{if(pending)check(pending.id)},250)
  },
  frame(){if(pending)check(pending.id,true)}
 }
}
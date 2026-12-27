import {modelParts} from './modelParts.js?v=377f9c85041b';
import {restore85} from './decompress.js?v=c84e5e54c76e';

// Share the same streaming path with direct HTML and worker-less launches.
export async function readBase(request,progress,cache){
 let partIndex=0;
 const writes=[];
 async function getPart(name,length){
  const path='./web/data/base/'+name;
  // A full campus chunk can exceed the browser's per-entry HTTP cache limit.
  // Cache only complete, content-addressed chunks. Storage is optional.
  const key=cache&&new URL('../../data/base/'+name,import.meta.url).href;
  if(cache)try{
   const hit=await cache.match(key);
   if(hit){
    const data=new Uint8Array(await hit.arrayBuffer());
    if(data.length===length)return data
   }
  }catch{}
  for(let i=0;i<3;i++){
   try{
    const r=await request(path,{cache:i?'reload':'force-cache'});
    if(!r.ok)throw Error('HTTP '+r.status);
    const bytes=new Uint8Array(await r.arrayBuffer());
    if(bytes.length!==length)throw Error('模型文件不完整');
    if(cache)writes.push(cache.put(key,new Response(bytes)).catch(()=>{}));
    return bytes;
   }catch(e){
    if(i===2)throw e;
    await new Promise(resolve=>setTimeout(resolve,600*(i+1)));
   }
  }
 }
 // Fetch the four content-addressed chunks together but feed gzip in order.
 const queue=[];
 function prefetch(){
  while(queue.length<4 && partIndex+queue.length<modelParts.length){
   const task=getPart(...modelParts[partIndex+queue.length]);
   task.catch(()=>{});
   queue.push(task)
  }
 }
 const bytes=await new Response(new ReadableStream({
  async pull(controller){
   prefetch();
   controller.enqueue(await queue.shift());
   partIndex++;
   prefetch();
   progress?.(partIndex,modelParts.length);
   if(partIndex===modelParts.length)controller.close();
  }
 }).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const result=restore85(bytes);
 await Promise.all(writes);
 return result
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=async({data:root})=>{
  const dir=new URL('./web/data/base/',root).href;
  const name='huajiang-base:'+dir;
  let cache;
  try{cache=await self.caches.open(name)}catch{}
  try{
   const bytes=await readBase((path,opts)=>fetch(new URL(path,root),opts),
    (part,total)=>self.postMessage({part,total}),cache);
   if(cache)try{
    const current=new Set(modelParts.map(([file])=>dir+file));
    const old=(await cache.keys()).filter(req=>!current.has(req.url));
    await Promise.all(old.map(req=>cache.delete(req)))
   }catch{}
   self.postMessage(bytes,[bytes])
  }catch{
   // The main thread can retry without any corrupt or stale stored data.
   if(cache)try{await self.caches.delete(name)}catch{}
   self.postMessage(null)
  }
 }
}

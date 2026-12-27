import {modelParts} from './modelParts.js?v=377f9c85041b';
import {restore85} from './decompress.js?v=c84e5e54c76e';

// Share the same streaming path with direct HTML and worker-less launches.
export async function readBase(request,progress){
 let partIndex=0;
 async function getPart(name,length){
  for(let i=0;i<3;i++){
   try{
    const r=await request('./web/data/base/'+name,{cache:i?'reload':'default'});
    if(!r.ok)throw Error('HTTP '+r.status);
    const bytes=new Uint8Array(await r.arrayBuffer());
    if(bytes.length!==length)throw Error('模型文件不完整');
    return bytes;
   }catch(e){
    if(i===2)throw e;
    await new Promise(resolve=>setTimeout(resolve,600*(i+1)));
   }
  }
 }
 // Keep one request ahead of decompression, in original gzip order.
 const queue=[];
 function prefetch(){
  while(queue.length<2 && partIndex+queue.length<modelParts.length){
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
 return restore85(bytes)
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=({data:root})=>{
  readBase((path,opts)=>fetch(new URL(path,root),opts),
   (part,total)=>self.postMessage({part,total})).then(
    bytes=>self.postMessage(bytes,[bytes]),()=>self.postMessage(null))
 }
}

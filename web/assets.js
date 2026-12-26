// Content IDs for assets without a hash in the filename. Bump these with the asset.
const versions={
 'frontages99.json':'b253f89b925d1207',
 'height.bin':'d2775aba3502b0e9',
 'lanes30.json':'bda0f24e71310832',
 'marks.json':'d88598ac54c87e11',
 'nav.json':'b4c154425e2a9164',
 'routes.json':'cd7d4ed32d0fdb5d',
 'shots.json':'ea98f3c663307e65',
 'site.json':'d35da9a007c6226b',
 'bark_brown_02_arm_1k.jpg':'d8283a026a0a740f',
 'bark_brown_02_nor_gl_1k.jpg':'fd3ad6422368aa57',
 'bark_willow_arm_1k.jpg':'d43bf2c20b454cc9',
 'bark_willow_nor_gl_1k.jpg':'cd4e527a83c8513d',
 'clay_roof_tiles_02_arm.jpg':'e26519ad56494062',
 'clay_roof_tiles_02_diff.jpg':'e51275d552896a41',
 'clay_roof_tiles_02_nor_gl.jpg':'ed4617f5f1f62dc7',
 'concrete_wall_007_arm.jpg':'02ea8dd47b9a6acb',
 'concrete_wall_007_diff.jpg':'7b344f6e0a027105',
 'concrete_wall_007_nor_gl.jpg':'764fa83de1c12ad1',
 'leafy_grass_arm_1k.jpg':'8a92f5c18eb1dbb5',
 'leafy_grass_nor_gl_1k.jpg':'50fdca6d7191d11e',
 'meadow99.webp':'aab112985391d20f',
 'plastered_wall_02_arm.jpg':'f0621deb5804a29e',
 'plastered_wall_02_diff.jpg':'ccf906754c982be4',
 'plastered_wall_02_nor_gl.jpg':'497e13e8962111fc',
};
const prefix='huajiang-campus-assets-';
const cacheName=prefix+'907a4cd0b52b76ae';

async function openCache(){
 if(!window.isSecureContext||!window.caches)return null;
 const cache=await caches.open(cacheName);
 // Clean only this project's previous asset generations.
 caches.keys().then(names=>Promise.all(names.filter(key=>key.startsWith(prefix)&&key!==cacheName)
  .map(key=>caches.delete(key)))).catch(()=>{});
 return cache
}
// Cache storage is optional. A blocked disk lookup must not hold up startup.
async function boundedCache(job){
 let timer;
 try{
  return await Promise.race([job,new Promise(done=>{timer=setTimeout(()=>done(null),2500)})])
 }catch{return null}finally{clearTimeout(timer)}
}
const storage=boundedCache(openCache());

async function download(url,file,signal,reload){
 // Region streaming has its own cancellation and model parts retry in getPart.
 const attempts=signal||file.startsWith('campus-')?1:2;
 for(let i=0;i<attempts;i++){
  const ctrl=signal?null:new AbortController();
  const timer=ctrl&&setTimeout(()=>ctrl.abort(),45000);
  try{
   const response=await fetch(url,{signal:signal||ctrl.signal,cache:reload||i?'reload':'default'});
   if(!response.ok)throw Error(file+' HTTP '+response.status);
   return await response.arrayBuffer()
  }catch(e){
   if(i+1===attempts)throw e
  }finally{if(timer)clearTimeout(timer)}
 }
}

async function valid(bytes,version){
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 const id=Array.from(new Uint8Array(hash,0,8),x=>x.toString(16).padStart(2,'0')).join('');
 return id===version
}

export async function assetBytes(path,{signal,reload=false}={}){
 const url=new URL(path,document.baseURI);
 const file=url.pathname.split('/').pop();
 const version=versions[file]||/-(\w{16})\.bin$/.exec(file)?.[1];
 if(versions[file])url.searchParams.set('v',version);
 const cache=version&&await storage;
 if(cache&&!reload){
  const hit=await boundedCache(cache.match(url).then(r=>r?.arrayBuffer()));
  if(hit){
   if(await valid(hit,version))return hit;
   reload=true
  }
 }
 const bytes=await download(url,file,signal,reload);
 if(cache){
  if(!await valid(bytes,version)){
   if(!reload)return assetBytes(path,{signal,reload:true});
   throw Error('文件校验失败 '+file)
  }
  cache.put(url,new Response(bytes)).catch(()=>{})
 }
 return bytes
}

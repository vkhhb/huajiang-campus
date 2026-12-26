// Loaded as a classic script only for file://. File objects stay on disk.
// The browser reads each region on demand. No server, upload or disk cache.
window.prepareCampusFiles=async function(list){
 const files=new Map();
 for(const file of list){
  const rel=file.webkitRelativePath;
  if(rel.startsWith('web/'))files.set(rel.slice(4),file)
 }
 if(!files.has('main.js'))throw Error('请选择解压目录中的 web 文件夹');
 const versions={
  "vendor/three.js": "04657cb5d0a313ebe8931498544b9ad16e1b6f6a6e4db371aa3d9b56af2bf37a",
  "vendor/OrbitControls.js": "b4621fee9358d0f18735289072b6bbb2eb995bfbd67dee99bd0059249f26c862",
  "assets.js": "41268c2444fbfb928bdfa3407bc481664c3d126329606335090d5eaba71a21cd",
  "gpu.js": "3fb38d4faa56a1a2034ac50a9d3a9d6417f146bd78f22817289b7b7e088f39d3",
  "camera.js": "884d473f59b21568b7a85b97c57e284b32463875be30ae887803be9628b003f1",
  "selfie.js": "76763d0b816edadfa3f148cbbc43ba2779502bbda5b7f6f3cdbe1687e546e031",
  "roam.js": "824560b52c95c183eab69c17e91a15fab5e64d9a6f12cb02e79b44da76b93259",
  "armory.js": "28ebce492a6f206e10ae23b34a4cac7f6a8053eb1fe6560e660a71ae434695a5",
  "particles.js": "758c7bbf135b4bd80edc529072fc678e00a68c9abd9cdb898badbddaeba1160f",
  "vehicleDamage.js": "7f8d74a8020db5be0eb78de378a5e9fdb3012473114b9b29805da24e538f26fb",
  "trafficHits.js": "145caf4556823abaa517f36b688df1f69f0b5d998d933d141da561c9e30d1bde",
  "impacts.js": "e6354f804100775abf1f0ebc6db82196abde91258d1daa2a3def2cbd3dfba230",
  "facadeDamage.js": "0aa5c4150bbc9321abbfa5bdea08c74049f6df30490d02f7b50e0d7dfb0be2c1",
  "projectiles.js": "bbd25def5237c5655ce8c4b70653b11ab5612304785389abf0dfdbd3bea01e4d",
  "aircraft.js": "6a1e2a9093303dcc3676296ba17cb071bd258dd9697412e855f4e4940a852705",
  "fleet.js": "8aabd9b70a895ab9279f45187ff08851fcc105907989d340fc8c8180b540c92a",
  "equipment.js": "dd0c793d300e178393cefd577e103a889c61d23026239419f4c4330ee63c0023",
  "effects.js": "abf035f51b2a1ed94df4ae3f6eb5ab062e8de0cb87819ceae04eb84cc28e3723",
  "milkfrog.js": "9253f532e87890b17489c2eb67d498eef92a7b9eca7f5269e925cc54fc766333",
  "main.js": "498b95df48c6dcecae91de530a243eb2f9763a226df4ff559988f583cdd691a7"
};
 const urls=new Map();
 function get(name){
  if(!files.has(name))throw Error('缺少 '+name+'，请完整解压离线包');
  return files.get(name)
 }
 // Verify the scripts before executing any code from a selected directory.
 const modules=await Promise.all(Object.entries(versions).map(async([name,hash])=>{
  const source=(await get(name).text()).replace(/\r\n/g,'\n');
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(source));
  const id=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
  if(id!==hash)throw Error('脚本版本不一致，请选择同一离线包中的 web 文件夹');
  return [name,source]
 }));
 const main=modules.find(([name])=>name==='main.js')[1];
 const assets=modules.find(([name])=>name==='assets.js')[1];
 for(const [path] of main.matchAll(/[\w-]+\.bin\b/g))get('data/'+path);
 for(const [,name] of assets.matchAll(/'([\w.-]+)':\s*'[a-f0-9]{16}'/g)){
  get((/\.(bin|json)$/.test(name)?'data/':'textures/')+name)
 }
 window.campusFileBytes=async(path,signal)=>{
  signal?.throwIfAborted();
  const bytes=await get(path.replace(/^\.\/web\//,'')).arrayBuffer();
  signal?.throwIfAborted();
  return bytes
 };
 // Resolve relative module imports to the same object URL for each dependency.
 for(let [name,source] of modules){
  const dir=name.slice(0,name.lastIndexOf('/')+1);
  if(name==='assets.js')source='export const assetBytes=(path,opts)=>window.campusFileBytes(path,opts?.signal)';
  source=source.replace(/(\bfrom\s*['"])\.\/([\w./-]+\.js)(?:\?v=\w+)?(['"])/g,(_,a,rel,b)=>{
   const url=urls.get(dir+rel);
   if(!url)throw Error('无法加载模块 '+rel);
   return a+url+b
  });
  urls.set(name,URL.createObjectURL(new Blob([source],{type:'text/javascript'})))
 }
 window.addEventListener('campus-ready',()=>{for(const url of urls.values())URL.revokeObjectURL(url)},{once:true});
 return urls.get('main.js')
};

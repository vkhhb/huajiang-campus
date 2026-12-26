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
  "milkfrog.js": "1e3a6720ca84e4674e60734861ab6183b6fd12f5f78cddc301c6720359367a4f",
  "roam.js": "824560b52c95c183eab69c17e91a15fab5e64d9a6f12cb02e79b44da76b93259",
  "main.js": "56420ffcd66b8ff47d30cf4e513e742dea91a8633dd15ded2b8e94253931c111"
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

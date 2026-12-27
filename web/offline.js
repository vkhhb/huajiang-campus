// file:// entry. Resolve the same versioned modules and zone files as the local server.
async function openCampusFolder(files) {
  const local=new Map();
  for(const f of files) {
    const name=f.webkitRelativePath.replace(/^[^/]+\//,'');
    if(Object.hasOwn(window.campusHashes,name)||/^(?:data|textures)\/[\w./-]+$/.test(name))local.set(name,f);
  }
  function file(name){
    const f=local.get(name);
    if(!f)throw Error('缺少 '+name+'，请选中本项目的 web 文件夹');
    return f;
  }
  for(const [name,size] of Object.entries(window.campusResources)){
    if(file(name).size!==size)throw Error('资源版本不符或不完整，请检查 '+name);
  }
  const sources=await Promise.all(Object.entries(window.campusHashes).map(async ([name,expected])=>{
    const bytes=await file(name).arrayBuffer();
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
    if(hash!==expected)throw Error('脚本版本不符，请选择和登录页同一版本的 web 文件夹');
    return [name,new TextDecoder().decode(bytes)];
  }));
  const modules=new Map(),textures=new Map();
  for(const [name,source] of sources){
    const prefix=name.slice(0,name.lastIndexOf('/')+1);
    const code=source.replace(/(\bfrom\s*['"])(\.{1,2}\/[\w./-]+\.js)(?:\?[^'"]*)?(['"])/g,(_,a,path,b)=>{
      const url=modules.get(new URL(path,'https://offline.invalid/'+prefix).pathname.slice(1));
      if(!url)throw Error('缺少依赖 '+path);
      return a+url+b;
    });
    const shim=name==='main.js'?'const fetch=window.campusFileFetch;\n':'';
    modules.set(name,URL.createObjectURL(new Blob([shim,code],{type:'text/javascript'})));
  }
  const resource=path=>path.slice(6).split(/[?#]/,1)[0];
  const T=await import(modules.get('vendor/three.js'));
  T.DefaultLoadingManager.setURLModifier(path=>{
    if(!path.startsWith('./web/'))return path;
    const key=resource(path);
    if(!textures.has(key))textures.set(key,URL.createObjectURL(file(key)));
    return textures.get(key);
  });
  window.campusFileFetch=async(path,options)=>{
    options?.signal?.throwIfAborted();
    return new Response(file(resource(path)));
  };
  return modules.get('main.js');
}

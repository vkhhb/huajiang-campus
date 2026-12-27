// Photos stay in this browser. Keep thumbnails separate from full-size JPEGs.
let opening;
function database(){
 if(!opening)opening=new Promise((resolve,reject)=>{
  const q=indexedDB.open('huajiang-campus-photographs',1);
  q.onupgradeneeded=()=>{
   q.result.createObjectStore('album',{autoIncrement:true});
   q.result.createObjectStore('photos')
  };
  q.onerror=()=>reject(q.error);
  q.onsuccess=()=>{
   const db=q.result;
   db.onversionchange=()=>{db.close();opening=null};
   resolve(db)
  }
 }).catch(e=>{opening=null;throw e});
 return opening
}
async function store(write,action){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['album','photos'],write?'readwrite':'readonly');
  let result;
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(tx.error||new Error('album'));
  action(tx.objectStore('album'),tx.objectStore('photos'),value=>{result=value})
 })
}
function stamp(date){
 const two=n=>String(n).padStart(2,'0');
 return [date.getFullYear(),two(date.getMonth()+1),two(date.getDate())].join('.')+'  '+
  [date.getHours(),date.getMinutes(),date.getSeconds()].map(two).join(':')
}
function jpeg(canvas,quality){
 return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('JPEG')),'image/jpeg',quality))
}
async function saveFrame(source,selfie){
 // Copy in the render callback, before WebGL discards its drawing buffer.
 const when=stamp(new Date()),canvas=document.createElement('canvas');
 const w=canvas.width=source.width,h=canvas.height=source.height;
 if(!w||!h)throw new Error('empty');
 const ctx=canvas.getContext('2d',{alpha:false});
 ctx.drawImage(source,0,0);
 const size=Math.max(11,Math.round(Math.min(w*.034,h*.033))),pad=Math.round(size*.92);
 ctx.save();ctx.font='600 '+size+'px "Segoe UI", Arial, sans-serif';
 ctx.textAlign='right';ctx.textBaseline='bottom';ctx.lineJoin='round';
 ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=size*.18;ctx.shadowOffsetY=size*.055;
 ctx.strokeStyle='rgba(18,21,24,.54)';ctx.lineWidth=Math.max(1,size*.075);
 ctx.strokeText(when,w-pad,h-pad);ctx.fillStyle='#fffaf0';ctx.fillText(when,w-pad,h-pad);ctx.restore();
 const small=document.createElement('canvas'),scale=Math.min(1,320/Math.max(w,h));
 small.width=Math.round(w*scale);small.height=Math.round(h*scale);
 small.getContext('2d').drawImage(canvas,0,0,small.width,small.height);
 const [photo,thumb]=await Promise.all([jpeg(canvas,.95),jpeg(small,.82)]);
 const item={when,thumb,w,h,mode:selfie?'自拍':'风景'};
 await store(true,(album,photos)=>{
  const req=album.add(item);
  req.onsuccess=()=>photos.add(photo,req.result)
 });
 return item
}
const css=`
body.hjShooting>:not(.hjScene):not(#hjCamera):not(#hjAlbum):not(#kit76){display:none!important}
#hjCamera,#hjAlbum{font:500 14px/1.45 system-ui,sans-serif;letter-spacing:0;color:#fff}
#hjCamera [hidden],#hjAlbum [hidden],#hjCamera[hidden]{display:none!important}
#hjCamera{position:fixed;inset:0;pointer-events:none;z-index:160;text-shadow:none;user-select:none}
#hjCamera button,#hjAlbum button{font:inherit;border:0;border-radius:24px;cursor:pointer;padding:9px 16px;line-height:1.4;color:inherit;background:#142123cf;pointer-events:auto;white-space:nowrap}
#hjCamera button:hover{background:#152422}
#hjCamera button:focus-visible,#hjAlbum button:focus-visible{outline:3px solid #ffa25b}
#hjCamera .top,#hjAlbum header,#hjAlbum footer{display:flex;align-items:center;justify-content:space-between;gap:10px}
#hjCamera .top{margin:max(18px,env(safe-area-inset-top)) 4vw 0}
#hjCamera .mode{display:flex;gap:3px;padding:4px;border-radius:28px;background:#122125d9}
#hjCamera .mode button{background:none;font-weight:650;padding:7px 16px}
#hjCamera .mode [aria-pressed=true]{color:#412404;background:#ffbd77}
#hjCamera .poses{position:absolute;top:max(18px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:2px;background:#122125d9;border-radius:26px;padding:4px}
#hjCamera .poses button{padding:7px 13px;font-weight:600;background:none}
#hjCamera .poses button:hover{background:#ffffff24}
#hjCamera .poses button[aria-pressed=true]{background:#ffbd77;color:#412404}
#hjCamera .poses span{font:600 11px system-ui;opacity:.72;margin-right:5px}
@media(max-width:800px){#hjCamera .poses{top:calc(max(18px,env(safe-area-inset-top)) + 50px)}#hjCamera .poses button{padding:6px 10px}}
@media(max-width:520px),(max-height:520px){#hjCamera .poses span{display:none}}
@media(max-height:520px) and (min-width:680px){#hjCamera .poses{top:10px}}
#hjCamera .bottom{position:absolute;left:50%;bottom:max(17px,env(safe-area-inset-bottom));transform:translateX(-50%);text-align:center}
#hjCamera .strip{display:flex;align-items:center;gap:20px;justify-content:center}
#hjCamera .strip>button:not(.release){width:80px;padding:9px 6px}
#hjCamera .strip .release{width:62px;height:62px;border:4px solid white;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 4px #242521,0 3px 16px #0006}
#hjCamera .strip .release:active,#hjCamera .strip .release:disabled{background:#ff8f3f}
#hjCamera .help,#hjCamera output{display:inline-block;padding:5px 13px;background:#142123c9;border-radius:15px;white-space:nowrap;font-size:12px;margin-top:10px}
#hjCamera output{position:absolute;top:20%;left:50%;transform:translateX(-50%);font-size:14px;background:#142123e8;max-width:86vw;white-space:normal}
#hjCamera .finder{position:absolute;left:50%;top:50%;width:44px;height:32px;transform:translate(-50%,-50%);border:1.5px solid #ffffffce;box-shadow:0 0 4px #0003;clip-path:polygon(0 0,22% 0,22% 100%,78% 100%,78% 0,100% 0,100% 30%,0 30%,0 70%,100% 70%,100% 100%,0 100%)}
#hjAlbum{background:#fffcf8;color:#372c23;border:none;border-radius:20px;width:min(94vw,980px);max-width:96vw;padding:0;max-height:90dvh;box-shadow:0 16px 80px #0005}
#hjAlbum[open]{display:flex;flex-direction:column}
#hjAlbum::backdrop{background:#10181bba}
#hjAlbum header,#hjAlbum footer{padding:14px 20px;flex-wrap:wrap}
#hjAlbum header{border-bottom:1px solid #eddfd4}
#hjAlbum strong{font-size:19px}
#hjAlbum small{display:block;color:#796656}
#hjAlbum button{background:#f6ebdf;color:#523619;font-weight:600}
#hjAlbum button:hover{background:#ffe1c3}
#hjAlbum .primary{background:#dd570a;color:white}
#hjAlbum .del{color:#a73324}
#hjAlbum .grid{padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:14px;overflow:auto}
#hjAlbum .grid button{padding:0;border-radius:12px;text-align:left;overflow:hidden;background:#f6ede3}
#hjAlbum img{display:block;width:100%;position:static}
#hjAlbum .grid img{aspect-ratio:16/9;object-fit:contain;background:#231e1b}
#hjAlbum .grid span{display:block;padding:9px 12px;font-size:12px;white-space:normal}
#hjAlbum .photo{width:100%;min-height:0;object-fit:contain;background:#181c1c}
#hjAlbum .note{text-align:center;padding:36px 10px}
#hjAlbum footer{justify-content:center;border-top:1px solid #edded0}
@media(max-width:580px),(max-height:520px){#hjCamera .help{display:none}#hjAlbum header,#hjAlbum footer{padding:8px;gap:5px}#hjAlbum button{padding:7px 10px;font-size:12px}#hjCamera .top{margin:10px}#hjCamera .strip{gap:12px}}
`;

export function createCamera({canvas,mode,zoom,exit,reset}){
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 canvas.classList.add('hjScene');
 const hud=document.createElement('div'),album=document.createElement('dialog');
 hud.id='hjCamera';hud.hidden=true;album.id='hjAlbum';album.setAttribute('aria-label','校园相册');
 hud.innerHTML=`<div class="top"><div class="mode"><button>风景</button><button>自拍</button></div><button class="leave">退出 Esc</button></div>
  <div class="poses" role="group" aria-label="自拍姿势" hidden></div>
  <div class="finder"></div><output hidden aria-live="polite"></output>
  <div class="bottom"><div class="strip"><button class="photos">相册 O</button><button class="release" aria-label="拍照" title="拍照 G"></button><button class="zoom">1×</button></div>
  <div class="help">拖动取景　V 切换镜头　G 拍照　滚轮变焦</div></div>`;
 album.innerHTML=`<header><div><strong>校园相册</strong><small></small></div><button class="back"></button></header>
  <div class="grid"></div><div class="note" aria-live="polite"></div><img hidden class="photo" alt="校园照片">
  <footer hidden><button class="prev">上一张</button><button class="next">下一张</button><button class="download primary">下载原图</button><button class="del">删除</button></footer>`;
 document.body.append(hud,album);
 const el=s=>album.querySelector(s),preview=el('.photo'),grid=el('.grid'),note=el('.note'),footer=el('footer');
 const shutter=hud.querySelector('.release'),toast=hud.querySelector('output'),buttons=hud.querySelectorAll('.mode button');
 let selfie=false,level=0,pending=false,busy=false,timer,sequence=0,index=-1,items=[],urls=[],deleting=false;
 const levels=[1,1.5,2,3];
 function message(text){
  toast.hidden=false;toast.textContent=text;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,3000)
 }
 const poses=hud.querySelector('.poses');
 const options=[['','自然'],['peace','比耶'],['wave','挥手'],['double','双手比耶']];
 let chosen=0;
 function choose(i){
  chosen=i;
  if(poses.contains(document.activeElement))document.activeElement.blur();
  Array.from(poses.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 }
 options.forEach(([,name],i)=>{
  const b=document.createElement('button');
  b.innerHTML='<span aria-hidden="true">'+(i+1)+'</span>'+name;
  b.setAttribute('aria-keyshortcuts',String(i+1));
  b.onclick=()=>choose(i);poses.append(b)
 });
 choose(0);
 function switchMode(value){
  poses.hidden=!value;
  selfie=value;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(value))));
  mode(value);setZoom(0)
 }
 function setZoom(i){
  level=Math.min(levels.length-1,Math.max(0,i));
  hud.querySelector('.zoom').textContent=levels[level]+'×';zoom(levels[level])
 }
 function release(){
  if(!busy&&!album.open&&!hud.hidden){pending=true;shutter.disabled=true}
 }
 function frame(){
  if(!pending)return;
  pending=false;busy=true;
  hud.animate([{background:'#fff8'},{background:'#fff0'}],{duration:175});
  saveFrame(canvas,selfie).then(()=>message('已保存到校园相册')).catch(e=>{
   message(e.name==='QuotaExceededError'?'空间不足，请清理相册后重试':'保存失败，请允许浏览器使用本地存储')
  }).finally(()=>{busy=false;shutter.disabled=false})
 }
 function clear(){
  sequence++;preview.hidden=footer.hidden=note.hidden=grid.hidden=true;
  preview.removeAttribute('src');grid.replaceChildren();
  for(const u of urls)URL.revokeObjectURL(u);
  urls=[];deleting=false;el('.del').textContent='删除'
 }
 function url(blob){const u=URL.createObjectURL(blob);urls.push(u);return u}
 function notice(text){note.textContent=text;note.hidden=false}
 function close(){
  clear();album.close();items=[];index=-1;reset()
 }
 async function list(){
  clear();index=-1;const seq=sequence;
  el('strong').textContent='校园相册';el('small').textContent='仅保存在此浏览器，清除网站数据会移除照片';
  el('.back').textContent='继续拍摄';
  try{
   const records=await store(false,(table,_,done)=>{
    const data=[],req=table.openCursor(null,'prev');
    req.onsuccess=()=>{const c=req.result;if(c){data.push({...c.value,id:c.key});c.continue()}else done(data)}
   });
   if(seq!==sequence)return;
   items=records;el('strong').textContent='校园相册 · '+records.length;
   if(!items.length){notice('还没有照片，按 G 拍下第一张校园留影吧。');return}
   grid.hidden=false;
   items.forEach((item,i)=>{
    const b=document.createElement('button'),img=new Image(),caption=document.createElement('span');
    img.loading='lazy';img.alt='';img.src=url(item.thumb);
    caption.textContent=item.mode+' · '+item.when;
    b.append(img,caption);b.onclick=()=>detail(i);grid.append(b)
   })
  }catch{if(seq===sequence)notice('无法读取相册，请检查浏览器的本地存储权限。')}
 }
 async function detail(i){
  if(!items.length)return;
  clear();const seq=sequence;
  index=(i+items.length)%items.length;const item=items[index];
  el('strong').textContent=item.mode+' · '+(index+1)+' / '+items.length;
  el('small').textContent=item.when+'　'+item.w+' × '+item.h;
  el('.back').textContent='返回相册';
  try{
   const blob=await store(false,(_,photos,done)=>{
    const q=photos.get(item.id);q.onsuccess=()=>done(q.result)
   });
   if(seq!==sequence)return;
   preview.src=url(blob);preview.hidden=footer.hidden=false;
   el('.prev').hidden=el('.next').hidden=items.length<2
  }catch{if(seq===sequence)notice('照片无法加载，请返回相册刷新。')}
 }
 function back(){if(index<0)close();else list()}
 function open(){
  if(busy||pending){message('照片正在保存，请稍候');return}
  if(album.open)return;
  reset();album.showModal();list()
 }
 el('.back').onclick=back;album.oncancel=e=>{e.preventDefault();back()};
 el('.next').onclick=()=>detail(index+1);el('.prev').onclick=()=>detail(index-1);
 el('.download').onclick=()=>{
  const a=document.createElement('a');a.href=preview.src;
  a.download='花江校区-'+items[index].mode+'-'+items[index].when.replace(/[^0-9]/g,'')+'-'+items[index].id+'.jpg';a.click()
 };
 el('.del').onclick=async()=>{
  if(!deleting){deleting=true;el('.del').textContent='确认删除';return}
  const id=items[index].id,seq=sequence;
  try{
   await store(true,(table,photos)=>{table.delete(id);photos.delete(id)});
   if(seq===sequence)list()
  }catch{if(seq===sequence)notice('删除失败，请重试')}
 };
 buttons[0].onclick=()=>switchMode(false);buttons[1].onclick=()=>switchMode(true);
 hud.querySelector('.zoom').onclick=()=>setZoom((level+1)%levels.length);
 hud.querySelector('.leave').onclick=exit;hud.querySelector('.photos').onclick=open;shutter.onclick=release;
 return {
  get gesture(){return selfie?options[chosen][0]:''},
  get selfie(){return selfie},get browsing(){return album.open},
  start(){document.body.classList.add('hjShooting');hud.hidden=false;toast.hidden=true;switchMode(false)},
  stop(){
   if(album.open)close();
   document.body.classList.remove('hjShooting');hud.hidden=true;pending=false;shutter.disabled=busy
  },
  frame,scroll:delta=>setZoom(level+Math.sign(-delta)),
  key(e){
   if(e.ctrlKey||e.code==='Tab'&&!album.open)return false;
   if(album.open&&(e.code==='Tab'||e.code==='Enter'||e.code==='Space')){e.stopImmediatePropagation();return true}
   if(!album.open&&/^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code))return false;
   e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return true;
   if(album.open){
    if(e.code==='Escape')back();
    else if(e.code==='KeyO')close();
    else if(index>=0&&e.code==='ArrowRight')detail(index+1);
    else if(index>=0&&e.code==='ArrowLeft')detail(index-1)
   }else if(selfie&&/^(Digit|Numpad)[1-4]$/.test(e.code))choose(Number(e.code.slice(-1))-1);
   else if(e.code==='KeyV')switchMode(!selfie);
   else if(e.code==='KeyG'||e.code==='Space'||e.code==='Enter')release();
   else if(e.code==='KeyO')open();
   else if(e.code==='Escape')exit();
   return true
  }
 }
}

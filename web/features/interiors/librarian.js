import * as T from '../../vendor/three.js';

// The service desk looks east toward the entry. Keep the attendant independent
// of the outdoor crowd limit and of the battle roster.
export function librarian({level,zones,block,origin,part,batch,labelSign,student,upload}){
 const x=231.83,y=181;
 block(x,y,.59,.65);
 const uniform=()=>new T.MeshStandardMaterial({roughness:.68,emissive:0x292420});
 const body={
  box:batch(new T.BoxGeometry(),76,uniform()),
  ball:batch(new T.SphereGeometry(1,16,12),90,uniform()),
  bone:batch(new T.CylinderGeometry(.79,1,1,12),24,uniform())
 };
 for(const m of Object.values(body)){
  m.name='图书馆 · 服务台管理员';m.userData.libraryDecor=true
 }
 origin(x,y,-Math.PI/2,level);
 for(const side of [-1,1])part(body.box,0x66716c,side*.61,2.98,.04,.019,1.18,.019);
 part(body.box,0x14645e,0,2.22,.04,1.67,.37,.04);
 labelSign('图书管理员',0,2.22,.066,1.38,.249,'#fffef0');
 const fixedParts=body.box.count;
 const clerk={id:16,paused:true,stride:0,appearance:{
  shirt:()=>0x1c6568,
  pose(side,h,t,elbow,hand){
   elbow.set(side*.238,h+.182,-.067);
   hand.set(side*.101,h+.23,-.268);
   if(side>0&&wave>0){
    elbow.x+=wave*.124;
    hand.x+=wave*(.32+Math.sin(phase*9)*.067);
    hand.y+=wave*.207
   }
  },
  equipment(a,paint,ball,box,h){
   paint(ball,0x2c2425,0,h+.874,.144,.102,.09,.105);
   for(const side of [-1,1])paint(box,0xcdb778,side*.044,h+.432,-.164,.012,.255,.01,0,0,-side*.31);
   paint(box,0xfdf8e7,0,h+.272,-.173,.098,.104,.011);
   paint(box,0x246076,0,h+.297,-.181,.084,.026,.007)
  }
 }};
 const guide=document.createElement('aside'),toggle=document.createElement('button'),list=document.createElement('div');
 guide.id='libraryGuide';guide.hidden=true;
 toggle.type='button';list.hidden=true;
 function expand(v){
  list.hidden=!v;toggle.setAttribute('aria-expanded',String(v));
  toggle.textContent='图书管理员　'+(v?'收起指引':'馆藏指引')+(inMatch?'':'　E')
 }
 toggle.onclick=()=>expand(list.hidden);
 const title=document.createElement('p');title.textContent='从总台向东走到楼梯，沿台阶上楼。';
 list.append(title);
 for(const [i,row] of zones.entries()){
  const line=document.createElement('p'),num=document.createElement('b');
  num.textContent=i+1+'F';line.append(num);
  for(const [k,text] of row.entries()){
   const zone=document.createElement('span');
   zone.textContent='ABC'[k]+' 区　'+text;
   line.append(zone)
  }
  list.append(line)
 }
 guide.append(toggle,list);document.body.append(guide);
 let near=false,inMatch=false,phase=0,wave=0,last=-1;
 function update(floor,px,py,match,blocked){
  const distance=Math.hypot(px-x,py-y),now=performance.now()/1000;
  const close=!blocked&&floor===1&&distance<(near?5.5:4.9);
  if(inMatch!==match||near!==close){
   inMatch=match;near=close;guide.hidden=!near;expand(false);
   if(near)last=now
  }
  if(floor!==1)return;
  if(distance>40&&body.ball.count)return;
  phase=now-last;
  wave=near&&phase<2.4?Math.min(1,phase*4,(2.4-phase)*3):0;
  origin(x,y,Math.PI/2+Math.atan2(y-py,Math.max(.5,px-x))*.46,level);
  body.box.count=fixedParts;body.ball.count=body.bone.count=0;
  student(clerk,body);
  for(const m of Object.values(body))upload(m)
 }
 return {update,consult(){if(near&&!inMatch){expand(list.hidden);return true}},dispose:()=>guide.remove()}
}

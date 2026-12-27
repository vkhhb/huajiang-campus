export function fish74Impl({shore74,foot74,finishFish74,fight99,letter100,announce,target74,px,py,catchProfile99,aim},){
 const S=shore74,c=S.cast;
 if(!foot74()||S.wet)return;
 if(c){
  if(c.landed)return;
  if(!c.hooked){
   const d=S.clock-c.start-c.wait;
   if(d<0||d>c.window){finishFish74(d<0?'提竿太早，等浮漂下沉再提竿':'鱼儿游走了');return}
   c.hooked=c.pull=c.last=S.clock;c.tension=.26;c.progress=.08;c.kick=0;c.next=S.clock+.62;
   S.lastScan=-1;return
  }
  if(S.clock-c.pull<.18)return;
  fight99(c);c.pull=S.clock;
  c.tension+=.17+.102*c.strength+.027*Math.random();
  if(c.tension>=1){finishFish74('鱼线绷断了，下次放慢收线');return}
  c.progress+=(.26+.055*Math.random())/(1+c.strength*1.15);
  if(c.progress<1)return;
  S.catchCount++;c.landed=S.clock;letter100.unlock(0);
  announce('钓到'+c.name+' · '+c.kg.toFixed(2)+' kg，本次共 '+S.catchCount+' 条');return
 }
 const q=target74();
 if(!q){announce('靠近湖岸或花江，朝开阔水面抛竿');return}
 S.cast={...q,x:px,y:py,start:S.clock,...catchProfile99(q.b.id===13)};
 aim(q.a);S.lastScan=-1
}

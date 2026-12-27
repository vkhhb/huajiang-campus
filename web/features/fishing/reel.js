export function fight99Impl({shore74,clamp},c){
 const now=shore74.clock;
 const dt=Math.min(.25,Math.max(0,now-c.last));c.last=now;
 if(now>=c.next){
  c.kick=(.11+.2*Math.random())*(.45+c.strength*.6);
  c.next=now+.82+Math.random()*1.6
 }
 c.tension=clamp(c.tension+dt*(c.kick-.29),0,1.1);
 c.kick*=Math.exp(-dt*3);
 if(now-c.pull>1.5)c.progress=Math.max(0,c.progress-dt*(.035+c.strength*.035))
}

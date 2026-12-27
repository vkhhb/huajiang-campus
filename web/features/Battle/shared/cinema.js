// Story states use the simulation clock. No timers run behind a paused overlay.
export function makeCinema(){
 const panel=document.createElement('section');
 panel.id='missionFilm';panel.hidden=true;panel.setAttribute('role','status');
 document.body.append(panel);
 function play(mission,index,score){
  const {tint,sky,dusk,scenes,art}=mission.story;
  const [label,title,line,task]=scenes[index],ending=index>=3;
  const facade=Array.from({length:13},(_,i)=>'<path d="M'+(i*28+7)+' 0v91" stroke="#344f64" stroke-width="15" stroke-dasharray="15 9"/>').join('');
  const blocks=[[-60,166],[320,212],[706,181]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path fill="#223c50" d="M0 0l52 -28h260l52 28v137H0Z"/>'+facade+'</g>').join('');
  const crew=[0,1,2].map(j=>'<g transform="translate('+(95+96*j)+' 380) scale('+(j===1?1.4:1.12)+')" fill="#0d1d2b"><circle cy="-116" r="18"/><rect x="-30" y="-99" width="60" height="80" rx="17"/><path d="M-22-39h44l8 46h-60Z"/><rect x="-18" y="-85" width="36" height="49" rx="8" fill="#213448"/><path d="M-12-71h24" stroke="'+tint+'" stroke-width="4"/></g>').join('');
  panel.style.setProperty('--accent',tint);
  panel.innerHTML=`<div class="missionShot">
   <svg viewBox="0 0 1024 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="missionSky" x2="0" y2="1"><stop stop-color="${index===3?'#4a9dae':sky}"/><stop offset=".76" stop-color="${index===3?'#ffe5ac':dusk}"/></linearGradient></defs>
    <rect width="1024" height="380" fill="url(#missionSky)"/><circle cx="810" cy="114" r="53" fill="#fff6ca" opacity=".76"/>
    <path d="M0 116Q67 11 114 102T238 116Q289 9 345 111T459 120Q512 69 550 131T663 87Q673 65 727 142T894 125Q955 13 1024 95V300H0Z" fill="#263b54" opacity=".51"/>
    ${blocks}<path d="M0 288H1024V380H0Z" fill="#162b39"/><path d="M152 380L461 288H552L990 380" fill="#4a5364"/>${art(index)}${crew}
   </svg>
   <div class="filmLine"><small>${mission.name}　/　${label}</small><h2>${title}</h2><p>${line}</p><b>${task}</b></div>
   <footer><span>${ending?'小队击退 '+score+' 个目标':'花江校区　·　0'+(index+1)+' / 03'}</span><span>空格或点击${ending?'结束':'跳过'} ›</span></footer>
  </div>`;
  panel.hidden=false
 }
 return {play,hide(){panel.hidden=true;panel.replaceChildren()}}
}
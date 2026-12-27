export function cue78Impl({audio78,kit76,atlas},kind,step){
 const {ctx,loop:l,muted}=audio78;
 let gate=l?.gate??(audio78.on&&['pistol','rifle','latch','impact88','land','round','footfall','jump','canopy','brake','enginePass','door','hurt','breath'].includes(kind)?audio78.master:null);
 if(!ctx||muted||!gate||document.hidden||kit76.open||atlas.open)return;
 const t=ctx.currentTime;
 function hit(type,f,to,vol,len,delay=0){
  const n=type==='noise'?ctx.createBufferSource():ctx.createOscillator();
  const gain=ctx.createGain(),start=t+delay;
  let hz;
  if(type==='noise'){
   n.buffer=audio78.noise;const filter=ctx.createBiquadFilter();filter.type='lowpass';
   n.connect(filter).connect(gain);hz=filter.frequency
  }else{n.type=type;n.connect(gain);hz=n.frequency}
  hz.setValueAtTime(f,start);hz.exponentialRampToValueAtTime(to,start+len);
  gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(vol,start+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,start+len);
  gain.connect(gate);n.start(start);n.stop(start+len+.02)
 }
 if(kind==='jump'){hit('noise',710,198,.118,.22);hit('triangle',119,61,.054,.14);return}
 if(kind==='canopy'){hit('noise',3200,485,.32,.37);hit('sine',138,47,.31,.31);hit('noise',1540,331,.17,.55,.12);return}
 if(kind==='brake'){hit('noise',2600,350,.24,.34);hit('triangle',611,142,.033,.29);return}
 if(kind==='door'){hit('noise',1200,165,.32,.21);hit('sine',118,36,.38,.24);hit('noise',2220,310,.119,.13,.065);return}
 if(kind==='hurt'){hit('noise',1270,137,.22,.2);hit('sine',114,53,.2,.22);return}
 if(kind==='breath'){hit('noise',550,286,.066,.6);hit('noise',720,215,.095,.66,.55);return}
 if(kind==='footfall'||kind==='enginePass'){
  if(ctx.createStereoPanner){
   const pan=ctx.createStereoPanner();pan.pan.value=step.pan;pan.connect(gate);gate=pan
  }
  const v=step.gain,f=step.indoor?2300:1150;
  if(kind==='enginePass'){
   const rpm=68+step.speed*5;
   hit('triangle',rpm,rpm*.93,.162*v,.47);hit('noise',780,296,.178*v,.38);
   hit('sine',rpm*.69,rpm*.68,.136*v,.4,.065);return
  }
  hit('sine',step.left?147:135,59,v*.23,.137);
  hit('noise',f,240,v*.15,.093);
  hit('noise',f*.63,190,v*.093,.118,.045);
  if(step.indoor)hit('noise',910,220,v*.041,.15,.083);
  return
 }
 if(kind==='pistol'||kind==='rifle'){
  const short=kind==='rifle';
  hit('noise',short?4300:3000,320,.24,short?.097:.16);
  hit('triangle',short?330:220,68,.13,.114);return
 }
 if(kind==='horn'){for(const f of [340,429])hit('triangle',f,f,.15,.58);return}
 if(kind==='impact88'){
  hit('sine',118,32,.44,.63);hit('noise',3400,185,.56,.56);
  hit('noise',970,95,.22,.74,.09);hit('noise',4600,700,.08,.24,.18);return
 }
 if(kind==='round'){hit('sine',156,35,.46,.62);hit('noise',4300,100,.59,.76);hit('noise',1700,300,.19,.25,.21);return}
 if(kind==='step'||kind==='land'){
  const thud=kind==='land';hit('sine',thud?129:183,54,thud?.36:.23,.24);
  hit('noise',2700,410,thud?.27:.16,.18);hit('triangle',555,197,.046,.13,.039);return
 }
 if(kind==='lift'){hit('noise',290,3100,.36,.56);hit('sine',95,351,.14,.42);return}
 hit('noise',3100,660,.145,.12);hit('triangle',460,205,.046,.105,.054)
}

export function motor78Impl({audio78,cue78},id){
 const a=audio78,c=a.ctx,t=c.currentTime;
 const l=a.loop={id,sources:[],gate:c.createGain(),last:-1,step:0,air:false};
 l.gate.connect(a.master);
 const noise=c.createBufferSource();noise.buffer=a.noise;noise.loop=true;
 const filter=c.createBiquadFilter(),wind=c.createGain(),motor=c.createGain(),pulse=c.createGain();
 const fan=id==='heli'||id==='drone',jet=id==='fighter'||id==='jet'||id==='mech';
 filter.type='lowpass';filter.Q.value=.45;wind.gain.value=motor.gain.value=0;
 noise.connect(filter).connect(wind).connect(pulse);
 motor.connect(pulse);pulse.connect(l.gate);
 function osc(type,output){
  const o=c.createOscillator();o.type=type;o.connect(output);l.sources.push(o);return o
 }
 const a1=osc(fan?'sine':'triangle',motor),a2=osc('sine',motor);
 const mod=c.createGain();mod.connect(pulse.gain);
 const beat=osc('sine',mod);
 mod.gain.value=id==='heli'?.64:id==='tank'?.43:id==='drone'?.16:.09;
 a1.frequency.value=a2.frequency.value=beat.frequency.value=10;
 l.sources.push(noise);for(const node of l.sources)node.start(t);
 l.tune=(level,power)=>{
  if(id==='dive'||id==='swim'){
   setWind(id==='dive'?235+level*90:640+level*610,id==='dive'?.18:.035+level*.12);
   beat.frequency.setTargetAtTime(1.1+level,c.currentTime,.12);mod.gain.value=.36;
   return
  }
  if(id==='fall'||id==='chute'){
   const open=id==='chute';
   setWind(open?615:1650,open?.074:.21);
   return
  }
  function setWind(hz,volume){
   filter.frequency.setTargetAtTime(hz,c.currentTime,.12);wind.gain.setTargetAtTime(volume,c.currentTime,.12)
  }
  const f=id==='boat'?45+level*104:id==='plane'?83:id==='formula'?110+level*319:id==='sport'?67+level*176:id==='drone'?164+level*70:id==='heli'?61+level*20:id==='fighter'?128+level*191:id==='jet'?216+level*123:id==='mech'?84+level*60:id==='tank'?39+level*52:49+level*72;
  const set=(p,v)=>p.setTargetAtTime(v,c.currentTime,.065);
  set(a1.frequency,f);set(a2.frequency,f*(id==='drone'?1.055:fan?2.07:1.493));
  set(beat.frequency,id==='heli'?15+level*5:id==='tank'?6+level*21:id==='drone'?36:8+level*10);
  set(motor.gain,jet?(power||id==='fighter'?.032:id==='mech'?.012:0):id==='drone'?.041+level*.013:.073+.04*level);
  set(filter.frequency,jet?680+level*2500:fan?1140+level*780:450+level*1190);
  set(wind.gain,jet?(power?.29+level*.19:level*.08):id==='tank'?.11+level*.37:fan?.21+level*.15:.086+level*.14)
 };
 if(!['fall','chute','plane','swim','dive','boat'].includes(id))cue78('latch');return l
}

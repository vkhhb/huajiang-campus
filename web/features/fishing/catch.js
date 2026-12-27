export function catchProfile99(river,random=Math.random){
 const table=river?[[37,'鲤鱼',.45,4.6],[29,'鲢鱼',.55,4],[25,'草鱼',.7,6],[9,'青鱼',1.4,9]]:
  [[49,'鲫鱼',.12,1.3],[26,'草鱼',.58,4.8],[20,'鲤鱼',.4,3.9],[5,'鳜鱼',.35,2.6]];
 let roll=random()*100;
 const [,name,min,max]=table.find(([w])=>(roll-=w)<0)||table[0];
 const kg=min+(max-min)*Math.pow(random(),2.1);
 const strength=Math.min(1,Math.sqrt(kg/7));
 const wait=Math.min(15,1.9-3.3*Math.log(1-random()))+strength;
 return {name,kg,strength,wait,window:2.95-.88*strength+.45*random(),phase:random()*6.28,
  nibble:random()<.67?wait-(.65+random()*.65):-5}
}

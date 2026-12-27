import * as T from '../../vendor/three.js';
export function lakeside31Impl({objects,finishMaps,study,climate,cypressMask31,linked,sprays31,invalidate},){
 const path=objects['环湖步道 2'];
 if(path){
  const mat=new T.MeshStandardMaterial({color:0xc19a90,roughness:.92,metalness:0,flatShading:true,side:T.DoubleSide});
  mat.onBeforeCompile=s=>{
   s.uniforms.pebble31={value:finishMaps[3]};s.uniforms.grain31={value:study.noise};s.uniforms.wet31=climate.sky;
   s.vertexShader='varying vec2 path31;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npath31=position.xz;');
   s.fragmentShader='varying vec2 path31;uniform sampler2D pebble31,grain31;uniform vec4 wet31;\n'+s.fragmentShader.replace('#include <lights_physical_fragment>',`
    float aggregate=texture2D(pebble31,path31*.29).r;
    float fleck=texture2D(grain31,path31*.21).r;
    diffuseColor.rgb*=clamp(.74+aggregate*.57+(fleck-.5)*.28,.61,1.23)*(1.-.17*wet31.w);
    roughnessFactor=mix(.94,.59,wet31.w);
    #include <lights_physical_fragment>`)
  };
  path.traverse(o=>{if(o.isMesh){o.material=mat;o.castShadow=false;o.receiveShadow=true}})
 }
 const seasonColors=[
  [0x548035,0x8ca94d,0x72933f],[0x245b36,0x4f803d,0x3a7037],
  [0xb87532,0xcf933f,0x997336],[0x694a32,0x866842,0x74563a]
 ].map(a=>a.map(c=>new T.Color(c)));
 const entries=[],done=new Set(),map=cypressMask31();
 for(const item of linked){
  if(!item.parts[0].name.includes('池杉'))continue;
  const variant=Number(item.parts[0].name.slice(-1))||0;
  for(const [l,o] of item.parts.entries()){
   const g=o.geometry;if(done.has(g))continue;done.add(g);
   const p=g.attributes.position,c=g.attributes.color;
   g.computeBoundingBox();
   const floor=g.boundingBox.min.y,ht=g.boundingBox.max.y-floor;
   const leaves=[],tints=[];
   const zones=Array.from({length:12},()=>[]);
   for(let j=0;j<p.count;j++){
    const x=p.getX(j),y=p.getY(j)-floor,z=p.getZ(j);
    const isLeaf=c.getY(j)>c.getX(j)*1.065&&c.getY(j)>c.getZ(j)*1.08;
    // 所有侧枝同冠幅一起变换，树根和主干中心保持不动。
    const gain=1+(.26+.025*variant)*T.MathUtils.smoothstep(y,.13*ht,.32*ht);
    p.setX(j,x*gain);p.setZ(j,z*gain);
    if(!isLeaf)continue;
    leaves.push(j);
    const v=T.MathUtils.clamp(.53+c.getY(j)*1.67+.10*y/ht,.56,1.24);
    tints.push(v);zones[Math.min(11,Math.floor(12*y/ht))].push(j)
   }
   p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
   const spray=l===0?sprays31(o,zones,map,variant):null;
   entries.push({spray,c,leaves:Uint32Array.from(leaves),tints:Float32Array.from(tints),variant})
  }
  item.bounds.radius*=1.16
 }
 let last=-1,job=0;
 climate.updateCypress31=season=>{
  if(season===last)return;
  const initial=last===-1;
  last=season;
  cancelAnimationFrame(job);
  let row=0,i=0;
  function recolor(){
   const until=performance.now()+1.4;
   while(row<entries.length){
    const {spray,c,leaves,tints,variant}=entries[row],col=seasonColors[season][variant];
    const end=Math.min(leaves.length,i+8192);
    for(;i<end;i++){
     const k=tints[i];c.setXYZ(leaves[i],col.r*k,col.g*k,col.b*k)
    }
    if(i===leaves.length){
     if(spray){spray.color.copy(col).multiplyScalar(1.13);spray.visible=season!==3}
     c.needsUpdate=true;invalidate();row++;i=0
    }
    if(!initial&&performance.now()>=until){job=requestAnimationFrame(recolor);return}
   }
  }
  recolor()
 };
 climate.updateCypress31(climate.season)
}

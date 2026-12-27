import * as T from '../../vendor/three.js';

// Walls share vertices with ledges and perpendicular walls in the packed mesh.
// Interpolating vertex normal offsets across those faces bends shadow coordinates.
// Project the receiver offset with the untextured face normal at the fragment.
const installed=new WeakSet();
export function alignFacadeShadow(m){
 if(!m?.isMeshStandardMaterial||installed.has(m))return;
 installed.add(m);
 const before=m.onBeforeCompile,key=m.customProgramCacheKey();
 const vertex=T.ShaderChunk.shadowmap_vertex.replace(
  /worldPosition \+ vec4\( shadowWorldNormal \* directionalLightShadows\[ i \]\.shadowNormalBias, 0 \)/,'worldPosition');
 const lights=T.ShaderChunk.lights_fragment_begin.replace('vDirectionalShadowCoord[ i ]',
  '( vDirectionalShadowCoord[ i ] + directionalShadowMatrix[ i ] * vec4( wallReceiver * directionalLightShadow.shadowNormalBias, 0.0 ) )');
 m.customProgramCacheKey=()=>key+'-face-receiver-1';
 m.onBeforeCompile=function(s,r){
  before.call(this,s,r);
  s.vertexShader=s.vertexShader.replace('#include <shadowmap_vertex>',vertex);
  s.fragmentShader=s.fragmentShader.replace('#include <shadowmap_pars_fragment>',`
   #include <shadowmap_pars_fragment>
   #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
   #endif
  `).replace('#include <lights_fragment_begin>',`
   #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 wallReceiver = inverseTransformDirection(nonPerturbedNormal,viewMatrix);
   #endif
   ${lights}
  `);
 };
 m.needsUpdate=true
}
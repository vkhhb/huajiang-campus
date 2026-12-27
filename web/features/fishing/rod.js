import {fishModel} from './species.js?v=37640affec28';
import * as T from '../../vendor/three.js';
const V=T.Vector3;
export function setupRod74Impl({shore74,group,scene,piece},){
 const S=shore74,o=S.rod=group(scene);
 o.name='湖畔 · 钓具和渔获';o.visible=false;
 S.sections=Array.from({length:7},(_,i)=>piece(o,'tube',i===5?0xb77542:0x473628,0,0,0,.033-.003*i,1,.033-.003*i));
 S.ripple=new T.Mesh(new T.RingGeometry(.91,1,36),new T.MeshBasicMaterial({color:0xc3f3ff,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide}));
 S.ripple.rotation.x=-Math.PI/2;o.add(S.ripple);
 S.handle=piece(o,'tube',0xb57d42,0,0,0,.055,1,.055);
 S.line=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:13},()=>new V())),new T.LineBasicMaterial({color:0xd1ece9,transparent:true,opacity:.87}));
 S.line.frustumCulled=false;o.add(S.line);
 const f=S.float=group(o);piece(f,'ball',0xe55334,0,0,0,.129,.23,.129);piece(f,'tube',0xffefbd,0,.156,0,.035,.17,.035);
 S.fish=group(o);S.animateFish=fishModel(S.fish,piece);
}

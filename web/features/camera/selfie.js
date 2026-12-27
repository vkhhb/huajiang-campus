import * as T from '../../vendor/three.js';

// Hand space starts at the wrist, with the palm facing the selfie lens (-Z).
// Build only on first use. Both avatars reuse the same small rounded meshes.
let palmGeometry,fingerGeometry;
function makeHand(j,frog){
 const root=new T.Group(),fingers=[];
 const size=frog?1.29:1;
 root.scale.setScalar(size);
 j.hand.parent.add(root);
 function part(geometry,x,y,z,w,h,d,angle=0){
  const mesh=new T.Mesh(geometry,j.hand.material);
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.z=angle;root.add(mesh);
  return mesh
 }
 palmGeometry??=new T.SphereGeometry(1,12,8);
 fingerGeometry??=new T.CapsuleGeometry(.5,1,4,10);
 part(palmGeometry,0,.043,0,.061,.061,.036);
 for(let i=0;i<5;i++)fingers.push(part(fingerGeometry,0,0,0,1,1,1));
 function finger(i,x,y,z,width,length,tilt){
  const mesh=fingers[i],half=length*.5;
  mesh.scale.set(width,half,width);
  mesh.position.set(j.s*(x+Math.sin(tilt)*half),y+Math.cos(tilt)*half,z);
  mesh.rotation.z=-j.s*tilt
 }
 function configure(wave){
  if(wave){
   finger(0,-.033,.036,-.004,.032,.072,-.91);
   finger(1,-.033,.071,0,.028,.098,-.25);
   finger(2,-.009,.076,0,.028,.106,-.055);
   finger(3,.016,.074,0,.027,.096,.14);
   finger(4,.037,.057,0,.025,.086,.36)
  }else{
   finger(0,-.039,.042,-.031,.032,.079,1.22);
   finger(1,-.022,.073,0,.032,.122,-.42);
   finger(2,.004,.076,0,.032,.124,.41);
   finger(3,.024,.066,-.023,.031,.046,-.18);
   finger(4,.043,.05,-.016,.029,.041,-.13)
  }
 }
 return {root,configure}
}

export function poseHand(j,elbow,wrist,gesture,frog=false){
 const s=j.s;
 if(!gesture||s<0&&gesture!=='double'){
  if(j.photoHand?.root.visible){
   j.photoHand.root.visible=false;j.hand.visible=true;
   if(j.thumb)j.thumb.visible=true
  }
  return
 }
 const hand=j.photoHand??=makeHand(j,frog),wave=gesture==='wave';
 if(hand.wave!==wave){hand.configure(wave);hand.wave=wave}
 hand.root.visible=true;j.hand.visible=false;
 if(j.thumb)j.thumb.visible=false;
 // Keep the forearm length fixed as the wrist sweeps an arc round the elbow.
 const beat=wave?performance.now()*.007:0;
 const swing=Math.sin(beat),angle=wave?.025+.37*swing:-.47;
 if(frog)elbow.set(.537*s,wave?.894:.811,-.23);
 else elbow.set(.414*s,wave?.501:.367,-.149);
 const radius=frog?.268:.231;
 wrist.set(elbow.x+s*radius*Math.sin(angle),elbow.y+radius*Math.cos(angle),elbow.z-(frog?.124:.101));
 hand.root.position.copy(wrist);
 hand.root.rotation.set(-.08,.07*s,wave?-s*.49*Math.sin(beat-.4):s*.11)
}

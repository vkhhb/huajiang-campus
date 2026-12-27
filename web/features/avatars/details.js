import * as T from '../../vendor/three.js';

// Merge fixed accents by attachment point. Eyelids and hair retain their own pivots.
export function dressStudent({head,body,limbs,girl,piece,rod,vehicleMesh}){
 const eyes=new T.Group(),face=new T.Group(),jacket=new T.Group(),ribbons=new T.Group();
 const fabric=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
 function attach(parent,group,name){
  const mesh=vehicleMesh(group);mesh.name=name;mesh.material=fabric;parent.add(mesh);return mesh
 }
 const dark=0x273345,light=0xfff6df,stitch=0xffc37e;
 for(const s of [-1,1]){
  const x=s*.056;
  piece(eyes,'ball',0xfff1dc,x,0,-.148,.035,.039,.016);
  piece(eyes,'ball',0x613f31,x,0,-.154,.028,.035,.015);
  piece(eyes,'ball',0x231d24,x,.001,-.16,.020,.027,.01);
  piece(eyes,'ball',0xfffdfa,x-.004,.008,-.165,.008,.009,.006);
  piece(face,'ball',0xe19779,.144*s,.011,-.013,.019,.043,.015);
  const cheek=piece(face,'ball',0xe99879,s*.086,-.009,-.126,.04,.014,.009);
  cheek.rotation.y=-s*.65;
  piece(face,'ball',0x493639,s*.126,.073,-.068,.038,.109,.05,-s*.24);
  for(let i=0;i<2;i++)piece(face,'ball',0x543c34,s*(.025+.035*i),.151,-.147+i*.008,.018,.065,.013,-.42);
  rod(jacket,dark,.016,[s*.078,.526,-.06],[0,.443,-.155]);
  piece(jacket,'box',light,.146*s,.369,-.134,.043,.025,.013,-s*.17);
  piece(jacket,'box',dark,.146*s,.363,-.142,.028,.009,.007,-s*.17);
  piece(jacket,'box',stitch,s*.092,.249,.351,.017,.024,.012);
  rod(jacket,0x915842,.009,[s*.126,.266,.32],[s*.12,.185,.334]);
  piece(jacket,'ball',light,.171*s,.278,.227,.044,.033,.056);
  piece(ribbons,'ball',0xffc1a4,.181*s,.015,-.026,.049,.04,.032);
  for(let i=0;i<2;i++)piece(ribbons,'ball',0x583e40,s*(.145+.019*i),-.129,-.011,.013,.163,.013,s*.10);
  const foot=limbs.find(j=>j.s===s).foot;
  piece(foot,'box',light,.065*s,-.055,-.072,.007,.014,.162);
  piece(foot,'box',dark,.066*s,-.039,-.08,.009,.014,.056,.0,.0).rotation.x=.35
 }
 rod(jacket,0x747b7c,.009,[0,.44,-.155],[0,.114,-.144]);
 piece(jacket,'box',0xf1b356,0,.412,-.16,.015,.032,.011);
 piece(jacket,'box',dark,.083,.388,-.15,.061,.062,.012);
 piece(jacket,'box',light,.083,.39,-.157,.041,.026,.006);
 piece(jacket,'box',light,0,.22,.351,.104,.018,.007);
 piece(jacket,'box',dark,0,.219,.355,.055,.008,.004);
 // Rounded piping follows the pack instead of lying on a flat decal.
 function seam(parent,color,r,points){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const m=piece(parent,'tube',color,0,0,0,1,1,1);
  m.geometry=new T.TubeGeometry(curve,Math.max(8,points.length*3),r,6,false)
 }
 const cocoa=0x914628,trim=0xffc586,strap=0x253b50;
 seam(jacket,cocoa,.007,[[-.135,.178,.273],[-.149,.32,.278],[-.133,.448,.28],[-.092,.489,.28],[0,.501,.29],[.092,.489,.28],[.133,.448,.28],[.149,.32,.278],[.135,.178,.273]]);
 seam(jacket,trim,.004,[[-.132,.183,.317],[-.125,.271,.32],[-.091,.294,.337],[0,.299,.342],[.091,.294,.337],[.125,.271,.32],[.132,.183,.317]]);
 // Woven mountain patch and pair of reflective tapes.
 piece(jacket,'box',strap,0,.387,.322,.117,.083,.009);
 for(const s of [-1,1]){
  rod(jacket,light,.008,[s*.045,.368,.329],[0,.41,.329]);
  rod(jacket,0x50c3c1,.007,[s*.024,.368,.33],[0,.39,.33]);
  seam(jacket,strap,.009,[[s*.147,.451,.078],[s*.141,.512,.018],[s*.122,.509,-.091],[s*.124,.465,-.137],[s*.142,.341,-.143]]);
  seam(jacket,light,.004,[[s*.089,.507,-.079],[s*.075,.467,-.133],[s*.026,.429,-.16],[s*.024,.36,-.164]]);
  piece(jacket,'pill',0xc0c8cc,s*.024,.356,-.165,.011,.016,.012);
  piece(jacket,'box',strap,s*.16,.168,.25,.073,.036,.081);
  piece(jacket,'box',light,s*.16,.172,.293,.052,.012,.009);
  for(let i=0;i<4;i++)piece(jacket,'box',trim,s*.117,.19+.018*i,.331,.004,.009,.004);
  const shoes=new T.Group(),foot=limbs.find(j=>j.s===s).foot;
  piece(shoes,'box',0xd3ccc0,0,-.068,-.057,.137,.015,.251);
  piece(shoes,'box',strap,0,-.007,.056,.083,.069,.026);
  for(let i=0;i<5;i++)piece(shoes,'box',strap,0,-.098,.049-i*.051,.123,.012,.025);
  for(let i=0;i<2;i++)piece(shoes,'box',0x4394a1,s*.068,-.031,-.071+i*.029,.009,.042,.012,0,-.55);
  attach(foot,shoes,'鞋跟、鞋边与防滑底纹');
  // Soft overlapping locks follow the temples and taper behind each ear.
  piece(face,'ball',0x382930,s*.136,.077,.016,.053,.142,.119,s*.17,-.24);
  piece(face,'ball',0x4a3433,s*.121,.065,-.077,.042,.11,.033,-s*.21,.32);
  seam(face,0x281e27,.003,[[s*.031,.032,-.157],[s*.051,.043,-.161],[s*.072,.041,-.152],[s*.081,.035,-.147]]);
  piece(face,'ball',0xd78468,s*.146,.002,-.016,.012,.02,.01)
 }
 // Sweep narrow, overlapping strands from the crown down to the nape.
 // Keep the ends uneven so the rear view does not form a horizontal band.
 for(let i=-6;i<=6;i++){
  const a=i*.206,dx=Math.sin(a),dz=Math.cos(a),lift=.009*Math.sin(i*4.1);
  const lock=piece(face,'ball',i%2?0x34272b:0x3b3030,dx*.143,.04+lift,.043+dz*.115,.064,.207+lift,.056);
  lock.rotation.set(.054,a,-.17,'YXZ');
  seam(face,i%2?0x473839:0x4a3a37,.0021,[[dx*.081,.208,.026+dz*.087],[dx*.136,.152,.024+dz*.15],[dx*.159,.087,.032+dz*.157],[dx*.165-.009,.017+lift,.044+dz*.143],[dx*.14-.016,-.051+lift,.046+dz*.11]])
 }
 piece(jacket,'box',0x81abad,.164,.264,.225,.065,.093,.064);
 piece(jacket,'tube',strap,.164,.328,.225,.043,.039,.043);
 piece(jacket,'tube',light,.164,.301,.225,.059,.015,.059);
 const gaze=attach(head,eyes,'眼睑与虹膜');gaze.position.y=.026;
 attach(head,face,'耳廓与发梢');attach(body,jacket,'校徽、领口与背包配件');attach(girl,ribbons,'发绳与发束');
 let time=0;
 return (dt,pace,step,portrait)=>{
  time+=Math.min(dt,.08);
  const p=time%4.73;
  gaze.scale.y=portrait?1:1-.91*Math.max(0,1-Math.abs(p-3.12)/.091,1-Math.abs(p-3.44)/.073);
  girl.rotation.x=.055*Math.sin(time*2)+pace*.19*Math.sin(2*step-.6);
  girl.rotation.z=.072*pace*Math.sin(step-.45)
 }
}

// The same facial palette and equipment are used for pedestrians and seated NPCs.
export function studentFace(oval,id,skin,hair,h,z,blink,rider=false){
 const ink=0x261f24;
 oval(skin,0,h-.019,z-.137,.015,.022,.017);
 oval(0x984c41,0,h-.055,z-.132,.024,.005,.006);
 for(const s of [-1,1]){
  const x=s*.053;
  oval(0xffecd6,x,h+.01,z-.128,.019,.018*blink,.009);
  oval(0x764734,x,h+.01,z-.133,.014,.016*blink,.008);
  oval(ink,x,h+.01,z-.138,.01,.014*blink,.006);
  oval(0xda9072,s*.133,h-.013,z-.009,.012,.021,.008);
  oval(0xd49071,s*.078,h-.026,z-.111,.018,.006,.006,0,-s*.47);
  if(blink>.7)oval(0xfff6e5,x-.003,h+.016,z-.145,.004,.004,.003);
  oval(hair,x,h+.043,z-.127,.027,.006,.006,0,0,-s*.13);
  oval(skin,.132*s,h-.012,z+.011,.02,.037,.024);
  if(!rider)oval(hair,.12*s,h+.035,z-.036,.021,.063,.034,0,0,-.13*s);
  if(id%5===0){
   oval(0x333f4e,x,h+.004,z-.14,.044,.029,.006);
   oval(0x455461,x,h+.009,z-.145,.038,.02,.003)
  }
 }
 if(id%5===0)oval(ink,0,h+.006,z-.141,.017,.004,.005);
 if(!rider){
  for(let k=-1;k<=1;k++)oval(hair,.048*k,h+.106,z-.094,.051,.046,.046,0,0,.34);
  if(id%4===2)oval(hair,0,h+.174,z+.076,.086,.077,.082)
 }
}
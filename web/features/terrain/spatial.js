import * as T from '../../vendor/three.js';
export function volumeCell87(cells,key){
 let cell=cells.get(key);
 if(!cell)cells.set(key,cell={vertices:[],indices:[],lookup:new Map()});
 return cell
}

export function bottomIndex87(cell,id,source,vertices,base){
 const key=source*4294967296+id;
 let i=cell.lookup.get(key);
 if(i===undefined){
  const x=vertices[id*3],y=vertices[id*3+1],z=vertices[id*3+2];
  i=cell.vertices.length/3;
  cell.vertices.push(x,base(id,x,y,z),z);cell.lookup.set(key,i)
 }
 cell.indices.push(i)
}

export function addVolume87(body,cell,name,mat){
 if(!cell.indices.length)return;
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(cell.vertices,3));
 geo.setIndex(cell.indices);geo.computeBoundingSphere();geo.computeBoundingBox();
 const mesh=new T.Mesh(geo,mat);
 mesh.name=name;mesh.receiveShadow=true;mesh.userData.physicalVolume=true;
 body.add(mesh)
}

export function faceStore87(){
 const pages=[];
 let count=0;
 function insert(x,y,h,X,Y,H,u,v,w){
  const id=count++,page=id>>>14,offset=(id&16383)*9;
  const a=pages[page]??=new Float32Array(16384*9);
  a[offset]=x;a[offset+1]=y;a[offset+2]=h;
  a[offset+3]=X;a[offset+4]=Y;a[offset+5]=H;
  a[offset+6]=u;a[offset+7]=v;a[offset+8]=w;
  return id
 }
 return {insert,pages,reset(){count=0;pages.length=0}}
}

export function restore85(buf){
 const end=buf.byteLength-4, start=end-new DataView(buf).getUint32(end,true);
 const table=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,start,end-start)));
 if(new DataView(buf).getUint32(8,true)!==start)throw Error('校园模型长度异常');
 let tmp=new Uint8Array(0);
 for(const [offset,length,count,type,mode] of table){
  const stride=length/count, bytes=new Uint8Array(buf,offset,length);
  if(tmp.length<length)tmp=new Uint8Array(length);
  for(let c=0,k=0;c<stride;c++)for(let j=c;j<length;j+=stride)tmp[j]=bytes[k++];
  bytes.set(tmp.subarray(0,length));
  if(mode===1)continue;
  const C=type===5121?Uint8Array:type===5123?Uint16Array:Uint32Array;
  const a=new C(buf,offset,length/C.BYTES_PER_ELEMENT);
  if(mode>18){
   const lag=mode-18;
   for(let i=lag;i<a.length;i++)a[i]^=a[i-lag];
  }else if(mode>10){
   const lag=mode-10;
   for(let i=0;i<a.length;i++)a[i]=((a[i]>>>1)^-(a[i]&1))+(i<lag?0:a[i-lag]);
  }else{
   const lag=mode-2;
   for(let i=lag;i<a.length;i++)a[i]+=a[i-lag];
  }
 }
 return buf;
}

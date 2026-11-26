import { deflateSync } from 'node:zlib';

const scalar = value => value<=.04045 ? value/12.92 : ((value+.055)/1.055)**2.4;
export function linearColor(hex) {
  return [0,2,4].map(i=>scalar(parseInt(hex.slice(i,i+2),16)/255));
}

function pngChunk(type,body) {
  const code = Buffer.from(type);
  const input = Buffer.concat([code,body]);
  let crc = 0xffffffff;
  for (const value of input) {
    crc ^= value;
    for (let i=0;i<8;i++) crc = (crc>>>1) ^ (crc&1 ? 0xedb88320 : 0);
  }
  const size = Buffer.alloc(4);
  const checksum = Buffer.alloc(4);
  size.writeUInt32BE(body.length);
  checksum.writeUInt32BE((crc^0xffffffff)>>>0);
  return Buffer.concat([size,input,checksum]);
}

export function weaveNormalMap() {
  const size = 128;
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size,0);
  header.writeUInt32BE(size,4);
  header[8]=8;
  header[9]=2;
  const pixels = Buffer.alloc((size*3+1)*size);
  const sample = (x,y) => {
    const a = Math.PI*x/2;
    const b = Math.PI*y/2;
    return .10*(Math.sin(a)*Math.cos(b/2)+Math.sin(b)*Math.cos(a/2))+
      .025*Math.sin(Math.PI*(x+y)/4);
  };
  for (let y=0;y<size;y++) {
    for (let x=0;x<size;x++) {
      const dx = sample(x-1,y)-sample(x+1,y);
      const dy = sample(x,y+1)-sample(x,y-1);
      const length = Math.hypot(dx,dy,1);
      const index = y*(size*3+1)+1+x*3;
      [dx,dy,1].forEach((value,i)=>pixels[index+i]=Math.round((value/length*.5+.5)*255));
    }
  }
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    pngChunk('IHDR',header),pngChunk('IDAT',deflateSync(pixels)),pngChunk('IEND',Buffer.alloc(0))
  ]);
}

export function serializeGlb(parts,materials,images) {
  const document = {
    asset:{
      version:'2.0',generator:'ARK FLOODGUARD model',
      extras:{description:'Illustrative exterior reconstructed from the supplied reference photo. Model proportions are illustrative.'}
    },
    scene:0,scenes:[{name:'ARK FLOODGUARD',nodes:[0]}],nodes:[{name:'FLOODGUARD',children:[]}],
    meshes:[],accessors:[],bufferViews:[],buffers:[{byteLength:0}],materials,
    images:[],samplers:[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497},{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}],textures:[]
  };
  const chunks = [];
  let offset = 0;
  function store(bytes,target) {
    const aligned = (offset+3)&~3;
    if (offset!==aligned) chunks.push(Buffer.alloc(aligned-offset));
    const index = document.bufferViews.length;
    const view = {buffer:0,byteOffset:aligned,byteLength:bytes.byteLength};
    if (target) view.target=target;
    document.bufferViews.push(view);
    chunks.push(bytes);
    offset=aligned+bytes.byteLength;
    return index;
  }
  function accessor(values,type,componentType,components,target,bounds) {
    const bytes = Buffer.from(values.buffer,values.byteOffset,values.byteLength);
    const result = {bufferView:store(bytes,target),componentType,count:values.length/components,type};
    if (bounds) {
      result.min=Array(components).fill(Infinity);
      result.max=Array(components).fill(-Infinity);
      for (let i=0;i<values.length;i++) {
        const index=i%components;
        result.min[index]=Math.min(result.min[index],values[i]);
        result.max[index]=Math.max(result.max[index],values[i]);
      }
    }
    return document.accessors.push(result)-1;
  }
  images.forEach(({name,bytes,sampler})=>{
    document.images.push({name,mimeType:'image/png',bufferView:store(bytes)});
    document.textures.push({source:document.images.length-1,sampler});
  });
  for (const {name,material,positions,normals,uv,indices} of parts) {
    const mesh = document.meshes.push({name,primitives:[{
      material,
      attributes:{
        POSITION:accessor(Float32Array.from(positions),'VEC3',5126,3,34962,true),
        NORMAL:accessor(Float32Array.from(normals),'VEC3',5126,3,34962),
        TEXCOORD_0:accessor(Float32Array.from(uv),'VEC2',5126,2,34962)
      },
      indices:positions.length/3<=65536
        ?accessor(Uint16Array.from(indices),'SCALAR',5123,1,34963)
        :accessor(Uint32Array.from(indices),'SCALAR',5125,1,34963)
    }]})-1;
    document.nodes[0].children.push(document.nodes.push({name,mesh})-1);
  }
  document.buffers[0].byteLength=offset;
  const binary = Buffer.concat([...chunks,Buffer.alloc(((offset+3)&~3)-offset)]);
  const raw = Buffer.from(JSON.stringify(document));
  const json = Buffer.concat([raw,Buffer.alloc(((raw.length+3)&~3)-raw.length,32)]);
  const header = Buffer.alloc(12);
  header.write('glTF');
  header.writeUInt32LE(2,4);
  header.writeUInt32LE(12+16+json.length+binary.length,8);
  const block = (identifier,bytes)=>{
    const prefix = Buffer.alloc(8);
    prefix.writeUInt32LE(bytes.length);
    prefix.writeUInt32LE(identifier,4);
    return Buffer.concat([prefix,bytes]);
  };
  return Buffer.concat([header,block(0x4e4f534a,json),block(0x004e4942,binary)]);
}

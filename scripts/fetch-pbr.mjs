// Download optional, locally served CC0 PBR textures. Never hotlink at runtime.
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const root=resolve('public/assets/pbr');
const manifest=JSON.parse(await readFile('assets/pbr-sources.json','utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const fetchChecked=async url=>{const r=await fetch(url,{headers:{'User-Agent':'YardCraft/0.2 (https://github.com/Ryandeboss/yard-craft; architectural demo asset acquisition)'},signal:AbortSignal.timeout(60000)});if(!r.ok)throw new Error(r.status+' '+url);return r};
const records=[];
for(const [name,id] of Object.entries(manifest.materials)){
 const info=await (await fetchChecked('https://api.polyhaven.com/files/'+id)).json();
 const metadata=await (await fetchChecked('https://api.polyhaven.com/info/'+id)).json();
 const dir=resolve(root,name);await mkdir(dir,{recursive:true});
 for(const [role,key] of [['color','diff'],['normal','nor_gl'],['roughness','rough']]){
  const file=info[key]?.['1k']?.jpg??info[key]?.['1K']?.jpg??info[key]?.['2k']?.jpg??{url:'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/'+id+'/'+id+'_'+key+'_1k.jpg'};
  if(!file?.url||new URL(file.url).protocol!=='https:')throw new Error('Missing 1K JPG '+id+' '+key);
  const bytes=Buffer.from(await (await fetchChecked(file.url)).arrayBuffer());
  if(bytes.length>3000000||bytes[0]!==255||bytes[1]!==216)throw new Error('Unexpected asset format/size: '+id+' '+key);
  if(file.md5&&createHash('md5').update(bytes).digest('hex')!==file.md5)throw new Error('Checksum mismatch');
  await writeFile(resolve(dir,role+'.jpg'),bytes);
  records.push({material:name,asset:id,role,source:file.url,author:metadata.authors??null,license:'CC0',sha256:hash(bytes),bytes:bytes.length});
 }
}
await writeFile(resolve(root,'manifest.json'),JSON.stringify(records,null,2));
console.log('Downloaded',records.length,'maps; review visual quality and provenance before release.');

// Publicly licensed demonstration photograph, not a customer's image.
const sample=Buffer.from(await (await fetchChecked('https://upload.wikimedia.org/wikipedia/commons/e/e4/Backyard_%2816885728148%29.jpg')).arrayBuffer());
if(sample[0]!==255||sample[1]!==216||createHash('sha1').update(sample).digest('hex')!=='d2fde7532c3663aa3813a0719210636b5e9fb3a9')throw new Error('Sample photo integrity check failed');
await mkdir(resolve('public/samples'),{recursive:true});await writeFile(resolve('public/samples/real-backyard.jpg'),sample);
console.log('Downloaded and verified real backyard demonstration photo.');

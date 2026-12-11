import { mkdir, rm, copyFile, cp, readFile, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const dist=resolve(root,'dist');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for(const f of ['index.html','style.css','site.js','content.js','content.json'])await copyFile(resolve(root,f),resolve(dist,f));
await cp(resolve(root,'assets'),resolve(dist,'assets'),{recursive:true});
const manifest=JSON.parse(await readFile(resolve(root,'media-manifest.json'),'utf8'));
for(const [name,meta] of Object.entries(manifest)){
 const out=resolve(dist,'assets',name), local=resolve(root,'assets',name);
 let bytes;
 try {await stat(local);bytes=await readFile(local);}catch(e){if(e.code!=='ENOENT')throw e;bytes=Buffer.concat(await Promise.all(meta.parts.map(p=>readFile(resolve(root,p)))));}
 if(bytes.length!==meta.bytes||createHash('sha256').update(bytes).digest('hex')!==meta.sha256)throw new Error('Video verification failed: '+name);
 await writeFile(out,bytes);console.log('Verified '+name+' ('+bytes.length+' bytes)');
}
console.log('Center Stage production website: dist/');

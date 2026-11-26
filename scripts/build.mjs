import { cp, mkdir, rm } from 'node:fs/promises';
import { basename } from 'node:path';

const source = new URL('../public/',import.meta.url);
const output = new URL('../dist/',import.meta.url);
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await cp(source,output,{recursive:true,filter:path=>basename(path)!=='.DS_Store'});
console.log('ARK static demo ready in dist/.');

import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { policies, withPolicyMeta } from './policy-html.mjs';

const source = new URL('../public/',import.meta.url);
const output = new URL('../dist/',import.meta.url);
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await cp(source,output,{recursive:true,filter:path=>basename(path)!=='.DS_Store'});
const shell = await readFile(new URL('index.html',source),'utf8');
await mkdir(new URL('policies/',output),{recursive:true});
const pages = [['/policies','policies/index.html'],...policies.map(({id})=>['/policies/'+id,'policies/'+id+'.html'])];
await Promise.all(pages.map(([path,file])=>writeFile(new URL(file,output),withPolicyMeta(shell,path))));
console.log('ARK static demo ready in dist/.');

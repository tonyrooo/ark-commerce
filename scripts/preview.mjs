import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { policyMeta, withPolicyMeta } from './policy-html.mjs';

const config = JSON.parse(await readFile(new URL('../vercel.json',import.meta.url),'utf8'));
const pagePattern = new RegExp('^'+config.rewrites[0].source.replace(':page','')+'$');
const port = Number(process.env.PORT ?? 4173);
const built = process.argv.includes('--dist');
const root = resolve(fileURLToPath(new URL(built?'../dist/':'../public/',import.meta.url)));
const types = {
  '.html':'text/html; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.glb':'model/gltf-binary', '.txt':'text/plain; charset=utf-8'
};

const server = createServer(async (req,res)=>{
  const reply = (status,data,type='text/plain; charset=utf-8')=>{
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:data);
  };
  if (!['GET','HEAD'].includes(req.method)) return reply(405,'Method not allowed');
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  } catch {
    return reply(400,'Invalid URL');
  }
  const canonical = pathname.replace(/\/+$/,'') || '/';
  const policyPage = policyMeta(canonical);
  const isPage = canonical==='/' || policyPage || pagePattern.test(canonical) || /^\/product\/[A-Za-z0-9-]+$/.test(canonical);
  if (isPage && canonical!==pathname) {
    res.writeHead(308,{Location:canonical});
    return res.end();
  }
  const policyFile = canonical==='/policies'?'policies/index.html':canonical.slice(1)+'.html';
  const filename = resolve(root,isPage?(built && policyPage?policyFile:'index.html'):'.'+pathname);
  const type = types[extname(filename)];
  if (!filename.startsWith(root+sep) || !type) return reply(404,'Not found');
  try {
    const bytes = await readFile(filename);
    return reply(200,!built && policyPage ? withPolicyMeta(bytes.toString('utf8'),canonical) : bytes,type);
  } catch(error) {
    return error.code==='ENOENT' || error.code==='ENOTDIR' ? reply(404,'Not found') : reply(500,'Preview unavailable');
  }
});
server.listen(port,'127.0.0.1');
await once(server,'listening');
console.log('ARK demo ready at http://127.0.0.1:'+server.address().port+'/');

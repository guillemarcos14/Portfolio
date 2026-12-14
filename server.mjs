import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'site');
const port=Number(process.env.PORT || 3000);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.woff':'font/woff','.mp3':'audio/mpeg','.mp4':'video/mp4','.pdf':'application/pdf','.framercms':'application/octet-stream'};
http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,`http://localhost:${port}`);
    let filename=path.resolve(root,'.'+decodeURIComponent(url.pathname));
    if(filename!==root && !filename.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    try {if((await stat(filename)).isDirectory())filename=path.join(filename,'index.html');}
    catch{filename=path.join(root,'404','index.html');res.statusCode=404;}
    let data=await readFile(filename);
    res.setHeader('Content-Type',types[path.extname(filename)] || 'application/octet-stream');
    res.setHeader('Cache-Control','no-cache');
    // Framer CMS uses inclusive byte ranges in a query string, status 200.
    if(url.searchParams.has('range')){
      data=Buffer.concat(url.searchParams.get('range').split(',').map(range=>{
        const [from,to]=range.split('-').map(Number);return data.subarray(from,to+1);
      }));
    } else if(req.headers.range){
      const m=/bytes=(\d+)-(\d*)/.exec(req.headers.range);
      if(m){const start=Number(m[1]),end=m[2]?Number(m[2]):data.length-1;
        res.statusCode=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${data.length}`);data=data.subarray(start,end+1);}
    }
    res.setHeader('Accept-Ranges','bytes');
    res.setHeader('Content-Length',data.length);
    res.end(req.method==='HEAD'?undefined:data);
  }catch(error){res.writeHead(500,{'Content-Type':'text/plain'}).end('No se pudo cargar el recurso.');console.error(error.message);}
}).listen(port,'127.0.0.1',()=>console.log(`Portfolio: http://localhost:${port}`));

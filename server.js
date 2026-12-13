// Zero-dependency local server: node server.js  ->  http://localhost:5178
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'web'),port=process.env.PORT||5178;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.glb':'model/gltf-binary','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';
  const f=path.normalize(path.join(root,p));
  if(!f.startsWith(root)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('404')}
    res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(d)});
}).listen(port,()=>console.log('Paint your Nikon F3 running at http://localhost:'+port));

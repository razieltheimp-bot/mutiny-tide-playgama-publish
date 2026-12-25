const http=require('http'),fs=require('fs'),path=require('path');const root=process.argv[2];
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.woff2':'font/woff2','.txt':'text/plain'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,path.normalize(p));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(8765);

const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.cwd();
const s=http.createServer((q,res)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.jpg':'image/jpeg'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
s.listen(0,async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const errs=[];pg.on('pageerror',e=>errs.push(pg.url()+' '+e.message));pg.on('console',m=>m.type()==='error'&&errs.push(pg.url()+' '+m.text()));
for(const p of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){await pg.goto(`http://127.0.0.1:${s.address().port}/${p}`);}



console.log('errori:',errs.length?errs:'nessuno');await br.close();s.close()});

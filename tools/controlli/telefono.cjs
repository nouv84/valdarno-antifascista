const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.cwd();
const s=http.createServer((q,res)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.jpg':'image/jpeg'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
s.listen(0,async()=>{const br=await chromium.launch();const u=`http://127.0.0.1:${s.address().port}/`;
const pg=await br.newPage({viewport:{width:390,height:844}});
await pg.goto(u+'index.html?grafica=museo');
const files=fs.readdirSync(root).filter(f=>f.endsWith('.html'));let bad=[];
for(const f of files){await pg.goto(u+f);await pg.evaluate(()=>document.fonts.ready);
const r=await pg.evaluate(()=>{const W=document.documentElement.clientWidth;const o=[];document.querySelectorAll('body *').forEach(e=>{const b=e.getBoundingClientRect();if(b.right>W+1&&b.width>0&&!e.closest('.toc,.tabs,.lt,[style*=overflow],.tl,.tw,.scroll,table,nav .menu,.drop'))o.push(e.tagName+'.'+e.className+' '+Math.round(b.right))});return {sw:document.documentElement.scrollWidth,W,o:o.slice(0,4),fs:getComputedStyle(document.querySelector('.dfigs strong')||document.body).fontSize,g:document.documentElement.dataset.grafica}});
if(r.sw>r.W||r.o.length)bad.push(f+' '+JSON.stringify(r));}
console.log(bad.slice(0,15).join('\n'));console.log('pagine che escono dallo schermo:',bad.length);await br.close();s.close()});

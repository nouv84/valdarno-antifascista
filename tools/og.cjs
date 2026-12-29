// Crea un'immagine di anteprima (1200×630) per ogni pagina, con titolo e numero
// principale, e la imposta come og:image della pagina.
// Uso, dopo genera.cjs e prerender.cjs:  node tools/og.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'og');
fs.mkdirSync(OUT, { recursive: true });

const strip = s => (s || '').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const logo = fs.readFileSync(path.join(ROOT, 'logo.svg'), 'utf8');

const html = ({ k, h1, num, lab }) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="../fonts/fonts.css"><style>
*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;background:#1d1c1a;color:#ebe7df;font-family:Archivo,sans-serif;position:relative;overflow:hidden}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(800px 420px at 95% 0%,rgba(179,36,28,.35),transparent 65%)}
.bar{position:absolute;left:0;right:0;bottom:0;height:16px;background:#b3241c}
.brand{position:absolute;left:72px;top:56px;display:flex;align-items:center;gap:16px}
.brand svg{width:64px;height:64px}
.brand b{font:800 30px Archivo;font-stretch:80%;display:block}
.brand small{font:700 15px Archivo;letter-spacing:.16em;text-transform:uppercase;color:#d9584d}
.main{position:absolute;left:72px;right:72px;bottom:88px;display:flex;align-items:flex-end;gap:56px}
.t{flex:1;min-width:0}
.k{font:700 24px Archivo;font-stretch:85%;letter-spacing:.12em;text-transform:uppercase;color:#d9584d;margin:0 0 16px}
h1{font:800 ${'${size}'}px/1.0 Archivo;font-stretch:80%;margin:0;letter-spacing:-.01em;text-wrap:balance}
.n{flex:none;max-width:360px;border-top:6px solid #d9584d;padding-top:14px}
.n strong{display:block;font:800 132px/0.9 Archivo;font-stretch:75%;color:#fff}
.n span{display:block;font-size:24px;line-height:1.25;color:#c9c3b8;margin-top:10px}
</style></head><body>
<div class="brand">${logo}<div><b>Valdarno antifascista</b><small>Memoria · 1919–1946</small></div></div>
<div class="main"><div class="t"><p class="k">${esc(k)}</p><h1>${esc(h1)}</h1></div>${num ? `<div class="n"><strong>${esc(num)}</strong><span>${esc(lab)}</span></div>` : ''}</div>
<div class="bar"></div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const files = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && f !== '404.html');
  for (const f of files) {
    let src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const h1 = strip((src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
    let k = strip((src.match(/<p class="k">([\s\S]*?)<\/p>/) || [])[1]);
    const fig = src.match(/<div class="figs">\s*<div><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span>/);
    // il numero va in evidenza solo se è davvero un numero
    let num = fig && /^\d[\d.]*$/.test(strip(fig[1])) ? strip(fig[1]) : '', lab = fig ? strip(fig[2]) : '';
    if (lab.length > 70) lab = lab.slice(0, 68).replace(/\s+\S*$/, '') + '…';
    if (f === 'index.html') { k = 'Valdarno superiore · 1919–1946'; num = ''; }
    const len = h1.length, size = len > 60 ? 58 : len > 40 ? 68 : len > 24 ? 80 : 96;
    const tmp = path.join(OUT, '_anteprima.html');
    fs.writeFileSync(tmp, html({ k, h1, num, lab }).replace('${size}', size));
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const name = f.replace(/\.html$/, '.jpg');
    await page.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 88 });
    // og:image della pagina: stessa base dell'indirizzo attuale
    src = src.replace(/(<meta property="og:image" content=")([^"]*?)(?:og\/)?[^"\/]*(")/, (m, a, base, z) => `${a}${base}og/${name}${z}`);
    src = src.replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(h1)}">`);
    fs.writeFileSync(path.join(ROOT, f), src);
  }
  fs.rmSync(path.join(OUT, '_anteprima.html'), { force: true });
  await browser.close();
  console.log(`${files.length} anteprime in og/`);
  require('./fonti.cjs')(); require('./bibliografia.cjs')();
  require('./menzioni.cjs')();
  require('./paragrafi.cjs')(); require('./sottotitoli.cjs')(); require('./blocchi.cjs')(); require('./citazione.cjs')(); require('./indice.cjs')(); require('./parti.cjs')(); require('./cerca.cjs')(); require('./sitemap.cjs')();
})().catch(e => { console.error(e); process.exit(1); });

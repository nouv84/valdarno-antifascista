// Scrive nell'HTML il contenuto che site.js genera nel browser (albo dei nomi,
// episodi, cronologia, schede delle stragi, tabelle), così i motori di ricerca
// e le anteprime dei social lo leggono anche senza eseguire JavaScript.
// site.js al caricamento sostituisce comunque questi blocchi (innerHTML=),
// quindi ricerca e filtri funzionano come prima.
//
// Uso, dalla cartella del sito, dopo ogni modifica ai dati in site.js:
//   node tools/prerender.cjs
// Richiede Playwright con Chromium (npm i -g playwright && npx playwright install chromium).
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
// Solo blocchi di testo utili alla ricerca. Restano fuori quelli che dipendono
// dalla data o da un clic (oggi, itInfo, itBtns) e le mappe SVG.
const IDS = ['bars','strages','stripTot','stl','slegend','albo','nCount','epN','epT','eCount',
  'tl','luoghiT','cal','votoT','cpcT','spT','persT','libT','cadT','formT','plegend',
  'jtl','jT','opere','percorsi','gloss','dvitt'];
const A = '<!--pre-->', Z = '<!--/pre-->';
const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.png':'image/png' };

const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const file of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
    let src = fs.readFileSync(path.join(ROOT, file), 'utf8');
    if (src.includes('<!-- generata da tools/genera.cjs -->')) continue; // già statiche
    await page.goto(base + file, { waitUntil: 'load' });
    const got = await page.evaluate(ids => Object.fromEntries(ids.map(id => {
      const el = document.getElementById(id); return [id, el ? el.innerHTML : null];
    })), IDS);
    let n = 0;
    for (const [id, inner] of Object.entries(got)) {
      if (inner == null || !inner.trim()) continue;
      // contenitore vuoto, oppure già pre-generato in un passaggio precedente
      const re = new RegExp(`(<(\\w+)\\b[^>]*\\bid="${id}"[^>]*>)(?:${A}[\\s\\S]*?${Z})?(</\\2>)`);
      if (!re.test(src)) { console.warn(`  ${file}: #${id} non vuoto nel sorgente, saltato`); continue; }
      src = src.replace(re, (m, open, tag, close) => open + A + inner + Z + close);
      n++;
    }
    fs.writeFileSync(path.join(ROOT, file), src);
    console.log(`${file}: ${n} blocchi`);
  }
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });

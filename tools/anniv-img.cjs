// Immagini da condividere per gli anniversari (img/anniversari/<id>.jpg, 1080×1350).
// Legge tools/anniversari.json, scritto da genera.cjs. Uso: node tools/anniv-img.cjs, poi di nuovo genera.cjs.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const A = JSON.parse(fs.readFileSync(path.join(__dirname, 'anniversari.json'), 'utf8'));
const D = require('./dati.cjs')();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dir = path.join(ROOT, 'img', 'anniversari'); fs.mkdirSync(dir, { recursive: true });
const logo = fs.readFileSync(path.join(ROOT, 'logo.svg'), 'utf8');
// quanti morti ricordare, per le stragi
const N = { 'strage-cavriglia': '192 vittime', 'strage-san-pancrazio': '58 vittime a San Pancrazio, 146 a Civitella e Cornia', 'strage-pian-dalbero': '28 morti, 18 impiccati', 'strage-villa-il-focardo': 'Cesarina, Luce e Anna Maria Einstein', 'comune-san-giovanni-valdarno': '' };
(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const a of A) {
    const sotto = a.titolo.startsWith('Strage') || a.titolo.startsWith('Stragi') ? (N[a.pagina.replace('.html', '')] || '') : '';
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/fonts/fonts.css"><style>
body{margin:0;width:1080px;height:1350px;background:#1d1c1a;color:#ebe7df;font-family:Archivo,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:84px 90px 80px;box-sizing:border-box}
.k{font-weight:700;font-size:30px;letter-spacing:.14em;text-transform:uppercase;color:#e8564c}
.d{font-weight:800;font-size:250px;line-height:.82;letter-spacing:-.05em;margin:40px 0 0;color:#fff}
.big{font-size:120px;margin-top:60px;color:#fff}
.m{font-weight:800;font-size:92px;letter-spacing:-.03em;line-height:1;color:#e8564c;margin-top:18px}
h1{font-weight:800;font-size:78px;line-height:.98;letter-spacing:-.035em;margin:56px 0 0;color:#fff}
.n{font-family:"Source Serif 4",serif;font-size:38px;line-height:1.3;margin-top:28px;color:#d6d0c4}
.w{font-family:"Source Serif 4",serif;font-size:32px;line-height:1.35;color:#a9a497;margin-top:22px}
.f{display:flex;align-items:center;gap:22px;border-top:2px solid #46413b;padding-top:34px}
.f svg{width:84px;height:84px}.f b{display:block;font-size:34px;letter-spacing:.02em;text-transform:uppercase}.f span{font-size:22px;letter-spacing:.14em;color:#e8564c;text-transform:uppercase}
</style></head><body><div><div class="k">Per non dimenticare</div>${/^\d+$/.test(a.giorno) ? `<div class="d">${esc(a.giorno)}</div><div class="m">${esc(a.mese)}</div>` : a.giorno.startsWith('dom.') ? `<div class="d">${esc(a.giorno.replace('dom. dopo il ', ''))}</div><div class="m">${esc(a.mese)}</div><div class="w">si ricorda la domenica successiva</div>` : `<div class="m big">tra maggio e giugno</div>`}

<h1>${esc(a.titolo)}</h1>${sotto ? `<div class="n">${esc(sotto)}</div>` : ''}<div class="w">${esc(a.dove)}</div></div>
<div class="f">${logo.replace('<svg', '<svg')}<div><b>Valdarno antifascista</b><span>Memoria · 1919–1946</span></div></div></body></html>`;
    await pg.setContent(html, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(dir, a.id + '.jpg'), type: 'jpeg', quality: 86 });
  }
  await br.close();
  console.log(A.length, 'immagini in img/anniversari/');
})();

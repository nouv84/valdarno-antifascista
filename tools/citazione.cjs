// Riquadro «Come citare questa pagina» in fondo a ogni pagina, dentro il footer.
// Usa il DOI generale dell'archivio su Zenodo, che porta sempre all'ultima versione.
// Idempotente: il blocco sta fra <!--cita--> e <!--/cita--> e viene riscritto ogni volta.
// Uso: node tools/citazione.cjs (lo chiama anche og.cjs alla fine).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const DOI = '10.5281/zenodo.25636256';
const TIT = 'Valdarno antifascista. Memoria del Valdarno superiore, 1919–1946';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const testo = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

module.exports = function () {
  let n = 0;
  for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.html') && x !== '404.html' && x !== 'aggiornamenti.html')) {
    const p = path.join(ROOT, f); let h = fs.readFileSync(p, 'utf8');
    if (!h.includes('class="wrap fbase"')) continue;
    const en = /^<html[^>]*lang="en"/m.test(h) || f.startsWith('en');
    const can = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || `https://valdarnoantifascista.it/${f}`;
    const m = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const home = f === 'index.html' || f === 'en.html';
    const t = m ? testo(m[1]) : '';
    const pag = home || !t ? '' : (en ? `“${esc(t)}”, in ` : `«${esc(t)}», in `);
    const blk = en
      ? `<!--cita--><details class="cita"><summary>How to cite this page</summary><p>${pag}<i lang="it">${esc(TIT)}</i>, ${esc(can)}, accessed on [date]. Archived on Zenodo: <a href="https://doi.org/${DOI}" rel="noopener">doi:${DOI}</a>.</p></details><!--/cita-->`
      : `<!--cita--><details class="cita"><summary>Come citare questa pagina</summary><p>${pag}<i>${esc(TIT)}</i>, ${esc(can)}, consultata il [data]. Archivio su Zenodo: <a href="https://doi.org/${DOI}" rel="noopener">doi:${DOI}</a>.</p></details><!--/cita-->`;
    const h2 = /<!--cita-->[\s\S]*?<!--\/cita-->/.test(h)
      ? h.replace(/<!--cita-->[\s\S]*?<!--\/cita-->/, blk)
      : h.replace(/(<div class="wrap fbase">)/, `$1${blk}`);
    if (h2 !== h) { fs.writeFileSync(p, h2); n++; }
  }
  console.log(`citazione: ${n} pagine aggiornate`);
};
if (require.main === module) module.exports();

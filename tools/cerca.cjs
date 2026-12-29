// Indice di ricerca delle pagine scritte a mano: si rifà dal testo attuale a ogni costruzione,
// così quello che viene tolto da una pagina sparisce anche dalla ricerca.
// Le altre pagine le indicizza tools/genera.cjs. Si lancia alla fine di tools/og.cjs.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), F = path.join(ROOT, 'search-index.js');
const FUORI = new Set(['404', 'aggiornamenti']);
const pulito = h => h.replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/↩/g, '').replace(/\s+/g, ' ').replace(/ ([.,;:»)])/g, '$1').trim();
// i nomi, la cronologia e i luoghi disegnati da site.js sono già nella ricerca con i loro dati
const VIA = [/<(script|style|nav|svg)\b[\s\S]*?<\/\1>/g, /<!--pre-->[\s\S]*?<!--\/pre-->/g, /<!--fonti-->[\s\S]*?<!--\/fonti-->/g, /<!--motto-->[\s\S]*?<!--\/motto-->/g, /<p class="crumb">[\s\S]*?<\/p>/g, /<p class="src rif">[\s\S]*?<\/p>/g];
module.exports = function cerca() {
  const S = JSON.parse(fs.readFileSync(F, 'utf8').replace(/^window\.SIDX=/, '').replace(/;\s*$/, ''));
  const gia = new Set(S.map(r => r[0])), nuove = [];
  for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort()) {
    const p = f.slice(0, -5); if (gia.has(p) || FUORI.has(p)) continue;
    let h = (fs.readFileSync(path.join(ROOT, f), 'utf8').match(/<main[\s\S]*<\/main>/) || [''])[0];
    VIA.forEach(r => { h = h.replace(r, ' '); });
    let titolo = p, id = '';
    for (const pezzo of h.split(/(?=<h[1-3][ >])/)) {
      const m = pezzo.match(/^<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/); if (m) { titolo = pulito(m[1]); id = (m[0].match(/^<h[1-3][^>]*\bid="([^"]+)"/) || ['', ''])[1]; }
      let t = pulito(m ? pezzo.slice(m[0].length) : pezzo); if (!m && !t) continue;
      if (!m) continue; // quello che precede il primo titolo
      do { let n = t.length <= 700 ? t.length : t.lastIndexOf(' ', 700); if (n < 1) n = Math.min(700, t.length); nuove.push(id ? [p, titolo, t.slice(0, n), id] : [p, titolo, t.slice(0, n)]); t = t.slice(n).trim(); } while (t);
    }
  }
  fs.writeFileSync(F, 'window.SIDX=' + JSON.stringify([...nuove, ...S]) + ';');
  console.log(`ricerca: ${nuove.length} voci da ${new Set(nuove.map(r => r[0])).size} pagine scritte a mano`);
};
if (require.main === module) module.exports();

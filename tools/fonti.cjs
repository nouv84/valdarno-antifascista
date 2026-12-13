// Sposta le fonti in fondo alla pagina: ogni <p class="src">Fonte/Fonti: …</p>
// (e ogni <span class="src">Fonte: …</span> delle testimonianze) diventa un rimando
// numerato «Fonte [n]», e il testo va in un elenco in colonne prima della fine di <main>.
// Idempotente: a ogni esecuzione rimette le fonti al loro posto e le rinumera,
// quindi nelle pagine scritte a mano si possono aggiungere schede con il <p class="src"> normale.
// Salta i blocchi <!--pre-->…<!--/pre--> perché site.js li riscrive nel browser.
// Uso: node tools/fonti.cjs (lo chiama anche og.cjs alla fine).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const A = '<!--fonti-->', Z = '<!--/fonti-->';
const LAB = /^(?:<b>)?\s*(Fonti di questa pagina|Fonte|Fonti|Source|Sources)\s*:(?:<\/b>)?\s*/;
// nell'elenco l'etichetta «Fonte:» è ripetitiva: resta nel codice (serve al ripristino) ma è nascosta
const nascondi = inner => inner.replace(LAB, m => `<span class="lab">${m}</span>`);
const scopri = inner => inner.replace(/^<span class="lab">([\s\S]*?)<\/span>/, '$1');

function run() {
  let tot = 0;
  for (const file of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
    let h = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const en = /<html[^>]*lang="en"/.test(h);
    // 1. ripristina lo stato originale
    const store = {};
    const blk = h.match(new RegExp(A + '[\\s\\S]*?' + Z));
    if (blk) {
      for (const m of blk[0].matchAll(/<li id="fonte-(\d+)" data-t="(p|s)">([\s\S]*?) <a class="torna"[^>]*>↩<\/a><\/li>/g)) store[m[1]] = [m[2], scopri(m[3])];
      h = h.replace(blk[0], '');
    }
    h = h.replace(/<(p|span) class="src rif"[^>]*><a href="#fonte-(\d+)"[^>]*>[^<]*<\/a><\/\1>/g, (m, tag, n) => {
      const s = store[n]; if (!s) return m;
      return `<${s[0] === 'p' ? 'p' : 'span'} class="src">${s[1]}</${s[0] === 'p' ? 'p' : 'span'}>`;
    });
    // 2. trova le fonti fuori dai blocchi pre-generati
    const parts = h.split(/(<!--pre-->[\s\S]*?<!--\/pre-->)/);
    const list = []; let n = 0;
    for (let i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/<(p|span) class="src">([\s\S]*?)<\/\1>/g, (m, tag, inner) => {
        if (tag === 'p' && /<\/?p[\s>]/.test(inner)) return m;
        if (tag === 'span' && /<span/.test(inner)) return m;
        const lab = inner.match(LAB); if (!lab) return m;
        // la stessa fonte ripetuta nella pagina prende lo stesso numero
        const t0 = tag === 'p' ? 'p' : 's', gia = list.find(x => x[2] === inner && x[1] === t0);
        const k = gia ? gia[0] : ++n; if (!gia) list.push([k, t0, inner]);
        const pl = /^(Fonti|Sources)/.test(lab[1]) || /pagina/.test(lab[1]);
        const txt = en ? (pl ? 'Sources' : 'Source') : (pl ? 'Fonti' : 'Fonte');
        return `<${tag} class="src rif"><a href="#fonte-${k}"${gia ? '' : ` id="rif-${k}"`}>${txt} [${k}]</a></${tag}>`;
      });
    }
    h = parts.join('');
    if (n) {
      const sec = `${A}<section class="band fontiband" aria-labelledby="fonti-h"><div class="wrap"><h2 class="fonti-h" id="fonti-h">${en ? 'Sources' : 'Fonti'}</h2><ol class="fontilist">` +
        list.map(([k, t, inner]) => `<li id="fonte-${k}" data-t="${t}">${nascondi(inner)} <a class="torna" href="#rif-${k}" aria-label="${en ? 'Back to the text' : 'Torna al testo'}">↩</a></li>`).join('') + `</ol></div></section>${Z}`;
      const pager = h.lastIndexOf('<div class="band pagerband">');
      const end = h.lastIndexOf('</main>');
      // una bibliografia scritta a mano (<!--biblio-->) resta dopo le note
      const bib = h.lastIndexOf('<!--biblio-->');
      const at = bib > -1 && bib < end ? bib : pager > -1 && pager < end ? pager : end;
      if (at < 0) { console.warn(`  ${file}: niente </main>, saltato`); continue; }
      h = h.slice(0, at) + sec + h.slice(at);
    }
    fs.writeFileSync(path.join(ROOT, file), h);
    tot += n;
  }
  console.log(`fonti spostate in fondo: ${tot}`);
}
module.exports = run;
if (require.main === module) run();

// Controlla che i numeri scritti a mano nelle pagine coincidano con i file di dati.
// - ventennio.html: tabelle della popolazione (v-popolazione) e dell'industria 1927 (v-industria)
//   contro tools/censimenti.json, compresi i totali;
// - dopo.html: tabella del voto del 2 giugno 1946 (dopo-voto) contro i dati del voto di site.js;
// - pagine con testo scritto a mano: il totale delle vittime e degli episodi del 1944
//   deve essere quello calcolato dagli episodi di site.js.
// Uso, dalla cartella del sito, dopo la generazione: node tools/controlli/dati.cjs
// Stampa ogni differenza e alla fine «dati: nessuna differenza» oppure il numero di differenze.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const D = require('../dati.cjs')();
const CENS = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'censimenti.json'), 'utf8')).comuni;
const leggi = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const testo = h => h.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
const num = t => Number(testo(t).replace(/\./g, '').replace(',', '.').replace('%', ''));
let diff = 0;
const err = m => { diff++; console.log('  ' + m); };

// righe della tabella che segue l'elemento con quell'id
function righe(h, id) {
  const i = h.indexOf(`id="${id}"`);
  if (i < 0) { err(`manca l'ancora #${id}`); return []; }
  const t = h.slice(i, h.indexOf('</table>', i));
  return [...t.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r => [...r[1].matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map(c => c[1])).filter(r => r.length);
}

const V = leggi('ventennio.html');
{ const R = righe(V, 'v-popolazione'), anni = ['1911', '1921', '1931', '1936', '1951'];
  for (const c of CENS) {
    const r = R.find(r => testo(r[0]) === c.nome);
    if (!r) { err(`popolazione: manca la riga ${c.nome}`); continue; }
    anni.forEach((a, k) => { if (num(r[k + 1]) !== c.popolazione[a]) err(`popolazione ${c.nome} ${a}: pagina ${testo(r[k + 1])}, dati ${c.popolazione[a]}`); });
  }
  const tot = R.find(r => testo(r[0]) === 'Totale');
  anni.forEach((a, k) => { const s = CENS.reduce((x, c) => x + c.popolazione[a], 0); if (!tot || num(tot[k + 1]) !== s) err(`popolazione totale ${a}: pagina ${tot ? testo(tot[k + 1]) : '?'}, somma ${s}`); });
}
{ const R = righe(V, 'v-industria');
  for (const c of CENS) {
    const r = R.find(r => testo(r[0]) === c.nome);
    if (!r) { err(`industria 1927: manca la riga ${c.nome}`); continue; }
    if (num(r[1]) !== c.industria1927.esercizi || num(r[2]) !== c.industria1927.addetti) err(`industria 1927 ${c.nome}: pagina ${testo(r[1])}/${testo(r[2])}, dati ${c.industria1927.esercizi}/${c.industria1927.addetti}`);
  }
  const tot = R.find(r => testo(r[0]) === 'Totale');
  const sE = CENS.reduce((x, c) => x + c.industria1927.esercizi, 0), sA = CENS.reduce((x, c) => x + c.industria1927.addetti, 0);
  if (!tot || num(tot[1]) !== sE || num(tot[2]) !== sA) err(`industria 1927 totale: pagina ${tot ? testo(tot[1]) + '/' + testo(tot[2]) : '?'}, somma ${sE}/${sA}`);
}

{ const R = righe(leggi('dopo.html'), 'dopo-voto');
  for (const v of D.voto) {
    const r = R.find(r => testo(r[0]) === v[0]);
    if (!r) { err(`voto 1946: manca la riga ${v[0]}`); continue; }
    v.slice(1).forEach((x, k) => { if (Math.abs(num(r[k + 1]) - x) > 0.005) err(`voto 1946 ${v[0]}, colonna ${k + 1}: pagina ${testo(r[k + 1])}, dati ${x}`); });
  }
}

// totali del 1944 citati nel testo scritto a mano
{ const tot = D.episodi.reduce((s, e) => s + (+e[2] || 0), 0);
  const fig = leggi('numeri.html').match(/<meta name="description" content="[^"]*?(\d+) vittime in (\d+) episodi/);
  const ep = fig ? +fig[2] : null;
  if (fig && +fig[1] !== tot) err(`numeri.html: ${fig[1]} vittime, dagli episodi ne risultano ${tot}`);
  for (const f of ['domande.html', 'episodi.html']) {
    const h = testo(leggi(f));
    for (const m of h.matchAll(/(\d+) vittime/g)) if (+m[1] > 400 && +m[1] !== tot) err(`${f}: «${m[0]}», il totale calcolato è ${tot}`);
    if (ep) for (const m of h.matchAll(/(\d+) episodi di violenza/g)) if (+m[1] !== ep) err(`${f}: «${m[0]}», nella pagina dei numeri gli episodi sono ${ep}`);
  }
}

console.log(diff ? `dati: ${diff} ${diff === 1 ? 'differenza' : 'differenze'}` : 'dati: nessuna differenza');
process.exitCode = diff ? 1 : 0;

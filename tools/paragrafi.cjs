// Divide i paragrafi di prosa molto lunghi, che sul telefono diventano muri di testo.
// Un <p> senza attributi con più di SOGLIA parole viene diviso in parti di circa PARTE parole,
// sempre alla fine di una frase, fuori da tag e da virgolette: il testo non cambia, cambiano solo gli a capo.
// Esclusi: paragrafi con classe, con <br> (epigrafi, lapidi), che iniziano con un'etichetta in grassetto,
// dentro <blockquote> e dopo <!--fonti-->. Idempotente: i paragrafi già divisi sono sotto la soglia.
// Uso: node tools/paragrafi.cjs (lo chiama og.cjs prima di blocchi.cjs).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SOGLIA = 110, PARTE = 75, MINIMO = 28;
const ABBR = new Set(['ca', 'pp', 'p', 'n', 'nn', 'cap', 'capp', 'sig', 'dott', 'avv', 'prof', 'on', 'vol', 'cfr', 'art', 'fig', 'st', 'mt', 'no', 'dr', 'mr', 'mrs', 'lt', 'col', 'gen', 'capt', 'sgt', 'maj', 'cpl', 'pte', 'ten', 'magg', 'cav', 'mons', 'don', 'vs', 'ed', 'eds', 'ivi', 'ibid', 'loc', 'sez', 'rif', 'tav', 'c', 'cc', 'b', 'f', 'ff', 'r', 'v', 'cit', 'op']);
const parole = s => s.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// posizioni (indici di spazio) dove finisce una frase
function confini(p) {
  const out = []; let tag = 0, q = 0;
  for (let i = 0; i < p.length; i++) {
    const c = p[i];
    if (c === '<') { const j = p.indexOf('>', i); const t = p.slice(i, j + 1); i = j;
      if (/^<\/(a|span|i|b|em|strong|sup|sub|q|abbr|small|cite|time|mark)\b/i.test(t)) tag--; else if (/^<(a|span|i|b|em|strong|sup|sub|q|abbr|small|cite|time|mark)\b/i.test(t) && !t.endsWith('/>')) tag++;
      continue; }
    if (c === '«') q++; else if (c === '»') q = Math.max(0, q - 1);
    if (c !== ' ' || tag || q) continue;
    // carattere prima dello spazio, saltando tag chiusi (es. </sup>)
    let k = i - 1; while (k >= 0 && p[k] === '>') { const a = p.lastIndexOf('<', k); if (!/^<\/(sup|a|i|em|span)>/.test(p.slice(a, k + 1))) break; k = a - 1; }
    let e = p[k]; if (e === '»' || e === ')') e = p[k - 1];
    if (!'.?!'.includes(e)) continue;
    const nx = p.slice(i + 1, i + 2);
    if (!/[A-ZÀ-ÖØ-Þ«<0-9]/.test(nx)) continue;
    if (nx === '<' && !/^<(a |span|i>|em>|b>)/.test(p.slice(i + 1, i + 7))) continue;
    const w = (p.slice(0, k + 1).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).pop() || '').replace(/^[«(]/, '');
    const base = w.replace(/[.?!»)]+$/, '');
    if (e === '.' && (base.length <= 1 || ABBR.has(base.toLowerCase()) || /\.[A-Za-z]/.test(base) || /^\d+$/.test(base) && /^[a-z]/.test(nx))) continue;
    out.push(i);
  }
  return out;
}

// quanto è adatta una frase ad aprire un paragrafo: negativo = buona, positivo = da evitare
const DEBOLI = /^(?:«)?(?:Propone|Interroga|Chiede|Scrive|Lo |La sua|Il suo|I suoi|Le sue|Ne |Anche|Questo|Questa|Questi|Queste|Quello|Quella|Così|Poi|Ma |E |Però|Il giorno dopo|L'indomani|Lì|Qui |Allora|Infatti|Inoltre|Lui|Lei|Egli|Essa|Gli stessi|Lo stesso|La stessa|Le stesse|Fu |È |Era |Erano |Sono |Ci |Vi |Si |Non |He |She |It |They |This |These |That |Those |His |Her |Their |But |And |Then |There |Also |The next day|The same|Its |Davanti|Dietro|Sopra|Sotto|Accanto|«)/;
function apertura(p, c) {
  const t = p.slice(c + 1).replace(/<[^>]+>/g, '').trim(), w = t.split(/\s+/).slice(0, 9).join(' ');
  let s = 0;
  if (DEBOLI.test(t)) s += 60;
  if (/\b(1[89]\d\d|20\d\d)\b/.test(w)) s -= 25;
  else if (/^(?:Il|L'|On|In) ?\d{1,2}[°º]? (?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|January|February|March|April|May|June|July|August|September|October|November|December)/.test(t)) s += 45;
  if (/^(?:Il|L') ?\d{1,2} (?!gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)/.test(t)) s += 60;
  if (/[?]»?\s*$/.test(p.slice(0, c).replace(/<[^>]+>/g, ''))) s += 60;
  if (/^(?:Nel|Nei|Negli|Dal|Dopo|Fra|Tra|Alla|Al |A |In |Durante|Quando|After|In |During|When|At |On )/.test(t)) s -= 8;
  return s;
}

function dividi(p) {
  const n = parole(p); if (n <= SOGLIA) return null;
  const cs = confini(p); if (!cs.length) return null;
  const k = Math.max(2, Math.round(n / PARTE));
  const tagli = []; let prev = 0;
  for (let j = 1; j < k; j++) {
    const target = n * j / k; let best = null, bd = 1e9;
    for (const c of cs) {
      if (c <= prev) continue;
      if (parole(p.slice(prev, c)) < MINIMO || parole(p.slice(c)) < MINIMO) continue;
      const d = Math.abs(parole(p.slice(0, c)) - target) + apertura(p, c);
      if (d < bd) { bd = d; best = c; }
    }
    if (best !== null && apertura(p, best) < 60) { tagli.push(best); prev = best; }
  }
  if (!tagli.length) return null;
  const pezzi = []; let a = 0;
  for (const t of tagli) { pezzi.push(p.slice(a, t)); a = t + 1; }
  pezzi.push(p.slice(a));
  return pezzi.join('</p>\n<p>');
}

function run() {
  let nf = 0, np = 0;
  for (const file of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
    const f = path.join(ROOT, file), h = fs.readFileSync(f, 'utf8');
    const a = h.indexOf('<main'); if (a < 0) continue;
    let z = h.indexOf('<!--fonti-->', a); if (z < 0) z = h.indexOf('</main>', a);
    const area = h.slice(a, z);
    const nuova = area.replace(/<p>((?:(?!<\/?p[\s>]).)*?)<\/p>/gs, (m, p, off) => {
      if (/<br\b/i.test(p) || /^\s*<b>/.test(p)) return m;
      const prima = area.slice(0, off);
      if ((prima.match(/<blockquote\b/g) || []).length > (prima.match(/<\/blockquote>/g) || []).length) return m;
      const d = dividi(p); if (!d) return m;
      np++; return `<p>${d}</p>`;
    });
    // voci di elenco lunghe, senza blocchi dentro: stessa regola, con un paragrafo per parte
    const voci = nuova.replace(/<li>((?:(?!<\/?(?:li|p|ul|ol|div|details|figure|table|time|br|h[1-6])[\s>]).)*?)<\/li>/gs, (m, p) => {
      const d = dividi(p); if (!d) return m;
      np++; return `<li><p>${d}</p></li>`;
    });
    if (voci !== area) { fs.writeFileSync(f, h.slice(0, a) + voci + h.slice(z)); nf++; }
  }
  console.log(`paragrafi: ${np} divisi in ${nf} pagine`);
}
module.exports = run;
if (require.main === module) run();

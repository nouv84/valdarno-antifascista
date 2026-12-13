// Fondi alternati per staccare le sezioni nelle pagine lunghe.
// 1. Pagine con molte sezioni <h2 class="sub">: ogni sezione, dalla sua h2 alla successiva,
//    va in un <div class="blocco b0|b1">; le sezioni b0 hanno il fondo color sabbia.
// 2. Pagine a schede con il blocco «In breve»: le griglie di schede che seguono ricevono la classe
//    «alterna», e il CSS colora una scheda sì e una no.
// Idempotente: a ogni esecuzione toglie i blocchi messi la volta prima e li rifà.
// Se in una pagina le sezioni non sono allo stesso livello dell'HTML, la pagina viene saltata.
// Uso: node tools/blocchi.cjs (lo chiama anche og.cjs alla fine).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const APRI = k => `<div class="blocco b${k}"><!--blk-->`, CHIUDI = '<!--/blk--></div>';
const MIN = 4; // almeno tante sezioni perché valga la pena
const CONT = ['div', 'section', 'details', 'article', 'aside', 'figure', 'ul', 'ol', 'table', 'blockquote', 'nav', 'form'];
const reTag = new RegExp(`<(/?)(${CONT.join('|')})\\b[^>]*>`, 'gi');

// profondità relativa di un tratto di HTML (aperti meno chiusi), e minimo raggiunto
function prof(t) {
  let d = 0, min = 0, m;
  reTag.lastIndex = 0;
  while ((m = reTag.exec(t))) { d += m[1] ? -1 : 1; if (d < min) min = d; }
  return { d, min };
}

function sezioni(h, file) {
  // l'area dei contenuti: da main a <!--fonti--> (o </main>)
  const a = h.indexOf('<main'), z0 = h.indexOf('<!--fonti-->', a), z1 = h.indexOf('</main>', a);
  const z = z0 > 0 ? z0 : z1;
  if (a < 0 || z < 0) return h;
  const area = h.slice(a, z);
  const pos = [];
  const re = /<h2 class="sub"(?![^>]*id="s-(?:inbreve|stampa|more|fonti)")[^>]*>/g;
  let m;
  while ((m = re.exec(area))) pos.push(m.index);
  if (pos.length < MIN) return h;
  // le h2 devono stare allo stesso livello: fra una e l'altra la profondità non cambia
  for (let i = 0; i + 1 < pos.length; i++) {
    const p = prof(area.slice(pos[i], pos[i + 1]));
    if (p.d !== 0 || p.min < 0) { console.log(`blocchi: ${file} saltata (sezioni a livelli diversi)`); return h; }
  }
  // fine dell'ultima sezione: dove si chiude il contenitore comune, o una h2 esclusa, o la fine dell'area
  const last = pos[pos.length - 1];
  let fine = area.length, d = 0;
  reTag.lastIndex = last;
  while ((m = reTag.exec(area))) { d += m[1] ? -1 : 1; if (d < 0) { fine = m.index; break; } }
  const stop = area.slice(last + 1).search(/<h2 class="sub"[^>]*id="s-(?:stampa|more|fonti)"/);
  if (stop >= 0 && last + 1 + stop < fine) fine = last + 1 + stop;
  if (prof(area.slice(last, fine)).d !== 0) { console.log(`blocchi: ${file} saltata (fine sezione non chiara)`); return h; }
  let out = area.slice(0, pos[0]);
  pos.forEach((p, i) => {
    const e = i + 1 < pos.length ? pos[i + 1] : fine;
    out += APRI(i % 2 ? 0 : 1) + area.slice(p, e) + CHIUDI;
  });
  out += area.slice(fine);
  return h.slice(0, a) + out + h.slice(z);
}

function run() {
  let n = 0;
  for (const file of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
    const f = path.join(ROOT, file);
    const prima = fs.readFileSync(f, 'utf8');
    // togli i blocchi della volta prima
    let h = prima.replace(/<div class="blocco b[01]"><!--blk-->/g, '').replace(/<!--\/blk--><\/div>/g, '');
    h = h.replace(/<div class="grid2 alterna">/g, '<div class="grid2">');
    h = sezioni(h, file);
    // pagine a schede: la griglia subito dopo «In breve»
    const ib = h.indexOf('<!--/inbreve-->');
    if (ib > 0) h = h.slice(0, ib) + h.slice(ib).replace(/<div class="grid2">/g, '<div class="grid2 alterna">');
    if (h !== prima) { fs.writeFileSync(f, h); n++; }
  }
  console.log(`blocchi: ${n} pagine aggiornate`);
}
module.exports = run;
if (require.main === module) run();

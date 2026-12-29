// Bibliografia in fondo alle pagine, dopo le note: solo libri e saggi già citati nelle note della pagina.
// Il blocco sta fra <!--biblio--> e <!--/biblio-->, subito dopo <!--/fonti-->; a ogni esecuzione viene rifatto.
// fonti.cjs rimette le note prima di <!--biblio-->, quindi l'ordine resta: Fonti, poi Bibliografia.
// Uso: node tools/bibliografia.cjs (lo chiama og.cjs dopo fonti.cjs).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const L = {
  santoni: "L. Santoni, <i>Dal buio della miniera alla luce della libertà: l'antifascismo e la resistenza nel Comune di Cavriglia e nel bacino lignitifero del Valdarno</i>, Vangelista, Milano, 1986.",
  gracci: 'A. Gracci, <i>Brigata Sinigaglia</i>, Feltrinelli, 1975.',
  foscolo: 'H. Foscolo (R. Chiosi), <i>Il primo libro della Brigata «Mameli»</i>, Tipografia Valdarnese, San Giovanni Valdarno, 1946.',
  secciani: 'P. Secciani (a cura di), <i>Memorie. Seconda guerra mondiale 1940-45: racconti di vita</i>, Consiglio regionale della Toscana, 2018.',
  bertoncini: 'P. Bertoncini, «Le miniere e il passaggio del fronte», in <i>Memorie di una terra</i>, MINE Cavriglia.',
  cavarocchi: 'F. Cavarocchi (a cura di), <i>Resistenze, femminile plurale</i>, Consiglio regionale della Toscana, 2025.',
  nassini: 'C. Nassini, <i>Tra donne sole. La ricostruzione del paese da parte delle donne dopo il secondo conflitto mondiale. Il caso aretino</i>, Consiglio regionale della Toscana, 2013.',
  matassini: 'B. Matassini, <i>Donne e operaie nella storia del Valdarno</i>, edizioni Antinebbia, Faella (Pian di Scò), 2008, prefazione di F. Santucci.',
  fantoni: 'G. Fantoni, «La Mineraria lavori o lasci lavorare: myth and memory of a labour struggle in Tuscany», <i>Modern Italy</i>, 16/2, 2011.',
  nocentini: 'T. Nocentini, <i>Mezzadria ad Arezzo</i>, Consiglio regionale della Toscana, 2011.',
  cecconi: 'V. Cecconi, <i>Memorie di un centenario. Vittorio Cecconi Arrivabene. Partigiano prima e dopo la liberazione</i>, a cura di F. Cecconi, Consiglio regionale della Toscana, 2026.',
  nocentini46: 'T. Nocentini, <i>Arezzo 1946. Le prime elezioni amministrative. Le donne entrano nella vita politica</i>, Consiglio regionale della Toscana, Edizioni dell\'Assemblea, 2026.',
  ensoli: 'A. Ensoli, <i>Strage impunita, strage dimenticata</i>, Consiglio regionale della Toscana, 2010.',
  viligiardi: 'M. Viligiardi, <i>Intorno al bidone. Una storia industriale italiana</i>, Consiglio regionale della Toscana, 2010.',
  contini: 'G. Contini, <i>La memoria divisa</i>, Rizzoli, 1997.',
  paggi: 'L. Paggi (a cura di), <i>Storia e memoria di un massacro ordinario</i>, 1996.',
  levi: 'M. A. Levi, <i>Il Gruppo di combattimento «Friuli» nella guerra di liberazione</i>, 1945; ristampa Roma, 1997.',
  gentile98: 'C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, 1998.',
  ragghianti: 'C. L. Ragghianti, <i>Il monumento alla famiglia umana</i>, Loro Ciuffenna, 1979.',
  fiaschi: 'L. Fiaschi (a cura di), <i>Volti. Uomini e donne del Valdarno nei ritratti di Venturino Venturi</i>, Polistampa, 2007.',
  ligniti: 'G. Sacchetti, <i>Ligniti per la Patria</i>, Ediesse, 2002.',
  camicie: 'G. Sacchetti, <i>Camicie nere in Valdarno. Cronache inedite del 23 marzo 1921</i>, BFS, 1996.',
  imboscata: "G. Sacchetti, <i>L'imboscata. Foiano della Chiana, 1921</i>, Consiglio regionale della Toscana, 2022.",
  satto24: 'C. Satto (a cura di), <i>Il fascismo toscano. Il caso del Valdarno Superiore: dimensione locale e prospettiva nazionale</i>, Aska, Firenze, 2024.',
  rogari: 'S. Rogari (a cura di), <i>Il biennio nero in Toscana</i>, Consiglio regionale della Toscana, 2022.',
  lupi: 'D. Lupi, <i>Parchi e viali della Rimembranza</i>, Bemporad, 1923.',
  aicvas: 'AICVAS, <i>La Spagna nel nostro cuore</i>, 1996.',
  morandini: 'D. Morandini, <i>...Raccontare... Frammenti. La mia generazione 1928-1944</i>, Firenze, Paideia, 2005.',
  ermini: 'G. Ermini, <i>Frammenti di vita</i>, memorie, Tipografia Sartimagi, Figline Valdarno, 2005.',
  terhoeven: 'P. Terhoeven, <i>Oro alla patria. Donne, guerra e propaganda nella giornata della Fede fascista</i>, il Mulino, 2006.',
  ferrucci: 'A. Ferrucci, <i>Un sogno in rotaia. La tramvia nel Valdarno Superiore</i>, Aska, 2014.',
};
const P = {
  'ventennio-lotte.html': ['ligniti', 'camicie', 'imboscata', 'rogari', 'satto24'],
  'ventennio-regime.html': ['satto24', 'rogari', 'lupi'],
  'ventennio-antifascisti.html': ['satto24', 'aicvas'],
  'guerra-formazioni.html': ['cecconi', 'santoni', 'gracci', 'secciani'],
  'guerra-fatti.html': ['cecconi', 'cavarocchi', 'nassini'],
  'guerra-fronte.html': ['bertoncini', 'secciani'],
  'partigiani.html': ['santoni', 'gracci', 'foscolo'],
  'donne.html': ['matassini', 'cavarocchi', 'nassini', 'nocentini46'],
  'dopo-ricostruzione.html': ['nocentini46', 'nassini'],
  'dopo-lavoro.html': ['matassini', 'viligiardi', 'nocentini', 'fantoni'],
  'dopo-memoria.html': ['ensoli'],
  'vita-quotidiana.html': ['ermini', 'morandini', 'secciani', 'terhoeven', 'ferrucci'],
  'documenti-san-giovanni-valdarno.html': ['levi', 'gentile98'],
  'documenti-loro-ciuffenna.html': ['ragghianti', 'fiaschi'],
  'en-donne.html': ['matassini', 'nassini', 'nocentini46'],
  'en-dopo.html': ['matassini', 'nocentini', 'nocentini46', 'contini', 'paggi', 'fantoni'],
};
function run() {
  for (const [file, keys] of Object.entries(P)) {
    const f = path.join(ROOT, file); if (!fs.existsSync(f)) continue;
    const prima = fs.readFileSync(f, 'utf8');
    let h = prima.replace(/<!--biblio-->[\s\S]*?<!--\/biblio-->/g, '');
    const z = h.indexOf('<!--/fonti-->'); if (z < 0) { console.log(`bibliografia: ${file} senza note, saltata`); continue; }
    const en = /<html[^>]*lang="en"/.test(h);
    const blk = `<!--biblio--><section class="band fontiband" aria-labelledby="biblio-h"><div class="wrap"><h2 class="fonti-h" id="biblio-h">${en ? 'Further reading' : 'Bibliografia'}</h2><ul class="biblio">${keys.map(k => `<li>${L[k]}</li>`).join('')}</ul></div></section><!--/biblio-->`;
    h = h.slice(0, z + 13) + blk + h.slice(z + 13);
    if (h !== prima) fs.writeFileSync(f, h);
  }
}
module.exports = run;
if (require.main === module) run();

// Capitoli lunghi divisi in più pagine. La pagina d'ingresso (chiave di PARTI) mostra una scheda per parte
// con l'elenco dei titoli; ogni parte ha in cima la striscia per passare alle altre.
// I vecchi indirizzi con l'ancora (ventennio-regime.html#v-podesta) portano alla parte giusta.
// Si rifà a ogni costruzione, dopo indice.cjs, che dà un id a tutti i titoli.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PARTI = {
  ventennio: { titolo: 'Il ventennio', parti: [
    ['ventennio-lotte', 'Le lotte e lo squadrismo', '1919–1923', 'Gli scioperi dei minatori, l\'insurrezione del 23 marzo 1921, le spedizioni fasciste e il processo.'],
    ['ventennio-regime', 'Il fascio e il regime', '1920–1943', 'Come nascono i fasci nei paesi, chi si iscrive, chi comanda. I podestà e i plebisciti.'],
    ['ventennio-lavoro', 'Miniere, fabbriche e popolazione', '1923–1951', 'Le miniere fra crisi e autarchia, il censimento dell\'industria, gli abitanti Comune per Comune.'],
    ['ventennio-antifascisti', 'Antifascisti e perseguitati', '1924–1943', 'Il confino, il Tribunale speciale, il dissenso, i volontari in Spagna, il luglio 1943.'],
  ] },
  guerra: { titolo: 'Guerra e Resistenza', parti: [
    ['guerra-formazioni', 'Le brigate e le bande', '1943–1944', 'Sinigaglia, Chiatti, Lanciotto, Mameli, Renzino e le bande del Pratomagno.'],
    ['guerra-fatti', 'Scontri, bombe e voci', 'primavera ed estate 1944', 'Gli scontri paese per paese, le bombe, le donne che nascosero e curarono.'],
    ['guerra-fronte', 'Il passaggio del fronte', 'luglio 1944–1945', 'La liberazione dei paesi: la cartina, le date, i diari dei reparti alleati.'],
  ] },
  dopo: { titolo: 'Il dopoguerra', parti: [
    ['dopo-ricostruzione', 'Ricostruire e votare', '1944–1946', 'I CLN e le prime giunte, i profughi, le mine, i sindaci eletti e il voto del 2 giugno.'],
    ['dopo-lavoro', 'Il lavoro e le miniere', '1944–1994', 'I mezzadri, la Ferriera, le vetrerie e le miniere occupate dai minatori.'],
    ['dopo-memoria', 'La memoria', 'dal 1945 a oggi', 'Le lapidi, le medaglie, i musei, i libri. E le bombe nere degli anni Settanta.'],
  ] },
};
const leggi = p => fs.readFileSync(path.join(ROOT, p + '.html'), 'utf8');
const VIA = /<!--parti-->[\s\S]*?<!--\/parti-->\n?/g;

module.exports = function parti() {
  for (const [base, { titolo, parti }] of Object.entries(PARTI)) {
    const mappa = {}, schede = [];
    parti.forEach(([slug, nome, anni, testo], k) => {
      let h = leggi(slug).replace(VIA, '');
      const main = h.slice(h.indexOf('</header>', h.indexOf('<main')), h.indexOf('<!--fonti-->'));
      for (const m of main.matchAll(/\sid="([^"]+)"/g)) if (!/^(indice|rif-\d+|fonte-\d+|s-stampa.*|\w+T)$/.test(m[1])) mappa[m[1]] = slug;
      const voci = [...main.matchAll(/<li><a href="#([^"]+)">([\s\S]*?)<\/a><\/li>/g)].filter(m => mappa[m[1]] === slug);
      schede.push(`<div class="parte"><p class="kk">Parte ${k + 1} · ${anni}</p><p class="pt"><a href="${slug}.html">${nome}</a></p><p>${testo}</p><details><summary>${voci.length} capitoli</summary><ul>${voci.map(v => `<li><a href="${slug}.html#${v[1]}">${v[2]}</a></li>`).join('')}</ul></details></div>`);
      const nav = `<!--parti--><div class="band partiband"><nav class="wrap parti" aria-label="${titolo}: le parti"><a class="su" href="${base}.html">${titolo}</a>${parti.map(([s, n], i) => `<a href="${s}.html"${s === slug ? ' aria-current="page"' : ''}><span>${i + 1}</span> ${n}</a>`).join('')}</nav></div><!--/parti-->\n`;
      const i = h.indexOf('</header>', h.indexOf('<main')) + 9;
      fs.writeFileSync(path.join(ROOT, slug + '.html'), h.slice(0, i) + '\n' + nav + h.slice(i).replace(/^\n+/, ''));
    });
    let h = leggi(base); if (!h.includes('<!--parti-->')) throw new Error('parti: manca il segnaposto in ' + base);
    const gruppi = parti.map(([s]) => [s, Object.keys(mappa).filter(x => mappa[x] === s)]);
    const salto = `<script>{const a=decodeURIComponent(location.hash.slice(1)),g=${JSON.stringify(Object.fromEntries(gruppi))};for(const p in g)if(g[p].includes(a))location.replace(p+'.html#'+a)}</script>`;
    h = h.replace(VIA, () => `<!--parti--><nav class="partig" aria-label="Le parti del capitolo">${schede.join('')}</nav>${salto}<!--/parti-->\n`);
    fs.writeFileSync(path.join(ROOT, base + '.html'), h);
  }
  console.log(`parti: ${Object.values(PARTI).reduce((s, p) => s + p.parti.length, 0)} pagine`);
};
module.exports.PARTI = PARTI;
if (require.main === module) module.exports();

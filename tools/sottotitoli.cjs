// Sottotitoli dentro i tratti di testo più lunghi, per orientarsi leggendo dal telefono.
// Per ogni pagina: [inizio del paragrafo, sottotitolo]. Il sottotitolo va prima del paragrafo
// che comincia con quel testo, un livello sotto il titolo che lo precede. Il testo non cambia.
// Se la frase indicata sta a metà di un paragrafo, il paragrafo viene diviso lì.
// Idempotente: toglie i sottotitoli messi la volta prima e li rifà. Va eseguito dopo paragrafi.cjs.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const S = {
  'dopo.html': [
    ['Nel gennaio 1948 i minatori', 'Le lotte del 1948'],
    ["Dal maggio 1949 all'aprile 1950 i minatori", 'La miniera ai minatori'],
    ['Le donne hanno una parte grande', 'Le donne dei minatori'],
    ['La questione arriva alla Camera', 'In Parlamento'],
    ['Nel 1955 circa 1.500 persone', 'Il cielo aperto e la centrale'],
    ['Nel 1958 Bigiandi scrive', 'Beccastrini e la fine delle miniere'],
  ],
  'guerra.html': [
    ['Un bambino di Cavriglia, nato nel 1936', 'Il ricordo di un bambino del Cetinale'],
    ["L'8 luglio 1944, quattro giorni dopo", "L'8 luglio 1944"],
    ["La medaglia d'oro al valor militare alla memoria", 'La medaglia d\'oro'],
    ['Il giorno dopo i compagni ritrovano il corpo', 'La memoria'],
    ['Una cartina britannica disegnata a mano', 'Le carte dei reparti alleati'],
    ["Lo stesso libro racconta l'arrivo a Figline", "L'arrivo a Figline"],
    ["Un altro sguardo dall'interno dei reparti", 'I ricordi dei soldati'],
  ],
  'comune-figline-e-incisa-valdarno.html': [
    ['Nel 1979 lo storico Gianluca Bolis', "L'antifascismo dal 1919 al 1942"],
    ['Le carte del Comitato di liberazione nazionale di Figline', 'Le carte del CLN'],
    ["All'Imperial War Museum di Londra c'è una fotografia", "Una fotografia dell'agosto 1944"],
    ['Il fascicolo «Figline Valdarno» del governo militare alleato', 'Il governo militare alleato'],
    ["Nell'estate 1944 l'Aretino era", 'Le basi tedesche e il tifo'],
    ['Il 7 ottobre 1944 il sindaco di Incisa', 'Le relazioni dei Comuni, 1944-1945'],
  ],
  'comune-san-giovanni-valdarno.html': [
    ['Il 25 aprile 2020 il Comune ha pubblicato', 'Le foto del Bundesarchiv'],
    ['Nel febbraio 2020 una classe quinta', 'I volontari del gruppo «Friuli»'],
    ['Le carte del governo militare alleato di Arezzo', 'Le carte alleate'],
    ['Nei documenti tedeschi studiati', 'Nei documenti tedeschi'],
  ],
};
const testo = s => s.replace(/<[^>]+>/g, '').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function run() {
  for (const [file, voci] of Object.entries(S)) {
    const f = path.join(ROOT, file); if (!fs.existsSync(f)) continue;
    const prima = fs.readFileSync(f, 'utf8');
    let h = prima.replace(/<h[3-6] class="sottot">.*?<\/h[3-6]>\n?/g, '');
    for (const [inizio, tit] of voci) {
      const re = /<p>((?:(?!<\/p>).)*)<\/p>/gs; let m, trovati = [];
      while ((m = re.exec(h))) if (testo(m[1]).startsWith(inizio)) trovati.push(m.index);
      if (!trovati.length) {
        // la frase sta a metà di un paragrafo: lo divido lì, dopo la fine della frase precedente
        const k = h.indexOf('. ' + inizio);
        if (k > 0 && h.indexOf('. ' + inizio, k + 1) < 0 && h.lastIndexOf('<p>', k) > h.lastIndexOf('</p>', k)) {
          h = h.slice(0, k + 1) + '</p>\n<p>' + h.slice(k + 2);
          re.lastIndex = 0; while ((m = re.exec(h))) if (testo(m[1]).startsWith(inizio)) trovati.push(m.index);
        }
      }
      if (trovati.length !== 1) { console.log(`sottotitoli: ${file} «${inizio}» trovato ${trovati.length} volte, saltato`); continue; }
      const at = trovati[0];
      const hs = [...h.slice(0, at).matchAll(/<h([1-6])(?![^>]*sottot)[\s>]/g)];
      const liv = Math.min(6, (hs.length ? +hs[hs.length - 1][1] : 2) + 1);
      h = h.slice(0, at) + `<h${liv} class="sottot">${esc(tit)}</h${liv}>\n` + h.slice(at);
    }
    if (h !== prima) fs.writeFileSync(f, h);
  }
}
module.exports = run;
if (require.main === module) run();

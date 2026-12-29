// Indice in cima alle pagine lunghe scritte a mano: si rifà dai titoli a ogni costruzione.
// I titoli senza id ne ricevono uno, così anche la ricerca può aprire il punto giusto.
// Al computer l'elenco è aperto, sul telefono si apre toccandolo.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGINE = ['ventennio-lotte', 'ventennio-regime', 'ventennio-lavoro', 'ventennio-antifascisti', 'guerra-formazioni', 'guerra-fatti', 'guerra-fronte', 'partigiani', 'deportati', 'donne', 'dopo-ricostruzione', 'dopo-lavoro', 'dopo-memoria', 'giustizia', 'voci', 'luoghi'];
const slug = t => t.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 7).join('-');

module.exports = function indice() {
  let tot = 0;
  for (const p of PAGINE) {
    const F = path.join(ROOT, p + '.html');
    let h = fs.readFileSync(F, 'utf8').replace(/<!--indice-->[\s\S]*?<!--\/indice-->\n?/, '');
    const i0 = h.indexOf('</header>', h.indexOf('<main')) + 9, i1 = h.indexOf('<div class="band pagerband">');
    if (i0 < 9 || i1 < i0) throw new Error('indice: struttura cambiata in ' + p);
    const usati = new Set([...h.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])), voci = [];
    const corpo = h.slice(i0, i1).replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (tutto, n, attr, testo) => {
      const vh = /class="[^"]*\bvh\b/.test(attr);
      if (vh) return tutto;
      let id = (attr.match(/\bid="([^"]+)"/) || [])[1];
      if (!id) {
        const base = 'c-' + slug(testo); id = base;
        for (let k = 2; usati.has(id); k++) id = base + '-' + k;
        usati.add(id); attr = ` id="${id}"` + attr;
      }
      voci.push({ id, t: testo.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), g: n === '2' || /class="[^"]*\bdh\b/.test(attr) });
      return `<h${n}${attr}>${testo}</h${n}>`;
    });
    const gruppi = voci.some(v => v.g && !/-h$/.test(v.id)) && voci.some(v => !v.g), capitoli = voci.filter(v => !/-h$/.test(v.id)).length;
    const li = voci.map(v => `<li${gruppi && v.g && !/-h$/.test(v.id) ? ' class="g"' : ''}><a href="#${v.id}">${v.t}</a></li>`).join('');
    const box = `<!--indice--><div class="band indiceband"><nav class="wrap indice" id="indice" aria-label="In questa pagina"><details><summary>In questa pagina <span>${capitoli} capitoli</span></summary><ol>${li}</ol></details><script>if(matchMedia('(min-width:900px)').matches)document.querySelector('#indice details').open=true</script></nav></div><!--/indice-->\n`;
    h = h.slice(0, i0) + '\n' + box + corpo.replace(/^\n+/, '') + h.slice(i1);
    fs.writeFileSync(F, h); tot += voci.length;
  }
  console.log(`indice: ${tot} capitoli in ${PAGINE.length} pagine`);
};
if (require.main === module) module.exports();

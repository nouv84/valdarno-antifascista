// Pagina generata: cartelli.html, una scheda da stampare per ogni luogo della memoria della valle,
// con codice QR verso la pagina del sito. I codici SVG si generano con tools/qr.py e si rifanno se l'indirizzo cambia.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
module.exports = function cartelli(X) {
  const { D, page, esc, out, sidx, testo, ROOT } = X;
  const SITO = 'https://valdarnoantifascista.it/';
  // indice del luogo in D.luoghi → pagina del sito con la sua storia
  const DEST = {
    0: 'strage-pian-dalbero.html', 5: 'strage-pian-dalbero.html', 2: 'strage-san-pancrazio.html',
    4: 'strage-cavriglia.html', 6: 'strage-cavriglia.html', 7: 'strage-cavriglia.html', 8: 'strage-cavriglia.html',
    9: 'strage-le-matole.html', 10: 'comune-cavriglia.html', 17: 'comune-cavriglia.html',
    11: 'strage-san-giustino-ponte-orenaccio.html', 12: 'strage-san-giustino-ponte-orenaccio.html',
    13: 'strage-bucine-luglio-1944.html', 14: 'strage-villa-il-focardo.html', 15: 'deportati.html#dep-calo',
    16: 'campo-laterina.html', 18: 'comune-montevarchi.html', 19: 'formazione-brigata-lanciotto.html',
    20: 'strage-loro-ciuffenna-luglio-1944.html', 21: 'comune-loro-ciuffenna.html',
    22: 'strage-santa-lucia.html', 23: 'comune-san-giovanni-valdarno.html', 25: 'strage-santa-lucia.html',
  };
  const L = D.luoghi;
  if (L.length !== 26 || L[21][0] !== L[24][0] || L[1][1] !== 'Firenze') throw new Error('cartelli: i luoghi sono cambiati, rivedere DEST');
  const LD = D.LDEST;
  if (LD.length !== L.length || Object.keys(DEST).some(i => LD[i].split('#')[0] !== DEST[i].split('#')[0])) throw new Error('cartelli: LDEST in site.js e DEST non coincidono');
  const sl = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const schede = Object.keys(DEST).map(Number).map(i => {
    const l = L[i];
    const cosa = i === 21 ? `${L[24][2]}. ${l[2]}` : l[2];
    return { i, nome: l[0], comune: l[1], cosa, ric: l[3], dest: DEST[i], id: sl(l[0]) };
  }).sort((a, b) => a.comune.localeCompare(b.comune, 'it') || a.i - b.i);

  const dir = path.join(ROOT, 'img', 'qr');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of schede) {
    const f = path.join(dir, s.id + '.svg'), url = SITO + s.dest;
    if (!fs.existsSync(f) || !fs.readFileSync(f, 'utf8').includes(`<!-- ${url} -->`)) execFileSync('python3', ['-I', path.join(ROOT, 'tools', 'qr.py'), url, f]);
  }

  const card = s => `<article class="cartello" id="c-${s.id}">
<p class="k">Valdarno antifascista · Luoghi della memoria</p>
<h2>${esc(s.nome)}</h2>
<p class="dove">${esc(s.comune)}</p>
<p class="cosa">${esc(s.cosa)}.</p>
${s.ric ? `<p class="ric">Ricorrenza: ${esc(s.ric)}</p>\n` : ''}<div class="qrrow"><img class="qr" src="img/qr/${s.id}.svg" width="150" height="150" alt="Codice QR che apre la pagina ${esc(s.dest.replace(/#.*/, ''))} del sito"><p>Inquadra il codice con il telefono per leggere che cosa accadde qui, i nomi e le fonti.<span class="url">valdarnoantifascista.it/<wbr>${esc(s.dest.replace(/#.*/, ''))}</span></p></div>
<p class="nostampa"><a href="${s.dest}">Apri la pagina</a><button type="button" class="btn" data-cartello="c-${s.id}" aria-label="Stampa la scheda di ${esc(s.nome)}">Stampa</button></p>
</article>`;

  const body = `<p>Per ogni lapide, cippo o monumento della valle c'è qui una scheda da stampare su un foglio A4: il nome del luogo, che cosa ricorda, la data della ricorrenza e un codice QR che porta alla pagina del sito con la storia. Sono pensate per i Comuni, le sezioni ANPI, le scuole e le associazioni che curano questi luoghi, che possono stamparle, plastificarle e appenderle in una bacheca vicino al monumento, d'accordo con chi lo gestisce.</p>
<p>Il codice apre soltanto l'indirizzo della pagina: non conta le visite e non registra nulla di chi lo inquadra. Le schede si possono stampare e copiare liberamente. Se un'informazione è sbagliata o manca un luogo, <a href="contatti.html">scrivici</a>.</p>
<p class="nostampa"><button type="button" class="btn" data-cartello="tutte">Stampa tutte le schede</button> <span class="src">${schede.length} schede, una per foglio</span></p>
<div class="cartelli">
${schede.map(card).join('\n')}
</div>
<script>document.addEventListener('click',e=>{const b=e.target.closest('[data-cartello]');if(!b)return;const id=b.dataset.cartello;if(id!=='tutte'){document.body.dataset.cartello=id;document.getElementById(id).classList.add('stampa-qui')}window.print();setTimeout(()=>{document.querySelectorAll('.stampa-qui').forEach(x=>x.classList.remove('stampa-qui'));delete document.body.dataset.cartello},500)});</script>`;

  out['cartelli.html'] = page({ file: 'cartelli.html', title: 'Schede con codice QR per i luoghi della memoria',
    desc: 'Una scheda da stampare per ogni lapide, cippo e monumento della Resistenza e delle stragi del 1944 nel Valdarno, con un codice QR che porta alla storia del luogo.',
    crumbs: [['luoghi.html', 'Luoghi']], k: 'Luoghi · Da stampare', h1: 'Schede per i luoghi della memoria',
    lead: 'Un foglio per ogni lapide e cippo della valle, con un codice QR che porta alla sua storia.', body });
  sidx.push(['cartelli', 'Schede per i luoghi della memoria', testo(body.replace(/<script[\s\S]*?<\/script>/g, '')).slice(0, 3000)]);
};

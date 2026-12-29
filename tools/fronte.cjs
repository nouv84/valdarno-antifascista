/* Carta schematica del passaggio del fronte (guerra.html, tra <!--fronte--> e <!--/fronte-->).
   Ridisegna, senza copiarle, le informazioni della cartina britannica «Ricasoli to Gaville»,
   della carta della 1ª Brigata corazzata canadese e della storia della 4ª Divisione britannica,
   come sono riassunte nel testo della pagina. Coordinate approssimate. Si lancia con: node tools/fronte.cjs */
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'guerra-fronte.html');
const L0 = 11.36, L1 = 11.78, A0 = 43.40, A1 = 43.74, W = 540, H = 600;
const P = (lon, lat) => [(lon - L0) / (L1 - L0) * W, (A1 - lat) / (A1 - A0) * H];
const f = v => v.toFixed(1);
const line = pts => pts.map((p, i) => (i ? 'L' : 'M') + P(p[0], p[1]).map(f).join(' ')).join(' ');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// luoghi (coordinate approssimate)
const LU = {
  sanpancrazio: [11.60, 43.44], pergine: [11.68, 43.47], bucine: [11.61, 43.48], mercatale: [11.555, 43.50],
  montevarchi: [11.57, 43.525], ricasoli: [11.545, 43.535], sangiovanni: [11.53, 43.565], montecarlo: [11.515, 43.555],
  cavriglia: [11.49, 43.52], castelnuovo: [11.50, 43.545], meleto: [11.485, 43.556], gaville: [11.46, 43.585],
  santalucia: [11.43, 43.605], figline: [11.47, 43.62], piandalbero: [11.40, 43.635], incisa: [11.45, 43.66],
  laterina: [11.72, 43.51], terranuova: [11.59, 43.55], loro: [11.63, 43.59], reggello: [11.53, 43.68], pianisco: [11.55, 43.64]
};
const arno = [[11.76, 43.50], [11.72, 43.51], [11.66, 43.50], [11.60, 43.515], [11.57, 43.53], [11.53, 43.565], [11.50, 43.595], [11.47, 43.62], [11.45, 43.66], [11.45, 43.70], [11.42, 43.73], [11.39, 43.745]];
const prato = [[11.53, 43.735], [11.60, 43.70], [11.65, 43.66], [11.70, 43.62], [11.75, 43.58]];
const chianti = [[11.37, 43.66], [11.41, 43.59], [11.45, 43.52], [11.50, 43.45], [11.54, 43.41]];

// percorsi: [classe, punti]
const R = [
  ['fr-bed', ['montevarchi', 'sangiovanni']],
  ['fr-sur', ['ricasoli', 'montecarlo']],
  ['fr-ham', ['ricasoli', 'cavriglia', 'castelnuovo', 'meleto']],
  ['fr-sli', ['meleto', 'gaville']],
  ['fr-4d', ['gaville', 'santalucia', 'figline']],
  ['fr-4d', ['santalucia', 'piandalbero']],
  ['fr-4d', ['figline', 'incisa']]
].map(([c, ks]) => [c, ks.map(k => LU[k])]);

// date dei reparti alleati sulle fonti della pagina
const CAN = new Set(['sanpancrazio', 'pergine', 'mercatale', 'ricasoli', 'sangiovanni']);
const D = [
  ['sanpancrazio', '6–7 lug', 'San Pancrazio', 1], ['pergine', '16 lug', 'Pergine', 1], ['mercatale', '17 lug', 'Mercatale', -1],
  ['ricasoli', '21 lug', 'Ricasoli', 0], ['sangiovanni', '22 lug', 'S. Giovanni', 1], ['montevarchi', '24 lug: banda in piazza', 'Montevarchi', 1],
  ['cavriglia', '', 'Cavriglia', -1], ['castelnuovo', '', 'Castelnuovo', -1], ['meleto', '', 'Meleto', -1], ['montecarlo', '', 'Montecarlo', 3],
  ['gaville', '', 'Gaville', 1], ['santalucia', '28 lug', 'Santa Lucia', -1], ['figline', '29 lug', 'Figline', 1],
  ['piandalbero', '30 lug', "Pian d'Albero", 1], ['incisa', '31 lug: a un miglio', 'Incisa', 1]
];
const altri = [['Bucine', 'bucine'], ['Laterina', 'laterina'], ['Terranuova', 'terranuova'], ['Loro Ciuffenna', 'loro'], ['Reggello', 'reggello'], ['Pian di Scò', 'pianisco']];

const arrow = (c, pts) => { const [a, b] = [P(...pts[pts.length - 2]), P(...pts[pts.length - 1])]; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return `<path d="M0 0L-11 -5.5L-11 5.5Z" class="${c} fr-h" transform="translate(${f(b[0])} ${f(b[1])}) rotate(${f(ang)})"/>`; };

let s = `<svg id="fmap" viewBox="0 40 530 530" role="img" aria-labelledby="fmap-t">
<title id="fmap-t">Carta schematica del passaggio del fronte nel Valdarno, luglio 1944: percorsi dei reparti alleati e date di arrivo</title>
<rect x="0" y="0" width="${W}" height="${H}" class="em-bg"/>
<path d="${line(prato)}" class="em-mont" stroke-width="44"/><path d="${line(chianti)}" class="em-mont" stroke-width="40"/>
<path d="${line(arno)}" class="em-arno"/>
<text x="${f(P(11.66, 43.665)[0])}" y="${f(P(11.66, 43.665)[1])}" class="em-lab" transform="rotate(-38 ${P(11.66, 43.665).map(f).join(' ')})">PRATOMAGNO</text>
<text x="${f(P(11.40, 43.47)[0])}" y="${f(P(11.40, 43.47)[1])}" class="em-lab" transform="rotate(-62 ${P(11.40, 43.47).map(f).join(' ')})">MONTI DEL CHIANTI</text>
<text x="10" y="58" class="em-dir">↖ Firenze</text><text x="470" y="${f(P(11.76, 43.45)[1])}" class="em-dir" text-anchor="end">Arezzo ↘</text>
` + R.map(([c, pts]) => `<path d="${line(pts)}" class="fr-r ${c}"/>` + arrow(c, pts)).join('') +
  altri.map(([n, k]) => { const [x, y] = P(...LU[k]); return `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" class="em-c"/><text x="${f(x + 5)}" y="${f(y + 4)}" class="fr-alt">${n}</text>`; }).join('') +
  D.map(([k, d, n, side]) => {
    let [x, y] = P(...LU[k]); const anc = side === 1 ? 'start' : side < 0 ? 'end' : side === 3 ? 'start' : 'middle'; const dx = side === 1 ? 7 : side < 0 ? -7 : side === 3 ? -4 : 0; const dy = side === 0 || side === 3 ? 17 : 0;
    y += dy; return (CAN.has(k) ? `<rect x="${f(x - 5)}" y="${f(y - dy - 5)}" width="10" height="10" transform="rotate(45 ${f(x)} ${f(y - dy)})" class="fr-cd"/>` : '') + `<circle cx="${f(x)}" cy="${f(y - dy)}" r="3.5" class="fr-p"/><text x="${f(x + dx)}" y="${f(y - 2)}" text-anchor="${anc}" class="fr-n">${esc(n)}</text>` +
      (d ? `<text x="${f(x + dx)}" y="${f(y + 11)}" text-anchor="${anc}" class="fr-d">${esc(d)}</text>` : '');
  }).join('') + `</svg>`;

const leg = `<li><svg width="26" height="14" aria-hidden="true"><rect x="8" y="2" width="10" height="10" transform="rotate(45 13 7)" class="fr-cd"/></svg>Luoghi e date della carta della 1ª Brigata corazzata canadese</li>` + [['fr-bed', '«Bedfords» (cartina «Ricasoli to Gaville»)'], ['fr-sur', '«Surreys», verso Passelli, Castelvecchio e Montecarlo'], ['fr-ham', '«Hampshires»'], ['fr-sli', '«SLI»'], ['fr-4d', '4ª Divisione, 28–31 luglio (storia della divisione)']]
  .map(([c, t]) => `<li><svg width="26" height="10" aria-hidden="true"><path d="M1 5H25" class="fr-r ${c}"/></svg>${t}</li>`).join('');

const block = `<!--fronte--><figure class="fronte">${s}<ul class="fr-leg">${leg}</ul><figcaption class="cap">Carta schematica disegnata per questo sito, non in scala e con coordinate approssimate. Riassume le cartine «Ricasoli to Gaville» e «Operations of 1 Cdn Armd Bde» e la storia della 4ª Divisione britannica descritte qui sopra. Le date sono quelle in cui arrivarono i reparti, non per forza quelle della liberazione; i luoghi senza data non ne hanno una nelle fonti.</figcaption></figure><!--/fronte-->`;

let h = fs.readFileSync(FILE, 'utf8');
if (/<!--fronte-->[\s\S]*?<!--\/fronte-->/.test(h)) h = h.replace(/<!--fronte-->[\s\S]*?<!--\/fronte-->/, block);
else throw new Error('segnaposto <!--fronte--><!--/fronte--> mancante in guerra-fronte.html');
fs.writeFileSync(FILE, h);
console.log('carta del fronte aggiornata');

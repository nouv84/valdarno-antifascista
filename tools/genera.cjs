// Genera le pagine delle stragi, dei Comuni, delle formazioni e delle persone
// a partire dai dati di site.js, poi aggiorna sitemap.xml e search-index.js.
// Uso, dalla cartella del sito:  node tools/genera.cjs
// Le pagine generate si riconoscono dal commento <!-- generata da tools/genera.cjs -->:
// non modificarle a mano, cambia i dati in site.js o la configurazione qui sotto.
const fs = require('fs'), path = require('path');
const D = require('./dati.cjs')();
const ROOT = path.resolve(__dirname, '..');
const B = 'https://nouv84.github.io/valdarno-antifascista/';
const SITE = 'Valdarno antifascista';
const MARK = '<!-- generata da tools/genera.cjs -->';
const OGGI = new Date().toISOString().slice(0, 10);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[«»"'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// vero se il testo contiene una delle parole, come parola intera
const has = (text, kws) => { const t = norm(text); return kws.some(k => new RegExp(`(^|[^a-z])${norm(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`).test(t)); };
const foto = fs.existsSync(path.join(ROOT, 'img/foto.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'img/foto.json'), 'utf8')) : {};

/* ---------- configurazione ---------- */
const STRAGI = [
  { slug: 'strage-pian-dalbero', idx: [0], albo: [2], luoghi: [0, 5, 1], data: '1944-06-20', comuni: ['figline-e-incisa-valdarno'],
    titolo: "La strage di Pian d'Albero", k: 'Strage · 20–21 giugno 1944', kw: ["Pian d'Albero", 'Campiglia', 'Cavicchi'] },
  { slug: 'strage-san-pancrazio', idx: [1, 2], albo: [1], luoghi: [2, 3], data: '1944-06-29', comuni: ['bucine'],
    titolo: 'La strage di San Pancrazio', k: 'Strage · 29 giugno 1944', kw: ['San Pancrazio', 'Civitella', 'Cornia'] },
  { slug: 'strage-cavriglia', idx: [3, 4, 10], albo: [0], luoghi: [6, 7, 8, 4, 10], data: '1944-07-04', comuni: ['cavriglia'],
    titolo: 'La strage di Cavriglia', k: 'Strage · 4 luglio 1944', kw: ['Castelnuovo dei Sabbioni', 'Meleto', 'Massa dei Sabbioni', 'San Martino', 'Cavriglia'] },
  { slug: 'strage-le-matole', idx: [5], albo: [6], luoghi: [9], data: '1944-07-11', comuni: ['cavriglia'],
    titolo: 'La strage delle Màtole', k: 'Strage · 11 luglio 1944', kw: ['Màtole'] },
  { slug: 'strage-san-giustino-ponte-orenaccio', idx: [6], albo: [4, 3], luoghi: [12, 11], data: '1944-07-03', comuni: ['loro-ciuffenna'],
    titolo: 'Le stragi di San Giustino e del Ponte Orenaccio', k: 'Strage · 3–6 luglio 1944', kw: ['San Giustino', 'Orenaccio'] },
  { slug: 'strage-bucine-luglio-1944', idx: [7], albo: [5], luoghi: [13], data: '1944-07-07', comuni: ['bucine'],
    titolo: 'Le stragi di Bucine, 7–11 luglio 1944', k: 'Strage · 7–11 luglio 1944', kw: ['Campitello', 'Ristolli', 'Capannole', 'San Leolino', 'Perelli'] },
  { slug: 'strage-loro-ciuffenna-luglio-1944', idx: [8], albo: [7], luoghi: [], data: '1944-07-11', comuni: ['loro-ciuffenna'],
    titolo: 'Le uccisioni di Loro Ciuffenna, 11–12 luglio 1944', k: 'Strage · 11–12 luglio 1944', kw: ['Faeto', 'Loro Ciuffenna'] },
  { slug: 'strage-villa-il-focardo', idx: [9], albo: [9], luoghi: [14], data: '1944-08-03', comuni: ['rignano-sullarno'],
    titolo: 'La strage di Villa Il Focardo', k: 'Strage · 3 agosto 1944', kw: ['Focardo', 'Einstein', 'Badiuzza'] },
];
const COMUNI = [
  { slug: 'cavriglia', nome: 'Cavriglia', prov: 'Arezzo', geo: [43.52, 11.488], alias: ['Cavriglia'],
    fraz: ['Castelnuovo dei Sabbioni', 'Meleto', 'Massa dei Sabbioni', 'San Martino', 'Montegonzi', 'Màtole', 'Secciano', 'Santa Barbara', "Castelnuovo d'Avane", 'San Cipriano', 'Neri', 'Vacchereccia'] },
  { slug: 'bucine', nome: 'Bucine', prov: 'Arezzo', geo: [43.477, 11.615], alias: ['Bucine'],
    fraz: ['San Pancrazio', 'Ambra', 'Badia a Ruoti', 'Campitello', 'Ristolli', 'Capannole', 'San Leolino', 'Perelli', 'Pietraviva', 'Tugliano', 'Cennina', 'Levanella'] },
  { slug: 'figline-e-incisa-valdarno', nome: 'Figline e Incisa Valdarno', prov: 'Firenze', geo: [43.62, 11.47], alias: ['Figline', 'Incisa'],
    fraz: ["Pian d'Albero", 'Campiglia', 'Poggio alla Croce', 'Gaville', 'Burchio', 'Matassino'],
    nota: 'Il Comune è nato nel 2014 dalla fusione di Figline Valdarno e Incisa in Val d\'Arno: le fonti storiche li citano separati.' },
  { slug: 'loro-ciuffenna', nome: 'Loro Ciuffenna', prov: 'Arezzo', geo: [43.593, 11.63], alias: ['Loro Ciuffenna'],
    fraz: ['San Giustino', 'Orenaccio', 'Modine', 'Trappola', 'Faeto', 'Rocca Ricciarda', 'Pratovalle', 'Anciolina', 'Gorgiti'] },
  { slug: 'montevarchi', nome: 'Montevarchi', prov: 'Arezzo', geo: [43.524, 11.57], alias: ['Montevarchi'],
    fraz: ['Levane', 'Ucerano', 'Monticello', 'Moncioni', 'Mercatale Valdarno'] },
  { slug: 'san-giovanni-valdarno', nome: 'San Giovanni Valdarno', prov: 'Arezzo', geo: [43.565, 11.53], alias: ['San Giovanni Valdarno', 'San Giovanni'],
    fraz: ['Santa Lucia', 'Ponte alle Forche', 'Porcellino'] },
  { slug: 'terranuova-bracciolini', nome: 'Terranuova Bracciolini', prov: 'Arezzo', geo: [43.55, 11.585], alias: ['Terranuova'],
    fraz: ['Traiana', 'Campogialli', 'Persignano', 'Penna', 'Cicogna', 'Malva'] },
  { slug: 'castelfranco-piandisco', nome: 'Castelfranco Piandiscò', prov: 'Arezzo', geo: [43.62, 11.56], alias: ['Castelfranco', 'Pian di Scò', 'Piandiscò'],
    fraz: ['Pulicciano', 'Faella', 'Vaggio'],
    nota: 'Il Comune è nato nel 2014 dalla fusione di Castelfranco di Sopra e Pian di Scò: le fonti storiche li citano separati.' },
  { slug: 'laterina-pergine-valdarno', nome: 'Laterina Pergine Valdarno', prov: 'Arezzo', geo: [43.508, 11.71], alias: ['Laterina', 'Pergine'],
    fraz: ['Casanova', 'Pian di Chiena', 'Poggioli', 'Ponticino'],
    nota: 'Il Comune è nato nel 2018 dalla fusione di Laterina e Pergine Valdarno: le fonti storiche li citano separati.' },
  { slug: 'reggello', nome: 'Reggello', prov: 'Firenze', geo: [43.683, 11.53], alias: ['Reggello'],
    fraz: ['Cascia', 'Vallombrosa', 'Secchieta', 'Uomo di Sasso', 'Saltino', 'Tosi', 'Donnini', 'Pietrapiana', 'Cancelli', 'Leccio', 'Sant\'Ellero'] },
  { slug: 'rignano-sullarno', nome: "Rignano sull'Arno", prov: 'Firenze', geo: [43.723, 11.45], alias: ['Rignano'],
    fraz: ['Troghi', 'Focardo', 'Badiuzza', 'San Donato in Collina', 'Rosano'] },
];
const FKW = { 'brigata-vittorio-sinigaglia': ['Sinigaglia'], 'formazione-chiatti': ['Chiatti'], 'banda-renzino': ['Renzino'],
  'brigata-mameli': ['Mameli'], 'raggruppamento-monte-amiata': ['Monte Amiata'], 'brigata-lanciotto': ['Lanciotto'],
  'formazione-perseo': ['Perseo'], '23a-brigata-pio-borri': ['Pio Borri', 'Nencetti'] };

// un testo appartiene al Comune se nomina il Comune o una sua frazione, ma non se nomina
// soltanto un altro Comune (c'è un San Pancrazio anche a Cavriglia)
const inComune = (s, c) => has(s, c.alias) || (has(s, c.fraz) && !COMUNI.some(o => o !== c && has(s, o.alias)));
const comuneDi = s => COMUNI.filter(c => inComune(s, c));
const formDi = s => D.F.filter(f => has(s, FKW[slug(f[0])] || [f[0]]));
// il testo originale della fonte resta com'è e diventa un collegamento alla formazione
const linkForm = s => { const f = formDi(s); return f.length === 1 ? `<a href="formazione-${slug(f[0][0])}.html">${esc(s)}</a>` : ''; };
const linkComuni = s => { const cs = comuneDi(s); return cs.length ? ' ' + cs.map(c => `<a href="comune-${c.slug}.html">${esc(c.nome)}</a>`).join(', ') : ''; };

/* ---------- parti comuni della pagina ---------- */
const tpl = fs.readFileSync(path.join(ROOT, 'stragi.html'), 'utf8');
const NAV = tpl.match(/<nav class="nav"[\s\S]*?<\/nav>/)[0].replace(/ aria-current="page"/g, '').replace(/grpn cur/g, 'grpn');
const SBOX = tpl.match(/<div class="sbox"[\s\S]*?<\/div><\/div><\/div>/)[0];
const FOOT = tpl.match(/<footer[\s\S]*?<\/footer>/)[0];
const MO = tpl.match(/<script>new MutationObserver[\s\S]*?<\/script>/)[0];

// indice "In questa pagina" dai titoli delle sezioni
const toc = body => {
  const h = [...body.matchAll(/<h2 class="sub" id="([^"]+)">([^<]+)<\/h2>/g)];
  if (h.length < 3) return '';
  return `<nav class="toc" aria-label="In questa pagina"><p class="fh">In questa pagina</p><ol>${h.map(([, id, t]) => `<li><a href="#${id}">${t.replace(/:.*$/, '')}</a></li>`).join('')}</ol></nav>\n`;
};
function page({ file, title, desc, crumbs, k, h1, lead, figs, body, ld, cls }) {
  const url = B + file;
  const ldAll = [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, inLanguage: 'it', description: desc,
    isPartOf: { '@type': 'WebSite', name: SITE, url: B }, ...(ld || {}) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement:
    [['index.html', 'Home'], ...crumbs, [file, h1]].map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: h === 'index.html' ? B : B + h })) }];
  return `<!DOCTYPE html>
${MARK}
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${SITE}">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${B}og/${file.replace(/\.html$/, '.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(h1)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1d1c1a">
<script type="application/ld+json">${JSON.stringify(ldAll).replace(/</g, '\\u003c')}</script>
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="site.css">
${MO}
</head>
<body class="p-gen ${cls || ''}">
${NAV}
${SBOX}
<main><header class="band phero">
  <div class="wrap">
    <p class="crumb"><a href="index.html">Home</a> / ${crumbs.map(([h, n]) => `<a href="${h}">${esc(n)}</a> / `).join('')}${esc(h1)}</p>
    <p class="k">${esc(k)}</p>
    <h1>${esc(h1)}</h1>
    <p class="lead">${lead}</p>${figs && figs.length ? `
    <div class="figs">${figs.map(([n, t]) => `<div><strong>${esc(n)}</strong><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
  </div>
</header>
<section class="band">
  <div class="wrap genwrap">
${toc(body)}<div class="body gen">
${body}
  </div></div>
</section></main>
${FOOT}
<script src="site.js"></script>
<script src="mappa.js"></script>
</body>
</html>
`;
}

/* ---------- blocchi ---------- */
const sec = (titolo, html, id) => html ? `<h2 class="sub" id="s-${id || slug(titolo)}">${esc(titolo)}</h2>\n${html}\n` : '';
const tl = rows => rows.length ? `<ol class="tl">${rows.map(([d, t, s]) => `<li${s ? ' class="s"' : ''}><time>${esc(d)}</time><p>${t}</p></li>`).join('')}</ol>` : '';
const table = (head, rows) => rows.length ? `<div class="tscroll"><table class="stack"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const names = (g, open) => `<details class="grp"${open ? ' open' : ''}><summary><b>${esc(g.t)}</b> <span class="src">· ${g.list.length} ${g.list.length === 1 ? 'nome' : 'nomi'} · ${esc(g.s)}</span></summary><ul class="names">${g.list.map(p => `<li><b>${esc(p.n)}</b>${p.a ? `, ${esc(p.a)} anni` : ''}${p.x ? `<span>${esc(p.x)}</span>` : ''}</li>`).join('')}</ul></details>`;
const omap = pts => pts.length ? `<div class="omap" data-pts="${esc(JSON.stringify(pts))}"></div>` : '';
const fotoHtml = key => {
  const fs_ = foto[key]; if (!fs_ || !fs_.length) return '';
  return `<div class="fotos">${fs_.map(f => `<figure><img src="img/${esc(f.file)}" alt="${esc(f.alt)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async"><figcaption class="cap">${esc(f.alt)}. Foto: ${esc(f.autore)}, <a href="${esc(f.licurl || f.pagina)}" rel="noopener">${esc(f.licenza)}</a>, da <a href="${esc(f.pagina)}" rel="noopener">Wikimedia Commons</a>.</figcaption></figure>`).join('')}</div>`;
};
const cards = items => `<div class="chgrid">${items.map(([h, kk, b, d]) => `<a class="ch" href="${h}"><span class="kk">${esc(kk)}</span><b>${esc(b)}</b><span class="d">${esc(d)}</span><span class="go">Apri →</span></a>`).join('')}</div>`;
const evRows = kws => D.ev.filter(e => has(e[2], kws)).map(e => [e[0], esc(e[2]), e[1] === 'stragi']);
const jRows = kws => D.J.filter(j => has(j[1], kws)).map(j => [j[0], esc(j[1]), false]);
const calRows = kws => D.CAL.filter(c => has(c[2] + ' ' + c[3], kws)).map(c => [`${c[1]} ${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][c[0]]}`, `<b>${esc(c[2])}</b> · ${esc(c[3])}`]);
const opereRows = kws => D.O.filter(o => has(o.join(' '), kws)).map(o => [esc(o[0]), `<b>${esc(o[1])}</b><br><span class="src">${esc(o[2])}</span>`, esc(o[3])]);
const luoghiRows = list => list.map(i => D.luoghi[i]).filter(Boolean).map(l => [`<b>${esc(l[0])}</b>`, esc(l[1]) , esc(l[2]), esc(l[3])]);
const ptsLuoghi = list => list.filter(i => D.LC[i]).map(i => [D.LC[i][1], D.LC[i][0], D.luoghi[i][0]]);

const out = {}; // file -> html
const sidx = []; // voci per la ricerca
const testo = html => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

/* ---------- pagine delle stragi ---------- */
const stragePer = {}; // slug comune -> [config]
STRAGI.forEach((S, si) => {
  const st = S.idx.map(i => D.stragi[i]);
  const groups = S.albo.map(i => D.people[i]);
  const nNomi = groups.reduce((s, g) => s + g.list.length, 0);
  const main = st[0];
  const sp = D.SP.filter(r => S.idx.includes(r[6]));
  const pts = [...sp.map(r => [r[5], r[4], `${r[1]} (${r[0]} 1944)`]), ...ptsLuoghi(S.luoghi)];
  S.comuni.forEach(c => (stragePer[c] = stragePer[c] || []).push(S));
  const desc = `${S.titolo} (${main.data}, ${main.comune.replace(/ \(\w+\)$/, '')}): cosa accadde, ${main.n} vittime con i loro nomi, i responsabili, i processi, i luoghi della memoria e le fonti.`.replace(/\s+/g, ' ');
  const jt = D.JT.filter(r => has(r[0], S.kw));
  let body = '';
  body += st.map((x, i) => `<article class="strage" id="s-${slug(x.nome)}"><div class="when">${esc(x.data)} · ${esc(x.comune)}</div>${st.length > 1 ? `<h2>${esc(x.nome)}</h2>` : ''}<div class="n">${x.n}<small>vittime${x.nota ? ' · ' + esc(x.nota) : ''}</small></div><p>${esc(x.testo)}</p>${x.diverg ? `<p class="src"><b>Divergenze:</b> ${esc(x.diverg)}</p>` : ''}<p class="src"><b>Fonti:</b> ${esc(x.fonti)}</p></article>`).join('\n');
  body += fotoHtml(S.slug);
  body += sec('Dove', omap(pts) + (pts.length ? '' : ''), 'dove');
  body += sec(`Le vittime: ${nNomi} nomi`, `<p>Gli elenchi nominativi dell'Atlante delle stragi naziste e fasciste in Italia, con età e, dove la fonte lo dice, mestiere o circostanze. Tutte le vittime della valle sono nell'<a href="nomi.html">albo dei nomi</a>.</p>` + groups.map(g => names(g, groups.length === 1 && g.list.length < 60)).join(''), 'vittime');
  body += sec('Chi fu e cosa ne seguì', table(['Episodio', 'Reparto', 'Esito giudiziario'], jt.map(r => r.map(esc))) + tl(jRows(S.kw)) + (jt.length || jRows(S.kw).length ? `<p class="src">Le indagini e i processi sono raccontati nella pagina <a href="giustizia.html">Giustizia</a>.</p>` : ''), 'giustizia');
  body += sec('Cronologia', tl(evRows(S.kw)), 'cronologia');
  body += sec('Luoghi della memoria', table(['Luogo', 'Comune', 'Cosa si ricorda', 'Ricorrenza'], luoghiRows(S.luoghi)) + (calRows(S.kw).length ? `<h3>Anniversari</h3>` + table(['Data', 'Cerimonia'], calRows(S.kw)) : ''), 'luoghi');
  body += sec('Libri, film e testimonianze', table(['Tipo', 'Opera', 'Di che cosa parla'], opereRows(S.kw)), 'opere');
  const altri = STRAGI.filter(o => o !== S);
  body += sec('Per continuare', cards([
    ...S.comuni.map(c => COMUNI.find(x => x.slug === c)).map(c => [`comune-${c.slug}.html`, 'Comune', c.nome, `Antifascismo, guerra e memoria a ${c.nome}.`]),
    ['stragi.html', 'Capitolo 4', 'Tutte le stragi', 'La mappa e la timeline delle stragi del 1944 nel Valdarno.'],
    ['episodi.html', 'Registro', 'Episodi', 'Ogni uccisione registrata dall\'Atlante nei Comuni della valle.'],
  ]) + `<p class="src">Altre stragi: ${altri.map(o => `<a href="${o.slug}.html">${esc(o.titolo)}</a>`).join(' · ')}.</p>`);
  const file = S.slug + '.html';
  const geo = sp[0] ? { '@type': 'GeoCoordinates', latitude: sp[0][5], longitude: sp[0][4] } : undefined;
  out[file] = page({ file, title: `${S.titolo} (${main.data}): vittime, storia e memoria`, desc, crumbs: [['stragi.html', 'Le stragi']],
    k: S.k, h1: S.titolo, lead: esc(`${main.comune}, ${main.data}. ` + (sp.length > 1 ? sp.map(r => `${r[1]}: ${r[7].charAt(0).toLowerCase() + r[7].slice(1)}`).join(' ') : (sp[0] ? sp[0][7] : st[0].testo.split(/(?<=\.) /)[0]))),
    figs: [[String(st.reduce((s, x) => s + (x === D.stragi[2] ? 0 : x.n), 0)), 'vittime secondo l\'Atlante delle stragi'], [String(nNomi), 'nomi nell\'elenco qui sotto'], [main.data.replace(/ 1944$/, ''), '1944']],
    body, ld: { about: { '@type': 'Event', name: S.titolo, startDate: S.data, location: { '@type': 'Place', name: main.comune, ...(geo ? { geo } : {}) } } } });
  sidx.push([S.slug, S.titolo, testo(body).slice(0, 4000)]);
});

/* ---------- pagine dei Comuni ---------- */
const altriGroup = D.people.find(g => g.t.startsWith('Altri'));
const albiConPagina = new Set(STRAGI.flatMap(S => S.albo));
const comuneStats = {};
COMUNI.forEach(C => {
  const kw = [...C.alias, ...C.fraz];
  const inC = s => inComune(s, C);
  const ep = D.episodi.filter(e => inC(e[1]));
  const vitt = ep.reduce((s, e) => s + (+e[2] || 0), 0);
  const lib = D.lib.filter(r => has(r[0], C.alias));
  const voto = D.voto.filter(r => has(r[0], C.alias));
  const cpc = D.cpc.filter(r => has(r[0], C.alias));
  const pers = D.pers.filter((p, i, a) => inC(p[1]) && a.findIndex(q => q[0] === p[0]) === i);
  const sp = D.spagna.filter(p => inC(p[1]));
  const cad = D.CAD.filter(c => inC(c[4]));
  const li = D.luoghi.map((l, i) => i).filter(i => has(D.luoghi[i][1], C.alias));
  const F = D.F.filter(f => inC(f[2]));
  const gruppi = D.people.map((g, i) => [g, i]).filter(([g, i]) => !albiConPagina.has(i) && g !== altriGroup && inC(g.t)).map(([g]) => g);
  const altri = altriGroup ? altriGroup.list.filter(p => inC(p.x)) : [];
  const SS = stragePer[C.slug] || [];
  const ptsSP = D.SP.filter(r => inC(r[1] + ', ' + r[2])).map(r => [r[5], r[4], `${r[1]}: ${r[3]} vittime, ${r[0]} 1944`, (STRAGI.find(S => S.idx.includes(r[6])) || {}).slug ? (STRAGI.find(S => S.idx.includes(r[6])).slug + '.html') : '']);
  const pts = [...ptsSP, ...ptsLuoghi(li)];
  comuneStats[C.slug] = { vitt, ep: ep.length, lib: lib[0] };
  let body = '';
  if (C.nota) body += `<p class="src">${esc(C.nota)}</p>\n`;
  body += fotoHtml('comune-' + C.slug);
  if (SS.length) body += sec('Le stragi del 1944', cards(SS.map(S => { const m = D.stragi[S.idx[0]]; return [S.slug + '.html', m.data, S.titolo, `${m.n} vittime. ${m.nota || ''}`]; })), 'stragi');
  body += sec(`Le uccisioni registrate: ${ep.length} episodi, ${vitt} vittime`, ep.length ? `<p>Gli episodi di violenza nazista e fascista che l'Atlante delle stragi registra nel territorio del Comune, dalle fucilazioni di massa ai singoli contadini.</p>` + table(['Data', 'Luogo', 'Vittime'], ep.map(([d, l, n, id]) => [esc(d.includes('1944') ? 'maggio 1944' : d.replace('.', '/') + '/1944'), id ? `<a href="https://www.straginazifasciste.it/?page_id=38&amp;id_strage=${esc(id)}" rel="noopener">${esc(l)}</a>` : esc(l), n === 'd' ? '<span class="src">doppione</span>' : n ? esc(n) : '<span class="src">n.d.</span>'])) : '', 'episodi');
  body += sec('Altre vittime', gruppi.map(g => names(g, true)).join('') + (altri.length ? names({ t: `Altri uccisi a ${C.nome}`, s: 'episodi con poche vittime, aprile–agosto 1944', list: altri }, true) : ''), 'vittime');
  body += sec('Dove', omap(pts), 'mappa');
  body += sec('La liberazione', lib.length ? lib.map(r => `<p><b>${esc(r[1])}</b>. ${esc(r[2])}</p>`).join('') : '', 'liberazione');
  body += sec('Partigiani caduti', table(['Nome', 'Età', 'Formazione', 'Data e luogo', 'Come morì'], cad.map(c => [`<b>${esc(c[0])}</b>`, esc(c[1]), linkForm(c[2]) || esc(c[2]), `${esc(c[3])}<br><span class="src">${esc(c[4])}</span>`, esc(c[5])])), 'caduti');
  body += sec('Le formazioni partigiane della zona', cards(F.map(f => [`formazione-${slug(f[0])}.html`, f[1], f[0], f[2]])), 'formazioni');
  body += sec('Antifascisti perseguitati dal regime', table(['Nome', 'Nascita', 'Cosa accadde'], pers.map(p => [`<b>${esc(p[0])}</b>`, esc(p[1]), esc(p[2])])) + (cpc.length ? `<p class="src">Nel Casellario politico centrale ci sono <b>${cpc[0][1]}</b> fascicoli di antifascisti nati a ${esc(cpc[0][0])} (${esc(cpc[0][2])}). Vedi <a href="ventennio.html">Ventennio</a>.</p>` : ''), 'perseguitati');
  body += sec('Volontari nella guerra di Spagna', table(['Nome', 'Nascita', 'In Spagna e dopo'], sp.map(p => [`<b>${esc(p[0])}</b>`, esc(p[1]), esc(p[2])])), 'spagna');
  body += sec('Il voto del 2 giugno 1946', voto.length ? table(['Comune', 'Repubblica', 'Monarchia', 'PCI', 'PSIUP', 'DC'], voto.map(r => [esc(r[0]), ...r.slice(1).map((v, i) => (i === 0 ? '<b>' : '') + v.toFixed(2).replace('.', ',') + '%' + (i === 0 ? '</b>' : ''))])) + `<p class="src">Referendum istituzionale e Costituente. Vedi <a href="dopo.html">Il dopoguerra</a>.</p>` : '', 'voto');
  body += sec('Luoghi della memoria', table(['Luogo', 'Comune', 'Cosa si ricorda', 'Ricorrenza'], luoghiRows(li)) + (calRows(kw).length ? '<h3>Anniversari</h3>' + table(['Data', 'Cerimonia'], calRows(kw)) : ''), 'luoghi');
  body += sec('Cronologia', tl(evRows(kw)), 'cronologia');
  body += sec('Per continuare', cards([['comuni.html', 'Comuni', 'Tutti i Comuni', 'Gli altri Comuni del Valdarno superiore.'], ['nomi.html', 'Albo', 'I nomi', 'Tutte le vittime delle stragi della valle.'], ['luoghi.html', 'Memoria', 'Luoghi', 'Sacrari, cippi, lapidi e itinerari.']]));
  const file = `comune-${C.slug}.html`;
  const desc = `${C.nome} tra fascismo, Resistenza e stragi del 1944${lib[0] ? `, liberata il ${lib[0][1]}` : ''}: ${ep.length ? `${vitt} vittime in ${ep.length} episodi, ` : ''}partigiani, antifascisti, luoghi della memoria e cronologia.`;
  out[file] = page({ file, title: `${C.nome}: antifascismo, Resistenza e stragi del 1944`, desc, crumbs: [['comuni.html', 'Comuni']],
    k: `Comune · provincia di ${C.prov}`, h1: `${C.nome} tra fascismo e Resistenza`,
    lead: esc(`La storia di ${C.nome} e delle sue frazioni dal 1919 al 1946: le vittime del 1944, i partigiani, gli antifascisti perseguitati, la liberazione e i luoghi dove oggi si ricorda.`),
    figs: [[String(vitt), 'vittime di violenze naziste e fasciste nel 1944 (Atlante delle stragi)'], [lib[0] ? lib[0][1].replace(/ 1944.*$/, '') : '—', 'liberazione, 1944'], [String(cad.length + pers.length + sp.length), 'antifascisti e partigiani ricordati in questa pagina']],
    body, ld: { about: { '@type': 'City', name: C.nome, geo: { '@type': 'GeoCoordinates', latitude: C.geo[0], longitude: C.geo[1] }, containedInPlace: { '@type': 'AdministrativeArea', name: `Provincia di ${C.prov}` } } } });
  sidx.push([`comune-${C.slug}`, `${C.nome} tra fascismo e Resistenza`, testo(body).slice(0, 4000)]);
});

/* indice dei Comuni */
{
  const body = `<p>Gli undici Comuni del Valdarno superiore, tra le province di Arezzo e Firenze. Per ognuno: le vittime del 1944, i partigiani caduti, gli antifascisti perseguitati dal regime, la data della liberazione, il voto del 1946 e i luoghi della memoria.</p>
${cards(COMUNI.map(C => { const s = comuneStats[C.slug]; return [`comune-${C.slug}.html`, `Provincia di ${C.prov}`, C.nome, `${s.vitt} vittime nel 1944${s.lib ? ` · liberata il ${s.lib[1]}` : ''}.`]; }))}
${sec('Sulla mappa', omap(COMUNI.map(C => [C.geo[0], C.geo[1], C.nome, `comune-${C.slug}.html`])))}
<p class="src">I numeri delle vittime sono la somma degli episodi registrati dall'Atlante delle stragi nel territorio di ciascun Comune (aprile–agosto 1944). Civitella in Val di Chiana, dove il 29 giugno 1944 furono uccise 146 persone, è fuori dal Valdarno: la sua strage è raccontata con quella di <a href="strage-san-pancrazio.html">San Pancrazio</a>.</p>`;
  out['comuni.html'] = page({ file: 'comuni.html', title: 'I Comuni del Valdarno superiore: Resistenza e stragi del 1944, Comune per Comune',
    desc: 'Cavriglia, Bucine, Figline e Incisa, Loro Ciuffenna, Montevarchi, San Giovanni, Terranuova, Reggello e gli altri Comuni del Valdarno: vittime del 1944, partigiani, liberazione e luoghi della memoria.',
    crumbs: [], k: 'Memoria · Territorio', h1: 'I Comuni', lead: 'La storia della valle, paese per paese.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['comuni', 'I Comuni', testo(body)]);
}

/* ---------- pagine delle formazioni ---------- */
D.F.forEach(f => {
  const s = slug(f[0]); const kw = FKW[s] || [f[0].match(/«(.+?)»/)?.[1] || f[0]];
  const cad = D.CAD.filter(c => has(c[2] + ' ' + c[5], kw));
  const cs = comuneDi(f[2]);
  let body = '';
  body += `<dl class="scheda"><div><dt>Tipo</dt><dd>${esc(f[1])}</dd></div><div><dt>Zona</dt><dd>${esc(f[2])}${cs.length ? `<br><span class="src">Comuni: ${cs.map(c => `<a href="comune-${c.slug}.html">${esc(c.nome)}</a>`).join(', ')}</span>` : ''}</dd></div><div><dt>Comando</dt><dd>${esc(f[6])}</dd></div><div><dt>Forza</dt><dd>${esc(f[7])}</dd></div></dl>`;
  body += sec('Fatti principali', `<ul class="fatti">${f[8].split(/;\s*/).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
  body += sec('Dove operava', omap([[f[4], f[3], f[0]]]));
  body += sec('Caduti', table(['Nome', 'Età', 'Data e luogo', 'Come morì'], cad.map(c => [`<b>${esc(c[0])}</b>`, esc(c[1]), `${esc(c[3])}<br><span class="src">${esc(c[4])}</span>`, esc(c[5])])));
  body += sec('Cronologia', tl(evRows(kw)));
  body += sec('Libri, film e testimonianze', table(['Tipo', 'Opera', 'Di che cosa parla'], opereRows(kw)));
  body += sec('Le altre formazioni', `<p>${D.F.filter(g => g !== f).map(g => `<a href="formazione-${slug(g[0])}.html">${esc(g[0])}</a>`).join(' · ')}</p><p>Il confronto tra le formazioni e il registro completo dei caduti sono nella pagina <a href="partigiani.html">Partigiani</a>.</p>`);
  const file = `formazione-${s}.html`;
  out[file] = page({ file, title: `${f[0].replace(/[«»]/g, '"')}: partigiani nel Valdarno, 1943–1944`,
    desc: `${f[0]} (${f[1]}): ${f[2]}. Comando: ${f[6]}. Fatti, caduti e cronologia della formazione partigiana.`,
    crumbs: [['partigiani.html', 'Partigiani']], k: `Formazione partigiana · ${f[1]}`, h1: f[0], lead: esc(f[2] + '.'), body,
    ld: { about: { '@type': 'Organization', name: f[0], description: f[1] } } });
  sidx.push([`formazione-${s}`, f[0], testo(body).slice(0, 3000)]);
});

/* ---------- persone ---------- */
{
  const pers = D.pers.filter((p, i, a) => a.findIndex(q => q[0] === p[0]) === i);
  const row = (p, extra) => `<li id="${slug(p[0])}"><b>${esc(p[0])}</b> <span class="src">${esc(p[1])}${linkComuni(p[1]) ? ' ·' + linkComuni(p[1]) : ''}</span><span>${esc(extra)}</span></li>`;
  let body = `<p>Le persone ricordate nel sito: antifascisti condannati, confinati o costretti all'esilio, volontari antifascisti nella guerra di Spagna, partigiani caduti. Le vittime civili delle stragi sono nell'<a href="nomi.html">albo dei nomi</a>. Per segnalare un errore o un nome mancante vedi <a href="fonti.html">Fonti</a>.</p>`;
  body += sec(`Antifascisti perseguitati dal regime (${pers.length})`, `<ul class="names wide">${pers.map(p => row(p, p[2])).join('')}</ul>`, 'perseguitati');
  body += sec(`Volontari nella guerra di Spagna (${D.spagna.length})`, `<ul class="names wide">${D.spagna.map(p => row(p, p[2])).join('')}</ul>`, 'spagna');
  body += sec(`Partigiani caduti (${D.CAD.length})`, `<ul class="names wide">${D.CAD.map(c => `<li id="${slug(c[0])}"><b>${esc(c[0])}</b>${c[1] ? `, ${esc(c[1])} anni` : ''} <span class="src">${linkForm(c[2]) || esc(c[2])} · ${esc(c[3])}, ${esc(c[4])}${linkComuni(c[4]) ? ' ·' + linkComuni(c[4]) : ''}</span><span>${esc(c[5])}</span></li>`).join('')}</ul>`, 'caduti');
  out['persone.html'] = page({ file: 'persone.html', title: 'Antifascisti, volontari di Spagna e partigiani caduti del Valdarno superiore',
    desc: `I nomi degli antifascisti perseguitati, dei volontari nella guerra di Spagna e dei ${D.CAD.length} partigiani caduti del Valdarno superiore, con date, luoghi e storie.`,
    crumbs: [], k: 'Memoria · Persone', h1: 'Persone', lead: 'Chi si oppose al fascismo, chi andò a combattere in Spagna, chi cadde nella Resistenza.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['persone', 'Persone', testo(body).slice(0, 6000)]);
}


/* mappa OpenStreetMap nella pagina Luoghi */
{
  const f = path.join(ROOT, 'luoghi.html'); let h = fs.readFileSync(f, 'utf8');
  const pts = D.luoghi.map((l, i) => D.LC[i] ? [D.LC[i][1], D.LC[i][0], `${l[0]} (${l[1]})`, (comuneDi(l[1])[0] ? `comune-${comuneDi(l[1])[0].slug}.html` : '')] : null).filter(Boolean);
  const blk = `<!--omap-->${omap(pts)}<!--/omap-->`;
  h = /<!--omap-->[\s\S]*?<!--\/omap-->/.test(h) ? h.replace(/<!--omap-->[\s\S]*?<!--\/omap-->/, blk) : h.replace('<h3 class="dh">Tutti i luoghi</h3>', '<h3 class="dh">Tutti i luoghi</h3>\n    ' + blk);
  if (!h.includes('src="mappa.js"')) h = h.replace('<script src="site.js"></script>', '<script src="site.js"></script>\n<script src="mappa.js"></script>');
  fs.writeFileSync(f, h);
}

/* contatti: il modulo invia a Web3Forms, che inoltra il messaggio per email.
   Nel sito compare solo la chiave d'accesso del modulo (pubblica per natura),
   mai l'indirizzo email di chi lo riceve. La chiave si mette in CONTATTI_CHIAVE. */
const CONTATTI_CHIAVE = '';
{
  const body = `<p>Hai trovato un errore, conosci un nome che manca, hai documenti, fotografie, lettere o una testimonianza? Scrivici. Ogni dato nuovo verrà verificato e pubblicato con la sua fonte.</p>
<form class="cform" id="cform" data-key="${esc(CONTATTI_CHIAVE)}" novalidate>
  <div class="frow"><label for="c-nome">Nome e cognome</label><input id="c-nome" name="name" autocomplete="name" required maxlength="120"></div>
  <div class="frow"><label for="c-email">La tua email <span class="src">(per poterti rispondere)</span></label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
  <div class="frow"><label for="c-tipo">Di che cosa si tratta</label><select id="c-tipo" name="tipo"><option>Segnalo un errore</option><option>Segnalo un nome mancante</option><option>Ho documenti, foto o testimonianze</option><option>Scuole e didattica</option><option>Altro</option></select></div>
  <div class="frow"><label for="c-pagina">Pagina a cui ti riferisci <span class="src">(facoltativo)</span></label><input id="c-pagina" name="pagina" maxlength="200" placeholder="per esempio: La strage di Cavriglia"></div>
  <div class="frow"><label for="c-msg">Messaggio</label><textarea id="c-msg" name="message" rows="7" required maxlength="5000"></textarea></div>
  <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="frow fcheck"><input type="checkbox" id="c-ok" required><label for="c-ok">Ho letto l'informativa qui sotto e acconsento all'uso dei miei dati per ricevere una risposta.</label></div>
  <button type="submit" class="btn send">Invia il messaggio</button>
  <p class="fstato" role="status" aria-live="polite"></p>
</form>
<div class="note"><b>Informativa sui dati.</b> Nome, email e messaggio servono solo per risponderti e per verificare le informazioni che invii. Il sito non li conserva: il modulo li trasmette al servizio Web3Forms, che li inoltra per email ai curatori. Non vengono ceduti a terzi né usati per altri scopi. Puoi chiedere in qualsiasi momento di cancellarli scrivendo con lo stesso modulo. Non pubblicheremo il tuo nome senza il tuo consenso.</div>
<p class="src">Puoi anche rivolgerti alle sezioni ANPI del Valdarno. Le fonti usate dal sito sono nella pagina <a href="fonti.html">Fonti</a>.</p>`;
  let h = page({ file: 'contatti.html', title: 'Contatti: segnala un errore, un nome o un documento · Valdarno antifascista',
    desc: 'Scrivi ai curatori di Valdarno antifascista per segnalare errori, nomi mancanti, documenti, fotografie o testimonianze sulla Resistenza nel Valdarno.',
    crumbs: [], k: 'Il progetto · Contatti', h1: 'Contatti', lead: 'Questo è un archivio aperto: aiutaci a completarlo.', body });
  h = h.replace('<script src="mappa.js"></script>', '<script src="contatti.js"></script>');
  out['contatti.html'] = h;
  sidx.push(['contatti', 'Contatti', 'Segnala un errore, un nome mancante, documenti, fotografie, testimonianze']);
}

/* pagina non trovata: i link relativi devono funzionare a qualunque profondità,
   sia su nouv84.github.io/valdarno-antifascista/ sia sul dominio */
{
  const body = `<p>L'indirizzo che hai aperto non esiste, o la pagina è stata spostata. Puoi cercare un nome, un paese o una data, oppure ripartire da una di queste pagine.</p>
<p><button type="button" class="btn hsearch" data-search>Cerca nel sito</button></p>
${cards([['index.html', 'Home', 'Valdarno antifascista', 'La memoria della valle, 1919–1946.'], ['stragi.html', 'Capitolo 4', 'Le stragi', 'La guerra ai civili nell\'estate del 1944.'], ['nomi.html', 'Albo', 'I nomi', 'Le vittime delle stragi, una per una.'], ['comuni.html', 'Territorio', 'I Comuni', 'La storia della valle, paese per paese.']])}`;
  let h = page({ file: '404.html', title: 'Pagina non trovata · Valdarno antifascista', desc: 'Pagina non trovata.', crumbs: [], k: 'Errore 404', h1: 'Pagina non trovata', lead: 'Questa pagina non c\'è, ma la storia della valle sì.', body });
  h = h.replace(/<link rel="canonical"[^>]*>\n/, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<script>document.write('<base href="' + (location.pathname.indexOf('/valdarno-antifascista/') === 0 ? '/valdarno-antifascista/' : '/') + '">')</script>`);
  out['404.html'] = h;
}

/* ---------- scrittura ---------- */
for (const f of fs.readdirSync(ROOT)) if (/\.html$/.test(f) && fs.readFileSync(path.join(ROOT, f), 'utf8').includes(MARK) && !out[f]) fs.unlinkSync(path.join(ROOT, f));
for (const [f, h] of Object.entries(out)) fs.writeFileSync(path.join(ROOT, f), h);

/* sitemap */
const all = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && f !== '404.html').sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
const old = fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8') : '';
const lastmod = f => { const u = f === 'index.html' ? B : B + f; const m = old.match(new RegExp(`<loc>${u.replace(/[.?]/g, '\\$&')}</loc><lastmod>([\\d-]+)</lastmod>`)); return m && !out[f] ? m[1] : OGGI; };
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(f => `  <url><loc>${f === 'index.html' ? B : B + f}</loc><lastmod>${lastmod(f)}</lastmod></url>`).join('\n')}\n</urlset>\n`);

/* indice di ricerca */
const sf = path.join(ROOT, 'search-index.js');
const S = JSON.parse(fs.readFileSync(sf, 'utf8').replace(/^window\.SIDX=/, '').replace(/;\s*$/, ''));
const gen = new Set(sidx.map(r => r[0]));
const keep = S.filter(r => !gen.has(r[0]) && !/^(strage|comune|formazione)-/.test(r[0]));
fs.writeFileSync(sf, 'window.SIDX=' + JSON.stringify([...keep, ...sidx]) + ';');
console.log(`${Object.keys(out).length} pagine generate, sitemap con ${all.length} pagine`);

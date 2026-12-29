// Altre pagine generate: glossario.html, insegnanti.html, percorsi.html (+ gpx/*.gpx), numeri.html.
// I dati vengono da site.js (tramite dati.cjs) e dalle statistiche dei Comuni calcolate in genera.cjs.
const fs = require('fs'), path = require('path');

/* parole del glossario: [id, termine, definizione (html), pagina collegata, sigla o parola da collegare nelle pagine] */
const GLOSSARIO = [
  ['anpi', 'ANPI', "Associazione nazionale partigiani d'Italia, fondata nel 1944 e riconosciuta come ente morale nel 1945. Le sezioni della valle curano lapidi, cerimonie e memoria.", 'fonti.html', 'ANPI'],
  ['armadio', 'Armadio della vergogna', "L'armadio con le ante rivolte verso il muro ritrovato nel 1994 a Palazzo Cesi, a Roma, sede della procura generale militare. Conteneva 695 fascicoli sui crimini nazifascisti archiviati «provvisoriamente» nel 1960.", 'giustizia.html'],
  ['banda', 'Banda', "Il primo nucleo partigiano, spesso di poche decine di uomini, che prendeva il nome dal comandante o dal luogo. Dal 1944 molte bande confluirono nelle brigate.", 'partigiani.html'],
  ['bando-graziani', 'Bando Graziani', "Il decreto della Repubblica sociale del febbraio 1944 che minacciava la pena di morte ai giovani delle classi richiamate che non si presentavano alle armi. Spinse molti renitenti verso le bande.", 'guerra.html'],
  ['brigata', 'Brigata Garibaldi', "Le formazioni partigiane organizzate dal Partito comunista e aperte a tutti. Nel Valdarno la più nota è la 22ª bis «Vittorio Sinigaglia», sui Monti del Chianti.", 'formazione-brigata-vittorio-sinigaglia.html'],
  ['campo-pg', 'Campo PG', "Campo per prigionieri di guerra. A Laterina c'era il campo PG 82, con migliaia di soldati alleati. Dopo l'8 settembre 1943 molti fuggirono e furono nascosti dalle famiglie contadine.", 'deportati.html'],
  ['cln', 'CLN', "Comitato di liberazione nazionale: l'organo che riuniva i partiti antifascisti e dirigeva la Resistenza. In Toscana operava il Comitato toscano di liberazione nazionale (CTLN), e ogni paese aveva il suo comitato locale.", 'guerra.html', 'CLN'],
  ['confino', 'Confino', "La pena che il regime fascista infliggeva agli oppositori senza processo: l'invio per anni in un'isola o in un paese lontano, sotto sorveglianza.", 'ventennio-antifascisti.html'],
  ['feldgendarmerie', 'Feldgendarmerie', "La polizia militare dell'esercito tedesco. A San Pancrazio, il 29 giugno 1944, fu una sua squadra della divisione «Hermann Göring» a compiere la strage.", 'reparti.html', 'Feldgendarmerie'],
  ['gap', 'GAP', "Gruppi di azione patriottica: piccoli nuclei partigiani che agivano in città con attentati e sabotaggi.", 'partigiani.html', 'GAP'],
  ['gnr', 'GNR', "Guardia nazionale repubblicana, la polizia militare della Repubblica sociale italiana, nata alla fine del 1943. Nella valle diede la caccia ai partigiani e ai renitenti e fucilò prigionieri, come a Santa Lucia il 24 aprile 1944.", 'reparti.html', 'GNR'],
  ['hermann-goring', '«Hermann Göring»', "La divisione corazzata paracadutisti della Luftwaffe che nell'estate del 1944 compì le stragi più gravi del Valdarno superiore.", 'reparti.html'],
  ['imi', 'IMI', "Internati militari italiani: i soldati catturati dai tedeschi dopo l'8 settembre 1943 che rifiutarono di combattere per la Germania e la Repubblica sociale. Furono circa 600.000, deportati nei campi del Reich.", 'deportati.html', 'IMI'],
  ['lager', 'Lager', "Campo di concentramento o di sterminio nazista. Dalla valle vi furono deportati ebrei, antifascisti, operai rastrellati e militari.", 'deportati.html'],
  ['medaglia', "Medaglia d'oro al valor militare", "La più alta decorazione militare italiana. Nel Valdarno l'ha avuta alla memoria, tra gli altri, il partigiano Nicolaj Bujanov.", 'persone.html'],
  ['mezzadria', 'Mezzadria', "Il contratto agrario in cui il contadino coltivava il podere del padrone e divideva con lui il raccolto, di solito a metà. Era la forma di lavoro più diffusa nelle campagne della valle fino agli anni Sessanta.", 'dopo.html'],
  ['nome-battaglia', 'Nome di battaglia', "Il soprannome che ogni partigiano usava al posto del proprio nome, per proteggere sé e la famiglia.", 'persone.html'],
  ['partigiano', 'Partigiano, patriota, benemerito', "Le tre qualifiche che le commissioni del dopoguerra riconoscevano a chi aveva partecipato alla Resistenza, in base al tempo trascorso in formazione e alle azioni compiute.", 'documenti.html#s-schedario'],
  ['pietre', "Pietre d'inciampo", "Piccoli blocchi con una targa d'ottone posati davanti alla casa di chi fu deportato nei Lager nazisti, con il nome e le date. Il progetto è dell'artista tedesco Gunter Demnig.", 'deportati.html'],
  ['rappresaglia', 'Rappresaglia', "L'uccisione di civili o prigionieri presentata come punizione per un'azione partigiana. Le stragi del 1944 colpirono però anche dove non c'era stata nessuna azione.", 'stragi.html'],
  ['rastrellamento', 'Rastrellamento', "L'operazione militare con cui tedeschi e fascisti battevano una zona casa per casa, per catturare partigiani, renitenti e uomini da mandare al lavoro forzato.", 'guerra.html'],
  ['renitente', 'Renitente', "Chi non si presentava alla chiamata alle armi della Repubblica sociale. Molti renitenti si nascosero nei boschi e diventarono partigiani.", 'guerra.html'],
  ['rsi', 'RSI', "Repubblica sociale italiana, lo Stato fascista nato nel nord e nel centro Italia occupati dai tedeschi dopo l'8 settembre 1943, guidato da Mussolini.", 'guerra.html', 'RSI'],
  ['sap', 'SAP', "Squadre di azione patriottica: gruppi partigiani formati da lavoratori che restavano nelle fabbriche e nei paesi e agivano in modo saltuario.", 'partigiani.html', 'SAP'],
  ['squadrismo', 'Squadrismo', "La violenza organizzata delle squadre fasciste contro leghe, cooperative, sindacati e amministrazioni socialiste, tra il 1920 e il 1922. Nel Valdarno colpì soprattutto i minatori.", 'ventennio-lotte.html'],
  ['staffetta', 'Staffetta', "Chi portava messaggi, armi, viveri e informazioni tra le formazioni partigiane e i paesi. Erano spesso donne e ragazzi, che davano meno nell'occhio.", 'donne.html'],
  ['tribunale-speciale', 'Tribunale speciale', "Il Tribunale speciale per la difesa dello Stato, creato dal regime nel 1926 per processare gli antifascisti. Condannò molti oppositori della valle al carcere.", 'ventennio-antifascisti.html'],
  ['wehrmacht', 'Wehrmacht', "Le forze armate della Germania nazista: esercito, marina e aviazione (Luftwaffe).", 'reparti.html'],
];

module.exports = function extra2(X) {
  const { D, page, sec, table, esc, out, sidx, testo, COMUNI, inComune, comuneStats, ROOT, slug, B } = X;
  const add = (file, title, body) => sidx.push([file.replace(/\.html$/, ''), title, testo(body).slice(0, 3000)]);
  const linkOk = h => { const f = h.split('#')[0]; return fs.existsSync(path.join(ROOT, f)) || out[f]; };

  /* ---------- glossario ---------- */
  {
    const NOMI = { 'ventennio-lotte.html': 'Ventennio: le lotte', 'ventennio-antifascisti.html': 'Ventennio: gli antifascisti', 'fonti.html': 'Fonti', 'giustizia.html': 'Giustizia', 'partigiani.html': 'Partigiani', 'guerra.html': 'Guerra e Resistenza', 'formazione-brigata-vittorio-sinigaglia.html': 'Brigata Sinigaglia', 'deportati.html': 'Deportati', 'ventennio.html': 'Ventennio', 'reparti.html': 'I reparti responsabili', 'persone.html': 'Persone', 'dopo.html': 'Il dopoguerra', 'documenti.html': "Documenti d'archivio", 'stragi.html': 'Le stragi', 'donne.html': 'Le donne' };
    const L = [...GLOSSARIO].sort((a, b) => a[1].replace(/^«/, '').localeCompare(b[1].replace(/^«/, ''), 'it'));
    const lettere = [...new Set(L.map(g => g[1].replace(/^«/, '')[0].toUpperCase()))];
    const body = `<p>Le parole e le sigle che ricorrono nelle pagine del sito, spiegate in poche righe. Nelle pagine, le sigle sono collegate a questa voce.</p>\n<p class="glet">${lettere.map(l => `<a href="#l-${l}">${l}</a>`).join(' ')}</p>\n<dl class="gloss">` +
      L.map(([id, t, d, pg], i) => { const l = t.replace(/^«/, '')[0].toUpperCase(); const first = i === L.findIndex(g => g[1].replace(/^«/, '')[0].toUpperCase() === l); return `<div${first ? ` id="l-${l}"` : ''}><dt id="g-${id}">${esc(t)}</dt><dd>${d}${pg && linkOk(pg) ? ` <span class="src">Vedi <a href="${pg}">${esc(NOMI[pg.split('#')[0]] || pg)}</a>.</span>` : ''}</dd></div>`; }).join('\n') + '</dl>';
    out['glossario.html'] = page({ file: 'glossario.html', title: 'Glossario della Resistenza: GNR, CLN, staffetta e altre parole',
      desc: 'Le parole e le sigle della Resistenza e delle stragi del 1944 nel Valdarno spiegate in breve: GNR, CLN, IMI, staffetta, rastrellamento, confino.',
      crumbs: [['fonti.html', 'Fonti']], k: 'Fonti · Glossario', h1: 'Glossario', lead: 'Sigle e parole della Resistenza, spiegate in poche righe.', body,
      ld: { '@type': ['WebPage', 'DefinedTermSet'], hasDefinedTerm: L.map(([id, t, d]) => ({ '@type': 'DefinedTerm', '@id': B + 'glossario.html#g-' + id, name: t.replace(/[«»]/g, ''), description: testo(d) })) } });
    add('glossario.html', 'Glossario', body);
  }

  /* ---------- percorsi da scaricare (GPX) ---------- */
  const LC = (() => { const s = fs.readFileSync(path.join(ROOT, 'site.js'), 'utf8'); const m = s.match(/const LC=(\[[\s\S]*?\]);/); return m ? JSON.parse(m[1]) : []; })();
  const PERC = [];
  {
    const dir = path.join(ROOT, 'gpx'); fs.mkdirSync(dir, { recursive: true });
    const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    D.IT.forEach(([t, modo, idx, d]) => {
      const tappe = idx.map(i => [D.luoghi[i], LC[i]]).filter(([l]) => l);
      const pts = tappe.filter(([, c]) => c);
      const id = slug(t);
      const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Valdarno antifascista" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${x(t)}</name><desc>${x(d)} Posizioni indicative dei luoghi della memoria, non la traccia del sentiero. Valdarno antifascista.</desc><link href="${B}percorsi.html"><text>Valdarno antifascista</text></link></metadata>
${pts.map(([l, c], n) => `<wpt lat="${c[1]}" lon="${c[0]}"><name>${n + 1}. ${x(l[0])}</name><desc>${x(l[2])}</desc></wpt>`).join('\n')}
<rte><name>${x(t)}</name>
${pts.map(([l, c], n) => `<rtept lat="${c[1]}" lon="${c[0]}"><name>${n + 1}. ${x(l[0])}</name></rtept>`).join('\n')}
</rte>
</gpx>
`;
      fs.writeFileSync(path.join(dir, id + '.gpx'), gpx);
      PERC.push({ t, modo, d, id, tappe, n: pts.length });
    });
    const body = `<p>I sei itinerari della pagina <a href="luoghi.html">Luoghi</a>, da scaricare sul telefono. Ogni file GPX contiene le tappe in ordine, con il nome e una breve descrizione, e si apre con le app di mappe ed escursionismo più diffuse (per esempio OsmAnd, Komoot, Wikiloc, Organic Maps). L'app calcola da sé la strada o il sentiero tra una tappa e l'altra.</p>
<p class="nota">Le posizioni sono indicative e possono scostarsi di qualche centinaio di metri: servono a orientarsi, non a trovare il punto esatto. I file non contengono la traccia dei sentieri. Per il Sentiero della Memoria di Pian d'Albero seguite la segnaletica sul posto. Prima di partire controllate orari e aperture dei musei e le condizioni dei sentieri.</p>\n` +
      PERC.map(p => `<h2 class="sub" id="p-${p.id}">${esc(p.t)}</h2>
<p class="k">${esc(p.modo)}</p>
<p>${esc(p.d)}</p>
<ol class="tappe">${p.tappe.map(([l]) => `<li><b>${esc(l[0])}</b> <span class="src">${esc(l[1])}</span><span>${esc(l[2])}</span></li>`).join('')}</ol>
<p><a class="btn" href="gpx/${p.id}.gpx" download type="application/gpx+xml">Scarica il percorso (GPX, ${p.n} tappe)</a></p>`).join('\n') + `
<h2 class="sub" id="p-sentieri-segnati">Sentieri della memoria segnati sul territorio</h2>
<p>Oltre ai nostri itinerari, nella valle ci sono sentieri dedicati alla Resistenza con una segnaletica propria. Li descrivono due articoli di Toscana Novecento, il portale degli istituti storici della Resistenza toscani.</p>
<ul class="tappe">
<li><b>Il cammino del partigiano</b> <span class="src">Loro Ciuffenna · 2,5 km, facile</span><span>Inaugurato nell'aprile 2024 dal Comune di Loro Ciuffenna con l'ANPI Valdarno e l'associazione Pepe Mujica di Arezzo. Parte da Pratovalle, passa dal cippo di Mario Zamponi, ucciso nel luglio 1944 in uno scontro con i tedeschi (il compagno Luigi Fini si salvò gettandosi nel torrente), e prosegue lungo l'Agna nel castagneto «le Salvinesi». Dopo circa un chilometro la traccia si perde nella vegetazione. A Pratovalle lo spazio davanti alla chiesa di Santa Lucia è intitolato dal 2022 a don Dante Ricci, il parroco ucciso nel luglio 1944.</span></li>
<li><b>Il fiore del partigiano</b> <span class="src">Pratomagno · 7,4 km, media</span><span>Da Pian dei Lelli al crinale e alla Croce del Pratomagno, fino al cippo con un disegno di Venturino Venturi per le brigate «Pio Borri», «Lanciotto», «Mameli» e le Bande esterne. Rovinato dalle intemperie nell'inverno 2023-2024, è stato rifatto uguale in metallo.</span></li>
<li><b>Percorso della Memoria di Pian di Scò</b> <span class="src">Castelfranco Piandiscò · 13,6 km, media</span><span>Inaugurato nel 2011 e segnato con la bandiera tricolore. Dalla pieve di Santa Maria a Scò per Campiano e La Cella fino a Casa Biondo, con il cippo per Aligi Barducci e la sua brigata, poi al cippo di Giorgio Cuccoli, caduto il 22 giugno 1944, e a Pulicciano, dove un cippo ricorda don Bianco Cotoneschi e il suo sagrestano.</span></li>
<li><b>Sentiero della memoria dei Monti Scalari e di Pian d'Albero</b> <span class="src">Figline e Incisa, Greve in Chianti · anello di 11 km</span><span>Nato dalle ricerche di Matteo Barucci sulla brigata «Sinigaglia». Parte e torna a Poggio alla Croce passando da Poggio La Sughera e Poggio Tondo, dai ruderi di Casa al Monte dei Venturi, dove si cuoceva il pane della brigata, dal Pianello, la conca dove fra maggio e giugno 1944 arrivarono almeno due lanci alleati di armi, dalla Badia di Montescalari, dove si erano sistemati i tedeschi, e da Poggio La Beccheria, sulla linea difensiva tedesca Mädchen, teatro di scontri nel luglio 1944.</span></li>
</ul>
<p class="src">Fonti: Toscana Novecento, <a href="https://www.toscananovecento.it/custom_type/sentieri-partigiani-sul-pratomagno/" rel="noopener">«Sentieri partigiani sul Pratomagno»</a> (novembre 2024) e <a href="https://www.toscananovecento.it/custom_type/il-sentiero-della-memoria-dei-monti-scalari-e-pian-dalbero/" rel="noopener">«Il sentiero della memoria dei Monti Scalari e Pian d'Albero»</a>. Prima di partire verificate lo stato dei sentieri.</p>`;
    out['percorsi.html'] = page({ file: 'percorsi.html', title: 'Percorsi della memoria nel Valdarno da scaricare (GPX)',
      desc: "Sei itinerari tra i luoghi delle stragi e della Resistenza nel Valdarno, da Cavriglia a Pian d'Albero al Pratomagno, con le tappe da scaricare in GPX.",
      crumbs: [['luoghi.html', 'Luoghi']], k: 'Memoria · Itinerari', h1: 'Percorsi da scaricare',
      lead: 'Sei itinerari tra i luoghi della memoria, con le tappe da caricare sul telefono.', figs: [[String(PERC.length), 'percorsi'], [String(PERC.reduce((s, p) => s + p.n, 0)), 'tappe']], body });
    add('percorsi.html', 'Percorsi da scaricare', body);
  }

  /* ---------- le stragi in numeri ---------- */
  {
    const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre'];
    const EP = D.episodi.filter(e => e[2] !== 'd' && COMUNI.some(C => inComune(e[1], C)));
    const n = e => +e[2] || 0;
    // per settimana (lunedì–domenica), dal 10 aprile al 20 agosto 1944
    const g0 = Date.UTC(1944, 3, 10), W = 7 * 864e5;
    const day = e => { const m = e[0].match(/^(\d{2})\.(\d{2})$/); return m ? Date.UTC(1944, +m[2] - 1, +m[1]) : null; };
    const sett = []; for (let t = g0; t < Date.UTC(1944, 7, 21); t += W) sett.push({ t, v: 0, e: 0 });
    let senzaGiorno = 0;
    EP.forEach(e => { const d = day(e); if (d === null) { senzaGiorno += n(e); return; } const i = Math.floor((d - g0) / W); if (sett[i]) { sett[i].v += n(e); sett[i].e++; } });
    const fmt = t => { const d = new Date(t); return `${d.getUTCDate()} ${MESI[d.getUTCMonth()].slice(0, 3)}`; };
    const tot = EP.reduce((s, e) => s + n(e), 0);
    // grandezza degli episodi
    const CL = [['1 vittima', 1, 1], ['2–5 vittime', 2, 5], ['6–20 vittime', 6, 20], ['più di 20', 21, 1e9]];
    const cl = CL.map(([t, a, b]) => { const l = EP.filter(e => n(e) >= a && n(e) <= b); return { t, e: l.length, v: l.reduce((s, e) => s + n(e), 0) }; });
    // per Comune
    const com = COMUNI.map(C => ({ t: C.nome, v: comuneStats[C.slug].vitt, e: EP.filter(e => inComune(e[1], C)).length, h: `comune-${C.slug}.html` })).sort((a, b) => b.v - a.v);
    // età delle vittime (albo) e dei partigiani caduti
    const eta = a => { const m = String(a || '').match(/^\s*(\d+)/); return m && !/mes/.test(a) ? +m[1] : /mes/.test(String(a)) ? 0 : null; };
    const albo = []; D.people.forEach(g => g.list.forEach(p => albo.push(eta(p.a))));
    const cad = D.CAD.map(c => eta(c[1]));
    const FASCE = [['0–13', 0, 13], ['14–17', 14, 17], ['18–29', 18, 29], ['30–44', 30, 44], ['45–59', 45, 59], ['60–74', 60, 74], ['75 e oltre', 75, 200]];
    const fasce = arr => FASCE.map(([t, a, b]) => ({ t, v: arr.filter(x => x !== null && x >= a && x <= b).length }));
    const med = arr => { const s = arr.filter(x => x !== null).sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : null; };
    const fA = fasce(albo), fC = fasce(cad);
    const noA = albo.filter(x => x === null).length, noC = cad.filter(x => x === null).length;

    // barre verticali (colonne) e orizzontali, in SVG con la sola tinta rossa del sito
    const colonne = (rows, { label, tip, w = 720, h = 260, every = 1 }) => {
      const max = Math.max(...rows.map(r => r.v)) || 1, padL = 30, padB = 34, padT = 14, bw = (w - padL) / rows.length, gap = Math.min(6, bw * 0.25);
      const step = max > 100 ? 50 : max > 40 ? 20 : max > 15 ? 5 : 2;
      const grid = []; for (let y = 0; y <= max; y += step) grid.push(y);
      const Y = v => padT + (h - padT - padB) * (1 - v / max);
      return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">` +
        grid.map(y => `<line class="gr" x1="${padL}" x2="${w}" y1="${Y(y).toFixed(1)}" y2="${Y(y).toFixed(1)}"/><text class="ax" x="${padL - 6}" y="${(Y(y) + 4).toFixed(1)}" text-anchor="end">${y}</text>`).join('') +
        rows.map((r, i) => { const x = padL + i * bw + gap / 2, bh = Math.max(0, Y(0) - Y(r.v)); return `<g class="bar" tabindex="0" data-tip="${esc(tip(r))}"><rect class="hit" x="${(padL + i * bw).toFixed(1)}" y="${padT}" width="${bw.toFixed(1)}" height="${h - padT - padB}"/>${r.v ? `<path class="mk" d="M${x.toFixed(1)},${Y(0)}V${(Y(0) - bh + Math.min(4, bh)).toFixed(1)}q0,-${Math.min(4, bh)} ${Math.min(4, bh)},-${Math.min(4, bh)}h${(bw - gap - 2 * Math.min(4, bh)).toFixed(1)}q${Math.min(4, bh)},0 ${Math.min(4, bh)},${Math.min(4, bh)}V${Y(0)}z"/>` : ''}${i % every === 0 ? `<text class="ax" x="${(x + (bw - gap) / 2).toFixed(1)}" y="${h - padB + 18}" text-anchor="middle">${esc(r.t)}</text>` : ''}</g>`; }).join('') +
        `<line class="base" x1="${padL}" x2="${w}" y1="${Y(0)}" y2="${Y(0)}"/></svg>`;
    };
    const righe = (rows, { label, tip }) => {
      const max = Math.max(...rows.map(r => r.v)) || 1;
      return `<div class="hbars" role="img" aria-label="${esc(label)}">` + rows.map(r => `<div class="bar" tabindex="0" data-tip="${esc(tip(r))}"><span class="lb">${esc(r.t)}</span><span class="tr"><span class="mk" style="width:calc((100% - 48px) * ${(r.v / max).toFixed(3)})"></span><span class="vl">${r.v}</span></span></div>`).join('') + '</div>';
    };
    const tab = (cap, head, rows) => `<details class="grp"><summary>${esc(cap)}</summary>${table(head, rows)}</details>`;
    const cinque = sett.filter(s => s.t >= Date.UTC(1944, 5, 19) && s.t < Date.UTC(1944, 6, 24)).reduce((a, s) => a + s.v, 0);
    const picco = [...sett].sort((a, b) => b.v - a.v)[0];
    const dalle6 = cl.slice(2).reduce((s, c) => s + c.v, 0);
    const body = `<p>I numeri delle uccisioni del 1944 nei Comuni del Valdarno superiore, ricavati dagli stessi dati delle altre pagine: gli episodi registrati dall'<a href="https://www.straginazifasciste.it/" rel="noopener">Atlante delle stragi naziste e fasciste in Italia</a> e l'<a href="nomi.html">albo dei nomi</a>. Le tabelle sugli altri periodi, dal ventennio al dopoguerra, sono elencate in fondo alla pagina (<a href="#s-tutti">tutti i dati del sito</a>). Passa sopra una barra, o selezionala con la tastiera, per leggere il dettaglio. Sotto ogni grafico c'è la tabella con i dati.</p>\n` +
      sec('Settimana per settimana', `<p>Le vittime per settimana, dal 10 aprile al 20 agosto 1944. In cinque settimane, tra il 19 giugno e il 23 luglio, mentre il fronte attraversa la valle, muoiono ${cinque} persone su ${tot}. La settimana più tragica è quella che inizia il ${new Date(picco.t).getUTCDate()} ${MESI[new Date(picco.t).getUTCMonth()]}, con ${picco.v} vittime.</p>
<figure class="chartfig"><div class="cscroll">${colonne(sett.map(s => ({ t: fmt(s.t), v: s.v, e: s.e })), { label: 'Vittime per settimana, aprile–agosto 1944', tip: r => `Settimana dal ${r.t}: ${r.v} vittime in ${r.e} episodi`, every: 2 })}</div><figcaption class="cap">Vittime per settimana (da lunedì a domenica). ${senzaGiorno ? `Non ${senzaGiorno === 1 ? 'è contata 1 vittima' : `sono contate ${senzaGiorno} vittime`} di episodi senza giorno preciso.` : ''} Fonte: Atlante delle stragi.</figcaption></figure>` +
        tab('Tabella: vittime per settimana', ['Settimana dal', 'Episodi', 'Vittime'], sett.map(s => [fmt(s.t), s.e, s.v])), 'settimane') +
      sec('Poche grandi stragi, molte uccisioni isolate', `<p>Su ${EP.length} episodi, ${cl[0].e} hanno una sola vittima: un contadino ucciso sull'aia, un ragazzo colpito per strada, un partigiano fucilato. Ma ${cl[2].e + cl[3].e} episodi con più di cinque vittime contano da soli ${dalle6} morti su ${tot}.</p>
<figure class="chartfig">${righe(cl.map(c => ({ t: c.t, v: c.e, x: c.v })), { label: 'Numero di episodi per numero di vittime', tip: r => `${r.t}: ${r.v} episodi, ${r.x} vittime in tutto` })}<figcaption class="cap">Numero di episodi, per numero di vittime. Fonte: Atlante delle stragi.</figcaption></figure>` +
        tab('Tabella: episodi per numero di vittime', ['Vittime per episodio', 'Episodi', 'Vittime in tutto'], cl.map(c => [esc(c.t), c.e, c.v])), 'grandezza') +
      sec('Comune per Comune', `<p>Cavriglia, con le stragi del 4 luglio, conta da sola più di un terzo delle vittime della valle. Nella pagina di ogni Comune c'è l'elenco degli episodi.</p>
<figure class="chartfig">${righe(com, { label: 'Vittime per Comune', tip: r => `${r.t}: ${r.v} vittime in ${r.e} episodi` })}<figcaption class="cap">Vittime nel 1944 per Comune di oggi. Le 146 vittime di Civitella, Cornia e Gebbia, fuori dalla valle, non sono contate, tranne gli otto uomini uccisi alla Valle di Bucine. A Figline e Incisa non sono contati i 9 partigiani caduti in combattimento a Pian d'Albero. Fonte: Atlante delle stragi.</figcaption></figure>` +
        tab('Tabella: vittime per Comune', ['Comune', 'Episodi', 'Vittime'], com.map(c => [`<a href="${c.h}">${esc(c.t)}</a>`, c.e, c.v])), 'comuni') +
      sec("L'età delle vittime", `<p>Le vittime delle stragi furono soprattutto uomini adulti e anziani, i civili rimasti nei paesi e nei poderi. L'età mediana delle vittime dell'albo è ${med(albo)} anni. Per ${noA} vittime l'età non è nota. I bambini e i ragazzi sono ricordati nella pagina <a href="giovani.html">I più giovani</a>.</p>
<figure class="chartfig">${colonne(fA, { label: "Vittime delle stragi per fascia d'età", tip: r => `${r.t} anni: ${r.v} vittime`, w: 440, h: 240 })}<figcaption class="cap">Vittime dell'albo per fascia d'età, quando è nota (${albo.length - noA} su ${albo.length}). Fonte: albo dei nomi.</figcaption></figure>` +
        tab("Tabella: vittime per fascia d'età", ['Età', 'Vittime'], fA.map(f => [f.t, f.v])), 'eta') +
      sec("L'età dei partigiani caduti", `<p>I partigiani caduti erano molto più giovani: l'età mediana è ${med(cad)} anni.${noC ? ` Per ${noC} di loro l'età non è nota.` : ''} Vedi l'elenco dei <a href="persone.html#s-caduti">partigiani caduti</a>.</p>
<figure class="chartfig">${colonne(fC, { label: "Partigiani caduti per fascia d'età", tip: r => `${r.t} anni: ${r.v} partigiani`, w: 440, h: 240 })}<figcaption class="cap">Partigiani caduti per fascia d'età, quando è nota (${cad.length - noC} su ${cad.length}). Fonte: schedario Partigiani d'Italia e lapidi.</figcaption></figure>` +
        tab("Tabella: partigiani caduti per fascia d'età", ['Età', 'Partigiani'], fC.map(f => [f.t, f.v])), 'partigiani') +
      sec('Tutti i dati del sito', `<p>Le altre tabelle del sito, divise per periodo. Ognuna sta nella pagina che la spiega, con le sue fonti.</p>
<h3>Il ventennio</h3><ul>
<li><a href="ventennio-lavoro.html#v-popolazione">La popolazione ai censimenti, 1911–1951</a>: gli abitanti dei quattordici Comuni della valle.</li>
<li><a href="ventennio-lavoro.html#v-industria">Chi lavorava nell'industria, 1927</a>: esercizi e addetti Comune per Comune.</li>
<li><a href="ventennio-regime.html#v-plebisciti">I plebisciti del 1929 e del 1934</a>: votanti, sì e no nella provincia di Arezzo.</li>
<li><a href="ventennio-antifascisti.html#v-casellario">Il Casellario politico centrale</a>: i fascicoli dei nati nella valle per Comune e colore politico.</li>
<li><a href="ventennio-antifascisti.html#v-perseguitati">I perseguitati dal regime</a> e <a href="ventennio-antifascisti.html#v-spagna">i volontari in Spagna</a>.</li>
</ul>
<h3>La guerra</h3><ul>
<li><a href="episodi.html">Tutti gli episodi del 1944</a>, con data, luogo e numero delle vittime.</li>
<li><a href="nomi.html">L'albo dei nomi</a> delle vittime delle stragi.</li>
<li><a href="partigiani.html#pCount">Il registro dei partigiani caduti</a> e <a href="partigiani.html#plegend">le formazioni a confronto</a>.</li>
<li><a href="persone.html#s-schedario">Lo schedario dei partigiani</a>: i nati nella valle per Comune.</li>
<li><a href="reparti.html">I reparti tedeschi e fascisti</a> responsabili delle stragi e <a href="giustizia.html#giu-stragi">i processi, strage per strage</a>.</li>
<li><a href="campo-laterina.html">Il campo di prigionia di Laterina</a>, con i lavori dei prigionieri nel 1942–1943.</li>
</ul>
<h3>Il dopoguerra</h3><ul>
<li><a href="dopo-ricostruzione.html#dopo-popolazione">Settembre 1944: chi c'era nei paesi</a>, con abitanti, presenti e profughi.</li>
<li><a href="dopo-ricostruzione.html#dopo-sindaci">I primi sindaci eletti nel 1946</a>: votanti, affluenza e consiglieri.</li>
<li><a href="dopo-ricostruzione.html#dopo-voto">Il voto del 2 giugno 1946</a>: referendum e Costituente Comune per Comune.</li>
<li><a href="cosa-resta.html">Cosa resta oggi</a>: vie, piazze e scuole intitolate.</li>
</ul>
<h3>Da scaricare</h3><ul>
<li>Le tabelle principali in formato CSV, dagli episodi del 1944 alla popolazione e al voto del 1946, sono nella pagina <a href="ricercatori.html#s-dati">Cosa manca</a>, alla voce «Dati aperti».</li>
<li>Le cifre su cui le fonti non sono d'accordo sono raccolte nella pagina <a href="ricercatori.html#s-cifre">Cosa manca</a>.</li>
</ul>`, 'tutti') +
      `<p class="src">I numeri possono cambiare quando le ricerche aggiungono o correggono nomi. Le cifre che le fonti danno in modo diverso sono nella pagina <a href="ricercatori.html">Cosa manca</a>.</p>` +
      `<div class="ctip" role="status" hidden></div><script>(()=>{document.querySelectorAll('.cscroll').forEach(c=>c.scrollLeft=c.scrollWidth);const t=document.querySelector('.ctip');const show=(g,x,y)=>{t.textContent=g.dataset.tip;t.hidden=false;const r=t.getBoundingClientRect();t.style.left=Math.min(innerWidth-r.width-8,Math.max(8,x-r.width/2))+'px';t.style.top=Math.max(8,y-r.height-12)+'px'};document.querySelectorAll('.chart .bar,.hbars .bar').forEach(g=>{g.addEventListener('pointermove',e=>show(g,e.clientX,e.clientY));g.addEventListener('pointerleave',()=>t.hidden=true);g.addEventListener('focus',()=>{const b=g.getBoundingClientRect();show(g,b.left+b.width/2,b.top)});g.addEventListener('blur',()=>t.hidden=true)})})();</script>`;
    out['numeri.html'] = page({ file: 'numeri.html', title: 'Le stragi del 1944 nel Valdarno in numeri',
      desc: `Le uccisioni del 1944 nel Valdarno superiore in grafici: ${tot} vittime in ${EP.length} episodi, settimana per settimana, Comune per Comune e per età.`,
      crumbs: [['stragi.html', 'Le stragi']], k: 'Memoria · Numeri', h1: 'Le stragi in numeri',
      lead: 'Quando, dove e chi: le uccisioni del 1944 nella valle, in cinque grafici. In fondo, l\'indice di tutte le tabelle del sito.', figs: [[String(tot), 'vittime'], [String(EP.length), 'episodi'], [String(med(albo)), "anni, l'età mediana"]], body, cls: 'p-numeri' });
    add('numeri.html', 'Le stragi in numeri', body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, ''));
  }

  /* ---------- per insegnanti ---------- */
  {
    const scheda = `<div class="leggibox schedauscita" id="scheda-uscita"><p class="k">Valdarno antifascista · Scheda per l'uscita</p><h3>Un luogo della memoria</h3><p class="chi">Nome, classe, data <span class="riga"></span></p>
<ol class="campi"><li>Dove siamo? Paese, via o località.<span class="riga"></span></li><li>Che cos'è? Lapide, cippo, monumento, museo, pietra d'inciampo.<span class="riga"></span></li><li>Che cosa c'è scritto? Copiate il testo, o una parte.<span class="riga"></span><span class="riga"></span><span class="riga"></span></li><li>Quali nomi e quali date leggete? Quante persone ricorda?<span class="riga"></span><span class="riga"></span></li><li>Chi l'ha posto, e quando?<span class="riga"></span></li><li>Che cosa accadde qui? Cercatelo sul sito, nella pagina del Comune.<span class="riga"></span><span class="riga"></span></li><li>Una domanda che vi resta.<span class="riga"></span><span class="riga"></span></li></ol></div>
<p><button type="button" class="btn" data-stampa="scheda-uscita">Stampa la scheda</button></p>`;
    const body = `<p>Questa pagina raccoglie spunti per usare il sito a scuola, nelle medie e nelle superiori: percorsi già pronti, fonti da leggere in classe e una scheda da stampare per la visita ai luoghi. Tutto è gratuito e si può fotocopiare. I temi si prestano all'educazione civica, alla storia del Novecento e alla lettura della Costituzione, nata anche da questa esperienza.</p>\n` +
      sec('Percorso 1 · Una valle nel 1944', `<p class="k">Scuola media · due o tre ore</p><ol class="fatti"><li>Guardate insieme <a href="estate-1944.html">la mappa dell'estate 1944</a>: fatela scorrere dal 1° giugno alla fine di agosto e annotate in che ordine si muovono le stragi e le liberazioni.</li><li>Ogni gruppo sceglie una strage e ne legge la pagina: <a href="strage-pian-dalbero.html">Pian d'Albero</a>, <a href="strage-san-pancrazio.html">San Pancrazio</a>, <a href="strage-cavriglia.html">Cavriglia</a>, <a href="strage-san-giustino-ponte-orenaccio.html">San Giustino e l'Orenaccio</a>, <a href="strage-villa-il-focardo.html">il Focardo</a>. Rispondete: chi, dove, quando, perché.</li><li>Leggete la pagina <a href="giovani.html">I più giovani</a> e scegliete una storia da raccontare alla classe.</li><li>Cercate il vostro cognome, o quello di un compagno, nella pagina <a href="cognomi.html">Cerca un cognome</a>. Se compare, chiedete in famiglia se ne sanno qualcosa.</li></ol>`, 'percorso-1') +
      sec('Percorso 2 · Le fonti non dicono tutte la stessa cosa', `<p class="k">Scuola superiore · due ore</p><ol class="fatti"><li>Le vittime di Cavriglia sono 173 per l'Atlante delle stragi e 192 per le commemorazioni ufficiali. Leggete la spiegazione nella pagina <a href="strage-cavriglia.html">della strage</a> e discutete: che cosa si conta, e chi decide?</li><li>Aprite una scheda storica dell'Atlante dalla pagina <a href="documenti.html">Documenti d'archivio</a>, per esempio quella di San Pancrazio, e confrontatela con una testimonianza. Che cosa dice l'una che l'altra non dice?</li><li>Guardate la pagina <a href="ricercatori.html">Cosa manca</a>: quali domande sono ancora aperte, e come si potrebbe rispondere?</li><li>Leggete <a href="domande.html">Domande e risposte</a> e scrivete una domanda che manca, con la risposta e la fonte.</li></ol>`, 'percorso-2') +
      sec('Percorso 3 · La giustizia mancata', `<p class="k">Scuola superiore · due ore</p><ol class="fatti"><li>Leggete la pagina <a href="giustizia.html">Giustizia</a> e quella sui <a href="reparti.html">reparti responsabili</a>: chi fu indagato, chi fu processato, chi no?</li><li>Cercate nel <a href="glossario.html">glossario</a> l'«armadio della vergogna». Perché quei fascicoli rimasero chiusi per più di trent'anni?</li><li>Discutete: che cosa resta da fare quando i responsabili non si possono più processare? Pensate ai risarcimenti, alla memoria, alle scuse ufficiali.</li></ol>`, 'percorso-3') +
      sec('Percorso 4 · Dalla Resistenza alla Costituzione', `<p class="k">Medie e superiori · due ore</p><ol class="fatti"><li>Leggete la pagina <a href="donne.html">Le donne</a> e la pagina sul <a href="dopo.html">dopoguerra</a>, fino al voto del 2 giugno 1946.</li><li>Scegliete tre articoli della Costituzione (per esempio l'1, il 3 e l'11) e cercate nel sito un fatto della valle che aiuti a capire perché furono scritti così.</li><li>Nella pagina di ogni <a href="comuni.html">Comune</a> c'è il risultato del referendum del 1946: confrontate il vostro Comune con gli altri.</li></ol>`, 'percorso-4') +
      sec("L'uscita sul territorio", `<p>I luoghi della memoria della valle sono nella pagina <a href="luoghi.html">Luoghi</a>. Le <a href="cartelli.html">schede con codice QR</a> si stampano per i singoli monumenti e i <a href="percorsi.html">percorsi da scaricare</a> aiutano a organizzare la giornata. Il Museo della Memoria di San Pancrazio, il MINE di Castelnuovo dei Sabbioni e l'area monumentale di Sant'Andrea a Campiglia accolgono le classi: prendete contatto prima. Le sezioni ANPI dei Comuni organizzano spesso incontri nelle scuole. Le date delle cerimonie sono negli <a href="anniversari.html">anniversari</a>.</p><p>Questa scheda si stampa su un foglio e si compila davanti a una lapide o a un monumento.</p>${scheda}`, 'uscita') +
      sec('Altre pagine utili', `<ul class="fatti"><li><a href="glossario.html">Glossario</a>: le sigle e le parole difficili.</li><li><a href="numeri.html">Le stragi in numeri</a>: i grafici, utili anche per matematica e statistica.</li><li><a href="voci.html#s-video">Video e documentari</a>: testimonianze filmate da vedere in classe.</li><li><a href="fonti.html">Fonti e bibliografia</a>: i libri, molti dei quali si trovano nelle biblioteche comunali della valle.</li></ul><p>Se avete usato il sito con una classe e volete raccontarlo, o i ragazzi hanno raccolto testimonianze in famiglia, <a href="contatti.html">scriveteci</a>.</p>`, 'altre') +
      `<script>document.addEventListener('click',e=>{const b=e.target.closest('[data-stampa]');if(!b)return;const d=document.getElementById(b.dataset.stampa);document.body.dataset.stampa=b.dataset.stampa;d.classList.add('stampa-qui');window.print();setTimeout(()=>{d.classList.remove('stampa-qui');delete document.body.dataset.stampa},500)});</script>`;
    out['insegnanti.html'] = page({ file: 'insegnanti.html', title: 'Per insegnanti: la Resistenza nel Valdarno a scuola',
      desc: "Percorsi didattici per medie e superiori sulla Resistenza e le stragi del 1944 nel Valdarno, con fonti da leggere in classe e una scheda da stampare per l'uscita.",
      crumbs: [['fonti.html', 'Fonti']], k: 'Fonti · Scuola', h1: 'Per insegnanti',
      lead: 'Quattro percorsi per la classe e una scheda da stampare per visitare i luoghi della memoria.', body });
    add('insegnanti.html', 'Per insegnanti', body.replace(/<script[\s\S]*?<\/script>/g, ''));
  }
};
module.exports.GLOSSARIO = GLOSSARIO;

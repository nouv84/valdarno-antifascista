// Pagine di approfondimento generate da tools/genera.cjs:
// domande.html, giovani.html, cognomi.html (+ cognomi.js), ricercatori.html,
// estate-1944.html (+ estate.js), reparti.html, documenti.html, anniversari.html.
// Tutti i dati vengono da site.js e dai file in tools/: qui c'è solo il testo di contorno.
const fs = require('fs'), path = require('path');

module.exports = function extra(X) {
  const { D, page, sec, table, cards, esc, out, sidx, testo, COMUNI, inComune, has, STRAGI, comuneStats, PDL, PIETRE, ROOT, slug, CPCL } = X;
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const strage = pg => STRAGI.find(S => S.slug === pg);
  const linkPg = pg => pg && (fs.existsSync(path.join(ROOT, pg + '.html')) || out[pg + '.html']) ? pg + '.html' : '';
  const cap = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  const num = a => { const m = String(a || '').match(/\d+/); return m ? +m[0] : null; };
  const add = (file, title, body) => sidx.push([file.replace(/\.html$/, ''), title, testo(body).slice(0, 3000)]);
  const totVitt = COMUNI.reduce((s, C) => s + comuneStats[C.slug].vitt, 0);
  const totEp = D.episodi.filter(e => e[2] !== 'd' && COMUNI.some(C => inComune(e[1], C))).length;
  const nAlbo = D.people.reduce((s, g) => s + g.list.length, 0);
  const SG = i => D.stragi[i];

  /* ---------- 1. domande e risposte ---------- */
  {
    const QA = [
      ['Quante persone furono uccise nel Valdarno nel 1944?',
        `<p>L'Atlante delle stragi naziste e fasciste in Italia registra nei Comuni del Valdarno superiore ${totEp} episodi di violenza contro i civili e i partigiani tra l'aprile e l'agosto 1944, con ${totVitt} vittime. A queste si aggiungono le 146 vittime di Civitella e Cornia, uccise il 29 giugno 1944 appena fuori dalla valle, nella stessa giornata di San Pancrazio. L'<a href="nomi.html">albo dei nomi</a> ne elenca ${nAlbo}, una per una.</p>`],
      ['Che cosa accadde a Cavriglia il 4 luglio 1944?',
        `<p>All'alba i soldati della divisione «Hermann Göring» circondarono i paesi minerari di Castelnuovo dei Sabbioni, Meleto, Massa dei Sabbioni e San Martino. Gli uomini furono radunati e mitragliati contro il muro della chiesa o nelle aie dei poderi, i corpi bruciati, le case saccheggiate. Morirono anche tre parroci: don Ferrante Bagiardi, don Giovanni Fondelli e don Ermete Morini. L'Atlante conta ${SG(3).n + SG(4).n + SG(10).n} vittime quel giorno, le commemorazioni ufficiali 192 contando tutte le uccisioni fino all'11 luglio. Vedi <a href="strage-cavriglia.html">La strage di Cavriglia</a>.</p>`],
      ['Che cosa accadde a San Pancrazio?',
        `<p>Il 29 giugno 1944 la Feldgendarmerie della «Hermann Göring» circondò il paese, cacciò donne e ragazzi e portò gli uomini nella cantina della fattoria Pierangeli, dove furono uccisi uno alla volta. Il parroco don Giuseppe Torelli offrì la propria vita in cambio di quella dei paesani e fu ucciso con loro. Le vittime furono ${SG(1).n} secondo l'Atlante. Lo stesso giorno a Civitella e Cornia ne morirono altre 146. Vedi <a href="strage-san-pancrazio.html">La strage di San Pancrazio</a>.</p>`],
      ["Che cosa accadde a Pian d'Albero?",
        `<p>All'alba del 20 giugno 1944 i tedeschi attaccarono il casolare della famiglia Cavicchi, sopra Figline, dove dormivano quasi cento partigiani della Brigata Sinigaglia, in gran parte disarmati. Dopo un processo farsa 18 prigionieri furono impiccati a Sant'Andrea a Campiglia, tra loro Norberto Cavicchi e il figlio Aronne, di 14 anni. In tutto morirono ${SG(0).n} persone. Vedi <a href="strage-pian-dalbero.html">La strage di Pian d'Albero</a>.</p>`],
      ['Chi furono i responsabili?',
        `<p>Quasi tutte le stragi della valle furono compiute da reparti della divisione «Hermann Göring», tra la fine di giugno e la metà di luglio 1944. San Giustino e Ponte Orenaccio furono opera della 15ª Panzergrenadier-Division, Pian d'Albero di un reparto della 4ª divisione paracadutisti, le uccisioni di Reggello della 334ª divisione di fanteria. Anche i fascisti italiani della Guardia nazionale repubblicana uccisero partigiani e renitenti, come a Santa Lucia di San Giovanni e a Montegonzi. Vedi <a href="reparti.html">I reparti responsabili</a>.</p>`],
      ['Perché i tedeschi uccisero i civili?',
        `<p>Le stragi furono presentate come «rappresaglia» per le azioni partigiane, ma colpirono uomini, anziani, donne e bambini che non avevano nulla a che fare con quelle azioni. Gli storici hanno mostrato che rispondevano anche a una logica di «terra bruciata» nelle retrovie del fronte, decisa dai comandi tedeschi mentre gli Alleati risalivano la Toscana. Vedi <a href="stragi.html">Le stragi</a>.</p>`],
      ['Qualcuno è stato condannato?',
        `<p>Per le stragi del Valdarno superiore nessun militare tedesco è mai stato condannato. Il generale Wilhelm Schmalz, comandante della «Hermann Göring», fu assolto dal Tribunale militare di Roma nel 1950. Le indagini tedesche su San Giustino, Cavriglia e il Focardo sono state archiviate. L'unica condanna riguarda Civitella: l'ergastolo a Max Josef Milde, nel 2006. Per la fucilazione di Santa Lucia fu condannato a morte l'ufficiale della GNR che la comandò. Vedi <a href="giustizia.html">Giustizia</a>.</p>`],
      ["Che cos'è l'«armadio della vergogna»?",
        `<p>È l'armadio ritrovato nel 1994 a Palazzo Cesi, a Roma, sede della procura generale militare, con 695 fascicoli sui crimini nazifascisti archiviati «provvisoriamente» nel 1960. Tra quei fascicoli c'erano anche le stragi del Valdarno. Quando le indagini ripartirono, quasi tutti i responsabili erano morti. Vedi <a href="giustizia.html">Giustizia</a>.</p>`],
      ['Quando fu liberato il Valdarno?',
        `<p>Tra il 17 luglio e il 15 agosto 1944. Arezzo fu liberata il 16 luglio, poi Bucine il 17, Laterina il 18, Montevarchi il 19, Terranuova il 22, San Giovanni e Cavriglia il 24. Più a nord il fronte si fermò a lungo: Figline fu liberata a fine luglio, Reggello il 9 agosto e le ultime frazioni di Loro Ciuffenna il 15 agosto. Vedi <a href="estate-1944.html">L'estate del 1944 sulla mappa</a> e <a href="comuni.html">I Comuni</a>.</p>`],
      ['Chi erano i partigiani del Valdarno?',
        `<p>Minatori, contadini, operai, studenti, soldati sbandati dopo l'8 settembre, prigionieri alleati fuggiti dai campi. Le formazioni principali erano la Brigata «Vittorio Sinigaglia» sui Monti del Chianti, la «Chiatti» nei boschi di Cavriglia, la Brigata «Mameli» e il Raggruppamento «Monte Amiata» sul Pratomagno aretino, la «Lanciotto» sul Secchieta. Vedi <a href="partigiani.html">Partigiani</a>.</p>`],
      ['Chi era Nicolaj Bujanov?',
        `<p>Un ragazzo di 19 anni nato in Ucraina, deportato a San Giovanni come lavoratore forzato per l'organizzazione Todt e fuggito il 14 giugno 1944, partigiano della formazione «Chiatti». L'8 luglio 1944 morì combattendo vicino a Secciano per coprire la fuga dei sopravvissuti delle stragi di Cavriglia. È medaglia d'oro al valor militare alla memoria. Un cippo lo ricorda dove cadde.</p>`],
      ['Che cosa accadde alla famiglia Einstein?',
        `<p>Il 3 agosto 1944 un reparto tedesco in ritirata occupò Villa Il Focardo, a Troghi di Rignano sull'Arno, cercando Robert Einstein, cugino di Albert, che si era nascosto nei boschi. I soldati uccisero la moglie Cesarina Mazzetti e le figlie Luce e Anna Maria. Le nipoti Lorenza e Paola Mazzetti sopravvissero. Vedi <a href="strage-villa-il-focardo.html">La strage del Focardo</a>.</p>`],
      ['Perché il Valdarno era una terra antifascista?',
        `<p>Perché era una valle di miniere di lignite, ferriere e mezzadria, con leghe operaie e contadine molto forti già prima del fascismo. Il 23 marzo 1921 i minatori insorsero contro le violenze squadriste e la repressione fu durissima. Durante il ventennio molti antifascisti della valle finirono davanti al Tribunale speciale o al confino. Vedi <a href="ventennio.html">Ventennio</a>.</p>`],
      ['Dove si commemorano le vittime?',
        `<p>Nei sacrari e nei luoghi delle stragi: il Museo della Memoria di San Pancrazio, il tempietto di Castelnuovo dei Sabbioni, le aie di Meleto, il casolare di Pian d'Albero con il Sentiero della Memoria, il monumento del Ponte Orenaccio, la tomba degli Einstein alla Badiuzza. Le date delle cerimonie sono nella pagina <a href="anniversari.html">Anniversari</a>, i luoghi e gli itinerari nella pagina <a href="luoghi.html">Luoghi</a>.</p>`],
      ['Come posso sapere se un mio parente è ricordato?',
        `<p>Cerca il cognome nella pagina <a href="cognomi.html">Cerca un cognome</a>: controlla insieme l'albo delle vittime, i partigiani caduti, lo schedario dei partigiani, gli antifascisti perseguitati, i deportati, le pietre d'inciampo e gli schedati nel Casellario politico centrale. Se un nome manca o è sbagliato, oppure hai documenti o fotografie, <a href="contatti.html">scrivici</a>.</p>`],
    ];
    const body = `<p>Le risposte brevi alle domande più frequenti sulla Resistenza e sulle stragi del 1944 nel Valdarno superiore. Ogni risposta rimanda alla pagina dove trovare i dettagli e le fonti.</p>\n` +
      QA.map(([q, a], i) => `<h2 class="sub" id="d-${i + 1}">${esc(q)}</h2>\n${a}`).join('\n');
    out['domande.html'] = page({ file: 'domande.html', title: 'Domande e risposte sulla Resistenza e le stragi del 1944 nel Valdarno',
      desc: 'Quante furono le vittime, chi furono i responsabili, perché nessuno fu condannato, quando fu liberato il Valdarno: le risposte brevi, con le fonti.',
      crumbs: [['fonti.html', 'Fonti']], k: 'Fonti · Domande frequenti', h1: 'Domande e risposte',
      lead: 'Le cose che si chiedono più spesso sulle stragi del 1944 e sulla Resistenza nella valle, in poche righe.', body,
      ld: { '@type': 'FAQPage', mainEntity: QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: testo(a) } })) } });
    add('domande.html', 'Domande e risposte', body);
  }

  /* ---------- 2. i più giovani ---------- */
  {
    const rows = [];
    D.people.forEach(g => g.list.forEach(p => { const a = num(p.a); if (a !== null && a <= 17) rows.push({ n: p.n, a, aT: p.a, quando: g.t.replace(/^Altri uccisi nel Valdarno, aprile–agosto 1944$/, ''), x: p.x, pg: g.pg === 'comuni' ? '' : g.pg }); }));
    D.CAD.forEach(c => { const a = num(c[1]); if (a !== null && a <= 17 && !rows.some(r => r.n === c[0])) rows.push({ n: c[0], a, aT: c[1], quando: `${c[4]}, ${c[3]}`, x: c[5] + (c[2] ? ` (${c[2]})` : ''), pg: 'partigiani' }); });
    rows.push({ n: 'Rossi Gloriano', a: 0, aT: '13 mesi', quando: 'Solaia, 29 giugno 1944', x: 'ucciso con la madre Modesta Rossi, staffetta della banda «Renzino», che non volle rivelare dove fossero i partigiani', pg: 'formazione-banda-renzino' });
    rows.sort((a, b) => a.a - b.a || a.n.localeCompare(b.n));
    const under14 = rows.filter(r => r.a < 14).length;
    const body = `<p>Tra le vittime della primavera e dell'estate 1944 nella valle ci sono bambini e ragazzi. Alcuni furono uccisi nelle stragi insieme agli adulti, altri da colpi sparati per strada o da una raffica durante una fucilazione. I più grandi, a 16 o 17 anni, erano già partigiani. Qui ci sono tutti quelli di cui le fonti riportano l'età: ${rows.length} ragazzi e bambini sotto i 18 anni, ${under14} sotto i 14.</p>` +
      sec('I nomi', `<ul class="names wide giovani">${rows.map(r => `<li><b>${esc(r.n)}</b>, ${r.a === 0 ? esc(r.aT) : `${esc(r.aT)} anni`}<span>${esc([r.quando, cap(r.x)].filter(Boolean).join('. '))}${linkPg(r.pg) ? ` · <a href="${linkPg(r.pg)}">la storia</a>` : ''}</span></li>`).join('')}</ul><p class="src">Età secondo l'Atlante delle stragi e le altre fonti del sito. Dove l'età non è nota la persona non compare qui, anche se poteva essere giovanissima: l'elenco completo è nell'<a href="nomi.html">albo dei nomi</a>.</p>`, 'nomi') +
      sec('Bambini testimoni', `<p>Altri bambini sopravvissero e raccontarono. Lorenza e Paola Mazzetti videro uccidere la zia e le cugine al Focardo, e Lorenza ne fece il romanzo <i>Il cielo cade</i>. Giuseppina Cavicchi, della famiglia di Pian d'Albero, ha raccontato quel giorno in una <a href="voci.html#s-video">testimonianza filmata</a>. Rina Trambusti aveva 12 anni quando la sua famiglia nascose e curò due partigiani feriti. Le loro storie sono nelle pagine <a href="donne.html">Le donne</a> e <a href="voci.html">Voci e opere</a>.</p>`, 'testimoni') +
      sec('Per le scuole', `<p>Molte di queste storie riguardano ragazzi della stessa età di chi oggi va alle medie o alle superiori. Le pagine delle stragi indicano luoghi da visitare, libri e video. Le date delle cerimonie sono negli <a href="anniversari.html">anniversari</a>. Percorsi didattici e una scheda per l'uscita sono nella pagina <a href="insegnanti.html">Per insegnanti</a>.</p>`, 'scuole');
    out['giovani.html'] = page({ file: 'giovani.html', title: 'I più giovani: bambini e ragazzi uccisi nel Valdarno nel 1944',
      desc: `Bambini e ragazzi uccisi nelle stragi e nella guerra del 1944 nel Valdarno superiore: ${rows.length} nomi sotto i 18 anni, con età, luogo e storia.`,
      crumbs: [['nomi.html', 'I nomi']], k: 'Memoria · Bambini e ragazzi', h1: 'I più giovani',
      lead: 'Aronne Cavicchi aveva 14 anni, Marisa Ciari 12, Gloriano Rossi 13 mesi. I bambini e i ragazzi uccisi nella valle nel 1944.',
      figs: [[String(rows.length), 'sotto i 18 anni'], [String(under14), 'sotto i 14 anni']], body });
    add('giovani.html', 'I più giovani', body);
  }

  /* ---------- 3. cerca un cognome ---------- */
  {
    const R = [];
    D.people.forEach(g => g.list.forEach(p => R.push([p.n, 'v', `${g.t}${p.a ? `, ${p.a} anni` : ''}${p.x ? '. ' + cap(p.x) : ''}`, g.pg === 'comuni' ? 'nomi.html' : linkPg(g.pg) || 'nomi.html'])));
    D.CAD.forEach(c => R.push([c[0], 'c', [c[2], c[3], c[4]].filter(Boolean).join(', ') + (c[5] ? '. ' + cap(c[5]) : ''), 'partigiani.html#s-caduti']));
    PDL.forEach(x => R.push([x.nome, 's', `${x.batt ? '«' + x.batt + '», ' : ''}${x.nato ? (x.donna ? 'nata ' : 'nato ') + x.nato + ', ' : ''}${x.luogo}`, x.url]));
    D.pers.forEach(p => R.push([p[0], 'p', `${p[1]}. ${p[2]}`, 'persone.html']));
    D.spagna.forEach(p => R.push([p[0], 'e', `${p[1]}. ${p[2]}`, 'persone.html']));
    PIETRE.forEach(x => R.push([x.nome, 'i', `${x.nascita_morte}. ${x.indirizzo}, ${x.comune}`, 'deportati.html']));
    [["Lombroso Calò Carolina", "Nata a Venezia nel 1912. Ebrea, sfollata a Cascia di Reggello, arrestata il 13 marzo 1944 con la famiglia, uccisa ad Auschwitz il 23 maggio 1944"], ["Calò Elena", "Figlia di Carolina ed Eugenio Calò. Ebrea, sfollata a Cascia di Reggello, arrestata il 13 marzo 1944 con la famiglia, uccisa ad Auschwitz il 23 maggio 1944"], ["Calò Renzo", "Figlio di Carolina ed Eugenio Calò. Ebrea, sfollata a Cascia di Reggello, arrestata il 13 marzo 1944 con la famiglia, uccisa ad Auschwitz il 23 maggio 1944"], ["Calò Alberto", "Figlio di Carolina ed Eugenio Calò. Ebrea, sfollata a Cascia di Reggello, arrestata il 13 marzo 1944 con la famiglia, uccisa ad Auschwitz il 23 maggio 1944"], ["Picardi Eliseo", "San Giovanni, operaio alla Falck di Sesto San Giovanni. Arrestato nel novembre 1943, deportato a Mauthausen ed Ebensee, morto nel marzo 1945"], ["Picardi Licinio", "San Giovanni, operaio alla Falck di Sesto San Giovanni. Deportato a Mauthausen ed Ebensee, sopravvissuto, morto in sanatorio il 9 aprile 1946"], ["Mugnai Mario", "Figline, 17 anni. Morto a Mauthausen l'11 maggio 1944"], ["Cencetti Corrado", "Reggello, 16 anni. Morto a Ebensee il 10 luglio 1944"], ["Massini Ivan", "Montevarchi, 1914. Morto a Gusen il 4 febbraio 1945"], ["Bindi Gaudenzio", "Bucine. Morto a Gusen il 15 gennaio 1945"], ["Poggesi Vasco", "San Giovanni, 22 anni. Partigiano catturato sul Secchieta, morto a Gusen il 4 febbraio 1945"], ["Poggi Otello", "Rignano, 20 anni. Morto a Ebensee il 2 maggio 1945"], ["Casini Dario", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Forzini Osvaldo", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Latini Natale", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Lazzeri Mario", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Leolini Angelo", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Picchioni Ferruccio", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Tortoli Arcaro", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Valentini Primo", "Montevarchi, 1924. Internato militare, morto a Dorsten l'11 settembre 1944"], ["Valentini Quinto", "Internato, ricordato dal monumento ai deportati di Montevarchi (Parco dei Cappuccini)"], ["Nocentini Ivan", "Reggello, 1922. Morto sotto un bombardamento a Leuna (Merseburg) il 28 maggio 1944"], ["Rosenfeld Haim Enrico", "Nato a Odessa nel 1886, ebreo apolide. Internato a Reggello, arrestato, deportato ad Auschwitz con il convoglio del 30 gennaio 1944, non tornato"], ["Lokar Milos", "Internato civile sloveno a Reggello, morto all'ospedale di Figline il 13 ottobre 1943"], ["Ermini Giuseppe", "Figline, 1924. Internato militare a Klietz, in Germania, dal settembre 1943 al 1945"], ["Ermini Luciano", "Figline, 1922. Divisione Acqui, disperso a Cefalonia"], ["Ermini Rodolfo", "Figline. Prigioniero degli Alleati in India, dato per morto"]].forEach(([n, x]) => R.push([n, 'd', x, 'deportati.html']));
    [["Casini Gino", "Campogialli (Terranuova). Internato militare, morto di tubercolosi il 24 marzo 1945 (elenchi di Bolzano, 1945)"], ["Brunetti Pietro", "Leccio. Internato militare, morto di tubercolosi il 21 luglio 1944 (elenchi di Bolzano, 1945)"], ["Brani Giuseppe", "Leccio. Internato militare, morto nel febbraio 1945 (elenchi di Bolzano, 1945)"], ["Baffiani Giuliano", "Rignano sull'Arno. Internato militare, morto a Kahla nel marzo 1945 (elenchi di Bolzano, 1945)"], ["Mazzi Raffaele", "Bucine. Internato militare, morto sotto un bombardamento il 23 marzo 1945 (elenchi di Bolzano, 1945)"], ["Ricciardi Mario", "San Giovanni Valdarno. Internato militare, morto di tubercolosi il 12 febbraio 1945, sepolto a Sandbostel (elenchi di Bolzano, 1945)"], ["Mariani", "San Giovanni Valdarno, barbiere. Internato, morto in un incidente a Düren nel marzo 1944 (elenchi di Bolzano, 1945)"], ["Armetoli Nicandro", "Montevarchi. Internato militare, vivo nel 1945 (elenchi di Bolzano)"], ["Bidini Dino", "Bucine. Internato militare, vivo nel 1945 (elenchi di Bolzano)"], ["Corsi Alfredo", "Castelfranco di Sopra. Internato militare, vivo nel 1945 (elenchi di Bolzano)"], ["Tami Guido", "San Giovanni Valdarno. Internato militare, vivo nel 1945 (elenchi di Bolzano)"]].forEach(([n, x]) => R.push([n, 'd', x, 'deportati.html#bolzano']));
    CPCL.forEach(x => R.push([x.n, 'k', `${x.l || COMUNI.find(C => C.slug === x.c).nome}${x.a ? ', ' + x.a : ''}. ${cap([x.p, x.m].filter(Boolean).join(', '))}${x.o ? '. ' + cap(x.o) : ''}`, `comune-${x.c}.html#cpc-${x.id.toLowerCase()}`]));
    { const M = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
      const dI = d => { const m = /^(\d\d)-(\d\d)-(\d{4})$/.exec(d || ''); return m ? `${+m[1] === 1 ? '1º' : +m[1]} ${M[m[2] - 1]} ${m[3]}` : (d || ''); };
      JSON.parse(fs.readFileSync(path.join(__dirname, 'imi.json'), 'utf8')).forEach(x => R.push([x.n, 'm', `${x.l || COMUNI.find(C => C.slug === x.c).nome}, ${dI(x.nato)}. ${[x.grado, x.rep].filter(Boolean).join(', ').replace(/\.$/, '')}${x.md ? '. Morto ' + (/^(8|11) /.test(dI(x.md)) ? "l'" : 'il ') + dI(x.md) + (x.ml ? ' (' + x.ml.replace(/Fronte (\w)/g, (a, b) => 'fronte ' + b.toLowerCase()).replace(/\//g, ', ') + ')' : '') : ''}`, `comune-${x.c}.html#imi-${x.id}`])); }
    fs.writeFileSync(path.join(ROOT, 'cognomi.js'), '/* generato da tools/extra.cjs */\nwindow.COGNOMI=' + JSON.stringify(R) + ';\n');
    const body = `<p>Scrivi un cognome, o un nome e un cognome, per cercarlo in tutti gli elenchi del sito insieme: le vittime delle stragi, i partigiani caduti, le schede dello schedario Partigiani d'Italia per le persone nate nella valle, gli antifascisti perseguitati dal regime, i volontari nella guerra di Spagna, i deportati e gli internati, gli internati militari morti in prigionia, le pietre d'inciampo e gli schedati nel Casellario politico centrale durante il fascismo.</p>
<form class="cognomi" role="search" onsubmit="return false"><label for="cq">Cognome</label><input id="cq" type="search" autocomplete="off" spellcheck="false" placeholder="Per esempio: Cavicchi"><p class="src" id="cn" aria-live="polite"></p></form>
<div id="cr"></div>
<noscript><p>Per la ricerca serve JavaScript. Senza, puoi consultare l'<a href="nomi.html">albo dei nomi</a>, i <a href="partigiani.html">partigiani</a> e le <a href="persone.html">persone</a>.</p></noscript>
<p class="src">In tutto ${R.length} nomi. Un nome può comparire più volte, per esempio tra le vittime e nello schedario. Gli omonimi non sono necessariamente la stessa persona. Se non trovi chi cerchi, o hai notizie e documenti su una persona, <a href="contatti.html">scrivici</a>.</p>
<script src="cognomi.js"></script>
<script>(()=>{const K={v:'Vittima delle stragi e delle uccisioni del 1944',c:'Partigiano caduto',s:'Nello schedario Partigiani d\\'Italia',p:'Antifascista perseguitato dal regime',e:'Volontario nella guerra di Spagna',i:'Pietra d\\'inciampo',d:'Deportato o internato',k:'Schedato nel Casellario politico centrale',m:'Internato militare morto in prigionia'};
const n=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ');const D=window.COGNOMI.map(r=>[n(r[0]),r]);
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=document.getElementById('cq'),o=document.getElementById('cr'),c=document.getElementById('cn');
const run=()=>{const w=n(q.value).split(' ').filter(x=>x.length>1);if(!w.length){o.innerHTML='';c.textContent='';return}
const h=D.filter(([k])=>w.every(x=>(' '+k).includes(' '+x))).map(x=>x[1]);c.textContent=h.length?(h.length===1?'1 risultato':h.length+' risultati'):'Nessun risultato. Prova con una parte del cognome o controlla le doppie.';
o.innerHTML=Object.keys(K).map(t=>{const l=h.filter(r=>r[1]===t);return l.length?'<h3 class="kres">'+K[t]+'</h3><ul class="names wide">'+l.map(r=>'<li><b>'+e(r[0])+'</b><span>'+e(r[2])+' · <a href="'+e(r[3])+'"'+(/^http/.test(r[3])?' rel="noopener"':'')+'>'+(/^http/.test(r[3])?'scheda':'vai alla pagina')+'</a></span></li>').join('')+'</ul>':''}).join('');
history.replaceState(null,'',q.value?'?q='+encodeURIComponent(q.value):location.pathname)};
q.addEventListener('input',run);const p=new URLSearchParams(location.search).get('q');if(p){q.value=p;run()}})();</script>`;
    out['cognomi.html'] = page({ file: 'cognomi.html', title: 'Cerca un cognome tra vittime, partigiani e antifascisti del Valdarno',
      desc: 'Cerca un cognome tra le vittime delle stragi del 1944, i partigiani caduti, lo schedario dei partigiani, gli antifascisti perseguitati, i deportati, le pietre d\'inciampo e gli schedati nel Casellario politico del Valdarno.',
      crumbs: [['nomi.html', 'I nomi']], k: 'Memoria · Ricerca per nome', h1: 'Cerca un cognome',
      lead: 'Un parente, un nome sentito in famiglia, il nome di una via: cercalo in tutti gli elenchi del sito.', body });
    add('cognomi.html', 'Cerca un cognome', body.replace(/<script[\s\S]*?<\/script>/g, ''));
  }

  /* ---------- 4. per i ricercatori ---------- */
  {
    const daVer = D.CAD.filter(c => /da verificare|da trovare|ignoto|senza nome|incerto/i.test(c[5] + ' ' + c[4]) || !c[3]);
    const senzaEta = D.people.filter(g => g.pg !== 'comuni').map(g => [g, g.list.filter(p => !p.a)]).filter(([, l]) => l.length);
    const altriSenza = (D.people.find(g => g.pg === 'comuni') || { list: [] }).list.filter(p => !p.a).length;
    const div = D.stragi.filter(s => s.diverg && s.diverg !== 'Nessuna.');
    const libDub = D.lib.filter(r => / o |–/.test(r[1]));
    const body = `<p>Questo archivio è incompleto, e lo diciamo apertamente. Qui sotto ci sono i punti dove servono ancora ricerche: nomi senza data o luogo, vittime senza età, cifre che le fonti danno in modo diverso. Se hai documenti, fotografie, lettere, registri parrocchiali o ricordi di famiglia che possono aiutare, <a href="contatti.html">scrivici</a>. Ogni informazione viene verificata e pubblicata con la sua fonte.</p>` +
      sec(`Partigiani caduti da verificare: ${daVer.length}`, table(['Nome', 'Che cosa manca o non torna', 'Che cosa sappiamo'], daVer.map(c => [`<b>${esc(c[0])}</b>`, esc(!c[3] ? 'data e luogo della morte' : !c[4] ? 'luogo della morte' : /nom/i.test(c[5]) ? 'il nome' : 'conferma delle circostanze'), esc([c[2], c[3], c[4], c[5]].filter(Boolean).join(', '))])), 'caduti') +
      sec('Nomi che non conosciamo', `<ul class="fatti"><li>I sette partigiani del gruppo di Gino Volpi uccisi sul Monte Secchieta il 16 aprile 1944.</li><li>Il partigiano chiamato «Giovanni», ex prigioniero di guerra, caduto a Pian d'Albero.</li><li>Il compagno fucilato alle Cascine di Firenze il 3 maggio 1944 con Adriano Gozzoli, Raffaele Andreoni e Rino Laghi.</li><li>Il soldato siciliano ucciso a Loro Ciuffenna l'11–12 luglio 1944.</li><li>Il soldato austriaco ucciso a Modine il 27 luglio 1944 perché aveva aiutato un ostaggio.</li></ul>`, 'nomi') +
      sec('Vittime senza età', `<p>Per queste persone le fonti non danno l'età. Un atto di morte, un registro parrocchiale o una lapide con la data di nascita basterebbero.</p>` + table(['Strage', 'Senza età'], senzaEta.map(([g, l]) => [linkPg(g.pg) ? `<a href="${linkPg(g.pg)}">${esc(g.t)}</a>` : esc(g.t), `${l.length}: ${esc(l.map(p => p.n).join(', '))}`])) + (altriSenza ? `<p class="src">Senza età anche ${altriSenza} delle vittime di episodi minori, nell'<a href="nomi.html">albo</a>.</p>` : ''), 'eta') +
      sec('Cifre che le fonti danno in modo diverso', table(['Strage', 'Le fonti'], div.map(s => [`<b>${esc(s.nome)}</b>, ${esc(s.data)}`, esc(s.diverg)])), 'cifre') +
      sec('Date di liberazione incerte', table(['Comune', 'Data', 'Nota'], libDub.map(r => [esc(r[0]), esc(r[1]), esc(r[2])])), 'liberazione') +
      (() => {
        // luoghi della memoria senza una foto libera nel sito: quando arriva una foto,
        // in tools/pietre-memoria.json si aggiunge "foto": "nome-file.jpg" e il punto sparisce
        const PM = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/pietre-memoria.json'), 'utf8')).filter(x => !x.foto && x.lat && x.lon);
        if (!PM.length) return '';
        const nomeC = sl => (COMUNI.find(C => C.slug === sl) || {}).nome || sl;
        const link = x => `contatti.html?foto=${encodeURIComponent(x.titolo + ' (' + nomeC(x.comune) + ')')}`;
        const pts = PM.map(x => [x.lat, x.lon, `${x.titolo} · manda una foto`, link(x)]);
        const perC = COMUNI.map(C => [C, PM.filter(x => x.comune === C.slug)]).filter(([, l]) => l.length);
        return sec('Fotografie che cerchiamo', `<p>Lapidi, cippi e monumenti della valle di cui il sito non ha ancora una fotografia che possa pubblicare: ${PM.length} luoghi. Se ci passi vicino, fotografali e scrivici: apri la mappa, tocca un punto e poi il suo nome, oppure sceglilo dall'elenco qui sotto. Quando una foto arriva, il luogo sparisce dalla mappa.</p>
<div class="omap" data-pts="${esc(JSON.stringify(pts))}"></div>
<p class="src">Che cosa ci serve: una foto scattata da te, in cui si legga il testo inciso e non ci siano persone riconoscibili. La pubblichiamo con licenza CC BY-SA 4.0, firmata con il nome che preferisci oppure come «segnalazione di un lettore». Il modulo non accetta allegati: dopo il tuo messaggio ti rispondiamo per email e puoi mandarci le foto rispondendo. Le posizioni vengono dal censimento di <a href="https://www.pietredellamemoria.it/" rel="noopener">Pietre della Memoria</a>.</p>
${perC.map(([C, l]) => `<details class="grp"><summary><b>${esc(C.nome)}</b> <span class="src">· ${l.length === 1 ? '1 luogo' : l.length + ' luoghi'}</span></summary><ul class="fatti">${l.map(x => `<li><a href="${esc(link(x))}">${esc(x.titolo)}</a>${x.indirizzo ? ` <span class="src">${esc(x.indirizzo)}</span>` : ''}</li>`).join('')}</ul></details>`).join('')}`, 'foto');
      })() +
      sec('Libri da trovare', `<p>Libri che non sono online e che potrebbero completare il sito. Se ne hai uno, o lo trovi in biblioteca, puoi mandarci le pagine utili: le usiamo solo per scrivere i testi, citando libro e pagina.</p><ul class="fatti"><li><i>Il fascismo toscano. Il caso del Valdarno Superiore: dimensione locale e prospettiva nazionale</i>, Aska Edizioni, 2024: gli atti del convegno «Il fascismo nel Valdarno superiore» (Montevarchi, Accademia Valdarnese del Poggio, 19 novembre 2022). Per le Case del Fascio e lo squadrismo nei singoli paesi: vedi <a href="luoghi-regime.html">I luoghi del regime</a>.</li><li>R. Bianchi (a cura di), <i>1921. Squadrismo e violenza politica in Toscana</i>, Olschki, 2022: per gli episodi del 1921 nella valle.</li><li>F. Mangione, <i>Le case del Fascio in Italia e nelle terre d'Oltremare</i>, Ministero per i beni e le attività culturali, 2003: per sapere dov'erano le Case del Fascio degli altri paesi.</li><li>F. Boni, <i>Muoio per te</i>: testimonianze sulle stragi del 1944.</li><li>P. Buffa, <i>Io ho visto</i>: contiene la testimonianza di Sergio Martini, sopravvissuto di Meleto.</li><li>S. Cerri Vestri, <i>1944: il fronte in Valdambra</i>: per le uccisioni di Bucine e della Valdambra.</li></ul>`, 'libri') +
      sec('Altre ricerche utili', `<ul class="fatti"><li>Fotografie delle vittime e dei partigiani: quasi nessuna è pubblicata con una licenza che ci permetta di mostrarla.</li><li>Le storie delle donne: staffette e partigiane che non chiesero mai il riconoscimento e non compaiono nello schedario.</li><li>I nomi dei soldati italiani che, secondo alcuni testimoni, erano con i tedeschi a Meleto e a San Pancrazio.</li><li>I fascicoli dei processi della Corte d'Assise straordinaria di Arezzo contro i fascisti della valle.</li><li>La motivazione della medaglia di bronzo di Lorenzo Foggi e le date di nascita di Gian Maria Paolini e di Foggi. La banca dati del Quirinale non le riporta. Potrebbero trovarsi negli archivi del Comune di San Giovanni Valdarno, dell'ANPI locale, del Museo storico della Guardia di Finanza o dell'Arma dei Carabinieri.</li><li>Nove nomi della <a href="https://www.pietredellamemoria.it/pietre/lapide-ai-martiri-della-barbarie-nazi-fascista-di-loro-ciuffenna/" rel="noopener">lapide</a> posta nel 1945 dal CLN e dal Comune di Loro Ciuffenna «in memoria dei martiri della barbarie nazifascista» non compaiono in nessun'altra fonte che conosciamo: Angiolo Boninsegni, Marsilio Checchi, Giuseppa Fabbrini, Gino Fabbroni, Maria Favilli, Pietro Ghinassi, Osvaldo Pandolfi, Giuseppe Silvini, Ottavio Verzucoli. Ghinassi e Verzucoli sono ricordati anche sul monumento di Faeto tra i civili morti «causa la guerra». Non sappiamo quando e come morirono.</li><li>Sul sacrario «ai caduti della Resistenza» nel cimitero di San Giovanni Valdarno ci sono quattro partigiani di cui non sappiamo dove e quando morirono: Angiolo Conti, Lorenzo Monciatti, Alessandro Corsi e Rino Simonti. Nell'Albo degli internati militari caduti c'è un Lorenzo Monciatti nato a San Giovanni il 14 novembre 1924, soldato di un battaglione complementi di fanteria, morto il 26 febbraio 1945 in Italia e sepolto in Italia: potrebbe essere lo stesso. Nello schedario «Partigiani d'Italia» ci sono un Lorenzo Monciatti, un Alessandro Corsi nato il 29 aprile 1925 e un Rino Simonti nato il 24 luglio 1923. Gli stessi quattro sono sulle <a href="https://www.pietredellamemoria.it/pietre/lastre-commemorative-in-marmo-san-giovanni-val-darno/" rel="noopener">lastre del 1960 sotto il loggiato di piazza Cavour</a>, tra i «partigiani e volontari del corpo di liberazione», insieme a Tersilio Cardinali, Varo Failli, Danilo Pinna e Ferruccio Abrate. Abrate è il medico del pronto soccorso della Società Mineraria ucciso nelle stragi di Cavriglia del 4 luglio 1944: la lastra lo mette tra i partigiani, e non sappiamo per quale ruolo nella Resistenza. Di Pinna questo sito non sa nulla; nello schedario c'è un Danilo Pinna nato il 1° maggio 1921. La scritta parla anche di «volontari del corpo di liberazione»: alcuni di questi nomi potrebbero essere fra i 105 sangiovannesi partiti volontari il 7 febbraio 1945 nel Gruppo di combattimento Friuli e caduti sul fronte del Senio. Un elenco dei caduti del Friuli per Comune non l'abbiamo trovato.</li><li>Sulle stesse lastre di piazza Cavour, tra «civili, militari e deportati», ci sono quattro nomi che non troviamo in nessun'altra fonte del sito, nemmeno sulla lastra del 2000 nella basilica di piazza Masaccio con tutti i caduti della città: Eugenio Ferrati, Angiolo Lucani, Giulio Maggio e Orlando Mori. Altri undici (Oliviero Bartolozzi, Aldo Brogi, Guglielmo Calamandrei, Dante Cavezzuti, Giulio Donati, Sabatino Mugnaini, Aroldo Muricci, Otello Nerini, Vincenzo Papini, Giovanna Sinni, Vierino Vierini) sono anche sulla lastra della basilica, che però non dice come morirono; Papini è ricordato anche a San Pancrazio, Bartolozzi a Cavriglia e Meleto. Quasi tutti gli altri nomi sono vittime delle stragi di Cavriglia del 4 luglio 1944. Nello schedario dei partigiani c'è un Oliviero Bartolozzi nato il 27 novembre 1911. Il testo delle due lapidi è stato ricontrollato su fotografie del dicembre 2026.</li><li>Sul cippo di Pontifogno (Reggello), con gli uccisi del 2 agosto 1944, sono ricordati anche un partigiano polacco chiamato «Giovanni» e Ferdinando Nocentini, che le altre fonti non nominano.</li><li>Il sacrario nella cantina della fattoria di San Pancrazio e il monumento all'ingresso del cimitero riportano nomi che l'Atlante non elenca: don Modesto Gavilli, Raffaello Gavilli, Silvio Arrigucci, Emilio Bernini, Giuseppe Gori, Conforta Paci, Enrico Panzieri, Lorenzo Del Bellino e, solo sul monumento, Alvaro, Franco e Bruno Sestini. Alcuni potrebbero essere morti in altri giorni o essere grafie diverse di nomi già noti.</li></ul><p>I documenti già consultabili online sono elencati nella pagina <a href="documenti.html">Documenti d'archivio</a>.</p>`, 'altro');
    out['ricercatori.html'] = page({ file: 'ricercatori.html', title: 'Cosa manca: nomi, date e cifre da verificare · Valdarno antifascista',
      desc: 'I punti aperti della ricerca sulla Resistenza e le stragi del 1944 nel Valdarno: caduti senza data, nomi sconosciuti, vittime senza età, cifre discordanti.',
      crumbs: [['fonti.html', 'Fonti']], k: 'Fonti · Ricerca aperta', h1: 'Cosa manca',
      lead: 'Nomi, date e cifre ancora da verificare. Se puoi aiutare, scrivici.', figs: [[String(daVer.length), 'caduti da verificare'], [String(senzaEta.reduce((s, [, l]) => s + l.length, 0) + altriSenza), 'vittime senza età']], body });
    add('ricercatori.html', 'Cosa manca', body);
  }

  /* ---------- 5. l'estate del 1944 sulla mappa ---------- */
  {
    const giorno = (d, mDef) => { const m = String(d).match(/(\d+)(?:[–-]\d+)?\s*(gen|feb|mar|apr|mag|giu|lug|ago|set)?/i); if (!m) return null; const mm = m[2] ? ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set'].indexOf(m[2].toLowerCase()) : mDef; return mm >= 0 ? [mm, +m[1]] : null; };
    const doy = ([m, d]) => Math.round((Date.UTC(1944, m, d) - Date.UTC(1944, 5, 1)) / 864e5);
    const ev = [];
    D.SP.forEach(r => { const g = giorno(r[0]); if (!g || g[0] < 5) return; const S = STRAGI.find(S => S.idx.includes(r[6]));
      ev.push({ t: 's', d: doy(g), lab: r[0], nome: r[1], c: r[2], n: r[3], lon: r[4], lat: r[5], x: r[7], href: S ? S.slug + '.html' : '' }); });
    const POS = { 'Bucine': [11.61, 43.48], 'Pergine Valdarno': [11.68, 43.47], 'Laterina': [11.72, 43.51], 'Montevarchi': [11.57, 43.525], 'Terranuova Bracciolini': [11.59, 43.55], 'San Giovanni Valdarno': [11.53, 43.565], 'Cavriglia': [11.49, 43.52], 'Figline Valdarno': [11.47, 43.62], 'Castelfranco di Sopra': [11.56, 43.62], "Rignano sull'Arno": [11.45, 43.72], 'Pian di Scò': [11.55, 43.64], "Incisa in Val d'Arno": [11.45, 43.66], 'Reggello': [11.53, 43.68], 'Loro Ciuffenna (ultime frazioni)': [11.63, 43.59] };
    D.LIB.forEach(([m, d, nome]) => nome.split(' e ').forEach(n => { const k = Object.keys(POS).find(k => k === n || k.startsWith(n)); if (!k) return; ev.push({ t: 'l', d: doy([m, num(d)]), lab: `${d} ${MESI[m].slice(0, 3)}`, nome: k.replace(' (ultime frazioni)', ''), lon: POS[k][0], lat: POS[k][1] }); }));
    // gli altri fatti della cronologia, senza coordinate: compaiono nel diario del giorno
    D.ev.forEach(e => { const g = giorno(e[0]); if (!g || !/1944/.test(e[0]) && !/^\d/.test(e[0])) return; if (!/ (giu|lug|ago) 1944/.test(e[0])) return; ev.push({ t: 'e', d: doy(g), lab: e[0].replace(' 1944', ''), x: e[2], k: e[1] }); });
    ev.sort((a, b) => a.d - b.d);
    fs.writeFileSync(path.join(ROOT, 'estate.js'), '/* generato da tools/extra.cjs */\nwindow.ESTATE=' + JSON.stringify(ev) + ';\n' + fs.readFileSync(path.join(__dirname, 'estate-mappa.js'), 'utf8'));
    const body = `<p>Dal 1° giugno al 31 agosto 1944, giorno per giorno: le stragi (in rosso, grandi quanto il numero delle vittime) e i paesi liberati (in azzurro), mentre il fronte risale la valle da Arezzo verso Firenze. Premi «Avvia» oppure trascina il cursore. Sotto la mappa compaiono i fatti di quel giorno.</p>
<figure class="estate"><div class="ectl"><button type="button" class="btn" id="eplay">Avvia</button><input type="range" id="eday" min="0" max="91" value="0" aria-label="Giorno"><output id="edate" for="eday">1 giugno 1944</output></div>
<svg id="emap" viewBox="0 0 540 600" role="img" aria-label="Carta schematica del Valdarno superiore nell'estate 1944"></svg>
<figcaption class="cap">Carta schematica, non in scala. In rosso le stragi, in azzurro i Comuni liberati. Le coordinate sono approssimate.</figcaption></figure>
<div id="elog" class="elog" aria-live="polite"></div>
<noscript><p>La mappa animata richiede JavaScript. Gli stessi fatti sono nella <a href="cronologia.html">cronologia</a>.</p></noscript>
<script src="estate.js"></script>` +
      sec('I fatti in ordine', `<ol class="tl">${ev.filter(e => e.t !== 'e').map(e => `<li${e.t === 's' ? ' class="s"' : ''}><time>${esc(e.lab)}</time><p>${e.t === 's' ? `${e.href ? `<a href="${e.href}">${esc(e.nome)}</a>` : esc(e.nome)} (${esc(e.c)}): ${e.n} vittime. ${esc(e.x)}` : `Liberazione di ${esc(e.nome)}.`}</p></li>`).join('')}</ol>`, 'fatti');
    out['estate-1944.html'] = page({ file: 'estate-1944.html', title: "L'estate del 1944 nel Valdarno: stragi e liberazione giorno per giorno sulla mappa",
      desc: 'Mappa animata del Valdarno superiore dal giugno all\'agosto 1944: le stragi naziste e la liberazione dei paesi, giorno per giorno.',
      crumbs: [['stragi.html', 'Le stragi']], k: 'Storia · Giugno–agosto 1944', h1: "L'estate del 1944",
      lead: 'Novanta giorni, dalla strage di Pian d\'Albero alla liberazione delle ultime frazioni del Pratomagno.', body, cls: 'p-estate' });
    add('estate-1944.html', "L'estate del 1944", body.replace(/<script[\s\S]*?<\/script>/g, ''));
  }

  /* ---------- 6. i reparti responsabili ---------- */
  {
    const J = i => D.JT[i];
    const R = [
      ['Divisione «Hermann Göring»', 'Fallschirm-Panzer-Division 1 «Hermann Göring», della Luftwaffe',
        `<p>È la divisione che lasciò più morti nella valle. Nell'estate del 1944 i suoi reparti compirono le stragi di San Pancrazio, Civitella e Cornia (29 giugno), di Cavriglia (4 luglio), di Bucine (7–11 luglio) e delle Màtole (11 luglio). Non si trattava solo di truppe combattenti: a uccidere furono anche la polizia militare (Feldgendarmerie), le compagnie di guardia, i reparti dei rifornimenti e una compagnia d'allarme, la «Vesuv». Il capitano Heinz Barz è indicato dalle fonti sia a San Pancrazio sia a Cavriglia. Il comandante della divisione, il generale Wilhelm Schmalz, fu processato a Roma e assolto nel 1950.</p>`, [1, 2, 3, 5], ['strage-san-pancrazio', 'strage-cavriglia', 'strage-bucine-luglio-1944', 'strage-le-matole']],
      ['15ª Panzergrenadier-Division', 'Esercito tedesco (Heer)',
        `<p>Fu responsabile delle stragi di San Giustino Valdarno (3 luglio) e del Ponte Orenaccio (6 luglio), nel comune di Loro Ciuffenna, dopo un'imboscata partigiana a un camion tedesco. Le fonti nominano il generale Rodt, il maggiore Ludwig Wiegand e il capitano Weber. In Germania l'indagine fu archiviata nel 1973, in Italia nei primi anni Duemila.</p>`, [4], ['strage-san-giustino-ponte-orenaccio']],
      ['104° reggimento Panzergrenadier', 'Esercito tedesco (Heer)',
        `<p>Su ufficiali di questo reggimento ha indagato nel 2005 la Zentrale Stelle di Ludwigsburg per la strage del Focardo (3 agosto), dove furono uccise la moglie e le figlie di Robert Einstein. I testimoni avevano parlato di SS, ma le ricerche dello storico Carlo Gentile non hanno trovato SS nella zona. Nessun processo.</p>`, [7], ['strage-villa-il-focardo']],
      ['4ª divisione paracadutisti', 'Luftwaffe',
        `<p>Un suo reparto di sanità, la Fallschirm-Sanitätsabteilung 4, attaccò il 20 giugno il casolare di Pian d'Albero e impiccò 18 prigionieri a Sant'Andrea a Campiglia. Nessun procedimento risulta mai aperto.</p>`, [0], ['strage-pian-dalbero']],
      ['334ª divisione di fanteria', 'Esercito tedesco (Heer)',
        `<p>Teneva il fronte sopra Reggello nell'agosto 1944, quando una ventina di civili furono uccisi in un mese, tra loro la dodicenne Marisa Ciari. I fascicoli sono alla procura militare della Spezia.</p>`, [8], ['comune-reggello']],
      ['Guardia nazionale repubblicana', 'Fascisti italiani della Repubblica sociale',
        `<p>Prima dell'arrivo del fronte furono soprattutto i fascisti italiani a dare la caccia ai partigiani e ai renitenti alla leva. I militi del battaglione «Ettore Muti» uccisero Cosimo Sabbi a Montegonzi (11 aprile), la GNR rastrellò il Monte Secchieta (16 aprile), fucilò senza processo Paolini, Berton e Fiscoletti a Santa Lucia (24 aprile), fucilò Adriano Gozzoli e i suoi compagni alle Cascine di Firenze (3 maggio) e due renitenti in piazza ad Ambra (2 giugno). Per Santa Lucia il sottotenente Renato Tartarotti fu condannato a morte dalla Corte d'Assise straordinaria di Bologna. Alcuni testimoni ricordano soldati italiani anche con i tedeschi a Meleto e a San Pancrazio.</p>`, [9], ['comune-san-giovanni-valdarno', 'partigiani']],
      ['Reparti non identificati', '',
        `<p>Per diverse uccisioni il reparto non è mai stato accertato: Loro Ciuffenna (11–12 luglio), Laterina (19 luglio), Podere Chiusi (24 luglio), Modine (27 luglio). A Pulicciano, il 1° agosto, i testimoni parlano di SS.</p>`, [6], ['strage-loro-ciuffenna-luglio-1944', 'comune-laterina-pergine-valdarno', 'comune-castelfranco-piandisco']],
    ];
    const body = `<p>Le stragi del 1944 nel Valdarno non furono opera di «tedeschi» in generale, ma di reparti precisi, con comandanti di cui spesso conosciamo il nome. Le indagini britanniche del 1944–45 li avevano già individuati. Quasi nessuno è mai stato processato. Qui i reparti, le stragi che compirono e quello che è successo dopo.</p>` +
      R.map(([n, k, t, jt, pgs], i) => `<h2 class="sub" id="r-${i + 1}">${esc(n)}</h2>${k ? `<p class="k">${esc(k)}</p>` : ''}${t}` + (jt.length ? table(['Strage', 'Reparto e comandanti', 'Dopo la guerra'], jt.map(j => J(j)).filter(Boolean).map(r => [`<b>${esc(r[0])}</b>`, esc(r[1]), esc(r[2])])) : '') +
        `<p class="src">Vedi ${pgs.map(p => linkPg(p) ? `<a href="${linkPg(p)}">${esc((strage(p) || {}).titolo || (COMUNI.find(C => 'comune-' + C.slug === p) || {}).nome || p.replace(/-/g, ' '))}</a>` : '').filter(Boolean).join(' · ')}.</p>`).join('\n') +
      `<p class="src">Fonti: Atlante delle stragi naziste e fasciste in Italia; NS-Täter in Italien; rapporti della Special Investigation Branch britannica (WO 204/11477, 11479, 11484); C. Gentile, <i>I crimini di guerra tedeschi in Italia 1943–1945</i>. Le vicende giudiziarie sono nella pagina <a href="giustizia.html">Giustizia</a>.</p>`;
    out['reparti.html'] = page({ file: 'reparti.html', title: 'I reparti tedeschi e fascisti responsabili delle stragi del 1944 nel Valdarno',
      desc: 'Divisione «Hermann Göring», 15ª Panzergrenadier, paracadutisti, 334ª divisione, GNR: chi compì le stragi del 1944 nel Valdarno e che cosa accadde dopo.',
      crumbs: [['giustizia.html', 'Giustizia']], k: 'Storia · I responsabili', h1: 'I reparti responsabili',
      lead: 'Chi uccise, con quali ordini e quali comandanti, e perché quasi nessuno ne ha risposto.', body });
    add('reparti.html', 'I reparti responsabili', body);
  }

  /* ---------- 8. documenti d'archivio ---------- */
  {
    const AT = 'https://www.straginazifasciste.it/it/banca-dati/scheda/?id_strage=', PDF = 'https://www.straginazifasciste.it/wp-content/uploads/schede/';
    const SCH = [
      ["Pian d'Albero, Figline e Incisa Valdarno", '20-21 giugno 1944', 2392, 'PIAN%20D_ALBERO%20FIGLINE%20E%20INCISA%20VALDARNO%2020-21.06.1944.pdf', 'Matteo Barucci, Gabriele Mori', 'strage-pian-dalbero'],
      ['San Pancrazio, Bucine', '29 giugno 1944', 3494, 'SAN%20PANCRAZIO%20BUCINE%2029.06.1944.pdf', 'Marco Conti, Gianluca Fulvetti, Antonio Losi', 'strage-san-pancrazio'],
      ['Civitella in Val di Chiana (Civitella, Cornia, Gebbia)', '29 giugno 1944', 3211, 'CIVITELLA%20IN%20VAL%20DI%20CHIANA%2029.06.1944.pdf', 'Gianluca Fulvetti, Marco Conti', ''],
      ['San Giustino Valdarno, Loro Ciuffenna', '3-4 luglio 1944', 3473, '', '', 'strage-san-giustino-ponte-orenaccio'],
      ['Cavriglia', '4 luglio 1944', 3181, '', '', 'strage-cavriglia'],
      ['Ponte Orenaccio, Loro Ciuffenna', '6 luglio 1944', 3370, '', '', 'strage-san-giustino-ponte-orenaccio'],
      ['Poggio alle Valli, Cavriglia', '7-8 luglio 1944', 3434, '', '', ''],
      ['Corneto, Cavriglia', '8 luglio 1944', 3194, '', '', ''],
      ['Le Matole, Cavriglia', '11 luglio 1944', 3237, '', '', 'strage-le-matole'],
      ['Cascia, Reggello (Giunti)', '3 agosto 1944', 2315, '', '', ''],
      ['Cascia, Reggello (Gonnelli)', '3 agosto 1944', 2316, '', '', ''],
      ["Troghi, Villa Il Focardo, Rignano sull'Arno", '3 agosto 1944', 2550, 'TROGHI%20RIGNANO%20SULL%20ARNO%2003.08.1944.pdf', 'Francesco Fusi', 'strage-villa-il-focardo'],
    ];
    const body = `<p>Molte delle fonti su cui si basa questo sito si possono leggere direttamente online. Qui sotto ci sono le schede storiche, gli schedari e le testimonianze che abbiamo controllato una per una: per ognuna diciamo chi l'ha prodotta e che cosa contiene. Tutti i collegamenti portano a siti esterni.</p>\n` +
      sec("Le schede dell'Atlante delle stragi", `<p>L'<a href="https://www.straginazifasciste.it/" rel="noopener">Atlante delle stragi naziste e fasciste in Italia</a>, realizzato dall'Istituto nazionale Ferruccio Parri e dall'ANPI con il sostegno del governo tedesco, ha una scheda per ogni episodio. La pagina online elenca le vittime con età e luogo di nascita. La scheda in PDF, firmata da storici, ricostruisce i fatti e indica i reparti responsabili, i processi, le fonti d'archivio e la memoria del luogo. Per alcuni episodi il PDF al momento non si scarica.</p>` +
        table(['Episodio', 'Data', 'Scheda', 'Su questo sito'], SCH.map(([l, d, id, pdf, aut, pg]) => [esc(l), esc(d), `<a href="${AT}${id}" rel="noopener">pagina online</a>${pdf ? ` · <a href="${PDF}${pdf}" rel="noopener">scheda in PDF</a> <span class="src">a cura di ${esc(aut)}</span>` : ''}`, linkPg(pg) ? `<a href="${linkPg(pg)}">la storia</a>` : ''])) +
        `<p class="src">La pagina di ogni Comune elenca anche tutti gli altri episodi registrati dall'Atlante, compresi quelli con una sola vittima: vedi <a href="comuni.html">I Comuni</a>.</p>`, 'atlante') +
      sec('Lo schedario dei partigiani', `<p>Lo schedario <a href="https://partigianiditalia.cultura.gov.it/" rel="noopener">I partigiani d'Italia</a>, curato dall'Istituto centrale per gli archivi del Ministero della Cultura, raccoglie le schede delle commissioni che dopo la guerra riconobbero la qualifica di partigiano, patriota o benemerito. Si può <a href="https://partigianiditalia.cultura.gov.it/cerca/" rel="noopener">cercare</a> per nome, cognome, nome di battaglia, luogo e data di nascita, formazione e commissione: quella toscana copre il Valdarno. Le schede complete si consultano dopo la registrazione. Da qui vengono molte date di nascita e formazioni dei <a href="persone.html#s-caduti">partigiani caduti</a>.</p>`, 'schedario') +
      sec('Testimonianze e cronache', `<p>La Regione Toscana pubblica nella sezione «Storia e memoria del '900» alcune testimonianze sulla valle. Sono ricordi personali o raccolte commemorative, non documenti d'archivio: vanno letti come tali.</p><ul class="fatti">` +
        `<li><a href="https://www.regione.toscana.it/-/la-strage-del-4-luglio-1944-a-castelnuovo-dei-sabbioni" rel="noopener">La strage del 4 luglio 1944 a Castelnuovo dei Sabbioni</a>: il racconto di Marisa Guerrini, che allora aveva 13 anni.</li>` +
        `<li><a href="https://www.regione.toscana.it/-/pian-d-albero-giugno-1944" rel="noopener">Pian d'Albero, giugno 1944</a>: la testimonianza di Vincenzo Tani, del movimento clandestino di Figline.</li>` +
        `<li><a href="https://www.regione.toscana.it/documents/10180/347901/GIUGNO_1944.pdf/c73b2fdd-fd61-48fa-8de6-8a86e023ff33" rel="noopener">Giugno 1944</a> (PDF): una cronaca commemorativa ordinata per Comune e per data, con i nomi delle vittime.</li></ul>` +
        `<p>Altre testimonianze, in video, sono nella pagina <a href="voci.html#s-video">Voci e opere</a>.</p>`, 'testimonianze') +
      sec('Gli istituti della Resistenza', `<p>Il portale <a href="https://www.toscananovecento.it/" rel="noopener">ToscanaNovecento</a> riunisce gli istituti storici della Resistenza in Toscana, con fonti, percorsi e notizie. I loro archivi, i fascicoli dei processi e gli atti della commissione parlamentare sull'«armadio della vergogna» si consultano in gran parte solo in sede o su richiesta.</p><p>Se conosci altri documenti sul Valdarno consultabili online, o ne custodisci di inediti, <a href="contatti.html">scrivici</a>. Le domande ancora aperte sono nella pagina <a href="ricercatori.html">Cosa manca</a>.</p>`, 'istituti');
    out['documenti.html'] = page({ file: 'documenti.html', title: "Documenti d'archivio online sulle stragi e la Resistenza nel Valdarno",
      desc: "Le schede storiche dell'Atlante delle stragi, lo schedario dei partigiani e le testimonianze sul Valdarno nel 1944 che si possono leggere online.",
      crumbs: [['fonti.html', 'Fonti']], k: 'Fonti · Documenti', h1: "Documenti d'archivio",
      lead: 'Le schede storiche, gli schedari e le testimonianze che si possono leggere online, verificate una per una.', body });
    add('documenti.html', "Documenti d'archivio", body);
  }

  /* ---------- 9. anniversari ---------- */
  {
    // per ogni data del calendario: gruppi dell'albo da leggere e pagina collegata
    const ALBO = { 3: [8], 7: [2], 8: [1, 11], 9: [0], 14: [9] };
    const PAG = { 0: 'deportati', 1: 'guerra', 2: 'luoghi', 3: 'comune-san-giovanni-valdarno', 4: 'cronologia', 5: 'strage-pian-dalbero', 6: 'dopo', 7: 'strage-pian-dalbero', 8: 'strage-san-pancrazio', 9: 'strage-cavriglia', 10: 'partigiani', 11: 'comune-loro-ciuffenna', 12: 'donne', 13: 'comune-san-giovanni-valdarno', 14: 'strage-villa-il-focardo' };
    const items = D.CAL.map((c, i) => ({ c, i, id: 'a-' + slug(`${c[1]} ${MESI[c[0]]} ${c[2]}`).slice(0, 60) }));
    const body = `<p>Le date in cui la valle ricorda, mese per mese. Per ogni anniversario trovi la pagina con la storia e, per le stragi, l'elenco dei nomi da leggere durante la cerimonia, pronto da stampare. Le date delle cerimonie possono cambiare da un anno all'altro: controlla con il Comune o con la sezione ANPI.</p>` +
      items.map(({ c, i, id }) => {
        const g = (ALBO[i] || []).map(k => D.people[k]).filter(Boolean);
        const pg = linkPg(PAG[i]);
        return `<h2 class="sub" id="${id}">${esc(/^\d+$/.test(c[1]) ? c[1] + ' ' + MESI[c[0]] : String(c[1]).startsWith('dom.') ? 'Domenica dopo il ' + c[1].replace('dom. dopo il ', '') + ' ' + MESI[c[0]] : 'Tra maggio e giugno')} · ${esc(c[2])}</h2>
<p>${esc(cap(c[3]))}.${pg ? ` <a href="${pg}">La storia</a>.` : ''}</p>` +
          (g.length ? `<details class="grp leggi" id="${id}-nomi"><summary><b>I nomi da leggere</b> <span class="src">· ${g.reduce((s, x) => s + x.list.length, 0)} nomi</span></summary><div class="leggibox"><p class="k">${esc(c[2])}</p>${g.map(x => `<h3>${esc(x.t)}</h3><ol class="leggi">${x.list.map(p => `<li>${esc(p.n)}${p.a ? `, ${esc(p.a)} anni` : ''}</li>`).join('')}</ol>`).join('')}<p class="src">Fonte: Atlante delle stragi naziste e fasciste in Italia e lapidi locali. valdarnoantifascista · ${esc(id)}</p></div><p><button type="button" class="btn" data-stampa="${id}-nomi">Stampa l'elenco</button></p></details>` : '');
      }).join('\n') +
      `<script>document.addEventListener('click',e=>{const b=e.target.closest('[data-stampa]');if(!b)return;const d=document.getElementById(b.dataset.stampa);d.open=true;document.body.dataset.stampa=b.dataset.stampa;d.classList.add('stampa-qui');window.print();setTimeout(()=>{d.classList.remove('stampa-qui');delete document.body.dataset.stampa},500)});</script>`;
    out['anniversari.html'] = page({ file: 'anniversari.html', title: 'Anniversari e commemorazioni nel Valdarno: date e nomi da leggere',
      desc: 'Il calendario delle commemorazioni della Resistenza e delle stragi del 1944 nel Valdarno, con gli elenchi dei nomi da leggere.',
      crumbs: [['luoghi.html', 'Luoghi']], k: 'Memoria · Calendario', h1: 'Anniversari',
      lead: 'Dal Giorno della Memoria al Focardo: le date della valle, con i nomi da leggere.', body, cls: 'p-anniv' });
    add('anniversari.html', 'Anniversari', body.replace(/<script[\s\S]*?<\/script>/g, ''));
    return items.map(({ c, i, id }) => ({ id: id.slice(2), giorno: c[1], mese: MESI[c[0]], titolo: c[2], dove: c[3], pagina: linkPg(PAG[i]) }));
  }
};

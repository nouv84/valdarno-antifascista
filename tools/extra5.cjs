// Pagina generata: protagonisti.html (le figure principali della storia della valle, 1917–1963).
// Testi brevi scritti a mano a partire da quanto già documentato nelle altre pagine del sito:
// ogni scheda rimanda alle pagine dove la storia è raccontata con le fonti.
// Solo persone con un ruolo pubblico o già nominate dalle fonti pubbliche citate nel sito.
module.exports = function extra5(X) {
  const { page, sec, out, sidx, testo, cards, pmFoto } = X;
  // ritratti: file in img/foto.json, chiave «protagonisti-ritratti»
  const RITRATTI = { 'aligi-barducci': 'aligi-barducci-potente-1944.jpg', 'eugenio-calo': 'eugenio-calo-ritratto.jpg', 'angiolo-gracci': 'angiolo-gracci-liberazione-firenze-1944.jpg', 'attilio-sassi': 'attilio-sassi-ritratto.jpg', 'otello-gaggi': 'otello-gaggi-1921.jpg', 'terzilio-cardinali': 'terzilio-cardinali-ritratto.jpg', 'ezio-beccastrini': 'ezio-beccastrini-camera.jpg', 'lanciotto-ballerini': 'lanciotto-ballerini-ritratto.jpg', 'priamo-bigiandi': 'priamo-bigiandi-camera.jpg', 'modesta-rossi': 'modesta-rossi-ritratto.jpg', 'alessio-pasquini': 'alessio-pasquini-camera-1979.jpg' };
  const vedi = (h, t) => `<a href="${h}">${t}</a>`;
  const p = (id, nome, chi, testoP, link) => `<li id="${id}">${RITRATTI[id] && pmFoto ? pmFoto({ foto: RITRATTI[id] }) : ''}<b>${nome}</b> <span class="src">${chi}</span><span>${testoP}</span><span class="src">Nel sito: ${link.map(([h, t]) => vedi(h, t)).join(' · ')}</span></li>`;
  const lista = l => `<ul class="names wide">${l.join('')}</ul>`;

  const body =
`<p>Le persone che tornano più spesso nelle pagine del sito: chi guidò i minatori e pagò per questo sotto il regime, chi comandò le formazioni partigiane, chi morì nel 1944, chi ricostruì i paesi dopo la guerra. Per ognuna poche righe e i rimandi alle pagine dove la sua storia è raccontata, con le fonti. Gli elenchi completi sono nella pagina ${vedi('persone.html', 'Persone')} e nell'${vedi('nomi.html', 'albo dei nomi')}.</p>
` +
sec('Le lotte dei minatori e il ventennio', lista([
  p('attilio-sassi', 'Attilio Sassi', 'Castel Guelfo (BO), 1876 · anarchico, sindacalista',
    `Nel 1917 diventa segretario delle leghe dei minatori del bacino di Cavriglia per l'Unione sindacale italiana: circa 5.000 organizzati. Nell'estate del 1919 guida la lotta che ottiene la giornata di sei ore e mezza in galleria. Dopo le giornate del marzo 1921 si nasconde. Nel 1923 la Corte d'Assise di Arezzo lo condanna a 16 anni, nel 1925 esce per l'indulto. I fascisti gli incendiano la casa e nel 1928 gli danno cinque anni di confino a Ponza, poi commutati in ammonizione.`,
    [['ventennio.html', 'Ventennio'], ['persone.html#attilio-sassi', 'Persone'], ['cronologia.html', 'Cronologia']]),
  p('mario-mari', 'Mario Mari', 'Firenze, 1888 · anarchico, sindacalista',
    `Segretario dell'USI di Firenze e poi dirigente del sindacato dei minatori del Valdarno, nel 1919 è accanto a Sassi nella lotta per le sei ore e mezza. Arrestato nel marzo 1921 come organizzatore dei moti di Castelnuovo e San Giovanni, ai quali risulterà estraneo, esce nel 1922. Nel 1926 è arrestato di nuovo e mandato al confino a Lipari. Nel 1944 è con Sassi nella rinata Camera del lavoro di Arezzo.`,
    [['ventennio.html', 'Ventennio'], ['persone.html#mario-mari', 'Persone']]),
  p('priamo-bigiandi', 'Priamo Bigiandi', 'Cavriglia, 1900–1961 · minatore, sindaco, deputato',
    `Minatore dai quattordici anni, comunista dal 1921. Dopo il marzo 1921 si nasconde con Sassi. Nel 1923 è condannato a 11 anni (12 secondo la scheda della Provincia di Arezzo: le fonti non concordano) e resta in carcere fino all'indulto del 1927. La Società mineraria non lo riassume. Durante la guerra fonda e presiede il CLN di Cavriglia. Dal 1946 al 1951 è il primo sindaco eletto del dopoguerra, nel 1947 firma la relazione sugli eccidi del Comune, presiede la cooperativa dei minatori LAMIVA ed è deputato del PCI dal 1948 al 1958. La biografia completa è nel libro di Giorgio Sacchetti, «Il minatore deputato» (1998).`,
    [['comune-cavriglia.html', 'Cavriglia'], ['dopo.html', 'Il dopoguerra'], ['persone.html#priamo-bigiandi', 'Persone'], ['https://memoria.provincia.arezzo.it/biografie/priamo_bigiandi.html" rel="noopener', 'scheda della Provincia di Arezzo']]),
  p('otello-gaggi', 'Otello Gaggi', 'San Giovanni Valdarno, 1896 · anarchico, operaio della Ferriera',
    `Condannato in contumacia a 30 anni per i fatti del 1921, ripara a San Marino e dal 1923 in Unione Sovietica. Nel 1934 è arrestato a Mosca e mandato al confino a Jarensk e in Kazakistan. Secondo alcune fonti muore in detenzione nel 1945.`,
    [['persone.html#otello-gaggi', 'Persone'], ['ventennio.html', 'Ventennio']]),
  p('bruno-rossetti', 'Bruno Rossetti', 'Cavriglia, 1896 · comunista',
    `Operaio, nato l'11 novembre 1896, socialista della frazione astensionista, nel 1921 è delegato al congresso di Livorno e fonda il Partito comunista nel Valdarno. Nel 1922, coinvolto negli scontri politici, ripara in Francia. Nel 1923 la Corte d'Assise di Arezzo lo condanna in contumacia a 15 anni e 3 mesi per il 23 marzo. In esilio è arrestato ed espulso più volte fra Francia, Belgio, Lussemburgo e Svizzera. In Spagna combatte nell'artiglieria internazionale, dove è ferito, poi nella Brigata Garibaldi fino alla fine della guerra. Passa per i campi francesi di Gurs e Le Vernet. Consegnato alla polizia italiana nel 1940, è in carcere ad Arezzo e poi al confino a Ventotene, da cui esce nell'agosto 1943. Nella Resistenza è intendente della divisione Garibaldi «Arezzo» secondo la scheda della Provincia, mentre altre fonti lo pongono nella divisione «Arno». Dopo la liberazione di Firenze organizza il PCI in provincia e nel Valdarno. Eletto consigliere comunale a San Giovanni nel 1946, ne diventa poi sindaco e lo resta fino al 1956. Lavora poi nel movimento cooperativo. Muore a San Giovanni il 26 novembre 1983.`,
    [['persone.html#bruno-rossetti', 'Persone'], ['comune-cavriglia.html', 'Cavriglia'], ['https://memoria.provincia.arezzo.it/biografie.html" rel="noopener', 'biografie della Provincia di Arezzo']]),
  p('elvira-rapaccini', 'Elvira Rapaccini', 'Montevarchi, 1890',
    `Arrestata e deferita al Tribunale speciale per la difesa dello Stato. Nel 1937, quando è confinata politica a Larino (Campobasso), è accusata di offese al capo del Governo e il suo caso passa alla magistratura ordinaria. È una delle donne della valle schedate dalla polizia politica.`,
    [['donne.html', 'Le donne']]),
  p('maestro-bruni', 'Il maestro Bruni', 'Figline · insegnante elementare',
    `Uno dei rarissimi maestri non iscritti al partito, non aveva mai voluto mettere la camicia nera. Nel 1934, alla scuola Lambruschini, quattro «caporioni fascisti» lo picchiano in classe. Poi i fascisti mettono in giro un'accusa infamante e Bruni è condannato a un anno di prigione. Dopo la guerra il processo di revisione lo assolve «per non aver commesso il fatto».`,
    [['ventennio.html', 'Ventennio'], ['vita-quotidiana.html', 'La vita quotidiana']])
]), 'ventennio') +
sec('I comandanti partigiani', lista([
  p('aligi-barducci', 'Aligi Barducci «Potente»', 'Firenze, 1913–1944 · impiegato, comandante, medaglia d\'oro',
    `Dopo la morte di Lanciotto Ballerini prende il comando della brigata che porta il suo nome, guidata all'inizio dal fratello Renzo, ed è il comandante militare nel giugno 1944, quando combatte sul Pratomagno. I contatti con lui li aveva presi Licio Nencetti, pochi giorni prima di essere catturato. Dal 6 luglio comanda la divisione Garibaldi «Arno», che riunisce le formazioni della zona. Ai primi di agosto, secondo la scheda della Provincia di Arezzo, rifiuta l'ordine alleato di deporre le armi: i partigiani vogliono liberare Firenze da protagonisti. Il 7 agosto, mentre i suoi uomini cacciano gli ultimi tedeschi e fascisti dall'Oltrarno, è colpito dalle schegge di una granata in piazza Santo Spirito e muore la mattina dopo. Il Comitato toscano di liberazione lo proclama «Eroe nazionale». Un cippo lo ricorda a Casa Biondo, sopra Pian di Scò.`,
    [['formazione-brigata-lanciotto.html', 'Brigata «Lanciotto»'], ['guerra.html', 'Guerra e Resistenza'], ['dopo.html', 'Il dopoguerra'], ['https://memoria.provincia.arezzo.it/biografie/barducci_aligi.html" rel="noopener', 'scheda della Provincia di Arezzo']]),
  p('angiolo-gracci', 'Angiolo Gracci «Gracco»', 'Livorno · comandante, medaglia d\'argento',
    `Sottotenente della Guardia di Finanza, arriva sui Monti del Chianti all'inizio di giugno 1944 come capo di stato maggiore della Brigata «Vittorio Sinigaglia» e ne prende il comando ai primi di luglio, dopo le perdite di Pian d'Albero. Commissario politico è Sirio Ungherelli «Gianni». Ferito in combattimento, nel 1945 pubblica «Brigata Sinigaglia» (Roma, Ministero dell'Italia occupata), uno dei primi libri sulla Resistenza. Il suo archivio, all'Istituto storico della Resistenza in Toscana, conserva 46 fotografie scattate sul Monte Scalari.`,
    [['formazione-brigata-vittorio-sinigaglia.html', 'Brigata «Sinigaglia»'], ['strage-pian-dalbero.html', 'Pian d\'Albero']]),
  p('guelfo-billi-libero-santoni', 'Guelfo Billi e Libero Santoni', 'Cavriglia · comandante e commissario',
    `Guidano la formazione «Chiatti», 5ª compagnia della Sinigaglia, nei boschi di Cavriglia sopra Secciano. Il 10 giugno 1944 la formazione distrugge un'autocolonna tedesca a Badia a Coltibuono. Santoni, nato a Castelnuovo dei Sabbioni nel 1915 in una famiglia di minatori e minatore anche lui, nel ventennio era stato delegato nella commissione operaia della miniera. Secondo la scheda della Provincia di Arezzo il 15 luglio 1943 è alla testa del sindacato dei minatori appena ricostituito. Dopo l'8 settembre organizza uno sciopero generale di 5.000 minatori. Dopo la Resistenza combatte sul Senio come volontario dell'esercito italiano a fianco degli Alleati. Nel dopoguerra torna a guidare il sindacato dei minatori del Valdarno, nel 1946 è eletto consigliere comunale a Cavriglia, nel 1948 è segretario della Camera del Lavoro di Arezzo e nel 1949 entra nella segreteria del sindacato nazionale dei minatori. Consigliere provinciale del PCI ad Arezzo dal 1970, rieletto nel 1975, è assessore alla sanità, all'assistenza e ai lavori pubblici. Nel 1986 ha raccontato quei mesi in «Dal buio della miniera alla luce della libertà».`,
    [['formazione-formazione-chiatti.html', 'Formazione «Chiatti»'], ['stranieri.html', 'Stranieri nella Resistenza'], ['https://memoria.provincia.arezzo.it/biografie.html" rel="noopener', 'biografie della Provincia di Arezzo']]),
  p('rodolfo-chiosi', 'Rodolfo Chiosi «Foscolo»', 'San Giovanni Valdarno, 1906–1993 · comandante',
    `Capitano di fanteria, è fatto prigioniero dai tedeschi a Piacenza il 9 settembre 1943, fugge il 24 e sale sul Pratomagno a organizzare le bande. Fonda la Brigata «Mameli», repubblicana e cattolica, che arriva a contare fra 117 e 240 uomini secondo le fonti e governa Loro Ciuffenna prima dell'arrivo degli Alleati. Il suo nome è su una targhetta del monumento ai caduti della Resistenza di San Giovanni. Nel 2025 è stato proposto di intitolargli un luogo della città.`,
    [['formazione-brigata-mameli.html', 'Brigata «Mameli»'], ['comune-loro-ciuffenna.html', 'Loro Ciuffenna']]),
  p('raul-ballocci', 'Raul Ballocci', 'Pratomagno aretino · comandante',
    `Comanda il Raggruppamento patrioti «Monte Amiata». Dal 21 al 30 giugno 1944 la sua banda, nella caserma dei carabinieri di San Giustino, attacca le colonne tedesche. L'11 luglio combatte a Pratovalle e all'Anciolina.`,
    [['formazione-raggruppamento-monte-amiata.html', 'Raggruppamento «Monte Amiata»'], ['strage-san-giustino-ponte-orenaccio.html', 'San Giustino e Ponte Orenaccio']]),
  p('edoardo-succhielli', 'Edoardo Succhielli', 'Civitella e Val d\'Ambra · comandante',
    `Guida la banda «Renzino» sulle colline di Civitella, al confine sud della valle, poi entrata nel Raggruppamento «Monte Amiata». Il 18 giugno 1944 la banda si scontra con i tedeschi al dopolavoro di Civitella e il 23 giugno combatte a Montaltuzzo. La sua staffetta era Modesta Rossi.`,
    [['formazione-banda-renzino.html', 'Banda «Renzino»'], ['strage-san-pancrazio.html', 'San Pancrazio']]),
  p('giuseppe-politi', 'Giuseppe Politi «Braccioforte»', 'Vallombrosa · comandante',
    `Comanda la formazione «Perseo» sul Pratomagno fiorentino. Il 24 agosto 1944 combatte i tedeschi a Vallombrosa, dove aveva sede il comando del LXXVI Corpo corazzato tedesco.`,
    [['formazione-formazione-perseo.html', 'Formazione «Perseo»'], ['comune-reggello.html', 'Reggello']]),
  p('gino-volpi', 'Gino Volpi', 'Monte Secchieta · sottotenente',
    `Il 16 aprile 1944 un battaglione della GNR, con alcuni tedeschi, attacca il suo rifugio sul Secchieta: sette partigiani muoiono sul posto, due sono fucilati a Firenze, gli altri deportati, e ne tornano tre. Fra i nomi del cippo del Secchieta non sappiamo ancora quali siano i sette caduti.`,
    [['partigiani.html', 'Partigiani'], ['ricercatori.html', 'Cosa manca']])
]), 'comandanti') +
sec('Le medaglie d\'oro', lista([
  p('nicolaj-bujanov', 'Nicolaj Bujanov', 'Mohyliv-Podil\'s\'kyj (Ucraina), 1925–1944 · partigiano',
    `Deportato come lavoratore forzato, lavora per l'organizzazione Todt alla stazione di San Giovanni. La notte del 14 giugno 1944 i partigiani lo fanno fuggire e lo portano nella formazione «Chiatti». L'8 luglio, a Secciano, mentre si portano via i superstiti delle stragi del 4 luglio, prende da solo una postazione più avanti di quella assegnata e la tiene finché ha munizioni. Ha 19 anni. La medaglia d'oro è del 1985, il cippo nel parco di Cavriglia del 1978.`,
    [['stranieri.html', 'Stranieri nella Resistenza'], ['formazione-formazione-chiatti.html', 'Formazione «Chiatti»'], ['strage-cavriglia.html', 'La strage di Cavriglia']]),
  p('modesta-rossi', 'Modesta Rossi', 'San Martino d\'Ambra (Bucine), 1914–1944 · staffetta',
    `Sarta, staffetta della banda «Renzino». Arrestata dai tedeschi, secondo la motivazione della medaglia resiste alle torture senza dire una parola. È uccisa a Solaia il 29 giugno 1944 insieme al figlio Gloriano, di tredici mesi. Le sono intitolate una scuola materna e un'aula dell'università ad Arezzo, e nel 2004 la Casa del Vento le ha dedicato una canzone.`,
    [['donne.html', 'Le donne'], ['formazione-banda-renzino.html', 'Banda «Renzino»'], ['giovani.html', 'I più giovani']]),
  p('lanciotto-ballerini', 'Lanciotto Ballerini', 'Campi Bisenzio, 1911–1944 · sergente maggiore, medaglia d\'oro',
    `Comanda il gruppo garibaldino «Lupi Neri» e cade il 3 gennaio 1944 a Valibona, sui Monti della Calvana, quando i suoi 17 partigiani sono attaccati da 150-200 fascisti secondo la scheda della Provincia di Arezzo. Alcuni sopravvissuti formano la brigata che porta il suo nome, comandata all'inizio dal fratello Renzo: sul Pratomagno combatterà a Cetica e poi entrerà a Firenze.`,
    [['formazione-brigata-lanciotto.html', 'Brigata «Lanciotto»']]),
  p('terzilio-cardinali', 'Terzilio Cardinali', 'Terranuova · fornaio, partigiano in Albania',
    `Nato il 25 luglio 1913 e cresciuto in una famiglia antifascista, da ragazzo si scontra con le squadre fasciste. L'8 settembre 1943 è sergente in un reparto della divisione «Arezzo» in Albania. Il 9 settembre, sulle rive dell'Erzen, Mehmet Shehu chiede a nome del Fronte di liberazione albanese ai soldati italiani di combattere con i partigiani: Cardinali si presenta con 170 uomini e nasce il battaglione «Antonio Gramsci», di cui diventa comandante, inquadrato nell'esercito di liberazione albanese. Nella difesa di Berat il battaglione resiste cinque ore a un attacco tedesco e ne esce con 48 superstiti, mentre i prigionieri italiani vengono fucilati. Ricostituito, combatte ancora sotto il suo comando. L'8 luglio 1944, vicino al villaggio di Strelsa, per rompere l'accerchiamento di una divisione partigiana riporta all'attacco i superstiti su una quota contesa e cade mentre la conquista. Al comando gli succede Giuseppe Monti, e nel febbraio 1945 il battaglione diventa brigata. Il governo albanese gli conferisce la medaglia d'oro. La scheda della Provincia di Arezzo scrive che in Italia ebbe la medaglia d'argento, mentre il sito del Quirinale lo elenca fra le medaglie d'oro al valor militare. Lo ricordano il sacrario di San Giovanni, una via a Roma e strade in Albania.`,
    [['dopo.html', 'Il dopoguerra'], ['cosa-resta.html', 'Cosa resta'], ['https://memoria.provincia.arezzo.it/biografie.html" rel="noopener', 'biografie della Provincia di Arezzo'], ['https://www.quirinale.it/onorificenze/insigniti/13985" rel="noopener', 'Quirinale']]),
  p('eugenio-calo', 'Eugenio Calò', 'Pisa · vicecomandante partigiano',
    `Caporal maggiore, organizza uno dei battaglioni della brigata «Pio Borri», che altre schede chiamano divisione, e ne è vicecomandante. È catturato e ucciso a San Polo, presso Arezzo, il 14 luglio 1944. La moglie e i figli, sfollati a Cascia di Reggello, erano stati deportati e morirono ad Auschwitz.`,
    [['deportati.html', 'Deportati'], ['dopo.html', 'Il dopoguerra']])
]), 'medaglie') +
sec('I parroci uccisi', lista([
  p('ferrante-bagiardi', 'Don Ferrante Bagiardi', 'San Giovanni Valdarno, 1896–1944 · parroco di Castelnuovo dei Sabbioni',
    `Il 4 luglio 1944 chiede di dare la comunione agli uomini messi contro il muro della chiesa, si offre al loro posto ed è ucciso con loro, insieme al seminarista Ivo Cristofani, di 16 anni. Medaglia d'argento nel 1990.`,
    [['preti.html', 'I preti nella guerra'], ['strage-cavriglia.html', 'La strage di Cavriglia']]),
  p('dante-ricci', 'Don Dante Ricci', 'Parroco di Faeto e Pratovalle',
    `Ha 60 anni quando è ucciso nel rastrellamento dell'11 luglio 1944 a Loro Ciuffenna, secondo l'Atlante a Faeto: le fonti non concordano sul luogo. Dal 2022 lo spazio davanti alla chiesa di Pratovalle porta il suo nome.`,
    [['preti.html', 'I preti nella guerra'], ['strage-loro-ciuffenna-luglio-1944.html', 'Loro Ciuffenna, luglio 1944']]),
  p('bianco-cotoneschi', 'Don Bianco Cotoneschi', 'Parroco di Pulicciano',
    `Ha 29 anni. Il 1° agosto 1944 le SS lo uccidono a Pulicciano, nel comune di Castelfranco, con l'accusa di aiutare la Resistenza. Un cippo lo ricorda insieme al suo sacrestano.`,
    [['preti.html', 'I preti nella guerra'], ['percorsi.html', 'Percorsi']])
]), 'parroci') +
sec('Dopo la Liberazione', `<p>Nelle elezioni comunali della primavera del 1946 la valle sceglie i suoi primi sindaci: Priamo Bigiandi a Cavriglia, il socialista Guido Vestri a Montevarchi, ricordato come «sindaco della ricostruzione e della riconciliazione», Rolando Gragnoli a San Giovanni, Bruno Morbidelli a Terranuova. Gli altri sindaci e i commissari dei mesi della Liberazione sono nella pagina ${vedi('dopo.html', 'Il dopoguerra')}.</p>` + lista([
  p('ezio-beccastrini', 'Ezio Beccastrini', 'Cavriglia, 1918 · operaio, sindacalista, deputato',
    `Segretario della CGIL di Arezzo dal 1956 al 1960, è eletto deputato per il PCI nel 1958 e nel 1963: in Parlamento la miniera ha un deputato che la conosce dall'interno. Il 9 novembre 1963, un mese dopo il Vajont, accompagna in prefettura ad Arezzo gli abitanti di Castelnuovo dei Sabbioni, che temono per il paese scavato dalla miniera.`,
    [['dopo.html', 'Il dopoguerra'], ['comune-cavriglia.html', 'Cavriglia']]),
  p('alessio-pasquini', 'Alessio Pasquini', 'Meleto (Cavriglia), 1930 · Arezzo, 2011 · sindacalista, deputato e senatore',
    `Il 4 luglio 1944, a 14 anni, lascia Meleto con il padre un'ora prima dell'arrivo dei tedeschi e scampa così all'eccidio. La famiglia va a vivere al Porcellino, frazione di San Giovanni. Dal 1947 è nella segreteria del sindacato dei minatori di Castelnuovo dei Sabbioni, dove si forma accanto a Libero Santoni, Ezio Beccastrini e Priamo Bigiandi. Dirigente del PCI aretino e poi toscano, è deputato dal 1979 al 1983 e senatore, eletto nel collegio di Montevarchi, dal 1983 al 1987.`,
    [['strage-cavriglia.html', 'La strage di Cavriglia'], ['dopo.html', 'Il dopoguerra'], ['https://it.wikipedia.org/wiki/Alessio_Pasquini" rel="noopener', 'voce di Wikipedia']])
]), 'dopo') +
sec('Per continuare', cards([['persone.html', 'Memoria', 'Persone', 'Perseguitati, volontari di Spagna, partigiani caduti.'], ['partigiani.html', 'Storia', 'Partigiani', 'Le formazioni della valle a confronto.'], ['donne.html', 'Storia', 'Le donne', 'Staffette, testimoni, le prime elette.']]));

  out['protagonisti.html'] = page({ file: 'protagonisti.html', alt: 'en-protagonisti.html', title: 'Protagonisti: le figure principali dell\'antifascismo nel Valdarno',
    desc: 'Sassi, Bigiandi, «Potente», Gracci, Chiosi, Bujanov, Modesta Rossi, don Bagiardi: i protagonisti della valle, dalle lotte dei minatori alla Liberazione.',
    crumbs: [], k: 'Memoria · Protagonisti', h1: 'Protagonisti',
    lead: 'Chi guidò i minatori, chi comandò le formazioni partigiane, chi morì nel 1944, chi ricostruì.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['protagonisti', 'Protagonisti', testo(body).slice(0, 6000)]);
};

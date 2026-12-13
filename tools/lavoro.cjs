// Pagina generata: lavoro.html, un percorso di lettura sul lavoro e le lotte nel Valdarno dal 1920 al 1960.
// Non aggiunge fatti nuovi: riassume le schede già presenti nelle altre pagine e rimanda a ciascuna, dove ci sono le fonti.
module.exports = function lavoro(X) {
  const { page, sec, out, sidx, testo, cards } = X;
  const tappa = (anno, titolo, html, href) => `<div class="card"><h3>${anno}: ${titolo}</h3>${html}<p><a href="${href}">Leggi la scheda completa →</a></p></div>`;

  const body =
`<p>Nel Valdarno la storia dell'antifascismo è anche una storia di lavoro: le gallerie di lignite di Castelnuovo, la Ferriera di San Giovanni, i cappellifici di Montevarchi, le vetrerie, i poderi a mezzadria. Questo percorso mette in fila, in ordine di tempo, le schede del sito che ne parlano, dall'occupazione delle miniere del 1920 alla crisi degli anni Cinquanta. Ogni tappa riassume una scheda e rimanda a quella completa, dove ci sono le fonti.</p>
` +
sec('Prima del fascismo e contro il fascismo', `<div class="cards">` +
tappa('Settembre 1920', 'le miniere ai minatori', `<p>Durante l'occupazione delle fabbriche la bandiera rossa sventola sulle ciminiere della Ferriera. A Castelnuovo i minatori gestiscono da soli la produzione per 26 giorni.</p>`, 'ventennio.html#lav-1920') +
tappa('23 marzo 1921', 'l\'insurrezione', `<p>Nel giorno di paga la società mineraria ha programmato 430 licenziamenti. Il passaggio di un camion di squadristi fa scoppiare la rivolta a San Giovanni e a Castelnuovo, dove viene ucciso un ingegnere.</p>`, 'ventennio.html#lav-1921') +
tappa('1921-1923', 'la rappresaglia e il processo', `<p>Le squadre fasciste bruciano la Cooperativa dei minatori e la Camera del lavoro. Alla riapertura la società riprende 1.800 operai su quasi 4.000. Nel 1923 la Corte d'Assise di Arezzo condanna 55 imputati.</p>`, 'ventennio.html#lav-processo') +
tappa('1921', 'le mogli dei minatori', `<p>Fra gli arrestati ci sono anche alcune mogli di minatori. Una sarta, che aveva cucito la bandiera rossa, viene portata in carcere sul camion del bestiame.</p>`, 'donne.html#lav-mogli') +
tappa('1921-1922', 'la tessera del sindacato fascista', `<p>All'uscita della Ferriera si picchia chi rifiuta la tessera. Nell'agosto 1922 viene annunciata l'adesione di 3.500 minatori ai sindacati fascisti.</p>`, 'ventennio.html#lav-sindacato') +
tappa('Negli anni del regime', 'cinque operaie senza tessera', `<p>In una fabbrica di cappelli di Montevarchi cinque operaie rifiutano di iscriversi al partito fascista e vengono licenziate.</p>`, 'donne.html#lav-tessera') +
`</div>`, 'regime') +
sec('La guerra', `<div class="cards">` +
tappa('1940-1944', 'lavorare in guerra', `<p>Con gli uomini al fronte le donne lavorano i campi, e una vedova ottiene il posto del marito in galleria. Il 4 luglio 1944, il giorno della strage, alcuni minatori nascondono motori e trasformatori perché i tedeschi non li facciano saltare.</p>`, 'vita-quotidiana.html#s-lavoro') +
tappa('1944-1945', 'prezzi e salari', `<p>Dopo il passaggio del fronte i prezzi esplodono. Il 30 novembre 1944 una sessantina di donne protesta davanti al Comune di Figline perché mancano sale, olio e patate.</p>`, 'vita-quotidiana.html#s-prezzi') +
`</div>`, 'guerra') +
sec('Ricostruire', `<div class="cards">` +
tappa('1944-1946', 'la Ferriera', `<p>Alla liberazione la Ferriera è quasi distrutta. Metà dei primi assunti sono ex partigiani e reduci. Nel 1945 un'inchiesta del CLN porta al licenziamento di 76 operai compromessi con il regime.</p>`, 'dopo.html#lav-ferriera') +
tappa('1946-1951', 'i mezzadri', `<p>Nelle campagne la lotta è per la mezzadria: il lodo De Gasperi, lo «sciopero alla rovescia» alla fattoria di Rendola, le venti donne processate e prosciolte nel 1951.</p>`, 'dopo.html#lav-mezzadri') +
tappa('1947-1950', 'la lunga lotta delle miniere', `<p>La società mineraria licenzia centinaia di minatori. Dal maggio 1949 i minatori mandano avanti la miniera da soli, e i mezzadri portano la lignite alla stazione con 130 carri tirati dai buoi.</p>`, 'dopo.html#lav-miniere') +
tappa('1° marzo 1950', 'le donne in corteo', `<p>Le famiglie dei minatori sfilano da Cavriglia a San Giovanni e restano in paese una cinquantina di giorni, con una scuola popolare e tre mense.</p>`, 'donne.html#lav-corteo') +
`</div>`, 'ricostruire') +
sec('Gli anni Cinquanta', `<div class="cards">` +
tappa('1944-1955', 'le cappellaie e il mercurio', `<p>Nei cappellifici di Montevarchi lavorano soprattutto donne, a mani nude nell'acqua bollente col mercurio. Le più anziane hanno «il tremore».</p>`, 'donne.html#lav-cappellaie') +
tappa('Dal 1950', 'in fabbrica a Figline', `<p>Un'operaia entra nel consiglio di fabbrica, controlla le buste paga e va dal padrone a difendere le compagne.</p>`, 'donne.html#lav-fabbrica') +
tappa('1952-1960', 'vetrerie e crisi', `<p>Una vetreria di San Giovanni riapre solo con gli iscritti a CISL e UIL, e il caso arriva alla Camera. Alla fine del decennio la crisi tocca l'Ilva, i cappellifici, le vetrerie e l'Azoto di Figline.</p>`, 'dopo.html#lav-vetrerie') +
tappa('1955-1994', 'la fine delle gallerie', `<p>Con lo scavo a cielo aperto e la centrale di Santa Barbara i minatori passano da migliaia a qualche centinaio. I borghi vengono sgomberati e l'estrazione finisce nel 1994.</p>`, 'dopo.html#lav-miniere') +
`</div>`, 'cinquanta') +
sec('Per continuare', cards([['ventennio.html', 'Storia', 'Il Ventennio', 'Lo squadrismo, i perseguitati, il Casellario politico.'], ['donne.html', 'Storia', 'Le donne', 'Antifasciste, partigiane, testimoni, operaie.'], ['dopo.html', 'Storia', 'Il dopoguerra', 'I CLN, la ricostruzione, le miniere, la memoria.']]));

  out['lavoro.html'] = page({ file: 'lavoro.html', title: 'Il lavoro e le lotte nel Valdarno, 1920-1960',
    desc: 'Miniere di lignite, Ferriera, cappellifici, vetrerie e mezzadri: il lavoro e le lotte operaie nel Valdarno superiore dal 1920 al 1960, tappa per tappa.',
    crumbs: [['dopo.html', 'Il dopoguerra']], k: 'Storia · Percorso', h1: 'Il lavoro e le lotte, 1920-1960',
    lead: 'Dalle miniere occupate del 1920 alla fine delle gallerie: un percorso tra le schede del sito.', body });
  sidx.push(['lavoro', 'Il lavoro e le lotte, 1920-1960', testo(body).slice(0, 4000)]);
};

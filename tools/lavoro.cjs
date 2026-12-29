// Pagina generata: lavoro.html, un percorso di lettura sul lavoro e le lotte nel Valdarno dal 1920 al 1960.
// Non aggiunge fatti nuovi: riassume le schede già presenti nelle altre pagine e rimanda a ciascuna, dove ci sono le fonti.
module.exports = function lavoro(X) {
  const { page, sec, out, sidx, testo, cards } = X;
  const tappa = (anno, titolo, html, href) => `<div class="card"><h3>${anno}: ${titolo}</h3>${html}<p><a href="${href}">Leggi la scheda completa →</a></p></div>`;

  const body =
`<p>Nel Valdarno la storia dell'antifascismo è anche una storia di lavoro: le gallerie di lignite di Castelnuovo, la Ferriera di San Giovanni, i cappellifici di Montevarchi, le vetrerie, i poderi a mezzadria. Questo percorso mette in fila, in ordine di tempo, le schede del sito che ne parlano, dall'occupazione delle miniere del 1920 alla crisi degli anni Cinquanta. Ogni tappa riassume una scheda e rimanda a quella completa, dove ci sono le fonti.</p>
` +
sec('Prima del fascismo e contro il fascismo', `<div class="cards">` +
tappa('Settembre 1920', 'le miniere ai minatori', `<p>Durante l'occupazione delle fabbriche la bandiera rossa sventola sulle ciminiere della Ferriera. A Castelnuovo i minatori gestiscono da soli la produzione per 26 giorni.</p>`, 'ventennio-lotte.html#lav-1920') +
tappa('23 marzo 1921', 'l\'insurrezione', `<p>Nel giorno di paga la società mineraria ha programmato 430 licenziamenti. Il passaggio di un camion di squadristi fa scoppiare la rivolta a San Giovanni e a Castelnuovo, dove viene ucciso un ingegnere.</p>`, 'ventennio-lotte.html#lav-1921') +
tappa('1921-1923', 'la rappresaglia e il processo', `<p>Le squadre fasciste bruciano la Cooperativa dei minatori e la Camera del lavoro. Alla riapertura la società riprende 1.800 operai su quasi 4.000. Nel 1923 la Corte d'Assise di Arezzo condanna 55 imputati.</p>`, 'ventennio-lotte.html#lav-processo') +
tappa('1921', 'le mogli dei minatori', `<p>Fra gli arrestati ci sono anche alcune mogli di minatori. Una sarta, che aveva cucito la bandiera rossa, viene portata in carcere sul camion del bestiame.</p>`, 'donne.html#lav-mogli') +
tappa('1921-1922', 'la tessera del sindacato fascista', `<p>All'uscita della Ferriera si picchia chi rifiuta la tessera. Nell'agosto 1922 viene annunciata l'adesione di 3.500 minatori ai sindacati fascisti.</p>`, 'ventennio-regime.html#lav-sindacato') +
tappa('1924-1941', 'le miniere negli anni del regime', `<p>Nel 1924 i minatori scioperano guidati dalle Corporazioni fasciste. Nel 1939 un'esplosione alla Carpineta uccide quattro minatori. Con l'autarchia arrivano in miniera Muti, nel 1940, e Mussolini, nel 1941.</p>`, 'ventennio-lavoro.html#lav-miniere-regime') +
tappa('Negli anni del regime', 'cinque operaie senza tessera', `<div class="fotos n1"><figure><img src="img/cappellificio-la-familiare-montevarchi.jpg" alt="Il cappellificio La Familiare di Montevarchi visto dall'alto, con i capannoni a shed e la ciminiera" width="960" height="621" loading="lazy" decoding="async"><figcaption class="cap">Il cappellificio La Familiare di Montevarchi in una cartolina dei primi decenni del Novecento. Foto: famiglia Vestri, fotografi a Montevarchi, <a href="https://commons.wikimedia.org/wiki/File:FamiliarefactoryMontevarchi.jpg" rel="noopener">pubblico dominio, via Wikimedia Commons</a>.</figcaption></figure></div><p>In una fabbrica di cappelli di Montevarchi cinque operaie rifiutano di iscriversi al partito fascista e vengono licenziate. In seguito saranno riassunte.</p>`, 'donne.html#lav-tessera') +
`</div>`, 'regime') +
sec('La guerra', `<div class="cards">` +
tappa('1940-1944', 'lavorare in guerra', `<p>Con gli uomini al fronte le donne lavorano i campi, e una vedova ottiene il posto del marito in galleria. Il 4 luglio 1944, il giorno della strage, alcuni minatori nascondono motori e trasformatori perché i tedeschi non li facciano saltare.</p>`, 'vita-quotidiana.html#s-lavoro') +
tappa('1944-1945', 'prezzi e salari', `<p>Dopo il passaggio del fronte i prezzi esplodono. Il 30 novembre 1944 una sessantina di donne protesta davanti al Comune di Figline perché mancano sale, olio e patate.</p>`, 'vita-quotidiana.html#s-prezzi') +
`</div>`, 'guerra') +
sec('Ricostruire', `<div class="cards">` +
tappa('1944-1946', 'la Ferriera', `<p>Alla liberazione la Ferriera è quasi distrutta. Metà dei primi assunti sono ex partigiani e reduci. Nel 1945 un'inchiesta del CLN porta al licenziamento di 76 operai compromessi con il regime.</p>`, 'dopo-lavoro.html#lav-ferriera') +
tappa('1946-1951', 'i mezzadri', `<p>Nelle campagne la lotta è per la mezzadria: il lodo De Gasperi, lo «sciopero alla rovescia» alla fattoria di Rendola, le venti donne processate e prosciolte nel 1951.</p>`, 'dopo-lavoro.html#lav-mezzadri') +
tappa('1947-1950', 'la lunga lotta delle miniere', `<p>La società mineraria licenzia centinaia di minatori. Dal maggio 1949 i minatori mandano avanti la miniera da soli, e i mezzadri portano la lignite alla stazione con 130 carri tirati dai buoi.</p>`, 'dopo-lavoro.html#miniere') +
tappa('1° marzo 1950', 'le donne in corteo', `<p>Le famiglie dei minatori sfilano da Cavriglia a San Giovanni e restano in paese una cinquantina di giorni, con una scuola popolare e tre mense.</p>`, 'donne.html#lav-corteo') +
`</div>`, 'ricostruire') +
sec('Gli anni Cinquanta', `<div class="fotos n1"><figure><img src="img/miniere-lignite-italia-1954-cia.jpg" alt="Le principali miniere di carbone e lignite d'Italia nel 1954 secondo una carta americana: quelle del Valdarno sono la Rupinata e il Borro (Figline), Le Carpinete, il gruppo di Castelnuovo e Poggio Avane" width="1600" height="425" loading="lazy" decoding="async"><figcaption class="cap">Le principali miniere di carbone e lignite d'Italia nel 1954 secondo una carta americana: quelle del Valdarno sono la Rupinata e il Borro (Figline), Le Carpinete, il gruppo di Castelnuovo e Poggio Avane. Fonte: Central Intelligence Agency, maggio 1956, pubblico dominio, National Archives, <a href="https://catalog.archives.gov/id/502871157" rel="noopener">naId 502871157</a>.</figcaption></figure></div><div class="cards">` +
tappa('1944-1955', 'le cappellaie e il mercurio', `<p>Nei cappellifici di Montevarchi lavorano soprattutto donne, a mani nude nell'acqua bollente col mercurio. Le più anziane hanno «il tremore».</p>`, 'donne.html#lav-cappellaie') +
tappa('Dal 1950', 'in fabbrica a Figline', `<p>Un'operaia entra nel consiglio di fabbrica, controlla le buste paga e va dal padrone a difendere le compagne.</p>`, 'donne.html#lav-fabbrica') +
tappa('1951-1960', 'vetrerie e crisi', `<figure class="illu"><img src="img/illustrazioni/vetreria.svg" width="600" height="400" loading="lazy" decoding="async" alt="Illustrazione: il forno di una vetreria con la bocca accesa, una canna da soffio e fiaschi e bottiglie"><figcaption class="cap">Illustrazione, non è una foto d'epoca.</figcaption></figure><p>Nel 1951-52 la vetreria Taddei di San Giovanni, già colpita dai bombardamenti del 1944, chiude dopo l'annuncio di 400 licenziamenti. Riapre solo con gli iscritti a CISL e UIL, e il caso arriva alla Camera. Alla fine del decennio la crisi tocca l'Ilva, i cappellifici, le vetrerie e l'Azoto di Figline.</p>`, 'dopo-lavoro.html#lav-vetrerie') +
tappa('1955-1994', 'la fine delle gallerie', `<p>Con lo scavo a cielo aperto e la centrale di Santa Barbara i minatori passano da migliaia a qualche centinaio. I borghi vengono sgomberati e l'estrazione finisce nel 1994.</p>`, 'dopo-lavoro.html#miniere') +
`</div>`, 'cinquanta') +
sec('Per continuare', cards([['ventennio.html', 'Storia', 'Il Ventennio', 'Lo squadrismo, i perseguitati, il Casellario politico.'], ['donne.html', 'Storia', 'Le donne', 'Antifasciste, partigiane, testimoni, operaie.'], ['dopo.html', 'Storia', 'Il dopoguerra', 'I CLN, la ricostruzione, le miniere, la memoria.']]));

  out['lavoro.html'] = page({ file: 'lavoro.html', alt: 'en-lavoro.html', title: 'Il lavoro e le lotte nel Valdarno, 1920-1960',
    desc: 'Miniere di lignite, Ferriera, cappellifici, vetrerie e mezzadri: il lavoro e le lotte operaie nel Valdarno superiore dal 1920 al 1960, tappa per tappa.',
    crumbs: [['dopo.html', 'Il dopoguerra']], k: 'Storia · Percorso', h1: 'Il lavoro e le lotte, 1920-1960',
    lead: 'Dalle miniere occupate del 1920 alla fine delle gallerie: un percorso tra le schede del sito.', body });
  sidx.push(['lavoro', 'Il lavoro e le lotte, 1920-1960', testo(body).slice(0, 4000)]);
  /* --- English version: en-lavoro.html --- */
  {
    const stop = (anno, titolo, html, href) => `<div class="card"><h3>${anno}: ${titolo}</h3>${html}<p><a href="${href}"${href.startsWith('en-') ? '' : ' hreflang="it"'}>${href.startsWith('en-') ? 'Read more →' : 'Read more (in Italian) →'}</a></p></div>`;
    const b =
`<p>In the Valdarno the story of antifascism is also a story of work: the lignite galleries of Castelnuovo, the San Giovanni ironworks, the hat factories of Montevarchi, the glassworks, the sharecroppers' farms. This route puts in date order the parts of the site that tell it, from the occupation of the mines in 1920 to the crisis of the 1950s. Each stop sums up a longer text and links to it; the sources are there. This is the English version of the <a href="lavoro.html" hreflang="it">Italian page</a>, and some of the longer texts exist only in Italian.</p>
` +
sec('Before and against Fascism', `<div class="cards">` +
stop('September 1920', 'the mines to the miners', `<p>During the occupation of the factories the red flag flew over the chimneys of the ironworks. At Castelnuovo the miners ran production themselves for 26 days.</p>`, 'ventennio-lotte.html#lav-1920') +
stop('23 March 1921', 'the uprising', `<p>The mining company had planned 430 dismissals for pay day. A lorry of Fascist squads driving through set off a revolt at San Giovanni and at Castelnuovo, where an engineer was killed.</p>`, 'ventennio-lotte.html#lav-1921') +
stop('1921–1923', 'reprisals and the trial', `<p>The Fascist squads burned the miners' cooperative and the Labour Chamber. When the mines reopened the company took back 1,800 of almost 4,000 workers. In 1923 the Assize Court of Arezzo convicted 55 defendants.</p>`, 'ventennio-lotte.html#lav-processo') +
stop('1921', 'the miners\' wives', `<p>Some miners' wives were among those arrested. A dressmaker who had sewn the red flag was taken to prison in a cattle lorry.</p>`, 'donne.html#lav-mogli') +
stop('1921–1922', 'the Fascist union card', `<p>At the ironworks gate men who refused the card were beaten. In August 1922 the Fascist unions announced that 3,500 miners had joined them.</p>`, 'ventennio-regime.html#lav-sindacato') +
stop('Under the regime', 'five women without a card', `<p>In a Montevarchi hat factory five women workers refused to join the Fascist party and were dismissed. They were later taken back.</p>`, 'en-donne.html#s-after') +
stop('1924–1941', 'the mines under the regime', `<p>In 1924 the miners went on strike, led by the Fascist corporations. In 1939 an explosion at La Carpineta killed four miners. With autarky came visits to the mines by Muti, in 1940, and Mussolini, in 1941.</p>`, 'ventennio-lavoro.html#lav-miniere-regime') +
`</div>`, 'regime') +
sec('The war', `<div class="cards">` +
stop('1940–1944', 'working in wartime', `<p>With the men at the front, women worked the fields, and a widow got her husband's job in the mine. On 4 July 1944, the day of the massacre, some miners hid engines and transformers so that the Germans could not blow them up.</p>`, 'vita-quotidiana.html#s-lavoro') +
stop('1944–1945', 'prices and wages', `<p>After the front passed, prices soared. On 30 November 1944 about sixty women protested outside Figline town hall because there was no salt, oil or potatoes.</p>`, 'vita-quotidiana.html#s-prezzi') +
`</div>`, 'war') +
sec('Rebuilding', `<div class="cards">` +
stop('1944–1946', 'the ironworks', `<p>At the liberation the ironworks was almost destroyed. Half of the first workers hired were former partisans and veterans. In 1945 a CLN inquiry led to the dismissal of 76 workers compromised with the regime.</p>`, 'en-dopo.html#s-work') +
stop('1946–1951', 'the sharecroppers', `<p>In the countryside the fight was over sharecropping: the De Gasperi award, the «strike in reverse» at the Rendola estate, and twenty women tried and cleared in 1951.</p>`, 'en-dopo.html#s-work') +
stop('1947–1950', 'the long struggle of the mines', `<p>The mining company dismissed hundreds of miners. From May 1949 the miners ran the mine themselves, and the sharecroppers carried the lignite to the station on 130 ox carts.</p>`, 'en-dopo.html#s-miners') +
stop('1 March 1950', 'the women\'s march', `<p>The miners' families marched from Cavriglia to San Giovanni and stayed there for about fifty days, with a people's school and three canteens.</p>`, 'en-donne.html#s-after') +
`</div>`, 'rebuilding') +
sec('The 1950s', `<div class="cards">` +
stop('1944–1955', 'the hat makers and mercury', `<p>Most workers in the Montevarchi hat factories were women, handling felt with bare hands in boiling water and mercury. The older ones had «the tremor».</p>`, 'en-donne.html#s-after') +
stop('From 1950', 'in a Figline factory', `<p>A woman worker joined the factory council, checked the pay packets and went to the owner to stand up for her workmates.</p>`, 'en-donne.html#s-after') +
stop('1951–1960', 'glassworks and crisis', `<p>A San Giovanni glassworks reopened only with members of the CISL and UIL unions, and the case reached Parliament. By the end of the decade the crisis had hit the ironworks, the hat factories, the glassworks and the Figline nitrogen plant.</p>`, 'en-dopo.html#s-work') +
stop('1955–1994', 'the end of the galleries', `<p>With open-cast digging and the Santa Barbara power station, the miners went from thousands to a few hundred. The villages were cleared, and extraction ended in 1994.</p>`, 'en-dopo.html#s-miners') +
`</div>`, 'fifties');
    const body = b + sec('Read more', cards([['lavoro.html', 'Italiano', 'Il lavoro e le lotte', 'The Italian page.'], ['en-dopo.html', 'English', 'After the war', 'Reconstruction, the 1946 vote, the mines and the memory of the massacres.'], ['en-donne.html', 'English', 'Women', 'Couriers, witnesses, victims and the first vote of 1946.'], ['en.html', 'English', 'English summary', 'Antifascism and the Resistance in the Upper Valdarno, 1919–1946.']]), 'more');
    out['en-lavoro.html'] = page({ file: 'en-lavoro.html', alt: 'lavoro.html', lang: 'en', crumbs: [['en-dopo.html', 'After the war']], title: 'Work and labour struggles in the Valdarno, 1920–1960',
      desc: 'Lignite mines, ironworks, hat factories, glassworks and sharecroppers: work and labour struggles in the Upper Valdarno from 1920 to 1960, step by step.',
      k: 'Stories · Route', h1: 'Work and struggle, 1920–1960',
      lead: 'From the occupied mines of 1920 to the end of the galleries: a route through the pages of this site.', body });
    sidx.push(['en-lavoro', 'Work and struggle, 1920–1960', testo(b).slice(0, 3000)]);
  }
};

const dataFig = (d, en) => { const m = d.match(/^([\d–-]+) (\S+) 1944$/);
  return m ? [m[1], `${m[2]} 1944`] : [d.replace(/ 1944$/, ''), '1944']; };
const libFig = d => { let m = d.match(/^(\d+)(?: o (\d+))? (\w+) 1944/);
  if (m) return [m[2] ? `${m[1]}/${m[2]}` : m[1], m[2] ? `liberazione, ${m[1]} o ${m[2]} ${m[3]} 1944 (data incerta)` : `liberazione, ${m[3]} 1944`];
  m = d.match(/^(\d+) (\w+) – (\d+) (\w+) 1944/);
  if (m) return [m[1], `liberazione, dal ${m[1]} ${m[2]} al ${m[3]} ${m[4]} 1944`];
  return [d.replace(/ 1944.*$/, ''), 'liberazione, 1944']; };
// Genera le pagine delle stragi, dei Comuni, delle formazioni e delle persone
// a partire dai dati di site.js, poi aggiorna sitemap.xml e search-index.js.
// Uso, dalla cartella del sito:  node tools/genera.cjs
// Le pagine generate si riconoscono dal commento <!-- generata da tools/genera.cjs -->:
// non modificarle a mano, cambia i dati in site.js o la configurazione qui sotto.
const fs = require('fs'), path = require('path');
const D = require('./dati.cjs')();
const EN = require('./en.cjs');
const ROOT = path.resolve(__dirname, '..');
require('./mappa-profughi.cjs')(ROOT);
const B = 'https://valdarnoantifascista.it/';
const SITE = 'Valdarno antifascista';
const MARK = '<!-- generata da tools/genera.cjs -->';
const OGGI = new Date().toISOString().slice(0, 10);

const VER = f => require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// prima frase e link alla scheda completa in persone.html, per non ripetere le biografie in più pagine
const brev = (t, n) => { const f = String(t || '').split(/(?<=[.!?»])\s+(?=[A-ZÀ-Ý«])/); return f.length > 1 ? `${esc(f[0])} <a href="persone.html#${slug(n)}">La scheda completa →</a>` : esc(t); };
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[«»"'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// vero se il testo contiene una delle parole, come parola intera
const has = (text, kws) => { const t = norm(text); return kws.some(k => new RegExp(`(^|[^a-z])${norm(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`).test(t)); };
const foto = fs.existsSync(path.join(ROOT, 'img/foto.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'img/foto.json'), 'utf8')) : {};

/* ---------- configurazione ---------- */
const EP_PAG = { "Pian d'Albero, Figline e Incisa": 'strage-pian-dalbero', 'San Pancrazio, Bucine': 'strage-san-pancrazio', 'San Giustino Valdarno, Loro Ciuffenna': 'strage-san-giustino-ponte-orenaccio', 'Ponte Orenaccio, Loro Ciuffenna': 'strage-san-giustino-ponte-orenaccio', 'Cavriglia (Castelnuovo, Meleto, Massa, San Martino)': 'strage-cavriglia', 'Bucine (7–11 luglio)': 'strage-bucine-luglio-1944', 'Le Màtole, Cavriglia': 'strage-le-matole', 'Loro Ciuffenna (11–12 luglio)': 'strage-loro-ciuffenna-luglio-1944', "Troghi, Rignano sull'Arno (villa Il Focardo)": 'strage-villa-il-focardo', 'Santa Lucia, San Giovanni Valdarno': 'strage-santa-lucia', 'Badia a Ruoti, Bucine': 'comune-bucine#g-badia-a-ruoti', 'Modine, Loro Ciuffenna': 'comune-loro-ciuffenna#g-modine', 'Casanova, Laterina': 'comune-laterina-pergine-valdarno#g-laterina', 'Pazienza, Laterina': 'comune-laterina-pergine-valdarno#g-laterina', 'Pian di Chiena, Laterina': 'comune-laterina-pergine-valdarno#g-laterina', 'Poggioli, Laterina': 'comune-laterina-pergine-valdarno#g-laterina' };
const EP_EN = [[/stessa vittima di/, 'same victim as'], [/stesse vittime di/, 'same victims as'], [/marcia dei prigionieri/, 'march of the prisoners'], [/\bgiugno\b/g, 'June'], [/\bluglio\b/g, 'July'], [/\bagosto\b/g, 'August']];
const epLuogoEn = l => EP_EN.reduce((t, [a, b]) => t.replace(a, b), l);
const epLuogo = (l, id, en) => { const pg = EP_PAG[l], at = id ? `https://www.straginazifasciste.it/?page_id=38&amp;id_strage=${esc(id)}` : ''; if (pg) return `<a href="${pg.includes('#') ? pg.replace('#', '.html#') : (en ? 'en-' : '') + pg + '.html'}"${en && pg.includes('#') ? ' hreflang="it"' : ''}>${esc(en ? epLuogoEn(l) : l)}</a>${at ? ` <span class="src">(<a href="${at}" rel="noopener">${en ? 'Atlas' : 'Atlante'}</a>)</span>` : ''}`; return at ? `<a href="${at}" rel="noopener"${en ? ' lang="it"' : ''}>${esc(en ? epLuogoEn(l) : l)}</a>` : esc(en ? epLuogoEn(l) : l); };
const STRAGI = [
  { slug: 'strage-santa-lucia', idx: [11], albo: [8], luoghi: [22], data: '1944-04-24', comuni: ['san-giovanni-valdarno'],
    titolo: 'La fucilazione di Santa Lucia', k: 'Strage · 24 aprile 1944', kw: ['Santa Lucia', 'Paolini', 'Tartarotti'] },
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
    titolo: 'Le stragi di Bucine, 7–11 luglio 1944', k: 'Strage · 7–11 luglio 1944', kw: ['Campitello', 'Ristolli', 'Capannole', 'San Leolino', 'Perelli', 'Bucine, 7'] },
  { slug: 'strage-loro-ciuffenna-luglio-1944', idx: [8], albo: [7], luoghi: [20], data: '1944-07-11', comuni: ['loro-ciuffenna'],
    titolo: 'Le uccisioni di Loro Ciuffenna, 11–12 luglio 1944', k: 'Strage · 11–12 luglio 1944', kw: ['Faeto', 'Loro Ciuffenna', 'Trappola', 'Pratovalle'] },
  { slug: 'strage-villa-il-focardo', idx: [9], albo: [9], luoghi: [14], data: '1944-08-03', comuni: ['rignano-sullarno'],
    titolo: 'La strage di Villa Il Focardo', k: 'Strage · 3 agosto 1944', kw: ['Focardo', 'Einstein', 'Badiuzza'] },
];
const COMUNI = [
  { slug: 'cavriglia', nome: 'Cavriglia', prov: 'Arezzo', geo: [43.52, 11.488], alias: ['Cavriglia'],
    fraz: ['Castelnuovo dei Sabbioni', 'Meleto', 'Massa dei Sabbioni', 'San Martino', 'Montegonzi', 'Màtole', 'Secciano', 'Santa Barbara', "Castelnuovo d'Avane", 'San Cipriano', 'Neri', 'Vacchereccia'],
    archivio: `<p>Nell'estate del 1921 arriva a Castelnuovo dei Sabbioni un anarchico di Grosseto, Enrico Marcucci, nato il 19 marzo 1875. Era stato condannato a cinque anni dal Tribunale militare di Firenze per le proteste del maggio 1898 a Roccastrada, nel 1912 era segretario della Federazione anarchica maremmana e a Grosseto gestiva il caffè Greco, devastato dai fascisti il 30 giugno 1921, nei giorni della presa della città. Pochi giorni dopo si trasferisce a Castelnuovo, dove muore all'improvviso il 26 marzo 1926. La salma torna a Grosseto e i fascisti fanno cancellare l'epigrafe che ricordava la sua militanza libertaria.</p>
<p class="src">Fonte: F. Bucci, C. Gregori, A. Tozzi, «<a href="https://www.bfscollezionidigitali.org/entita/14014" rel="noopener">Marcucci, Enrico</a>», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini, sulla base del Casellario politico centrale.</p>` },
  { slug: 'bucine', nome: 'Bucine', prov: 'Arezzo', geo: [43.477, 11.615], alias: ['Bucine'],
    fraz: ['San Pancrazio', 'Ambra', 'Badia a Ruoti', 'Campitello', 'Ristolli', 'Capannole', 'San Leolino', 'Perelli', 'Pietraviva', 'Tugliano', 'Cennina', 'Levanella'],
    archivio: `<p>Nel settembre 1944 a Bucine c'è la difterite: secondo il rapporto sanitario alleato del 26 settembre si arrivò a 50 malati nello stesso momento, mentre fra l'11 e il 20 settembre le nuove denunce furono quattro. Nella zona, nota il medico, quasi metà dei casi riguarda persone sopra i 15 anni.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Monthly reports to Region H.Q.» (1944-1945): rapporto mensile del capitano C. T. Jones, ufficiale sanitario alleato, 26 settembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/fc55fe8a-10ef-406b-8a2c-0487d7942487/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Agostino Signorini, nato ad Ambra il 20 agosto 1879, siede alla Camera per due legislature, dal 1° dicembre 1919 al 25 gennaio 1924. Wikidata lo mette nel Partito popolare. Il portale storico della Camera lo ricorda come sindaco di Bucine, senza date, e registra le sue interrogazioni sugli orfani di guerra rimasti senza madre, sui coloni mezzadri e sulla piccola e media proprietà. Muore a Bucine nel 1928.</p>
<p class="src">Fonti: portale storico della Camera dei deputati, <a href="https://storia.camera.it/deputato/agostino-signorini-18790820/interventi" rel="noopener">scheda Agostino Signorini e interventi</a>; Wikidata, Q63679770.</p>` },
  { slug: 'figline-e-incisa-valdarno', nome: 'Figline e Incisa Valdarno', prov: 'Firenze', geo: [43.62, 11.47], alias: ['Figline', 'Incisa'],
    fraz: ["Pian d'Albero", 'Campiglia', 'Poggio alla Croce', 'Gaville', 'Burchio', 'Matassino'],
    nota: 'Il Comune è nato nel 2014 dalla fusione di Figline Valdarno e Incisa in Val d\'Arno: le fonti storiche li citano separati.',
    archivio: `<p>Nel 1979 lo storico Gianluca Bolis ricostruì l'antifascismo di Figline e del Valdarno dal 1919 al 1942 sulle carte della polizia e del Comune e sui ricordi dei protagonisti. Nella primavera del 1921 a Incisa i fascisti uccidono Alfredo Buccianti, l'11 aprile, ed Ettore Rellis, il 19. A Figline la Casa del Popolo viene ridotta a un rudere e la vetreria chiude con il pretesto di armi trovate sotterrate. Il 24 aprile scoppia una bomba fuori dal teatro Garibaldi durante la <i>Traviata</i>, e il fascio denuncia sei persone, fra cui quattro vetrai livornesi: alcuni erano in sala al momento dello scoppio, e il processo finisce con condanne pesanti. Nell'agosto 1922 i fascisti costringono alle dimissioni la giunta popolare. Negli anni del regime la polizia annota a Figline brindisi «alla salute di Stalin», radio sintonizzate su Barcellona, scritte sulla casa del fascio contro il razionamento del pane. Annota anche il confino dei fratelli Comunardo e Cafiero Piccioli, braccianti anarchici, a Ponza, Ustica e Ventotene. Il 30 gennaio 1921 un quotidiano dell'Illinois, l'«East St. Louis Daily Journal», pubblica un dispaccio da Roma del giorno prima: i comunisti avrebbero saccheggiato e incendiato «il circolo ricreativo dei liberali a Figline». <span class="tag dv">da verificare</span> Il dispaccio non precisa di quale Figline si tratti e non abbiamo trovato conferme nelle fonti italiane: la notizia resta da verificare (<a href="https://www.loc.gov/resource/sn92053739/1921-01-30/ed-1/?sp=8&amp;st=text" rel="noopener">East St. Louis Daily Journal, 30 gennaio 1921, p. 8</a>). I dettagli sono nella pagina <a href="ventennio.html#v-figline21">Ventennio</a>, alle schede «Figline e Incisa, 1921–1922» e «<a href="ventennio.html#v-dissenso">Il dissenso nelle carte di polizia</a>». Il 21 aprile il «New-York Tribune» riprende un dispaccio dell'Associated Press: «a Figline due socialisti sono stati uccisi in uno scontro a colpi di rivoltella con i fascisti». <span class="tag dv">divergenza</span> Le fonti non concordano: Bolis colloca le due uccisioni a Incisa e in due giorni diversi, l'agenzia parla di un solo scontro a Figline (<a href="https://www.loc.gov/resource/sn83030214/1921-04-21/ed-1/?sp=2&amp;st=text" rel="noopener">New-York Tribune, 21 aprile 1921, p. 2</a>).</p>
<p class="src">Fonte: G. Bolis, <i>L'antifascismo a Figline e nel Valdarno (1919-1942)</i>, «Microstudi», n. 42, Comune di Figline e Incisa Valdarno, 2015 (prima edizione 1980), pp. 12–32.</p>
<p>Bino Binazzi, poeta e giornalista nato a Figline il 12 novembre 1878 e maestro del giovane Curzio Malaparte, entra nei primi anni Venti al «Resto del Carlino» di Bologna, prima come collaboratore e poi come redattore. Secondo Gloria Manghetti i suoi articoli politici «assecondavano l'ascesa del fascismo». Nel 1924, dopo il delitto Matteotti, il direttore Tommaso Monicelli prende posizione contro il regime e Binazzi lascia il giornale e chiede ad Ardengo Soffici di intercedere per lui presso Italo Balbo. Soffici lo ricorda come «il fascista Binazzi» <span class="tag dv">divergenza</span> ma per Manghetti fu anche socialista, come dicono altre testimonianze, dello stesso Soffici, e alcune carte del suo fondo. Morì a Prato il 1° maggio 1930.</p>
<p class="src">Fonte: G. Manghetti, «Bino Binazzi: poeta, scrittore e giornalista», Microstudi n. 67, Comune di Figline e Incisa Valdarno 2024, pp. 17-18 e nota 30.</p>
<p>Nel 2017 il Comune ha pubblicato le ricordanze dello Spedale della Santissima Annunziata, l'ospedale Serristori, per gli anni di guerra, con un'introduzione di Gianluca Bolis costruita sulle carte comunali, sul diario della Collegiata, sulla cronaca del convento di San Francesco e sulle memorie del monastero della Santa Croce. Nel dicembre 1942 arriva il nuovo proposto, don Armando Pavanello, nato a Pola. Dopo il 25 luglio 1943 la folla saccheggia la casa del fascio in corso Italo Balbo e il 28, alla falsa notizia dell'armistizio, distrugge la sede della GIL. Nelle campagne i fascisti e i militi incaricati di controllare la trebbiatura rinunciano per le pressioni dei contadini. La gente si raccoglie sotto la loggia della Collegiata e acclama il proposto, nella prepositura si forma il primo Comitato di liberazione, che affida la cassa al parroco. I fascisti più odiati vengono portati via in camion dai militari, d'accordo con il Comitato, per evitare violenze. Il podestà Giuseppe Mannucci lascia il posto al commissario prefettizio Carlo Grimaldi, che riporta i nomi di corso Averani e viale dell'Arno al posto di via Italo Balbo e via Costanzo Ciano. A novembre, con i tedeschi acquartierati nelle nuove case popolari, Mannucci torna podestà.</p>
<p>Alla fine di marzo 1944 un centinaio di figlinesi è già denunciato al Tribunale militare di Firenze per non aver risposto alla chiamata alle armi. Ad aprile i militi della GNR di Santa Barbara, comandati da Renato Zamboni, rastrellano la parrocchia di Pavelli: alcuni giovani renitenti sono picchiati, sfregiati e portati a Santa Barbara. Le prime bombe cadono l'11 gennaio a Gaville, in aperta campagna. Alla fine di febbraio gli sfollati nel Comune sono 1105, 112 dei quali sinistrati, arrivati da Milano, Roma, Napoli, Livorno, Gaeta e altrove. Da Livorno arriva anche la famiglia di Divo Demi, che entra nella Brigata Sinigaglia e muore a Pian d'Albero il 20 giugno. Il lunedì di Pasqua, 10 aprile, secondo la cronaca del convento due bombe colpiscono una casa colonica vicino al ponte sull'Arno e uccidono due giovani fidanzati e un anziano, e un'altra persona muore all'Azoto mitragliato. Le ricordanze dello Spedale scrivono di quattro feriti mortali. Bolis data al 12 aprile il mitragliamento dei vagoni di munizioni fra la stazione e il Cesto, che danneggia l'Azoto e il ricovero Martelli. Le ricordanze lo datano al 13 e al 14, il comando tedesco al 15. <span class="tag dv">divergenza</span> Nel maggio 1944 i tedeschi uccidono per rappresaglia Ugo Cannoni, 24 anni. Il 10 giugno Mannucci si dimette e il 7 luglio la prefettura repubblicana nomina commissario Renzo Donati. A metà luglio i capi del fascio repubblicano fuggono.</p>
<p>Durante la ritirata i tedeschi razziano bestiame, saccheggiano, bruciano case e usano violenza alle donne. Il 24 e il 25 luglio a Scampata e a Pavelli tentano due rappresaglie contro i civili, fermate dall'intervento di Pavanello. Secondo una lettera comunale dell'ottobre 1944 Giovanni Torsellini fu colpito a morte nella parrocchia di San Pietro al Terreno perché non si era fermato all'alt dei soldati tedeschi: il sito, sulla base dell'intervista alla sorella, lo dà ferito durante un rastrellamento il 25 aprile. <span class="tag dv">divergenza</span> Il 27 luglio i tedeschi si ritirano a San Martino Altoreggi, dopo aver fatto saltare alcune case di corso Mazzini e i ponti, e il CLN chiama la popolazione «all'attacco» con un ciclostilato. Verso mezzogiorno del 29 le avanguardie dell'VIII Armata entrano dalla porta aretina con alcuni partigiani e si fermano in piazza Marsilio Ficino. Le cannonate tedesche continuano fino al 1° agosto, con alcuni morti e una quindicina di feriti.</p>
<p>L'11 agosto si riunisce in Palazzo Pretorio il CLN: Pasquale Poggesi, Bruno Bucci, Ugo Donati, Carlo Ermini e Riccardo Lazzerini. Il pane è razionato a 200 grammi a persona. Le case distrutte sono 43 e gli appartamenti danneggiati 980, per 4560 vani, con circa duecento famiglie senza alloggio. Al 1° dicembre 1945 i senzatetto sono ancora 109. Nel marzo 1945, su 2428 occupati degli anni normali, lavorano soltanto in 525, cinque dei quali donne. L'Azoto resta occupato dagli Alleati dal 5 agosto 1944 al 20 maggio 1945, e nelle scuole Lambruschini stanno al pianterreno soldati palestinesi, al primo piano inglesi. Le mine lasciate dai tedeschi uccidono sette persone e ne lasciano invalide nove, finché una squadra di cercamine del Comune non bonifica il territorio. Nell'anniversario della liberazione Pavanello ricorda in teatro gli eccidi di Meleto e Castelnuovo e Bianca Pampaloni, alla quale viene intitolato il viale verso l'Arno. Per la strage di Sant'Andrea a Campiglia, scrive Bolis, il Comune comincia a celebrare i caduti solo a metà degli anni Cinquanta: molti in paese davano la colpa ai partigiani.</p>
<p>Le ricordanze, scritte quasi certamente da una delle suore dell'ospedale, seguono l'occupazione giorno per giorno. Il 15 gennaio 1944 i tedeschi prendono parte della nuova fattoria dello Spedale. Il 14 giugno occupano l'isolamento, il 23 il reparto uomini, il 5 luglio arriva la Croce rossa tedesca. Il 9 luglio fanno saltare lo stabilimento dell'Azoto. Dal 19 luglio, sotto le incursioni, i malati dormono nelle caldaie e nelle cantine insieme a medici, suore e infermieri. Il 21 una granata inglese cade sulla terrazza del reparto uomini, una tedesca nello studio del professore e un'altra nell'ambulatorio pediatrico. Il 22 i tedeschi partono e lasciano il reparto spogliato: 108 materasse di lana, 124 lenzuoli, 54 guanciali, 74 coperte e il microscopio. Il 3 agosto il reparto passa a un ospedale inglese, il 24 a uno indiano, che riparte il 24 settembre. Fra i coloni della fattoria le mine fanno quattro o cinque morti. Il 31 dicembre torna la luce elettrica.</p>
<p class="src">Fonte: <i>Memorie di guerra. Ricordanze dello Spedale della Ss. Annunziata di Figline (1943-1944)</i>, introduzione di G. Bolis, «Microstudi», n. 55, Comune di Figline e Incisa Valdarno, luglio 2017, pp. 6–31. L'originale delle ricordanze è conservato dalle suore dell'ospedale, una copia fotostatica nell'archivio comunale (Archivi aggregati, Spedale Serristori). Per il 15 aprile vedi la <a href="cronologia.html">cronologia</a>.</p>
<p>Le carte del Comitato di liberazione nazionale di Figline Valdarno, dall'8 gennaio 1944 al 28 maggio 1946, sono conservate all'Istituto storico toscano della Resistenza e dell'età contemporanea, a Firenze: una busta con nove fascicoli, riordinata da Alessia Artini nel novembre 2020. Al momento dello scioglimento il CLN le aveva consegnate al Comitato toscano di liberazione nazionale; passarono poi per la Provincia di Firenze e la Biblioteca nazionale prima di arrivare all'Istituto, alla fine degli anni Cinquanta.</p>
<p>La parte più ampia è la corrispondenza del 1945, con i carabinieri, la prefettura, i partiti, il Comune e i cittadini. Ci sono l'elenco dei volontari iscritti al 15 febbraio 1945 e quello dei componenti delle squadre d'azione e dei patrioti, le pratiche di epurazione e gli elenchi degli iscritti al Partito fascista repubblicano, le denunce per violenze subite dai fascisti del paese, le richieste di certificati di buona condotta politica. Nell'estate del 1945 il CLN chiede contributi per una lapide ai martiri uccisi dai tedeschi; nello stesso anno le lettere registrano le dimissioni del sindaco Poggesi e la nomina di Brunetto Degl'Innocenti. Nel 1946 compaiono la ratifica del sottocomitato di Gaville, le case operaie da costruire a San Donato e la proposta della Lega dei diritti dell'uomo di continuare la tutela dei diritti dopo lo scioglimento del CLN.</p>
<p class="src">Fonte: A. Artini (a cura di), <i>Inventario delle carte del Comitato di liberazione nazionale, CLN di Figline Valdarno</i>, Istituto storico toscano della Resistenza e dell'età contemporanea, novembre 2020. La consultazione è su appuntamento.</p>
<p>Il Comitato toscano di liberazione nazionale ratifica il CLN di Figline il 15 gennaio 1945. Lo compongono otto membri, due per partito: per la Democrazia cristiana Brunetto Navarrini, il primo presidente, e Ugo Donati; per i comunisti Dino Setti e Pasquale Poggesi; per i socialisti Bruno Bucci e Oreste Poggesi; per i liberali Ivan Parenti e Velluti Zati. Nei mesi seguenti alcuni vengono sostituiti. Il 24 marzo 1945 arriva a Firenze una vertenza sugli affitti delle case popolari di Figline, e il Comitato toscano la rimanda al CLN locale. Il sottocomitato di Gaville è ratificato il 28 marzo 1946.</p>
<p class="src">Fonte: P. L. Ballini (a cura di), <i>La Resistenza in Toscana. I verbali del Comitato toscano di liberazione nazionale (ottobre 1943 – giugno 1945)</i>, Consiglio regionale della Toscana, Edizioni dell'Assemblea, 2025, tomo II, verbale del 24 marzo 1945, p. 565, e nota del curatore.</p>
<p>All'Imperial War Museum di Londra c'è una fotografia scattata a Figline il 16 agosto 1944 dal sergente Radford, fotografo dell'esercito britannico (numero NA 17931). Ritrae un soldato della compagnia di polizia militare della 6ª divisione corazzata che dirige il traffico a un incrocio. Alle sue spalle c'è il cartello della divisione, con il pugno corazzato e la scritta «Main», e sul muro restano le scritte e le frecce dipinte in fretta dai tedeschi, che secondo la didascalia indicavano la strada ai reparti in ritirata. Chi ha pubblicato la foto in un gruppo di ricerca su Facebook riconosce l'incrocio in piazza XXV Aprile, dove si incontrano corso Mazzini, via San Romolo e via Pignotti.</p>
<p class="src">Fonte: Imperial War Museum, fotografia NA 17931, con la didascalia originale; il luogo è indicato da una segnalazione di un lettore.</p>
<p>Il fascicolo «Figline Valdarno» del governo militare alleato della provincia di Firenze si apre con il primo rapporto dell'ufficiale per gli affari civili, il capitano Marsham-Townshend, da consegnare entro quarantotto ore dall'arrivo nel Comune. Figline conta 11.500 abitanti contro gli 11.000 di prima della guerra, ha tre medici, nessun carabiniere, un ospedale da 120 letti e un solo kit di medicinali appena consegnato. Le casse comunali sono vuote. L'acquedotto non c'è mai stato e si beve dai pozzi e dalle pompe a mano. La luce e la forza motrice sono «gravemente distrutte», la fabbrica chimica è distrutta del tutto, mentre restano la vetreria, il pastificio e il feltrificio da cappelli, che dà lavoro a 200 donne. Il morale della popolazione e il suo atteggiamento verso gli Alleati sono giudicati «buoni».</p>
<p>Nel fascicolo c'è anche la giunta: sindaco Pasquale Poggesi, assessori Rolando Rosati, Armando Pavanello, Gaetano Carrai, Ugo Donati, Bruno Bucci, Sergio Pellari, Torquato Pancrazi e Riccardo Lazzerini, con le commissioni per l'annona, le finanze e i lavori pubblici. L'11 settembre 1944 l'ufficiale di collegamento del XIII Corpo scrive all'ufficiale alleato di Figline che in paese e nei dintorni c'è «una considerevole attività politica»: manifesti di partito, volantini e giornali stampati senza permesso non saranno tollerati finché la zona resta sotto il comando del Corpo. Il 10 ottobre gli Alleati chiedono luce e camion per riaprire la vetreria, intatta, che dà lavoro a 250 persone e a più di mille a domicilio e potrebbe produrre 800 quintali di damigiane e bottiglie alla settimana per il vino dell'anno, perché nel Valdarno si teme una grande disoccupazione. Il 25 novembre il maggiore Shove chiede di riaprire i cinema di Figline, «il centro principale» della grande popolazione industriale della valle: per l'importanza politica della zona, scrive, sarebbe una propaganda utile.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Figline Valdarno» (1944-1945): rapporto iniziale del CAO; elenchi della giunta e delle commissioni comunali, senza data; lettere dell'11 settembre, del 10 ottobre e del 25 novembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/1e862c8c-67a7-44b3-9eea-14506ae19652/" rel="noopener">fascicolo digitalizzato</a>). I cognomi Pavanello e Pellari sono letti sul dattiloscritto.</p>
<p>I rapporti settimanali del distretto sud-est seguono i mesi successivi. Il 30 settembre 1944 il maggiore Shove scrive che in quasi ogni Comune cresce il rancore verso chi ha sostenuto il fascismo e collaborato con i tedeschi, insieme alla convinzione che gli Alleati non stiano facendo una vera epurazione e che la gente debba farsi giustizia da sé. L'esempio più grave è a Figline: una donna, denunciata due volte alla polizia di sicurezza alleata e poi rilasciata, viene aggredita dalla folla e denudata. Molti la ritengono responsabile della fucilazione di mariti, figli e amici, e «La Nazione del Popolo» pubblica un articolo che secondo Shove quasi applaude. Il maggiore fa arrestare il principale istigatore, «un partigiano di primo piano», che manda a Firenze perché giudicarlo a Figline gli pare imprudente. Sa che fra i partigiani l'arresto non piacerà, ma registra anche un risentimento generale per il «sadismo sessuale» che ha accompagnato la punizione e chiede che il processo lo metta in luce. Nella stessa relazione il nuovo tenente di Figline sembra ignorare l'ex comandante dei partigiani, che era stato «un aiuto molto ragionevole e utile» per mantenere l'ordine, a Incisa c'è un focolaio di tifo e la scuola non può aprire perché è occupata dalle truppe. Per ricostruire il ponte di Figline servono 6.500.000 lire, da dividere fra i tre Comuni interessati.</p>
<p>Il 12 ottobre la Camera del lavoro di Figline scrive al governatore alleato, al CLN e alla giunta: dal 1° ottobre agli operai è stato tolto il supplemento di pane, che a Incisa, a Reggello e a Rignano continuano a ricevere. Una razione di 200 grammi di pane al giorno, dice la lettera, non basta a nessuno, mentre la disoccupazione è grande, il cibo scarso e il costo della vita sale ogni giorno con la borsa nera. L'11 novembre i comunisti e i democristiani cercano iscritti e cominciano a rivendicare il diritto di decidere la giunta e il sindaco. A Figline c'è una manifestazione per il cibo: il Comune aveva avuto il permesso di ritirare le razioni intorno al 20 ottobre, ma il camion era arrivato al deposito e non aveva trovato niente. Nemmeno il sale di novembre era stato distribuito. Gli operai protestano perché a Figline le razioni sono più basse che a San Giovanni, dall'altra parte del confine provinciale. Contro la disoccupazione invece non si lamenta nessuno, annota il rapporto, «perché ognuno si arrangia come può con la borsa nera». Il 17 dicembre l'unica espressione politica sono manifesti comunisti senza firma, attaccati di notte, che rispondono alle prediche in chiesa. Figline resta l'unico Comune del distretto dove ci si lamenta della disoccupazione.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Reports District S.E.» (1944-1945): rapporti settimanali del 30 settembre, dell'11 novembre e del 17 dicembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/1c64161b-1c01-4be0-af7c-006e2726e5f7/" rel="noopener">fascicolo digitalizzato</a>) Per la lettera della Camera del lavoro, nella traduzione inglese degli Alleati: «Figline Valdarno» (1944-1945), terzo fascicolo (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/24ef9b06-f3ff-4b72-8ce4-2814f2f7f63a/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Nell'estate 1944 l'Aretino era una delle principali basi logistiche tedesche in Italia, con i grandi depositi di carburante e munizioni della Val di Chiana. Secondo lo storico Carlo Gentile, fino al 22 giugno i convogli dei rifornimenti scaricavano allo scalo di Frassineto; poi i genieri tedeschi distrussero la ferrovia fino a Bucine e per le tre settimane successive gli scali furono le stazioni di Incisa e di Montevarchi. Gentile ricostruisce questa rete per spiegare la presenza, nella zona delle stragi del 29 giugno, dei reparti dei trasporti e dei rifornimenti della divisione «Hermann Göring».</p>
<p class="src">Fonte: C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, 1998, pp. 27-28, sui rapporti giornalieri del comando tedesco del Sud-Ovest (BA-MA, RH 2/663 e 2/665) e sugli ordini del LXXVI corpo corazzato.</p>
<p>Il rapporto sanitario alleato di settembre 1944 segue il tifo nella valle. A Figline la malattia comincia a vedersi verso l'8 settembre, con tre malati portati all'ospedale, e in pochi giorni i casi arrivano a dieci. Il Comune si è procurato il vaccino dall'istituto Sclavo di Siena, ma il medico teme un'epidemia, perché l'acqua si prende solo dai pozzi. Da Incisa sette malati di tifo o paratifo sono ricoverati a Montevarchi: lì l'acquedotto funziona e il medico non si aspetta un focolaio grave.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Monthly reports to Region H.Q.» (1944-1945): rapporto mensile del capitano C. T. Jones, ufficiale sanitario alleato, 26 settembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/fc55fe8a-10ef-406b-8a2c-0487d7942487/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Il 7 ottobre 1944 il sindaco di Incisa, Giulio Tocchini, manda al governatore militare alleato le relazioni dei suoi assessori sulle condizioni del Comune. Chiede cibo (zucchero, sale, latte, carne in scatola, minestra) e un motore diesel da 150 cavalli con il carburante, per far girare l'alternatore che darebbe la luce a Incisa, Figline e Rignano e la forza ai due stabilimenti di calce e cemento, dove lavorano gli operai del paese. Servono soldi anche per rimettere in ordine il municipio, «devastato dalla soldataglia tedesca». L'Ente comunale di assistenza conta 136 case distrutte o inabitabili, nel capoluogo e nelle frazioni, e circa 400 famiglie rimaste senza casa e spesso senza mobili, attrezzi e vestiti. Dal 1° agosto al 15 settembre ha pagato sussidi a 1372 sfollati di 380 famiglie, con 200.000 lire avute dal governo militare, e per l'ultimo trimestre del 1944 ne chiede altre 691.000.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Communes – P.O. Eastern District» (1 di 4, 1944-1945): lettera del sindaco di Incisa del 7 ottobre 1944 e relazioni allegate, fra cui quella dell'Ente comunale di assistenza (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/ebb51521-3756-45fd-980d-43e8b079d5d3/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Nella seconda metà di marzo 1945, secondo la relazione quindicinale del Comune, a Incisa la razione distribuita a testa è di 190 grammi d'olio, 100 di grasso di maiale, 125 di zucchero e 150 di sale, con 400 grammi di latte in polvere per i bambini fino a tre anni. Si lavora a rifare il muro di sostegno della strada comunale del Vivaio verso San Vito, vicino alla Costerella, ma i trasporti sono lenti. Si comincia anche a togliere il terrapieno della ferrovia costruita dai tedeschi, per riaprire il vecchio tratto di strada e rimettere a posto piazza Lucrezia Mazzanti. In paese ci sono ancora 19 famiglie sfollate da altri Comuni, 60 persone, e 9 famiglie del paese sfollate, 36 persone. Per tutti i trasporti del Comune ci sono cinque mezzi, fra camion e motocarri: due sono delle cementerie.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Communes – P.O. Eastern District» (3 di 4, 1944-1945): relazione del Comune di Incisa sulla seconda quindicina di marzo 1945, 2 aprile 1945 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/af9d4c0c-823b-42f8-909a-ef49ab588c8c/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>La relazione del Comune di Figline sulla prima metà di aprile 1945 racconta un paese che riparte a fatica. Finiti i lavori per il comando militare alleato, 1185 operai sono senza lavoro: il sindaco chiede l'approvazione del progetto per il ponte Eleonora e l'avvio dei lavori alla ferrovia. La giunta ha approvato le spese per il recupero del ponte sull'Arno e un contributo all'Associazione nazionale patrioti. È stata distribuita pasta, 600 grammi a persona, e si aspettano i vestiti della Croce rossa americana. La siccità rovina il pascolo e la semina, e si piantano pioppi e viti al posto di quelli distrutti dalla guerra. Alcuni contadini non hanno consegnato l'olio all'ammasso e i loro nomi sono passati ai carabinieri e al Comitato di liberazione. Con il ritorno a casa gli sfollati sono scesi a 365. È ripartito un autobus per Firenze, ma i posti non bastano e chi ha un'auto chiede prezzi altissimi. La corrente elettrica, scrive il sindaco, ha dato una buona ripresa all'economia.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Communes – P.O. Eastern District» (3 di 4, 1944-1945): relazione quindicinale del Comune di Figline sulla prima metà di aprile 1945, firmata dal sindaco Poggesi, 20 aprile 1945 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/af9d4c0c-823b-42f8-909a-ef49ab588c8c/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>A Figline gli anarchici erano numerosi. Il gruppo principale, il «Pietro Gori», manda una delegazione al congresso che fonda l'Unione comunista anarchica italiana a Firenze nel 1919, e molti militanti sono minatori di Castelnuovo iscritti all'Unione sindacale. Nel febbraio 1921 una manifestazione di protesta finisce con la devastazione del Circolo giovanile monarchico e del circolo borghese «Le Stanze». Renato Sarri, venditore ambulante nato a Figline nel 1903 e schedato come comunista, frequenta gli anarchici del paese. Durante il regime gli negano la licenza di rivenditore e perfino l'abbonamento ferroviario. Combatte nella Resistenza e ne esce con ferite gravi: «colpito alla testa dal piombo fascista», scrive «Umanità nova» quando muore, nel febbraio 1977. Dopo la liberazione Agitatore Posfortunati, muratore nato a San Giovanni nel 1911 e cresciuto a Firenze, è tra i promotori del nuovo «Pietro Gori» e del Comitato di liberazione di Figline.</p>
<p class="src">Fonti: G. Sacchetti, «Sarri, Renato», e F. Bertolucci, «Posfortunati, Agitatore», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/14589" rel="noopener">scheda 14589</a>, <a href="https://www.bfscollezionidigitali.org/entita/14475" rel="noopener">scheda 14475</a>).</p>
<p>Non tutti i figlinesi combatterono nella valle. Spartaco Ermini, incisore nato a Figline il 26 agosto 1924, arriva nelle Langhe dalla Federazione comunista libertaria ligure e combatte nella Brigata Langhe delle formazioni autonome di Enrico Martini «Mauri». Muore il 3 agosto 1944 in uno scontro a fuoco con un reparto tedesco vicino a Murazzano, in provincia di Cuneo.</p>
<p class="src">Fonte: redazione, «Ermini, Spartaco», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/15509" rel="noopener">scheda 15509</a>), che cita A. Lombardo, <i>Anarchici e libertari nella Resistenza cuneese</i>, «Bollettino Archivio G. Pinelli», luglio 1995.</p>
<p>L'uccisione del comunista Alfredo Buccianti, colpito a Incisa la sera dell'11 aprile 1921, ebbe un secondo processo venticinque anni dopo. Nel novembre 1922 i giudici non avevano condannato nessuno: le due parti si accusavano a vicenda e mancavano, dissero, prove certe contro i fascisti. Dopo la Liberazione la Cassazione dichiarò quella sentenza «giuridicamente inesistente», come accadde alle sentenze piegate dal regime, e il 13 giugno 1946 il caso passò alla Sezione speciale della Corte d'assise di Firenze, con sei imputati. Rilette le carte del 1922, i giudici si basarono sulle perizie: la posizione del corpo e il colpo ricevuto di fronte, da lontano, dicevano che a sparare erano stati i fascisti. Non riuscirono a stabilire chi avesse premuto il grilletto, e tutti ebbero le attenuanti, la riduzione per la provocazione subita e, per due che nel 1921 erano minorenni, lo sconto per l'età.</p>
<p class="src">Fonte: E. Iozzelli, <i>Il collaborazionismo a Firenze. La Rsi nelle sentenze di Corte d'assise straordinaria e Sezione speciale 1945-1948</i>, Consiglio regionale della Toscana, 2020, pp. 157-159 (<a href="https://www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub4144.pdf" rel="noopener">PDF</a>).</p>` },
  { slug: 'loro-ciuffenna', nome: 'Loro Ciuffenna', prov: 'Arezzo', geo: [43.593, 11.63], alias: ['Loro Ciuffenna'],
    fraz: ['San Giustino', 'Orenaccio', 'Modine', 'Trappola', 'Faeto', 'Rocca Ricciarda', 'Pratovalle', 'Anciolina', 'Gorgiti'],
    archivio: `<p>Lo scultore Venturino Venturi, nato a Loro Ciuffenna il 6 aprile 1918, ha dato forma a molti luoghi della memoria della valle. La sua famiglia conobbe presto il fascismo: nel 1921 il padre Attilio, socialista, fu costretto a lasciare l'Italia e riparò in Francia, a Étain, e nel 1925 la famiglia si trasferì in Lussemburgo, dove Venturino crebbe. Tornato in Italia nel 1936 per studiare all'Accademia di Belle Arti di Firenze, strinse amicizia con lo scultore Hans Josephsohn, ebreo tedesco, che dopo le leggi razziali del 1938 fu accolto dai nonni di Venturino nella loro casa di campagna a Loro Ciuffenna. Richiamato nel 1940, fu ferito gravemente sul fronte balcanico.</p>
<p>Nel 1979 scolpì in marmo di Carrara il Monumento alla famiglia umana, nella piazza di Loro Ciuffenna, per il 35° anniversario della liberazione del Pratomagno. Sono suoi anche il grande murale di Castelnuovo dei Sabbioni, oltre sessanta metri di pittura in memoria della strage del 4 luglio 1944, e il disegno del cippo per le brigate partigiane alla Croce del Pratomagno. A Firenze, nel 1963, aveva realizzato il monumento alle vittime del nazismo di piazza Tasso. Morì a Terranuova il 28 gennaio 2002. Dal 1993 Loro Ciuffenna ha un museo a lui dedicato e dal 2004 la sua casa-atelier ospita l'Archivio Venturino Venturi.</p>
<p class="src">Fonte: Wikipedia, voce <a href="https://it.wikipedia.org/wiki/Venturino_Venturi" rel="noopener">Venturino Venturi</a>, che cita fra l'altro C.L. Ragghianti, <i>Il monumento alla famiglia umana</i>, Loro Ciuffenna 1979, e L. Fiaschi (a cura di), <i>Volti. Uomini e donne del Valdarno nei ritratti di Venturino Venturi</i>, Polistampa, 2007.</p>
<p>Nel 2007 la mostra «Volti», a Palazzo Concini di Terranuova Bracciolini, ha raccolto quasi 180 ritratti di uomini e donne del Valdarno fatti da Venturi. Fra le opere c'erano diciotto maschere in cartapesta del 1980, fino ad allora rimaste nella casa-atelier, che ritraggono i suoi amici più cari, guidati da Pinocchio e dalla Fata Turchina. Una di queste porta il nome di Ireneo Bagnolesi, come uno dei civili uccisi a Modine nel luglio 1944. La pagina della mostra non dice se si tratti della stessa persona.</p>
<p class="src">Fonte: Leonardo Libri, <a href="https://www.leonardolibri.com/evento-280-volti-uomini-e-donne-del-valdarno-nei-ritratti-di-venturino.html" rel="noopener">presentazione della mostra «Volti. Uomini e donne del Valdarno nei ritratti di Venturino»</a> (17 marzo-1° luglio 2007), con i testi di Lucia Fiaschi e Enzo Brogi.</p>
<p>La lapide della loggia comunale, posta nel 1945 dal CLN e dal Comune «in memoria dei martiri della barbarie nazifascista», passò per il governo militare alleato. Il 3 aprile 1945 il governatore della provincia, il tenente colonnello Quin Smith, scrive al prefetto che il CLN di Loro Ciuffenna ha chiesto il permesso di ricordare gli italiani uccisi sotto il regime nazifascista. Poiché la lapide va in un luogo pubblico, decide che si potrà mettere solo se lo vogliono i rappresentanti del Comune, cioè il sindaco e la giunta, e che in quel caso la cerimonia sarà guidata dal sindaco a nome del Comune. Nessuno, aggiunge, potrà usarla per i propri fini politici: niente bandiere né emblemi che distinguano i partecipanti dal resto della popolazione.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Political activity» (1944-1945): lettera del 3 aprile 1945 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/9efbce22-a553-46ac-87e4-90d10ea99c50/" rel="noopener">fascicolo digitalizzato</a>).</p>` },
  { slug: 'montevarchi', nome: 'Montevarchi', prov: 'Arezzo', geo: [43.524, 11.57], alias: ['Montevarchi'],
    fraz: ['Levane', 'Ucerano', 'Monticello', 'Moncioni', 'Mercatale Valdarno'] ,
    archivio: `<p>Nell'estate 1944 l'Aretino era una delle principali basi logistiche tedesche in Italia, con i grandi depositi di carburante e munizioni della Val di Chiana. Secondo lo storico Carlo Gentile, fino al 22 giugno i convogli dei rifornimenti scaricavano allo scalo di Frassineto; poi i genieri tedeschi distrussero la ferrovia fino a Bucine e per le tre settimane successive gli scali furono le stazioni di Montevarchi e di Incisa. Gentile ricostruisce questa rete per spiegare la presenza, nella zona delle stragi del 29 giugno, dei reparti dei trasporti e dei rifornimenti della divisione «Hermann Göring».</p>
<p class="src">Fonte: C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, 1998, pp. 27-28, sui rapporti giornalieri del comando tedesco del Sud-Ovest (BA-MA, RH 2/663 e 2/665) e sugli ordini del LXXVI corpo corazzato.</p>
<p>Nell'estate del 1944 a Montevarchi c'è il tifo. Il rapporto sanitario alleato del 26 settembre conta le denunce: 20 fra il 21 e il 31 agosto, 4 nei primi dieci giorni di settembre, una fra l'11 e il 20. L'epidemia, scrive il medico, è in calo. L'ospedale della città accoglie anche i malati di Incisa.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Monthly reports to Region H.Q.» (1944-1945): rapporto mensile del capitano C. T. Jones, ufficiale sanitario alleato, 26 settembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/fc55fe8a-10ef-406b-8a2c-0487d7942487/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Le radici dell'anarchismo di Montevarchi sono vecchie. Alessandro Bertozzi, calzolaio nato nel 1868 e detto «lo Zoppo», è già dai primi anni Novanta dell'Ottocento uno degli anarchici più seguiti del paese, con Attilio Orlandi. Organizza manifestazioni, sconta mesi di carcere e il domicilio coatto, scrive da Montevarchi per «Il Libertario». Nel 1908 difende due giovani condannati per aver distribuito manifestini antimilitaristi ai coscritti, nel 1910 organizza la contromanifestazione a un comizio dei clericali. Nel 1925 la Prefettura lo dice «ritirato dalla politica» e nel 1929 lo radia dallo schedario dei sovversivi. Muore a Terranuova il 22 novembre 1939.</p>
<p>L'altro anarchico più seguito del paese, Attilio Orlandi, sarto nato nel 1872 e detto «Tarocchino», nel 1896 depone alla commemorazione di Garibaldi una corona con nastri rossi e neri a nome dei socialisti e degli anarchici di Montevarchi. Dopo il domicilio coatto emigra nel 1897 in Svizzera, poi a Tripoli e dal 1915 a Marsiglia. Negli anni del regime frequenta i fuorusciti anarchici e la cospirazione antifascista, e nel 1939 la polizia lo tiene ancora nella Rubrica di frontiera come persona «da respingere». Nel 1941 è vivo in Francia, poi se ne perdono le tracce.</p>
<p class="src">Fonte: G. Sacchetti, «Bertozzi, Alessandro», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/13065-bertozzi-alessandro" rel="noopener">scheda 13065</a>) e «Orlandi, Attilio» (<a href="https://www.bfscollezionidigitali.org/entita/13283-orlandi-attilio" rel="noopener">scheda 13283</a>).</p>` },
  { slug: 'san-giovanni-valdarno', nome: 'San Giovanni Valdarno', prov: 'Arezzo', geo: [43.565, 11.53], alias: ['San Giovanni Valdarno', 'San Giovanni'],
    fraz: ['Santa Lucia', 'Ponte alle Forche', 'Porcellino'],
    archivio: `<p>Il 25 aprile 2020 il Comune ha pubblicato sulla sua <a href="https://www.facebook.com/comunesangiovannivaldarno/posts/pfbid0cftUmFCzVNWSZiuFyLUVuCDQcxkVE9wZyU2nCr1YQGw3PUgUcBQmMcYgGXeshEypl">pagina Facebook</a> cinque fotografie di soldati tedeschi in città, scattate dalla loro parte prima della Liberazione del 24 luglio 1944. Tre sono all'incrocio di corso Italia, riconoscibile dalla targa della via e dal tabernacolo sull'angolo, dove oggi c'è la stazione dei carabinieri: i soldati stanno al riparo di un muretto e dello spigolo delle case, e la strada è piena di fumo. Nelle altre due si vedono un cannone semovente fermo lungo un grande edificio industriale e due soldati davanti a un ingresso con il cartello «Ospedale», tra calcinacci e persiane scardinate. Secondo la segnalazione di un lettore è il vecchio ospedale in fondo a corso Italia, poi demolito. La ringhiera di cemento traforata davanti all'edificio è la stessa che si vede a sinistra nelle foto dell'incrocio, quindi la scena fu girata proprio davanti all'ospedale.</p>
<p>Il post, scritto per i 75 anni della Liberazione, le presenta come «alcuni frammenti dei giorni di guerra a San Giovanni Valdarno» senza dire da dove vengano. Vengono dal Bundesarchiv di Coblenza, l'archivio federale tedesco: sono foto di propaganda scattate nell'estate del 1944 da Brüning (Brühning nell'inventario), fotografo della compagnia di propaganda della Luftflotte 2, il comando dell'aviazione tedesca in Italia. Stanno nell'album 479 del fondo Bild 101 I, nelle serie 2195 e 2198. I soldati sono della divisione «Hermann Göring», la stessa delle stragi di San Pancrazio, Castelnuovo dei Sabbioni e Meleto.</p>
<p>Lo scontro di corso Italia è recitato. Due didascalie pubblicate dal sito NS-Täter in Italien (Bild 101 I/479/2195/4A e 101I-479-2195-39) dicono che una squadra della divisione «mette in scena un combattimento di fronte agli obiettivi degli operatori cinematografici e dei fotografi della Propaganda-Kompanie», e l'inventario dell'album ricorda che un operatore filmava la scena. Nella foto Bild 101I-479-2195-04A, diffusa nel 2023 anche in un gruppo Facebook, l'operatore si vede in primo piano, disteso a terra con la cinepresa, mentre davanti alla ringhiera dell'ospedale i soldati posano con una mitragliatrice e un lanciarazzi controcarro. Il catalogo online del Bundesarchiv però descrive le foto 2195-04A e 2195-05 come «Italien, Florenz, Ravenna», combattimento casa per casa con mitragliatrice MG 42 e lanciarazzi «Panzerschreck»: la targa di corso Italia e il tabernacolo, nelle foto della stessa sequenza, riportano la scena a San Giovanni. Per la serie 2198 l'inventario della Regione registra a San Giovanni ritratti di soldati e semoventi «cacciacarri», che il catalogo identifica come Jagdpanzer IV coperti da un telo (2198-24A e 26A). Il grande edificio industriale lungo cui è fermo il semovente, secondo la segnalazione di un lettore, è la Ferriera, ancora intera: alla Liberazione sarà quasi del tutto distrutta.</p>
<p>Il Bundesarchiv non concede queste foto per l'uso libero: nel suo catalogo risultano a pagamento, e per questo il sito le descrive senza riprodurle. Si possono vedere cercando la segnatura nella <a href="https://www.bild.bundesarchiv.de/dba/de/search/?query=101I-479-2195">banca dati delle immagini del Bundesarchiv</a>.</p>
<p class="src">Fonti: Bundesarchiv, Bild 101 I, album 479; NS-Täter in Italien, <a href="https://www.ns-taeter-italien.org/it/perpetratore/fallschirm-panzer-division-hermann-goering">scheda della divisione «Hermann Göring»</a>; Regione Toscana, <a href="https://www.regione.toscana.it/-/i-materiali-fotografici-del-bundesarchiv-di-coblenza-sulla-toscana">I materiali fotografici del Bundesarchiv di Coblenza sulla Toscana</a>; il riconoscimento dell'ospedale e della Ferriera è di un lettore.</p>
<p>Nel febbraio 2020 una classe quinta dell'ISIS Valdarno ha raccolto in un <a href="https://www.isisvaldarno.edu.it/wp-content/uploads/2021/01/Volontari_e_nuovo_esercito.pdf">lavoro sui volontari del nuovo esercito</a> la testimonianza di Ivano Cardinali, nato nel 1929, che il 22 gennaio era andato a parlare in classe. Il nonno, antifascista, lo mandò in bicicletta a Vacchereccia per provarlo come staffetta partigiana, e nell'agosto del 1944 portava messaggi anche a Firenze. Tornato a casa dopo la liberazione della città partì volontario e combatté sul Senio con il «Friuli», dove ebbe una medaglia. Nel suo ricordo Angelo Conti fu «l'unico sangiovannese volontario deceduto al fronte sul Senio».</p>
<p>Il lavoro scrive anche che Ivo Neri, volontario partito da San Giovanni, «fu il primo ad entrare dentro Bologna da Est», e che prima di andare al fronte il «Friuli» completava l'addestramento nel Chianti, tra Cavriglia, Radda, Castellina e Castelnuovo Berardenga, fino all'ordine di movimento del 24 gennaio 1945. L'addestramento nel Chianti e l'ordine del 24 gennaio sono confermati dalla storia del gruppo, citata qui sotto; l'ingresso di Ivo Neri a Bologna resta un ricordo da verificare.</p>
<p class="src">Fonte dei due paragrafi precedenti: <i>La guerra di Liberazione e i Volontari Partigiani nel nuovo Esercito Italiano: la testimonianza di Ivano Cardinali</i>, classe 5ª, ISIS Valdarno, San Giovanni Valdarno, 6 febbraio 2020.</p>
<p>Le date del gruppo aiutano a collocare questi ricordi. La storia del «Friuli» scritta nel 1945 dal tenente Mario Attilio Levi, ristampata nel 1997, conferma l'addestramento nel Chianti: alla fine di novembre del 1944 il gruppo è concentrato «fra la provincia di Arezzo e la provincia di Siena», tra Cavriglia, Radda, Castellina e Castelnuovo Berardenga, e il 24 gennaio 1945 riceve l'ordine di muovere verso il fronte. Il 4 febbraio è passato in rivista a Forlì. L'8 febbraio, il giorno dopo la partenza dei volontari da San Giovanni, comincia a dare il cambio alla divisione polacca «Kresowa» nel settore di Brisighella, sull'Appennino faentino. Il 12 febbraio respinge un attacco tedesco, poi occupa monte Mauro, che domina la valle del Senio: lo perde il 14 marzo e lo riprende il 16. L'11 aprile, dopo un tentativo fallito il giorno prima, prende Riolo dei Bagni (oggi Riolo Terme) e passa il Senio. Supera il Sillaro il 16 aprile, combatte a Casalecchio dei Conti il 18 e il 19 e la mattina del 21 entra a Bologna con altri reparti alleati. Alla fine della campagna conta 242 caduti, 657 feriti e 61 dispersi, ricordati nel sacrario di Zattaglia.</p>
<p>Nell'elenco dei caduti del libro ci sono due nomi che il sito conosce, morti tutti e due il 10 aprile, il giorno del primo attacco a Riolo. <a href="persone.html#panichi-loris">Loris Panichi</a> di Meleto, fante dell'87° reggimento, cade nella valle del Senio. Un Angelo Conti, fante dell'88°, cade al Molino. L'elenco non dà luogo e data di nascita, ma potrebbe essere l'Angiolo Conti del sacrario di San Giovanni, che Ivano Cardinali ricorda come «l'unico sangiovannese volontario deceduto al fronte sul Senio». La prefazione alla ristampa riporta le note dello Stato maggiore: al 12 gennaio 1945 circa 1.400 patrioti toscani erano già entrati nei gruppi di combattimento o aspettavano al centro complementi di Cesano. Né il libro né la prefazione nominano San Giovanni o il Valdarno.</p>
<p class="src">Fonte: M. A. Levi, <i>Il Gruppo di combattimento «Friuli» nella guerra di liberazione</i>, 1945, ristampa dell'Associazione nazionale combattenti della guerra di liberazione, Centro studi e ricerche storiche, Roma, 1997, pp. 31-35, 49, 142 e 144, e prefazione alla ristampa; per le date dopo l'entrata in linea e i caduti del gruppo anche la voce «<a href="https://it.wikipedia.org/wiki/Gruppi_di_Combattimento" rel="noopener">Gruppi di Combattimento</a>» di Wikipedia.</p>
<p>Il 6 febbraio 2025, all'ASP «Masaccio» di San Giovanni, Ivano Cardinali ha raccontato di nuovo la sua guerra in un incontro chiesto dall'Ufficio storico dello Stato maggiore dell'Esercito, presentato come l'ultimo reduce in vita del «Friuli». Ha ricordato l'incontro con il generale Scattini, che comandava il gruppo, Oriana Fallaci nella Firenze liberata, e sul fronte del Senio la Brigata ebraica e un reggimento indiano di sikh. Nello stesso incontro il generale Carlo Lamanna ha detto che il 12 aprile Scattini non usò l'artiglieria su Riolo per risparmiare i civili. Fra i caduti del 10 aprile c'era il capitano Gastone Giacomini dell'88°, medaglia d'oro, che compare anche nell'elenco di Levi. La sindaca ha parlato dei valdarnesi che «nell'estate del 1944» si arruolarono nei gruppi di combattimento: è una data diversa da quella della partenza di febbraio ricordata ogni anno.</p>
<p class="src">Fonte: C. Abisso, «<a href="https://www.perseonews.it/2025/02/07/campagna-di-liberazione-dellitalia-incontro-con-ivano-cardinali/" rel="noopener">Campagna di Liberazione dell'Italia, incontro con Ivano Cardinali</a>», Perseonews, 7 febbraio 2025; per Giacomini M. A. Levi, op. cit., p. 144.</p>
<p>Le carte del governo militare alleato di Arezzo aiutano a capire il contesto, anche se non nominano mai il «Friuli» né San Giovanni. Il 7 novembre 1944 l'Ufficio italiano patrioti della provincia scrive che, nonostante la scarsità di mezzi di trasporto e le strade poco praticabili, sono stati avviati ai reparti di istruzione dell'Esercito italiano «circa duecento uomini, di cui centocinque partiti il giorno 6, 7 novembre». Il numero coincide con quello dei volontari sangiovannesi, ma la lettera riguarda tutta la provincia e viene tre mesi prima della partenza di febbraio: il sito non ha elementi per collegare le due cose. In una nota più tarda, probabilmente del febbraio 1945, un ufficiale alleato riferisce che Rossetti, comandante della divisione partigiana di Arezzo, chiede il permesso di affiggere un manifesto prima della partenza da Arezzo di «un certo numero di partigiani volontari per l'Esercito italiano». Il manifesto nel fascicolo non c'è.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Partisans» (1944-1945): lettera dell'Ufficio italiano patrioti di Arezzo al Commissario provinciale alleato, 7 novembre 1944, e nota di A.P. Shaw al Provincial Commissioner, senza data completa (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/6d51367f-393b-4dae-9248-3b9bd01deeb6/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Nella primavera del 1945 la città esce da un'epidemia di tifo. La relazione della censura alleata sulle lettere spedite dalla provincia fra il 15 e il 30 marzo scrive che da San Giovanni «ancora numerose le persone» parlano di una «forte epidemia di tifo scoppiata in quella zona già da qualche tempo», che però va diminuendo grazie alle precauzioni prese subito dalle autorità mediche alleate e italiane. In tutta la provincia continuano a mancare le medicine e i generi che i medici prescrivono ai malati, come il latte, lo zucchero e la carne. La relazione avverte che riporta le opinioni di chi scrive le lettere, non fatti accertati.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Monthly reports to Region H.Q.» (1944-1945): relazione quindicinale dell'ufficiale alleato della censura sulla posta civile, 15-30 marzo 1945 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/ffb24d1f-0336-4ccf-9642-252c3856d59c/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Nei documenti tedeschi studiati da Carlo Gentile la zona tra Montevarchi e San Giovanni compare nel giugno 1944 come area di raccolta delle salmerie del LXXVI corpo d'armata corazzato, lontana dal fronte, che allora correva lungo il Trasimeno. Il 18 giugno un piccolo reparto del III gruppo del reggimento corazzato «Hermann Göring», alloggiato nella fattoria Santa Maria presso San Giovanni, ebbe uno scontro con i partigiani e perse un uomo; uomini dello stesso nucleo combatterono il 23 giugno a Montealtuzzo, sulla strada per San Pancrazio. Il 2 luglio il comando del corpo d'armata si stabilì a San Cipriano.</p>
<p class="src">Fonte: C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, ottobre 1998, pp. 20 e 34, sugli elenchi nominativi delle perdite conservati alla Deutsche Dienststelle di Berlino.</p>
<p>Dopo l'8 settembre 1943 c'è chi combatte i tedeschi anche fuori d'Italia. Il sergente maggiore Ubaldo Zaini, nato a San Giovanni il 29 novembre 1909, riceve la croce di guerra al valor militare: il 13 settembre 1943, nella zona di Fontanone in Corsica, comanda una squadra di fucilieri che con un colpo di mano prende un deposito di munizioni tedesco. Secondo la motivazione l'azione porta alla cattura di «numerosi prigionieri e di ingente materiale bellico».</p>
<p class="src">Fonte: Provincia di Arezzo, Memoria dell'antifascismo e della Resistenza aretina, «Decorazioni», scheda <a href="https://memoria.provincia.arezzo.it/biografie/ubaldo_zaini_medaglia.html" rel="noopener">Ubaldo Zaini</a>.</p>
<p>Il Comitato di liberazione di San Giovanni nasce il 18 settembre 1943 nel convento di Montecarlo. Secondo un resoconto sull'attività partigiana riportato da Giorgio Sacchetti, al primo incontro siedono insieme «uomini delle più opposte tendenze»: il libertario Osvaldo Bianchi, l'azionista Isidori, i comunisti Rosseti e Gragnoli, i democristiani Bigi e Aldo Bianchi. Carlo Furno, del CTLN di Firenze, porta la parola d'ordine della lotta a oltranza contro i nazifascisti. Per ragioni geografiche il CLN di San Giovanni tiene i contatti con Firenze e non con Arezzo. Sacchetti osserva che dopo la guerra di Spagna i rapporti fra anarchici e comunisti erano rotti, ma a San Giovanni e a Cavriglia i CLN accolgono rappresentanti anarchici per il seguito che avevano in paese.</p>
<p class="src">Fonte: G. Sacchetti, «Bianchi, Osvaldo», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/13079-bianchi-osvaldo" rel="noopener">scheda 13079</a>). La bibliografia della scheda cita A. Curina, <i>Fuochi sui monti dell'Appennino toscano</i>, Arezzo 1957.</p>
<p>Francesco Lelmi «Cecco», marinaio antifascista arrivato da poco a San Giovanni e per questo sconosciuto ai fascisti del paese, ha raccontato nel 2005 su «Patria Indipendente» un'azione della Brigata «Sinigaglia». La formazione usava una Peugeot a sei posti presa ai tedeschi insieme a un colonnello e a un maggiore della Wehrmacht, a una stazione radio e a carte della Linea Gotica. I due ufficiali, scrive Lelmi, furono scambiati con ostaggi in mano ai tedeschi. Una sera di temporale la pattuglia partì con l'auto per recuperare armi a Bruscosa. Al volante c'era un francese, «Ragù», e fra i partigiani c'erano «l'inglese» e un sudafricano, «Annibale». Tre di loro portavano la divisa da ufficiale tedesco. Al ponte di Santa Maria trovarono il posto di blocco di una colonna della «Hermann Göring» accampata da poche ore, il motore si spense e la sentinella dette l'allarme. Nello scontro, secondo Lelmi, morirono tre tedeschi. I partigiani si dispersero nei campi e nel torrente in piena e in tre giorni tornarono tutti alla base, aiutati e nascosti dagli abitanti. Gli sfollati della Badiola, sopra Santa Maria, parlarono poi di «una notte d'inferno». Lelmi non dà la data dell'azione. <span class="tag dv">da verificare</span></p>
<p class="src">Fonte: F. Lelmi, «La macchina non parte: scontro con i nazisti», «Patria Indipendente», 22 maggio 2005, pp. 35-36 (<a href="https://www.anpi.it/patria-indipendente/media/uploads/patria/2005/4-5/35-36_LELMI.pdf" rel="noopener">PDF</a>).</p>
<p>Lelmi, poi volontario nel Gruppo di combattimento «Friuli», è stato presidente dell'ANPI di San Giovanni ed è morto nel luglio 2006. Per molti anni ha organizzato in città la manifestazione che ricorda i 5.000 volontari toscani, umbri e marchigiani partiti nel 1945, 500 dei quali, secondo il necrologio, venivano dal Valdarno.</p>
<p class="src">Fonte: «Francesco Lelmi», necrologio, «Patria Indipendente», 2006, n. 9, inserto, p. 11 (<a href="https://www.anpi.it/patria-indipendente/media/uploads/patria/2006/9/INSERTO_11.pdf" rel="noopener">PDF</a>).</p>
<p>Chi era scappato all'estero continuava a essere cercato. Il «Bollettino delle ricerche», l'elenco a stampa dei ricercati che la polizia distribuiva ai posti di frontiera, pubblica nel 1937, con la data del questore di Arezzo del 21 settembre, la scheda n. 01582 con la fotografia di Augusto Bianchini, meccanico nato a San Giovanni il 6 luglio 1894 e residente a Roanne, nella Loira: «Anarchico pericoloso da arrestare». Il Casellario politico centrale lo registra come confinato e iscritto alla Rubrica di frontiera.</p>
<p class="src">Fonti: «Bollettino delle ricerche», scheda 01582; Archivio centrale dello Stato, Casellario politico centrale, busta 624.</p>
<p>Anche chi restava o tornava in paese era tenuto d'occhio. Giuseppe Brogi, muratore e merciaio ambulante nato a San Giovanni nel 1885, anarchico individualista, è arrestato a Bordighera nel giugno 1927 mentre rientra dalla Francia e nel gennaio 1928 è mandato al confino alle Lipari per propaganda antifascista, dove resta due anni. Il 19 novembre 1932, quando Achille Starace visita Arezzo, la polizia lo ferma in via preventiva «non avendo abbandonato le sue idee estreme». Nel 1933 gira le campagne con un carretto di merci e il suo contegno è giudicato «politicamente corretto». L'ultima segnalazione della Questura di Arezzo è del 1941.</p>
<p class="src">Fonte: G. Sacchetti, «Brogi, Giuseppe», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/13244-brogi-giuseppe" rel="noopener">scheda 13244</a>).</p>
<p>Il regime colpiva anche i sangiovannesi emigrati. Giuseppe Lapi, legatore di libri nato a San Giovanni nel 1890, nel 1912 aveva organizzato con il fratello un convegno degli anarchici della provincia e nel dicembre 1914 aveva mandato l'adesione degli anarchici di San Giovanni al convegno contro la guerra di Pisa. Trasferito a Genova, diventa sindacalista alla Camera del lavoro di Sestri Ponente. Sotto il fascismo è fermato più volte. Nel 1937 lo arrestano per propaganda antifascista e perché raccoglie sottoscrizioni per la Spagna repubblicana: il 29 luglio è condannato a cinque anni di confino a Ponza. Malato e diventato cieco, è liberato il 14 giugno 1942. Muore a Genova il 30 ottobre 1956.</p>
<p class="src">Fonte: G. Barroero, G. Sacchetti, «Lapi, Giuseppe», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/13734-lapi-giuseppe" rel="noopener">scheda 13734</a>).</p>
<p>Virgilio Diomiri, minatore nato a San Giovanni nel 1887, era stato nel 1916 il primo segretario del sindacato dei minatori del Valdarno aderente all'Unione sindacale. Nel 1919 aveva preparato la relazione per la trattativa di Roma che portò all'orario di sei ore e mezza in galleria, e i funzionari del ministero lo scambiarono per un avvocato. Non è coinvolto nei fatti del marzo 1921 e resta a San Giovanni. Durante il fascismo subisce 47 arresti e 23 perquisizioni, gli squadristi gli bruciano la casa e in un'aggressione perde quasi del tutto la vista dall'occhio destro. Licenziato dalla miniera, deve spalare sabbia silicea nei boschi. Nel 1942 è ancora sotto stretta sorveglianza. Nel dicembre 1945 è delegato del Valdarno al congresso che fonda a Firenze la Federazione italiana minatori e cavatori. Nel 1946 entra nel PCI. Muore a San Giovanni l'11 febbraio 1966.</p>
<p>Secondo Giorni, nato a Sansepolcro nel 1885 e cresciuto a San Giovanni, era stato prima della guerra uno dei dirigenti dell'Unione anarchica valdarnese. Nel 1920 torna a lavorare alla Ferriera, ma nel 1925 le persecuzioni fasciste lo costringono a emigrare in Francia. A Nizza, dove fa il bracciante delle ferrovie, diventa segretario della Lega italiana dei diritti dell'uomo e tiene rapporti con Nenni, Pertini, Carlo Rosselli e Saragat. I consoli lo considerano «uno dei maggiori esponenti dell'antifascismo locale». Nel 1934 aderisce a Giustizia e Libertà e aiuta a far entrare in Italia la stampa clandestina. Nel 1936 promuove un comitato di solidarietà con la Spagna. Nel 1939 la polizia lo tiene nella Rubrica di frontiera come dirigente socialista, «da arrestare». L'ultima notizia di lui in Francia è del 12 aprile 1942.</p>
<p class="src">Fonte: G. Sacchetti, «Diomiri, Virgilio» e «Giorni, Secondo Francesco», in <i>Dizionario biografico degli anarchici italiani</i>, Biblioteca Franco Serantini (<a href="https://www.bfscollezionidigitali.org/entita/14149" rel="noopener">scheda 14149</a>, <a href="https://www.bfscollezionidigitali.org/entita/13601" rel="noopener">scheda 13601</a>).</p>` },
  { slug: 'terranuova-bracciolini', nome: 'Terranuova Bracciolini', prov: 'Arezzo', geo: [43.55, 11.585], alias: ['Terranuova'],
    fraz: ['Traiana', 'Campogialli', 'Persignano', 'Penna', 'Cicogna', 'Malva'],
    archivio: `<p>Aldobrando Medici Tornaquinci, industriale liberale nato a Terranuova il 14 agosto 1909, siede nella Consulta nazionale, l'assemblea nominata che fa da parlamento provvisorio dal 25 settembre 1945 al 24 giugno 1946. Wikidata lo dà anche fra i deputati dell'Assemblea costituente, che lo commemora il 7 ottobre 1947. <span class="tag dv">divergenza</span> Il portale storico della Camera lo dice morto il 5 ottobre 1947, Wikidata il 2 agosto.</p>
<p class="src">Fonti: portale storico della Camera dei deputati, <a href="https://storia.camera.it/deputato/aldobrando-medici-tornaquinci-19090814" rel="noopener">scheda Aldobrando Medici Tornaquinci</a>; Wikidata, Q3609375.</p>
<p>Nella notte fra il 21 e il 22 luglio 1944 i tedeschi in ritirata distrussero con le mine gran parte del centro storico. Per gli ottant'anni della Liberazione il Comune ha avviato nel 2024 un progetto di due anni con l'Accademia valdarnese del Poggio e la scuola media «Giovanni XXIII». Il programma prevede nuove ricerche sulla liberazione del paese, due documentari con le memorie dei testimoni del passaggio del fronte, da pubblicare su «Archivio '900», la banca dati fotografica del Comune, e opuscoli per le terze medie con le biografie di cinque partigiani caduti nella liberazione di Terranuova. Prevede anche di intitolare una strada del capoluogo ai partigiani caduti. Quale strada sia non l'abbiamo ancora trovato. <span class="tag dv">da verificare</span></p>
<p class="src">Fonte: Comune di Terranuova Bracciolini, scheda del progetto «80 anni dalla Liberazione di Terranuova» presentata al Consiglio regionale della Toscana per un contributo, 2024 (<a href="https://trasparenza.consiglio.regione.toscana.it/sites/default/files/concessioni-2025-04/COMUNE-DI-TERRANUOVA-BRACCIOLINI.pdf" rel="noopener">PDF</a>).</p>` },
  { slug: 'castelfranco-piandisco', nome: 'Castelfranco Piandiscò', prov: 'Arezzo', geo: [43.62, 11.56], alias: ['Castelfranco', 'Pian di Scò', 'Piandiscò'],
    fraz: ['Pulicciano', 'Faella', 'Vaggio'],
    nota: 'Il Comune è nato nel 2014 dalla fusione di Castelfranco di Sopra e Pian di Scò: le fonti storiche li citano separati.' },
  { slug: 'laterina-pergine-valdarno', nome: 'Laterina Pergine Valdarno', prov: 'Arezzo', geo: [43.508, 11.71], alias: ['Laterina', 'Pergine'],
    fraz: ['Casanova', 'Pian di Chiena', 'Poggioli', 'Ponticino'],
    nota: 'Il Comune è nato nel 2018 dalla fusione di Laterina e Pergine Valdarno: le fonti storiche li citano separati.',
    archivio: `<p>Il 15 ottobre 1946 al passaggio a livello di Rimaggio, fra Ponticino e Laterina, il Rapido Roma–Firenze investe un'autocorriera: muoiono dodici persone. Le sbarre erano fuori uso dalla guerra e il ponte di Rimaggio, fatto saltare dai tedeschi, non era ancora stato ricostruito. La storia è nella pagina <a href="dopo.html#dopo-rimaggio">Dopoguerra</a>.</p>
<p class="src">Fonte: F. Zamponi, <i>Il disastro ferroviario di Rimaggio. 15 ottobre 1946</i>, Consiglio regionale della Toscana, 2022 (<a href="https://www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub4168.pdf" rel="noopener">PDF</a>).</p>
<p>Dopo il passaggio del fronte gli Alleati usano l'ex campo PG 82 per i prigionieri tedeschi, dal novembre 1944 all'aprile 1945. Poi diventa un campo di internamento per civili e chiude nel febbraio 1947. La storia del campo è nella pagina <a href="campo-laterina.html">Deportati</a>.</p>
<p class="src">Fonte: P. L. Ballini (a cura di), <i>La Resistenza in Toscana. I verbali del Comitato toscano di liberazione nazionale (ottobre 1943 – giugno 1945)</i>, Consiglio regionale della Toscana, Edizioni dell'Assemblea, 2025, tomo I, p. 379, nota 135.</p>
<p>A Pergine, durante la guerra, alcuni antifascisti andavano due volte alla settimana ad ascoltare Radio Londra in una villa di Pieve a Presciano. Il proprietario, un possidente antifascista, aveva sistemato un apparecchio ricevente in uno scantinato. Fra i più assidui c'erano Lando Landi, giovane socialista, e Luigi Ballocci, impiegato pubblico licenziato perché non aveva preso la tessera del partito fascista. Per non dare nell'occhio uscivano dal paese a piedi, ogni volta da una strada diversa. Qualcuno li notò, furono denunciati ai carabinieri e Landi e Ballocci finirono nel carcere di San Benedetto ad Arezzo. Il processo non si tenne in tempo: con gli Alleati ormai vicini, il presidente del tribunale firmò la scarcerazione. Il 18 luglio 1944 il governatore alleato confermò Landi, scelto dal CLN, primo sindaco di Pergine, mentre Ballocci divenne segretario provinciale del Partito comunista. Fra il gennaio e il marzo 1945 i documenti alleati sono già firmati da un altro sindaco, Valentino Micheletti (<a href="dopo.html">Dopoguerra</a>). Il libro non dà la data degli arresti. <span class="tag dv">da verificare</span></p>
<p class="src">Fonte: F. Neri, <i>Mamma non piangere, tornerò!</i>, Consiglio regionale della Toscana, 2020, pp. 43-45 (<a href="https://www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub4138.pdf" rel="noopener">PDF</a>).</p>
<p>Sul monumento ai caduti di Pergine c'è anche il caporale Manlio Bucci. Nato il 12 dicembre 1922, a diciassette anni era capo drappello dei «Volontari del Littorio» del paese. Partì volontario per la Russia con la divisione alpina «Julia», dove faceva l'infermiere in una compagnia di sanità, e l'ordine di partenza arrivò il 19 luglio 1942. Ai fratelli aveva scritto «Parto, vinco, torno!». I genitori cercarono a lungo di convincerlo a farsi assegnare ai servizi sanitari in Italia, ma lui restò al fronte. La sua ultima lettera, una letterina di Natale, è del 24 dicembre 1942, nei giorni dell'offensiva sovietica sul Don. Da allora risulta disperso. La madre raccolse in un album circa trecento fra lettere, cartoline e biglietti e per anni lo cercò mostrando la sua fotografia ai reduci che tornavano dalla Russia. Su quelle carte Faustino Neri ha ricostruito la sua storia.</p>
<p class="src">Fonte: F. Neri, <i>Mamma non piangere, tornerò!</i>, Consiglio regionale della Toscana, 2020, pp. 7-11 e 113 (<a href="https://www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub4138.pdf" rel="noopener">PDF</a>).</p>` },
  { slug: 'reggello', nome: 'Reggello', prov: 'Firenze', geo: [43.683, 11.53], alias: ['Reggello'],
    fraz: ['Cascia', 'Vallombrosa', 'Secchieta', 'Uomo di Sasso', 'Saltino', 'Tosi', 'Donnini', 'Pietrapiana', 'Cancelli', 'Leccio', 'Sant\'Ellero'],
    archivio: `<p>Due classi terze della scuola secondaria «M. Guerri» di Reggello, nel 2023-24 e nel 2024-25, hanno ricostruito con le loro insegnanti i nomi dei civili del Comune morti nella guerra. Il progetto si chiama <a href="https://www.scuolereggello.edu.it/sentieri-di-memoria/">Sentieri di Memoria</a> e per ogni nome riporta l'atto di morte registrato dal Comune e, quando esiste, la scheda dell'Atlante delle stragi. Gli elenchi sono due. Il primo conta 21 civili uccisi da reparti tedeschi tra il 29 luglio e il 28 agosto 1944, che la pagina attribuisce alla 334ª divisione di fanteria. Il secondo raccoglie circa cinquanta morti durante il passaggio del fronte, compresi due bambini di dieci anni uccisi a Cetina nel settembre 1943 dallo scoppio di una bomba a mano.</p>
<p>Gli atti di morte non sempre tornano con le date dell'Atlante. Giulio e Ivano Fabiani risultano morti il 4 agosto a Licciano, vicino a San Donato, mentre l'Atlante mette la loro uccisione al 3. Per Eugenio Moschini, fucilato al Saltino presso Villa La Felce, esistono due atti di morte, e questo può spiegare il «5 o 7 agosto» delle fonti. Primo Moschini, sparito a Vignale il 10 agosto, ha un atto che fissa la morte al 28 agosto alle 14,30: è la data che l'Atlante registra come secondo episodio.</p>
<p class="src">Fonte: Scuola secondaria di primo grado «M. Guerri», Istituto comprensivo di Reggello, <i>Sentieri di Memoria</i> (pagina consultata nel dicembre 2026).</p>
<p>Il primo rapporto dell'ufficiale alleato per gli affari civili su Reggello è del 12 agosto 1944. Fra gli allegati c'è l'elenco del Comitato comunale di liberazione: presidente l'avvocato Ruggero Lombardi, democristiano, membri il dottor Andrea Romani di San Donato, comunista, Gino Nenci di Cascia, socialista, e Roberto Briganti di Reggello, liberale democratico, segretario il dottor Gino Faldini Fantone, democristiano. Sindaco è Gino Sottili, operaio scalpellino e comunista, che presiede anche il comitato per l'agricoltura.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Reggello» (1944-1945): rapporto iniziale del CAO del 12 agosto 1944 e allegati (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/5c713394-29ec-4664-9ac6-ec6783e2f582/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>I verbali del Comitato toscano di liberazione nazionale raccontano gli stessi mesi da Firenze. Secondo una nota del curatore il CLN di Reggello si costituisce il 4 agosto 1944, si riunisce cinque giorni dopo nel Palazzo comunale e il 14 agosto nomina sindaco Giulio Sottili, con quattro assessori fra cui due preti, don Guido Lazzerini della Bardella e don Gaetano Del Guerra, priore di Portifogno. La nomina non viene approvata. Il 30 settembre il prefetto di Firenze Giulio Paternò, d'accordo con il commissario provinciale alleato, nomina sindaco Gino Monticini e vicesindaco Gino Sottili. Nella seduta del 19 ottobre 1944 un membro del Comitato toscano riferisce che il prefetto ha destituito il sindaco proposto dal CLN e lo ha sostituito «con una persona invisa alla popolazione». Poi, accortosi dell'errore, ha chiesto al sindaco del CLN di restare anche lui in Comune. Il Comitato annota che Reggello non è l'unico caso nella provincia. Nel 1945 torna a occuparsi del paese: il 5 maggio chiede al CLN notizie sulla posizione della Democrazia cristiana, il 14 giugno manda qualcuno a indagare su un contrasto fra democristiani e comunisti.</p>
<p><span class="tag dv">divergenza</span> Il rapporto alleato del 12 agosto chiama il sindaco Gino Sottili, la nota del curatore prima Giulio e poi Gino Sottili. Per gli Alleati il presidente del CLN è l'avvocato Ruggero Lombardi; al 25 agosto 1945 il volume indica come presidente Roberto Briganti, socialista, che il rapporto alleato dava per liberale democratico. Anche la nascita del comitato cambia: un'altra nota dello stesso volume la mette al 24 settembre 1943.</p>
<p class="src">Fonte: P. L. Ballini (a cura di), <i>La Resistenza in Toscana. I verbali del Comitato toscano di liberazione nazionale (ottobre 1943 – giugno 1945)</i>, Consiglio regionale della Toscana, Edizioni dell'Assemblea, 2025, tomo II, verbali del 19 ottobre 1944, del 5 maggio e del 14 giugno 1945, pp. 323-324, 609 e 645, con le note del curatore.</p>
<p>Nei rapporti del governo militare alleato Reggello compare più volte nell'autunno 1944. Alla fine di settembre l'amministrazione comunale viene rifatta da cima a fondo, d'accordo con il vice prefetto. Domenica 19 novembre il paese festeggia il presidente Roosevelt e i partigiani. La cerimonia mostra, scrive l'ufficiale alleato, un malcontento generale per un'epurazione lenta e insufficiente. Roosevelt raccoglie gli elogi più accesi, perché tutti credono che abbia promesso di aumentare subito la razione di pane, la Russia un applauso più contenuto ma più caldo e dell'Inghilterra non parla nessuno. Nella stessa settimana a Reggello ci sono proteste per i rifornimenti del mese che non arrivano, sedate senza difficoltà, e cresce il malumore per gli alloggiamenti invernali delle truppe, soprattutto polacche e italiane, accusate di requisire con prepotenza.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Reports District S.E.» (1944-1945): rapporti settimanali del 30 settembre e del 25 novembre 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/1c64161b-1c01-4be0-af7c-006e2726e5f7/" rel="noopener">fascicolo digitalizzato</a>).</p>
<p>Nell'autunno 1944 gli uffici del Comune mandano al governo militare alleato le loro relazioni. Reggello ha 14.750 abitanti e 2534 sfollati. Nei mesi di giugno, luglio e agosto si è distribuito solo il pane, 200 grammi al giorno a testa. Poi sono arrivati legumi (900 grammi a persona), zucchero e latte in scatola per i bambini fino a tre anni. Dall'1 agosto al 5 ottobre l'Ente comunale di assistenza ha aiutato 121 famiglie povere, 363 persone, e 238 famiglie di sfollati, 952 persone: in tutto ha speso 327.598 lire. Altre 226 domande aspettano ancora una risposta.</p>
<p>L'Ufficio tecnico descrive le strade, circa cento chilometri, lasciate dai tedeschi «in condizioni miserevoli». In molti punti le hanno minate, distruggendole per tratti di 30-40 metri. Molti muri di sostegno sono crollati, i tombini sono ostruiti e con la pioggia le strade diventano torrenti. Dei circa trenta ponti comunali, 23 sono stati minati e fatti saltare. Il Comune ha riaperto il traffico ricostruendo sei ponti per i carri, alcune passerelle e due ponticelli in muratura sulla strada da Vaggio al Ponte del Matassino. Sulla strada provinciale, che accorcerebbe il giro per Firenze e riaprirebbe il passaggio verso la provincia di Arezzo, restano 8 ponti e due tratti di strada minati, e per rimettere tutto a posto servirebbero circa 18 milioni di lire. Le fogne invece non sono state colpite.</p>
<p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Florence Province, «Communes – P.O. Eastern District» (4 di 4, 1944-1945): relazioni dell'Ufficio alimentazione, dell'Ufficio tecnico e dell'Ente comunale di assistenza di Reggello, autunno 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/df054273-ee4e-42ae-bec7-9deced8474b5/" rel="noopener">fascicolo digitalizzato</a>).</p>` },
  { slug: 'rignano-sullarno', nome: "Rignano sull'Arno", prov: 'Firenze', geo: [43.723, 11.45], alias: ['Rignano'],
    fraz: ['Troghi', 'Focardo', 'Badiuzza', 'San Donato in Collina', 'Rosano'],
    archivio: `<p>Il CLN di Rignano è attivo dal 1° agosto 1944. Nella seduta del 28 ottobre il Comitato toscano di liberazione nazionale incarica un suo membro di risolvere la questione di Rignano, dove la Democrazia cristiana non è stata accettata nel comitato. Al 27 dicembre 1944 lo presiede il socialista Giulio Bigazzi. Nell'elenco ci sono comunisti, socialisti, due democristiani e tre membri indicati come «apolitici». La ratifica provvisoria arriva il 1° febbraio successivo, in attesa dei rappresentanti del Partito d'azione e dei liberali. Il 20 gennaio 1946 diventa presidente Luigi Bonamici (Buonamici nell'elenco del 1944), del Partito d'azione, con Bigazzi vicepresidente.</p>
<p class="src">Fonte: P. L. Ballini (a cura di), <i>La Resistenza in Toscana. I verbali del Comitato toscano di liberazione nazionale (ottobre 1943 – giugno 1945)</i>, Consiglio regionale della Toscana, Edizioni dell'Assemblea, 2025, tomo II, verbale del 28 ottobre 1944, pp. 351-352, e nota del curatore.</p>
<p>Il necrologio di Sergio Donnini «Otto», partigiano della «Sinigaglia», pubblicato nel 2006 su «Patria Indipendente», racconta come si salvò dopo la cattura. Durante un'imboscata a una pattuglia tedesca fu travolto da una mandria impaurita e preso insieme a quattro contadini, due dei quali furono uccisi subito. Per lui i tedeschi preparavano un'impiccagione esemplare nella piazza del paese. Portato a Troghi, approfittò della confusione di un attacco partigiano, tolse la pistola al tedesco che lo scortava, gli sparò e fuggì nel bosco fino ai compagni. Il necrologio non dà la data e il luogo dell'imboscata. <span class="tag dv">da verificare</span></p>
<p class="src">Fonte: «Sergio Donnini», necrologio, «Patria Indipendente», 2006, n. 9, inserto, p. 11 (<a href="https://www.anpi.it/patria-indipendente/media/uploads/patria/2006/9/INSERTO_11.pdf" rel="noopener">PDF</a>).</p>
<p>Una sera di novembre del 1943 una famiglia ebrea fiorentina, padre, madre e tre bambini, scappò dalla sua villa di Volognano: i contadini avevano saputo che i tedeschi facevano rastrellamenti nei dintorni. Attraverso campi e torrenti arrivò alla villa di Samprugnano, dove erano sfollate le donne della famiglia Cecchini. La nonna li accolse e dopo qualche giorno li sistemò alla Colombaia, un vecchio granaio senza luce né acqua a mezzo chilometro dalla villa, dove restarono per mesi. Elena Cecchini e la nipote Vittoria Valacchi, che aveva vent'anni, facevano a turno per portare loro da mangiare a piedi. I tedeschi perquisirono più volte la villa in cerca di armi e di ebrei e portarono via il cavallo, ma il casolare sembrava disabitato e non lo controllarono mai. In paese molti sapevano, e il priore di Samprugnano andava a trovarli. Il 28 aprile 2013 Yad Vashem ha riconosciuto Elena Cecchini e Vittoria Valacchi Giuste tra le Nazioni.</p>
<p class="src">Fonte: A. De Girolamo, <i>Chi salva una vita. In memoria dei Giusti toscani</i>, 2ª ed., Consiglio regionale della Toscana, 2024, pp. 33-35 e 168-169 (<a href="https://www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub4158.pdf" rel="noopener">PDF</a>).</p>` },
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
const toc = (body, en) => {
  const h = [...body.matchAll(/<h2 class="sub" id="([^"]+)">([^<]+)<\/h2>/g)];
  if (h.length < 3) return '';
  return `<nav class="toc" aria-label="${en ? 'On this page' : 'In questa pagina'}"><p class="fh">${en ? 'On this page' : 'In questa pagina'}</p><ol>${h.map(([, id, t]) => `<li><a href="#${id}">${t.replace(/:.*$/, '')}</a></li>`).join('')}</ol></nav>\n`;
};
const libIt = d => /–/.test(d) ? d.replace(/^(.+?) – (.+)$/, 'tra il $1 e il $2') : 'il ' + d;
function page({ file, title, desc, crumbs, k, h1, lead, figs, body, ld, cls, lang = 'it', alt }) {
  const url = B + file, en = lang === 'en';
  // alt: la stessa pagina nell'altra lingua (hreflang)
  const hl = alt ? (en ? [['it', alt], ['en', file]] : [['it', file], ['en', alt]]).map(([l, f]) => `\n<link rel="alternate" hreflang="${l}" href="${B + f}">`).join('') + `\n<link rel="alternate" hreflang="x-default" href="${B + (en ? alt : file)}">` : '';
  const ldAll = [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, inLanguage: lang, description: desc,
    isPartOf: { '@type': 'WebSite', name: SITE, url: B }, ...(ld || {}) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement:
    [[en ? 'en.html' : 'index.html', en ? 'English' : 'Home'], ...crumbs, [file, h1]].map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: h === 'index.html' ? B : B + h })) }];
  return `<!DOCTYPE html>
${MARK}
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${hl}
<meta property="og:type" content="article">
<meta property="og:site_name" content="${SITE}">
<meta property="og:locale" content="${en ? 'en_GB' : 'it_IT'}">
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
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="icon" href="favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/archivo-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="site.css?v=${VER('site.css')}">
${MO}
</head>
<body class="p-gen ${cls || ''}">
${NAV}
${SBOX}
<main><header class="band phero">
  <div class="wrap">
    <p class="crumb"><a href="index.html">Home</a> / ${en ? '<a href="en.html">English</a> / ' : ''}${crumbs.map(([h, n]) => `<a href="${h}">${esc(n)}</a> / `).join('')}${esc(h1)}</p>
    <p class="k">${esc(k)}</p>
    <h1>${esc(h1)}</h1>
    <p class="lead">${lead}</p>${figs && figs.length ? `
    <div class="figs">${figs.map(([n, t]) => `<div><strong${String(n).length > 3 ? ' class="lungo"' : ''}>${esc(n)}</strong><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
  </div>
</header>
<section class="band">
  <div class="wrap genwrap">
${toc(body, en)}<div class="body gen">
${body}
  </div></div>
</section></main>
${en ? FOOT.replace('href="privacy.html">Privacy', 'href="en-privacy.html">Privacy') : FOOT}
<script src="site.js"></script>
<script src="mappa.js"></script>
</body>
</html>
`;
}

/* ---------- blocchi ---------- */
// voci di Wikipedia in italiano verificate (esistono e parlano di questa persona o di questo fatto)
const WP = 'https://it.wikipedia.org/wiki/';
const WIKI = { 'Martino Martini': 'Martino_Martini_(politico)', 'Pulvio Zocchi': 'Pulvio_Zocchi', 'Priamo Bigiandi': 'Priamo_Bigiandi', 'Attilio Sassi': 'Attilio_Sassi', 'Otello Gaggi': 'Otello_Gaggi',
  'Bujanov Nicolaj': 'Nikolaj_Bujanov', 'Calò Eugenio': 'Eugenio_Cal%C3%B2', 'Nencetti Licio': 'Licio_Nencetti', 'Cardinali Terzilio': 'Terzilio_Cardinali',
  'strage-cavriglia': 'Strage_di_Cavriglia', 'strage-villa-il-focardo': 'Strage_della_famiglia_Einstein', 'strage-san-pancrazio': 'Eccidio_di_Civitella',
  '23-brigata-pio-borri': '23%C2%AA_Brigata_Garibaldi_%22Pio_Borri%22' };
const wiki = k => WIKI[k] ? ` <a class="wpl" href="${WP + WIKI[k]}" rel="noopener" title="Voce su Wikipedia">Wikipedia</a>` : '';

// schedario Partigiani d'Italia (tools/pdi.json): data di nascita dai risultati pubblici della ricerca.
// verificato = un solo risultato della commissione toscana, con età coerente con quella indicata dal sito
const PDI = JSON.parse(fs.readFileSync(path.join(__dirname, 'pdi.json'), 'utf8'));
// tutte le schede dello schedario con luogo di nascita nella valle (tools/pdi-luoghi.json)
// e le vittime delle stragi che hanno una scheda omonima (tools/pdi-albo.json, chiave "gruppo|nome")
const IMIL = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'imi.json'), 'utf8'));
const IMI_HOME = 'https://www.alboimicaduti.it/';
const dIt = d => { const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(d || ''); if (!m) return d || ''; const M = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']; return `${+m[1] === 1 ? '1º' : +m[1]} ${M[+m[2] - 1]} ${m[3]}`; };
const ilD = d => { const t = dIt(d); return /^(8|11) /.test(t) ? "l'" + t : 'il ' + t; };
const luogoM = x => (x || '').replace(/\s*\/\s*/g, ', ').replace(/Fronte ([\wàèéìòù' -]+)$/i, (m, f) => 'fronte ' + f.toLowerCase());
const imiList = list => `<ul class="names wide pdl">${list.map(x => `<li id="imi-${esc(x.id)}"><b>${esc(x.n)}</b> <span class="src">(${esc(dIt(x.nato))}${x.l ? `, ${esc(x.l)}` : ''})</span> <span>${esc([x.grado, x.rep].filter(Boolean).join(', '))}${x.cl || x.cf || x.cd ? ` · catturato${x.cl ? ' a ' + esc(x.cl) : x.cf ? ' sul fronte ' + esc(x.cf.toLowerCase()) : ''}${x.cd ? ' ' + esc(ilD(x.cd)) : ''}` : ''}${x.lager.length ? ` · ${esc(x.lager.join(', '))}` : ''} · morto ${x.md ? esc(ilD(x.md)) : ''}${x.ml ? ' (' + esc(luogoM(x.ml)) + ')' : ''}${x.causa ? ', ' + esc(x.causa.toLowerCase()) : ''}${x.nota ? '. ' + esc(x.nota) : ''}</span> <span class="src"><a href="${IMI_HOME}index.php/caduti/show/${esc(x.id)}" rel="noopener">scheda</a>${x.arol ? ` · <a href="https://collections.arolsen-archives.org/en/document/${x.arol}" rel="noopener">documenti ad Arolsen</a>` : ''}</span></li>`).join('')}</ul>`;
const imiNota = `<p class="src">Fonte: ANRP, <a href="${IMI_HOME}" rel="noopener">Albo degli internati militari italiani caduti</a>, consultato per luogo di nascita. Le schede riuniscono dati del Commissariato generale onoranze ai caduti, dell'archivio ANRP e della Deutsche Dienststelle (WASt): non tutte sono complete, e alcune riguardano soldati morti in prigionia fuori dalla Germania. I luoghi sono scritti come nelle schede. Quando negli <a href="https://collections.arolsen-archives.org/en/search" rel="noopener">archivi di Arolsen</a> c'è un documento con lo stesso nome e la stessa data di nascita (un elenco dei morti, un atto di morte, un registro di campo), lo colleghiamo.</p>`;
const CPCL = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'cpc.json'), 'utf8'));
const CPC_HOME = 'http://dati.acs.beniculturali.it/CPC/';
const cpcF = (x, t) => x.f ? t.replace(/\b(anarchic|repubblican|ammonit|diffidat|radiat|confinat|iscritt|denunciat|arrestat|internat|espuls|rimpatriat|vigilat|segnalat|schedat)o\b/g, '$1a') : t;
const cpcList = list => `<ul class="names wide pdl">${list.map(x => (x = { ...x, p: cpcF(x, x.p), o: cpcF(x, x.o) }, `<li id="cpc-${esc(x.id.toLowerCase())}"><b>${esc(x.n)}</b>${x.a ? ` <span class="src">(${esc(x.a)})</span>` : ''} <span>${esc([x.p, x.m].filter(Boolean).join(', '))}${x.l ? ` · nascita: ${esc(x.l)}` : ''}${x.r ? ` · residenza: ${esc(x.r)}` : ''}${x.o ? ` · <i>${esc(x.o)}</i>` : ''}${x.h ? ` · <a href="${esc(x.h)}">${esc(x.t)} →</a>` : ''}${x.x ? ` · ${esc(x.x)} (<a href="${esc(x.xu)}" rel="noopener">documento</a>)` : ''}</span> <span class="src">busta ${esc(x.b)}, ${esc(x.e)}${x.s ? ', con scheda biografica' : ''}</span></li>`)).join('')}</ul>`;
const cpcNota = `<p class="src">Fonte: <a href="${CPC_HOME}" rel="noopener">Casellario politico centrale</a>, Archivio centrale dello Stato, Roma, consultato per luogo di nascita. Per ogni persona sono riportati i dati scritti sulla copertina del fascicolo: il «colore politico», il mestiere e la residenza sono quelli annotati dalla polizia, spesso anni prima o dopo i fatti. Le annotazioni dicono quali provvedimenti subì: <i>ammonito</i>, <i>diffidato</i>, <i>confinato</i>, <i>denunciato al Tribunale speciale</i>; <i>iscritto alla Rubrica di frontiera</i> vuol dire che doveva essere fermato se tornava in Italia; <i>radiato</i> che la polizia smise di sorvegliarlo. Non abbiamo inserito alcune schede in cui il Comune di nascita è indicato con una provincia diversa. Gli omonimi non sono necessariamente la stessa persona.</p>`;
const PDL = JSON.parse(fs.readFileSync(path.join(__dirname, 'pdi-luoghi.json'), 'utf8'));
const PDA = JSON.parse(fs.readFileSync(path.join(__dirname, 'pdi-albo.json'), 'utf8'));
const PDI_HOME = 'https://partigianiditalia.cultura.gov.it/';
const pdlList = list => `<ul class="names wide pdl">${list.map(x => `<li><b>${esc(x.nome)}</b>${x.batt ? ` «${esc(x.batt)}»` : ''}${x.donna ? ' <em class="dn">donna</em>' : ''} <span class="src">${x.nato ? `${x.donna ? 'nata' : 'nato'} ${/^\d{4}$/.test(x.nato) ? 'nel ' : /^(8|11) /.test(x.nato) ? "l'" : 'il '}${esc(x.nato)}, ` : ''}${esc(x.luogo.replace(/, \d{1,3}$/, ''))} · <a href="${esc(x.url)}" rel="noopener">scheda</a></span></li>`).join('')}</ul>`;
/* elenchi lunghi delle pagine dei Comuni: chiusi, si aprono con un clic (details.piu, aperti da site.js se l'indirizzo punta a un nome) */
const lista = (n, html) => n > 8 ? `<details class="piu"><summary>Mostra l'elenco (${n})</summary>\n${html}\n</details>` : html;
const pdlNota = `<p class="src">Fonte: lo <a href="${PDI_HOME}" rel="noopener">schedario Partigiani d'Italia</a> dell'Istituto centrale per gli archivi, che raccoglie le domande presentate alle commissioni per il riconoscimento della qualifica di partigiano, patriota o caduto. L'elenco riporta solo le schede che indicano il luogo di nascita: non tutte le domande furono accolte, e la digitalizzazione è ancora in corso. «Donna» è indicato solo quando lo dice lo schedario. Le schede complete si consultano dopo la registrazione al sito.</p>`;
const pdiNote = c => { const p = PDI[c[0]]; if (!p) return '';
  const nato = /^\d{4}$/.test(p.nato) ? `nel ${p.nato}` : /^(8|11) /.test(p.nato) ? `l'${p.nato}` : `il ${p.nato}`;
  return p.verificato ? `<span class="src pdi">Nato ${esc(nato)}: <a href="${esc(p.url)}" rel="noopener">scheda nello schedario Partigiani d'Italia</a>.</span>`
    : `<span class="src pdi">Nello <a href="${esc(p.url)}" rel="noopener">schedario Partigiani d'Italia</a> c'è una scheda con lo stesso nome (commissione toscana, nato ${esc(nato)}): da verificare che sia la stessa persona.</span>`; };

// cosa porta oggi il nome di queste persone. Solo voci con una fonte consultabile;
// certa = la fonte dice esplicitamente che l'intitolazione è per questa persona
const INTIT = [
  { chi: 'Priamo Bigiandi', cosa: 'Una strada del villaggio di Camonti', comune: 'cavriglia', anno: '1972', certa: true,
    nota: 'La giunta di Cavriglia decide nel 1972 di intitolargli una strada del nuovo villaggio di Camonti.', fonte: ['Toscana Novecento, scheda biografica', 'https://www.toscananovecento.it/wp-content/uploads/2014/03/GSBigiandiPriamo310305.pdf'] },
  { ll: [43.7208008, 11.450413], chi: 'Famiglia Einstein', cosa: 'Via Famiglia Einstein, a Bombone', comune: 'rignano-sullarno', certa: true,
    nota: 'Il Comune di Rignano ha intitolato una via alla famiglia Einstein (la fonte non indica il nome esatto).', fonte: ['Atlante delle stragi, scheda Troghi', 'https://straginazifasciste.it/wp-content/uploads/schede/TROGHI%20RIGNANO%20SULL%20ARNO%2003.08.1944.pdf'] },
  { ll: [43.5811035, 11.6795763], chi: 'Don Dante Ricci', cosa: 'La piazzetta don Dante, a Pratovalle', comune: 'loro-ciuffenna', certa: true,
    nota: 'Un cartello ricorda il parroco di Faeto e Pratovalle, «ucciso l\'11 luglio 1944 da una pattuglia delle SS, per non avere svelato i nomi delle persone da lui protette». È sepolto nel cimitero di Pratovalle.', fonte: ['A Piccoli Passi Arezzo, «Sentieri partigiani in Pratomagno: Pratovalle», 2024', 'https://apiccolipassiarezzo.com/posts/pratomagno-pratovalle/'] },
  { ll: [43.7208881, 11.4499689], chi: 'Nina Mazzetti, Luce e Cicci Einstein', cosa: 'Il giardino Nina Mazzetti, Luce e Cicci Einstein, a Bombone', comune: 'rignano-sullarno', certa: true,
    nota: 'Il nome del giardino ricorda per esteso le tre donne della famiglia uccise al Focardo il 3 agosto 1944.', fonte: ['OpenStreetMap', 'https://www.openstreetmap.org/search?query=Giardino%20Nina%20Mazzetti%20Luce%20e%20Cicci%20Einstein'] },
  { ll: [43.6759937, 11.5291327], chi: 'Carolina Lombroso Calò', cosa: 'La piazza di Cascia e una lapide', comune: 'reggello', anno: '2016', certa: true,
    nota: 'La piazza porta il suo nome. Nel maggio 2016 vi è stata posta una lapide davanti alla casa dell\'arresto, in ricordo di lei e dei figli deportati ad Auschwitz.', fonte: ['Wikipedia (en), Eugenio Calò', 'https://en.wikipedia.org/wiki/Eugenio_Cal%C3%B2'] },
  { chi: 'Lorenzo Foggi', cosa: 'La stazione dei Carabinieri di Montevarchi e una targa nel cimitero di Levane', comune: 'montevarchi', anno: '2004', certa: true,
    nota: 'Stazione intitolata nel 2004. L\'11 agosto 2025 l\'Istituto del Nastro Azzurro lo ha ricordato a Levane per gli 80 anni dalla morte.', fonte: ['La Nazione, agosto 2025', 'https://www.lanazione.it/arezzo/cronaca/listituto-del-nastro-azzurro-omaggia-lorenzo-foggi-a-ottantanni-dalla-scomparsa-j10a8h9f'] },
  { chi: 'Aronne Cavicchi', cosa: 'La sezione ANPI di Figline Valdarno', comune: 'figline-e-incisa-valdarno', certa: true,
    nota: 'Aronne, 14 anni, fu impiccato a Sant\'Andrea a Campiglia con il padre Norberto dopo l\'attacco di Pian d\'Albero.', fonte: ['gonews.it', 'https://www.gonews.it/?p=1118012'] },
  { ll: [43.6193196, 11.4789203], chi: 'Aronne Cavicchi e la sua famiglia', cosa: 'La scuola primaria di Figline, in via Martiri Cavicchi', comune: 'figline-e-incisa-valdarno', certa: true,
    nota: 'La via ricorda i Cavicchi uccisi a Pian d\'Albero: Aronne, il padre Norberto e il nonno Giuseppe. La scuola primaria che vi si trova è intitolata ad Aronne, e nel giardino una lastra lo ricorda «morto con i suoi familiari a soli 12 anni per mano nazista il 20 Giugno 1944». La scheda dell\'Atlante delle stragi e la banca dati Partigiani d\'Italia lo dicono nato il 26 giugno 1929: aveva 14 anni, e ne avrebbe compiuti 15 sei giorni dopo.', fonte: ['Pietre della Memoria, scheda 5706', 'https://www.pietredellamemoria.it/pietre/lapide-ad-aronne-cavicchi-a-figline-valdarno/'] },
  { chi: 'Guido Vestri', cosa: 'Una lapide «In ricordo di Guido Vestri, I sindaco di Montevarchi dopo la Liberazione»', comune: 'montevarchi', certa: true,
    nota: '', fonte: ['Wikimedia Commons, foto della lapide', 'https://commons.wikimedia.org/wiki/File:In_ricordo_di_Guido_Vestri.jpg'] },
  { chi: 'Nicolaj Bujanov', cosa: 'Un cippo a Cavriglia', comune: 'cavriglia', certa: true,
    nota: 'Partigiano sovietico, medaglia d\'oro, caduto a Secciano l\'8 luglio 1944. La descrizione della foto su Wikimedia Commons colloca il cippo in un parco a lui intitolato.', fonte: ['Wikimedia Commons, foto del cippo', 'https://commons.wikimedia.org/wiki/File:Cippo_a_Bujanov.jpg'] },
  { ll: [43.4853639, 11.5091045], chi: 'Ezio Rotondi', cosa: 'Piazza Ezio Rotondi, a Moncioni', comune: 'montevarchi', certa: false,
    nota: 'Esiste una piazza con il suo nome completo nel suo Comune, ma non abbiamo trovato una fonte che dica esplicitamente che è dedicata a lui.', fonte: ['indirizzario delle Poste', 'https://www.impresaitalia.info/kk05349190/poste-italiane-spa/montevarchi.aspx'] },
  { ll: [43.555626, 11.5958713], chi: 'Gino Fabbri «Lampo»', cosa: 'Via Gino Fabbri', comune: 'terranuova-bracciolini', certa: false,
    nota: 'Esiste una via con il suo nome completo a Terranuova, ma non abbiamo trovato una fonte che dica esplicitamente che è dedicata a lui.', fonte: ['La Nazione', 'https://www.lanazione.it/arezzo/cronaca/ristrutturazione-incrocio-a-terranuova-bracciolini-6a8a291f'] },
  { chi: 'Eugenio Calò', cosa: 'Vie ad Arezzo e a Firenze, una scuola a Quarata (Arezzo)', fuori: 'Arezzo, Firenze', certa: true,
    nota: 'Medaglia d\'oro al valor militare, marito di Carolina Lombroso.', fonte: ['Wikipedia (en), Eugenio Calò', 'https://en.wikipedia.org/wiki/Eugenio_Cal%C3%B2'] },
  { chi: 'Modesta Rossi', cosa: 'Una scuola materna e un\'aula della facoltà di Lettere e Filosofia (Università di Siena, sede di Arezzo); la canzone «Storia di Modesta Rossi» della Casa del Vento (2004)', fuori: 'Arezzo', certa: true,
    nota: 'Staffetta della banda «Renzino», nata a San Martino d\'Ambra (Bucine), medaglia d\'oro al valor militare. La biografia dice che le sono intitolate «fra le altre» queste cose: l\'elenco è incompleto.', fonte: ['L. Gigli, Società Storica Aretina', 'https://www.societastoricaretina.org/biografie/GLRossiModesta04102008.pdf'] },
  { chi: 'Terzilio Cardinali', cosa: 'Una via a Roma e strade in Albania, tra cui a Peshkopi', fuori: 'Roma, Albania', certa: true,
    nota: '', fonte: ['Wikisource, Donne e uomini della Resistenza', 'https://it.wikisource.org/wiki/Donne_e_Uomini_della_Resistenza/Terzilio_Cardinali'] },
  { ll: [43.6019254, 11.7886891], chi: 'Licio Nencetti', cosa: 'Piazza Licio Nencetti a Talla (Casentino)', fuori: 'Talla', certa: true,
    nota: '', fonte: ['Visit Tuscany, Talla', 'https://www.visittuscany.com/it/localita/talla/'] },  { ll: [43.5887257, 11.4394291], chi: 'Oliviero Bonatti', cosa: 'Via Oliviero Bonatti, a Gaville', comune: 'figline-e-incisa-valdarno', certa: true,
    nota: 'La via è nel paese dove era nato. Nel 2019 il «Microstudi» n. 60 scriveva che le proposte di intitolargli una strada non avevano ancora avuto seguito: la via è venuta dopo.', fonte: ['OpenStreetMap', 'https://www.openstreetmap.org/search?query=Via%20Oliviero%20Bonatti%20Figline'] },
  { chi: 'Oliviero Buccianti', cosa: 'Un piazzale a Poggio alla Croce, lungo la provinciale 56', comune: 'figline-e-incisa-valdarno', anno: '2026', certa: true,
    nota: 'Intitolato l\'11 ottobre 2026 al partigiano «Bistecchino» della brigata Sinigaglia, ucciso a Pian d\'Albero il 20 giugno 1944 a 18 anni. La proposta è venuta anche da un gruppo di abitanti della frazione.', fonte: ['Valdarno Oggi, 9 ottobre 2026', 'https://valdarnooggi.it/poggio-alla-croce-domenica-11-ottobre-intitolazione-di-una-piazza-ad-oliviero-buccianti/'] },
  { chi: 'Le donne della Resistenza e le vedove dell\'eccidio', cosa: 'Le vie del borgo di Castelnuovo d\'Avane', comune: 'cavriglia', anno: '2026', certa: true,
    nota: 'Per il 25 aprile 2026 il Comune ha intitolato le vie del borgo alle donne decorate al valor militare, come Irma Bandiera, Ines Bedeschi e Gabriella Degli Esposti, e alle vedove dell\'eccidio del 4 luglio 1944.', fonte: ['Valdarno Oggi, 25 aprile 2026', 'https://valdarnooggi.it/cavriglia-in-occasione-del-25-aprile-il-comune-dedica-le-vie-del-borgo-davane-alle-donne-della-resistenza/'] },
];
/* traduzioni inglesi di INTIT, nello stesso ordine: [cosa, nota] */
const INTIT_EN = [
  ['A street in the Camonti village', 'In 1972 the Cavriglia council decided to name a street of the new Camonti village after him.'],
  ['Via Famiglia Einstein, at Bombone', 'The municipality of Rignano named a street after the Einstein family (the source does not give the exact name).'],
  ['The piazzetta don Dante, at Pratovalle', 'A sign remembers the parish priest of Faeto and Pratovalle, «killed on 11 July 1944 by an SS patrol, for not revealing the names of the people he was protecting». He is buried in the Pratovalle cemetery.'],
  ['The Nina Mazzetti, Luce and Cicci Einstein garden, at Bombone', 'The garden bears the full names of the three women of the family killed at Il Focardo on 3 August 1944.'],
  ['The square of Cascia and a plaque', 'The square bears her name. In May 2016 a plaque was placed in front of the house where she was arrested, in memory of her and of her children deported to Auschwitz.'],
  ['The Carabinieri station of Montevarchi and a plaque in the Levane cemetery', 'Station named in 2004. On 11 August 2025 the Istituto del Nastro Azzurro remembered him at Levane, eighty years after his death.'],
  ['The ANPI section of Figline Valdarno', 'Aronne, aged 14, was hanged at Sant\'Andrea a Campiglia with his father Norberto after the attack on Pian d\'Albero.'],
  ['The primary school of Figline, in via Martiri Cavicchi', 'The street remembers the Cavicchi killed at Pian d\'Albero: Aronne, his father Norberto and his grandfather Giuseppe. The primary school in the street is named after Aronne, and a stone in the garden remembers him as «killed with his family by the Nazis on 20 June 1944, only 12 years old». The Atlas of massacres and the Partigiani d\'Italia database give his date of birth as 26 June 1929: he was 14, and would have turned 15 six days later.'],
  ['A plaque «In memory of Guido Vestri, first mayor of Montevarchi after the Liberation»', ''],
  ['A memorial stone at Cavriglia', 'Soviet partisan, gold medal for military valour, killed at Secciano on 8 July 1944. The description of the photo on Wikimedia Commons places the stone in a park named after him.'],
  ['Piazza Ezio Rotondi, at Moncioni', 'A square with his full name exists in his municipality, but we have found no source saying explicitly that it is dedicated to him.'],
  ['Via Gino Fabbri', 'A street with his full name exists at Terranuova, but we have found no source saying explicitly that it is dedicated to him.'],
  ['Streets in Arezzo and Florence, a school at Quarata (Arezzo)', 'Gold medal for military valour, husband of Carolina Lombroso.'],
  ['A nursery school and a lecture room of the Faculty of Letters (University of Siena, Arezzo campus); the song «Storia di Modesta Rossi» by Casa del Vento (2004)', 'Courier of the «Renzino» band, born at San Martino d\'Ambra (Bucine), gold medal for military valour. Her biography says these things are named after her «among others»: the list is incomplete.'],
  ['A street in Rome and streets in Albania, including at Peshkopi', ''],
  ['Piazza Licio Nencetti at Talla (Casentino)', ''],
  ['Via Oliviero Bonatti, at Gaville', 'The street is in the village where he was born. In 2019 «Microstudi» no. 60 wrote that proposals to name a street after him had come to nothing: the street came later.'],
  ['A square at Poggio alla Croce, along provincial road 56', 'Named on 11 October 2026 after the Sinigaglia brigade partisan «Bistecchino», killed at Pian d\'Albero on 20 June 1944 aged 18. The proposal came partly from a group of local residents.'],
  ['The streets of the village of Castelnuovo d\'Avane', 'For 25 April 2026 the municipality named the village streets after women decorated for military valour, such as Irma Bandiera, Ines Bedeschi and Gabriella Degli Esposti, and after the widows of the massacre of 4 July 1944.'],
];
const NAZ_EN = { 'Don Giovanni Minzoni': 'Parish priest of Argenta, killed by Fascist squads on 23 August 1923.',
  'Giacomo Matteotti': 'Socialist member of parliament, kidnapped and killed by a Fascist squad in Rome on 10 June 1924.',
  'Giovanni Amendola': 'Liberal member of parliament, died in Cannes in 1926 from the beatings of Fascist squads. A street called only «Amendola» may also remember his son Giorgio, Communist leader and partisan.',
  'Piero Gobetti': 'Publisher and writer from Turin, died in exile in Paris in 1926 after attacks by Fascist squads.',
  'Antonio Gramsci': 'Founder of the Communist Party of Italy, sentenced by the Special Tribunal, died in Rome in 1937 after eleven years in prison.',
  'Carlo e Nello Rosselli': 'Carlo founded Giustizia e Libertà. The two brothers were killed in France on 9 June 1937 by Cagoule hitmen acting for the Fascist regime.',
  'Fratelli Cervi': 'Seven brothers shot by the Fascists at Reggio Emilia on 28 December 1943.',
  'Bruno Buozzi': 'Socialist trade unionist, killed by the Germans at La Storta, on the edge of Rome, on 4 June 1944.' };
const intitTable = list => list.length ? table(['Persona', 'Che cosa porta il suo nome', 'Dove', 'Fonte'], list.map(x => [`<b>${esc(x.chi)}</b>`,
  `${esc(x.cosa)}${x.anno ? ` (${esc(x.anno)})` : ''}${x.certa ? '' : ' <span class="tag dv">da confermare</span>'}${x.nota ? `<br><span class="src">${esc(x.nota)}</span>` : ''}`,
  x.comune ? `<a href="comune-${x.comune}.html">${esc(COMUNI.find(c => c.slug === x.comune).nome)}</a>` : esc(x.fuori) + ' <span class="src">(fuori dal Valdarno)</span>',
  `<a href="${esc(x.fonte[1])}" rel="noopener">${esc(x.fonte[0])}</a>`])) : '';
const intitInvito = `<p class="src">Conosci altre vie, scuole, circoli, premi o lapidi intitolati a queste persone? <a href="contatti.html">Segnalacelo</a>, con una foto o un riferimento: lo aggiungeremo con la sua fonte.</p>`;

const sec = (titolo, html, id) => html ? `<h2 class="sub" id="s-${id || slug(titolo)}">${esc(titolo)}</h2>\n${html}\n` : '';
const tl = rows => rows.length ? `<ol class="tl">${rows.map(([d, t, s]) => `<li${s ? ' class="s"' : ''}><time>${esc(d)}</time><p>${t}</p></li>`).join('')}</ol>` : '';
const table = (head, rows) => rows.length ? `<div class="tscroll"><table class="stack"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const pdaLink = (gi, p) => { const e = PDA[`${gi}|${p.n}`]; if (!e) return '';
  return `<span class="src pdi">${e.verificato ? '' : 'Omonimo da verificare: '}<a href="${esc(e.url)}" rel="noopener">scheda nello schedario Partigiani d'Italia</a>${e.nato ? ` (nato ${/^\d{4}$/.test(e.nato) ? 'nel ' : /^(8|11) /.test(e.nato) ? "l'" : 'il '}${esc(e.nato)}${e.luogo ? ', ' + esc(e.luogo) : ''})` : ''}</span>`; };
const names = (g, open) => { const gi = D.people.indexOf(g); return `<details class="grp" id="g-${slug(g.t.split(',')[0])}"${open ? ' open' : ''}><summary><b>${esc(g.t)}</b> <span class="src">· ${g.list.length} ${g.list.length === 1 ? 'nome' : 'nomi'} · ${esc(g.s)}</span></summary><ul class="names">${g.list.map(p => `<li><b>${esc(p.n)}</b>${p.a ? `, ${esc(p.a)} anni` : ''}${p.x ? `<span>${esc(p.x)}</span>` : ''}${pdaLink(gi, p)}</li>`).join('')}</ul></details>`; };
const omap = pts => pts.length ? `<div class="omap" data-pts="${esc(JSON.stringify(pts))}"></div>` : '';
/* testimonianze e schede dell'Atlante (ricerca dicembre 2026, tools/ricerche-LEGGIMI.md) */
const rj = f => fs.existsSync(path.join(__dirname, f)) ? JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8')) : [];
const ESCLUSE = ['Ada Biondi', 'Ernesto Poggi']; // collegamento non verificato / fonte contraddittoria
const TESTI = rj('testimonianze.json').filter(t => !ESCLUSE.some(n => t.chi.startsWith(n)));
const ATL = rj('atlante-note.json').filter(a => a.slug && /per intero/.test(a.letto || ''));
const PIETRE = (rj('pietre.json').pietre) || [];
const testiHtml = (sl) => {
  const tt = TESTI.filter(t => t.slug === sl), a = ATL.find(x => x.slug === sl);
  if (!tt.length && !a) return '';
  const nota = t => t.nota && !/pista|assegnat|Verificata|strage-|agente/i.test(t.nota) ? ' ' + esc(t.nota) : '';
  const nome = t => esc(t.chi.split(',')[0]);
  const det = t => esc(t.chi.split(',').slice(1).join(',').trim());
  const fonte = t => `<a href="${esc(t.url)}" rel="noopener">${esc(t.fonte)}</a>`;
  let h = '';
  const cit = tt.filter(t => t.tipo === 'citazione'), par = tt.filter(t => t.tipo !== 'citazione');
  h += cit.map(t => `<figure class="testi"><blockquote><p>«${esc(t.citazione)}»</p></blockquote><figcaption><b>${nome(t)}</b>${det(t) ? `, ${det(t)}` : ''}.<span class="src"> ${esc(t.contesto)}.${nota(t)}</span> <span class="src">Fonte: ${fonte(t)}.</span></figcaption></figure>`).join('');
  if (par.length) h += `<h3>Altri racconti, in sintesi</h3><p class="src">Riassunti nostri, non parole dei testimoni: rimandiamo alla fonte per il testo originale.</p><ul class="testisin">${par.map(t => `<li><b>${nome(t)}</b>${det(t) ? ` (${det(t)})` : ''}. ${esc(t.citazione)} ${nota(t) ? `<span class="src">${nota(t)}</span> ` : ''}<span class="src">Fonte: ${fonte(t)}.</span></li>`).join('')}</ul>`;
  if (a) {
    const vid = (a.testimonianze_citate || []).map(x => x.match(/^Intervista a ([^,]+), (\d{4}),? (https?:\S+)/)).filter(Boolean);
    if (vid.length) h += `<h3>Da ascoltare</h3><ul class="testisin">${vid.map(m => `<li>Intervista video a <b>${esc(m[1])}</b> (${m[2]}), archivio ANPI Bagno a Ripoli: <a href="${esc(m[3])}" rel="noopener">guarda</a>.</li>`).join('')}</ul>`;
    h += `<p class="src">La scheda completa dell'Atlante delle stragi naziste e fasciste in Italia (${esc(a.compilatori)}), con testimonianze e fonti d'archivio: <a href="${esc(a.url_pdf)}" rel="noopener">${esc(a.scheda)} (PDF)</a>.</p>`;
  }
  return h;
};
// approfondimenti sui reparti responsabili, per pagina di strage
/* carte segnalate da inventari, non ancora consultate */
const ARCH = {
  'strage-cavriglia': `<p>Il MINE, Museo delle miniere e del territorio di Cavriglia, conserva un fondo di cartelle sugli eccidi del luglio 1944 e sulla storia delle miniere. Il sommario del fondo segnala documenti che non abbiamo ancora potuto leggere e che chi fa ricerca può chiedere al museo.</p><ul><li>I testi di due trasmissioni di Radio Londra: «German ferocity in Valdarno», del 19 ottobre 1944, e «Italian Correspondent», del giorno dopo.</li><li>L'intervista al vescovo di Fiesole Giovanni Giorgis «Come la barbarie tedesca infierì nel Valdarno», uscita su «Il Popolo» il 12 novembre 1944. Del vescovo ci sono anche il resoconto «Dopo un doloroso pellegrinaggio», nel Bollettino ufficiale della diocesi, e la lettera pastorale per la Quaresima 1945 «Sotto il torchio della tribolazione».</li><li>Undici cronache e diari di sacerdoti su Castelnuovo, Massa, Meleto, San Cipriano, San Martino e Cavriglia, e le notizie sugli eccidi del 4 e dell'11 luglio tratte dal «Liber Chronicus» della chiesa di San Donato a Castelnuovo, trascritte da Emilio Polverini.</li><li>Tredici lettere di don Narciso Polvani, pievano di San Pancrazio, al vescovo, scritte fra il 10 luglio e il 9 settembre 1944, con le sue cronache dei mesi da luglio a novembre.</li><li>La relazione del sindaco Priamo Bigiandi «Notizie sugli eccidi fatti dai tedeschi in questo Comune», del 4 marzo 1947.</li><li>Le 205 richieste di sentenza per trascrivere l'atto di morte di chi era morto nel 1944 senza che il decesso fosse denunciato, in copia dall'archivio storico del Comune di Cavriglia.</li></ul><p class="src">Fonti: sommario dei contenuti delle cartelle del fondo sulla guerra e sulle miniere, MINE, Museo delle miniere e del territorio di Cavriglia, cartelle A2.05, A3.01, A3.02 e A3.05.</p>`,
};
const RESP = {
  'strage-cavriglia': `<h3>I reparti, secondo la ricerca di Carlo Gentile (1998)</h3>
<p>Nel 1998 lo storico Carlo Gentile ha confrontato l'inchiesta britannica del 1944 (fascicolo WO 204/11477) con i documenti tedeschi. Gli inquirenti inglesi avevano attribuito «al di là di ogni ragionevole dubbio» le stragi di Castelnuovo dei Sabbioni, Le Màtole, Poggio alle Valli, Corneto e San Pancrazio di Cavriglia a un reparto motorizzato di circa settanta uomini, arrivato verso il 25 giugno a Terranuova Bracciolini e comandato da un ufficiale che i testimoni chiamano «Wolf», mai identificato. Del reparto faceva parte Rudolf Groner, nato nel 1921 nell'Alta Slesia, che davanti a dei civili ammise di aver preso parte alla strage di Castelnuovo. Gentile lo colloca nella 3ª compagnia autotrasporti delle truppe dei rifornimenti della «Hermann Göring», la stessa sospettata per Civitella. Il comando era a Bagno a Ripoli, nelle ville Silvano e Cattani, agli ordini del maggiore che guidava tutti i rifornimenti della divisione.</p>
<p>Il maggiore «Seiler», arrivato il 1° luglio a Montegonzi con un centinaio di uomini (un'ottantina secondo il priore Grifoni), negli elenchi della divisione non compare: per Gentile potrebbe essere lo stesso comandante dei rifornimenti. La sera del 3 luglio dodici camion di soldati presero alloggio a Santa Barbara, tra San Giovanni e Meleto. Bruno Sabelli, impiegato delle miniere, raccontò agli inglesi che all'alba del 4 un sottufficiale tedesco disegnò la pianta di Meleto, poi copiata e consegnata ai capisquadra. La sera un maresciallo che i testimoni chiamano «Rudolf Fraulein» suonava la fisarmonica e piangeva: «Oggi abbiamo ucciso 80 innocenti a Meleto». Sulle buste lasciate dai soldati c'era il numero di posta militare della 4ª compagnia del battaglione genio della divisione.</p>
<p>I quattro uomini uccisi a San Martino il 4 luglio furono opera di un altro reparto, la compagnia di guardia del comando del LXXVI corpo d'armata corazzato: una trentina di uomini al comando del tenente Gerhard Danisch, alcuni dei quali italiani in divisa tedesca. Era arrivata il 29 giugno a San Cipriano, dove il 2 luglio si stabilì il comando del corpo d'armata. Gentile conta quel giorno 97 uccisi a Meleto, 75 a Castelnuovo (l'Atlante 93 e 74) e 30 nelle altre località colpite, compresa Badia a Ruoti nel comune di Bucine: in tutto più di duecento persone.</p>
<p class="src">Fonte: C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, ottobre 1998, pp. 12 e 32–36, sulla base di Public Record Office, WO 204/11477.</p>`,
  'strage-san-pancrazio': `<h3>Prima e dopo il 29 giugno, secondo Carlo Gentile (1998)</h3>
<p>Il 19 giugno il comando del LXXVI corpo d'armata corazzato assegnò alla Feldgendarmerie della «Hermann Göring», per i suoi spostamenti, la strada da Monte San Savino a Bucine per Montealtuzzo e San Pancrazio. Il 21 giugno, al Molino di Verniana, i partigiani ferirono gravemente un maresciallo motociclista del reparto, Otto Fabri, che morì in un ospedale di Varese all'alba del 29 giugno, il giorno della strage; il rapporto tedesco sulle perdite indica come luogo dello scontro San Pancrazio. Il 23 giugno a Montealtuzzo ci fu un altro scontro, a cui presero parte anche soldati del reggimento corazzato accantonati a San Giovanni Valdarno. Dalla sera del 28 il reparto di Heinz Barz aveva il comando nella villa Carletti di Monte San Savino. Secondo la scheda della Provincia di Arezzo, il 28 giugno un reparto della «Hermann Göring» entrò nella villa e arrestò tutta la famiglia e chiunque vi arrivasse, accusati di antifascismo e di aiutare i prigionieri alleati. Il figlio Luigi Carletti, sottotenente di artiglieria contraerea tornato a casa dopo l'8 settembre e organizzatore dei partigiani della zona, era in casa per procurare rifornimenti al suo gruppo. Fu torturato per giorni perché rivelasse i nomi dei compagni e il 2 luglio fu portato in un bosco e fucilato. Il corpo fu ritrovato nove giorni dopo. Il padre riuscì a fuggire nella notte del 30 giugno, la madre e la sorella furono portate in carcere a Firenze e si salvarono. La scheda si basa sulle deposizioni firmate di testimoni imprigionati nella villa, consegnate al CLN di Monte San Savino.</p>
<p>Nella villa furono portati gli uomini di San Pancrazio lasciati in vita. Alfredo Serboli, addetto alla manutenzione delle linee elettriche del Valdarno, e Aldo Sebastiani, sfollato da Siena, furono risparmiati. Secondo Gentile altri cinque uomini ebbero salva la vita perché accettarono di dare informazioni sui partigiani, e tutti, tranne uno che riuscì a fuggire subito, finirono alla villa. Non ne riportiamo i nomi. Il racconto della figlia di uno di loro, tra le testimonianze di questa pagina, dice invece che il padre scappò dalla piazza scavalcando il muro del giardino della fattoria. Gentile conta 60 uccisi a San Pancrazio nel testo e 68 uomini e 4 donne nella tabella in appendice.</p>
<p class="src">Fonte: C. Gentile, <i>Le stragi del 1944 in provincia di Arezzo ed i loro perpetratori</i>, Colonia, ottobre 1998, pp. 11, 20, 22–25 e 40, sulla base di Public Record Office, WO 204/11479, e degli elenchi delle perdite della Deutsche Dienststelle.</p>`,
};
const procHtml = (sl) => {
  const a = ATL.find(x => x.slug === sl);
  if (!a || !(a.procedimenti || []).length) return '';
  return `<h3>I procedimenti, secondo la scheda dell'Atlante</h3><ul class="testisin">${a.procedimenti.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` + (a.note_sulla_memoria ? `<p class="src">Sulla memoria, dalla stessa scheda: «${esc(a.note_sulla_memoria)}»</p>` : '');
};
/* lapidi, cippi e monumenti della seconda guerra mondiale dal censimento «Pietre della Memoria»
   (tools/pietre-memoria.json, ricavato dalle schede pubbliche di www.pietredellamemoria.it) */
const PDM = rj('pietre-memoria.json');
/* rassegna stampa: articoli online verificati (tools/stampa.json), per pagina */
const STAMPA = rj('stampa.json');
const MESI = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const dataIt = d => { const [y, m, g] = String(d || '').split('-'); return [g ? +g : '', m ? MESI[+m - 1] : '', y || ''].filter(Boolean).join(' '); };
const stampaLi = a => `<li><a href="${esc(a.url)}" rel="noopener">${esc(a.titolo)}</a><span class="st">${esc(a.testata)}${a.data ? ', ' + dataIt(a.data) : ''}</span>${a.riassunto ? `<p>${esc(a.riassunto)}</p>` : ''}</li>`;
const stampaOrd = l => [...l].sort((a, b) => String(b.data || '').localeCompare(String(a.data || '')));
const CENS = JSON.parse(fs.readFileSync(path.join(__dirname, 'censimenti.json'), 'utf8'));
const VIDEO = JSON.parse(fs.readFileSync(path.join(__dirname, 'video.json'), 'utf8'));
const videoLi = v => `<li><a href="${esc(v.url)}" rel="noopener">${esc(v.titolo)}</a><span class="st">${esc(v.tipo)} · ${esc(v.autore)}${v.anno ? ', ' + esc(v.anno) : ''}${v.durata ? ' · ' + esc(v.durata) : ''} · ${esc(v.dove)}</span><p>${esc(v.riassunto)}</p></li>`;
const VIDEO_NOTA = '<p class="src">I link portano a YouTube e ad altri siti esterni: il sito non incorpora video, per non caricare servizi di terze parti. Conosci altri video o documentari? <a href="contatti.html">Segnalaceli</a>.</p>';
const videoHtml = pg => { const l = VIDEO.filter(v => v.pagine.includes(pg)); return l.length ? `<ul class="stampa video">${l.map(videoLi).join('')}</ul>${VIDEO_NOTA}` : ''; };
const stampaHtml = pg => { const l = stampaOrd(STAMPA.filter(a => a.pagina === pg)); return l.length ? `${lista(l.length, `<ul class="stampa">${l.map(stampaLi).join('')}</ul>`)}<p class="src">I riassunti riportano cifre e date come le scrivono gli articoli, che a volte non coincidono con quelle delle nostre schede. Articoli pubblicati online da altre testate: i link portano ai loro siti, che potrebbero spostarli o rimuoverli. Ne conosci altri? <a href="contatti.html">Segnalaceli</a>.</p>` : ''; };

const THUMBS = new Set();
const tUrl = f => { THUMBS.add(f); return 'img/t/' + esc(f.replace(/\.[a-z]+$/i, '.webp')); };
const tDim = (w, h) => { const tw = Math.min(640, w); return [tw, Math.round(h * tw / w)]; };
const imgSet = (file, w, h, n) => { const [tw] = tDim(w, h); return w <= 640 ? `src="img/${esc(file)}"` : `src="img/${esc(file)}" srcset="${tUrl(file)} ${tw}w, img/${esc(file)} ${w}w" sizes="${n === 1 ? '(max-width: 1280px) 100vw, 1240px' : '(max-width: 700px) 100vw, 600px'}"`; };
const FOTO_FILE = {}; for (const v of Object.values(foto)) if (Array.isArray(v)) for (const f of v) FOTO_FILE[f.file] = f;
const pmFoto = x => { const c = x.fotocred; if (!c) { const f = x.foto && FOTO_FILE[x.foto]; if (!f) return '';
  return `<figure class="pmf"><a href="img/${esc(f.file)}"><img src="${tUrl(f.file)}" alt="${esc(f.alt)}" width="${tDim(f.w, f.h)[0]}" height="${tDim(f.w, f.h)[1]}" loading="lazy" decoding="async"></a><figcaption class="src">Foto: ${esc(f.autore)}, <a href="${esc(f.licurl || f.pagina)}" rel="noopener">${esc(f.licenza)}</a>, ${f.pagina ? `da <a href="${esc(f.pagina)}" rel="noopener">${esc(f.fonte || 'Wikimedia Commons')}</a>` : 'concessa al sito'}</figcaption></figure>`; }
  return `<figure class="pmf"><a href="img/${esc(x.foto)}"><img src="${tUrl(x.foto)}" alt="${esc(x.titolo)}" width="${tDim(c.w, c.h)[0]}" height="${tDim(c.w, c.h)[1]}" loading="lazy" decoding="async"></a><figcaption class="src">Foto: ${esc(c.autore)}, <a href="${esc(c.licurl)}" rel="noopener">${esc(c.licenza)}</a>, da <a href="${esc(c.pagina)}" rel="noopener">${esc(c.fonte)}</a></figcaption></figure>`; };
const pdmLoc = (x, nome) => { let f = (x.frazione || '').replace(/^(frazione|località|loc\.)\s+/i, '').replace(/^Castel Nuovo/, 'Castelnuovo').trim(); if (!f || f.startsWith(nome + ',') || f === nome) return ''; return f.replace(/ Valdarno$/, '').replace(/^Matole - .*/, 'Le Màtole'); };
const pdmDi = sl => { const nome = (COMUNI.find(c => c.slug === sl) || {}).nome || ''; return PDM.filter(x => x.comune === sl).map((x, i) => [pdmLoc(x, nome), i, x]).sort((a, b) => (a[0] === '' ? 0 : 1) - (b[0] === '' ? 0 : 1) || a[0].localeCompare(b[0], 'it') || a[1] - b[1]).map(r => r[2]); };
const pdmHtml = sl => {
  const L = pdmDi(sl); if (!L.length) return '';
  const isc = x => x.iscrizione ? `<details class="isc"><summary>${esc(x.iscrizione.split('\n').slice(0, 2).join(' ').slice(0, 70))}…</summary><p>${esc(x.iscrizione).replace(/\n/g, '<br>')}</p>${x.verifica ? `<p class="src">${esc(x.verifica)}</p>` : ''}</details>` : '';
  return `<p>${L.length === 1 ? 'Una lapide o un monumento censito' : `${L.length} tra lapidi, cippi e monumenti censiti`} nel Comune per ${L.some(x => /1921/.test(x.titolo)) ? 'le violenze fasciste del 1921, ' : ''}la seconda guerra mondiale e la Resistenza, con il testo inciso quando è stato trascritto.</p>` +
    table(['Memoria', 'Dove', 'Testo inciso'], L.map(x => [`<a href="${esc(x.url)}" rel="noopener">${esc(x.titolo)}</a>${x.data ? `<br><span class="src">posata: ${esc(x.data)}</span>` : ''}${pmFoto(x)}`, esc([(x.frazione || '').replace(/^frazione\s+/i, ''), x.indirizzo].filter(Boolean).join(', ')) + (x.luogo ? `<br><span class="src">${esc(x.luogo)}</span>` : ''), isc(x)])) +
    `<p class="src">Fonte: <a href="https://www.pietredellamemoria.it/" rel="noopener">Pietre della Memoria</a>, censimento delle lapidi e dei monumenti delle guerre del Novecento, con schede compilate da scuole e volontari. Elenco ricavato a dicembre 2026: se manca una lapide non ancora censita, <a href="contatti.html">segnalacela</a>.${L.some(x => x.url.startsWith('https://memo.anpi.it')) ? ` Le memorie che Pietre della Memoria non ha censito vengono da <a href="https://memo.anpi.it/" rel="noopener">MEMO</a>, il censimento dei monumenti della Resistenza curato dall'ANPI (dati e foto con licenza CC BY 4.0): il titolo porta alla sua scheda, e la trascrizione segue la sua regola, con i nomi in maiuscolo e il resto in minuscolo.` : ''}</p>`;
};
const fotoHtml = (key, en) => {
  const fs_ = Array.isArray(key) ? key : foto[key]; if (!fs_ || !fs_.length) return '';
  return `<div class="fotos n${fs_.length}">${fs_.map(f => { const alt = en && f.alt_en ? f.alt_en : f.alt; return `<figure><img ${imgSet(f.file, f.w, f.h, fs_.length)} alt="${esc(alt)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async"><figcaption class="cap">${esc(alt)}. ${en ? 'Photo' : 'Foto'}: ${esc(f.autore)}, <a href="${esc(f.licurl || f.pagina)}" rel="noopener">${esc(en && f.licenza === 'Pubblico dominio' ? 'Public domain' : f.licenza)}</a>, ${f.pagina ? `${en ? 'from' : 'da'} <a href="${esc(f.pagina)}" rel="noopener">${esc(f.fonte || 'Wikimedia Commons')}</a>` : (en ? 'given to this site' : 'concessa al sito')}.</figcaption></figure>`; }).join('')}</div>`;
};
const cards = items => `<div class="chgrid">${items.map(([h, kk, b, d]) => `<a class="ch" href="${h}"><span class="kk">${esc(kk)}</span><b>${esc(b)}</b><span class="d">${esc(d)}</span><span class="go">Apri →</span></a>`).join('')}</div>`;
const evRows = kws => D.ev.filter(e => has(e[2], kws)).map(e => [e[0], esc(e[2]), e[1] === 'stragi']);
const jRows = kws => D.J.filter(j => has(j[1], kws)).map(j => [j[0], esc(j[1]), false]);
const calRows = kws => D.CAL.filter(c => has(c[2] + ' ' + c[3], kws)).map(c => [/^\d/.test(String(c[1])) ? `${c[1]} ${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][c[0]]}` : String(c[1]).replace('mag–giu', 'tra maggio e giugno'), `<b>${esc(c[2])}</b> · ${esc(c[3])}`]);
const opereRows = kws => D.O.filter(o => has(o.join(' '), kws)).map(o => [esc(o[0]), `<b>${esc(o[1])}</b><br><span class="src">${esc(o[2])}</span>`, esc(o[3])]);
/* luoghi con una sezione dedicata in un'altra pagina: il nome diventa un collegamento */
const LUOGO_LINK = { 'Ex campo PG 82': ['campo-laterina.html', 'en-campo-laterina.html'] };
const luogoNome = (n, en) => LUOGO_LINK[n] ? `<b><a href="${LUOGO_LINK[n][en ? 1 : 0]}">${esc(n)}</a></b>` : `<b>${esc(n)}</b>`;
const luoghiRows = list => list.map(i => D.luoghi[i]).filter(Boolean).map(l => [luogoNome(l[0]), esc(l[1]) , esc(l[2]), esc(l[3])]);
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
  const cNome = main.comune.replace(/ \(\w+\)$/, ''), dTit = /\d{4}/.test(S.titolo) ? (S.titolo.includes(cNome) ? S.titolo : `${S.titolo} (${cNome})`) : `${S.titolo} (${main.data}, ${main.comune.replace(/ \(\w+\)$/, '')})`;
  const desc = [`${dTit}: cosa accadde, ${main.n} vittime con i loro nomi, i responsabili, i processi, i luoghi della memoria e le fonti.`, `${dTit}: cosa accadde, ${main.n} vittime con i loro nomi, i responsabili, i processi e le fonti.`, `${dTit}: cosa accadde, i nomi delle ${main.n} vittime, i processi e le fonti.`].map(d => d.replace(/\s+/g, ' ')).find(d => d.length <= 160) || `${dTit}: i nomi delle ${main.n} vittime e le fonti.`;
  const jt = D.JT.filter(r => has(r[0], S.kw));
  let body = '';
  body += st.map((x, i) => `<article class="strage" id="s-${slug(x.nome)}"><div class="when">${esc(x.data)} · ${esc(x.comune)}</div>${st.length > 1 ? `<h2>${esc(x.nome)}</h2>` : ''}<div class="n">${x.n}<small>vittime${x.nota ? ' · ' + esc(x.nota) : ''}</small></div><p>${esc(x.testo)}</p>${x.diverg ? `<p class="src"><b>Divergenze:</b> ${esc(x.diverg)}</p>` : ''}<p class="src"><b>Fonti:</b> ${esc(x.fonti)}</p></article>`).join('\n');
  body += fotoHtml(S.slug);
  if (WIKI[S.slug]) body += `<p class="src">Su Wikipedia: <a href="${WP + WIKI[S.slug]}" rel="noopener">${decodeURIComponent(WIKI[S.slug]).replace(/_/g, ' ').replace(/"([^"]*)"/g, '«$1»')}</a>.</p>`;
  if (RESP[S.slug]) body += sec('La ricostruzione di Carlo Gentile', RESP[S.slug], 'ricostruzione');
  body += sec('Dove', omap(pts) + (pts.length ? '' : ''), 'dove');
  body += sec(`Le vittime: ${nNomi} nomi`, `<p>Gli elenchi nominativi dell'Atlante delle stragi naziste e fasciste in Italia, con età e, dove la fonte lo dice, mestiere o circostanze. Tutte le vittime della valle sono nell'<a href="nomi.html">albo dei nomi</a>.</p>` + (groups.some(g => g.list.some(p => PDA[`${D.people.indexOf(g)}|${p.n}`])) ? `<p class="src">Alcune vittime hanno una scheda nello <a href="${PDI_HOME}" rel="noopener">schedario Partigiani d'Italia</a>: dopo la guerra le famiglie o i Comuni chiesero per loro il riconoscimento. Il collegamento compare quando nome ed età coincidono; «omonimo da verificare» quando manca l'età o la data di nascita e il confronto non è possibile. Quando l'età dell'elenco supera di un anno quella che risulta dalla data di nascita lo scriviamo accanto al nome: in questi casi l'età dell'elenco corrisponde alla differenza fra il 1944 e l'anno di nascita, senza contare se il compleanno era già passato.</p>` : '') + groups.map(g => names(g, groups.length === 1 && g.list.length < 60)).join(''), 'vittime');
  body += sec('Testimonianze', testiHtml(S.slug), 'testimonianze');
  body += sec('Chi fu e cosa ne seguì', table(['Episodio', 'Reparto', 'Esito giudiziario'], jt.map(r => r.map(esc))) + tl(jRows(S.kw)) + procHtml(S.slug) + (jt.length || jRows(S.kw).length ? `<p class="src">Le indagini e i processi sono raccontati nella pagina <a href="giustizia.html">Giustizia</a>.</p>` : ''), 'giustizia');
  body += sec('Cronologia', tl(evRows(S.kw).filter(r => !/19[1-3][0-9]/.test(r[0]))), 'cronologia');
  body += sec('Luoghi della memoria', table(['Luogo', 'Comune', 'Cosa si ricorda', 'Ricorrenza'], luoghiRows(S.luoghi)) + (calRows(S.kw).length ? `<h3>Anniversari</h3>` + table(['Data', 'Cerimonia'], calRows(S.kw)) : ''), 'luoghi');
  body += sec('Libri, film e testimonianze', table(['Tipo', 'Opera', 'Di che cosa parla'], opereRows(S.kw)), 'opere');
  if (ARCH[S.slug]) body += sec('Carte d\'archivio ancora da leggere', ARCH[S.slug], 'archivio');
  body += sec('Video e documentari', videoHtml(S.slug), 'video');
  body += sec('Sulla stampa', stampaHtml(S.slug), 'stampa');
  const altri = STRAGI.filter(o => o !== S);
  body += sec('Per continuare', cards([
    ...S.comuni.map(c => COMUNI.find(x => x.slug === c)).map(c => [`comune-${c.slug}.html`, 'Comune', c.nome, `Antifascismo, guerra e memoria a ${c.nome}.`]),
    ['stragi.html', 'Capitolo 4', 'Tutte le stragi', 'La mappa e la timeline delle stragi del 1944 nel Valdarno.'],
    ['episodi.html', 'Registro', 'Episodi', 'Ogni uccisione registrata dall\'Atlante nei Comuni della valle.'],
  ]) + `<p class="src">Altre stragi: ${altri.map(o => `<a href="${o.slug}.html">${esc(o.titolo)}</a>`).join(' · ')}.</p>`);
  const file = S.slug + '.html';
  const geo = sp[0] ? { '@type': 'GeoCoordinates', latitude: sp[0][5], longitude: sp[0][4] } : undefined;
  out[file] = page({ file, alt: 'en-' + file, title: [`${/\d{4}/.test(S.titolo) ? S.titolo : `${S.titolo} (${main.data})`}: vittime, storia e memoria`, `${/\d{4}/.test(S.titolo) ? S.titolo : `${S.titolo} (${main.data})`}: vittime e memoria`].find(t => t.length <= 70) || (/\d{4}/.test(S.titolo) ? S.titolo : `${S.titolo} (${main.data})`), desc, crumbs: [['stragi.html', 'Le stragi']],
    k: S.k, h1: S.titolo, lead: esc(`${main.comune}, ${main.data}. ` + (sp.length > 1 ? sp.map(r => `${r[1]}: ${r[7].charAt(0).toLowerCase() + r[7].slice(1)}`).join(' ') : (sp[0] ? sp[0][7] : st[0].testo.split(/(?<=\.) /)[0]))),
    figs: [[String(st.reduce((s, x) => s + (x === D.stragi[2] ? 0 : x.n), 0)), 'vittime secondo l\'Atlante delle stragi'], [String(nNomi), 'nomi nell\'elenco qui sotto'], dataFig(main.data, false)],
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
    const pers = D.pers.filter((p, i, a) => inC(p[1]) && a.findIndex(q => q[0] === p[0]) === i);
  const sp = D.spagna.filter(p => inC(p[1]));
  const cad = D.CAD.filter(c => inC(c[4]));
  const li = D.luoghi.map((l, i) => i).filter(i => has(D.luoghi[i][1], C.alias));
  const F = D.F.filter(f => inC(f[2]));
  const gruppi = D.people.map((g, i) => [g, i]).filter(([g, i]) => !albiConPagina.has(i) && g !== altriGroup && inC(g.t)).map(([g]) => g);
  const altri = altriGroup ? altriGroup.list.filter(p => inC(p.x)) : [];
  const SS = stragePer[C.slug] || [];
  const ptsSP = D.SP.filter(r => inC(r[1] + ', ' + r[2])).map(r => [r[5], r[4], `${r[1]}: ${r[3]} vittime, ${r[0]} 1944`, (STRAGI.find(S => S.idx.includes(r[6])) || {}).slug ? (STRAGI.find(S => S.idx.includes(r[6])).slug + '.html') : '']);
  const pts = [...ptsSP, ...ptsLuoghi(li), ...pdmDi(C.slug).filter(x => x.lat).map(x => [x.lat, x.lon, x.titolo, x.url])];
  comuneStats[C.slug] = { vitt, ep: ep.length, lib: lib[0], libs: lib };
  let body = '';
  if (C.nota) body += `<p class="src">${esc(C.nota)}</p>\n`;
  body += fotoHtml('comune-' + C.slug);
  { const CS = CENS.comuni.filter(x => x.pagina === C.slug), n = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const rep = nm => { const r = D.voto.find(v => v[0] === nm); return r ? r[1].toFixed(1).replace('.', ',') + '%' : '—'; };
    if (CS.length) body += sec('In cifre', `<p>${CS.length > 1 ? `Le righe seguono i Comuni com'erano allora, uniti in uno solo nel 2014. ` : ''}Gli abitanti ai censimenti (<a href="ventennio.html#v-popolazione">tutta la valle</a>), gli addetti all'industria nel 1927 (<a href="ventennio.html#v-industria">il censimento industriale</a>) e la quota di voti per la Repubblica al referendum del 2 giugno 1946 (<a href="dopo.html#dopo-voto">il voto</a>).</p>` +
      `<div class="tscroll"><table class="stack compatta"><thead><tr><th>Comune</th><th class="num">Abitanti 1921</th><th class="num">Abitanti 1936</th><th class="num">Abitanti 1951</th><th class="num">Addetti all'industria 1927</th><th class="num">Repubblica 1946</th></tr></thead><tbody>${CS.map(x => `<tr><td data-l="Comune">${esc(x.nome)}</td><td class="num" data-l="Abitanti 1921">${n(x.popolazione['1921'])}</td><td class="num" data-l="Abitanti 1936">${n(x.popolazione['1936'])}</td><td class="num" data-l="Abitanti 1951">${n(x.popolazione['1951'])}</td><td class="num" data-l="Addetti all'industria 1927">${n(x.industria1927.addetti)}</td><td class="num" data-l="Repubblica 1946">${rep(x.nome)}</td></tr>`).join('')}</tbody></table></div>` +
      `<p class="src">Fonti: censimenti della popolazione del 1921, 1936 e 1951 (popolazione residente); Istituto centrale di statistica, censimento industriale e commerciale del 15 ottobre 1927, vol. I; per il voto, i dati della pagina sul dopoguerra.</p>`, 'cifre'); }
  if (SS.length) body += sec('Le stragi del 1944', cards(SS.map(S => { const m = D.stragi[S.idx[0]]; const ms = S.idx.map(i => D.stragi[i]); const somma = ms.length > 1 && ms.every(x => !/totale/.test(x.nota || '')); return [S.slug + '.html', m.data, S.titolo, somma ? `${ms.reduce((a, x) => a + x.n, 0)} vittime: ${ms.map(x => `${x.n} a ${x.nome}`).join(', ')}` : `${m.n} vittime${m.nota ? ', ' + m.nota : ''}`]; })), 'stragi');
  body += sec(`Le uccisioni registrate: ${ep.length} ${ep.length === 1 ? 'episodio' : 'episodi'}, ${vitt} ${vitt === 1 ? 'vittima' : 'vittime'}`, ep.length ? `<p>Gli episodi di violenza nazista e fascista che l'Atlante delle stragi registra nel territorio del Comune, dalle fucilazioni di massa ai singoli contadini.${C.slug === 'figline-e-incisa-valdarno' ? ` Per Pian d'Albero l'Atlante conta 19 vittime, uccise dopo la cattura: i 9 partigiani caduti in combattimento sono nella pagina della strage, che arriva a 28.` : ''}</p>` + table(['Data', 'Luogo', 'Vittime'], ep.map(([d, l, n, id]) => [esc(d.includes('1944') ? 'maggio 1944' : d.replace('.', '/') + '/1944'), epLuogo(l, id), n === 'd' ? '<span class="src">doppione</span>' : n ? esc(n) : '<span class="src">n.d.</span>'])) : '', 'episodi');
  body += sec('Altre vittime', gruppi.map(g => names(g, true)).join('') + (altri.length ? names({ t: `Altri uccisi a ${C.nome}`, s: 'episodi con poche vittime, aprile–agosto 1944', list: altri }, true) : ''), 'vittime');
  body += sec('Dove', omap(pts), 'mappa');
  body += sec('La liberazione', lib.length ? lib.map(r => `<p><b>${esc(r[1])}</b>. ${esc(r[2])}</p>`).join('') : '', 'liberazione');
  body += sec('Partigiani caduti', table(['Nome', 'Età', 'Formazione', 'Data e luogo', 'Come morì'], cad.map(c => [`<b>${esc(c[0])}</b>${wiki(c[0])}`, esc(c[1]), linkForm(c[2]) || esc(c[2]), `${esc(c[3])}<br><span class="src">${esc(c[4])}</span>`, brev(c[5], c[0])])), 'caduti');
  body += sec('Le formazioni partigiane della zona', cards(F.map(f => [`formazione-${slug(f[0])}.html`, f[1], f[0], f[2]])), 'formazioni');
  const cpcl = CPCL.filter(x => x.c === C.slug);
  body += sec('Antifascisti perseguitati dal regime', table(['Nome', 'Nascita', 'Cosa accadde'], pers.map(p => [`<b>${esc(p[0])}</b>${wiki(p[0])}`, esc(p[1]), brev(p[2], p[0])])) + (cpcl.length ? `<p class="src">L'elenco completo dei ${cpcl.length} schedati nel Casellario politico centrale è <a href="#s-casellario">più sotto</a>. Vedi anche <a href="ventennio.html">Ventennio</a> e <a href="luoghi-regime.html">I luoghi del regime</a>.</p>` : ''), 'perseguitati');
  body += sec(`Schedati nel Casellario politico centrale: ${cpcl.length}`, cpcl.length ? `<p>Durante il fascismo la polizia teneva un fascicolo su chiunque fosse considerato un «sovversivo»: anarchici, socialisti, comunisti, repubblicani, antifascisti di ogni tendenza, molti emigrati all'estero per lavoro o per sfuggire alle violenze. Questi sono ${cpcl.length === 1 ? "l'unico nato" : `${/^(8|11)$/.test(String(cpcl.length)) ? 'gli' : 'i'} ${cpcl.length} nati`} a ${esc(C.nome)} che hanno un fascicolo nel Casellario politico centrale. ${(() => { const k = {}; cpcl.forEach(x => x.p.split(', ').filter(Boolean).forEach(t => k[t] = (k[t] || 0) + 1)); const e = Object.entries(k).sort((a, b) => b[1] - a[1]).filter(([, n]) => n > 1).slice(0, 4); return e.length ? `Le etichette della polizia più frequenti${cpcl.some(x => x.p.includes(', ')) ? ' (qualcuno ne ha due)' : ''}: ` + e.map(([t, n]) => `${n} ${t === 'anarchico' ? 'anarchici' : t === 'comunista' ? 'comunisti' : t === 'socialista' ? 'socialisti' : t === 'antifascista' ? 'antifascisti' : t === 'repubblicano' ? 'repubblicani' : t}`).join(', ') + '.' : ''; })()}</p>${lista(cpcl.length, cpcList(cpcl))}${cpcNota}` : '', 'casellario');
  const imil = IMIL.filter(x => x.c === C.slug && !x.altrove);
  const imiA = IMIL.filter(x => x.c === C.slug && x.altrove);
  if (imil.length) body += sec(`Internati militari morti in prigionia: ${imil.length}`, `<p>Dopo l'8 settembre 1943 i tedeschi catturarono centinaia di migliaia di soldati italiani e li chiusero nei Lager come «internati militari»: la maggior parte rifiutò di combattere per la Germania o per la Repubblica sociale. ${imil.length === 1 ? "Questo è l'unico nato" : `Questi sono ${/^(8|11)$/.test(String(imil.length)) ? 'gli' : 'i'} ${imil.length} nati`} a ${esc(C.nome)} che l'Albo degli internati militari caduti ricorda come morti in prigionia. Per la storia degli internati vedi la pagina <a href="deportati.html">Deportati</a>.</p>${lista(imil.length, imiList(imil))}${imiA.length ? `<p>Nati fuori dalla valle, ma legati a ${esc(C.nome)}:</p>${imiList(imiA)}<p class="src">Fonti: ${imiA.map(x => x.fonte).join('; ')}.</p>` : ''}${imiNota}`, 'imi');
  { const pp = PIETRE.filter(x => x.comune === C.nome);
    const ppFoto = pp.length ? Object.values(foto).flat().filter((f, i, all) => /pietra-inciampo/.test(f.file) && all.findIndex(g => g.file === f.file) === i && pp.some(x => f.file.includes(slug(x.nome).split('-').slice(-1)[0]))) : [];
    body += sec("Pietre d'inciampo", pp.length ? fotoHtml(ppFoto).replace('class="fotos ', 'class="fotos pietre ') + `<p>Le pietre d'inciampo sono piccole targhe d'ottone posate davanti all'ultima casa scelta liberamente dai deportati nei Lager nazisti. ${pp.length === 1 ? 'Qui ne è stata posata una' : `Qui ne sono state posate ${pp.length}`}, ${esc(pp[0].indirizzo)}, il ${(([y, m, d]) => `${+d} ${['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'][m - 1]} ${y}`)(pp[0].data_posa.split('-'))}.</p>` + table(['Nome', 'Iscrizione'], pp.map(x => [`<b>${esc(x.nome)}</b><br><span class="src">${esc(x.nascita_morte.replace(/ \(.*\)$/, ''))}</span>`, `<span class="iscr">${esc(x.iscrizione)}</span>`])) + `<p class="src">Fonte: <a href="${esc(pp[0].url)}" rel="noopener">${esc(pp[0].fonte)}</a>, che rimanda alla pagina del Comune. La storia degli ebrei sfollati nella valle è nella pagina <a href="deportati.html">Deportati</a>.</p>` : '', 'pietre'); }
  body += sec('Volontari nella guerra di Spagna', table(['Nome', 'Nascita', 'In Spagna e dopo'], sp.map(p => [`<b>${esc(p[0])}</b>`, esc(p[1]), brev(p[2], p[0])])), 'spagna');
  body += sec('Il voto del 2 giugno 1946', voto.length ? table(['Comune', 'Repubblica', 'Monarchia', 'PCI', 'PSIUP', 'DC'], voto.map(r => [esc(r[0]), ...r.slice(1).map((v, i) => (i === 0 ? '<b>' : '') + v.toFixed(2).replace('.', ',') + '%' + (i === 0 ? '</b>' : ''))])) + `<p class="src">Referendum istituzionale e Costituente. Vedi <a href="dopo.html">Il dopoguerra</a>.</p>` : '', 'voto');
  body += sec('Negli archivi', C.archivio || '', 'archivi');
  const pdl = PDL.filter(x => x.comune === C.slug);
  body += sec(`Nello schedario dei partigiani: ${pdl.length} nati nel Comune`, pdl.length ? `<p>Le persone nate a ${esc(C.nome)} che hanno una scheda nello schedario delle commissioni per il riconoscimento dei partigiani. Tra loro ci sono combattenti, patrioti che aiutarono la Resistenza e anche vittime civili.</p>${lista(pdl.length, pdlList(pdl))}${pdlNota}` : '', 'schedario');
  body += sec('Lapidi, cippi e monumenti', pdmHtml(C.slug), 'lapidi');
  { const ni = INTIT.filter(x => x.comune === C.slug).length; if (ni) body += sec('Nomi che restano', `<p>${ni === 1 ? 'Una via o un luogo del Comune porta' : `${ni} vie e luoghi del Comune portano`} il nome di persone ricordate nel sito: sono nella pagina <a href="cosa-resta.html">Cosa resta</a>, con la mappa della valle.</p>`, 'intitolazioni'); }
  body += sec('Luoghi della memoria', table(['Luogo', 'Comune', 'Cosa si ricorda', 'Ricorrenza'], luoghiRows(li)) + (calRows(kw).length ? '<h3>Anniversari</h3>' + table(['Data', 'Cerimonia'], calRows(kw)) : ''), 'luoghi');
  body += sec('Cronologia', tl(evRows(kw)), 'cronologia');
  body += sec('Video e documentari', videoHtml('comune-' + C.slug), 'video');
  body += sec('Sulla stampa', stampaHtml('comune-' + C.slug), 'stampa');
  body += sec('Per continuare', cards([['comuni.html', 'Comuni', 'Tutti i Comuni', 'Gli altri Comuni del Valdarno superiore.'], ['nomi.html', 'Albo', 'I nomi', 'Tutte le vittime delle stragi della valle.'], ['luoghi.html', 'Memoria', 'Luoghi', 'Sacrari, cippi, lapidi e itinerari.']]));
  const file = `comune-${C.slug}.html`;
  const cLib = lib[0] ? `, liberata ${libIt(lib[0][1])}` : '', cEp = ep.length ? `${vitt} vittime in ${ep.length} ${ep.length === 1 ? 'episodio' : 'episodi'}, ` : '';
  const desc = [`${C.nome} tra fascismo, Resistenza e stragi del 1944${cLib}: ${cEp}partigiani, antifascisti, luoghi della memoria e cronologia.`, `${C.nome} tra fascismo, Resistenza e stragi del 1944${cLib}: ${cEp}partigiani, antifascisti e luoghi della memoria.`, `${C.nome} dal fascismo al 1944${cLib}: ${cEp}partigiani, antifascisti e luoghi della memoria.`].find(d => d.length <= 160) || `${C.nome}${cLib}: ${cEp}partigiani e luoghi della memoria.`;
  out[file] = page({ file, title: [`${C.nome}: antifascismo, Resistenza e stragi del 1944`, `${C.nome}: Resistenza e stragi del 1944`].find(t => t.length <= 65), desc, crumbs: [['comuni.html', 'Comuni']],
    k: `Comune · provincia di ${C.prov}`, h1: `${C.nome} tra fascismo e Resistenza`,
    lead: esc(`La storia di ${C.nome} e delle sue frazioni dal 1919 al 1946: le vittime del 1944, i partigiani, gli antifascisti perseguitati, la liberazione e i luoghi dove oggi si ricorda.`),
    figs: [[String(vitt), 'vittime di violenze naziste e fasciste nel 1944 (Atlante delle stragi)'], (lib[0] ? libFig(lib[0][1]) : ['—', 'liberazione, 1944']), [String(cad.length + pers.length + sp.length), 'antifascisti e partigiani ricordati in questa pagina']],
    body, ld: { about: { '@type': 'City', name: C.nome, geo: { '@type': 'GeoCoordinates', latitude: C.geo[0], longitude: C.geo[1] }, containedInPlace: { '@type': 'AdministrativeArea', name: `Provincia di ${C.prov}` } } } });
  sidx.push([`comune-${C.slug}`, `${C.nome} tra fascismo e Resistenza`, testo(body).slice(0, 4000)]);
});

/* indice dei Comuni */
{
  const body = `<p>Gli undici Comuni del Valdarno superiore, tra le province di Arezzo e Firenze. Per ognuno: le vittime del 1944, i partigiani caduti, gli antifascisti perseguitati dal regime, la data della liberazione, il voto del 1946 e i luoghi della memoria.</p>
${cards(COMUNI.map(C => { const s = comuneStats[C.slug]; return [`comune-${C.slug}.html`, `Provincia di ${C.prov}`, C.nome, `${s.vitt} vittime nel 1944${s.libs.length > 1 ? ` · liberazione: ${s.libs.map(l => `${l[0].replace(/ \(.*\)$/, '')} ${libIt(l[1])}`).join(', ')}` : s.lib ? ` · liberata ${libIt(s.lib[1])}` : ''}.`]; }))}
${sec('Sulla mappa', omap(COMUNI.map(C => [C.geo[0], C.geo[1], C.nome, `comune-${C.slug}.html`])))}
<p class="src">I numeri delle vittime sono la somma degli episodi registrati dall'Atlante delle stragi nel territorio di ciascun Comune (aprile–agosto 1944). Civitella in Val di Chiana, dove il 29 giugno 1944 furono uccise 146 persone, è fuori dal Valdarno: la sua strage è raccontata con quella di <a href="strage-san-pancrazio.html">San Pancrazio</a>.</p>`;
  out['comuni.html'] = page({ file: 'comuni.html', alt: 'en-comuni.html', title: 'I Comuni del Valdarno superiore: Resistenza e stragi del 1944',
    desc: 'Cavriglia, Bucine, Figline e Incisa, Loro Ciuffenna, Montevarchi e gli altri Comuni del Valdarno: vittime del 1944, partigiani, liberazione, memoria.',
    crumbs: [], k: 'Memoria · Territorio', h1: 'I Comuni', lead: 'La storia della valle, paese per paese.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['comuni', 'I Comuni', testo(body)]);
}

/* ---------- pagine delle formazioni ---------- */
// testi in più per singole formazioni, da documenti d'archivio
const FEXTRA = {
  '23-brigata-pio-borri': ['Il nome della brigata', `<p>La brigata porta il nome di Pio Borri, nato a Grosseto l'8 maggio 1923, studente di legge. Subito dopo l'8 settembre 1943 lasciò Arezzo, dove secondo la scheda della Provincia doveva essere arruolato nella milizia fascista, e in Casentino formò due gruppi partigiani, armati con un colpo di mano contro una caserma. L'11 novembre 1943, mentre scortava un autocarro che da Arezzo portava viveri e rifornimenti alle bande della zona, fu catturato dai tedeschi e ucciso. Il corpo fu lasciato in un fosso lungo la strada Umbro-casentinese. La scheda lo indica come il primo partigiano caduto nella lotta di liberazione.</p><p class="src">Fonte: Provincia di Arezzo, «Memoria», <a href="https://memoria.provincia.arezzo.it/biografie.html" rel="noopener">biografie</a>, scheda di Pio Borri.</p><h3>Il bilancio pubblicato dalla brigata</h3><p>Il 3 settembre 1944 uscì ad Arezzo il primo numero di «Libera Voce», settimanale «edito a cura del Comando Brigata Garibaldina “Pio Borri”», diretto da Giovanni Bindi. A pagina 2 il comando pubblicò un «quadro statistico» dell'attività della brigata dalla costituzione all'arrivo degli Alleati, firmato dal comandante Rosseti. Sono le cifre della brigata stessa: 19 combattimenti, 49 scontri di pattuglie e colpi di mano, 13 caserme fasciste disarmate, 38 automezzi distrutti o catturati. Fra le perdite inflitte al nemico, «solo le effettivamente accertate», il quadro conta 177 morti, 129 feriti e 42 prigionieri e dà un totale di 288 uomini messi fuori combattimento, che non torna con la somma delle tre voci (348). Il quadro elenca anche 19 fascisti e 4 spie tedesche giustiziati, 13 interruzioni di ponti e strade, un deposito di munizioni distrutto, 374 interruzioni di linee telefoniche, 12.569 chili di esplosivo presi alla polveriera di Chitignano, 7.800 di benzina, 152.000 di grano sottratti all'esportazione tedesca e distribuiti alla popolazione e 13.700 di olio. Nello stesso numero il comando apriva gli arruolamenti volontari nel nuovo esercito italiano e convocava i partigiani della brigata a un'adunata nella sede di via della Fioraia per il 5 settembre.</p><p class="src">Fonte: «Libera Voce», a. I, n. 1, Arezzo, 3 settembre 1944, pp. 2–4, riprodotto nella sezione <a href="https://memoria.provincia.arezzo.it/stampa/stampa.html" rel="noopener">Stampa</a> del sito della Provincia di Arezzo e dell'Istituto storico aretino della Resistenza.</p>`],
  'brigata-lanciotto': ['Il nome della brigata', `<p>La brigata porta il nome di Lanciotto Ballerini, nato a Campi Bisenzio nel 1911, sergente maggiore di fanteria. Il 3 gennaio 1944 a Valibona, sui Monti della Calvana, il suo gruppo garibaldino «Lupi Neri» fu attaccato da forze fasciste, fra cui reparti della GNR e carabinieri: fra 150 e 200 uomini secondo la scheda della Provincia di Arezzo. I partigiani erano 17: dodici italiani, due sovietici, due slavi e un capitano inglese. Ballerini e due dei suoi uomini morirono, tre rimasero feriti e tre risultarono dispersi. Ebbe la medaglia d'oro al valor militare alla memoria.</p><p>Alcuni dei sopravvissuti formarono intorno al suo nome la nuova formazione, comandata all'inizio dal fratello Renzo. La brigata arrivò poi nell'Aretino, combatté a Cetica e partecipò alla liberazione di Firenze.</p><p class="src">Fonte: Provincia di Arezzo, «Memoria», <a href="https://memoria.provincia.arezzo.it/biografie.html" rel="noopener">biografie</a>, scheda di Lanciotto Ballerini.</p><h3>La battaglia di Cetica</h3><p>Cetica, nel Comune di Castel San Niccolò, era una delle vie d'accesso alle cime del Pratomagno ed era presidiata da alcuni distaccamenti della brigata. All'alba del 29 giugno 1944 salirono verso il paese truppe tedesche, fra cui un battaglione della «Brandenburg», insieme a reparti della Repubblica sociale, con avanguardie travestite da partigiani. Scoperti a pochi chilometri dall'abitato, attaccarono con i mortai da più parti. Una squadra della II compagnia fu accerchiata e annientata, mentre gli attaccanti si accanivano soprattutto sulle case e sugli abitanti. Con i rinforzi scesi dai monti i partigiani li respinsero, salvando parte del paese e il mulino, e sulla via del ritorno i tedeschi furono attaccati da altri partigiani. La scheda della Provincia conta fra le vittime dodici partigiani e undici civili. Gli attaccanti avrebbero perso cinquantacinque uomini. Fu il primo successo dei partigiani della zona in una battaglia di difesa.</p><p>Fra i caduti c'era Dante Valobra, fiorentino di famiglia ebraica, il più giovane di quattro fratelli partigiani. Dopo l'8 settembre i fratelli, indirizzati da Tristano Codignola, erano saliti nel Mugello con Alfredo e Franco Papini, colpiti come loro dalle leggi razziali. Nell'inverno Dante tornò a casa e fu preso con il padre dalla banda Carità, che lo torturò per avere notizie dei fratelli. Uscì da Villa Triste, sembra per l'intervento del cardinale Elia Dalla Costa. A maggio tornò con i fratelli sul Monte Giovi. Con loro arrivò sul Pratomagno l'8 giugno ed entrò nella «Lanciotto». A Cetica fu ucciso da una raffica di armi pesanti. Ebbe la Stella garibaldina. I fratelli Papini erano stati fucilati nel rastrellamento dell'alto Casentino.</p><p class="src">Fonte: Provincia di Arezzo, «Memoria», <a href="https://memoria.provincia.arezzo.it/biografie.html" rel="noopener">biografie</a>, scheda di Dante Valobra.</p>`],
  'brigata-vittorio-sinigaglia': ['Il nome della brigata', `<p>La brigata porta il nome di battaglia di Alessandro Sinigaglia, «Vittorio», nato nel 1902 a Firenze secondo l'ANPI, a Fiesole secondo altre fonti. Comunista, combatté nella guerra di Spagna come ufficiale su un incrociatore della Repubblica. Dopo il 1940 fu confinato a Ventotene e tornò libero nell'agosto 1943. A Firenze organizzò e comandò uno dei primi gruppi dei GAP. Il 13 febbraio 1944 cadde in un'imboscata della banda Carità e fu ucciso sulla porta di una trattoria in via Pandolfini, dove lo ricorda una lapide. Ebbe la medaglia d'argento al valor militare alla memoria. A Figline gli è intitolata una via: la scheda è nella pagina <a href="cosa-resta.html">Cosa resta</a>.</p><p class="src">Fonte: ANPI, «Donne e uomini della Resistenza», <a href="https://www.anpi.it/biografia/alessandro-sinigaglia" rel="noopener">scheda di Alessandro Sinigaglia</a>.</p>`],
  'formazione-perseo': ['La squadra di Pian di Scò', `<p>Il 20 agosto 1944 l'ufficiale alleato per gli affari civili di Castelfranco e Pian di Scò manda alla 6ª Divisione corazzata l'elenco dei patrioti presenti nella zona. In testa c'è la banda «Perseo» di Pian di Scò: undici uomini guidati da un capo squadra, il sottotenente Sergio Ionio, di Firenze. Quasi nessuno è del posto: vengono da Firenze e dai dintorni, da Terni, da Pietrasanta e soprattutto dalle province di Modena e di Reggio Emilia. Seguono otto uomini di altre bande che abitano a Pian di Scò e undici a Castelfranco di Sopra, per un totale di 30 patrioti.</p><p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Partisans» (1944-1945), elenco dei patrioti del C.A.O. di Castelfranco-Piandiscò, 20 agosto 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/6d51367f-393b-4dae-9248-3b9bd01deeb6/" rel="noopener">fascicolo digitalizzato</a>).</p>`],
  'banda-renzino': ['Chi c\'era nella banda', `<p>Gesualdo Doganieri era nato a Ciggiano, nel comune di Civitella in Val di Chiana, il 5 aprile 1927, in una famiglia di boscaioli che viveva a Badia Agnano, nel comune di Bucine. A quindici anni lavorava già come carbonaio per aiutare la famiglia. Entrò nella banda nel 1944, attraverso Edoardo Succhielli.</p><p>Fra i combattenti la scheda della Provincia di Arezzo conta anche 27 stranieri: 13 inglesi, tre polacchi, tre russi, tre sudafricani, due austriaci, due spagnoli e un albanese, Hasby Jsmaily, caduto e decorato con la medaglia d'argento al valor militare alla memoria. Molti inglesi compaiono solo con il nome di battesimo. Chi erano gli altri stranieri della valle è raccontato nella pagina <a href="stranieri.html">Stranieri nella Resistenza</a>.</p><p class="src">Fonte: Provincia di Arezzo e Istituto storico aretino della Resistenza, <a href="https://memoria.provincia.arezzo.it/biografie.html" rel="noopener">biografie</a>, schede sulla banda «Renzino».</p>`],
  'brigata-mameli': ['L\'elenco consegnato agli Alleati', `<p>L'elenco dei partigiani della brigata, intestato «Esercito di liberazione nazionale, Formazione “Mameli”», porta il timbro del governo militare alleato e la data del 23 agosto 1944. Come data di costituzione indica il 30 settembre 1943. In testa c'è il comandante, il capitano di fanteria Rodolfo Chiosi, di San Giovanni, classe 1906: fatto prigioniero dai tedeschi a Piacenza il 9 settembre 1943, era fuggito il 24 e si era spostato sul Pratomagno per organizzare le bande. Con lui al comando stanno Vinicio Artini, anche lui di San Giovanni, per l'organico e le armi, il fiorentino Ettore Socci per i viveri e l'equipaggiamento e il cappellano don Giorgio Checchi, di Poggio di Loro.</p><p>Seguono una squadra comando e tre gruppi, due dei quali portano il nome di Luigi Morandi e di Ugo Cannoni. Molti uomini vengono da San Giovanni e dai paesi del Pratomagno, come Trevane, Trappola e Poggio di Loro, altri sono soldati sbandati di mezza Italia; ci sono sardi di Quartuccio, Monserrato e Lei, un polacco e un austriaco, Otto Roulf, segnato come rifugiato. Gli ingressi si fanno fitti fra il 13 giugno e i primi di luglio del 1944, con il fronte ormai vicino. Il riepilogo finale conta quattro caduti, Giovanni Parrini, Varo Failli (Faralli nella scheda della Provincia di Arezzo), Alessandro Corsi (caduto il 20 luglio 1944 secondo la stessa scheda) e Ugo Cannoni, di Castelfranco, classe 1916 (la scheda della Provincia di Arezzo lo dice nato a Castelfranco di Sopra l'8 settembre 1920 e caduto il 9 maggio 1944), nella brigata dal 30 settembre 1943, e due feriti, Raimondo Atzini e Dante Grappolini, che perse la mano sinistra.</p><p class="src">Fonte: Archivio centrale dello Stato, Allied Control Commission, Arezzo Province, «Partisans» (1944-1945), elenco della Formazione «Mameli», 23 agosto 1944 (<a href="https://patrimonioacs.cultura.gov.it/patrimonio/6d51367f-393b-4dae-9248-3b9bd01deeb6/" rel="noopener">fascicolo digitalizzato</a>).</p>`],
};
// documenti segnalati negli inventari dell'ISRT, consultabili in sede a Firenze
const FISRT = {
  'brigata-mameli': `<p>Nel Fondo «Resistenza armata in Toscana» c'è una cartella di 11 carte intitolata «Divisione GL Brigata “Mameli” – S. Giovanni V.no». Non le abbiamo ancora viste. L'inventario colloca la brigata nella divisione Giustizia e Libertà, mentre le nostre schede la descrivono come formazione repubblicana e cattolica. <span class="tag dv">divergenza</span></p><p class="src">Fonte: Istituto storico della Resistenza in Toscana, Firenze, Fondo «Resistenza armata in Toscana», sezione Firenze (<a href="https://www.istoresistenzatoscana.it/wp-content/uploads/2024/11/Fondo-Resistenza-armata.pdf" rel="noopener">elenco, PDF</a>). I documenti si consultano in sede.</p>`,
  'brigata-vittorio-sinigaglia': `<p>L'archivio di Angiolo Gracci, che comandò la brigata dopo Pian d'Albero, conserva 46 fotografie scattate sul Monte Scalari nel giugno 1944: il comando, il distaccamento internazionale con molti soldati sovietici, le assemblee, la sfilata per l'inaugurazione della bandiera rossa. Gracci le scattò contro l'ordine del comandante di divisione Potente, che per sicurezza aveva vietato le foto. Ci sono anche i negativi originali delle prime 15. Lo stesso archivio ha le foto delle commemorazioni di Pian d'Albero dal 1952 al 2005 e, fra le carte, il testo della commemorazione dei caduti del marzo 1945.</p><p class="src">Fonte: Istituto storico della Resistenza in Toscana, Firenze, Archivio Angiolo Gracci (<a href="https://www.istoresistenzatoscana.it/wp-content/uploads/2024/11/Archivio-Gracci_Sezione-fotografica.pdf" rel="noopener">inventario delle fotografie, PDF</a>; <a href="https://www.istoresistenzatoscana.it/wp-content/uploads/2024/11/inventario-gracci.pdf" rel="noopener">inventario delle carte, PDF</a>). Le foto non sono pubblicate qui: si consultano in sede.</p>`,
};
D.F.forEach(f => {
  const s = slug(f[0]); const kw = FKW[s] || [f[0].match(/«(.+?)»/)?.[1] || f[0]];
  const cad = D.CAD.filter(c => has(c[2] + ' ' + c[5], kw));
  const cs = comuneDi(f[2]);
  let body = '';
  body += `<dl class="scheda"><div><dt>Tipo</dt><dd>${esc(f[1])}</dd></div><div><dt>Zona</dt><dd>${esc(f[2])}${cs.length ? `<br><span class="src">Comuni: ${cs.map(c => `<a href="comune-${c.slug}.html">${esc(c.nome)}</a>`).join(', ')}</span>` : ''}</dd></div><div><dt>Comando</dt><dd>${esc(f[6] || 'non noto')}</dd></div><div><dt>Forza</dt><dd>${esc(f[7] || 'non nota')}</dd></div></dl>`;
  if (WIKI[s]) body += `<p class="src">Su Wikipedia: <a href="${WP + WIKI[s]}" rel="noopener">${decodeURIComponent(WIKI[s]).replace(/_/g, ' ').replace(/"([^"]*)"/g, '«$1»')}</a>.</p>`;
  body += fotoHtml('formazione-' + s);
  body += sec('Fatti principali', `<ul class="fatti">${f[8].split(/;\s*/).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
  if (FEXTRA[s]) body += sec(FEXTRA[s][0], FEXTRA[s][1]);
  if (FISRT[s]) body += sec('Documenti all\'Istituto storico della Resistenza in Toscana', FISRT[s]);
  body += sec('Dove operava', omap([[f[4], f[3], f[0]]]));
  body += sec('Caduti', table(['Nome', 'Età', 'Data e luogo', 'Come morì'], cad.map(c => [`<b>${esc(c[0])}</b>`, esc(c[1]), `${esc(c[3])}<br><span class="src">${esc(c[4])}</span>`, brev(c[5], c[0])])));
  body += sec('Cronologia', tl(evRows(kw)));
  body += sec('Libri, film e testimonianze', table(['Tipo', 'Opera', 'Di che cosa parla'], opereRows(kw)));
  body += sec('Video e documentari', videoHtml('formazione-' + s), 'video');
  body += sec('Sulla stampa', stampaHtml('formazione-' + s), 'stampa');
  body += sec('Le altre formazioni', `<p>${D.F.filter(g => g !== f).map(g => `<a href="formazione-${slug(g[0])}.html">${esc(g[0])}</a>`).join(' · ')}</p><p>Il confronto tra le formazioni e il registro completo dei caduti sono nella pagina <a href="partigiani.html">Partigiani</a>.</p>`);
  const file = `formazione-${s}.html`;
  out[file] = page({ file, title: `${f[0]}: partigiani nel Valdarno, 1943–1944`,
    desc: [`${f[0]} (${f[1]}): ${f[2]}. Comando: ${f[6]}. Fatti, caduti e cronologia.`, `${f[0]} (${f[1]}): ${f[2]}. Fatti, caduti e cronologia.`].find(d => d.length <= 165) || `${f[0]}: ${f[2]}.`,
    crumbs: [['partigiani.html', 'Partigiani']], k: `Formazione partigiana · ${f[1]}`, h1: f[0], lead: esc(f[2] + '.'), body,
    ld: { about: { '@type': 'Organization', name: f[0], description: f[1] } } });
  sidx.push([`formazione-${s}`, f[0], testo(body).slice(0, 3000)]);
});

/* ---------- persone ---------- */
{
  const pers = D.pers.filter((p, i, a) => a.findIndex(q => q[0] === p[0]) === i);
  const row = (p, extra) => `<li id="${slug(p[0])}"><b>${esc(p[0])}</b>${wiki(p[0])}${p[1] && p[1] !== '—' ? ` <span class="src">${esc(p[1])}${linkComuni(p[1]) ? ' ·' + linkComuni(p[1]) : ''}</span>` : ''}<span>${esc(extra)}</span></li>`;
  let body = `<p>Le persone ricordate nel sito: antifascisti condannati, confinati o costretti all'esilio, volontari antifascisti nella guerra di Spagna, partigiani caduti. Le vittime civili delle stragi sono nell'<a href="nomi.html">albo dei nomi</a>. Per segnalare un errore o un nome mancante vedi <a href="fonti.html">Fonti</a>.</p>`;
  body += sec(`Antifascisti perseguitati dal regime (${pers.length})`, `<ul class="names wide">${pers.map(p => row(p, p[2])).join('')}</ul>`, 'perseguitati');
  body += sec(`Volontari nella guerra di Spagna (${D.spagna.reduce((a, p) => a + (/ e [A-Z]/.test(p[0]) ? 2 : 1), 0)})`, `<ul class="names wide">${D.spagna.map(p => row(p, p[2])).join('')}</ul>`, 'spagna');
  body += sec(`Partigiani caduti (${D.CAD.reduce((a, c) => a + (/^Sette /.test(c[0]) ? 7 : 1), 0)})`, `<ul class="names wide">${D.CAD.map(c => `<li id="${slug(c[0])}"><b>${esc(c[0])}</b>${wiki(c[0])}${c[1] ? `, ${esc(c[1])} anni` : ''} <span class="src">${linkForm(c[2]) || esc(c[2])} · ${esc(c[3])}, ${esc(c[4])}${linkComuni(c[4]) ? ' ·' + linkComuni(c[4]) : ''}</span><span>${esc(c[5])}</span>${pdiNote(c)}</li>`).join('')}</ul><p class="src">Le date di nascita vengono dai risultati pubblici della ricerca nello <a href="https://partigianiditalia.cultura.gov.it/" rel="noopener">schedario Partigiani d'Italia</a> (Istituto centrale per gli archivi), che raccoglie le domande di riconoscimento della qualifica di partigiano. Le schede complete si consultano dopo la registrazione al sito.</p>`, 'caduti');
  body += sec(`Nello schedario dei partigiani: ${PDL.length} nati nella valle`, `<p>Oltre ai caduti, lo schedario Partigiani d'Italia conserva le schede di centinaia di persone della valle: partigiani, patrioti, staffette, vittime civili. Gli elenchi completi, Comune per Comune, sono nelle pagine dei Comuni.</p>${table(['Comune', 'Schede', 'Di cui donne'], COMUNI.map(C => { const l = PDL.filter(x => x.comune === C.slug); return [`<a href="comune-${C.slug}.html#s-schedario">${esc(C.nome)}</a>`, String(l.length), String(l.filter(x => x.donna).length)]; }))}<p><b>Donne nello schedario:</b> ${PDL.filter(x => x.donna).map(x => `${esc(x.nome)}${x.batt ? ` «${esc(x.batt)}»` : ''} (${esc(x.luogo)}${x.nato ? ', ' + esc(x.nato) : ''})`).join('; ')}. Sono poche perché molte staffette e partigiane non presentarono mai domanda, o la presentarono altrove: se conosci una storia, <a href="contatti.html">scrivici</a>.</p>${pdlNota}`, 'schedario');
  body += sec('Cosa resta oggi', `<p>Le vie, le piazze, le scuole e i luoghi che portano il nome di queste persone sono nella pagina <a href="cosa-resta.html">Cosa resta</a>, con una mappa.</p>`, 'oggi');
  body += sec('Sulla stampa', stampaHtml('persone'), 'stampa');
  out['persone.html'] = page({ file: 'persone.html', title: 'Antifascisti, volontari di Spagna, partigiani caduti del Valdarno',
    desc: `I nomi degli antifascisti perseguitati, dei volontari nella guerra di Spagna e dei ${D.CAD.reduce((a, c) => a + (/^Sette /.test(c[0]) ? 7 : 1), 0)} partigiani caduti del Valdarno superiore, con date, luoghi e storie.`,
    crumbs: [], k: 'Memoria · Persone', h1: 'Persone', lead: 'Chi si oppose al fascismo, chi andò a combattere in Spagna, chi cadde nella Resistenza.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['persone', 'Persone', testo(body).slice(0, 6000)]);
  // pagina «Cosa resta»: intitolazioni documentate e luoghi con lo stesso nome trovati su OpenStreetMap
  {
    const osmF = path.join(__dirname, 'intitolazioni-osm.json');
    const OSM = fs.existsSync(osmF) ? JSON.parse(fs.readFileSync(osmF, 'utf8')) : {};
    const voci = Array.isArray(OSM.voci) ? OSM.voci : [];
    const gen = Array.isArray(OSM.generiche) ? OSM.generiche : [];
    const nomeC = s => (COMUNI.find(c => c.slug === s) || {}).nome || '';
    const pts = [...INTIT.filter(x => x.ll).map(x => [x.ll[0], x.ll[1], `${x.chi}: ${x.cosa}`, 'cosa-resta.html#s-intitolazioni']),
      ...voci.map(v => [v.lat, v.lon, `${v.nome} (stesso nome di ${v.chi}, dedica da confermare)`, v.pagina || 'cosa-resta.html#s-da-confermare']),
      ...gen.filter(v => v.lat).map(v => [v.lat, v.lon, `${v.nome}, ${v.loc}`, 'cosa-resta.html#s-resistenza']),
      ...(Array.isArray(OSM.nazionali) ? OSM.nazionali : []).filter(v => v.lat).map(v => [v.lat, v.lon, `${v.nome}, ${v.loc}`, 'cosa-resta.html#s-antifascisti'])];
    let b = `<p>Che cosa porta oggi, nella valle, il nome delle persone ricordate nel sito: vie, piazze, scuole, circoli, giardini. Le intitolazioni documentate hanno una fonte che dice per chi sono. Le altre sono luoghi che portano lo stesso nome e cognome di una persona del sito: probabilmente sono dedicati a lei, ma nessuna fonte che abbiamo trovato lo dice, e restano da confermare.</p>`;
    b += sec('Sulla mappa', omap(pts) + `<p class="src">${pts.length} luoghi. Posizioni da <a href="https://www.openstreetmap.org/" rel="noopener">OpenStreetMap</a> (dati © i contributori di OpenStreetMap, licenza ODbL). Le intitolazioni senza un luogo preciso, come i premi, non sono sulla mappa.</p>`, 'mappa');
    b += sec('Intitolazioni documentate', fotoHtml([{ file: 'piazzetta-don-dante-pratovalle.jpg', w: 1000, h: 863, alt: 'Il cartello della piazzetta don Dante a Pratovalle, con la foto di don Dante Ricci', autore: 'Francesco', licenza: 'CC BY 4.0', licurl: 'https://creativecommons.org/licenses/by/4.0/', pagina: 'https://apiccolipassiarezzo.com/posts/pratomagno-pratovalle/', fonte: 'A Piccoli Passi Arezzo' }]) + intitTable(INTIT), 'intitolazioni');
    if (voci.length) b += sec('Stesso nome, dedica da confermare', `<p>Luoghi della valle che su OpenStreetMap hanno lo stesso nome e cognome di una persona del sito. La dedica non è confermata: può trattarsi di un omonimo.</p>` + table(['Luogo', 'Comune', 'Persona del sito con lo stesso nome'], voci.map(v => [`<b>${esc(v.nome)}</b>${v.tipo ? `<br><span class="src">${esc(v.tipo)}</span>` : ''}`, esc(v.comuneNome || nomeC(v.comune)), v.pagina ? `<a href="${esc(v.pagina)}">${esc(v.chi)}</a>` : esc(v.chi)])) + `<p class="src">Ricerca su OpenStreetMap (servizio Nominatim), ${esc(OSM.data || 'dicembre 2026')}, nome per nome, nell'area del Valdarno superiore.</p>`, 'da-confermare');
    if (gen.length) b += sec('Vie e piazze della Resistenza e della Liberazione', `<p>In ogni Comune della valle c'è almeno una via o una piazza dedicata alla Resistenza, alla Liberazione, ai martiri della libertà o al 25 aprile.</p>` + table(['Comune', 'Via o piazza', 'Dove'], gen.map(v => [esc(v.comune), `<b>${esc(v.nome)}</b>${v.nota ? `<br><span class="src">${v.nota}</span>` : ''}`, esc(v.loc)])) + `<p class="src">Ricerca su OpenStreetMap (servizio Nominatim), dicembre 2026, Comune per Comune. Via Alessandro Sinigaglia è una segnalazione di un lettore.</p>`, 'resistenza');
    const naz = Array.isArray(OSM.nazionali) ? OSM.nazionali : [];
    if (naz.length) { const chi = [...new Set(naz.map(v => v.chi))];
      b += sec("Antifascisti d'Italia", `<p>Molte vie della valle ricordano antifascisti di tutta Italia, uccisi dai fascisti o dai tedeschi o morti dopo anni di carcere. Le abbiamo raccolte per persona, in ordine di data.</p>` + table(['Persona', 'Vie e piazze'], chi.map(c => { const l = naz.filter(v => v.chi === c); return [`<b>${esc(c)}</b><br><span class="src">${esc(l[0].bio)}</span>`, l.map(v => `${esc(v.nome)} (${esc(v.loc === v.comune ? v.comune : v.loc + ', ' + v.comune)})`).join('<br>')]; })) + `<p class="src">Ricerca su OpenStreetMap (servizio Nominatim), dicembre 2026, Comune per Comune.</p>`, 'antifascisti'); }
    b += intitInvito;
    out['cosa-resta.html'] = page({ file: 'cosa-resta.html', title: 'Cosa resta: vie e piazze intitolate ad antifascisti del Valdarno',
      desc: 'Le vie, le piazze, le scuole e i luoghi del Valdarno superiore che portano il nome di partigiani, antifascisti e vittime ricordati nel sito, con una mappa.',
      crumbs: [], k: 'Memoria · Cosa resta', h1: 'Cosa resta', lead: 'Vie, piazze, scuole e luoghi che portano il nome di chi è ricordato nel sito.', body: b, ld: { '@type': 'CollectionPage' } });
    sidx.push(['cosa-resta', 'Cosa resta', testo(b).slice(0, 6000)]);
  }

}


/* foto nelle pagine scritte a mano (chiave di img/foto.json = nome del file senza .html),
   tra i segnaposto <!--foto--> e <!--/foto--> subito dopo l'intestazione */
for (const key of Object.keys(foto)) {
  if (key === 'index') continue; // la home usa la foto nella testata
  const f = path.join(ROOT, key + '.html');
  if (!fs.existsSync(f) || out[key + '.html']) continue;
  let h = fs.readFileSync(f, 'utf8');
  if (h.includes(MARK)) continue;
  const blk = `<!--foto--><section class="band fotoband" aria-label="Immagini"><div class="wrap">${fotoHtml(key)}</div></section><!--/foto-->`;
  h = /<!--foto-->[\s\S]*?<!--\/foto-->/.test(h) ? h.replace(/<!--foto-->[\s\S]*?<!--\/foto-->/, blk) : h.replace('</header>', '</header>\n' + blk);
  fs.writeFileSync(f, h);
}

/* «Sulla stampa» nelle pagine scritte a mano, tra <!--stampa--> e <!--/stampa--> prima del piè di pagina;
   in Fonti la rassegna completa */
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('en') && f !== '404.html')) {
  const key = f.replace(/\.html$/, '');
  if (out[f]) continue;
  let h = fs.readFileSync(path.join(ROOT, f), 'utf8');
  if (h.includes(MARK)) continue;
  let inner = key === 'fonti' && STAMPA.length ? `<p>Gli articoli di giornale pubblicati online che abbiamo letto e verificato, dal più recente. Ogni pagina del sito riporta quelli che la riguardano.</p><ul class="stampa">${stampaOrd(STAMPA.filter((a, i, l) => l.findIndex(b => b.url === a.url) === i)).map(stampaLi).join('')}</ul>` : stampaHtml(key);
  const blk = inner ? `<!--stampa--><section class="band" id="s-stampa" aria-labelledby="s-stampa-h"><div class="wrap"><h2 class="sub" id="s-stampa-h">${key === 'fonti' ? 'Rassegna stampa' : 'Sulla stampa'}</h2>${inner}</div></section><!--/stampa-->` : '<!--stampa--><!--/stampa-->';
  if (/<!--stampa-->[\s\S]*?<!--\/stampa-->/.test(h)) h = h.replace(/<!--stampa-->[\s\S]*?<!--\/stampa-->/, blk);
  else if (inner) h = h.replace(/(<!--motto-->|<footer)/, blk + '\n$1');
  else continue;
  fs.writeFileSync(path.join(ROOT, f), h);
}

/* Voci: tutti i video e documentari, tra <!--video--> e <!--/video--> */
{
  const f = path.join(ROOT, 'voci.html'); let h = fs.readFileSync(f, 'utf8');
  const gruppi = [['Cavriglia', 'strage-cavriglia'], ['San Pancrazio, Cornia e Civitella', 'strage-san-pancrazio'], ["Pian d'Albero e la Brigata Sinigaglia", null, v => v.pagine.some(p => /pian-dalbero|sinigaglia/.test(p))], ['La famiglia Einstein al Focardo', 'strage-villa-il-focardo'], ['La liberazione di San Giovanni', 'comune-san-giovanni-valdarno'], ['Il fascismo nella valle', 'ventennio'], ['Lavoro e industria', 'vita-quotidiana']];
  const inner = `<p>Documentari, film, conferenze e testimonianze filmate sulle stragi del 1944, sulla Resistenza e sul fascismo nella valle. Molti sono su YouTube, pubblicati da chi li ha realizzati o dalle televisioni locali.</p>` +
    gruppi.map(([t, pg, fn]) => { const l = VIDEO.filter(fn || (v => v.pagine.includes(pg))); return l.length ? `<h3>${esc(t)}</h3><ul class="stampa video">${l.map(videoLi).join('')}</ul>` : ''; }).join('') + VIDEO_NOTA;
  const b = `<!--video--><section class="band" id="s-video" aria-labelledby="s-video-h"><div class="wrap"><h2 class="sub" id="s-video-h">Video e documentari</h2>${inner}</div></section><!--/video-->`;
  h = /<!--video-->[\s\S]*?<!--\/video-->/.test(h) ? h.replace(/<!--video-->[\s\S]*?<!--\/video-->/, b) : h.replace(/(<!--stampa-->|<!--motto-->|<footer)/, b + '\n$1');
  fs.writeFileSync(f, h);
}

/* home: foto nella testata, copertine delle schede, fascia finale */
{
  const f = path.join(ROOT, 'index.html'); let h = fs.readFileSync(f, 'utf8');
  const cred = (x) => `${x.autore}, <a href="${esc(x.pagina)}" rel="noopener">${esc(x.licenza)}</a>`;
  const hf = (foto.index || [])[0];
  const hb = hf ? `<!--hbg--><div class="hbg" aria-hidden="true"><img src="img/${hf.file}" alt="" width="${hf.w}" height="${hf.h}" fetchpriority="high" decoding="async"></div><p class="hcred">Foto: ${esc(hf.alt)} · ${cred(hf)}</p><!--/hbg-->` : '<!--hbg--><!--/hbg-->';
  h = /<!--hbg-->[\s\S]*?<!--\/hbg-->/.test(h) ? h.replace(/<!--hbg-->[\s\S]*?<!--\/hbg-->/, hb) : h.replace('<header class="band hero">', '<header class="band hero">' + hb);
  const ALT = { comuni: ['comune-laterina-pergine-valdarno', 0], luoghi: ['comune-cavriglia', 1], persone: ['partigiani', 1], episodi: ['comune-montevarchi', 1], cronologia: ['comune-figline-e-incisa-valdarno', 0], 'vita-quotidiana': ['comune-san-giovanni-valdarno', 0], 'cosa-resta': ['comune-montevarchi', 0] };
  const usate = [];
  h = h.replace(/(<a class="ch[^"]*" href="([a-z-]+)\.html">)(?:<!--cov-->[\s\S]*?<!--\/cov-->)?/g, (m, a, k) => {
    const [kk, i] = foto[k] ? [k, 0] : (ALT[k] || [k, 0]);
    const x = (foto[kk] || [])[i];
    if (!x) return a + '<!--cov--><span class="cov nofoto" aria-hidden="true"></span><!--/cov-->';
    if (!usate.includes(x)) usate.push(x);
    const tw = Math.min(640, x.w), th = Math.round(x.h * tw / x.w);
    return a + `<!--cov--><span class="cov" aria-hidden="true"><img src="img/t/${x.file.replace(/\.[a-z]+$/i, '.webp')}" alt="" width="${tw}" height="${th}" loading="lazy" decoding="async"></span><!--/cov-->`;
  });
  require('child_process').execFileSync('python3', ['-I', path.join(ROOT, 'tools/miniature.py'), ...usate.map(x => x.file)], { stdio: 'inherit' });
  const cr = `<!--cred--><p class="covcred">Immagini delle schede, da Wikimedia Commons: ${usate.map(x => `<span>${esc(x.alt)} (${cred(x)})</span>`).join('; ')}.</p><!--/cred-->`;
  h = /<!--cred-->[\s\S]*?<!--\/cred-->/.test(h) ? h.replace(/<!--cred-->[\s\S]*?<!--\/cred-->/, cr) : (() => { const j = h.lastIndexOf('</section>', h.indexOf('<footer')); return h.slice(0, j) + '  ' + cr + '\n' + h.slice(j); })();
  const motto = `<!--motto--><section class="band ora" aria-label="Ora e sempre Resistenza"><div class="wrap"><p class="mq">Ora e sempre<br><em>Resistenza</em></p><p class="ms">Un archivio aperto, gratuito e senza scopo di lucro. Se hai documenti, fotografie o ricordi di famiglia, <a href="contatti.html">scrivici</a>: ogni nome ritrovato è memoria restituita.</p></div></section><!--/motto-->`;
  h = /<!--motto-->[\s\S]*?<!--\/motto-->/.test(h) ? h.replace(/<!--motto-->[\s\S]*?<!--\/motto-->/, motto) : h.replace(/(\n?<footer)/, '\n' + motto + '$1');
  fs.writeFileSync(f, h);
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

/* ---------- pagine in inglese: stragi e Comuni (testi in tools/en.cjs) ---------- */
{
  const enStragi = STRAGI.map(S => ({ S, P: EN.PAGINE[S.slug], file: `en-${S.slug}.html` }));
  enStragi.forEach(({ S, P, file }) => {
    const st = S.idx.map(i => [D.stragi[i], EN.STRAGI[i]]);
    const groups = S.albo.map(i => D.people[i]);
    const nNomi = groups.reduce((s, g) => s + g.list.length, 0);
    const sp = D.SP.filter(r => S.idx.includes(r[6]));
    const pts = [...sp.map(r => [r[5], r[4], `${r[1]} (${EN.data(r[0])} 1944)`]), ...ptsLuoghi(S.luoghi).map(p => [p[0], p[1], p[2]])];
    const jt = D.JT.map((r, i) => [r, EN.JT[i]]).filter(([r, t]) => t && has(r[0], S.kw)).map(([, t]) => t);
    let body = st.map(([x, t]) => `<article class="strage"><div class="when">${esc(t.data)} · ${esc(x.comune)}</div>${st.length > 1 ? `<h2>${esc(t.nome)}</h2>` : ''}<div class="n">${x.n}<small>victims${t.nota ? ' · ' + esc(t.nota) : ''}</small></div><p>${esc(t.testo)}</p>${t.diverg ? `<p class="src"><b>Discrepancies between sources:</b> ${esc(t.diverg)}</p>` : ''}<p class="src"><b>Sources:</b> ${esc(t.fonti)}</p></article>`).join('\n');
    body += fotoHtml(S.slug, true);
    body += sec('Where it happened', omap(pts), 'where');
    body += sec(`The victims: ${nNomi} names`, `<p>The names as listed by the Atlas of Nazi and Fascist Massacres in Italy, with age where known. The <a href="${S.slug}.html" hreflang="it" lang="it">Italian page</a> also gives occupations and circumstances; all the victims of the valley are in the <a href="nomi.html" hreflang="it">roll of names</a> (in Italian).</p>` +
      groups.map(g => `<details class="grp"${groups.length === 1 && g.list.length < 60 ? ' open' : ''}><summary><b>${esc(EN.data(g.t))}</b> <span class="src">· ${g.list.length} ${g.list.length === 1 ? 'name' : 'names'}</span></summary><ul class="names">${g.list.map(p => `<li><b>${esc(p.n)}</b>${p.a ? `, aged ${esc(p.a)}` : ''}</li>`).join('')}</ul></details>`).join(''), 'victims');
    body += sec('Perpetrators and justice', table(['Event', 'Unit', 'Judicial outcome'], jt.map(r => r.map(esc))), 'justice');
    body += sec('Read more', cards([
      [`${S.slug}.html`, 'Italiano', `${S.titolo}`, 'The full Italian page: timeline, places of memory, books and films.'],
      ['en-comuni.html', 'English', 'The municipalities', 'The eleven municipalities of the Upper Valdarno and their massacres.'],
      ['en.html', 'English', 'English summary', 'Antifascism and the Resistance in the Upper Valdarno, 1919–1946.'],
    ]) + `<p class="src">Other massacres: ${enStragi.filter(o => o.S !== S).map(o => `<a href="${o.file}">${esc(o.P.titolo)}</a>`).join(' · ')}.</p>`, 'more');
    const main = st[0][1];
    const geo = sp[0] ? { '@type': 'GeoCoordinates', latitude: sp[0][5], longitude: sp[0][4] } : undefined;
    out[file] = page({ file, alt: `${S.slug}.html`, lang: 'en', title: [`${/\d{4}/.test(P.titolo) ? P.titolo : `${P.titolo} (${main.data})`}: victims, history and memory`, `${/\d{4}/.test(P.titolo) ? P.titolo : `${P.titolo} (${main.data})`}: victims and memory`].find(t => t.length <= 70) || (/\d{4}/.test(P.titolo) ? P.titolo : `${P.titolo} (${main.data})`),
      desc: [`${P.lead} ${nNomi} names, sources and the judicial story.`, `${P.lead} The names of the ${nNomi} victims.`, `${/\d{4}/.test(P.titolo) ? P.titolo : `${P.titolo} (${main.data})`}: what happened, the names of the ${nNomi} victims, sources and the judicial story.`].find(d => d.length <= 165) || P.lead, crumbs: [['en-comuni.html', 'Municipalities']],
      k: P.k, h1: P.titolo, lead: esc(P.lead),
      figs: [[String(st.reduce((s, [x]) => s + (x === D.stragi[2] ? 0 : x.n), 0)), 'victims according to the Atlas of Massacres'], [String(nNomi), 'names in the list below'], dataFig(main.data, false)],
      body, ld: { about: { '@type': 'Event', name: P.titolo, startDate: S.data, location: { '@type': 'Place', name: st[0][0].comune, ...(geo ? { geo } : {}) } } } });
    sidx.push([file.replace(/\.html$/, ''), P.titolo, testo(body).slice(0, 3000)]);
  });

  const body = `<p>The eleven municipalities of the Upper Valdarno, between the provinces of Arezzo and Florence. For each one, the number of people killed by Nazi and Fascist violence in 1944 and the date of liberation. Each page gives the massacres and killings, the liberation, the fallen partisans, the 1946 vote, the places of memory and a timeline; the Italian pages add the names of all the victims and much more.</p>
${cards(COMUNI.map(C => { const s = comuneStats[C.slug]; return [`en-comune-${C.slug}.html`, `Province of ${C.prov === 'Firenze' ? 'Florence' : C.prov}`, C.nome, `${s.vitt} victims in 1944${s.lib ? ` · liberated ${((d) => /–/.test(d) ? d.replace(/^(.+?) – (.+)$/, 'between $1 and $2') : 'on ' + d)(EN.data(s.lib[1]).replace('(capoluogo)', '(main town)'))}` : ''}.${EN.NOTE_COMUNI[C.slug] ? ' ' + EN.NOTE_COMUNI[C.slug] : ''}`]; }))}
${sec('On the map', omap(COMUNI.map(C => [C.geo[0], C.geo[1], C.nome, `en-comune-${C.slug}.html`])), 'map')}
${sec('The massacres, in English', cards(enStragi.map(({ S, P, file }) => [file, P.k, P.titolo, P.lead])), 'massacres')}
<p class="src">Victim numbers are the sum of the episodes recorded by the Atlas of Nazi and Fascist Massacres in Italy within each municipality (April–August 1944). Civitella in Val di Chiana, where 146 people were killed on 29 June 1944, lies outside the Valdarno: its massacre is described together with that of <a href="en-strage-san-pancrazio.html">San Pancrazio</a>.</p>`;
  out['en-comuni.html'] = page({ file: 'en-comuni.html', alt: 'comuni.html', lang: 'en', title: 'Upper Valdarno municipalities: Resistance and the 1944 massacres',
    desc: 'The eleven municipalities of the Upper Valdarno (Tuscany) and the Nazi and Fascist massacres of 1944: victims, liberation dates, a page for each massacre.',
    crumbs: [], k: 'Territory · Municipality by municipality', h1: 'The municipalities of the Upper Valdarno', lead: 'Cavriglia, Bucine, Figline e Incisa, Loro Ciuffenna, Montevarchi and the others: what happened in each municipality in 1944.', body, ld: { '@type': 'CollectionPage' } });
  sidx.push(['en-comuni', 'The municipalities of the Upper Valdarno', testo(body).slice(0, 3000)]);
}

/* ---------- altre pagine in inglese: cronologia, luoghi, Comuni (testi in tools/en2.cjs) ---------- */
{
  const E2 = require('./en2.cjs');
  const hh = x => require('crypto').createHash('md5').update(JSON.stringify(x)).digest('hex').slice(0, 8);
  // traduzione della riga i dell'array italiano, solo se il testo italiano è ancora quello tradotto
  /* le traduzioni si abbinano al testo italiano per impronta, non per posizione: una riga aggiunta in mezzo non sposta le altre */
  const TRM = {};
  const tr = (key, arr, list, i) => {
    if (!TRM[key]) { TRM[key] = new Map(); E2.SRC[key].forEach((h, j) => { if (h && list[j] != null && !TRM[key].has(h)) TRM[key].set(h, list[j]); }); }
    return TRM[key].get(hh(arr[i])) ?? null;
  };
  const stale = [];
  for (const [key, arr] of [['ev', D.ev], ['lib', D.lib], ['luoghi', D.luoghi], ['CAL', D.CAL], ['IT', D.IT], ['CAD', D.CAD]])
    arr.forEach((r, i) => { if (!E2.SRC[key].includes(hh(r))) stale.push(`${key}[${i}]`); });
  if (stale.length) console.warn('en2.cjs: traduzioni da aggiornare (si mostra l\'italiano):', stale.join(', '));
  const IT_NOTE = ' <span class="src" lang="it">(in Italian)</span>';
  const evDate = d => { const s = EN.data(String(d).toLowerCase()).replace(/^primavera/, 'spring'); return s.charAt(0).toUpperCase() + s.slice(1); };
  const evEn = i => { const t = tr('ev', D.ev, E2.EV, i); return t ? esc(t) : `<span lang="it">${esc(D.ev[i][2])}</span>`; };
  const evRowsEn = kws => D.ev.map((e, i) => [e, i]).filter(([e]) => !kws || has(e[2], kws)).map(([e, i]) => [evDate(e[0]), evEn(i), e[1] === 'stragi']);
  const MESI_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const calEn = i => { const c = D.CAL[i], t = tr('CAL', D.CAL, E2.CAL, i); return t ? [`${t[0]} ${MESI_EN[c[0]]}`, `<b>${esc(t[1])}</b> · ${esc(t[2])}`] : [`${c[1]} ${MESI_EN[c[0]]}`, `<span lang="it"><b>${esc(c[2])}</b> · ${esc(c[3])}</span>`]; };
  const luogoEn = i => { const l = D.luoghi[i], t = tr('luoghi', D.luoghi, E2.LUOGHI, i); return [luogoNome(l[0], true), esc(l[1].replace('Firenze', 'Florence').replace('Comuni del Pratomagno', 'Pratomagno municipalities')), t ? esc(t[0]) : `<span lang="it">${esc(l[2])}</span>`, t ? esc(t[1]) : esc(l[3])]; };
  const libEn = r => { const i = D.lib.indexOf(r), t = tr('lib', D.lib, E2.LIB, i); return `<p><b>${esc(EN.data(r[1]).replace('(capoluogo)', '(main town)'))}</b>${t ? '. ' + esc(t) : r[2] ? `. <span lang="it">${esc(r[2])}</span>` : ''}</p>`; };
  const cadEn = c => { const i = D.CAD.indexOf(c), t = tr('CAD', D.CAD, E2.CAD, i);
    return [`<b>${esc(c[0])}</b>`, esc(c[1].replace(' c.', ' approx.')), t ? esc(t[0]) : `<span lang="it">${esc(c[2])}</span>`, `${esc(EN.data(c[3]))}<br><span class="src">${esc(c[4].replace('luogo da verificare', 'place to be verified').replace('Firenze', 'Florence'))}</span>`, t ? esc(t[1]) : `<span lang="it">${esc(c[5])}</span>`]; };
  const enStr = slugS => fs.existsSync(path.join(ROOT, `en-${slugS}.html`)) || out[`en-${slugS}.html`];
  const altriEn = [['en.html', 'English', 'English summary', 'Antifascism and the Resistance in the Upper Valdarno, 1919–1946.'],
    ['en-comuni.html', 'English', 'The municipalities', 'The eleven municipalities of the Upper Valdarno and the 1944 massacres.'],
    ['en-cronologia.html', 'English', 'Timeline', 'From the miners\' leagues of 1917 to the last survivors.'],
    ['en-luoghi.html', 'English', 'Places of memory', 'Memorials, anniversaries and six itineraries.'],
    ['en-donne.html', 'English', 'Women', 'Couriers, witnesses, victims and the first vote of 1946.'],
    ['en-deportati.html', 'English', 'Deportees and internees', 'Auschwitz, Mauthausen, the military internees and the Laterina camp.'],
    ['en-dopo.html', 'English', 'After the war', 'Reconstruction, the 1946 vote, the mines and the memory of the massacres.'],
    ['en-giustizia.html', 'English', 'Justice denied', 'Allied investigations, the Schmalz acquittal, the «cabinet of shame» and compensation.'],
    ['en-lavoro.html', 'English', 'Work and struggle', 'Mines, ironworks, hat factories and sharecroppers, 1920–1960.'],
    ['en-cosa-resta.html', 'English', 'What remains', 'Streets, squares and schools named after antifascists, partisans and victims.']];

  /* cronologia */
  {
    const per = [['ventennio', 'The Fascist years, 1917–1939', 'From the miners\' leagues and the uprising of 1921 to the Special Tribunal and the Spanish Civil War.'],
      ['guerra', 'War and Resistance, 1940–1945', 'The war, the partisan brigades, the massacres of summer 1944 and the liberation of the valley.'],
      ['dopo', 'After the war, 1945–2023', 'The first free elections, the Republic, the trials that never took place and the memory of the massacres.']];
    let body = `<p>The main events of antifascism and the Resistance in the Upper Valdarno, in date order. Massacres of civilians are marked in red. The <a href="cronologia.html" hreflang="it">Italian timeline</a> can be filtered by period and searched by place or name.</p>`;
    for (const [k, t, d] of per) {
      const rows = D.ev.map((e, i) => [e, i]).filter(([e]) => e[1] === k || (k === 'guerra' && e[1] === 'stragi')).map(([e, i]) => [evDate(e[0]), evEn(i), e[1] === 'stragi']);
      body += sec(t, `<p>${esc(d)}</p>${tl(rows)}`, k);
    }
    body += sec('Read more', cards(altriEn.filter(c => c[0] !== 'en-cronologia.html')), 'more');
    out['en-cronologia.html'] = page({ file: 'en-cronologia.html', alt: 'cronologia.html', lang: 'en', title: 'Timeline of antifascism and the Resistance in the Valdarno, 1917–2023',
      desc: 'Timeline of the Upper Valdarno, Tuscany: miners\' strikes, Fascist violence, the partisan brigades, the massacres of 1944, the liberation and the trials.',
      crumbs: [], k: 'Timeline · 1917–2023', h1: 'Timeline', lead: 'Miners, Fascist squads, partisans and the massacres of 1944: a century of the valley\'s history, date by date.', body, ld: { '@type': 'CollectionPage' } });
    sidx.push(['en-cronologia', 'Timeline', testo(body).slice(0, 3000)]);
  }

  /* luoghi della memoria */
  {
    let body = `<p>Memorials, plaques and museums of the Upper Valdarno and the surrounding hills, the anniversaries celebrated each year and six itineraries to visit them. Ceremonies are in Italian and open to everyone; dates may change from year to year, so check with the municipality or the local ANPI section.</p>`;
    body += sec('On the map', omap(ptsLuoghi(D.luoghi.map((l, i) => i))), 'map');
    body += sec('The places', table(['Place', 'Municipality', 'What is remembered', 'Anniversary'], D.luoghi.map((l, i) => luogoEn(i))), 'places');
    body += sec('Calendar of anniversaries', table(['Date', 'Ceremony'], D.CAL.map((c, i) => calEn(i))), 'calendar');
    body += sec('Six itineraries', D.IT.map((r, i) => { const t = tr('IT', D.IT, E2.IT, i) || [r[0], r[1], r[3]];
      return `<h3>${i + 1}. ${esc(t[0])}</h3><p class="src">${esc(t[1])}</p><p>${esc(t[2])}</p><p class="src">Stops: ${r[2].map(j => esc(D.luoghi[j][0])).join(' → ')}</p>`; }).join(''), 'itineraries');
    body += sec('Read more', cards(altriEn.filter(c => c[0] !== 'en-luoghi.html')), 'more');
    out['en-luoghi.html'] = page({ file: 'en-luoghi.html', alt: 'luoghi.html', lang: 'en', title: 'Places of memory in the Valdarno: memorials and itineraries',
      desc: 'Memorials, museums and plaques of the Resistance and the 1944 massacres in the Upper Valdarno, Tuscany: map, calendar of anniversaries and six itineraries.',
      crumbs: [], k: 'Memory · Places and itineraries', h1: 'Places of memory', lead: 'Where the valley remembers: memorials, museums, plaques and the paths that link them.', body, ld: { '@type': 'CollectionPage' } });
    sidx.push(['en-luoghi', 'Places of memory', testo(body).slice(0, 3000)]);
  }

  /* cosa resta */
  {
    const OSM = JSON.parse(fs.readFileSync(path.join(__dirname, 'intitolazioni-osm.json'), 'utf8'));
    const voci = OSM.voci || [], gen = OSM.generiche || [], naz = OSM.nazionali || [];
    const nomeC = s => (COMUNI.find(c => c.slug === s) || {}).nome || '';
    const pts = [...INTIT.filter(x => x.ll).map(x => [x.ll[0], x.ll[1], `${x.chi}: ${INTIT_EN[INTIT.indexOf(x)][0]}`, 'en-cosa-resta.html#s-documented']),
      ...voci.map(v => [v.lat, v.lon, `${v.nome} (same name as ${v.chi}, dedication to be confirmed)`, 'en-cosa-resta.html#s-to-confirm']),
      ...gen.filter(v => v.lat).map(v => [v.lat, v.lon, `${v.nome}, ${v.loc}`, 'en-cosa-resta.html#s-resistance']),
      ...naz.filter(v => v.lat).map(v => [v.lat, v.lon, `${v.nome}, ${v.loc}`, 'en-cosa-resta.html#s-antifascists'])];
    let body = `<p>What in the valley still bears the names of the people remembered on this site: streets, squares, schools, clubs, gardens. Documented dedications have a source that says whom they are for. The others are places with the same first name and surname as a person on the site: they are probably named after them, but no source we have found says so, and they remain to be confirmed. Street names are given in Italian, as they appear on the signs.</p>`;
    body += sec('On the map', omap(pts) + `<p class="src">${pts.length} places. Positions from <a href="https://www.openstreetmap.org/" rel="noopener">OpenStreetMap</a> (data © OpenStreetMap contributors, ODbL licence). Dedications without a precise place, such as prizes, are not on the map.</p>`, 'map');
    body += sec('Documented dedications', table(['Person', 'What bears the name', 'Where', 'Source'], INTIT.map((x, i) => { const t = INTIT_EN[i];
      return [`<b>${esc(x.chi)}</b>`, `${esc(t[0])}${x.anno ? ` (${esc(x.anno)})` : ''}${x.certa ? '' : ' <span class="tag dv">to be confirmed</span>'}${t[1] ? `<br><span class="src">${esc(t[1])}</span>` : ''}`,
        x.comune ? `<a href="${enStr('comune-' + x.comune) ? 'en-' : ''}comune-${x.comune}.html">${esc(nomeC(x.comune))}</a>` : esc(x.fuori) + ' <span class="src">(outside the Valdarno)</span>',
        `<a href="${esc(x.fonte[1])}" rel="noopener" hreflang="it">${esc(x.fonte[0])}</a>`]; })), 'documented');
    if (voci.length) body += sec('Same name, dedication to be confirmed', `<p>Places in the valley that on OpenStreetMap bear the same first name and surname as a person on the site. The dedication is not confirmed: it may be someone else with the same name.</p>` + table(['Place', 'Municipality', 'Person on the site with the same name'], voci.map(v => [`<b>${esc(v.nome)}</b>`, esc(v.comuneNome || nomeC(v.comune)), v.pagina ? `<a href="${esc(v.pagina)}" hreflang="it">${esc(v.chi)}</a>` : esc(v.chi)])), 'to-confirm');
    if (gen.length) body += sec('Streets and squares of the Resistance and the Liberation', `<p>Every municipality in the valley has at least one street or square named after the Resistance, the Liberation, the martyrs of freedom (Martiri della Libertà) or 25 April, the day Italy celebrates its liberation.</p>` + table(['Municipality', 'Street or square', 'Where'], gen.map(v => [esc(v.comune), `<b>${esc(v.nome)}</b>`, esc(v.loc)])), 'resistance');
    if (naz.length) { const chi = [...new Set(naz.map(v => v.chi))];
      body += sec('Antifascists from all over Italy', `<p>Many streets in the valley remember antifascists from all over Italy, killed by the Fascists or the Germans, or dead after years in prison. They are listed by person, in date order.</p>` + table(['Person', 'Streets and squares'], chi.map(c => { const l = naz.filter(v => v.chi === c); return [`<b>${esc(c)}</b><br><span class="src">${esc(NAZ_EN[c] || l[0].bio)}</span>`, l.map(v => `${esc(v.nome)} (${esc(v.loc === v.comune ? v.comune : v.loc + ', ' + v.comune)})`).join('<br>')]; })), 'antifascists'); }
    body += `<p class="src">Searches on OpenStreetMap (Nominatim service), December 2026, municipality by municipality. Do you know of other streets, schools, clubs, prizes or plaques named after these people? <a href="contatti.html" hreflang="it">Let us know</a>, with a photo or a reference.</p>`;
    body += sec('Read more', cards(altriEn.filter(c => c[0] !== 'en-cosa-resta.html')), 'more');
    out['en-cosa-resta.html'] = page({ file: 'en-cosa-resta.html', alt: 'cosa-resta.html', lang: 'en', title: 'What remains: Valdarno streets named after antifascists',
      desc: 'Streets, squares, schools and gardens of the Upper Valdarno, Tuscany, named after partisans, antifascists and victims of 1944, with a map.',
      crumbs: [], k: 'Memory · What remains', h1: 'What remains', lead: 'Streets, squares, schools and gardens that bear the names of partisans, antifascists and victims.', body, ld: { '@type': 'CollectionPage' } });
    sidx.push(['en-cosa-resta', 'What remains', testo(body).slice(0, 3000)]);
  }

  /* Comuni */
  COMUNI.forEach(C => {
    const kw = [...C.alias, ...C.fraz];
    const inC = s => inComune(s, C);
    const ep = D.episodi.filter(e => inC(e[1]));
    const vitt = ep.reduce((s, e) => s + (+e[2] || 0), 0);
    const lib = D.lib.filter(r => has(r[0], C.alias));
    const voto = D.voto.filter(r => has(r[0], C.alias));
    const cad = D.CAD.filter(c => inC(c[4]));
    const li = D.luoghi.map((l, i) => i).filter(i => has(D.luoghi[i][1], C.alias));
    const F = D.F.filter(f => inC(f[2]));
    const SS = stragePer[C.slug] || [];
    const ptsSP = D.SP.filter(r => inC(r[1] + ', ' + r[2])).map(r => { const S = STRAGI.find(S => S.idx.includes(r[6])); return [r[5], r[4], `${r[1]}: ${r[3]} victims, ${EN.data(r[0])} 1944`, S ? `en-${S.slug}.html` : '']; });
    const pts = [...ptsSP, ...ptsLuoghi(li)];
    const prov = C.prov === 'Firenze' ? 'Florence' : C.prov;
    const file = `en-comune-${C.slug}.html`;
    let body = '';
    if (E2.NOTE[C.slug]) body += `<p class="src">${esc(E2.NOTE[C.slug])}</p>\n`;
    body += fotoHtml('comune-' + C.slug, true);
    if (SS.length) body += sec('The massacres of 1944', cards(SS.map(S => { const m = D.stragi[S.idx[0]], P = EN.PAGINE[S.slug], t = EN.STRAGI[S.idx[0]];
      return [`en-${S.slug}.html`, t ? t.data : EN.data(m.data), P ? P.titolo : S.titolo, `${m.n} victims.${t && t.nota ? ' ' + t.nota.charAt(0).toUpperCase() + t.nota.slice(1) + '.' : ''}`]; })), 'massacres');
    body += sec(`Killings recorded: ${ep.length} ${ep.length === 1 ? 'episode' : 'episodes'}, ${vitt} victims`, ep.length ? `<p>The episodes of Nazi and Fascist violence recorded by the Atlas of Nazi and Fascist Massacres in Italy within the municipality, from mass shootings to the killing of single farmers. The names of the victims are on the <a href="comune-${C.slug}.html#s-vittime" hreflang="it">Italian page</a>.</p>` + table(['Date', 'Place', 'Victims'], ep.map(([d, l, n, id]) => [esc(d.includes('1944') ? 'May 1944' : d.replace('.', '/') + '/1944'), epLuogo(l, id, true), n === 'd' ? '<span class="src">duplicate</span>' : n ? esc(n) : '<span class="src">n/a</span>'])) : '', 'episodes');
    body += sec('Where', omap(pts), 'map');
    body += sec('The liberation', lib.map(libEn).join(''), 'liberation');
    body += sec('Fallen partisans', table(['Name', 'Age', 'Unit', 'Date and place', 'How they died'], cad.map(cadEn)), 'fallen');
    body += sec('Partisan units in the area', cards(F.map(f => [`formazione-${slug(f[0])}.html`, f[1], f[0], 'Italian page: events, fallen and timeline of the unit.'])), 'units');
    body += sec('The vote of 2 June 1946', voto.length ? table(['Municipality', 'Republic', 'Monarchy', 'PCI', 'PSIUP', 'DC'], voto.map(r => [esc(r[0]), ...r.slice(1).map((v, i) => (i === 0 ? '<b>' : '') + v.toFixed(2) + '%' + (i === 0 ? '</b>' : ''))])) + '<p class="src">Institutional referendum and Constituent Assembly. PCI: Communist Party; PSIUP: Socialist Party; DC: Christian Democrats.</p>' : '', 'vote');
    body += sec('Places of memory', table(['Place', 'Municipality', 'What is remembered', 'Anniversary'], li.map(luogoEn)) + (() => { const cr = D.CAL.map((c, i) => i).filter(i => has(D.CAL[i][2] + ' ' + D.CAL[i][3], kw)); return cr.length ? '<h3>Anniversaries</h3>' + table(['Date', 'Ceremony'], cr.map(calEn)) : ''; })(), 'places');
    body += sec('Timeline', tl(evRowsEn(kw)), 'timeline');
    body += sec('In Italian', `<p>The <a href="comune-${C.slug}.html" hreflang="it">Italian page on ${esc(C.nome)}</a> also lists the names of all the victims, the antifascists persecuted by the regime, the volunteers in the Spanish Civil War, the partisans in the national records, plaques and monuments, streets named after the Resistance and press articles.</p>`, 'italian');
    body += sec('Read more', cards([[`comune-${C.slug}.html`, 'Italiano', C.nome, 'The full Italian page.'], ...altriEn.filter(c => c[0] !== 'en.html')]) + `<p class="src">Other municipalities: ${COMUNI.filter(o => o !== C).map(o => `<a href="en-comune-${o.slug}.html">${esc(o.nome)}</a>`).join(' · ')}.</p>`, 'more');
    const libTxt = lib[0] ? EN.data(lib[0][1]).replace('(capoluogo)', '(main town)') : '';
    const libFr = libTxt ? (/–/.test(libTxt) ? libTxt.replace(/^(.+?) – (.+)$/, 'liberated between $1 and $2') : 'liberated on ' + libTxt) : '';
    out[file] = page({ file, alt: `comune-${C.slug}.html`, lang: 'en', title: [`${C.nome}: antifascism, Resistance and the 1944 massacres`, `${C.nome}: Resistance and the 1944 massacres`].find(t => t.length <= 65),
      desc: [`${C.nome} (${prov}) under Fascism, in the Resistance and in the massacres of 1944${libFr ? ', ' + libFr : ''}: ${ep.length ? `${vitt} victims in ${ep.length} ${ep.length === 1 ? 'episode' : 'episodes'}, ` : ''}fallen partisans, memorials.`, `${C.nome} (${prov}) from Fascism to 1944${libFr ? ', ' + libFr : ''}: ${ep.length ? `${vitt} victims in ${ep.length} ${ep.length === 1 ? 'episode' : 'episodes'}, ` : ''}fallen partisans, memorials.`].find(d => d.length <= 160) || `${C.nome} (${prov})${libFr ? ', ' + libFr : ''}: fallen partisans, memorials.`,
      crumbs: [['en-comuni.html', 'Municipalities']], k: `Municipality · Province of ${prov}`, h1: C.nome,
      lead: esc(`${C.nome}, province of ${prov}: ${ep.length ? `${vitt} people killed by Nazi and Fascist violence in 1944` : 'the war and the Resistance'}${libFr ? `, ${libFr}` : ''}.`),
      body, ld: { about: { '@type': 'Place', name: C.nome, geo: { '@type': 'GeoCoordinates', latitude: C.geo[0], longitude: C.geo[1] } } } });
    sidx.push([file.replace(/\.html$/, ''), `${C.nome} (English)`, testo(body).slice(0, 3000)]);
  });
}

/* pagine di approfondimento (tools/extra.cjs) */
const ANNIV = require('./extra.cjs')({ D, page, sec, table, cards, esc, out, sidx, testo, COMUNI, inComune, has, STRAGI, comuneStats, PDL, PIETRE, ROOT, slug, CPCL });
fs.writeFileSync(path.join(__dirname, 'anniversari.json'), JSON.stringify(ANNIV, null, 1));
require('./extra2.cjs')({ D, page, sec, table, esc, out, sidx, testo, COMUNI, inComune, comuneStats, ROOT, slug, B });
require('./extra3.cjs')({ page, sec, esc, out, sidx, testo, cards });
require('./extra4.cjs')({ page, sec, esc, out, sidx, testo, cards });
require('./extra5.cjs')({ page, sec, esc, out, sidx, testo, cards, pmFoto });
require('./laterina.cjs')({ page, sec, esc, out, sidx, testo, cards, omap });
require('./vita.cjs')({ page, sec, out, sidx, testo });
require('./lavoro.cjs')({ page, sec, out, sidx, testo, cards });
require('./cartelli.cjs')({ D, page, esc, out, sidx, testo, ROOT });
require('./en3.cjs')({ page, sec, esc, out, sidx, testo, cards, pmFoto });

/* collegamenti al glossario (idempotente: toglie i vecchi e li rimette) */
function glossa(h) {
  const G = require('./extra2.cjs').GLOSSARIO.filter(g => g[4]);
  h = h.replace(/<a class="gl" href="glossario\.html#g-[a-z-]+" title="[^"]*">([^<]*)<\/a>/g, '$1');
  const i0 = h.search(/<main[\s>]/), i1 = h.lastIndexOf('</main>');
  if (i0 < 0 || i1 < 0) return h;
  const fatte = new Set();
  let skip = 0;
  const main = h.slice(i0, i1).split(/(<[^>]+>)/).map(part => {
    if (part.startsWith('<')) {
      const m = part.match(/^<(\/?)(a|h[1-6]|script|style|button|summary|svg|title|figcaption|th|dt|abbr)\b/i);
      if (m) skip += m[1] ? -1 : 1;
      return part;
    }
    if (skip > 0 || !part.trim()) return part;
    for (const [id, t, d, , w] of G) {
      if (fatte.has(id)) continue;
      const re = new RegExp(`(^|[^\\wÀ-ÿ])(${w})(?![\\wÀ-ÿ])`);
      if (re.test(part)) { fatte.add(id); const tt = t.replace(/[«»]/g, ''); part = part.replace(re, `$1<a class="gl" href="glossario.html#g-${id}" title="${tt === w ? d.split(/[:.,]/)[0].replace(/"/g, '') : tt}">$2</a>`); }
    }
    return part;
  }).join('');
  return h.slice(0, i0) + main + h.slice(i1);
}

/* il progetto: chi siamo, perché, come partecipare */
{
  const body = `<p class="big">Valdarno antifascista è un progetto aperto a tutti e senza scopo di lucro. Raccoglie le storie di chi, nel Valdarno superiore, si oppose al fascismo, combatté nella Resistenza o fu ucciso nelle stragi del 1944.</p>
<h2 class="sub" id="s-perche">Perché</h2>
<p>Chi ha vissuto quegli anni non c'è quasi più. Restano i nomi sulle lapidi, gli archivi, i libri, le testimonianze raccolte quando era ancora possibile. Questo sito prova a metterli insieme in un posto solo, gratuito e consultabile da chiunque, perché quei nomi non diventino soltanto pietre e perché chi cerca (una studentessa, un insegnante, il nipote di un partigiano) trovi da dove cominciare.</p>
<h2 class="sub" id="s-senza-lucro">Senza scopo di lucro</h2>
<ul class="fatti">
<li>Il sito è gratuito e lo resterà: non vende nulla, non chiede abbonamenti, non raccoglie fondi.</li>
<li>Non ci sono pubblicità né sistemi di tracciamento: nessun cookie, nessuna statistica sui visitatori, nessun font o script caricato da servizi esterni (le mappe di OpenStreetMap si caricano solo se le apri tu).</li>
<li>Il lavoro di ricerca e di scrittura è volontario.</li>
</ul>
<h2 class="sub" id="s-aperto">Aperto a tutti</h2>
<ul class="fatti">
<li>Puoi usare i testi. Sono in licenza <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it" rel="license noopener">Creative Commons BY-SA 4.0</a>: puoi copiarli, stamparli, portarli in classe o in un'assemblea, citando la fonte.</li>
<li>Puoi contribuire. Un nome che manca, un errore, una fotografia di famiglia, una lettera, il ricordo di un nonno: <a href="contatti.html">scrivici dalla pagina Contatti</a>. Ogni informazione viene verificata e pubblicata con la sua fonte. Il tuo nome compare solo se lo vuoi.</li>
<li>Puoi controllare tutto. Ogni dato indica da dove viene: l'Atlante delle stragi naziste e fasciste, la banca dati Partigiani d'Italia, il Casellario politico centrale, i libri e gli archivi elencati nelle <a href="fonti.html">Fonti</a>. Dove le fonti non concordano, il sito lo dice.</li>
<li>Il codice è pubblico. Il sito è fatto di pagine semplici, pubblicate su <a href="https://github.com/nouv84/valdarno-antifascista" rel="noopener">GitHub</a>: chiunque può vederne il funzionamento e riusarlo.</li>
</ul>
<h2 class="sub" id="s-memoria">La memoria è di tutti</h2>
<p>Il sito è uno strumento a disposizione delle sezioni ANPI, delle scuole, dei Comuni, dei musei e delle famiglie della valle. Se vi serve per una commemorazione, una ricerca o una lezione, usatelo.</p>
<p class="pmotto">«Ora e sempre Resistenza»</p>`;
  out['progetto.html'] = page({ file: 'progetto.html', title: 'Il progetto: un archivio aperto e senza scopo di lucro',
    desc: 'Valdarno antifascista è un progetto aperto a tutti e senza scopo di lucro per tenere viva la memoria dell\'antifascismo e della Resistenza nel Valdarno superiore.',
    crumbs: [], k: 'Il progetto', h1: 'Il progetto', lead: 'Un archivio aperto a tutti e senza scopo di lucro sull\'antifascismo e la Resistenza nel Valdarno superiore.', body, ld: { '@type': 'AboutPage' } });
  sidx.push(['progetto', 'Il progetto', testo(body)]);
}

/* contatti: il modulo invia a Web3Forms, che inoltra il messaggio per email.
   Nel sito compare solo la chiave d'accesso del modulo (pubblica per natura),
   mai l'indirizzo email di chi lo riceve. La chiave si mette in CONTATTI_CHIAVE. */
const CONTATTI_CHIAVE = 'ac7b79f0-a84d-41b0-9150-7472b59472ee';
{
  const body = `<p>Hai trovato un errore, conosci un nome che manca, hai documenti, fotografie, lettere o una testimonianza? Scrivici. Ogni dato nuovo verrà verificato e pubblicato con la sua fonte.</p>
<p>Puoi usare il modulo qui sotto oppure scriverci direttamente all'indirizzo <a href="mailto:valdarno1944@gmail.com">valdarno1944@gmail.com</a>, anche con allegati.</p>
<form class="cform" id="cform" data-key="${esc(CONTATTI_CHIAVE)}" novalidate>
  <div class="frow"><label for="c-nome">Nome e cognome</label><input id="c-nome" name="name" autocomplete="name" required maxlength="120"></div>
  <div class="frow"><label for="c-email">La tua email <span class="src">(per poterti rispondere)</span></label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
  <div class="frow"><label for="c-tipo">Di che cosa si tratta</label><select id="c-tipo" name="tipo"><option>Segnalo un errore</option><option>Segnalo un nome mancante</option><option>Ho documenti, foto o testimonianze</option><option>Ho una foto di un luogo della mappa</option><option>Scuole e didattica</option><option>Altro</option></select></div>
  <div class="frow"><label for="c-pagina">Pagina a cui ti riferisci <span class="src">(facoltativo)</span></label><input id="c-pagina" name="pagina" maxlength="200" placeholder="per esempio: La strage di Cavriglia"></div>
  <div class="frow"><label for="c-msg">Messaggio</label><textarea id="c-msg" name="message" rows="7" required maxlength="5000"></textarea></div>
  <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="frow fcheck"><input type="checkbox" id="c-ok" required><label for="c-ok">Ho letto l'<a href="privacy.html">informativa sulla privacy</a> e acconsento all'uso dei miei dati per ricevere una risposta, compreso l'inoltro tramite Web3Forms, servizio con sede fuori dall'Unione europea.</label></div>
  <button type="submit" class="btn send">Invia il messaggio</button>
  <p class="fstato" role="status" aria-live="polite"></p>
</form>
<div class="note"><p class="k">Informativa sui dati</p>Nome, email e messaggio servono solo per risponderti e per verificare le informazioni che invii. Il sito non li conserva: il modulo li trasmette al servizio Web3Forms, che li inoltra per email ai curatori. Non vengono ceduti ad altri né usati per altri scopi, e il tuo nome non compare sul sito senza il tuo consenso. Titolare del trattamento, conservazione dei messaggi e diritti (accesso, correzione, cancellazione, reclamo al Garante) sono spiegati nella pagina <a href="privacy.html">Privacy</a>.</div>
<p class="src">Puoi anche rivolgerti alle sezioni ANPI del Valdarno. Le fonti usate dal sito sono nella pagina <a href="fonti.html">Fonti</a>.</p>`;
  let h = page({ file: 'contatti.html', title: 'Contatti: segnala un errore, un nome o un documento',
    desc: 'Scrivi ai curatori di Valdarno antifascista per segnalare errori, nomi mancanti, documenti, fotografie o testimonianze sulla Resistenza nel Valdarno.',
    crumbs: [], k: 'Il progetto · Contatti', h1: 'Contatti', lead: 'Questo è un archivio aperto: aiutaci a completarlo.', body });
  h = h.replace('<script src="mappa.js"></script>', '<script src="contatti.js"></script>');
  out['contatti.html'] = h;
  sidx.push(['contatti', 'Contatti', 'Segnala un errore, un nome mancante, documenti, fotografie, testimonianze']);
}

/* privacy: informativa ai sensi degli artt. 13 e 14 del GDPR */
{
  const body = sec('Chi è il titolare', `<p>Titolari del trattamento dei dati personali raccolti da questo sito sono <b>i curatori di Valdarno antifascista</b>, un progetto di memoria storica senza scopo di lucro. Per qualsiasi domanda sui tuoi dati puoi scrivere all'indirizzo del progetto, <a href="mailto:valdarno1944@gmail.com">valdarno1944@gmail.com</a>, oppure dal modulo della pagina <a href="contatti.html">Contatti</a>, scegliendo «Altro».</p>`, 'titolare') +
  sec('Che cosa raccoglie il sito quando lo visiti', `<p>Niente che serva a riconoscerti. Il sito non usa cookie, non misura le visite, non ha pulsanti dei social network e non carica caratteri, video o script da altri siti.</p>
<ul class="fatti"><li>Le pagine sono pubblicate con GitHub Pages, un servizio di GitHub (gruppo Microsoft, Stati Uniti). Come ogni server web, GitHub riceve l'indirizzo IP di chi visita il sito e può registrarlo per motivi di sicurezza, secondo la sua <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">informativa</a>. GitHub aderisce al quadro UE-USA sulla protezione dei dati (Data Privacy Framework). La base giuridica è il legittimo interesse a pubblicare il sito in modo sicuro (art. 6, par. 1, lett. f del GDPR).</li>
<li>Le mappe non si caricano da sole: compaiono solo se premi «Mostra la mappa». A quel punto il tuo browser scarica le tessere della mappa dai server di OpenStreetMap, che ricevono il tuo indirizzo IP secondo la loro <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">informativa</a>.</li>
<li>Se scegli il tema scuro, la grafica classica o un filtro nella ricerca, il sito ricorda la scelta nella memoria del tuo browser (<i>localStorage</i>), senza inviarla a nessuno. Quando apri un risultato della ricerca, la parola cercata resta nella memoria della scheda (<i>sessionStorage</i>) per ritrovarla nella pagina che apri, e viene cancellata subito dopo. Puoi cancellarla dalle impostazioni del browser. Per questi dati tecnici non serve il consenso.</li>
<li>Molte pagine rimandano ad archivi e siti di altri (schede, articoli, video). Quando li apri valgono le loro regole.</li></ul>`, 'visita') +
  sec('Il modulo di contatto', `<p>Se ci scrivi dalla pagina <a href="contatti.html">Contatti</a> raccogliamo nome, email, la pagina a cui ti riferisci e il messaggio, più gli eventuali documenti o ricordi che decidi di mandarci. Scriverci è facoltativo, e i dati non sono usati per decisioni automatiche o profilazione.</p>
<ul class="fatti"><li>Li usiamo per risponderti e per verificare le informazioni che ci segnali prima di usarle nel sito.</li>
<li>La base giuridica è il tuo consenso (art. 6, par. 1, lett. a del GDPR), che dai spuntando la casella del modulo e che puoi ritirare quando vuoi.</li>
<li>Il modulo invia i dati a <a href="https://web3forms.com/privacy" rel="noopener">Web3Forms</a>, che li inoltra per email ai curatori. Web3Forms ha sede fuori dall'Unione europea: il trasferimento avviene sulla base del tuo consenso esplicito (art. 49, par. 1, lett. a del GDPR). I messaggi arrivano poi nella casella di posta del progetto, su Gmail, un servizio di Google (Stati Uniti) che aderisce al quadro UE-USA sulla protezione dei dati (Data Privacy Framework). Nessuno li vende, li cede ad altri o li usa per pubblicità.</li>
<li>Teniamo i messaggi finché servono a rispondere e a verificare le informazioni, e comunque non oltre due anni: dopo li cancelliamo dalla casella di posta. Se un'informazione viene pubblicata, sul sito resta la fonte, non i tuoi dati.</li>
<li>Il tuo nome compare sul sito solo se ce lo chiedi o se sei d'accordo. Altrimenti scriviamo, per esempio, «segnalazione di un lettore».</li></ul>`, 'modulo') +
  sec('Le persone di cui parla il sito', `<p>Il sito racconta soprattutto fatti del 1919-1946 e nomina vittime, partigiani, antifascisti, deportati e responsabili delle violenze, quasi tutti morti da molti anni. I dati vengono da fonti pubbliche o già pubblicate (archivi, libri, lapidi, giornali) e sono trattati per scopi di ricerca storica, sulla base del legittimo interesse alla ricerca e alla memoria (art. 6, par. 1, lett. f) e, per i dati sulle opinioni politiche, dell'art. 9, par. 2, lett. j del GDPR, con le garanzie dell'art. 89, gli artt. 101-103 del Codice in materia di protezione dei dati personali e le Regole deontologiche per il trattamento a fini di ricerca storica. Non pubblichiamo indirizzi, né dati di familiari o corrispondenti trovati nei documenti d'archivio.</p><p>Se sei un familiare, o una persona citata, e vuoi correggere un dato, aggiungere un'informazione o chiedere di togliere qualcosa, scrivici: valutiamo ogni richiesta, anche quelle degli eredi previste dall'art. 2-terdecies del Codice.</p>`, 'persone') +
  sec('I tuoi diritti', `<p>Puoi chiedere in qualsiasi momento di sapere quali dati abbiamo su di te, di correggerli, di cancellarli, di limitarne l'uso, di riceverne una copia o di opporti al loro trattamento (artt. 15-22 del GDPR). Basta scrivere a <a href="mailto:valdarno1944@gmail.com">valdarno1944@gmail.com</a> o dal modulo della pagina <a href="contatti.html">Contatti</a>. Se pensi che i tuoi dati siano trattati in modo scorretto puoi presentare reclamo al <a href="https://www.garanteprivacy.it/" rel="noopener">Garante per la protezione dei dati personali</a>.</p><p class="src">Informativa aggiornata a dicembre 2026.</p>`, 'diritti');
  out['privacy.html'] = page({ file: 'privacy.html', alt: 'en-privacy.html', title: 'Privacy · Valdarno antifascista',
    desc: 'Come Valdarno antifascista tratta i dati personali: niente cookie né statistiche, il modulo di contatto, le mappe, i dati storici e i tuoi diritti.',
    crumbs: [], k: 'Il progetto · Privacy', h1: 'Privacy', lead: 'Il sito non usa cookie e non traccia le visite. Qui spieghiamo quali dati passano comunque, e perché.', body });
  sidx.push(['privacy', 'Privacy', 'Informativa sui dati personali: cookie, modulo di contatto, mappe, diritti']);
}
/* privacy in inglese: stessa informativa della pagina italiana, che resta il testo di riferimento */
{
  const body = sec('Who is responsible', `<p>The personal data collected by this site are controlled by <b>the editors of Valdarno antifascista</b>, a non-profit project of historical memory. For any question about your data you can write to the project address, <a href="mailto:valdarno1944@gmail.com">valdarno1944@gmail.com</a>, or use the form on the <a href="contatti.html">contact page</a> (in Italian), choosing «Altro» (other).</p>`, 'controller') +
  sec('What the site collects when you visit', `<p>Nothing that could identify you. The site uses no cookies, does not count visits, has no social media buttons and loads no fonts, videos or scripts from other sites.</p>
<ul class="fatti"><li>The pages are published with GitHub Pages, a service of GitHub (Microsoft group, United States). Like any web server, GitHub receives the IP address of visitors and may log it for security reasons, under its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">privacy statement</a>. GitHub takes part in the EU-US Data Privacy Framework. The legal basis is our legitimate interest in publishing the site securely (Article 6(1)(f) GDPR).</li>
<li>Maps do not load by themselves: they appear only if you press «Mostra la mappa» (show the map). Your browser then downloads the map tiles from the OpenStreetMap servers, which receive your IP address under their <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">privacy policy</a>.</li>
<li>If you choose the dark theme, the classic layout or a search filter, the site remembers your choice in your browser's storage (<i>localStorage</i>) and sends it to no one. When you open a search result, the search word is kept in the tab's storage (<i>sessionStorage</i>) so it can be highlighted on the page you open, and is deleted straight after. You can clear it in your browser settings. No consent is needed for these technical data.</li>
<li>Many pages link to archives and sites run by others (records, articles, videos). When you open them, their own rules apply.</li></ul>`, 'visit') +
  sec('The contact form', `<p>If you write to us from the <a href="contatti.html">contact page</a> we collect your name, email address, the page you refer to and your message, plus any documents or memories you choose to send. Writing to us is optional, and the data are not used for automated decisions or profiling.</p>
<ul class="fatti"><li>We use them to reply and to check the information you report before using it on the site.</li>
<li>The legal basis is your consent (Article 6(1)(a) GDPR), which you give by ticking the box on the form and can withdraw at any time.</li>
<li>The form sends the data to <a href="https://web3forms.com/privacy" rel="noopener">Web3Forms</a>, which forwards them by email to the editors. Web3Forms is based outside the European Union: the transfer rests on your explicit consent (Article 49(1)(a) GDPR). The messages then reach the project mailbox on Gmail, a service of Google (United States), which takes part in the EU-US Data Privacy Framework. No one sells them, passes them on or uses them for advertising.</li>
<li>We keep messages as long as we need them to reply and to check the information, and in any case no longer than two years, after which we delete them from the mailbox. If a piece of information is published, the site keeps the source, not your data.</li>
<li>Your name appears on the site only if you ask for it or agree to it. Otherwise we write, for example, «a reader's report».</li></ul>`, 'form') +
  sec('The people the site writes about', `<p>The site deals mainly with events of 1919–1946 and names victims, partisans, antifascists, deportees and perpetrators of violence, nearly all of them long dead. The data come from public or already published sources (archives, books, memorial plaques, newspapers) and are processed for historical research, on the basis of the legitimate interest in research and memory (Article 6(1)(f)) and, for data on political opinions, Article 9(2)(j) GDPR, with the safeguards of Article 89, Articles 101–103 of the Italian Personal Data Protection Code and the Italian code of conduct for processing for historical research. We do not publish addresses, or data on relatives or correspondents found in archival documents.</p><p>If you are a relative, or a person mentioned on the site, and want to correct something, add information or ask us to remove something, write to us: we consider every request, including those from heirs under Article 2-terdecies of the Italian Code.</p>`, 'people') +
  sec('Your rights', `<p>You can ask at any time to know what data we hold about you, to have them corrected or erased, to restrict their use, to receive a copy or to object to their processing (Articles 15–22 GDPR). Just write to <a href="mailto:valdarno1944@gmail.com">valdarno1944@gmail.com</a> or use the form on the <a href="contatti.html">contact page</a>. If you believe your data are being handled wrongly you can lodge a complaint with the Italian data protection authority, the <a href="https://www.garanteprivacy.it/" rel="noopener">Garante per la protezione dei dati personali</a>, or with the authority of the EU country where you live.</p><p class="src">This is a translation. The <a href="privacy.html">Italian privacy notice</a> is the reference text. Updated December 2026.</p>`, 'rights');
  out['en-privacy.html'] = page({ file: 'en-privacy.html', alt: 'privacy.html', lang: 'en', title: 'Privacy notice · Valdarno antifascista',
    desc: 'How Valdarno antifascista handles personal data: no cookies or analytics, the contact form, the maps, historical data and your rights.',
    crumbs: [], k: 'The project · Privacy', h1: 'Privacy', lead: 'The site uses no cookies and does not track visits. Here we explain which data still pass through, and why.', body });
  sidx.push(['en-privacy', 'Privacy (English)', 'Privacy notice in English: cookies, contact form, maps, rights']);
}

/* pagina non trovata: i link relativi devono funzionare a qualunque profondità,
   sia su nouv84.github.io/valdarno-antifascista/ sia sul dominio */
{
  const body = `<p>L'indirizzo che hai aperto non esiste, o la pagina è stata spostata. Puoi cercare un nome, un paese o una data, oppure ripartire da una di queste pagine.</p>
<p><button type="button" class="btn hsearch" data-search>Cerca nel sito</button></p>
${cards([['index.html', 'Home', 'Valdarno antifascista', 'La memoria della valle, 1919–1946.'], ['stragi.html', 'Capitolo 4', 'Le stragi', 'La guerra ai civili nell\'estate del 1944.'], ['nomi.html', 'Albo', 'I nomi', 'Le vittime delle stragi, una per una.'], ['comuni.html', 'Territorio', 'I Comuni', 'La storia della valle, paese per paese.']])}`;
  let h = page({ file: '404.html', title: 'Pagina non trovata · Valdarno antifascista', desc: 'Questa pagina non esiste. Da qui si torna alla storia del Valdarno antifascista: ventennio, Resistenza, stragi del 1944, nomi e luoghi della memoria.', crumbs: [], k: 'Errore 404', h1: 'Pagina non trovata', lead: 'Questa pagina non c\'è, ma la storia della valle sì.', body });
  h = h.replace(/<link rel="canonical"[^>]*>\n/, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<script>document.write('<base href="' + (location.pathname.indexOf('/valdarno-antifascista/') === 0 ? '/valdarno-antifascista/' : '/') + '">')</script>`);
  h = h.replace('og/404.jpg', 'og/index.jpg');
  out['404.html'] = h;
}

/* ---------- scrittura ---------- */
for (const f of fs.readdirSync(ROOT)) if (/\.html$/.test(f) && fs.readFileSync(path.join(ROOT, f), 'utf8').includes(MARK) && !out[f]) fs.unlinkSync(path.join(ROOT, f));
for (const [f, h] of Object.entries(out)) fs.writeFileSync(path.join(ROOT, f), f.startsWith('en') ? h.replace(/>Apri →</g, '>Open →<') : h);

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

/* versione nei link a site.css e site.js, perché i browser non tengano la copia vecchia */
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
  const p = path.join(ROOT, f); const h = fs.readFileSync(p, 'utf8');
  let n = h.replace(/(href|src)="(site\.css|site\.js)(\?v=[^"]*)?"/g, (m, a, x) => `${a}="${x}?v=${VER(x)}"`);
  // tema scelto dal visitatore, applicato prima di disegnare la pagina (predefinito: chiaro)
  n = n.replace(/<!--tema-->[\s\S]*?<!--\/tema-->\n?/, '');
  n = n.replace(/<html lang="([a-z]+)"[^>]*>/, '<html lang="$1" data-grafica="museo">');
  n = n.replace(/<link rel="stylesheet" href="nuova\.css[^"]*">\n?/, '');
  n = n.replace(/<link rel="stylesheet" href="museo\.css[^"]*">\n?/, '');
  if (!n.includes('<!--tema-->')) n = n.replace('<link rel="stylesheet" href="site.css', `<!--tema--><script>try{const r=document.documentElement,q=new URLSearchParams(location.search).get('grafica');if(q)localStorage.setItem('grafica',q);if(localStorage.getItem('grafica')==='classica')delete r.dataset.grafica;if(localStorage.getItem('tema')==='scuro')r.dataset.theme='dark'}catch(e){}</script><!--/tema-->\n<link rel="stylesheet" href="site.css`);
  n = n.replace(/(<link rel="stylesheet" href="site\.css[^"]*">)/, `$1\n<link rel="stylesheet" href="museo.css?v=${VER('museo.css')}">`);
  // menu: lo stesso in tutte le pagine, con la voce della pagina corrente evidenziata
  {
    const G = [['Storia', [['ventennio.html', 'Ventennio'], ['luoghi-regime.html', 'Luoghi del regime'], ['guerra.html', 'Guerra e Resistenza'], ['partigiani.html', 'Partigiani'], ['stranieri.html', 'Stranieri nella Resistenza'], ['alleati.html', 'I soldati alleati'], ['stragi.html', 'Le stragi'], ['preti.html', 'I preti nella guerra'], ['estate-1944.html', "L'estate del 1944"], ['deportati.html', 'Deportati'], ['campo-laterina.html', 'Il campo di Laterina'], ['dopo.html', 'Il dopoguerra'], ['lavoro.html', 'Il lavoro e le lotte'], ['giustizia.html', 'Giustizia'], ['reparti.html', 'I reparti responsabili'], ['donne.html', 'Le donne'], ['giovani.html', 'I più giovani'], ['vita-quotidiana.html', 'La vita quotidiana']]],
      ['Memoria', [['nomi.html', 'I nomi'], ['comuni.html', 'Comuni'], ['cognomi.html', 'Cerca un cognome'], ['persone.html', 'Persone'], ['protagonisti.html', 'Protagonisti'], ['episodi.html', 'Episodi'], ['numeri.html', 'Numeri'], ['luoghi.html', 'Luoghi'], ['cosa-resta.html', 'Cosa resta'], ['voci.html', 'Voci e opere'], ['cronologia.html', 'Cronologia'], ['anniversari.html', 'Anniversari'], ['percorsi.html', 'Percorsi da scaricare']]],
      ['Fonti', [['fonti.html', 'Fonti e bibliografia'], ['documenti.html', "Documenti d'archivio"], ['domande.html', 'Domande e risposte'], ['ricercatori.html', 'Cosa manca'], ['glossario.html', 'Glossario'], ['insegnanti.html', 'Per insegnanti'], ['raccogliere-testimonianze.html', 'Raccogliere una testimonianza']]]];
    const links = G.map(([t, l]) => `<div class="grpn${l.some(([h]) => h === f) ? ' cur' : ''}"><button type="button" aria-expanded="false">${t} <span aria-hidden="true">▾</span></button><div class="menu${l.length > 10 ? ' lunga' : ''}">${l.map(([h, n]) => `<a href="${h}"${h === f ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</div></div>`).join('');
    n = n.replace(/(<div class="links">)[\s\S]*?(?=<a href="[^"]*" lang="(?:en|it)")/, `$1${links}`);
  }
  // glossario: la prima sigla di ogni tipo nel testo della pagina rimanda alla sua voce
  if (!f.startsWith('en') && f !== 'glossario.html' && f !== '404.html' && /<main[\s>]/.test(n)) n = glossa(n);
  // lingua: il pulsante EN/IT porta alla stessa pagina nell'altra lingua, se esiste
  const pair = f === 'index.html' ? 'en.html' : f === 'en.html' ? 'index.html' : f.startsWith('en-') ? f.slice(3) : fs.existsSync(path.join(ROOT, 'en-' + f)) ? 'en-' + f : '';
  const isEn = /^<!DOCTYPE html>\s*<html lang="en"/i.test(n) || f.startsWith('en');
  n = n.replace(/<a href="[^"]*" lang="(?:en|it)"[^>]*class="enl"[^>]*>(?:EN|IT)<\/a>/, isEn ? `<a href="${pair || 'index.html'}" lang="it" hreflang="it" class="enl" title="Italiano">IT</a>` : `<a href="${pair || 'en.html'}" lang="en" hreflang="en" class="enl" title="English">EN</a>`);
  if (pair && f !== '404.html' && !n.includes('hreflang="x-default"')) {
    const [it, en] = isEn ? [pair, f] : [f, pair];
    const u = x => x === 'index.html' ? B : B + x;
    n = n.replace(/(<link rel="canonical"[^>]*>)/, `$1\n<link rel="alternate" hreflang="it" href="${u(it)}">\n<link rel="alternate" hreflang="en" href="${u(en)}">\n<link rel="alternate" hreflang="x-default" href="${u(it)}">`);
  }
  if (n !== h) fs.writeFileSync(p, n);
}

require('child_process').execFileSync('python3', ['-I', path.join(ROOT, 'tools/miniature.py'), ...THUMBS], { stdio: 'inherit' });

{
const $id=i=>document.getElementById(i)||document.createElement(['q','qn','qe'].includes(i)?'input':'div');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const stragi=[
 {pg:"strage-pian-dalbero",nome:"Pian d'Albero",comune:"Figline e Incisa Valdarno (FI)",data:"20–21 giugno 1944",n:28,nota:"19 dopo la cattura, 9 in combattimento",
  testo:"Il 19 giugno una pattuglia della Brigata Sinigaglia cattura un'auto tedesca a San Martino Altoreggi. All'alba del 20 i tedeschi, guidati da civili presi in ostaggio, attaccano il casolare dei Cavicchi dove dormono quasi cento partigiani, quasi tutti disarmati. Molti fuggono, 21 sono catturati e 3 scappano durante il trasporto. Dopo un processo farsa 18 vengono impiccati a Sant'Andrea a Campiglia, tra loro Norberto Cavicchi (52 anni) e il figlio Aronne (14). Ucciso anche il nonno Giuseppe, 78 anni. I 19 civili sequestrati sono costretti ad assistere. Reparto: Fallschirm-Sanitätsabteilung 4 (4ª divisione paracadutisti).",
  diverg:"Lapidi e commemorazioni ricordano 39 vittime: includono nomi su cui l'Atlante non ha certezze (Carrese Enio, Mazzinghi Guido, Tucci Renato). La stele del 1954 a Sant'Andrea a Campiglia, dedicata agli impiccati, porta anche Vinicio Grint e Ferdinando Zocco, che per l'Atlante caddero in combattimento. La lapide in marmo dello stesso memoriale, dedicata ai caduti della 22ª bis brigata Sinigaglia, aggiunge tre partigiani sovietici e un ignoto «URSS». Renzo Pancino Maestri non compare su nessuna delle due.",
  fonti:"Atlante delle stragi, scheda di M. Barucci e G. Mori. Iscrizioni del memoriale di Sant'Andrea a Campiglia: scheda di Pietre della Memoria."},
 {pg:"strage-san-pancrazio",nome:"San Pancrazio",comune:"Bucine (AR)",data:"29 giugno 1944",n:58,nota:"55 civili, 2 militari, 1 sacerdote",
  testo:"All'alba la Feldgendarmerie-Trupp 1000 della divisione «Hermann Göring», al comando del capitano Heinz Barz, circonda il paese. Nel pomeriggio, dopo l'arrivo di un portaordini da Civitella, donne e ragazzi vengono cacciati e gli uomini portati nella cantina della fattoria Pierangeli, uccisi uno alla volta con un colpo alla testa. Il parroco don Giuseppe Torelli offre la propria vita in cambio di quella dei paesani: viene ucciso anche lui. Cinque uomini sono deportati, uno sopravvive fingendosi morto. Alcuni testimoni sentirono parlare italiano tra i soldati.",
  diverg:"Stampa: 71; elenco ANED: 60. L'Atlante elenca 58 nomi. Il sacrario nella cantina della fattoria porta circa 80 nomi, perché ricorda anche persone uccise in altri luoghi o in altri giorni: Modesta Rossi e il figlio Gloriano, uccisi a Solaia lo stesso 29 giugno, e don Modesto Gavilli, che il Giardino delle rose ricorda con la data dell'11 luglio. Il Giardino delle rose dà il 29 giugno anche a Pietro Brocci, 31 anni. Secondo la nipote Gabriella Panzieri fu invece ucciso in luglio vicino a Ociano, trascinato da un camion tedesco. Altre differenze sono solo di grafia (David e Davide, Temesvaro e Timisvaro, Angiolo e Angelo, Fulgerio e Fulgero). La scheda di NS-Täter in Italien chiama il parroco «don Gianfranco Torello»: le lapidi del sacrario e del cimitero scrivono don Giuseppe Torelli, 36 anni. La stessa scheda aggiunge alla Feldgendarmerie la compagnia d'allarme «Pauke», formata con soldati del reggimento corazzato «Hermann Göring», e racconta che durante le esecuzioni i tedeschi offrirono la vita a chi desse notizie sui partigiani: sei uomini accettarono, furono interrogati dalla Feldgendarmerie a Monte San Savino e poi mandati in un campo per lavoratori coatti.",
  fonti:"Atlante delle stragi, scheda di M. Conti, G. Fulvetti, A. Losi; NS-Täter in Italien. Iscrizioni del sacrario e del Giardino delle rose: schede di Pietre della Memoria. Ricordo di Gabriella Panzieri: S. Cerri Vestri, «1944: il fronte in Valdambra», 2011, pp. 99-101."},
 {pg:"strage-san-pancrazio",nome:"Civitella, Cornia, San Pancrazio",comune:"Civitella in Val di Chiana e Bucine (AR)",data:"29 giugno 1944",n:204,nota:"totale della giornata: 146 a Civitella, Cornia e Gebbia, 58 a San Pancrazio",
  testo:"Bilancio complessivo delle tre stragi del 29 giugno, presentate dai tedeschi come «rappresaglia» per l'uccisione di due soldati nel circolo di Civitella il 18 giugno. Le stragi furono forse parte dell'operazione antipartigiana «Seidenraupe» (22 giugno–8 luglio), a cui un documento della Wehrmacht attribuisce 391 morti, ma il collegamento non è confermato.",
  diverg:"Atlante delle stragi e NS-Täter: 204; Regione Toscana: 244; altre fonti giornalistiche: 235.",
  fonti:"Regione Toscana; Il Post, 2024; NS-Täter in Italien."},
 {pg:"strage-cavriglia",nome:"Castelnuovo dei Sabbioni",comune:"Cavriglia (AR)",data:"4 luglio 1944",n:74,nota:"",
  testo:"Verso le 7 i soldati della «Göring» circondano il paese minerario. Circa 50 uomini sono messi contro il muro della chiesa e mitragliati, poi tocca a un secondo gruppo di circa trenta. Il parroco don Ferrante Bagiardi, 48 anni, chiede di dare loro la comunione e offre la propria vita: muore con loro, come il seminarista Ivo Cristofani, 16 anni. I corpi vengono coperti di mobili e bruciati, le case saccheggiate e incendiate. Due uomini fuggiti diventano testimoni chiave. Secondo Filippo Boni si salvarono in cinque, scappando dalla piazza poco prima dell'esecuzione: Orlando Goli e Dario Ussi saltarono dal muro sul lato ovest e si nascosero in un cunicolo, Pietro Galante, Aldo Dini, allora diciassettenne, e Mario Berretti fuggirono dal portone di casa Zannuccoli. L'11 luglio don Aldo Cuccoli e l'ingegner Ugo Mercante, con un gruppo di volontari, portarono 72 corpi al cimitero con un barroccio e li seppellirono in una fossa comune. Roberto Filandi e Sabatino Pieralli, uccisi lontano dalla piazza, erano già stati sepolti.",
  diverg:"Alcune fonti: 73. La lapide del 1946 sulla cappella dei martiri ricorda 83 paesani e il loro sacerdote uccisi il 4 e l'11 luglio: sono i morti di Castelnuovo e delle Màtole insieme (74 e 10). Il colonnello Fritz Fullriede, che pochi giorni dopo prese il comando di un reggimento della «Hermann Göring», scrisse nel diario il 16 luglio 1944, passando da Castelnuovo: «Qui i nostri avevano ucciso circa 200 abitanti e danneggiato la cittadina perché in quel luogo soldati tedeschi erano stati assassinati dagli italiani e fatti saltare dei ponti». Secondo Carlo Gentile (NS-Täter in Italien) i rapporti tedeschi di quei giorni non registrano perdite della divisione nella zona: la strage fu forse una misura «preventiva», perché la divisione e il suo corpo d'armata stavano per installare lì i comandi.",
  fonti:"Atlante delle stragi; NS-Täter in Italien; Comune di Cavriglia; F. Boni, «Muoio per te», Longanesi 2021, pp. 327–336 (elenco nominativo con date di nascita) e 336 (sepoltura e sopravvissuti). Lapide del 1946: scheda di Pietre della Memoria."},
 {pg:"strage-cavriglia",nome:"Meleto",comune:"Cavriglia (AR)",data:"4 luglio 1944",n:93,nota:"",
  testo:"Tra le 6 e le 6.45 il paese, dove vivono circa 600 persone tra residenti e sfollati, viene circondato. Gli uomini sono radunati vicino al monumento ai caduti della Grande Guerra. Il parroco don Giovanni Fondelli, 59 anni, dà loro la comunione. Divisi in quattro gruppi, sono portati nelle aie dei poderi Rossini, Pasquini, Benini e Melani e mitragliati. I corpi vengono bruciati, le case saccheggiate e in parte incendiate. Con i tedeschi c'erano anche alcuni soldati italiani. Dalle aie riuscirono a salvarsi Augusto Sottani, nascosto in una conca dentro una stanza dell'aia Rossini, Gaetano Rossini, fuggito in un campo di granturco vicino all'aia Pecci, e Benito Morelli, gravemente ferito nell'aia Benini.",
  diverg:"Un'altra fonte riporta 94. Il monumento del 1999 di «Meleto vuole ricordare» elenca 97 nomi, tutti presenti nell'albo della giornata, alcuni con grafie diverse: Borgheresi Odon (Adon sul monumento, Abdon sull'edicola a lui dedicata), Failli Orazio (Grazio), Pratellesi Pasquino (Pasqualino sul monumento, Pasquale sul cippo delle vittime civili), Camici Giovacchino (Gioacchino), Casucci Giovan Battista (Cacuggi), Rossini Valentino (Valente sul cippo). L'elenco di Filippo Boni, con le date di nascita, scrive Adon (Abdon) Borgheresi, Pasqualino Pratellesi, Valentio Rossini, Terzilio Dumossi e Gabbriello Baldi.",
  fonti:"Atlante delle stragi; «Meleto vuole ricordare»; F. Boni, «Muoio per te», Longanesi 2021, pp. 337–347. Iscrizioni dei monumenti di Meleto: schede di Pietre della Memoria."},
 {pg:"strage-le-matole",nome:"Le Màtole",comune:"Cavriglia (AR)",data:"11 luglio 1944",n:10,nota:"uomini tra 21 e 48 anni",
  testo:"Una settimana dopo le stragi del 4 luglio, la compagnia d'allarme «Vesuv» della «Hermann Göring» fucila dieci uomini alle Màtole durante un rastrellamento. Con loro e con le altre uccisioni di quei giorni (la miniera Allori, Poggio alle Valli, San Pancrazio di Cavriglia) si arriva alle 192 vittime ricordate dal Comune.",
  diverg:"Nessuna.",
  fonti:"Atlante delle stragi; rapporto SIB, WO 204/11477; F. Boni, «Muoio per te», Longanesi 2021, pp. 348–349 (elenco con date di nascita) e 349–350 (le altre sei vittime di luglio nel comune)."},
 {pg:"strage-san-giustino-ponte-orenaccio",nome:"San Giustino Valdarno e Ponte Orenaccio",comune:"Loro Ciuffenna (AR)",data:"3–6 luglio 1944",n:39,nota:"7 il 3 luglio, 32 il 6 luglio",
  testo:"Il 3 luglio i partigiani tendono un'imboscata a un camion tedesco. Un'ora dopo arrivano autoblindo: case incendiate, quindici ostaggi mitragliati sul posto, sette muoiono, otto si salvano fingendosi morti. Il 6 luglio, mentre i paesani portano i corpi al cimitero, i tedeschi li catturano insieme ad altri uomini rastrellati e li fucilano al Ponte Orenaccio: 32 morti, il più giovane di 17 anni. Reparti della 15ª Panzergrenadier-Division, generale Rodt, maggiore Wiegand, capitano Weber.",
  diverg:"Nella descrizione della scheda si parla di 26 corpi, mentre l'elenco nominativo ne conta 32. NS-Täter in Italien parla di 42 fucilati a San Giustino. Nella stessa banca dati, la scheda di Carlo Gentile sulla 15ª Panzergrenadier-Division scrive che gran parte degli uomini uccisi nel Pratomagno in quei giorni, almeno 50, morì per rappresaglia dopo tre attacchi di commando britannici tra il 3 e l'11 luglio; le fonti italiane parlano di un'imboscata partigiana. Le lapidi non coincidono del tutto con l'elenco dell'Atlante. Il cippo della Grotta, posto dai figli di Luigi Griselli, e la lapide del 1945 del CLN e del Comune di Loro Ciuffenna nominano tra i morti del 3 luglio Giuseppe Silvini (sul cippo «Siluini»), che nell'elenco manca. Nello schedario «Partigiani d'Italia» la commissione toscana registra come «caduto» un Giuseppe Silvini nato il 16 gennaio 1879, senza data né luogo della morte: è probabilmente lui, e avrebbe avuto 65 anni. Guido Castellucci invece non compare su nessuna delle due. Il monumento dell'Orenaccio porta Achille Corduri e Ugo Pasqualini dove l'elenco ha Achille Fabbri Bazzanti e Gaetano Pasqualini (la lapide del 1945 ha questi ultimi due). Silvestro Persiani non è né sul monumento né sulla lapide del 1945.",
  fonti:"Atlante delle stragi, schede di G. Fulvetti; WO 204/11484. Bonn: indagine archiviata nel 1973 per insufficienza di prove; La Spezia 2004: archiviazione. Iscrizioni del cippo della Grotta, del monumento dell'Orenaccio e della lapide del 1945 a Loro Ciuffenna: schede di Pietre della Memoria."},
 {pg:"strage-bucine-luglio-1944",nome:"Bucine e frazioni",comune:"Bucine (AR)",data:"7–11 luglio 1944",n:21,nota:"civili tra 16 e 69 anni",
  testo:"Dopo la morte di due soldati tedeschi, attribuita ai partigiani (il rapporto britannico del 1945 non riesce a stabilire come morirono), reparti di rifornimento della «Göring» rastrellano gli uomini: fucilazioni a Campitello–Perelli Vignali (7 luglio), a Ristolli e Poggio del Fattore (9 luglio), a Capannole (8 luglio). Tre ostaggi sono costretti a scavarsi la fossa. Una squadra antipartigiana guidata da un certo Hartens usa uno degli ostaggi, Ernesto Poggi, come guida, poi lo uccide a Ristolli. A San Leolino Dante Bernini è fucilato in pubblico. Il parroco don Vincenzo Ughi, che tenta di salvare gli ostaggi, viene trattenuto.",
  diverg:"Le deposizioni raccolte dagli investigatori britannici nel 1945 correggono la scheda dell'Atlante in alcuni punti: Capannole l'8 luglio e non l'11, Dante Bernini ucciso a San Leolino il 9 luglio, Pietro Romanelli morto il 9 luglio, età diverse per Plinio Romanelli e Lido Arrigucci.",
  fonti:"Atlante delle stragi; deposizioni SIB del 1945 in A. Ensoli, U. Ragozzino, R. Adami, «Strage impunita, strage dimenticata», Consiglio regionale della Toscana, 2010."},
 {pg:"strage-loro-ciuffenna-luglio-1944",nome:"Loro Ciuffenna",comune:"Loro Ciuffenna (AR)",data:"11–12 luglio 1944",n:10,nota:"tra cui il parroco",
  testo:"Durante il rastrellamento del Pratomagno ufficiali tedeschi arrestano cinque giovani: quattro sono impiccati nella piazza del paese, il quinto è trovato alla Rocca. Altri quattro uomini vengono uccisi in paese, tra loro un soldato siciliano rimasto senza nome. Il parroco don Dante Ricci è ucciso a Faeto.",
  diverg:"Le fonti non concordano sul luogo della morte di don Ricci. Il cippo dei partigiani alla Trappola, datato 12 luglio 1944, ricorda dieci nomi: i sette giovani dell'elenco (con «Margiacchi Giacinto» al posto di Giustino), il «soldato di Trapani», un «Magg. Costantino Magris» e un ignoto. Don Ricci non c'è. Il pannello del 2014 a Faeto distingue Faeto (11 luglio, un morto) dalla Trappola (12 luglio, dieci morti). Magris potrebbe essere uno dei due ignoti dell'elenco, ma nessuna fonte consultata lo conferma: secondo le annotazioni dell'Atlante non è stato rintracciato nei registri degli atti di morte di Loro Ciuffenna, e non ha una scheda nello schedario «Partigiani d'Italia».",
  fonti:"Atlante delle stragi. Iscrizioni del cippo della Trappola e del pannello di Faeto: schede di Pietre della Memoria."},
 {pg:"strage-villa-il-focardo",nome:"Villa Il Focardo, Troghi",comune:"Rignano sull'Arno (FI)",data:"3 agosto 1944",n:3,nota:"tre donne",
  testo:"Robert Einstein, ebreo, cugino del fisico Albert, vive dal 1937 al Focardo con la moglie Cesarina Mazzetti e le figlie Luce e Anna Maria, valdesi. A fine luglio si nasconde nei boschi. Il 3 agosto, giorno della liberazione di Rignano, un reparto tedesco in ritirata occupa la villa, chiude tutti nelle stanze, cerca Robert, poi accusa le tre donne di spionaggio e le uccide a colpi di mitra al piano di sopra. La villa viene incendiata. Le nipoti Lorenza e Paola Mazzetti sopravvivono, e Lorenza racconterà la strage nel romanzo «Il cielo cade» (1961). Robert si uccide sulle rovine il 13 luglio 1945.",
  diverg:"I testimoni parlarono di SS, ma le ricerche di Carlo Gentile non hanno trovato SS nella zona. Nel 2005 la Zentrale Stelle di Ludwigsburg ha indagato su ufficiali del 104° reggimento Panzergrenadier, e nel 2007 gli atti sono passati alla procura di Frankenthal.",
  fonti:"Atlante delle stragi."},
 {pg:"strage-cavriglia",nome:"Massa dei Sabbioni e San Martino",comune:"Cavriglia (AR)",data:"4 luglio 1944",n:6,nota:"2 + 4",
  testo:"A Massa dei Sabbioni verso mezzogiorno vengono presi il parroco don Ermete Morini, 34 anni, e due giovani: uno fugge durante un bombardamento alleato, gli altri due sono uccisi e bruciati. A San Martino in Pianfranzese circa quattordici uomini sono rastrellati all'alba. Quattro civili, portati come ostaggi verso San Cipriano, vengono uccisi alle 11 con le baionette e bruciati.",
  diverg:"Totale comunale: 173 per l'Atlante e il Comune; 192 nelle commemorazioni ufficiali, che contano tutte le uccisioni dal 4 all'11 luglio.",
  fonti:"Atlante delle stragi; NS-Täter in Italien; F. Boni, «Muoio per te», Longanesi 2021, pp. 347–348."}
];

/* Albo dei nomi: "Cognome Nome|età|nota" (fonte: Atlante delle stragi) */
const albo=[
 {pg:"strage-cavriglia",pl:"La strage di Cavriglia",t:"Cavriglia, 4 luglio 1944",s:"Castelnuovo dei Sabbioni, Meleto, Massa dei Sabbioni, San Martino. 173 uomini. Età calcolate sulle date di nascita date da F. Boni, «Muoio per te».",n:`Abrate Ferruccio|67|medico-chirurgo presso il Pronto Soccorso della Società Mineraria del Valdarno;Bagiardi don Ferrante|48|parroco di Castelnuovo dei Sabbioni;Balbetti Giulio|73|colono della miniera Piandicolle;Baldassini Aldo|49|operaio presso l'officina meccanica dell'impianto di bricchettazione di Ponte alle Forche della Società Mineraria del Valdarno;Baldassini Augusto|74|pensionato (ex capo muratore);Beni Giovanni|78|pensionato (ex sorvegliante della Società Mineraria del Valdarno);Biagini Domenico|85|pensionato (ex operaio piazzali della Società Mineraria del Valdarno);Biancalani Federigo|32|geometra, capo servizio gallerie della Società Mineraria del Valdarno;Bonadiman Carlo|57|elettrotecnico, capo officina della Società Mineraria del Valdarno;Bonci Adolfo|76|pensionato;Bonci Angiolo Vittorio|84|pensionato, invalido;Bonci Fortunato|34|anche «Mario», impiegato tecnico, vice direttore della miniera Le Carpinete;Boni Annibale|65|macellaio;Borchi Giovanni|35|impiegato presso la Società Elettrica del Valdarno, residente a Montevarchi;Borchi Zanobi|66|pensionato (ex operaio piazzali della Società Mineraria del Valdarno);Borgia Mariano|60|anche «Rutilio», portalettere, barbiere;Borgogni Andrea|75|pensionato (ex guardia giurata della Società Mineraria del Valdarno);Bottonelli Romano|68|pensionato (ex operaio meccanico);Brandini Settimio|40|anche «Giuseppe», telefonista della Società Mineraria del Valdarno;Bucci Raffaello|77|calzolaio, residente a Figline (ma in quel tempo presso il figlio, residente a Castelnuovo);Burbui Agostino|47|operaio;Camici Angiolo|56|calzolaio;Camici Gualtiero|47|caposervizio ai piazzali delle miniere della Società Mineraria del Valdarno;Camici Pilade|60|muratore della Società Mineraria del Valdarno;Caselli Ottavio|39|fornaio;Cavalli Giorgio|33|dottore in Economia, caposervizio miniera S. Barbara della Società Mineraria del Valdarno;Cavicchioli Adolfo|40|anche «Rodolfo», macchinista locomotive della Società Mineraria del Valdarno;Ceccherini Adelindo|45|colono della Società Agricola del Valdarno;Ciambellini Anselmo|44|impiegato della Società Mineraria del Valdarno;Ciambellini Antonio|64|sorvegliante della Società Mineraria del Valdarno, residente a San Giovanni Valdarno;Corsi Giuseppe|61|possidente;Cottoni Angiolo|66|pensionato (ex armatore ferrovie della Società Mineraria del Valdarno);Cristofani Ivo|16|seminarista, studente nel Seminario di Fiesole;Degli Innocenti Agostino|64|operaio, pensionato;Donati Nello|64|operaio alla segheria della Società Mineraria del Valdarno;Filandi Roberto|73|pensionato, invalido;Foggi Araldo|31|operaio, pesatore della Società Mineraria del Valdarno;Francalanci Franco|64|cavallaio presso l'Impresa di trasporti a cavallo di Mario Biagioni;Galli Enrico|67|colono della Società Agricola del Valdarno;Garzonetti Vittorio|73|anche «Vittore», esercente;Giannini Andrea|75|anche «Mindo», pensionato (ex fabbro);Giuffredi Otello|32|impiegato presso la miniera Piandicolle;Grazzini Nello|34|colono;Grillo Santo|24|studente della facoltà di Legge (ufficiale dell'esercito, sbandato), residente a Catania (a Castelnuovo dopo l'8 settembre 1943);Lari Armando|55|operaio presso la miniera Piandicolle;Lucherini Adelmo|37|operaio presso l'officina meccanica della Società Mineraria del Valdarno;Lucherini Amato|62|sorvegliante della Società Mineraria del Valdarno;Mercante Giovanni|71|colonnello dell'esercito a riposo, residente a Napoli (sfollato, presso il figlio, a Castelnuovo);Minenna Domenico|24|studente (sottufficiale dell'esercito, sbandato), residente a Bitonto (a Castelnuovo dopo l'8 settembre 1943);Nannoni Estevan|29|operaio minatore della Società Mineraria del Valdarno;Neri Remigio|65|accollatario (trasporti con cavalli per la Società Mineraria del Valdarno);Neri Rolando|31|impiegato (Ufficio piazzali) della Società Mineraria del Valdarno;Pasinetti Giovanni|28|geometra, impiegato della Società Mineraria del Valdarno;Periccioli Girolamo|68|cancelliere capo del Tribunale militare, residente a Firenze (sfollato a Castelnuovo dalla figlia);Piccioli Martino|62|operaio della Società Mineraria del Valdarno;Pieralli Sabatino|60|colono (nel podere Casini);Pierazzi Luigi|72|pensionato (ex sorvegliante della Società Mineraria del Valdarno);Pierazzini Emilio|27|impiegato (daziere a Castelnuovo dei Sabbioni), residente a San Giovanni Valdarno;Polverini Giuseppe|39|impiegato (Ufficio approvvigionamenti) della Società Mineraria del Valdarno;Rossinelli Teodosio|37|sarto e poi impiegato (Ufficio piazzali) della Società Mineraria del Valdarno;Saggioli Silla|44|impiegato (capo magazziniere) della Società Mineraria del Valdarno, residente a San Giovanni Valdarno;Secciani Brunetto|38|elettricista della Società Mineraria del Valdarno;Tilli Ferdinando|55|esercente;Tinacci Brunetto|32|operaio falegname e vigile del fuoco, residente a Figline Valdarno (sfollato a Massa);Trefoloni Fedele|56|impiegato presso la Cooperativa di Consumo;Trefoloni Guido|34|capo minatore;Trefoloni Primo|56|parrucchiere (e poi operaio);Tricoli Mario|26|impiegato, residente a Napoli (marinaio a Livorno, sfollato a Castelnuovo dopo l'8 settembre 1943);Tricoli Massimo|24|operaio, residente a Napoli (marinaio a La Spezia, sfollato a Castelnuovo dopo l'8 settembre 1943);Ussi Oscar|33|operaio (capo squadra impianto di bricchettazione) della Società Mineraria del Valdarno;Uva Natale|58|muratore, residente a Livorno (sfollato a Castelnuovo);Venturi Nello|35|operaio minatore;Zangheri Adolfo|55|operaio, residente a San Giovanni Valdarno (sfollato a Castelnuovo);Zeni Angiolo|58|operaio (pompista in galleria) della Società Mineraria del Valdarno;Artini Pietro|40|operaio, residente a San Giovanni Valdarno;Baldi Gabriello|61|operaio;Balsimelli Guido|41|operaio (arganista presso la miniera di S. Donato della Società Mineraria del Valdarno);Bartolini Alfredo|64|artigiano-falegname;Bartolini Egidio|72|pensionato (ex operaio meccanico);Bartolini Elio|39|artigiano-falegname;Becattini Natale|26|operaio, residente a San Giovanni Valdarno;Benini Gino|58|colono della fattoria Rosselli-Del Turco;Biagini Vasco|44|operaio, residente a Livorno (sfollato a Meleto dal settembre 1943);Bindelli Luigi|17|anche «Luigino», colono (presso la famiglia Rossini);Bonaccorsi Atos|36|operaio, residente a Livorno;Bonaccorsi Oscar|34|fattorino, invalido, residente a Livorno;Borgheresi Odon|15|studente, residente a Figline Valdarno;Bottai Antonio|56|pensionato (invalido di guerra), ex garzone macellaio;Brilli Giuseppe|79|pensionato (ex operaio);Brogi Azelio|31|parrucchiere, residente a San Giovanni Valdarno;Camici Andrea|35|anche «Ofelio», artigiano-fabbro;Camici Dino|34|elettricista (presso la Società Elettrica del Valdarno);Camici Giovacchino|64|pensionato (ex muratore);Camici Giulio|29|muratore;Camici Modesto|71|pensionato (ex operaio);Camici Osvaldo|32|anche «Nando», artigiano-muratore;Camici Ruggero|67|pensionato (ex impiegato della miniera Poggio Avane);Camici Silvio|69|anche «Attilio», pensionato (ex muratore);Casucci Giovan Battista|38|guardia giurata, magazziniere alla miniera Poggio Avane, residente a San Giovanni Valdarno;Cheti Lanfranco|27|cancelliere, residente a San Giovanni Valdarno;Chianni Antonio|58|colono presso la famiglia Melani, residente a Figline Valdarno;Chianni Bruno|33|colono presso la famiglia Melani a Meleto, residente a Figline Valdarno;Ciapi Antonio|68|pensionato (ex falegname);Coccoloni Ferdinando|74|pensionato;Corsi Ezio|37|colono, residente a Cavriglia;Cuccoli Mario|19|colono (nel podere dell'avvocato Gambassi);De Carolis Ettore|40|tipografo, residente a Roma (sfollato a Meleto in Masseto nella Villa Gambassi);Dumossi Dino|29|operaio;Dumossi Faustino|57|operaio (della Società Mineraria del Valdarno);Dumossi Tersilio|24|manovale presso la miniera Le Carpinete;Ermini Antonio|43|calzolaio, residente a San Giovanni Valdarno (Porcellino);Ermini Giuseppe|67|pensionato (ex esercente generi alimentari);Fabbri Mario|41|parrucchiere, residente a San Giovanni Valdarno (sfollato a Meleto);Failli Orazio|43|guardia giurata, residente a San Giovanni Valdarno (sfollato a Meleto);Ferrati Cesare|49|sarto tagliatore, residente a Firenze (sfollato a Meleto);Ferrati Dino|47|sarto, residente a San Giovanni Valdarno (sfollato a Meleto);Fondelli don Giovanni|59|parroco di Meleto;Forasti Umberto|66|operaio;Freccioni Antonio|66|pensionato;Gonnelli Armando|39|guardia giurata, residente a San Giovanni Valdarno;Gonnelli Pilade|45|falegname, residente a San Giovanni Valdarno;Innocenti Arduino|50|sorvegliante presso le miniere della Società Mineraria del Valdarno;Innocenti Luigi|88|pensionato;Lachi Alfredo|21|autista, residente a San Giovanni Valdarno;Lachi Giustino|47|barrocciaio-deviatore alla miniera Le Carpinete, residente a San Giovanni Valdarno;Malvisi Giustino|48|operaio, residente a San Giovanni Valdarno;Mariottini Agostino|54|venditore ambulante;Martini Cesare|57|colono (nel podere di Bellini Luigi);Martini Gino|40|colono (nel podere dell'avv. Gambassi);Marziali Bruno|33|manovale, residente a San Giovanni Valdarno (Porcellino);Marzocchi Argante|22|studente, residente a Firenze;Matassini Numa|50|impiegato (della Società Elettrica Valdarno, a Montevarchi);Meacci Giustino|55|colono (della fattoria Rosselli-Del Turco);Melani Brunetto|43|colono (della fattoria Rosselli-Del Turco);Melani Luigi|70|pensionato;Melani Mario|26|colono (della fattoria Rosselli-Del Turco);Melani Virgilio|35|colono (della fattoria Rosselli-Del Turco);Morelli Giovan Battista|34|colono (nel podere Rosselli-Del Turco);Morelli Mario|29|colono (nel podere Rosselli-Del Turco);Mugnai Giuseppe|42|anche «Nore», minatore (della Società Mineraria del Valdarno);Mugnai Luigi|57|colono (nel podere di Bellini Luigi);Navarrini Marino|28|operaio (nelle miniere della Società Mineraria del Valdarno);Neri Pasquale|63|operaio (agricoltore per Rosselli-Del Turco);Nocini Pietro|31|operaio (presso la miniera della Società Poggio Avane);Panicali Amedeo|40|operaio, residente a Livorno;Pascasi Pasquale|32|barrocciaio, residente a San Giovanni Valdarno;Pasquini Guido|44|colono (nel podere del Bettini di Pontedera);Pasquini Pietro|73|colono (nel podere del Bettini di Pontedera);Pastorini Ivan|21|operaio (presso la lampisteria S. Paolo della Società Mineraria del Valdarno);Pazzagli Elio|46|impiegato, residente a San Giovanni Valdarno;Peretoli Eugenio|73|pensionato;Piccioli Emilio|63|fattore (dei Rosselli-Del Turco);Pieralli Egisto|59|operaio, residente a Cavriglia;Pratellesi Pasquino|43|colono (del podere della fattoria Rosselli-Del Turco);Quartucci Giovanni|60|elettricista (della Società Mineraria del Valdarno);Rossi Giuseppe|43|operaio, residente a San Giovanni Valdarno;Rossini Eudelfo|37|calzolaio, residente a Montevarchi (sfollato a Meleto con la propria famiglia);Rossini Francesco|36|coltivatore diretto;Rossini Giovanni|62|coltivatore diretto;Rossini Valentino|34|esercente (alimentari, sale e tabacchi);Salami Giocondo|41|commerciante di vini, residente a Trieste (temporaneamente a Meleto);Simonti Giuseppe|46|operaio, residente a San Giovanni Valdarno (Ponte alle Forche);Sottani Giuseppe|60|terzo uomo della fattoria Rosselli-Del Turco;Sottili Giovacchino|58|operaio (presso la miniera Poggio Avane);Tigli Iacopo|79|pensionato;Turchi Angiolo|68|pensionato;Urbani Terzilio|32|agente di campagna, residente a Terranuova Bracciolini (e a Meleto);Morini don Ermete|34|parroco di Massa dei Sabbioni, all'anagrafe Ernesto;Pagliazzi Dante|25|colono;Borgheresi Pasquale|57|colono;Cappelli Giovan Battista|62|colono;Ermini Amedeo|55|boscaiolo e carbonaio;Ignoto||`},
 {pg:"strage-san-pancrazio",pl:"La strage di San Pancrazio",t:"San Pancrazio, Bucine, 29 giugno 1944",s:"55 uccisi nella cantina della fattoria Pierangeli, 3 nelle case dei dintorni.",n:`Arrigucci Emilio|35|ufficiale;Arrigucci Giovan Battista|66|coltivatore diretto;Arrigucci Giuseppe|39|coltivatore diretto;Bernardi Adolfo|64|calzolaio e barbiere;Brocci Egidio|52|salariato agricolo;Buzzini Ottavio|40|mezzadro;Calvani Olinto|53|coltivatore diretto;Carotini Alfonso|31|coltivatore diretto;Castagni Cesare|55|boscaiolo;Cencini Danilo|22|studente;Cencini Fulgero|17|studente;Cinelli Ulderigo|57|coltivatore diretto;Ciofi Alfredo|50|muratore;Ciofi Altemo|48|muratore;Corsi Alberto|42|medico;Del Debole Corrado|42|commerciante;Del Debole Ferdinando|34|maestro;Del Debole Umberto|26|operaio;Gavilli Siro|44|boscaiolo;Gorelli Alfonso|28|fabbro;Lapi Egisto|51|operaio;Migliorini Giuseppe|62|mezzadro;Moretti Renato|33|operaio;Mori Sestilio|39|salariato agricolo;Nannini Adelmo|45|commerciante;Nannini Aurelio|57|barocciaio, boscaiolo;Nannini Bruno|35|operaio agricolo;Nannini Faliero|32|operaio agricolo;Nannini Narciso|34|operaio agricolo;Panzieri Antonio|40|coltivatore diretto;Panzieri Davide|80|coltivatore diretto;Panzieri Edoardo|70|coltivatore diretto;Panzieri Ernesto|62|coltivatore diretto;Panzieri Francesco|46|coltivatore diretto;Panzieri Iacopo|82|coltivatore diretto;Panzieri Pietro|32|coltivatore diretto;Panzieri Raffaello|42|coltivatore diretto;Parisi Vincenzo|55|barrocciaio (nel certificato di morte, per errore, Papini);Parigi Gino|61|impiegato;Parigi Mario|27|militare;Parigi Pietro|66|boscaiolo;Pietrelli Orlando|34|boscaiolo;Rustici Orlando|30|coltivatore diretto;Rustici Tommaso|64|coltivatore diretto;Salvi Francesco|49|fattore;Sensini Pietro (o Piero)|40|mezzadro;Spini Donato|55|fattore;Tanfoni Felice|50|coltivatore diretto;Tanfoni Giuseppe|39|coltivatore diretto;Tiezzi Angelo|50|carbonaio;Torelli don Giuseppe|36|parroco;Valenti Gino|40|coltivatore diretto;Vannuri Armando|36|maestro;Vannuri Carlo|54|boscaiolo e barbiere;Vignacci Bartolomeo|62|salariato agricolo;Nepi Panzieri Annunziata|70|coltivatrice diretta, bruciata nella sua casa;Regoli Arrigucci Marianna|70|invalida, uccisa nella sua casa;Rosi Timisvaro|21|operaio, ucciso nella sua casa`},
 {pg:"strage-pian-dalbero",pl:"La strage di Pian d'Albero",t:"Pian d'Albero, Figline, 20–21 giugno 1944",s:"Impiccati o uccisi dopo la cattura (19) e partigiani caduti negli scontri (9).",n:`Baccetti Ezio|20|partigiano, ex carabiniere, ferito negli scontri e morto il 21 giugno;Boncinelli (o Bonginelli) Pietro|18|partigiano, impiccato;Caldelli Giuliano|22 c.|civile;Cavicchi Aronne|14|figlio dei contadini che ospitavano i partigiani, impiccato;Cavicchi Giuseppe|78|contadino che ospitava i partigiani;Cavicchi Norberto|52|contadino che ospitava i partigiani, impiccato;Caron (o Carone) Michele|20 c.|partigiano, di Massafra, impiccato;Di Vita Luigi|18|partigiano, impiccato;Fabbroni Evandro|18|partigiano, impiccato;Falsettacci Dino|18|partigiano, impiccato;Mascagni Roberto|18|partigiano, impiccato;Mariani Siro|18|partigiano, impiccato;Pierattini Aldo|18|partigiano, impiccato;Pizzi Romualdo|19|partigiano, impiccato;Pratesi Siro|23|partigiano, impiccato;Pratesi Spartaco|18|partigiano, impiccato;Romanelli Giuseppe|24|partigiano, impiccato;Strada Ennio|18|partigiano, impiccato;Volpi Bruno|17|partigiano, impiccato;Buccianti Oliviero|18|partigiano, di Incisa, caduto in combattimento;Carresi Ennio|18|partigiano, caduto in combattimento;Centanni Riccardo|25|partigiano, militare sbandato, caduto in combattimento;Demi Divo|19|partigiano, nato a Figline, caduto in combattimento;Grimaldi Italo|18|partigiano, militare sbandato, caduto in combattimento;Grint (o Grinti) Vinicio|20|partigiano, caduto in combattimento;«Giovanni»||partigiano, ex prigioniero di guerra, nome reale ignoto;Pancino Maestri Renzo|18|partigiano (incerto se impiccato o caduto negli scontri);Zocco Ferdinando|18|partigiano, militare sbandato, caduto in combattimento`},
 {pg:"strage-san-giustino-ponte-orenaccio",pl:"Le stragi di San Giustino e del Ponte Orenaccio",t:"Ponte Orenaccio, Loro Ciuffenna, 6 luglio 1944",s:"32 civili fucilati.",n:`Bacci Umberto|44;Bacciarini Giuseppe|64;Barbagli Geremia|50;Benucci Giuseppe|60;Biagiotti Adino|31;Caprilli Giovacchino|42;Caprilli Giovanni|45;Caprilli Remo|17;Ceccherini Camillo|60;Corduri Jacopo|50;Fabbri Bazzanti Achille|17;Fiacchini Rinaldo|54;Gironi Antonio|66;Gori Giovanni|67;Landi Emilio|43;Landi Giuseppe|70;Lapini Gino Rocco|48;Lazzerini Enrico|61;Marchesi Domenico|72;Mariani Oreste|51;Michelini Giovanni|48;Pandolfi Giuseppe|58;Pasqualini Gaetano|60;Pasqualini Gino|43;Pernici Amaddio|76;Persiani Silvestro|51;Picchioni Fortunato|55;Pratesi Emilio|53;Sottani Giovanni|26;Sottani Sabatino|28;Sottani Santi|35;Vannelli Serafino|72`},
 {pg:"strage-san-giustino-ponte-orenaccio",pl:"Le stragi di San Giustino e del Ponte Orenaccio",t:"San Giustino Valdarno, Loro Ciuffenna, 3 luglio 1944",s:"7 civili mitragliati, 8 feriti sopravvissuti.",n:`Barbagli Federico|66;Borri Argenide|48;Castellucci Guido|26;Corduri Giuseppe|57;Griselli Luigi|79 o 80;Pandolfi Argelide|75;Schisa Paolo|40`},
 {pg:"strage-bucine-luglio-1944",pl:"Le stragi di Bucine, 7–11 luglio 1944",t:"Bucine, 7–11 luglio 1944",s:"21 civili.",n:`Arrigucci Lido|22|Casa Capitani (Molino di Mezzo), 7 luglio (età secondo il padre nella deposizione del 1945, l'Atlante indica 30 anni);Bernini Dante|45|San Leolino, 9 luglio, secondo le deposizioni del 1945 (l'Atlante indica anche Ristolli e Poggio del Fattore, o l'11 luglio);Brogi Giuseppe|36|Casa Capitani (Molino di Mezzo), 7 luglio;Ceccherini Oreste|48|Campitello, 7 luglio;Cellai Alfredo|35|Ristolli, 9 luglio;Cellai Sabatino|61|Ristolli, 9 luglio;Dell'Amico Giorgio|17|Campitello, 7 luglio;Dell'Amico Ugo|45|Campitello, 7 luglio;Fantini Attilio|47|Campitello, 7 luglio;Gambini Antonio|40|Capannole, 8 luglio (l'Atlante indica l'11);Gambini Silvano|16|Capannole, 8 luglio (l'Atlante indica l'11);Genti Ernesto|36|Capannole, 8 luglio (l'Atlante indica l'11);Isidori Pietro|34|Casa Borbotta (Vignali), 7 luglio;Martinelli Santi|62|Ristolli, 9 luglio;Mecucci Francesco|29|Ristolli, 9 luglio;Mini Domenico|35|Ristolli, 9 luglio;Poggi Ernesto|37|Ristolli, 9 luglio;Romanelli Pietro|69|ferito a Casa Borbotta (Vignali) il 7 luglio, morto il 9 (età secondo il rapporto del 1945, l'Atlante indica 66 anni);Romanelli Plinio|30|Vignali, 7 luglio (età secondo il padre nella deposizione del 1945, l'Atlante indica 23 anni);Spaghetti Giovanni|17|Ristolli, 9 luglio;Spaghetti Giustino|57|Ristolli, 9 luglio`},
 {pg:"strage-le-matole",pl:"La strage delle Màtole",t:"Le Màtole, Cavriglia, 11 luglio 1944",s:"10 uomini fucilati.",n:`Beccastrini Armando|43|banconiere alla Cooperativa di Consumo;Benucci Dante|30|manovale;Benucci Nello|31|operaio;Burrini Guido|43|operaio;Metti Giuseppe|35|operaio;Redditi Angiolo|21|operaio;Simonti Dino|31|tipografo, residente a San Giovanni Valdarno (sfollato a Le Màtole);Trefoloni Dario|43|operaio;Trefoloni Ponfredo|46|macchinista (locomotive della Società Mineraria del Valdarno);Vannini Marsilio|48|minatore (della Società Mineraria del Valdarno)`},
 {pg:"strage-loro-ciuffenna-luglio-1944",pl:"Le uccisioni di Loro Ciuffenna",t:"Loro Ciuffenna, 11–12 luglio 1944",s:"10 vittime.",n:`Carnicci Danilo|18|;Failli Varo|23|;Mancini Pasquale|18|;Margiacchi Giustino|18|;Parrini Biscaro Giovanni|17|;Pratesi Alfredo|37|;Prosperi Camillo|22|;Ricci don Dante|60|parroco, ucciso a Faeto;Ignoto||soldato di Trapani;Ignoto||`},
 {pg:"comune-san-giovanni-valdarno",pl:"San Giovanni Valdarno tra fascismo e Resistenza",t:"Santa Lucia, San Giovanni Valdarno, 24 aprile 1944",s:"3 partigiani arrestati a San Giustino il 24 marzo e fucilati senza processo dalla GNR un mese dopo.",n:`Paolini Gian Maria||di Cuneo, sottotenente della Guardia di Finanza e comandante partigiano;Berton Settimio||soldato;Fiscoletti (o Fiscaletti) Francesco|24|di San Benedetto del Tronto, partigiano della banda Paolini`},
 {pg:"strage-villa-il-focardo",pl:"La strage di Villa Il Focardo",t:"Villa Il Focardo, Troghi (Rignano sull'Arno), 3 agosto 1944",s:"La moglie e le figlie di Robert Einstein.",n:`Mazzetti Cesarina (Nina) in Einstein|58|moglie di Robert Einstein, cugino di Albert;Einstein Luce|27|figlia;Einstein Anna Maria (Cicci)|18|figlia`},
 {pg:"comune-bucine",pl:"Bucine tra fascismo e Resistenza",t:"Badia a Ruoti, Bucine, 4 luglio 1944",s:"7 uomini presi in casa, accusati di essere partigiani e fucilati al podere di Tugliano di Sopra.",n:`Aldinucci Loreno (Lorenzo)|19|mezzadro;Baldi Angiolo|35|mezzadro;Baldi Corrado|30|mezzadro;Baldi Tarcisio|19|sfollato da Genova;Burzi Nello|30|mezzadro;Burzi Sirio|24|mezzadro;Migliorini Gino|24|operaio`},
 {pg:"comune-bucine",pl:"Bucine tra fascismo e Resistenza",t:"La Valle, Badia Agnano (Bucine), 29 giugno 1944",s:"5 uomini uccisi dalla divisione «Hermann Göring» il giorno della strage di San Pancrazio. I nomi sono sulla lapide del Comune nel cimitero di Badia Agnano; quattro di loro anche sul sacrario di San Pancrazio. L'Atlante delle stragi non li elenca nella scheda di San Pancrazio.",n:`Cardinali Guglielmo|49|nato nel 1895;Dainelli Tobia|41|nato nel 1903, «Danielli» sulla lapide del cimitero;Maffei Emilio|46|nato nel 1897;Pratesi Silvestro|47|nato nel 1896;Sacchini Marino|28|nato nel 1915`},
 {pg:"comune-laterina-pergine-valdarno",pl:"Laterina Pergine Valdarno tra fascismo e Resistenza",t:"Laterina, 19 luglio 1944",s:"8 uomini uccisi dai tedeschi in ritirata nei giorni della liberazione, senza motivo apparente.",n:`Bernini Cesare|58|Casanova;Romei Cesare|45|Pazienza;Arostini Quintilio|62|Pian di Chiena;Franchini Sabatino|67|Pian di Chiena;Cioni Novello|55|Pian di Chiena;Gualdani Duilio|31|Poggioli;Gualdani Angelo|34|Poggioli;Mantovani Luigi|19|Poggioli`},
 {pg:"comune-loro-ciuffenna",pl:"Loro Ciuffenna tra fascismo e Resistenza",t:"Modine, Loro Ciuffenna, 27 luglio 1944",s:"La mattina del 27 luglio una pattuglia tedesca arrestò a Modine 11 civili. Uno riuscì a fuggire e i tedeschi uccisero il soldato austriaco che lo aveva aiutato. Gli altri furono uccisi nella vicina Valle oscura e i corpi furono ritrovati nel bosco il 4–5 agosto. La Regione conta 6 morti, il cippo nella Valle oscura porta 10 nomi, tra cui quello di una donna. Una figlia di due delle vittime, intervistata dalle scuole, riferisce che secondo sua madre a uccidere furono i partigiani: altre fonti non lo confermano.",n:`Baldi Alfonso|58;Baldi Desiderio|63;Bindi Giuseppe|40;Bonatti Enrico|52;Tortoli Ottavio|34;Bagnolesi Ireneo||solo sul cippo di Modine;Benedetti Luigi||solo sul cippo di Modine;Capaccioli Decimo||solo sul cippo di Modine;Venturi Sabatina||solo sul cippo di Modine;Verzucoli Emilio|44|sul cippo di Modine e nello schedario «Partigiani d'Italia», caduto il 27 luglio 1944 a Loro Ciuffenna;Soldato austriaco||nome ignoto, militare tedesco`},
 {pg:"comuni",pl:"Le vittime Comune per Comune",t:"Altri uccisi nel Valdarno, aprile–agosto 1944",s:"Vittime di episodi con una, due, tre o quattro vittime, in ordine di data.",n:`Sabbìa Cosimo|20|soldato sbandato, carrettiere di Catania, ucciso alla Forra di Montegonzi (Cavriglia) dai militi del battaglione GNR «Ettore Muti», 11 aprile (età e cognome secondo l'atto di morte del 1951, il cippo lo chiama Sabbi);Ciolli Eligio|55|Castelfranco di Sopra, maggio, creduto partigiano;Gori Nocentini Giovanni|53|Traiana (Terranuova), 11 maggio, GNR;Del Cucina Eugenio|22|renitente, operaio di fattoria, fucilato dalla GNR in piazza ad Ambra (Bucine), 2 giugno;Gagliaghi Marsilio|19|renitente, mezzadro, fucilato dalla GNR in piazza ad Ambra (Bucine), 2 giugno;Nobili Giuseppe|32|Montevarchi, 3 giugno, GNR;Rotondi Ezio|18|partigiano, ucciso dalla GNR in un agguato a Ucerano (Montevarchi), 5 giugno;Pasquini Alessio|75|Monticello (Montevarchi), 14 giugno, durante la marcia dei prigionieri alleati da Laterina;Gori Dino||nato a Pergine Valdarno, Bucine, tra il 14 e il 18 giugno, durante la marcia dei prigionieri;Mantovani Fortunato|43 c.|nato a Laterina nel 1901, abitava a Levane, Bucine, tra il 14 e il 18 giugno, durante la marcia dei prigionieri;Soldato britannico||prigioniero di guerra, nome ignoto, Bucine, tra il 14 e il 18 giugno, durante la marcia;Segoni Dino|36|Levane (Montevarchi), 17 giugno, durante la marcia dei prigionieri;Pieri Guido|69|nato a Vellano nel 1875, Montevarchi (via Dante), 17 giugno, durante la marcia dei prigionieri;Macucci Narciso|41|Montevarchi, 18 giugno, durante la marcia dei prigionieri;Forzoni Ferruccio|20|partigiano, Le Ville (Terranuova), 18 giugno;Zamboni Enea|21|partigiano, Le Ville (Terranuova), 18 giugno;Pinzuti Alfredo|31|invalido, Pietraviva (Bucine), 18 giugno, scambiato per partigiano;Failli Rino|16|Valvigna (Terranuova), 19 giugno;Tenti Santi|62|mezzadro, Bucine, 23 giugno, ucciso da fascisti durante un rastrellamento;Manzardo Antonio|23|Fornaci di Pogi (Bucine), 29 giugno;Raggioli Pietro|23|Fornaci di Pogi (Bucine), 29 giugno;Stracchini Quinto|19|La Madonna (Rignano), 1 luglio, ucciso mentre tentava la fuga;Giorgi Quintilio|27|mezzadro, Mulin del Diavolo (Bucine), 3 luglio, dopo lavori forzati;Papini Angiolo|57|mezzadro, Mulin del Diavolo (Bucine), 3 luglio, dopo lavori forzati;Brocci Pietro|31|mezzadro, Onciano (Bucine), 4 luglio;Rossi Luigi|53|mezzadro, Onciano (Bucine), 4 luglio;Guerri Luigi|28|commerciante, Capannole (Bucine), 5 luglio;Fabbrini Pietro|54|miniera Allori (Cavriglia), 5 luglio, nell'esplosione della galleria;Peruzzi Giovan Battista|60|mezzadro, San Pancrazio (Bucine), 6 luglio;Neri Giuseppe|44|calzolaio, strada Pietraviva–Colonna del Grillo (Bucine), 7 luglio;Bandinelli Ugo|50|Poggio alle Valli (Cavriglia), 8 luglio, dopo la violenza dei soldati su sua figlia;Vannini Pellegrino|81|ex minatore, Corneto (Cavriglia), 8 luglio, mentre lavorava nel campo;Gelli Ivanne|20|operaio, Casa al Monte, San Pancrazio (Cavriglia), 8 luglio;Perini Faustino|45|operaio, Casa al Monte, San Pancrazio (Cavriglia), 8 luglio;Bujanov Nicolaj|19|partigiano, Secciano (Cavriglia), 8 luglio, medaglia d'oro;Calvani Sbardellati Anna|46|mezzadra, Campo dei Masi (Bucine), 9 luglio, uccisa nel rifugio;Panzieri Arrigucci Caterina|50|coltivatrice, Campo dei Masi (Bucine), 9 luglio, uccisa nel rifugio;Salvelli Riselli Ersilia|29|mezzadra, Campo dei Masi (Bucine), 9 luglio, uccisa nel rifugio;Damiani Ferdinando|63|mezzadro, strada Duddova–Ambra (Bucine), 9 luglio;Ferrucci Alfredo|47|Badia Agnano (Bucine), 9 luglio;Monterisi Domenico|23|Badia Agnano (Bucine), 9 luglio;Borgogni Cioncolini Rosa|89|San Donato (Pergine Valdarno), 9 luglio;Tarchi Antonio|77|mezzadro, Caposelvi (Bucine), 10 luglio, si era opposto a una requisizione;Migliorini Gino|16|mezzadro, Gavignano (Bucine), 10 luglio;Guerri Natale|37|Montevarchi, 10 luglio;Radicchi Lorenzo|51|mezzadro, Campini (Bucine), 12 luglio;Nivoli Edoardo|30|Polveriera (Castelfranco Piandiscò), 12 luglio;Pasquini Tito|68|mezzadro, Gavignano (Bucine), 13 luglio;Rossetti Ottavio|40|Uccellatoio (Castelfranco Piandiscò), 13 luglio;Arcangeli Attilio Battista|70|mezzadro, San Pancrazio (Bucine), 15 luglio;Becattini Emilio|78|Loro Ciuffenna, 15 luglio, impiccato a un leccio lungo la strada;Frosinini Egone|72|Loro Ciuffenna, 15 luglio, impiccato a un leccio lungo la strada;Piccioli Pietro|65|Loro Ciuffenna, 15 luglio, impiccato a un leccio lungo la strada;Felloni Giovan Battista|57|commerciante, Bucine, 16 luglio, davanti alla porta di casa;Cannoni Pietro|34|Montevarchi, 16 luglio;Cherici Angiolo|66|nato a San Giovanni Valdarno nel 1878, Levanella (Montevarchi), 16 luglio, colpito da una mitragliatrice tedesca;Gavazzi Carlo|23|San Giustino Valdarno, 16 luglio;Bonci Zola|29|operaio macchinista, Cafaggiolo (Cavriglia), 17 luglio;Agnolucci Vittorio|40|Noferi (Montevarchi), 17 luglio, colpito da una mitragliatrice tedesca al passaggio del fronte;Plutoni Celestino|67|Pozzi (Terranuova), 18 luglio;Barni Natale|28|Terranuova, 18 luglio;Baldi Libero|38|vigile del fuoco, Borro al Quercio (Montevarchi), 19 luglio;Centi Amerigo|41|vigile del fuoco, Borro al Quercio (Montevarchi), 19 luglio;Righeschi Consalvo|40|brigadiere dei vigili del fuoco, Borro al Quercio (Montevarchi), 19 luglio;Manetti Angiolo|43|Borro al Quercio (Montevarchi), 19 luglio. Nato il 17 dicembre 1900; un'altra scheda dell'Atlante lo dà ucciso il 18 luglio;Moretti Ezio|58 c.|Treggiana (Terranuova), 19 luglio, dopo i lavori forzati alle trincee;Nocentini Angiolo|35 c.|Terranuova, 20 luglio, mentre spegneva un incendio;Rondoni Marino|19 c.|Le Ville (Terranuova), 22 luglio, dopo essere stato costretto a portare munizioni;Lazzerini Giovanni|34 c.|Treggiana (Terranuova), 22 luglio, uscendo dal rifugio;Pagni Gino Vittorio|11|Terranuova, 22 luglio, fucilato sull'argine dell'Arno;Pagni Guido|50|Terranuova, 22 luglio, fucilato sull'argine dell'Arno;Cigolini Edoardo|30|Pernina (Terranuova), 23 luglio, cacciato dal rifugio e mitragliato con la figlia;Cigolini Giuseppina|4 c.|bambina, Pernina (Terranuova), 23 luglio;Pandolfi Ida|58 c.|nata a Montevarchi nel 1886, ferita al cimitero di Terranuova il 24 luglio, morta l'11 settembre;Pampaloni Teresa|59|Montemarciano (Terranuova), 24 luglio;Scarpellini Assunta|63|Montemarciano (Terranuova), 24 luglio;Bernardoni Brunetto|33|mezzadro, Podere Chiusi (Castelfranco Piandiscò), 24 luglio;Pampaloni Bianca|32|Podere Chiusi (Castelfranco Piandiscò), 24 luglio, violentata e uccisa;Grifoni Donato|42 c.|Castiglion Ubertini (Terranuova), 25 luglio;Buseti Attilio|50|Persignano (Terranuova), 25 luglio;Turini Giuseppe|39|nato a Loro Ciuffenna, sfollato da San Giovanni, Le Ville (Terranuova), 26 luglio, colpito da una mitragliatrice tedesca nel rifugio;Galletti Tullia|56|Reggello, 29 luglio;Nocentini Renato|22|Reggello, 29 luglio;Sequi Giuseppe|73|Ponte a Madri (Castelfranco Piandiscò), 1 agosto, SS;Cotoneschi Trento don Bianco|29|parroco, Pulicciano (Castelfranco Piandiscò), 1 agosto, SS, accusato di aiutare la Resistenza;Calcinai Alfredo|18|sagrestano, Pulicciano, 1 agosto, ucciso con il parroco;Capanni Eugenio|41|Nerbino (Figline), 2 agosto;Ciari Marisa|12|bambina, Pianuglia (Reggello), 2 agosto;Passeri Ovidio|37 c.|Pontifoglio (Reggello), 2 agosto;Redditi Ernesto|35|Pontifoglio (Reggello), 2 agosto;Boni Renato|34 c.|venditore ambulante, Pontifogno a Rio (Reggello), 2 agosto;Mori Eugenio|61|Cascia (Reggello), 2 agosto;Del Piano Vasco|16|Reggello, 2 agosto;Giunti Pio|41|Cascia (Reggello), 2–3 agosto;Gonnelli Giuseppe|27|Cascia (Reggello), 2–3 agosto;Fabiani Giulio|28|San Donato (Reggello), 3 agosto;Fabiani Ivano|18|San Donato (Reggello), 3 agosto;Sottili Faustino|72|Ponte a Valle (Reggello), 4 agosto;Moschini Eugenio|49|Saltino (Reggello), 5 o 7 agosto;Fontana Andrea|31|calzolaio, nato a Montignoso, Saltino (Reggello), 5 o 7 agosto;Francalanci Bruno|26|Marnia (Reggello), 6 agosto;Parigi Lorenzo|29|Reggello, 7 agosto;Pieraccioni Olinto|59|San Donato al Poggio (Reggello), 8 agosto;Tognaccini Enrico|28|Pietrapiana (Reggello), 9 agosto;Moschini Primo|49|Vignale (Reggello), 10 agosto, andato a prendere il grano, ritrovato dopo 15 giorni;Boldrini Vittorio|44|dentista, sfollato da Firenze, Donnini (Reggello), 12 agosto;Bianchi Emma in Boldrini|40|sfollata da Firenze, Donnini (Reggello), 12 agosto;Tozzi Marianna ved. Fornaciai|76|Donnini (Reggello), 14 agosto, uccisa per aver difeso una ragazza da uno stupro;Aglietti Remo|65 c.|Cetina (Reggello), 17 agosto;Videschi Anna|12|bambina, Pratovalle (Loro Ciuffenna), 21 luglio, uccisa da una scheggia durante un bombardamento mentre riparava due bambine più piccole. Il cippo, che porta la data sbagliata del 7 agosto, dal 2024 è nel cimitero di Pratovalle;Mori Rinaldo|41|Pratovalle (Loro Ciuffenna), 6 agosto, ucciso da un ordigno esplosivo`}
];

/* Tutti gli episodi del Valdarno superiore nell'Atlante: data|titolo|vittime|id */
const episodi=`11.04|Montegonzi, Cavriglia|1|3307;24.04|Santa Lucia, San Giovanni Valdarno|3|3517;05.1944|Castelfranco di Sopra|1|3174;11.05|Traiana, Terranuova Bracciolini|1|3562;02.06|Ambra, Bucine|2|3147;03.06|Montevarchi|1|3339;05.06|Ucerano, Montevarchi|1|3567;14.06|Bucine (14–18 giugno, marcia dei prigionieri)|3|3261;14.06|Monticello, Montevarchi|1|3356;17.06|Levane, Montevarchi|1|3260;17.06|Montevarchi (via Dante)|1|3346;18.06|Le Ville, Terranuova Bracciolini|2|3240;18.06|Montevarchi|1|3351;18.06|Pietraviva, Bucine|1|3419;19.06|Valvigna, Terranuova Bracciolini|1|3575;20.06|Pian d'Albero, Figline e Incisa|19|2392;23.06|Bucine|1|3157;29.06|Fornaci di Pogi, Bucine|2|3203;29.06|San Pancrazio, Bucine|58|;01.07|La Madonna, Rignano sull'Arno|1|2370;03.07|Mulin del Diavolo, Bucine|2|3365;03.07|San Giustino Valdarno, Loro Ciuffenna|7|3473;04.07|Badia a Ruoti, Bucine|7|3149;04.07|Cavriglia (Castelnuovo, Meleto, Massa, San Martino)|173|3181;04.07|Ociano, Bucine|2|3367;05.07|Capannole, Bucine|1|3162;05.07|Miniera Allori, Cavriglia|1|3273;06.07|Ponte Orenaccio, Loro Ciuffenna|32|3370;06.07|San Pancrazio, Bucine|1|3481;07.07|Strada Pietraviva–Colonna del Grillo, Bucine|1|3420;07.07|Poggio alle Valli, Cavriglia|1|3434;07.07|Bucine (7–11 luglio)|21|3155;08.07|Corneto, Cavriglia|1|3194;08.07|San Pancrazio, Cavriglia|2|3482;08.07|Secciano, Cavriglia (Nicolaj Bujanov)|1|;09.07|Campo dei Masi, Bucine|3|3161;09.07|San Donato, Pergine Valdarno|1|3471;09.07|Strada Duddova–Ambra, Bucine|1|3529;09.07|Villa di Badia Agnano, Bucine|2|3584;10.07|Caposelvi, Bucine|1|3163;10.07|Gavignano, Bucine|1|3204;10.07|Montevarchi|1|3342;11.07|Le Màtole, Cavriglia|10|3237;11.07|Loro Ciuffenna (11–12 luglio)|10|3267;12.07|Campini, Bucine|1|3160;12.07|Polveriera, Castelfranco Piandiscò|1|3442;13.07|Gavignano, Bucine|1|3205;13.07|Uccellatoio, Castelfranco Piandiscò|1|3566;15.07|Loro Ciuffenna|3|3269;15.07|San Pancrazio, Bucine|1|3480;16.07|Bucine|1|3156;16.07|Montevarchi|1|3343;16.07|Levanella, Montevarchi|1|3354;16.07|San Giustino Valdarno, Loro Ciuffenna|1|3475;17.07|Noferi, Montevarchi|1|3348;18.07|Pozzi, Terranuova Bracciolini|1|3448;18.07|Terranuova Bracciolini|1|3545;19.07|Borro al Quercio, Montevarchi|4|3154;19.07|Casanova, Laterina|1|3170;19.07|Pazienza, Laterina|1|3384;19.07|Pian di Chiena, Laterina|3|3398;19.07|Poggioli, Laterina|3|3439;19.07|Treggiana, Terranuova Bracciolini|1|3563;20.07|Terranuova Bracciolini|1|3546;22.07|Le Ville, Terranuova Bracciolini|1|3243;22.07|Terranuova Bracciolini|2|3548;22.07|Treggiana, Terranuova Bracciolini|1|3564;23.07|Pernina, Terranuova Bracciolini|2|3385;24.07|Cimitero, Terranuova Bracciolini|1|3190;24.07|Montemarciano, Terranuova Bracciolini|2|3310;24.07|Podere Chiusi, Castelfranco Piandiscò|2|3432;25.07|Castiglion Ubertini, Terranuova Bracciolini|1|3179;25.07|Persignano, Terranuova Bracciolini|1|3396;26.07|Le Ville, Terranuova Bracciolini|1|3259;27.07|Modine, Loro Ciuffenna|6|3276;29.07|Reggello|2|2439;01.08|Ponte a Madri, Castelfranco Piandiscò|1|3444;01.08|Pulicciano, Castelfranco Piandiscò|2|3453;02.08|Nerbino, Figline e Incisa|1|2386;02.08|Pianuglia, Reggello|1|2394;02.08|Pontifoglio, Reggello|2|2409;02.08|Pontifogno a Rio, Reggello|1|2410;02.08|Reggello|1|2428;02.08|Reggello (Mori)|1|2440;03.08|Cascia, Reggello (Giunti)|1|2315;03.08|Cascia, Reggello (Gonnelli)|1|2316;03.08|San Donato, Reggello|2|2460;03.08|Troghi, Rignano sull'Arno (villa Il Focardo)|3|2550;04.08|Ponte a Valle, Reggello|1|2403;05.08|Saltino, Reggello|2|2454;06.08|Marnia, Reggello|1|2376;07.08|Reggello (stesse vittime di Saltino, 5 agosto)|d|2432;07.08|Reggello (Parigi)|1|2442;08.08|San Donato al Poggio, Reggello|1|2458;09.08|Pietrapiana, Reggello|1|2399;10.08|Vignale, Reggello|1|2547;12.08|Donnini, Reggello|2|2359;14.08|Donnini, Reggello|1|2360;17.08|Cetina, Reggello|1|2344;28.08|Reggello (stessa vittima di Vignale, 10 agosto)|d|2435`.split(';').map(r=>r.split('|'));

const ev=[
 ["1917","ventennio","Attilio Sassi, anarchico dell'USI, diventa segretario delle leghe dei minatori: circa 5.000 iscritti."],
 ["8 ago 1919","ventennio","Dopo serrata e sciopero, accordo di Roma: 6 ore e mezza in galleria e aumenti del 20–30%."],
 ["Set 1920","ventennio","Occupazione della Ferriera di San Giovanni e delle miniere di Castelnuovo, gestite dai minatori per 26 giorni."],
 ["18 nov 1920","ventennio","A Montevarchi nasce il primo fascio della provincia di Arezzo."],
 ["23 mar 1921","ventennio","Insurrezione: barricate a San Giovanni (1 morto, 9 feriti), assedio della direzione a Castelnuovo, ucciso l'ing. Agostino Longhi."],
 ["24 mar 1921","ventennio","Rappresaglia squadrista: incendiate la Cooperativa minatori, la Camera del Lavoro, la Casa del Popolo di Monastero."],
 ["2 apr 1921","ventennio","Nasce il fascio di San Giovanni, in maggioranza operai della Ferriera."],
 ["8 mag 1921","ventennio","Monastero di Cavriglia: Casa del Popolo assediata, uccisi i comunisti Galliano Romagnini e Gino Sorbi. Devastata la Casa del Popolo di San Giovanni."],
 ["29 ago 1922","ventennio","Annunciata l'adesione di 3.500 minatori del Valdarno ai sindacati fascisti."],
 ["13 lug 1923","ventennio","Corte d'Assise di Arezzo: 55 condannati per il 23 marzo 1921, Sassi a 16 anni."],
 ["28 ott 1922","ventennio","Marcia su Roma."],
 ["12 mar 1927","ventennio","Tribunale speciale: condannati i comunisti Fernando Forconi (San Giovanni) e Paris Piccin (Incisa)."],
 ["7 apr 1937","ventennio","Spagna, Carrascal de Huesca: cade il minatore anarchico Aurelio Aiacci di Cavriglia, e il fratello Terzilio è ferito."],
 ["20 set 1938","ventennio","Spagna, Corbera d'Ebro: cade Bruno Benucci di Cavriglia, Brigata Garibaldi."],
 ["10 apr 1944","guerra","Bombardamento alleato su Figline: tre morti."],
 ["mar 1944","guerra","Sciopero nelle miniere di lignite e agitazione alla Ferriera, poi «sciopero bianco» in galleria."],
 ["16 apr 1944","guerra","Rastrellamento della GNR sul Monte Secchieta (Reggello): uccisi 7 partigiani del gruppo di Gino Volpi, altri fucilati o deportati."],
 ["25 apr 1944","guerra","Figline: caccia ai fuggiaschi di un treno di lavoratori per la Todt, in cui il giovane partigiano Giovanni Torselli è ferito a morte."],
 ["26 mag 1944","guerra","Talla: fucilato in piazza il partigiano Licio Nencetti. La raffica uccide anche il quindicenne Marcello Baldi."],
 ["11 lug 1944","guerra","Pratomagno: il Raggruppamento «Monte Amiata» attacca a Pratovalle e combatte all'Anciolina. Seguono il rastrellamento e le uccisioni di Trappola."],
 ["22 ott 1945","dopo","Ferriera di San Giovanni: dopo l'inchiesta del CLN licenziati 76 operai compromessi con il regime."],
 ["1 mar 1950","dopo","Le donne dei minatori sfilano in corteo da Cavriglia a San Giovanni."],
 ["25 mag 1954","dopo","Sciopero generale contro la chiusura dell'acciaieria di San Giovanni: arrestato Giulio Cerrai, scontri fra polizia e minatori."],
 ["12 apr 1975","dopo","Incisa: bomba sui binari della Firenze–Roma al passaggio dell'espresso «Freccia del Sud»."],
 ["13 dic 1948","dopo","Provincia di Arezzo: accordo della «tregua mezzadrile»."],
 ["3 mag 1944","guerra","Firenze, poligono delle Cascine: la GNR fucila Adriano Gozzoli «Bob», 20 anni, catturato il 26 aprile a Poggio alla Croce, con Raffaele Andreoni della Brigata Sinigaglia, Rino Laghi e un ignoto."],
 ["24 ago 1944","guerra","La formazione «Perseo» combatte i tedeschi a Vallombrosa."],
 ["4 gen 1921","ventennio","Montevarchi: fascisti e agrari assaltano un comizio delle leghe contadine cattoliche."],
 ["18 apr 1921","ventennio","Squadre di San Giovanni e Montevarchi partecipano alla rappresaglia di Foiano della Chiana."],
 ["22 giu 1994","dopo","Ad Arezzo e Civitella si apre il convegno internazionale «In Memory»: storici e sopravvissuti insieme."],
 ["29 giu 2007","dopo","Inaugurato il Museo della Memoria e Sacrario di San Pancrazio."],
 ["26 giu 2021","dopo","Inaugurato il Sentiero della Memoria di Pian d'Albero, 11 km sui Monti Scalari."],
 ["10 feb 1928","ventennio","Sciopero di dodici giorni di 500 operai del Lanificio di Montevarchi."],
 ["29 apr 1939","ventennio","Tribunale speciale: 7 anni a Guido Mazzoni di Figline, futuro comandante partigiano."],
 ["30 lug 1943","guerra","Un centinaio di minatori non scende in galleria per una manifestazione antifascista: oltre 60 denunciati."],
 ["1925–1926","ventennio","Leggi fascistissime, Tribunale speciale, confino: l'antifascismo valdarnese diventa clandestino."],
 ["10 giu 1940","guerra","L'Italia entra in guerra."],
 ["25 lug 1943","guerra","Cade Mussolini: a Cavriglia, Castelnuovo e San Giovanni la folla devasta le sedi fasciste."],
 ["8 set 1943","guerra","Armistizio. I primi renitenti salgono sul Pratomagno e sui Monti del Chianti."],
 ["Primavera 1944","guerra","Nascono e crescono le brigate: Sinigaglia, Mameli, formazioni del Pratomagno."],
 ["11 apr 1944","stragi","Montegonzi (Cavriglia): militi fascisti uccidono il partigiano Cosimo Sabbi."],
 ["24 apr 1944","stragi","Santa Lucia, San Giovanni Valdarno: la GNR fucila senza processo Gian Maria Paolini, Settimio Berton, Francesco Fiscoletti."],
 ["3 lug 1944","stragi","San Giustino Valdarno (Loro Ciuffenna): dopo un'imboscata partigiana i tedeschi mitragliano 15 ostaggi, 7 muoiono."],
 ["6 lug 1944","stragi","Ponte Orenaccio: 32 uomini di San Giustino e dintorni fucilati dalla 15ª Panzergrenadier-Division."],
 ["7–11 lug 1944","stragi","Bucine: 21 civili uccisi a Campitello, Ristolli, Poggio del Fattore, Capannole e San Leolino."],
 ["11 lug 1944","stragi","Le Màtole (Cavriglia): 10 uomini fucilati dalla compagnia «Vesuv» della «Göring»."],
 ["11–12 lug 1944","stragi","Loro Ciuffenna: 10 vittime, tra cui quattro giovani impiccati in piazza e il parroco don Dante Ricci."],
 ["2 giu 1944","stragi","Ambra (Bucine): la GNR fucila in piazza due renitenti alla leva, di 22 e 19 anni."],
 ["14–18 giu 1944","stragi","Marcia dei prigionieri alleati dal campo di Laterina: tre civili uccisi a Monticello, Levane e Montevarchi."],
 ["17 lug 1944","guerra","Liberazione di Bucine, poi il 18 di Laterina, il 19 di Montevarchi, il 22 di Terranuova."],
 ["29 lug 1944","guerra","Liberazione di Figline (il Comune celebra il 27), poi Castelfranco (2 agosto), Pian di Scò (4), Incisa (5), Reggello (9), Loro Ciuffenna (15)."],
 ["19 lug 1944","stragi","Laterina, nei giorni della liberazione: otto uomini uccisi dai tedeschi in ritirata. A Borro al Quercio (Montevarchi) uccisi tre vigili del fuoco."],
 ["1 ago 1944","stragi","Pulicciano (Castelfranco Piandiscò): SS uccidono il parroco don Bianco Cotoneschi e il sagrestano Alfredo Calcinai."],
 ["2–17 ago 1944","stragi","Reggello, sulla linea del fronte: una ventina di civili uccisi in un mese, tra cui la dodicenne Marisa Ciari."],
 ["3 ago 1944","stragi","Villa Il Focardo, Troghi (Rignano sull'Arno): uccise Cesarina Mazzetti e le figlie Luce e Anna Maria, moglie e figlie di Robert Einstein, cugino di Albert."],
 ["13 lug 1945","dopo","Robert Einstein si toglie la vita sulle rovine del Focardo."],
 ["16 apr 1973","dopo","Per l'Orenaccio la procura di Bonn archivia per insufficienza di prove l'indagine aperta nel 1967 su un ex comandante di battaglione della 15ª Panzergrenadier: nessun processo."],
 ["13 mar 1944","guerra","A Cascia di Reggello vengono arrestati Carolina Lombroso Calò e i figli Elena, Renzo e Alberto: moriranno ad Auschwitz il 23 maggio."],
 ["6 giu 1944","guerra","Sei distaccamenti si uniscono nella 22ª bis Brigata Garibaldi «Vittorio Sinigaglia», con base a Monte Scalari."],
 ["10 giu 1944","guerra","La formazione «Chiatti» distrugge un'autocolonna tedesca a Badia a Coltibuono."],
 ["24 mar 1946","dopo","Prime elezioni comunali libere, con il voto alle donne. Sindaci: Bigiandi a Cavriglia (al primo consiglio, il 2 aprile, riferisce il sindaco Leonardo Lusanna, con ogni probabilità quello uscente), Guido Vestri a Montevarchi, Rolando Gragnoli a San Giovanni, Bruno Morbidelli a Terranuova."],
 ["20 ott 1946","dopo","Rignano sull'Arno: dopo il voto d'autunno è eletto sindaco Ferdinando Castiglioni Sessi, del Blocco democratico."],
 ["2 giu 1946","dopo","Referendum e Assemblea costituente: nasce la Repubblica, che vince in tutti i Comuni della valle, con l'87% a Cavriglia."],
 ["18 apr 1948","dopo","Priamo Bigiandi, minatore condannato nel 1923, è eletto deputato."],
 ["22 apr 1950","dopo","Dopo un anno di autogestione operaia la miniera di Santa Barbara passa alla cooperativa ELV."],
 ["14 giu 1944","guerra","Al Burchio (Incisa) la Brigata Sinigaglia libera un centinaio di uomini del Genio ferrovieri sorvegliati dai tedeschi."],
 ["18 giu 1944","guerra","Civitella: due soldati tedeschi uccisi nel circolo durante uno scontro con un gruppo partigiano."],
 ["19 giu 1944","guerra","San Martino Altoreggi (Figline): una pattuglia della Sinigaglia cattura un'auto tedesca e un soldato."],
 ["20 giu 1944","stragi","Strage di Pian d'Albero: 18 impiccati a Sant'Andrea a Campiglia, tra loro Aronne Cavicchi, 14 anni. In tutto 28 morti."],
 ["29 giu 1944","stragi","Stragi di Civitella, Cornia e San Pancrazio (58 morti, tra cui il parroco don Giuseppe Torelli): 204 vittime secondo l'Atlante, 244 secondo la Regione."],
 ["4 lug 1944","stragi","Cavriglia: stragi di Castelnuovo dei Sabbioni (74), Meleto (93), San Martino (4), Massa dei Sabbioni (2). Uccisi i parroci Bagiardi, Fondelli e Morini."],
 ["8 lug 1944","guerra","Il partigiano Nicolaj Bujanov muore combattendo vicino a Secciano per difendere i sopravvissuti."],
 ["4–11 lug 1944","stragi","Altre uccisioni nel comune di Cavriglia, fino a Le Màtole: 192 vittime civili secondo le commemorazioni ufficiali."],
 ["12 lug 1950","dopo","Il Tribunale militare di Roma assolve il generale Wilhelm Schmalz, comandante della «Göring»."],
 ["25 giu 1990","dopo","Decreti di medaglia al valor militare alla memoria per i parroci uccisi il 4 luglio 1944: d'oro per don Giovanni Fondelli (Meleto), d'argento per don Ferrante Bagiardi (Castelnuovo dei Sabbioni)."],
 ["1999","dopo","La procura militare della Spezia apre un procedimento per Cavriglia contro Rudolf Groner, già morto."],
 ["21 ott 2008","dopo","La Cassazione conferma la responsabilità civile della Germania per Civitella."],
 ["3 feb 2012","dopo","La Corte internazionale di giustizia dell'Aja accoglie il ricorso della Germania sull'immunità."],
 ["19 lug 2012","dopo","Archiviata l'indagine della procura di Dortmund sulle stragi di Cavriglia."],
 ["16 lug 1944","guerra","Liberazione di Arezzo."],
 ["24 lug 1944","guerra","Liberazione di San Giovanni Valdarno e Cavriglia."],
 ["11 ago 1944","guerra","Liberazione di Firenze, con le brigate partigiane della Divisione Arno."],
 ["7 feb 1945","guerra","105 partigiani di San Giovanni partono volontari nel Gruppo di combattimento Friuli."],
 ["25 apr 1945","guerra","Insurrezione generale e Liberazione dell'Italia del nord."],
 ["1 gen 1948","dopo","Entra in vigore la Costituzione repubblicana e antifascista."],
 ["1994","dopo","Ritrovato l'«armadio della vergogna»: 695 fascicoli sulle stragi."],
 ["5 feb 1975","dopo","Medaglia d'oro al valor civile al Comune di Bucine."],
 ["10 ott 2006","dopo","Tribunale militare della Spezia: ergastolo a Max Josef Milde per Civitella e condanna civile della Germania."],
 ["2023","dopo","Muore Aldo Dini, ultimo sopravvissuto della strage di Cavriglia."]
];
const ord=d=>{const s=d.toLowerCase();const y=(s.match(/\d{4}/)||['0'])[0];let m=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'].findIndex(x=>s.includes(x));if(s.startsWith('primavera'))m=3;const g=s.match(/^(\d{1,2})[ –-]/);return +y*10000+(m+1)*100+(g?+g[1]:0)};
ev.sort((a,b)=>ord(a[0])-ord(b[0]));

const luoghi=[
 ["Pian d'Albero e Sant'Andrea a Campiglia","Figline e Incisa Valdarno","Casolare dei Cavicchi, area monumentale dove furono impiccati i 18 partigiani; Sentiero della Memoria","domenica dopo il 20 giugno"],
 ["Piazza Elia dalla Costa","Firenze","Monumento ai caduti di Pian d'Albero, sepolcri a Ponte a Ema e Gavinana","tra maggio e giugno"],
 ["San Pancrazio","Bucine","Sacrario dell'eccidio, Giardino delle Rose, Museo della Memoria","29 giugno"],
 ["Civitella in Val di Chiana","Civitella in Val di Chiana","Strage del 29 giugno 1944; Sala della Memoria in piazza dei Martiri, curata da «Civitella Ricorda»","29 giugno"],
 ["Castelnuovo d'Avane","Cavriglia","Sacrario e installazione «Abitare la memoria» con nomi e volti delle vittime; partenza della Camminata della memoria verso Meleto","27 gennaio"],
 ["Poggio alla Croce","Figline e Incisa Valdarno, Greve","Partenza del Sentiero della Memoria (11 km, 2021) verso Pian d'Albero","—"],
 ["Castelnuovo dei Sabbioni","Cavriglia","Tempietto sacrario (1946) sul luogo della strage, lapide a don Bagiardi, Museo delle Miniere e del Territorio MINE (2012)","4 luglio"],
 ["Meleto","Cavriglia","Le quattro aie della strage (targhe del 2021), stele del 1984, tomba comune, lapide a don Fondelli, Percorso della Memoria (2025)","4 luglio"],
 ["Massa dei Sabbioni e San Martino","Cavriglia","Cappella ai caduti, edicola ai caduti di San Martino in Pianfranzese","4 luglio"],
 ["Le Màtole","Cavriglia","Cippi sul luogo della fucilazione dell'11 luglio 1944","—"],
 ["Montegonzi, pineta della Forra","Cavriglia","Cippo con lapide al partigiano Cosimo Sabbi","—"],
 ["Ponte Orenaccio","Loro Ciuffenna","Monumento sul luogo della fucilazione del 6 luglio 1944","—"],
 ["San Giustino Valdarno","Loro Ciuffenna","Cippo con i nomi delle vittime del 3 luglio 1944","—"],
 ["Via di Perelli e San Leolino","Bucine","Cippo per cinque vittime del 7 luglio, monumento ai caduti di San Leolino","—"],
 ["Cimitero della Badiuzza","Rignano sull'Arno","Tomba degli Einstein con la stele in acciaio posta nel 1979","3 agosto e 27 gennaio"],
 ["Cascia","Reggello","Lapide (2016) e piazza intitolata a Carolina Lombroso Calò e ai suoi figli, uccisi ad Auschwitz","27 gennaio"],
 ["Ex campo PG 82","Laterina","Campo per prigionieri alleati, poi campo profughi istriani e dalmati","10 febbraio"],
 ["Secciano","Cavriglia","Cippo a Nicolaj Bujanov, medaglia d'oro al valor militare","8 luglio"],
 ["Piazza Varchi","Montevarchi","Lapide (2011) con i nomi dei civili uccisi da bombardamenti, mine e rappresaglie","25 aprile"],
 ["Uomo di Sasso e Secchieta","Reggello","Comando e ospedale da campo della Brigata «Lanciotto», estate 1944","—"],
 ["Trappola","Loro Ciuffenna","Cippo davanti alla chiesa con i dieci nomi dei caduti dell'11–15 luglio 1944; stele per Varo Failli a Montelori","12 luglio"],
 ["Croce del Pratomagno","Loro Ciuffenna","Cippo «Il fiore del partigiano», completato il 5 ottobre 2024 con un papavero in ferro battuto","—"],
 ["Cippo di Santa Lucia","San Giovanni Valdarno","Fucilazione di Paolini, Berton, Fiscoletti (24 aprile 1944)","24 aprile"],
 ["Piazza Masaccio","San Giovanni Valdarno","Anniversario della Liberazione (ANPI Valdarno e Comune)","24 luglio"],
 ["Croce del Pratomagno","Comuni del Pratomagno","Cippo dedicato alle brigate partigiane del Pratomagno (ANPI Arezzo)","—"]
];

/* mappa */
const L0=11.36,L1=11.78,A0=43.40,A1=43.74,W=540,H=600;
const P=(lon,lat)=>[((lon-L0)/(L1-L0)*W).toFixed(1),((A1-lat)/(A1-A0)*H).toFixed(1)];
const line=pts=>pts.map((p,i)=>(i?'L':'M')+P(p[0],p[1]).join(' ')).join(' ');
const arno=[[11.76,43.50],[11.72,43.51],[11.66,43.50],[11.60,43.515],[11.57,43.53],[11.53,43.565],[11.50,43.595],[11.47,43.62],[11.45,43.66],[11.45,43.70],[11.42,43.73],[11.39,43.745]];
const prato=[[11.53,43.735],[11.60,43.70],[11.65,43.66],[11.70,43.62],[11.75,43.58]];
const chianti=[[11.37,43.66],[11.41,43.59],[11.45,43.52],[11.50,43.45],[11.54,43.41]];
const centri=[["Rignano",11.45,43.72],["Incisa",11.45,43.66],["Figline",11.47,43.62],["Reggello",11.53,43.68],["Pian di Scò",11.55,43.64],["S. Giovanni V.",11.53,43.565],["Terranuova B.",11.59,43.55],["Loro Ciuffenna",11.63,43.59],["Montevarchi",11.57,43.525],["Cavriglia",11.49,43.52],["Bucine",11.61,43.48],["Laterina",11.72,43.51]];
const luoghiS=[["Pian d'Albero",11.40,43.635,"20.6"],["Meleto",11.465,43.555,"4.7"],["Castelnuovo",11.47,43.535,"4.7"],["San Pancrazio",11.60,43.44,"29.6"],["Orenaccio",11.685,43.555,"6.7"],["Civitella",11.72,43.415,"29.6"]];
const svg=$id('map');
let s=`<defs><radialGradient id="g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2b2925"/><stop offset="1" stop-color="#1d1c1a"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<path d="${line(prato)}" fill="none" stroke="#4a463f" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
<path d="${line(chianti)}" fill="none" stroke="#4a463f" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
<text x="${P(11.63,43.695)[0]}" y="${P(11.63,43.695)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-38 ${P(11.63,43.695).join(' ')})">PRATOMAGNO</text>
<text x="${P(11.435,43.425)[0]}" y="${P(11.435,43.425)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-62 ${P(11.435,43.425).join(' ')})">MONTI DEL CHIANTI</text>
<path d="${line(arno)}" fill="none" stroke="#6f9bb8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="${P(11.655,43.493)[0]}" y="${P(11.655,43.493)[1]}" fill="#8fb3cc" font-size="14" font-style="italic">Arno</text>
<text x="${P(11.395,43.735)[0]-6}" y="22" fill="#a9a497" font-size="13" text-anchor="end">↖ Firenze</text>
<text x="${W-10}" y="${P(11.76,43.47)[1]}" fill="#a9a497" font-size="13" text-anchor="end">Arezzo ↘</text>`;
s+=centri.map(([n,lo,la])=>{const [x,y]=P(lo,la);return `<circle cx="${x}" cy="${y}" r="4" fill="#ebe7df"/><text x="${+x+8}" y="${+y+4}" fill="#ebe7df" font-size="13">${esc(n)}</text>`}).join('');
s+=luoghiS.map(([n,lo,la,d],i)=>{const [x,y]=P(lo,la);const left=n.startsWith('Castel')||n==='Meleto'||n==='Civitella';return `<circle class="pulse" cx="${x}" cy="${y}" r="7" fill="none" stroke="#e8564c" stroke-width="2"><animate attributeName="r" values="7;16;7" dur="3s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="3s" begin="${i*.6}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="7" fill="#c8302a" stroke="#fff" stroke-width="1.5"/><text x="${left?+x-12:+x+12}" y="${+y+5}" fill="#ff8a80" font-size="13.5" font-weight="700" text-anchor="${left?'end':'start'}">${esc(n)} · ${d}</text>`}).join('');
svg.innerHTML=s;

/* barre */
const mx=204;
$id('bars').innerHTML=[["Civitella, Cornia, S. Pancrazio",204,1],["Cavriglia, 4 luglio",173,1],["Meleto",93,0],["Castelnuovo dei Sabbioni",74,0],["San Pancrazio",58,0],["San Giustino e Orenaccio",39,0],["Pian d'Albero",28,0],["Bucine, 7–11 luglio",21,0],["Le Màtole",10,0],["Loro Ciuffenna, 11–12 luglio",10,0]].map(([n,v,o])=>`<div class="bar"><span>${esc(n)}</span><i class="${o?'':'o'}" style="width:${v/mx*100}%"></i><b>${v}</b></div>`).join('')+'<p class="src">Cavriglia e Civitella sono totali che comprendono le stragi elencate sotto.</p>';

$id('strages').innerHTML=stragi.map(x=>`<article class="strage"><div class="when">${esc(x.data)}</div><h3>${x.pg?`<a href="${x.pg}.html">${esc(x.nome)}</a>`:esc(x.nome)}</h3><div class="src">${esc(x.comune)}</div><div class="n">${x.n}<small>vittime${x.nota?' · '+esc(x.nota):''}</small></div><p style="font-size:16px">${esc(x.testo)}</p><p class="src"><b>Divergenze:</b> ${esc(x.diverg)}</p><p class="src"><b>Fonti:</b> ${esc(x.fonti)}</p>${x.pg?`<p><a href="${x.pg}.html">La pagina della strage, con i nomi delle vittime →</a></p>`:''}</article>`).join('');

/* albo */
const people=albo.map(g=>({...g,list:g.n.split(';').map(r=>{const [n,a,x]=r.split('|');return {n:n.trim(),a:(a||'').trim(),x:(x||'').trim()}})}));
const total=people.reduce((s,g)=>s+g.list.length,0);
const qn=$id('qn');
const renderAlbo=()=>{const t=qn.value.trim().toLowerCase();let shown=0;
 $id('albo').innerHTML=people.map(g=>{const l=g.list.filter(p=>!t||p.n.toLowerCase().includes(t)||p.x.toLowerCase().includes(t));shown+=l.length;if(!l.length)return '';
  return `<details class="grp" ${t?'open':''}><summary><b>${esc(g.t)}</b> <span class="src">· ${l.length} ${l.length===1?'nome':'nomi'} · ${esc(g.s)}</span></summary><ul class="names">${l.map(p=>`<li><b>${esc(p.n)}</b>${p.a?`, ${esc(p.a)} anni`:''}${p.x?`<span>${esc(p.x)}</span>`:''}</li>`).join('')}</ul>${g.pg?`<p class="src glink"><a href="${g.pg}.html">${esc(g.pl)} →</a></p>`:''}</details>`}).join('')||'<p class="src">Nessun nome corrisponde alla ricerca.</p>';
 $id('nCount').textContent=t?`${shown} su ${total}`:`${total} nomi`};
qn.addEventListener('input',renderAlbo);
renderAlbo();

/* voto 1946 */
const voto=[["Cavriglia",87.12,12.88,67.17,14.01,14.70],["San Giovanni Valdarno",75.62,24.38,37.87,24.43,29.09],["Montevarchi",64.07,35.93,31.39,26.72,27.77],["Terranuova Bracciolini",60.94,39.06,22.81,25.01,40.82],["Bucine",63.95,36.05,36.07,24.61,27.66],["Pergine Valdarno",79.15,20.85,26.41,46.40,13.33],["Laterina",63.09,36.91,23.64,32.50,28.72],["Loro Ciuffenna",63.08,36.92,11.66,40.66,31.73],["Castelfranco di Sopra",64.32,35.68,33.42,20.83,40.20],["Pian di Scò",63.18,36.82,31.61,20.39,42.35],["Civitella in Val di Chiana",65.58,34.42,28.05,32.50,28.38],["Figline Valdarno",75.29,24.71,41.45,21.86,30.21],["Incisa in Val d'Arno",83.99,16.01,59.63,17.81,17.74],["Reggello",69.58,30.42,36.02,25.41,31.93],["Rignano sull'Arno",76.95,23.05,37.32,30.64,27.41]];
const pc=v=>v.toFixed(2).replace('.',',')+'%';
$id('votoT').innerHTML=voto.map(r=>`<tr><td>${esc(r[0])}</td>${r.slice(1).map((v,i)=>`<td style="text-align:right">${i===0?'<b>'+pc(v)+'</b>':pc(v)}</td>`).join('')}</tr>`).join('');

/* casellario */
const cpc=[["San Giovanni Valdarno",158,"anarchici 83, comunisti 40, socialisti 23, antifascisti 9"],["Figline Valdarno",151,"anarchici 82, socialisti 29, comunisti 21, antifascisti 11, repubblicani 5"],["Montevarchi",79,"socialisti 24, anarchici 21, antifascisti 16, comunisti 12"],["Cavriglia",64,"comunisti 33, antifascisti 16, socialisti 9, anarchici 6"],["Terranuova Bracciolini",39,"comunisti 21, socialisti 9, anarchici 5"],["Loro Ciuffenna",35,"comunisti 20"],["Reggello",32,"socialisti 12, anarchici 9, comunisti 7"],["Bucine",26,"comunisti 10, antifascisti 8, anarchici 6"],["Castelfranco di Sopra",19,"comunisti 10"],["Incisa in Val d'Arno",19,"socialisti 9, comunisti 8"],["Laterina",9,""],["Rignano sull'Arno",8,""],["Pian di Scò",7,""],["Pergine Valdarno",7,""]];
const cpcS={'San Giovanni Valdarno':'san-giovanni-valdarno','Figline Valdarno':'figline-e-incisa-valdarno','Montevarchi':'montevarchi','Cavriglia':'cavriglia','Terranuova Bracciolini':'terranuova-bracciolini','Loro Ciuffenna':'loro-ciuffenna','Reggello':'reggello','Bucine':'bucine','Castelfranco di Sopra':'castelfranco-piandisco','Incisa in Val d\'Arno':'figline-e-incisa-valdarno','Laterina':'laterina-pergine-valdarno','Rignano sull\'Arno':'rignano-sullarno','Pian di Scò':'castelfranco-piandisco','Pergine Valdarno':'laterina-pergine-valdarno'};
$id('cpcT').innerHTML=cpc.map(r=>`<tr><td>${cpcS[r[0]]?`<a href="comune-${cpcS[r[0]]}.html#s-casellario">${esc(r[0])}</a>`:esc(r[0])}</td><td style="text-align:right">${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('');

/* Spagna */
const spagna=[
 ["Aurelio Aiacci","Cavriglia, 1903","Minatore anarchico, Sezione italiana della Colonna Ascaso. Ferito a morte a Carrascal de Huesca il 7 aprile 1937 (secondo un'altra fonte muore poi a Barcellona)."],
 ["Terzilio Aiacci","Cavriglia, 1896","Fratello di Aurelio, dirigente USI e fra i condannati per il 23 marzo 1921. Colonna Ascaso, a Monte Pelato. Gravemente ferito il 7 aprile 1937. Muore in Francia, a La Grand-Combe, nel 1974."],
 ["Bruno Benucci","Cavriglia, 1910","Brigata Garibaldi. Ucciso a Corbera d'Ebro il 20 settembre 1938."],
 ["Angelo Bizzarri","Cavriglia, 1907","Formato alla scuola del Comintern a Mosca, tenente carrista sovietico. Dal 1937 comandante di compagnia nella Brigata Garibaldi. Muore in URSS nel 1980."],
 ["Lorenzo Boddi","Cavriglia, 1897","Minatore anarchico, Colonna Ascaso dall'agosto 1936. Internato a Le Vernet, poi deportato in Germania. Muore a San Giovanni nel 1947. Il gruppo anarchico di Arles prende il suo nome."],
 ["Pietro Fusini","Cavriglia, 1893","Batteria «Gramsci» dell'artiglieria internazionale, ferito a Porcuna nel giugno 1937. Era fra i condannati del 1923."],
 ["Dante Gambassi","Cavriglia, 1907","Artiglieria internazionale, poi sull'Ebro. Internato a Le Vernet, evade, viene consegnato all'Italia e confinato a Ventotene."],
 ["Alfredo Gambassi","Cavriglia, 1887 o 1897","Delegato politico allo stato maggiore dal novembre 1936."],
 ["Bruno Rossetti","Cavriglia, 1896","Fondatore del Partito comunista nel Valdarno nel 1921, condannato in contumacia per il 23 marzo. Artiglieria internazionale, ferito, poi Brigata Garibaldi. Gurs, Le Vernet, confino a Ventotene. Partigiano nella Divisione «Arno»."],
 ["Pasquale Migliorini","Cavriglia, 1895","Colonna Durruti, poi Colonna Ascaso. Muore a Parigi nel 1985."],
 ["Alessandro Maffei","Cavriglia, 1910","Colonna Ascaso."],
 ["Corinto Mantovani","Cavriglia, 1901","Colonna Ascaso."],
 ["Cesarino e Alfredo Bani","San Giovanni Valdarno, 1887 e 1920","Padre e figlio, entrano insieme nella Colonna Ascaso il 4 gennaio 1937."],
 ["Alpinolo Bucciarelli","Montevarchi, 1901","Anarchico esule a Parigi e Bruxelles. La sua casa parigina è un rifugio per gli esuli. Muore a Roma nel 1948."],
 ["Vittorio Maffei","Bucine, 1897","Telefonista del Battaglione Garibaldi fino al ritiro dei volontari. Internato a Gurs."],
 ["Renato Papini","Bucine, 1908","Brigata Garibaldi dall'agosto 1937, a Caspe e sull'Ebro."],
 ["Giuseppe Franci","Bucine, 1916","Infermiere, comunista. Renitente alla leva, espatria a Marsiglia nel 1937 e a maggio arriva ad Albacete: autista di sanità nella XI Brigata «Thälmann», poi dal marzo 1938 nella XII Brigata Garibaldi. Madrid, Teruel, Ebro. Internato ad Argelès, Gurs, Mont-Louis e Le Vernet, consegnato all'Italia nel 1941 e incarcerato per diserzione, poi arruolato in una compagnia di sorvegliati e ferito a Foggia nel 1943. Durante l'occupazione tedesca fa da collegamento fra i partigiani e gli inglesi a San Leonino e aiuta i prigionieri alleati evasi dal campo di Laterina: l'Allied Screening Commission lo ringrazia. Muore a San Giovanni Valdarno nel 1986."],
 ["Mario Zaccabri","Terranuova Bracciolini, 1908","Brigata Garibaldi, ferito sull'Ebro. Il Casellario lo dice nato a Cavriglia."],
 ["Vittorio Luzzi","Castelfranco di Sopra, 1901","Battaglione Garibaldi dall'ottobre 1936, delegato politico di compagnia, ferito due volte."],
 ["Gualtiero Livi","Loro Ciuffenna, 1903","Colonna Ascaso. Internato ad Argelès e Gurs, consegnato alla polizia italiana nel 1940, confinato alle Tremiti. Il Casellario politico centrale lo dice nato nel 1909."],
 ["Oliviero Bonatti","Figline (Gaville), 1897","Gruppo di Guido Picelli, poi Battaglione Garibaldi, nella difesa di Madrid."],
 ["Fosco Focardi","Incisa in Val d'Arno, 1910 (una fonte francese dice Firenze)","Commissario politico della XII Brigata internazionale dall'ottobre 1936 al febbraio 1938. Poi comandante dei FTP a Parigi («Cerbère»), arrestato nell'ottobre 1942 e condannato a morte il 24 febbraio 1943, ma non giustiziato: deportato a Mauthausen e Gusen, liberato dagli americani il 5 maggio 1945. Muore in Francia nel 1991."]
];
$id('spT').innerHTML=spagna.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');

/* perseguitati */
const pers=[
 ["Attilio Sassi","Castel Guelfo (BO), 1876","Anarchico, guida dei minatori USI. Condannato a 16 anni nel 1923, liberato per indulto nel 1925. Casa incendiata dai fascisti. Nel 1928 cinque anni di confino a Ponza, commutati in ammonizione. Sorvegliato ancora nel 1934."],
 ["Otello Gaggi","San Giovanni Valdarno, 1896","Anarchico, metallurgico della Ferriera. Condannato in contumacia a 30 anni per il 1921, esule a San Marino e dal 1923 in URSS. Arrestato a Mosca nel 1934, confinato a Jarensk e in Kazakistan. Muore in detenzione nel 1945, secondo alcune fonti."],
 ["Priamo Bigiandi","Cavriglia, 1900","Comunista dal 1921, condannato a 11 anni per il 1921, in carcere fino al 1927. Partigiano, poi deputato del PCI dal 1948 al 1958."],
 ["Fernando Forconi","San Giovanni Valdarno, 1904","Comunista, arrestato nel 1925 per il volantino «Settimana di Lenin». Tribunale speciale, 12 marzo 1927: 4 anni e 3 mesi. Graziato nel 1929."],
 ["Paris Piccin (o Piccini)","Incisa Valdarno, 1902","Ardito del popolo nel 1920–21, poi comunista a Firenze. Tribunale speciale, 12 marzo 1927: 2 anni e 3 mesi. Ancora vigilato nel 1941."],
 ["Serafino Masieri","Rignano sull'Arno, 1880","Falegname. Tribunale speciale, 31 gennaio 1928: 10 anni e 15 giorni per appartenenza al Partito comunista, banda armata e detenzione di armi."],
 ["Roberto Rossi","Figline Valdarno, 1901","Processato dal Tribunale speciale con i comunisti aretini, assolto il 22 giugno 1928."],
 ["Gino Nardelli","Figline Valdarno, 1899","Tornitore, processato per cospirazione e propaganda comunista, assolto il 14 settembre 1928."],
 ["Mario Bencini","Rignano sull'Arno, 1904","Accusato di organizzazione comunista e deferito al Tribunale speciale nel 1930, prosciolto per insufficienza di prove nel dicembre 1930. Diffidato e vigilato fino al 1942."],
 ["Rodolfo Andreini","Rignano sull'Arno, 1899","Comunista emigrato a Torino, arrestato nell'ottobre 1930, assolto dal Tribunale speciale per insufficienza di prove il 9 dicembre 1930 e diffidato. Vigilato fino al 1942."],
 ["Attilio Tanzi","San Giovanni Valdarno, 1894","Accusato di appartenere al Partito comunista, arrestato nel 1930, assolto nel 1931, poi ammonito fino all'amnistia del 1932."],
 ["Mario Del Riccio","San Giovanni Valdarno, 1903","Carpentiere metallurgico, comunista, schedato dal 1931 e confinato a Lipari. Nel 1944 deportato da San Vittore con il Trasporto 81, evade prima di arrivare a Flossenbürg."],
 ["Elvira Rapaccini","Montevarchi, 1890","Arrestata e deferita al Tribunale speciale, nel 1937 il suo caso passa alla magistratura ordinaria."],
 ["Guido Mazzoni","Figline Valdarno, 1902","Dirigente comunista toscano, arrestato nel 1938. Tribunale speciale, 29 aprile 1939: 7 anni, scontati a Castelfranco Emilia. Liberato nell'agosto 1943, comandante partigiano e poi deputato."],
 ["Dino Senti","—","Vetraio, condannato dal Tribunale speciale a 8 anni per una sottoscrizione per gli esuli in Francia. Nel 1943 rappresenta i comunisti nel CLN di Figline. Nel novembre è cercato in casa dalla banda Carità."]
];
$id('persT').innerHTML=pers.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');

/* liberazioni */
const lib=[
 ["Bucine","17 luglio 1944","Dopo le stragi di San Pancrazio (29 giugno) e del 7–11 luglio"],
 ["Pergine Valdarno","17 o 18 luglio 1944","La fonte regionale dà entrambe le date"],
 ["Laterina","18 luglio 1944","Uccisioni di civili nelle frazioni ancora il 19 luglio, secondo l'Atlante"],
 ["Montevarchi","19 luglio 1944","Lo stesso giorno, a Borro al Quercio, uccisi tre vigili del fuoco"],
 ["Terranuova Bracciolini","22 luglio 1944","Centro storico minato nella notte 21–22, uccisioni nelle frazioni fino al 25 luglio"],
 ["San Giovanni Valdarno","24 luglio 1944","Truppe angloamericane sostenute dalla Resistenza, festa in piazza Masaccio"],
 ["Cavriglia","24 luglio 1944","Venti giorni dopo le stragi del 4 luglio (il 23 luglio secondo la biografia di Priamo Bigiandi)"],
 ["Figline Valdarno","27 o 29 luglio 1944","Il Comune celebra il 27, la Regione indica il 29. Secondo Valdarno Post Restone è liberata il 25 luglio e Lucolena il 26; il 27 due blindati inglesi dell'8ª Armata, arrivati da San Giovanni, raggiungono piazza Marsilio Ficino, e il grosso delle truppe entra il giorno dopo, mentre i tedeschi, attestati fra Pian di Rona e Montanino, cannoneggiano ancora il paese"],
 ["Castelfranco di Sopra","2 agosto 1944","Oggi Castelfranco Piandiscò. Una pattuglia britannica arriva il 30 luglio, il fronte passa fra il 2 e il 4 agosto. Il 1° agosto le SS avevano ucciso il parroco di Pulicciano"],
 ["Rignano sull'Arno","3 agosto 1944","Lo stesso giorno della strage della famiglia Einstein al Focardo"],
 ["Pian di Scò","4 agosto 1944",""],
 ["Incisa in Val d'Arno","5 agosto 1944","Truppe britanniche in avanzata verso Monte Masso"],
 ["Reggello","9 agosto 1944 (capoluogo)","Il territorio resta sul fronte fino a fine agosto, con la 334ª divisione tedesca"],
 ["Loro Ciuffenna","27 luglio – 15 agosto 1944","Gli Alleati entrano in piazza Garibaldi il 27 luglio, mentre le frazioni del Pratomagno sono liberate più tardi (Gorgiti 5 agosto, Trappola 10 agosto), l'ultima il 15 agosto con la Brigata «Mameli»"]
];
$id('libT').innerHTML=lib.map(r=>`<tr>${r.map((c,i)=>`<td${i===1?' style="white-space:nowrap"':''}>${esc(c)}</td>`).join('')}</tr>`).join('');

/* episodi */
$id('epN').textContent=episodi.filter(e=>e[2]!=='d').length;
const qe=$id('qe');
const renderEp=()=>{const t=qe.value.trim().toLowerCase();const rows=episodi.filter(e=>!t||e[1].toLowerCase().includes(t));
 $id('epT').innerHTML=rows.map(([d,l,n,id])=>`<tr><td style="white-space:nowrap">${esc(d.includes('1944')?'maggio 1944':d.replace('.','/')+'/1944')}</td><td>${id?`<a href="https://www.straginazifasciste.it/?page_id=38&amp;id_strage=${esc(id)}" rel="noopener">${esc(l)}</a>`:esc(l)}</td><td class="num">${n==='d'?'<span class="src">doppione</span>':n?esc(n):'<span class="src">n.d.</span>'}</td></tr>`).join('');
 const tot=rows.reduce((s,e)=>s+(+e[2]||0),0);
 $id('eCount').textContent=`${rows.length} voci · ${tot} vittime`};
qe.addEventListener('input',renderEp);renderEp();

$id('luoghiT').innerHTML=luoghi.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}<td><a class="ph" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(r[0]+', '+r[1]+', Toscana')}" rel="noopener">Foto e mappa ↗</a></td></tr>`).join('');

/* cronologia */
let f='tutti';const q=$id('q');
let saved='';try{saved=localStorage.getItem('vda-f')||''}catch(e){}
if(saved)f=saved;
const render=()=>{const t=q.value.trim().toLowerCase();const rows=ev.filter(e=>(f==='tutti'||e[1]===f)&&(!t||e[2].toLowerCase().includes(t)||e[0].toLowerCase().includes(t)));
 $id('tl').innerHTML=rows.map(e=>`<li class="${e[1]==='stragi'?'s':''}"><time>${esc(e[0])}</time><p>${esc(e[2])}</p></li>`).join('');
 $id('tlEmpty').hidden=rows.length>0;
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))};
document.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;try{localStorage.setItem('vda-f',f)}catch(e){}render()}));
q.addEventListener('input',render);
render();
/* mappa e timeline delle stragi (pagina stragi) */
if(document.getElementById('smap')){
const SP=[
 ["24 apr","Santa Lucia","San Giovanni Valdarno",3,11.53,43.57,-1,"La GNR fucila senza processo tre partigiani."],
 ["20–21 giu","Pian d'Albero","Figline e Incisa Valdarno",28,11.40,43.635,0,"Attacco al casolare dei Cavicchi: 18 impiccati a Sant'Andrea a Campiglia."],
 ["29 giu","San Pancrazio","Bucine",58,11.60,43.44,1,"Uomini uccisi uno alla volta nella cantina della fattoria Pierangeli."],
 ["29 giu","Civitella, Cornia e Gebbia","Civitella in Val di Chiana",146,11.72,43.415,2,"Stessa giornata di San Pancrazio: 204 morti in tutto secondo l'Atlante."],
 ["3 lug","San Giustino Valdarno","Loro Ciuffenna",7,11.665,43.57,6,"Quindici ostaggi mitragliati dopo un'imboscata partigiana."],
 ["4 lug","Castelnuovo dei Sabbioni","Cavriglia",74,11.47,43.535,3,"Gli uomini mitragliati contro il muro della chiesa, con il parroco."],
 ["4 lug","Meleto","Cavriglia",93,11.465,43.555,4,"Uomini divisi in quattro gruppi e uccisi nelle aie dei poderi."],
 ["4 lug","Massa dei Sabbioni e San Martino","Cavriglia",6,11.505,43.545,10,"Uccisi il parroco don Morini e cinque civili."],
 ["4 lug","Badia a Ruoti","Bucine",7,11.555,43.43,-1,"Sette uomini accusati di essere partigiani, fucilati a Tugliano."],
 ["6 lug","Ponte Orenaccio","Loro Ciuffenna",32,11.69,43.55,6,"Fucilati gli uomini che portavano al cimitero i morti del 3 luglio."],
 ["7–11 lug","Campitello, Ristolli, Capannole","Bucine",21,11.635,43.465,7,"Fucilazioni di ostaggi dopo la morte di due soldati tedeschi."],
 ["11 lug","Le Màtole","Cavriglia",10,11.45,43.51,5,"Dieci uomini fucilati dalla compagnia «Vesuv»."],
 ["11–12 lug","Loro Ciuffenna","Loro Ciuffenna",10,11.63,43.595,8,"Quattro giovani impiccati in piazza. Ucciso il parroco."],
 ["19 lug","Laterina","Laterina",8,11.72,43.51,-1,"Otto uomini uccisi dai tedeschi in ritirata."],
 ["27 lug","Modine","Loro Ciuffenna",6,11.655,43.62,-1,"Ostaggi uccisi, e con loro un soldato austriaco che aveva aiutato un ostaggio. Il cippo porta 10 nomi."],
 ["1 ago","Pulicciano","Castelfranco Piandiscò",2,11.575,43.63,-1,"Le SS uccidono il parroco e il sagrestano."],
 ["2–17 ago","Reggello, sulla linea del fronte","Reggello",20,11.53,43.685,-1,"Una ventina di civili uccisi in un mese."],
 ["3 ago","Villa Il Focardo","Rignano sull'Arno",3,11.40,43.725,9,"Uccise la moglie e le figlie di Robert Einstein."]
];
const sm=document.getElementById('smap');
let m=`<defs><radialGradient id="g2" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2b2925"/><stop offset="1" stop-color="#1d1c1a"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g2)"/>
<path d="${line(prato)}" fill="none" stroke="#4a463f" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
<path d="${line(chianti)}" fill="none" stroke="#4a463f" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
<text x="${P(11.63,43.695)[0]}" y="${P(11.63,43.695)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-38 ${P(11.63,43.695).join(' ')})">PRATOMAGNO</text>
<text x="${P(11.435,43.425)[0]}" y="${P(11.435,43.425)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-62 ${P(11.435,43.425).join(' ')})">MONTI DEL CHIANTI</text>
<path d="${line(arno)}" fill="none" stroke="#6f9bb8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="${P(11.655,43.493)[0]}" y="${P(11.655,43.493)[1]+16}" fill="#8fb3cc" font-size="14" font-style="italic">Arno</text>
<text x="${P(11.395,43.735)[0]-6}" y="22" fill="#a9a497" font-size="13" text-anchor="end">↖ Firenze</text>
<text x="${W-10}" y="${P(11.76,43.47)[1]}" fill="#a9a497" font-size="13" text-anchor="end">Arezzo ↘</text>`;
m+=centri.filter(([n,lo,la])=>{const [x,y]=P(lo,la);return !SP.some(d=>{const [a,b]=P(d[4],d[5]);return Math.hypot(a-x,b-y)<26})}).map(([n,lo,la])=>{const [x,y]=P(lo,la);return `<circle cx="${x}" cy="${y}" r="3" fill="#a9a497"/><text x="${+x+7}" y="${+y-6}" fill="#a9a497" font-size="12">${esc(n)}</text>`}).join('');
const ord2=SP.map((d,i)=>i).sort((a,b)=>SP[b][3]-SP[a][3]);
m+=ord2.map(i=>{const d=SP[i];const [x,y]=P(d[4],d[5]);const r=(7+Math.sqrt(d[3])*1.35).toFixed(1);
 return `<g class="mk" data-i="${i}" tabindex="0" role="button" aria-label="${i+1}. ${esc(d[1])}, ${esc(d[0])} 1944, ${d[3]} vittime"><circle class="halo" cx="${x}" cy="${y}" r="${r}"/><circle class="dot" cx="${x}" cy="${y}" r="${r}"/><text class="no" x="${x}" y="${+y+4.5}" text-anchor="middle">${i+1}</text></g>`}).join('');
sm.innerHTML=m;
const card=k=>k>=0?`<a href="#scheda-${k}">Leggi la scheda</a>`:'';
$id('slegend').innerHTML=SP.map((d,i)=>`<li data-i="${i}" tabindex="0"><span class="nb">${i+1}</span><span><b>${esc(d[1])}</b><small>${esc(d[0])} · ${esc(d[2])}</small></span><em>${d[3]}</em></li>`).join('');
/* striscia giornaliera */
const D0=Date.UTC(1944,3,1),D1=Date.UTC(1944,8,1),span=(D1-D0)/864e5;
const byDay={};let tot=0;
episodi.forEach(e=>{const p=e[0].split('.');if(p[1]==='1944')return;if(+p[1]>8)return;const t=Date.UTC(1944,+p[1]-1,+p[0]);const n=+e[2]||0;tot+=n;(byDay[t]=byDay[t]||{n:0,l:[]}).n+=n;byDay[t].l.push(`${e[1]} (${n})`)});
const mxd=Math.max(...Object.values(byDay).map(v=>v.n));
const mesi=['aprile','maggio','giugno','luglio','agosto'];
let st=mesi.map((ms,k)=>{const t=Date.UTC(1944,3+k,1);return `<span class="mo" style="left:${((t-D0)/864e5/span*100).toFixed(2)}%">${ms}</span>`}).join('');
st+=Object.entries(byDay).map(([t,v])=>{const d=new Date(+t);const lab=`${d.getUTCDate()} ${mesi[d.getUTCMonth()-3]}: ${v.n} ${v.n===1?'vittima':'vittime'} · ${v.l.join(', ')}`;
 return `<i class="${v.n>=20?'big':''}" style="left:${((+t-D0)/864e5/span*100).toFixed(2)}%;height:${(8+Math.sqrt(v.n/mxd)*92).toFixed(1)}%" title="${esc(lab)}" tabindex="0" aria-label="${esc(lab)}"></i>`}).join('');
$id('strip').innerHTML=`<div class="track">${st}</div>`;
$id('stripTot').textContent=`${Object.keys(byDay).length} giorni con uccisioni e ${tot} vittime con una data precisa nei Comuni del Valdarno superiore (esclusa Civitella, in Val di Chiana). Passa sopra una barra per i dettagli.`;
/* timeline verticale */
const meseDi=d=>/ago/.test(d)?'Agosto':/lug/.test(d)?'Luglio':/giu/.test(d)?'Giugno':'Aprile';
let cur='',h='';
SP.forEach((d,i)=>{const mm=meseDi(d[0]);if(mm!==cur){if(cur)h+='</ol>';h+=`<h3 class="mh">${mm} 1944</h3><ol class="stl">`;cur=mm}
 h+=`<li id="tl-${i}" data-i="${i}"><span class="nb">${i+1}</span><time>${esc(d[0])}</time><div><b>${esc(d[1])}</b> <span class="src">· ${esc(d[2])}</span><p>${esc(d[7])}</p>${card(d[6])}</div><strong>${d[3]}<small>vittime</small></strong></li>`});
$id('stl').innerHTML=h+'</ol>';
document.querySelectorAll('#strages .strage').forEach((a,k)=>a.id='scheda-'+k);
const all=()=>document.querySelectorAll('[data-i]');
const hi=i=>all().forEach(el=>el.classList.toggle('on',el.dataset.i===String(i)));
all().forEach(el=>{const i=el.dataset.i;el.addEventListener('mouseenter',()=>hi(i));el.addEventListener('focus',()=>hi(i));el.addEventListener('mouseleave',()=>hi(-1))});
document.querySelectorAll('.mk,#slegend li').forEach(el=>{const go=()=>{hi(el.dataset.i);const t=$id('tl-'+el.dataset.i);t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1600)};el.addEventListener('click',go);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
}
/* pagina donne: vittime dall'albo */
if(document.getElementById('dvitt')){
const W8=["Nepi Panzieri Annunziata","Regoli Arrigucci Marianna","Calvani Sbardellati Anna","Panzieri Arrigucci Caterina","Salvelli Riselli Ersilia","Borgogni Cioncolini Rosa","Cigolini Giuseppina","Pandolfi Ida","Pampaloni Teresa","Scarpellini Assunta","Pampaloni Bianca","Galletti Tullia","Ciari Marisa","Bianchi Emma in Boldrini","Tozzi Marianna ved. Fornaciai","Mazzetti Cesarina (Nina) in Einstein","Einstein Luce","Einstein Anna Maria (Cicci)"];
const flat=people.flatMap(g=>g.list.map(p=>({...p,g:g.t})));
$id('dvitt').innerHTML=W8.map(n=>flat.find(p=>p.n===n)).filter(Boolean).map(p=>`<div class="vw"><b>${esc(p.n)}</b>${p.a?`<em>${esc(p.a)} anni</em>`:''}<span>${esc([p.x,p.g.startsWith('Altri')?'':p.g].filter(Boolean).join(' · '))}</span></div>`).join('');
}
/* ===== pagine aggiunte: partigiani, giustizia, voci, scuole, luoghi, ricerca ===== */
const baseMap=(id)=>`<defs><radialGradient id="g${id}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2b2925"/><stop offset="1" stop-color="#1d1c1a"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g${id})"/>
<path d="${line(prato)}" fill="none" stroke="#4a463f" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
<path d="${line(chianti)}" fill="none" stroke="#4a463f" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
<text x="${P(11.63,43.695)[0]}" y="${P(11.63,43.695)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-38 ${P(11.63,43.695).join(' ')})">PRATOMAGNO</text>
<text x="${P(11.435,43.425)[0]}" y="${P(11.435,43.425)[1]}" fill="#a9a497" font-size="15" font-weight="700" transform="rotate(-62 ${P(11.435,43.425).join(' ')})">MONTI DEL CHIANTI</text>
<path d="${line(arno)}" fill="none" stroke="#6f9bb8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="${P(11.395,43.735)[0]-6}" y="22" fill="#a9a497" font-size="13" text-anchor="end">↖ Firenze</text>
<text x="${W-10}" y="${P(11.76,43.47)[1]}" fill="#a9a497" font-size="13" text-anchor="end">Arezzo ↘</text>`;
const towns=(skip=[])=>centri.filter(([n,lo,la])=>{const [x,y]=P(lo,la);return !skip.some(([a,b])=>Math.hypot(a-x,b-y)<24)}).map(([n,lo,la])=>{const [x,y]=P(lo,la);return `<circle cx="${x}" cy="${y}" r="3" fill="#a9a497"/><text x="${+x+7}" y="${+y-6}" fill="#a9a497" font-size="12">${esc(n)}</text>`}).join('');
const hover=(sel)=>{const all=()=>document.querySelectorAll(sel);all().forEach(el=>{const i=el.dataset.k;const on=v=>all().forEach(e=>e.classList.toggle('on',e.dataset.k===v));el.addEventListener('mouseenter',()=>on(i));el.addEventListener('focus',()=>on(i));el.addEventListener('mouseleave',()=>on(null))})};

/* --- partigiani --- */
if(document.getElementById('pmap')){
const F=[
 ["Brigata «Vittorio Sinigaglia»","22ª bis Garibaldi","Monti del Chianti, Monte Scalari, sopra Figline e Incisa",11.40,43.655,46,"Angiolo Gracci «Gracco»; commissario Sirio Ungherelli «Gianni»","400–500 a giugno 1944","Nasce il 6 giugno 1944 da sei distaccamenti; 14 giugno libera al Burchio un centinaio di uomini del Genio ferrovieri; 20 giugno attacco tedesco a Pian d'Albero; entra a Firenze ad agosto"],
 ["Formazione «Chiatti»","5ª compagnia della Sinigaglia","Boschi di Cavriglia sopra Secciano",11.475,43.52,28,"Guelfo Billi; commissario Libero Santoni","—","10 giugno 1944 distrugge un'autocolonna a Badia a Coltibuono; 8 luglio cade Nicolaj Bujanov a Secciano"],
 ["Banda «Renzino»","poi 24ª Brigata «Bande esterne»","Colline di Civitella, fra Val d'Ambra e Val di Chiana",11.69,43.435,30,"Edoardo Succhielli","—","18 giugno 1944 scontro al dopolavoro di Civitella; 21 giugno attacco sotto Cornia; 23 giugno battaglia di Montaltuzzo; staffetta Modesta Rossi"],
 ["Brigata «Mameli»","repubblicana e cattolica","Valdarno aretino e Pratomagno, Loro Ciuffenna",11.635,43.6,34,"Rodolfo Chiosi «Foscolo» (San Giovanni Valdarno, 1906–1993)","117–240 secondo le fonti","Governa Loro Ciuffenna prima degli Alleati; 13 luglio evacua Rocca Ricciarda; ad agosto libera le frazioni del Pratomagno"],
 ["Raggruppamento «Monte Amiata»","bande del Pratomagno aretino","San Giustino, Pratovalle, Anciolina",11.695,43.585,30,"Raul Ballocci","—","21–30 giugno 1944 attacchi alle colonne tedesche da San Giustino; 11 luglio Pratovalle e Anciolina"],
 ["Brigata «Lanciotto»","Divisione Garibaldi «Arno»","Secchieta e Pratomagno fiorentino, Reggello, Consuma",11.585,43.71,36,"Divisione di Aligi Barducci «Potente»","circa 200 a maggio 1944","23 maggio arriva dal Monte Giovi; 29 giugno combatte a Cetica; comando e ospedale all'Uomo di Sasso; ad agosto entra a Firenze"],
 ["Formazione «Perseo»","Pratomagno fiorentino","Vallombrosa",11.54,43.725,18,"Giuseppe Politi «Braccioforte»","—","24 agosto 1944 combatte i tedeschi a Vallombrosa"],
 ["23ª Brigata «Pio Borri»","distaccamento «Licio Nencetti»","Crinale aretino del Pratomagno, verso Talla",11.735,43.635,26,"—","—","Licio Nencetti catturato alla Croce del Pratomagno e fucilato a Talla il 26 maggio 1944"]
];
const cols=['#e8564c','#f0a35e','#d6c15a','#8fc27a','#6fb7a8','#6f9bb8','#a58fd0','#d58fb8'];
let s=baseMap('p');
s+=F.map((f,i)=>{const [x,y]=P(f[3],f[4]);return `<g class="pz" data-k="${i}" tabindex="0"><circle cx="${x}" cy="${y}" r="${f[5]}" fill="${cols[i]}" fill-opacity=".22" stroke="${cols[i]}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${x}" cy="${y}" r="12" fill="${cols[i]}"/><text x="${x}" y="${+y+4.5}" text-anchor="middle" class="no">${i+1}</text></g>`}).join('');
s+=towns(F.map(f=>P(f[3],f[4]).map(Number)));
$id('pmap').innerHTML=s;
$id('plegend').innerHTML=F.map((f,i)=>`<li data-k="${i}" tabindex="0"><span class="nb" style="background:${cols[i]}">${i+1}</span><span><b>${esc(f[0])}</b><small>${esc(f[2])}</small></span></li>`).join('');
const fslug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[«»"'’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
$id('formT').innerHTML=F.map(f=>`<tr><td><b><a href="formazione-${fslug(f[0])}.html">${esc(f[0])}</a></b><br><span class="src">${esc(f[1])}</span></td><td>${esc(f[2])}</td><td>${esc(f[6])}</td><td>${esc(f[7])}</td><td>${esc(f[8])}</td></tr>`).join('');
hover('.pz,#plegend li');
/* registro dei caduti */
const C=[
 ["Sabbi (o Sabbìa) Cosimo","20","partigiano, soldato sbandato","11 aprile 1944","Montegonzi, Cavriglia","ucciso dai militi del battaglione GNR «Ettore Muti»"],
 ["Palai Elio «Franco»","18","gruppo di Gino Volpi","17 aprile 1944","Vallombrosa – Firenze","ferito sul Secchieta il 16 aprile, nascosto e curato con l'aiuto dell'ufficiale tedesco Heinz Battke, muore il giorno dopo"],
 ["Sette partigiani del gruppo di Gino Volpi","","gruppo di Gino Volpi","16 aprile 1944","Monte Secchieta, Reggello","uccisi nel rastrellamento della GNR. Altri due fucilati a Firenze, gli altri deportati (ne tornano tre). Nomi da trovare. Una fonte diversa, la scheda della pietra d'inciampo di Vasco Poggesi pubblicata dal Comune di Firenze, parla di 10 uccisi e 8 arrestati, e attribuisce l'attacco ai militi della «Legione Forestale» di stanza a Vallombrosa. Tra gli arrestati c'era Vasco Poggesi, di San Giovanni, morto a Gusen il 4 febbraio 1945"],
 ["Paolini Gian Maria","","formazione autonoma, comandante","24 aprile 1944","Santa Lucia, San Giovanni Valdarno","fucilato senza processo dalla GNR. Dopo l'8 settembre lasciò l'esercito in Dalmazia, attraversò l'Adriatico, prese contatti a San Benedetto del Tronto e fondò una formazione autonoma. Dopo uno scontro sui monti del Piceno fu mandato verso nord. Il 24 marzo 1944 fu arrestato con Berton e Fiscoletti a un posto di blocco a San Giustino, messo dai fascisti dopo l'uccisione del segretario del fascio di Loro Ciuffenna. Il 24 aprile il sottotenente della GNR Renato Tartarotti, per ordine del capo della provincia Rao Torres, prese i tre dal carcere di San Giovanni senza alcun processo. Si confessarono da don Aldo Forzoni nella chiesa di San Lorenzo e, dopo una protesta delle donne in piazza Masaccio, furono fucilati in un luogo isolato tra San Giovanni e Cavriglia. Medaglia d'argento al valor militare. La motivazione, incisa su una lapide posta nel 2011 nella caserma della Guardia di Finanza di San Giovanni, ricorda che reagì alle crudeltà di soldati tedeschi fermi in una stazione costringendo il convoglio ad andarsene con le bombe a mano, che comandò una banda partigiana nella «zona picena» dal settembre 1943 all'aprile 1944 e che morì «al grido di viva l'Italia»"],
 ["Berton Settimio","","soldato, con Paolini","24 aprile 1944","Santa Lucia, San Giovanni Valdarno","fucilato senza processo dalla GNR. Arrestato con Paolini a San Giustino il 24 marzo 1944"],
 ["Fiscoletti (o Fiscaletti) Francesco","24","partigiano della banda Paolini","24 aprile 1944","Santa Lucia, San Giovanni Valdarno","fucilato senza processo dalla GNR. Arrestato con Paolini a San Giustino il 24 marzo 1944. Lo schedario «Partigiani d'Italia» (commissione marchigiana) registra Francesco Fiscaletti, nato a San Benedetto del Tronto il 23 settembre 1919, nella «Banda Paolini» dal 12 settembre 1943 al 24 aprile 1944, con il grado di capitano e la qualifica di caduto: la data coincide con quella della fucilazione"],
 ["Torselli Giovanni","","giovane partigiano","25 aprile 1944","sopra il Brollo, Figline","ferito a morte nella caccia ai fuggiaschi di un treno per la Todt"],
 ["Gozzoli Adriano «Bob»","20","Brigata Sinigaglia, caposquadra","3 maggio 1944","Firenze, poligono delle Cascine","catturato a Poggio alla Croce, torturato, fucilato dalla GNR. Medaglia d'oro al valor militare"],
 ["Andreoni Raffaele «Tarzan»","20","Brigata Sinigaglia","3 maggio 1944","Firenze, poligono delle Cascine","fucilato dalla GNR"],
 ["Laghi Rino","20","","3 maggio 1944","Firenze, poligono delle Cascine","fucilato all'alba da un plotone della GNR, su sentenza del Tribunale militare straordinario di guerra di Firenze, con Raffaele Andreoni, Adriano Gozzoli e un quarto giovane di vent'anni mai identificato. La notizia non fu resa pubblica (Atlante delle stragi, scheda di Igor Pizzirusso)"],
 ["Nencetti Licio","18","23ª Brigata «Pio Borri»","26 maggio 1944","Talla, Pratomagno aretino","catturato alla Croce del Pratomagno, fucilato in piazza. Secondo lo schedario «Partigiani d'Italia», nato il 31 marzo 1926"],
 ["Baldi Marcello","15","","26 maggio 1944","Talla, Pratomagno aretino","colpito dalla raffica dell'esecuzione di Nencetti mentre guardava dalla porta della chiesa"],
 ["Rotondi Ezio","18","partigiano","5 giugno 1944","Ucerano, Montevarchi","ucciso in un agguato della GNR"],
 ["Forzoni Ferruccio","20","partigiano, nato a Terranuova il 29 aprile 1924","18 giugno 1944","Le Ville, Terranuova","fucilato dai tedeschi"],
 ["Zamboni Enea","21","partigiano, nato a Terranuova il 3 marzo 1923","18 giugno 1944","Le Ville, Terranuova","fucilato dai tedeschi"],
 ["Biancalani Angelo","19","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Secondo lo schedario «Partigiani d'Italia», nato il 26 settembre 1924"],
 ["Bruschi Remo","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Bruschi Renato","20","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Secondo lo schedario «Partigiani d'Italia», nato l'11 novembre 1923"],
 ["Corsinovi Rino","19","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Secondo lo schedario «Partigiani d'Italia», nato il 25 marzo 1925"],
 ["D'Amico Angelo","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Di Falco Mario","19","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Secondo lo schedario «Partigiani d'Italia», nato il 30 gennaio 1925"],
 ["Ferri Stefano","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Fratti Luigi","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Grinzani Rolando","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Misuri Marcello «Marcello»","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Podda Giovanni","20","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Secondo lo schedario «Partigiani d'Italia», nato il 29 settembre 1923"],
 ["Valobra Dante","18","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica). Il più giovane dei fratelli Valobra, ne scrisse il fratello Enzo. Secondo lo schedario «Partigiani d'Italia», nato il 27 marzo 1926"],
 ["Vannini Franco «Sergente»","","Brigata «Lanciotto»","29 giugno 1944","Cetica, Castel San Niccolò (Pratomagno)","caduto nella battaglia di Cetica (nome dal monumento di Cetica)"],
 ["Navarrini Pasquale","20","partigiano, poi granatiere nell'87° reggimento fanteria «Friuli»","26 marzo o 23 aprile 1945","quota 106","ricordato dall'ANPI sulla lapide di Meleto (1954) con Luciano Chiatti e Loris Panichi. Sulla sua tomba nel cimitero di Meleto: nato il 10 maggio 1924, morto il 26 marzo 1945 (anche lo schedario «Partigiani d'Italia» indica il 10 maggio 1924). L'elenco dei caduti dell'87° reggimento «Friuli» dell'Associazione nazionale combattenti della guerra di liberazione lo indica come granatiere, con la stessa data di nascita, ma morto il 23 aprile 1945 e sepolto a Cavriglia. Nella lista dei caduti del cimitero di Zattaglia, nella valle del Senio, è indicato come granatiere caduto a quota 106. La lapide del 1965 sul palazzo comunale di Cavriglia gli dà 21 anni. Data esatta e localizzazione di quota 106 da verificare"],
 ["Panichi Loris","20","partigiano, poi fante dell'87° reggimento fanteria «Friuli»","10 aprile 1945","valle del Senio","ricordato sulla lapide di Meleto (1954) e su quella del 1965 sul palazzo comunale di Cavriglia, che gli dà 20 anni. Sulla sua tomba nel cimitero di Meleto: nato il 9 marzo 1925, morto il 10 aprile 1945. Le stesse date sono nell'elenco dei caduti dell'87° reggimento «Friuli» dell'Associazione nazionale combattenti della guerra di liberazione, che lo indica come fante sepolto a Cavriglia. Il «Friuli» era uno dei gruppi di combattimento dell'esercito italiano che nella primavera del 1945 combatterono con gli Alleati. Nella lista dei caduti del cimitero di Zattaglia, nella valle del Senio, è indicato come fante caduto in quella zona. Lo schedario «Partigiani d'Italia» indica invece come data di nascita il 10 maggio 1925"],
 ["Cinagrossi Luciano","30","partigiano della 22ª brigata bis «Sinigaglia»","","","ricordato sulla lapide dei partigiani caduti sul palazzo comunale di Cavriglia (1965). Lo schedario «Partigiani d'Italia» lo riconosce partigiano combattente, gregario della 22ª brigata bis «Sinigaglia» dal 4 maggio al 15 agosto 1944, ma senza data di nascita e senza la qualifica di caduto. Data e luogo della morte da verificare"],
 ["Ghinassi Remo","20","partigiano della brigata «Caiani» (divisione «Potente»)","","","ricordato sulla lapide dei partigiani caduti sul palazzo comunale di Cavriglia (1965), che gli dà 20 anni. Lo schedario «Partigiani d'Italia» lo riconosce partigiano combattente e caduto partigiano: nato il 25 dicembre 1924, nella brigata «Caiani» della divisione «Potente» dal 20 maggio al 28 luglio 1944. Il 28 luglio potrebbe essere la data della morte, ma la scheda non lo dice. Data e luogo da verificare"],
 ["Rossi Modesta","30","banda «Renzino», staffetta","29 giugno 1944","Solaia","uccisa con il figlio Gloriano di 13 mesi per non aver rivelato dove fossero i partigiani. Medaglia d'oro al valor militare. Secondo lo schedario «Partigiani d'Italia», nata l'8 maggio 1914"],
 ["Bujanov Nicolaj","19","formazione «Chiatti»","8 luglio 1944","Secciano, Cavriglia","cade coprendo la fuga dei sopravvissuti della strage. Medaglia d'oro al valor militare"],
 ["Foggi Lorenzo","30 c.","vice brigadiere dei carabinieri, formazione «Gerolamo» (carabinieri dell'Alta Italia)","11 agosto 1945","luogo da verificare","nato a Campogialli (Terranuova) nel 1915. Dal dicembre 1943 all'aprile 1945 fece sabotaggi e raccolse informazioni per gli Alleati con i Carabinieri patrioti «Gerolamo» a Milano. L'11 agosto 1945, in servizio, andò a casa di un ricercato per duplice omicidio e fu ucciso nella sparatoria. È sepolto a Levane e dal 2004 porta il suo nome la stazione dei carabinieri di Montevarchi. Medaglia di bronzo al valor militare alla memoria (1947)"],
 ["Cardinali Terzilio","30","battaglione «Gramsci», Albania","8 luglio 1944","Strelsa, Albania","nato a Terranuova nel 1913, fornaio. Cade all'attacco alla testa dei suoi uomini. Medaglia d'oro al valor militare"],
 ["Ontelli Giuseppe","29","partigiano","12 luglio 1944","Anciolina, Loro Ciuffenna (Pratomagno)","«qui cadde eroicamente», dice il cippo sul luogo. Secondo lo schedario «Partigiani d'Italia», nato il 5 gennaio 1915"],
 ["Fabbrini Renato","24","partigiano","14 luglio 1944","Anciolina (La Gubbiana), Loro Ciuffenna","cippo posto nel 2024. Secondo lo schedario «Partigiani d'Italia», nato il 2 febbraio 1920"],
 ["Zamponi Mario","25","Raggruppamento «Monte Amiata»","11 luglio 1944","Pratovalle, Pratomagno","cade nell'attacco a una pattuglia tedesca. Secondo lo schedario «Partigiani d'Italia», nato a Santo Stefano di Magra il 18 febbraio 1919"],
 ["Calò Eugenio","","comandante partigiano","14 luglio 1944","San Polo, Arezzo","catturato e ucciso. La moglie e i figli, sfollati a Cascia di Reggello, erano morti ad Auschwitz. Medaglia d'oro al valor militare"],
 ["Fabbri Gino «Lampo»","21","partigiano, nato a Terranuova il 13 febbraio 1923","17 luglio 1944","Albola, Radda in Chianti","fucilato dai tedeschi"],
 ["Prosperi Camillo","22","partigiano di Terranuova","11–12 luglio 1944","Loro Ciuffenna","nell'elenco dei caduti nella lotta di liberazione del monumento di Terranuova. L'Atlante delle stragi lo elenca tra i dieci partigiani uccisi dai tedeschi a Loro Ciuffenna l'11 e il 12 luglio 1944"],
 ["Bigi Rino","","partigiano di Terranuova, 24ª brigata «Bande esterne» (divisione «Arezzo»)","1944","","nell'elenco dei caduti nella lotta di liberazione del monumento di Terranuova. Lo schedario «Partigiani d'Italia» lo riconosce partigiano combattente: nato il 20 febbraio 1923, gregario nel distaccamento «Bigi» della 24ª brigata «Bande esterne», divisione «Arezzo», dal 1° giugno al 14 settembre 1944. La scheda non lo registra come caduto. Data e luogo della morte da verificare"],
 ["Capanni Giuseppe","46","partigiano, ricordato con i caduti della Sinigaglia","3 agosto 1944","Loppiano, Incisa","caduto. Secondo lo schedario «Partigiani d'Italia», nato il 19 marzo 1898"],
 ["Matteini Adriano","","partigiano","3 agosto 1944","Matassino","ucciso dai tedeschi"],
 ["Poggesi Rizieri","19","partigiano","3 agosto 1944","Matassino","ucciso dai tedeschi. Secondo lo schedario «Partigiani d'Italia», nato il 21 settembre 1924"],
 ["Zellini Amerigo","","partigiano","3 agosto 1944","Matassino","ucciso dai tedeschi"]
];
const pa=(people.find(g=>g.t.startsWith("Pian d'Albero"))||{list:[]}).list.filter(p=>/partigiano/.test(p.x)).map(p=>[p.n,p.a,'Brigata Sinigaglia','20–21 giugno 1944',"Pian d'Albero, Figline",p.x.replace(/^partigiano,?\s*/,'')||'ucciso']);
const ip=C.findIndex(c=>c[3].startsWith('29 giugno'));const CAD=[...C.slice(0,ip),...pa,...C.slice(ip)];
const qp=$id('qp');
const rp=()=>{const t=qp.value.trim().toLowerCase();const r=CAD.filter(c=>!t||c.join(' ').toLowerCase().includes(t));
 $id('cadT').innerHTML=r.map(c=>`<tr><td><b>${esc(c[0])}</b></td><td class="num">${esc(c[1])}</td><td>${esc(c[2])}</td><td>${esc(c[3])}<br><span class="src">${esc(c[4])}</span></td><td>${esc(c[5])}</td></tr>`).join('')||'<tr><td colspan="5">Nessun risultato.</td></tr>';
 $id('pCount').textContent=t?`${r.length} su ${CAD.length} voci`:`${CAD.length} voci`};
qp.addEventListener('input',rp);rp();
}

/* --- giustizia --- */
if(document.getElementById('jtl')){
const J=[
 ["set 1944 – 1945","La Special Investigation Branch britannica indaga sulle stragi con i Carabinieri: nomi, foto, testimonianze (WO 204/11477, 11479, 11484)","i"],
 ["1945 – 1947","Corte d'Assise straordinaria di Arezzo: circa 300 fascisti imputati o indagati per collaborazione. A Bologna è condannato a morte l'ufficiale GNR della fucilazione di Santa Lucia","i"],
 ["12 luglio 1950","Il Tribunale militare di Roma assolve il generale Wilhelm Schmalz, comandante della «Hermann Göring»","n"],
 ["1960","I fascicoli sulle stragi vengono archiviati «provvisoriamente» dalla procura generale militare","n"],
 ["16 aprile 1973","Per l'Orenaccio la procura di Bonn archivia per insufficienza di prove l'indagine aperta nel 1967: nessun processo","n"],
 ["1994","A Palazzo Cesi, a Roma, si ritrova l'«armadio della vergogna»: 695 fascicoli","i"],
 ["1999 – 2000","La procura militare della Spezia indaga per Cavriglia Rudolf Groner, della 3ª compagnia rifornimenti della «Göring»: era morto a Málaga negli anni Ottanta","n"],
 ["26 marzo 2002","Archiviati i fascicoli su San Giustino (contro Ludwig Wiegand) e sulla provincia di Arezzo","n"],
 ["2004","La Cassazione (sentenza Ferrini) stabilisce che l'immunità degli Stati non copre i crimini internazionali","g"],
 ["2004 – 2012","La procura di Dortmund indaga sulle stragi di Cavriglia: archiviazione il 19 luglio 2012","n"],
 ["2005 – 2007","Per il Focardo indaga la Zentrale Stelle di Ludwigsburg, poi gli atti passano alla procura di Frankenthal","n"],
 ["10 ottobre 2006","La Spezia condanna all'ergastolo Max Josef Milde per Civitella, con la Germania responsabile civile. La Cassazione conferma nel 2008","g"],
 ["3 febbraio 2012","La Corte internazionale di giustizia dell'Aja dà ragione alla Germania sull'immunità","n"],
 ["22 ottobre 2014","La Corte costituzionale (sentenza 238) riapre le cause degli eredi","g"],
 ["30 aprile 2022","Il decreto-legge 36 istituisce il fondo dello Stato per i danni del Terzo Reich","g"],
 ["ottobre 2023","Il Comune di Cavriglia e 120 eredi davanti al Tribunale di Firenze","i"],
 ["dicembre 2024","Primo risarcimento pagato: 800.000 euro agli eredi di una vittima di Civitella","g"]
];
$id('jtl').innerHTML=J.map(j=>`<li class="${j[2]}"><time>${esc(j[0])}</time><p>${esc(j[1])}</p></li>`).join('');
const JT=[
 ["Pian d'Albero, 20–21 giugno 1944","Compagnia di sanità della 4ª divisione paracadutisti (Fallschirm-Sanitätsabteilung 4)","Nessun procedimento risulta aperto"],
 ["San Pancrazio, 29 giugno 1944","Feldgendarmerie-Trupp 1000 della «Hermann Göring», capitano Heinz Barz. Nelle carte britanniche anche i tenenti Karl Stolleisen e Johann Deußen","Schmalz assolto a Roma nel 1950. Fascicolo contro ignoti su Bucine archiviato l'8 maggio 1996"],
 ["Civitella e Cornia, 29 giugno 1944","«Hermann Göring»","Unica condanna: ergastolo a Max Josef Milde (La Spezia 2006, Cassazione 2008). Primo risarcimento pagato nel 2024. Vittime: 146 secondo l'Atlante, 186 secondo la Regione"],
 ["Cavriglia, 4–11 luglio 1944","Compagnia di guardia del LXXVI Corpo corazzato, compagnia d'allarme «Vesuv», battaglione pionieri «Hermann Göring»; capitano Heinz Barz","Groner indagato nel 1999, già morto; Dortmund archivia nel 2012; cause civili in corso a Firenze"],
 ["San Giustino e Ponte Orenaccio, 3–6 luglio 1944","15ª Panzergrenadier-Division: generale Rodt, maggiore Ludwig Wiegand, capitano Weber","Bonn: indagine su un ex comandante di battaglione archiviata nel 1973 per insufficienza di prove; in Italia archiviazione (2002 secondo l'inventario della Camera, 2004 secondo l'Atlante)"],
 ["Bucine, 7–11 luglio 1944","Reparti di rifornimento della «Göring» e una squadra guidata da un certo Hartens","Nessuna condanna"],
 ["Podere Chiusi, 24 luglio 1944","Reparto tedesco non identificato","Testimonianze dei padri delle vittime alle indagini alleate (31 ottobre 1944), nessun procedimento"],
 ["Villa Il Focardo, 3 agosto 1944","Ufficiali del 104° reggimento Panzergrenadier indagati in Germania. I testimoni parlavano di SS, non confermate","Indagine a Ludwigsburg (2005) e Frankenthal (2007), nessun processo. Nel 2025 il Tribunale di Firenze respinge la richiesta di risarcimento di una pronipote"],
 ["Reggello, agosto 1944","334ª divisione di fanteria","Fascicoli alla procura militare della Spezia (RG 888, 1576–1578)"],
 ["Santa Lucia, 24 aprile 1944","Sottotenente GNR Renato Tartarotti, su ordine del capo della provincia Rao Torres","Tartarotti condannato a morte dalla Corte d'Assise straordinaria di Bologna"]
];
$id('jT').innerHTML=JT.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');
}

/* --- voci: opere --- */
if(document.getElementById('opere')){
const O=[
 ["Romanzo","Il cielo cade","Lorenza Mazzetti, 1961","Il racconto autobiografico dell'infanzia al Focardo e della strage della famiglia Einstein, visto con gli occhi di una bambina. Premio Viareggio opera prima."],
 ["Film","Il cielo cade","Andrea e Antonio Frazzi, 2000","Dal romanzo di Mazzetti, sceneggiatura di Suso Cecchi d'Amico, con Isabella Rossellini e Jeroen Krabbé, musiche di Luis Bacalov."],
 ["Diario","Days of Rain","Enzo Tayar","Il diario del giovane ebreo fiorentino nascosto da Bista e Stella Nepi nel loro casolare presso La Selva di Montevarchi, dall'aprile 1944. Pubblicato da Yad Vashem."],
 ["Memoria","Il primo libro della Brigata «Mameli»","Tipografia Valdarnese, 1946","La storia della brigata scritta dal suo comandante sotto pseudonimo, a un anno dalla fine della guerra."],
 ["Memoria","Dal buio della miniera alla luce della libertà","Libero Santoni, 1986","Il commissario politico della formazione «Chiatti», minatore, racconta la Resistenza nei boschi di Cavriglia."],
 ["Storia","Colpire la comunità","Filippo Boni, 2007","Le stragi naziste a Cavriglia del 4–11 luglio 1944, con i documenti delle indagini. Dello stesso autore, Muoio per te, con la testimonianza di Aldo Dini."],
 ["Documentario","I giorni dell'apocalisse","Luciano La Valle, 2022","Cavriglia, luglio 1944: anatomia di un massacro, realizzato da uno studente diciottenne dell'ISIS Valdarno con Filippo Boni."],
 ["Canzone","La canzone sui fatti di Meleto","Antonio Morandi, 1948","Scritta quattro anni dopo la strage. Nel 2014 il Comune di Cavriglia le ha dedicato una targa a Meleto."],
 ["Racconti","Seconda guerra mondiale 1940–1945: racconti di vita","«Meleto vuole ricordare», 2018","I racconti del concorso letterario nazionale promosso dall'associazione nata nel 1998 a Meleto, pubblicati dal Consiglio regionale."],
 ["Monumento","Il fiore del partigiano","Croce del Pratomagno, 2024","Il cippo alle brigate del Pratomagno completato il 5 ottobre 2024 con un papavero in ferro battuto, accanto a una riproduzione di Venturino Venturi."],
 ["Scultura","Pietra Sublime","Simposio internazionale di scultura, Cavriglia","Artisti da tutto il mondo scolpiscono opere sulla memoria delle stragi, collocate a Cavriglia, Castelnuovo dei Sabbioni e Meleto."],
 ["Installazione","Abitare la memoria","Castelnuovo d'Avane","Nomi e volti delle vittime delle stragi di Cavriglia, punto di partenza della Camminata della memoria verso Meleto."]
];
$id('opere').innerHTML=O.map(o=>`<article class="op"><span class="kk">${esc(o[0])}</span><b>${esc(o[1])}</b><em>${esc(o[2])}</em><p>${esc(o[3])}</p></article>`).join('');
}

/* --- scuole --- */
if(document.getElementById('percorsi')){
const PC=[
 ["1","Una valle che lavora","Medie e superiori · 2 ore",[["ventennio.html","Il ventennio"],["dopo.html#miniere","La lunga lotta delle miniere"]],"La scheda «23 marzo 1921: l'insurrezione» e la cronologia del 1917–1923.",["Perché il fascismo colpisce prima di tutto le leghe, le cooperative e le Case del Popolo?","Che cosa lega lo sciopero del 1944 in miniera alla lotta del 1950?"],"Disegnate una mappa dei luoghi del lavoro della valle (miniere, Ferriera, fornaci, poderi) e segnate dove accadono i fatti del 1919–1922."],
 ["2","Scegliere da che parte stare","Superiori · 3 ore",[["guerra.html","Guerra e Resistenza"],["partigiani.html","Partigiani"],["donne.html","Le donne"]],"Il profilo di Luisa Ballocci, staffetta a tredici anni, e il bando di arruolamento della Repubblica sociale.",["Che scelte aveva un ragazzo di 18 anni nell'autunno 1943? Che cosa rischiava in ciascun caso?","Perché le storie delle staffette sono state ricordate così tardi?"],"Scegliete un nome dal registro dei caduti e ricostruitene la biografia con le fonti indicate."],
 ["3","La guerra contro i civili","Superiori · 3–4 ore",[["stragi.html","Le stragi"],["nomi.html","I nomi"],["episodi.html","Episodi"]],"La scheda dell'Atlante sul podere Chiusi (24 luglio 1944) e la mappa delle stragi.",["Perché le fonti tedesche parlano di «rappresaglia» e gli storici di «guerra ai civili»?","Che cosa ci dice la timeline giornaliera sul rapporto fra le stragi e la ritirata tedesca?"],"Costruite una linea del tempo della vostra frazione o del vostro Comune nell'estate 1944, usando il registro degli episodi."],
 ["4","Le donne nella guerra","Medie e superiori · 2 ore",[["donne.html","Le donne"],["voci.html","Voci"]],"La testimonianza di Nada Giani o di Assunta Billi.",["Quali forme di Resistenza «senza armi» raccontano le testimoni?","Che cosa cambia per le donne con il voto del 1946?"],"Intervistate una persona anziana della vostra famiglia sui ricordi della guerra o del dopoguerra: registrate, trascrivete, datate."],
 ["5","Ricordare e giudicare","Superiori · 3 ore",[["giustizia.html","Giustizia"],["luoghi.html","Luoghi"],["voci.html","Voci"]],"La tabella dei fascicoli dell'«armadio della vergogna» e la linea del tempo dei processi.",["Perché nessuno è stato condannato per le stragi del Valdarno?","Un risarcimento pagato dallo Stato italiano è una forma di giustizia?"],"Visitate un luogo della memoria del vostro Comune e scrivete una didascalia di 600 caratteri per chi lo vede per la prima volta."]
];
$id('percorsi').innerHTML=PC.map(p=>`<article class="pc"><span class="num">${p[0]}</span><h3>${esc(p[1])}</h3><span class="kk">${esc(p[2])}</span><p><b>Da leggere:</b> ${p[3].map(l=>`<a href="${l[0]}">${esc(l[1])}</a>`).join(', ')}</p><p><b>Fonte da analizzare:</b> ${esc(p[4])}</p><p><b>Domande:</b></p><ul>${p[5].map(q=>`<li>${esc(q)}</li>`).join('')}</ul><p><b>Attività:</b> ${esc(p[6])}</p></article>`).join('');
const G=[
 ["ANPI","Associazione nazionale partigiani d'Italia, nata nel 1944. Custodisce la memoria della Resistenza e organizza molte delle cerimonie della valle."],
 ["Atlante delle stragi","Banca dati nazionale delle violenze naziste e fasciste contro civili e partigiani in Italia (1943–1945), con una scheda per ogni episodio."],
 ["Bando Graziani","Il richiamo alle armi della Repubblica sociale (1943–1944): chi non si presentava rischiava la fucilazione. Molti renitenti salirono in montagna."],
 ["CLN","Comitato di liberazione nazionale: i partiti antifascisti uniti, che dirigono la Resistenza e alla liberazione nominano sindaci e giunte."],
 ["Confino","Misura di polizia fascista: l'oppositore viene mandato per anni su un'isola o in un paese lontano, senza processo."],
 ["GNR","Guardia nazionale repubblicana, la polizia militare della Repubblica sociale. Partecipa ai rastrellamenti e a molte fucilazioni."],
 ["Giusti tra le nazioni","Riconoscimento di Yad Vashem a chi, non ebreo, salvò ebrei durante la Shoah rischiando la vita."],
 ["IMI","Internati militari italiani: i soldati catturati dai tedeschi dopo l'8 settembre 1943 e chiusi nei Lager."],
 ["Lignite","Carbone giovane e povero, estratto nel bacino di Cavriglia dall'Ottocento al 1994."],
 ["Linea Gotica","La linea difensiva tedesca sull'Appennino tosco-emiliano verso cui i reparti si ritirano nell'estate 1944."],
 ["Mezzadria","Contratto agrario in cui il contadino lavora il podere del padrone e divide con lui il raccolto, di solito a metà."],
 ["Partigiano combattente / patriota","Le qualifiche date nel dopoguerra dalle Commissioni per il riconoscimento: la prima a chi aveva combattuto in una formazione, la seconda a chi l'aveva aiutata."],
 ["Rappresaglia","Uccisione di ostaggi o civili per punire un'azione partigiana. Molte stragi del 1944 furono chiamate così, anche senza un'azione da punire."],
 ["Renitente","Chi non si presenta alla chiamata alle armi."],
 ["RSI","Repubblica sociale italiana, lo Stato fascista nel centro-nord occupato dai tedeschi (1943–1945)."],
 ["Squadrismo","La violenza organizzata delle squadre fasciste contro leghe, cooperative e partiti di sinistra, dal 1920."],
 ["Staffetta","Chi tiene i collegamenti fra le formazioni partigiane portando messaggi, armi, cibo, medicine. Spesso ragazze e donne."],
 ["Todt","L'organizzazione tedesca che costruiva fortificazioni con manodopera forzata, anche italiana."],
 ["Tribunale speciale","Il tribunale fascista per i reati politici (1926–1943), che condannò migliaia di antifascisti."]
];
$id('gloss').innerHTML=G.map(g=>`<div><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></div>`).join('');
}

/* --- luoghi: mappa, itinerari, calendario --- */
if(document.getElementById('lmap')){
const LC=[[11.40,43.635],null,[11.60,43.44],[11.72,43.415],[11.478,43.548],[11.385,43.665],[11.47,43.535],[11.465,43.555],[11.505,43.545],[11.45,43.51],[11.433,43.533],[11.69,43.55],[11.665,43.57],[11.635,43.465],[11.42,43.72],[11.50,43.69],[11.72,43.503],[11.485,43.515],[11.57,43.525],[11.585,43.708],[11.672,43.625],[11.65,43.66],[11.51,43.56],[11.53,43.565],null];
const IT=[
 ["Cavriglia, luglio 1944","In auto, mezza giornata, circa 25 km",[10,6,4,7,8,9,17],"Da Montegonzi ai paesi delle stragi del 4 luglio, fino al cippo di Bujanov. A Castelnuovo dei Sabbioni il museo MINE."],
 ["Il Sentiero di Pian d'Albero","A piedi, una giornata, 11 km",[5,0],"Da Poggio alla Croce lungo il Sentiero della Memoria (2021) fino al casolare dei Cavicchi e a Sant'Andrea a Campiglia."],
 ["Il Pratomagno","In auto e a piedi, una giornata",[12,11,20,21],"Da San Giustino al Ponte Orenaccio, poi Trappola e la salita alla Croce del Pratomagno, al cippo «Il fiore del partigiano»."],
 ["Bucine e la Val d'Ambra","In auto, mezza giornata",[2,13,3],"Il Museo della Memoria di San Pancrazio, i cippi di Perelli e San Leolino, e Civitella."],
 ["Il Valdarno fiorentino","In auto, mezza giornata",[14,15,19],"La tomba degli Einstein alla Badiuzza, la piazza Carolina Lombroso Calò a Cascia, il Secchieta della «Lanciotto»."],
 ["Al centro della valle","A piedi e in auto, mezza giornata",[22,23,18,16],"San Giovanni (cippo di Santa Lucia, piazza Masaccio), Montevarchi (piazza Varchi) e l'ex campo di Laterina."]
];
const icol=['#e8564c','#f0a35e','#8fc27a','#6fb7a8','#6f9bb8','#d58fb8'];
let cur=0;
const drawL=()=>{let s=baseMap('l');const pts=IT[cur][2];
 s+=`<path d="${pts.map((k,i)=>(i?'L':'M')+P(...LC[k]).join(' ')).join(' ')}" fill="none" stroke="${icol[cur]}" stroke-width="3" stroke-dasharray="6 6" opacity=".9"/>`;
 s+=LC.map((c,k)=>{if(!c)return '';const [x,y]=P(...c);const on=pts.indexOf(k);return on<0?`<circle cx="${x}" cy="${y}" r="5" fill="#a9a497" opacity=".55"><title>${esc(luoghi[k][0])}</title></circle>`:`<g class="lk" data-k="${k}" tabindex="0"><circle cx="${x}" cy="${y}" r="12" fill="${icol[cur]}" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${+y+4.5}" text-anchor="middle" class="no">${on+1}</text></g>`}).join('');
 s+=towns(pts.map(k=>P(...LC[k]).map(Number)));
 $id('lmap').innerHTML=s;
 const q=k=>encodeURIComponent(luoghi[k][0]+', '+luoghi[k][1]+', Toscana');
 const dir=`https://www.google.com/maps/dir/?api=1&amp;origin=${q(pts[0])}&amp;destination=${q(pts[pts.length-1])}${pts.length>2?'&amp;waypoints='+pts.slice(1,-1).map(q).join('%7C'):''}`;
 $id('itInfo').innerHTML=`<h3 style="color:${icol[cur]}">${esc(IT[cur][0])}</h3><p class="src">${esc(IT[cur][1])}</p><p>${esc(IT[cur][3])}</p><ol class="slegend">${pts.map((k,i)=>`<li data-k="${k}" tabindex="0"><span class="nb" style="background:${icol[cur]}">${i+1}</span><span><b>${esc(luoghi[k][0])}</b><small>${esc(luoghi[k][2])}</small></span></li>`).join('')}</ol><p><a class="ph" href="${dir}" rel="noopener">Apri il percorso in Google Maps ↗</a></p>`;
 hover('.lk,#itInfo li[data-k]');
 document.querySelectorAll('#itBtns .btn').forEach((b,i)=>b.setAttribute('aria-pressed',i===cur))};
$id('itBtns').innerHTML=IT.map((t,i)=>`<button class="btn" aria-pressed="false">${esc(t[0])}</button>`).join('');
document.querySelectorAll('#itBtns .btn').forEach((b,i)=>b.addEventListener('click',()=>{cur=i;drawL()}));
drawL();
const CAL=[
 [0,"27","Giorno della Memoria","Castelnuovo d'Avane (Camminata della memoria verso Meleto), cimitero della Badiuzza, Cascia di Reggello"],
 [1,"7","Partenza dei volontari del 1945","San Giovanni Valdarno"],
 [1,"10","Giorno del Ricordo","ex campo PG 82, Laterina"],
 [3,"24","Fucilazione di Santa Lucia","cippo di Santa Lucia, San Giovanni Valdarno"],
 [3,"25","Festa della Liberazione","in tutti i Comuni; lapide di piazza Varchi, Montevarchi"],
 [4,"mag–giu","Caduti di Pian d'Albero","piazza Elia dalla Costa, Firenze"],
 [5,"2","Festa della Repubblica","in tutti i Comuni"],
 [5,"dom. dopo il 20","Strage di Pian d'Albero","Pian d'Albero e Sant'Andrea a Campiglia"],
 [5,"29","Stragi di San Pancrazio, Civitella e Cornia","San Pancrazio (Bucine), Civitella; marcia Civitella–San Pancrazio"],
 [6,"4","Stragi di Cavriglia, «L'urlo della memoria»","Meleto, Castelnuovo dei Sabbioni, Massa, San Martino"],
 [6,"8","Nicolaj Bujanov","cippo di Secciano, Cavriglia"],
 [6,"12","Caduti di Trappola","Trappola, Loro Ciuffenna"],
 [6,"24","Bianca Pampaloni e Brunetto Bernardoni","lapide del Matassino, Castelfranco Piandiscò"],
 [6,"24","Liberazione di San Giovanni","piazza Masaccio, San Giovanni Valdarno"],
 [7,"3","Strage del Focardo","cimitero della Badiuzza, Rignano sull'Arno"]
];
const LIB=[[6,"17","Bucine"],[6,"17–18","Pergine Valdarno"],[6,"18","Laterina"],[6,"19","Montevarchi"],[6,"22","Terranuova Bracciolini"],[6,"24","San Giovanni Valdarno e Cavriglia"],[6,"27 o 29","Figline Valdarno"],[7,"2","Castelfranco di Sopra"],[7,"3","Rignano sull'Arno"],[7,"4","Pian di Scò"],[7,"5","Incisa in Val d'Arno"],[7,"9","Reggello"],[7,"15","Loro Ciuffenna (ultime frazioni)"]];
const MN=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
$id('cal').innerHTML=MN.map((m,i)=>{const e=CAL.filter(c=>c[0]===i),l=LIB.filter(c=>c[0]===i);if(!e.length&&!l.length)return '';
 return `<section class="mo-c"><h4>${m}</h4><ul>${e.map(c=>`<li><b>${esc(c[1])}</b><span>${esc(c[2])}<small>${esc(c[3])}</small></span></li>`).join('')}${l.length?`<li class="lib"><b>Liberazione</b><span>${l.map(c=>`${esc(c[1])}: ${esc(c[2])}`).join(' · ')}</span></li>`:''}</ul></section>`}).join('');
}

/* --- ricerca in tutto il sito --- */
{
const PN={index:'Home',ventennio:'Ventennio',guerra:'Guerra e Resistenza',partigiani:'Partigiani',stragi:'Le stragi',nomi:'I nomi',episodi:'Episodi',deportati:'Deportati',dopo:'Il dopoguerra',giustizia:'Giustizia',donne:'Le donne',voci:'Voci',cronologia:'Cronologia',luoghi:'Luoghi',fonti:'Fonti',comuni:'Comuni',persone:'Persone'};
const PNx=p=>PN[p]||({strage:'Strage',comune:'Comune',formazione:'Formazione'})[p.split('-')[0]]||p;
const box=document.getElementById('search');
const openB=document.querySelectorAll('[data-search]');
if(box){
 const inp=box.querySelector('input'),out=box.querySelector('.sres');
 let idx=null;
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const build=()=>{if(idx)return idx;idx=[];
  (window.SIDX||[]).forEach(r=>idx.push({p:r[0],t:r[1],s:r[2]}));
  people.forEach(g=>g.list.forEach(p=>idx.push({p:'nomi',t:p.n,s:[p.a?p.a+' anni':'',p.x,g.t].filter(Boolean).join(' · ')})));
  ev.forEach(e=>idx.push({p:'cronologia',t:e[0],s:e[2]}));
  luoghi.forEach(l=>idx.push({p:'luoghi',t:l[0],s:l[1]+' · '+l[2]}));
  const CL={c:'Partigiano caduto',s:'Schedario partigiani',p:'Perseguitato',e:'Spagna',i:'Pietra d\'inciampo',d:'Deportato',k:'Casellario politico'};
  (window.COGNOMI||[]).forEach(r=>{if(r[1]!=='v')idx.push({p:'',l:CL[r[1]]||'',h:r[3],t:r[0],s:r[2]})});
  idx.forEach(r=>r.n=norm(r.t+' '+r.s));return idx};
 const go=()=>{const q=norm(inp.value.trim());if(q.length<2){out.innerHTML='<p class="src">Scrivi almeno due lettere: un cognome, un paese, una data.</p>';return}
  const ws=q.split(/\s+/);const tn=x=>x.tn||(x.tn=norm(x.t));const r=build().filter(x=>ws.every(w=>x.n.includes(w))).map((x,i)=>[ws.every(w=>(' '+tn(x)).includes(' '+w))?0:ws.every(w=>tn(x).includes(w))?1:2,i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2]).slice(0,60);
  out.innerHTML=r.length?`<p class="src">${r.length===60?'Primi 60 risultati':r.length+(r.length===1?' risultato':' risultati')}</p><ul>${r.map(x=>`<li><a href="${esc(x.h||x.p+'.html')}" data-q="${esc(inp.value.trim())}"><span class="pg">${esc(x.l||PNx(x.p))}</span><b>${esc(x.t)}</b><span>${esc(x.s.slice(0,160))}${x.s.length>160?'…':''}</span></a></li>`).join('')}</ul>`:'<p class="src">Nessun risultato. Prova con un\'altra parola.</p>'};
 const show=()=>{box.hidden=false;document.body.style.overflow='hidden';
  if(!window.SIDX&&!document.getElementById('sidx')){const sc=document.createElement('script');sc.id='sidx';sc.src='search-index.js';sc.onload=()=>{idx=null;go()};document.head.appendChild(sc)}
  if(!window.COGNOMI&&!document.getElementById('scog')){const sc=document.createElement('script');sc.id='scog';sc.src='cognomi.js';sc.onload=()=>{idx=null;go()};document.head.appendChild(sc)}
  setTimeout(()=>inp.focus(),30);go()};
 const hide=()=>{box.hidden=true;document.body.style.overflow=''};
 openB.forEach(b=>b.addEventListener('click',show));
 const hq=document.querySelector('form.hq');if(hq)hq.addEventListener('submit',e=>{e.preventDefault();inp.value=hq.querySelector('input').value;show()});
 box.querySelector('.sclose').addEventListener('click',hide);
 box.addEventListener('click',e=>{if(e.target===box)hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)hide();if(e.key==='/'&&box.hidden&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();show()}});
 inp.addEventListener('input',go);
 out.addEventListener('click',e=>{const a=e.target.closest('a[data-q]');if(a){try{sessionStorage.setItem('vda-q',a.dataset.q)}catch(_){}}});
}
/* evidenzia il termine cercato all'arrivo */
let q='';try{q=sessionStorage.getItem('vda-q')||'';sessionStorage.removeItem('vda-q')}catch(_){}
if(q){setTimeout(()=>{const main=document.querySelector('main');if(!main)return;
 document.querySelectorAll('details.grp').forEach(d=>{if(d.textContent.toLowerCase().includes(q.toLowerCase()))d.open=true});
 const w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let n,lq=q.toLowerCase();
 while(n=w.nextNode()){const i=n.data.toLowerCase().indexOf(lq);if(i>=0&&n.parentElement.offsetParent!==null){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+q.length);const m=document.createElement('mark');m.className='hit';r.surroundContents(m);m.scrollIntoView({block:'center'});break}}},250)}
}
/* menu a gruppi */
document.querySelectorAll('.nav .grpn > button').forEach(b=>b.addEventListener('click',e=>{const g=b.parentElement;const o=((typeof matchMedia=='function'&&matchMedia('(hover:hover) and (min-width:901px)').matches)&&g.matches(':hover'))?g.classList.add('open')||true:g.classList.toggle('open');b.setAttribute('aria-expanded',o);document.querySelectorAll('.nav .grpn').forEach(x=>{if(x!==g){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')}});e.stopPropagation()}));
// tendine: si aprono passandoci sopra col mouse e restano aperte per un attimo quando si esce
if((typeof matchMedia=='function'&&matchMedia('(hover:hover) and (min-width:901px)').matches))document.querySelectorAll('.nav .grpn').forEach(g=>{let t;const b=g.querySelector('button');g.addEventListener('mouseenter',()=>{clearTimeout(t);document.querySelectorAll('.nav .grpn.open').forEach(x=>{if(x!==g){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')}});g.classList.add('open');b.setAttribute('aria-expanded','true')});g.addEventListener('mouseleave',()=>{t=setTimeout(()=>{g.classList.remove('open');b.setAttribute('aria-expanded','false')},350)})});
// link esterni in una nuova scheda
const extA=a=>{if(a.host&&a.host!==location.host&&/^https?:/.test(a.protocol)&&!a.target){a.target='_blank';a.rel=((a.rel||'')+' noopener').trim()}};
document.querySelectorAll('a[href]').forEach(extA);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)extA(a)},true);
document.addEventListener('click',()=>document.querySelectorAll('.nav .grpn.open').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')}));
/* --- accadde oggi --- */
if(document.getElementById('oggi')){
const MM=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
const pd=d=>{const m=d.toLowerCase().match(/^(\d{1,2})(?:[–-](\d{1,2}))? (gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\w* (\d{4})/);return m?{a:+m[1],b:+(m[2]||m[1]),mo:MM.indexOf(m[3]),y:+m[4]}:null};
const now=new Date(),td=now.getDate(),tm=now.getMonth();
const all=ev.map(e=>({e,p:pd(e[0])})).filter(x=>x.p);
let hits=all.filter(x=>x.p.mo===tm&&td>=x.p.a&&td<=x.p.b),lab='Accadde oggi, '+td+' '+['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'][tm];
if(!hits.length){const key=x=>((x.p.mo-tm+12)%12)*40+(x.p.a-td)+(x.p.mo===tm&&x.p.a<td?480:0);const s=[...all].sort((a,b)=>key(a)-key(b));const k0=key(s[0]);hits=s.filter(x=>key(x)===k0);lab='Il prossimo anniversario'}
$id('oggi').innerHTML=`<span class="kk">${esc(lab)}</span>${hits.slice(0,3).map(x=>`<p><b>${esc(x.e[0])}</b> ${esc(x.e[2])}</p>`).join('')}<a href="cronologia.html">Tutta la cronologia →</a>`;
}

/* stampa: apri gli elenchi chiusi; indice laterale: evidenzia la sezione */
addEventListener('beforeprint',()=>document.querySelectorAll('details:not([open])').forEach(d=>{d.open=true;d.dataset.pr=1}));
addEventListener('afterprint',()=>document.querySelectorAll('details[data-pr]').forEach(d=>{d.open=false;delete d.dataset.pr}));
{const ls=[...document.querySelectorAll('.toc a')];
 if(ls.length&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'});
  ls.forEach(a=>{const h=document.getElementById(a.hash.slice(1));if(h)io.observe(h)})}}
}

/* pulsante tema chiaro / scuro (predefinito chiaro, la scelta resta nel browser) */
(() => {
  const s = document.querySelector('.nav .sbtn'); if (!s || document.querySelector('.tbtn')) return;
  const r = document.documentElement, en = r.lang === 'en';
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tbtn';
  const set = () => { const d = r.dataset.theme === 'dark'; b.innerHTML = d ? sun : moon; b.setAttribute('aria-label', d ? (en ? 'Light theme' : 'Tema chiaro') : (en ? 'Dark theme' : 'Tema scuro')); b.title = b.getAttribute('aria-label'); };
  b.addEventListener('click', () => { const d = r.dataset.theme !== 'dark'; if (d) r.dataset.theme = 'dark'; else delete r.dataset.theme; try { localStorage.setItem('tema', d ? 'scuro' : 'chiaro'); } catch (e) {} set(); });
  set(); s.before(b);
})();

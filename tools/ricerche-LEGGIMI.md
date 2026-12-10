# Ricerche: testimonianze, intitolazioni, pietre d'inciampo, Atlante

File di dati raccolti per essere integrati nel sito. Non sono usati da nessuna pagina
né da `tools/genera.cjs`. Ricerca svolta nel dicembre 2026.

Regola seguita: ogni voce viene da una pagina o da un PDF letto davvero (URL indicato).
`"tipo": "citazione"` significa testo copiato parola per parola e ricontrollato in automatico
sul testo scaricato. `"tipo": "parafrasi"` significa riassunto mio della fonte: va riletto prima di citarlo.
Il campo `nota` segnala dubbi e contraddizioni.

## testimonianze.json

18 voci, nel formato concordato (`slug`, `chi`, `citazione`, `tipo`, `contesto`, `fonte`, `url`, più `nota` quando serve).

| slug | voci | tipo |
|---|---|---|
| strage-pian-dalbero | Vincenzo Tani (Regione Toscana), Assunta Billi (Toscana Novecento), Giuseppina Cavicchi | 2 citazioni, 1 parafrasi |
| strage-san-pancrazio | Romano Moretti, «Maria Assunta B.», Enzo Panzieri | 2 citazioni, 1 parafrasi |
| strage-cavriglia | Marisa Guerrini, Emilio Polverini (frase della nonna), Aldo Dini, Giampaolo Camici | 3 citazioni, 1 parafrasi |
| strage-san-giustino-ponte-orenaccio | Ferdinando Griselli, Ada Biondi, Pietro Sottani | 1 citazione, 2 parafrasi |
| strage-loro-ciuffenna-luglio-1944 | Alda Tassi, Rodolfo Chiosi (dall'Atlante) | 2 parafrasi |
| strage-bucine-luglio-1944 | Ernesto Poggi (dall'Atlante; **contraddittoria**, vedi nota) | 1 parafrasi |
| strage-villa-il-focardo | Lorenza Mazzetti, Seba Mazzetti | 2 citazioni |
| strage-le-matole | — | nessuna trovata |

Note importanti:
- **Le Màtole**: nessuna testimonianza trovata. Aldo Dini, indicato come pista, secondo La Nazione è
  sopravvissuto alla strage del 4 luglio (Castelnuovo/Meleto): per questo è stato messo sotto `strage-cavriglia`.
- **Bucine, luglio 1944**: trovata solo la menzione di un «sopravvissuto» Ernesto Poggi nell'Atlante,
  che però lo elenca anche tra le vittime. Il volume di A. Ensoli, «Strage impunita, strage dimenticata»,
  che contiene testimonianze, sta su www-next.consiglio.regione.toscana.it, non raggiungibile da qui.
- **Ada Biondi**: la testimone dice «nel 1940», «venti uomini» e «un prete». Il collegamento con San Giustino è mio: va verificato.
- Le pagine della Regione Toscana contengono il refuso «perché;» (punto e virgola dopo le lettere accentate,
  già nell'HTML originale). Per questo le citazioni scelte sono passaggi che non lo contengono.
- **Piste non trovate o non verificabili**: l'articolo del Corriere di Arezzo su Enzo Panzieri; «Marisa Melani»
  (la testimone pubblicata dalla Regione è Marisa Guerrini); le pagine su Mazzetti di dazebaonews.it, luce.lanazione.it
  e diocesinocerasarno.it (le ricerche non le hanno restituite); il libro di F. Boni «Muoio per te» (non online);
  le pubblicazioni del Consiglio regionale (host www-next.consiglio.regione.toscana.it non raggiungibile:
  pub3973, pub3995, pub4099, EdA026, ecc.).
- **Altri testimoni trovati ma non inseriti, perché senza parole loro**: Roberto Pazzagli (Meleto, ValdarnoPost);
  Sergio Martini (Meleto, la sua testimonianza è nel libro di P. Buffa «Io ho visto»; ValdarnoPost);
  Giuseppe Boni, nonno di Filippo Boni (manoscritto, ValdarnoPost/ArezzoNotizie); Tito Balsimelli
  (Pietre della Memoria, sulle impiccagioni del 15 luglio 1944 in piazza Garibaldi a Loro Ciuffenna, episodio
  diverso dall'11–12 luglio).

### Aggiunte di dicembre 2026 (volumi del Consiglio regionale)

Letti per intero i PDF pub3973 (Ensoli, Bucine), pub4099 (Secciani, racconti di vita) e pub3995 (Nassini),
scaricati da www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/. Aggiunte 6 voci: Giulio Vanneschi,
Lina Calzeroni, don Luigi Fabbri, Elena Vanneschi (Bucine); Mario Bonaccini (Le Màtole); Nello Brogi (San Giustino).
- **Ernesto Poggi** non è un testimone: secondo il riassunto dell'inchiesta britannica nel volume di Ensoli (pp. 27-28)
  sopravvisse all'uccisione dei compagni a Capannole l'8 luglio, il 9 fu costretto a fare da guida ai tedeschi
  e fu ucciso a Ristolli. Le due notizie dell'Atlante sono quindi coerenti; la voce resta esclusa.
- In pub3995 c'è il racconto di Iva Neri di Ambra (padre ucciso il 7 luglio 1944), citato da S. Cerri Vestri,
  «1944: il fronte in Valdambra»: non inserito perché il collegamento con l'episodio va verificato.

- **Ricerche senza esito (dicembre 2026)**: il volume EdA026 del Consiglio regionale non è più online
  (www-next rimanda alla home di www-new, gli altri indirizzi danno 404). Le pagine episodio dell'Atlante
  non rispondono da questo ambiente. Per Le Màtole, Loro Ciuffenna e il Focardo non sono emerse nuove
  testimonianze con parole dei testimoni: l'articolo della Nazione del 28 luglio 2026 sul Focardo non ne contiene.

- **Cavriglia, da pub4099** (dicembre 2026): aggiunti il racconto di Filippo Secciani sul nonno Elio, scampato
  il 4 luglio presso la miniera di Pian di Colle (pp. 45-48), e la deposizione di don Ermanno Grifoni, priore di
  Montegonzi, citata da Rossella Valentini, «La guerra di Cosimo» (pp. 174-175). Dallo stesso racconto: Cosimo
  Sabbìa aveva 20 anni ed era un carrettiere di Catania, secondo l'atto di morte del 1951 (pp. 175-176). L'albo
  diceva «oltre 55» ed è stato corretto. Il maggiore Seiler nominato da Grifoni non è stato confrontato con altre fonti.

- **Partigiani di Meleto**: date di Loris Panichi e Pasquale Navarrini prese dalle tombe nel cimitero di Meleto
  (Pietre della Memoria, già in pietre-memoria.json). Manca ancora il luogo della morte.
  Pista non verificata (dicembre 2026): una ricerca web indica entrambi nell'elenco dei caduti dell'87° reggimento
  fanteria «Friuli» (combattentiliberazione.it) e nella lista del cimitero di Zattaglia, valle del Senio
  (digilander.libero.it/mlodi/caduti_lista.htm). I riassunti danno date diverse dalle tombe (Navarrini 23 aprile 1945,
  Panichi 20 marzo 1945). Le due pagine non sono raggiungibili da questo ambiente. Per Panichi l'utente ha letto l'elenco del «Friuli»: «Panichi Loris Fante (Cavriglia AR 9/3/25 – 10/4/45) riposa a Cavriglia AR», usato nel sito. Per Navarrini lo stesso elenco: «Navarrini Pasquale Granatiere (Cavriglia AR 10/5/24 – 23/4/45) Riposa a Cavriglia», data di morte diversa dalla tomba (26.3.1945): riportate entrambe. Lista di Zattaglia letta dall'utente: Panichi «fante», valle del Senio (usato come luogo della morte); Navarrini «gran.», quota 106. Da verificare ancora la data di Zattaglia (rimossa, copia su web.archive.org del 27.4.2016).
- **Pista da verificare, Podere Chiusi (Castelfranco Piandiscò, 24 luglio 1944)**: nelle interviste «Donne e guerra»
  (Toscana Novecento) Rina Trambusti (1932) ricorda un rifugio verso Faella, un ragazzo di vent'anni ucciso in uno
  stalletto e Bianca Pampaloni «seviziata» da un tedesco. L'albo indica Bernardoni Brunetto (33 anni) e Bianca
  Pampaloni uccisa. Non inserito: i dettagli non coincidono.

## atlante-note.json

Undici episodi dell'Atlante delle stragi naziste e fasciste:
- **Quattro schede PDF lette per intero**, con testimonianze e fonti archivistiche copiate parola per parola:
  San Pancrazio (Bucine, 29.06.1944), Pian d'Albero, Troghi/Villa Focardo e Reggello (29.07.1944).
- **Sette pagine di episodio**, `?page_id=38&id_strage=…`: Cavriglia 04.07.1944, Le Matole, San Giustino 03-04.07,
  Orenaccio, Loro Ciuffenna 11-12.07, Bucine 07-11.07, Capannole. Qui il link al PDF dava 404, quindi le pagine
  sono state lette tramite uno strumento di lettura web che restituisce solo brevi frammenti letterali.
  Fonti e bibliografia di questi episodi sono dunque **parafrasi**, segnate nel campo `letto`: vanno ricontrollate sul sito.
- L'indice del sito (`?page_id=338`) elenca molti altri episodi della valle (Montevarchi, Terranuova, Reggello,
  Castelfranco, Laterina, Pergine, ecc.) che non ho letto.

## pietre.json

- Trovate solo **3 pietre d'inciampo**, a Figline e Incisa Valdarno, località Brollo, via Brollo 1, posate il 27/01/2022:
  famiglia Goldfrucht Melauri (Margherita, Paolo, Lea). Fonte: Wikipedia, «Pietre d'inciampo in Toscana», che cita
  la pagina del Comune. Le iscrizioni sono copiate e verificate sul testo della pagina.
- Per gli altri dieci Comuni non ho trovato pietre. Non è una prova che non ce ne siano: i siti dei Comuni
  e la mappa del Sole 24 Ore non erano raggiungibili.

## intitolazioni-osm.json

**Non completato.** overpass-api.de non è raggiungibile da questo ambiente (connessione chiusa o HTTP 503).
Il file contiene la query Overpass già pronta, filtrata sui 368 cognomi delle persone del sito, e il comando
per lanciarla. Contiene inoltre due dediche confermate da fonti lette, ma senza dati OSM: una via di Rignano
intitolata alla famiglia Einstein (scheda dell'Atlante, nome della via non indicato) e il Parco della
Rimembranza di Pratovalle intitolato a don Dante Ricci (Pietre della Memoria). La lista `corrispondenze` è vuota:
nessuna corrispondenza è stata inventata.

### S. Cerri Vestri, «1944: il fronte in Valdambra» (pub3981)

Il volume del 2011 è scaricabile: www.consiglio.regione.toscana.it/upload/eda/pubblicazioni/pub3981.pdf (550 pagine,
44 interviste). Dello stesso autore ci sono anche pub4005 («Come eravamo. Interviste in Valdambra», 2013) e
pub4039 («Donne in Valdambra»). Inseriti: Enzo Panzieri (San Pancrazio, p. 47), che sostituisce la parafrasi da
La Nazione, e Ruggero Sbardellati (le tre donne uccise vicino a Greti il 9 luglio 1944, pp. 540-541).
Poi aggiunte in guerra.html: la scheda «Ambra, 2 giugno 1944» (Milena Del Cucina pp. 109-114, Natale Gagliaghi pp. 115-130)
e Pignano/Montebenichi, 19 febbraio 1946, nella scheda «Bombe e mine» (pp. 529-534).
Aggiunta anche Iva Neri (Pietraviva, 7 luglio 1944, pp. 485-491) in testimonianze.json. Per San Pancrazio usate anche le interviste di Goffredo Cinelli (pp. 29-39), Franca Nannini (pp. 51-58), Silvana Casciotti (pp. 77-86). Letta Aldo Pinzuti (pp. 59-76), non usata. Usate anche Arnaldo Valenti (pp. 89-93) e Gabriella Panzieri (pp. 95-97). Panzieri racconta pure la morte dello zio Pietro Brocci, trascinato da un camion tedesco presso Ociano in luglio (pp. 99-101). Pietro Brocci è sui monumenti di San Pancrazio (il Giardino delle rose gli dà il 29 giugno), non nell'elenco dell'Atlante: la differenza è segnalata nelle divergenze della pagina. Lette e usate anche le interviste di Marietta e Armido Fantini (Campitello, pp. 231-242), Franco Tarchi (Caposelvi, pp. 243-248), Santina Martinelli (San Leolino, pp. 249-260), Enzo Tinacci e Anna Cellai (Poggio al Fattore, pp. 305-326). La lapide di Campitello coincide con i cinque presi alla galleria di Poggiano secondo il rapporto SIB (Ensoli, p. 37): i Dell'Amico sono già nell'albo. Aggiunta in guerra.html la scheda «Tugliano, 4 luglio 1944» da Siro Aldinucci (pp. 150-156) e Annina Baldi (pp. 161-166). Usata anche l'intervista a Enzo Canestri (San Leolino, pp. 299-302). Cioli/Toniaccini (Rapale) e Mugnai: nessuna uccisione nuova. Il libro è letto tutto.

Ensoli pub3973, deposizioni SIB 1945: usate Speranza Dell'Amico (pp. 72-73), Maria Poggi (pp. 88-89, con Isolina pp. 90-91), Zelinda Gambini (pp. 93-94, con Pontenani pp. 97-98 e Gino Genti p. 100), Giovanni Benucci (pp. 50-52, con Santi Savelli pp. 53-55), Assunta Isidori (pp. 59-61, con Giuseppe Isidori pp. 62-63), don Vincenzo Ughi (pp. 83-87). Chiarito il caso Poggi. Capannole: secondo Pontenani 8 luglio, l'albo dice 11. Pietro Romanelli secondo Isidori e il rapporto (p. 36) morì il 9 luglio, l'albo dice 7. Lette anche Anna Romanelli, Anna Ceccherini (usata), Carlo Romanelli, Torrini, Armida Fantini, Gori, Marini, Giovanni Arrigucci (usato), Ciatti, Agnolucci, Anna Bernini (usata: testimone dell'uccisione di Poggi a Ristolli). Lette anche Marisa e Rosa Martinelli, Dino Monni, Gina Monni (usata), Dario Spaghetti (usato). Amerigo Borghi (usato: ebreo costretto a fare da interprete; rapporto pp. 28-30 sul tenente Hartens). Lette anche Maria e Teresa Spaghetti (Teresa usata), Biagioni, Grazzini, Cioncolini, Ariano e Giustina Savelli, Anita e Giustino Benucci, Angiolo e Gino Nocentini, Picchioni, Angiolo Ermini, Sampieri, Del Cucina e i parroci Bartolucci, Donnini, Granelli (sepolture; Capannole 8 luglio). Deposizioni SIB tutte lette. Le deposizioni minori riguardano soprattutto oggetti consegnati come prove per identificare l'unità (divisione Hermann Göring).

## Fonti in fondo alla pagina

`tools/fonti.cjs` (lo chiama `og.cjs` alla fine della build) prende ogni `<p class="src">Fonte/Fonti: …</p>` e lo sostituisce con un rimando «Fonte [n]». Il testo va in un elenco numerato in colonne prima della fine della pagina. La stessa fonte ripetuta prende lo stesso numero. È idempotente: nelle pagine scritte a mano si continua a scrivere il `<p class="src">` normale dentro la scheda e lo script lo sposta. Le fonti dentro i blocchi `<!--pre-->` (riscritti da `site.js`) e i crediti delle foto restano dove sono.

## Giuseppe Franci (Bucine 1916 – San Giovanni Valdarno 1986)
Scheda biografica segnalata all'utente da un lettore (dicembre 2026), con lo stile delle schede della banca dati AICVAS/INSMLI «Antifascisti e combattenti volontari in Spagna». Inserito nell'elenco dei volontari di Spagna. Da confrontare con la scheda online appena il sito antifascistispagna.it è raggiungibile (da qui non si risolve).

## S. Cerri Vestri, «Donne in Valdambra» (pub4039) e «Come eravamo» (pub4005)
Letti i passi sulla guerra (dicembre 2026). Da pub4039: Vittoria Serafini (già inserita), Maria Mecatti (pp. 186, 194-196: fucilazione di Ambra, San Pancrazio, sfollamento; il cugino Azelio Mecatti, Albo IMI 11621, aggiunto a Bucine fra i nati fuori dalla valle), Lorena Cortesi (pp. 279-280). Non usati: la violenza su «Catera» a Rapolano/Cornia (p. 226, racconto di seconda mano, fuori dalla valle).
Da pub4005: Modesta Rossi (già inserita, dal racconto di Elide Rossi); Fortunato Caldelli (pp. 163, 170-174: prigionieri alleati, quadrimotore caduto a Sogna non identificato, attestato Alexander) aggiunto nella scheda di Laterina. Non usato: il padre di un intervistato che il 29 giugno 1944 forò al ponte del Bichi e non arrivò a San Pancrazio (p. 54 circa).
Pista aperta: l'elenco dei caduti del Gruppo «Friuli» su combattentiliberazione.it risponde 403 agli strumenti automatici.

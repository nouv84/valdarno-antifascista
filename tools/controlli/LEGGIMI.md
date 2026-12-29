# Controlli del sito

Si lanciano dalla cartella principale del repository, dopo `node tools/genera.cjs && node tools/prerender.cjs && node tools/og.cjs`.

- `node tools/controlli/errori.cjs`: apre ogni pagina in Chromium e riporta gli errori JavaScript. Deve stampare «errori: nessuno».
- `node tools/controlli/telefono.cjs`: apre ogni pagina con lo schermo di un telefono e segnala gli elementi che escono a destra. Deve stampare 0.
- `python3 -I tools/controlli/seo.py`: titoli, descrizioni, canonical, immagini di anteprima, h1, testi alternativi, JSON-LD, sitemap, link interni e ancore.
- `node tools/controlli/dati.cjs`: confronta i numeri scritti a mano (popolazione e industria 1927 in ventennio-lavoro.html, voto del 1946 in dopo-ricostruzione.html, totali del 1944 nel testo) con `tools/censimenti.json` e i dati di site.js. Deve stampare «dati: nessuna differenza».
- `python3 -I tools/controlli/testo.py pagina.html`: estrae il testo leggibile di una pagina, per rileggerlo o passarlo a un controllo di stile.

Le trascrizioni di lapidi e documenti restano come sono, anche con virgolette diritte, maiuscole o errori dell'originale.

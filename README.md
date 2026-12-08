# Valdarno antifascista

Sito di memoria storica sull'antifascismo e la Resistenza nel Valdarno superiore, 1919–1946.
Online su https://nouv84.github.io/valdarno-antifascista/

## Dopo aver modificato i dati in `site.js`

Gli elenchi (nomi, episodi, cronologia, schede delle stragi, tabelle) sono scritti anche
dentro le pagine HTML, così i motori di ricerca li leggono senza eseguire JavaScript.
Dopo ogni modifica ai dati in `site.js`, rigenerali:

    node tools/prerender.cjs

Richiede Node.js e Playwright con Chromium. Il contenuto pre-generato sta tra
`<!--pre-->` e `<!--/pre-->`: non modificarlo a mano, viene riscritto ogni volta.

## Altri file

- `sitemap.xml`: elenco delle pagine per Google e Bing. Aggiungi qui ogni pagina nuova
  e aggiorna `lastmod`.
- `og-image.png`: immagine di anteprima quando si condivide un link (1200×630).
- `fonts/`: i caratteri Archivo e Source Serif 4 (licenza SIL OFL), ospitati sul sito.

Testi in licenza CC BY-SA 4.0.

# Valdarno antifascista

Sito di memoria storica sull'antifascismo e la Resistenza nel Valdarno superiore, 1919–1946.
Online su https://valdarnoantifascista.it/

Archiviato su Zenodo: [doi:10.5281/zenodo.25636256](https://doi.org/10.5281/zenodo.25636256) (DOI generale, porta sempre all'ultima versione). Ogni release di GitHub diventa una nuova versione su Zenodo; la scheda del deposito è in `.zenodo.json`. Il 1° di ogni mese `.github/workflows/release-mensile.yml` crea da solo la release, se il sito è cambiato.

## Dopo aver modificato i dati in `site.js`

    node tools/genera.cjs
    node tools/prerender.cjs
    node tools/og.cjs

Il primo comando rigenera le pagine costruite dai dati: le stragi (`strage-*.html`),
i Comuni (`comune-*.html`, `comuni.html`), le formazioni partigiane (`formazione-*.html`)
e `persone.html`, poi aggiorna `sitemap.xml` e l'indice di ricerca `search-index.js`.
Queste pagine iniziano con `<!-- generata da tools/genera.cjs -->`: non modificarle a mano.
Quali stragi, Comuni e frazioni considerare si decide in cima a `tools/genera.cjs`.

Gli elenchi (nomi, episodi, cronologia, schede delle stragi, tabelle) sono scritti anche
dentro le pagine HTML, così i motori di ricerca li leggono senza eseguire JavaScript.
Il secondo comando li rigenera. Richiede Node.js e Playwright con Chromium. Il contenuto pre-generato sta tra
`<!--pre-->` e `<!--/pre-->`: non modificarlo a mano, viene riscritto ogni volta.

## Fotografie

Le foto delle pagine generate si elencano in `img/foto.json`, per pagina:

    {
      "strage-cavriglia": [
        {"file": "castelnuovo-monumento.jpg", "w": 1200, "h": 800,
         "alt": "Il monumento alla strage del 4 luglio 1944 a Castelnuovo dei Sabbioni",
         "autore": "Nome dell'autore", "licenza": "CC BY-SA 4.0",
         "licurl": "https://creativecommons.org/licenses/by-sa/4.0/",
         "pagina": "https://commons.wikimedia.org/wiki/File:..."}
      ],
      "comune-bucine": [ ... ]
    }

Metti il file in `img/` (largo circa 1200 pixel), aggiungi la voce e lancia `node tools/genera.cjs`.
Usa solo foto tue o con licenza libera, indicando sempre autore e licenza.

## Mappe

Le mappe interattive (`mappa.js`, con Leaflet in `vendor/leaflet/`) mostrano i luoghi su
OpenStreetMap. Si caricano solo quando il visitatore clicca «Mostra la mappa».

## Altri file

- `sitemap.xml`: elenco delle pagine per Google e Bing. Aggiungi qui ogni pagina nuova
  e aggiorna `lastmod`.
- `og/`: un'immagine di anteprima per ogni pagina (1200×630), usata quando si condivide un link. La crea `tools/og.cjs`.
- `404.html`: la pagina «non trovata», generata da `tools/genera.cjs`.
- `fonts/`: i caratteri Archivo e Source Serif 4 (licenza SIL OFL), ospitati sul sito.

Testi in licenza CC BY-SA 4.0.

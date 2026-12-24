/* Valdarno antifascista: copia delle pagine già aperte, per leggerle anche senza rete.
   Pagine: prima la rete, poi la copia. File (css, js, font, immagini): la copia, aggiornata in sottofondo.
   Niente dati personali: si conservano solo i file del sito. */
const V = 'va-1', PAG = V + '-pagine', FILE = V + '-file', MAX_PAG = 150, MAX_FILE = 400;
const BASE = ['/', '/index.html', '/luoghi.html', '/comuni.html', '/logo.svg', '/fonts/fonts.css',
  '/fonts/archivo-normal-latin.woff2', '/fonts/sourceserif4-italic-latin.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAG).then(c => c.addAll(BASE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => !n.startsWith(V + '-')).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
const pota = async (nome, max) => { const c = await caches.open(nome), k = await c.keys(); for (let i = 0; i < k.length - max; i++) await c.delete(k[i]); };
const senzaRete = async () => {
  const c = await caches.open(PAG), k = (await c.keys()).map(r => new URL(r.url).pathname).filter(p => p.endsWith('.html') && p !== '/index.html');
  const nome = p => decodeURIComponent(p.slice(1, -5)).replace(/^comune-/, 'Comune: ').replace(/^strage-/, 'Strage: ').replace(/^en-/, 'English: ').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()).replace(/: (.)/, (m, c) => ': ' + c.toUpperCase());
  const li = [...new Set(k)].sort().map(p => `<li><a href="${p}">${nome(p).replace(/[<&]/g, '')}</a></li>`).join('');
  return new Response(`<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Senza rete · Valdarno antifascista</title><style>body{font:17px/1.5 Georgia,serif;max-width:40em;margin:2em auto;padding:0 1em;background:#f6f5f2;color:#1d1c1a}a{color:inherit}h1{font:700 26px system-ui,sans-serif}</style></head><body><h1>Sei senza rete</h1><p>Questa pagina non è ancora stata aperta su questo dispositivo, quindi non c'è una copia da mostrare. Puoi leggere quelle che hai già visitato:</p><ul><li><a href="/">Pagina iniziale</a></li>${li}</ul><p>Quando torna la rete, ricarica la pagina.</p></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const net = await Promise.race([fetch(r), new Promise((_, no) => setTimeout(() => no(new Error('lenta')), 6000))]);
        if (net.ok) { const c = await caches.open(PAG); await c.put(u.pathname === '/' ? '/' : u.pathname, net.clone()); e.waitUntil(pota(PAG, MAX_PAG)); }
        return net;
      } catch (_) {
        return (await caches.match(u.pathname === '/' ? '/' : u.pathname, { cacheName: PAG })) || senzaRete();
      }
    })());
    return;
  }
  // indici della ricerca: cambiano a ogni aggiornamento e non hanno versione nel nome, quindi prima la rete
  if (/^\/(search-index|cognomi|menzioni)\.js$/.test(u.pathname)) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(FILE).then(c => c.put(r, k)); } return res; }).catch(() => caches.match(r, { cacheName: FILE })));
    return;
  }
  if (/\.(css|js|woff2|svg|png|jpe?g|webp|avif|json|csv)$/.test(u.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(FILE), old = await c.match(r);
      const net = fetch(r).then(res => { if (res.ok) { c.put(r, res.clone()); e.waitUntil(pota(FILE, MAX_FILE)); } return res; }).catch(() => old);
      return old || net;
    })());
  }
});

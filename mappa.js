/* Mappe OpenStreetMap su richiesta.
   Ogni <div class="omap" data-pts='[[lat,lon,"nome","link"],...]'> mostra un pulsante:
   le tessere della mappa arrivano dai server di OpenStreetMap solo dopo il clic,
   così chi visita il sito non viene collegato a servizi esterni senza saperlo. */
(() => {
  const boxes = document.querySelectorAll('.omap');
  if (!boxes.length) return;
  let loading = null;
  const load = () => loading || (loading = new Promise((ok, ko) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = 'vendor/leaflet/leaflet.js'; js.onload = ok; js.onerror = ko;
    document.head.appendChild(js);
  }));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  boxes.forEach(box => {
    const pts = JSON.parse(box.dataset.pts || '[]');
    if (!pts.length) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn';
    b.textContent = 'Mostra la mappa';
    const p = document.createElement('p');
    p.className = 'src';
    p.textContent = 'La mappa viene caricata da OpenStreetMap solo se la apri.';
    box.append(b, p);
    b.addEventListener('click', async () => {
      b.disabled = true; b.textContent = 'Carico la mappa…';
      try { await load(); } catch (e) { b.textContent = 'Mappa non disponibile'; return; }
      box.innerHTML = '';
      box.classList.add('on');
      const m = L.map(box, { scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(m);
      const g = L.featureGroup(pts.map(([la, lo, n, href]) =>
        L.circleMarker([la, lo], { radius: 8, color: '#fff', weight: 2, fillColor: '#b3241c', fillOpacity: .9 })
          .bindPopup(href ? `<a href="${esc(href)}">${esc(n)}</a>` : esc(n))
          .bindTooltip(esc(n))
      )).addTo(m);
      if (pts.length === 1) m.setView([pts[0][0], pts[0][1]], 13);
      else m.fitBounds(g.getBounds().pad(0.2));
    });
  });
})();

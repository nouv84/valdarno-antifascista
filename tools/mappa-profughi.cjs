// Cartina dei profughi e degli sfollati nell'autunno 1944, inserita in dopo-ricostruzione.html
// fra i segnaposto <!--mappa-profughi--> e <!--/mappa-profughi-->.
// Dati: prospetto del commissario provinciale alleato di Arezzo, 1° settembre 1944 (profughi);
// per Reggello e Incisa le relazioni comunali dell'autunno 1944 (sfollati), vedi le pagine dei Comuni.
const fs = require('fs'), path = require('path');
module.exports = function (ROOT) {
  const f = path.join(ROOT, 'dopo-ricostruzione.html'); let h = fs.readFileSync(f, 'utf8');
  if (!h.includes('<!--mappa-profughi-->')) return;
  // [nome, lat, lon, numero, tipo (a = tabella alleata, c = dato comunale), posizione etichetta]
  const P = [['Bucine', 43.477, 11.615, 200, 'a', 'l'], ['Castelfranco', 43.623, 11.558, 50, 'a', 'r'], ['Cavriglia', 43.52, 11.488, 800, 'a', 'l'],
    ['Laterina', 43.508, 11.712, 250, 'a', 't'], ['Loro Ciuffenna', 43.593, 11.63, 500, 'a', 'r'], ['Montevarchi', 43.524, 11.57, 1000, 'a', 'b'],
    ['Pergine', 43.475, 11.684, 200, 'a', 'r'], ['Pian di Scò', 43.643, 11.546, 500, 'a', 'r'], ['San Giovanni', 43.565, 11.53, 2000, 'a', 'l'],
    ['Terranuova', 43.55, 11.585, 350, 'a', 'r'], ['Reggello', 43.683, 11.53, 2534, 'c', 'r'], ['Incisa', 43.655, 11.45, 1372, 'c', 'l']];
  const ARNO = [[43.735, 11.44], [43.70, 11.45], [43.655, 11.452], [43.62, 11.47], [43.59, 11.505], [43.565, 11.53], [43.53, 11.56], [43.505, 11.60], [43.50, 11.65], [43.508, 11.70], [43.50, 11.74]];
  const K = 1500, c = Math.cos(43.6 * Math.PI / 180), X = lon => Math.round((lon - 11.40) * K * c + 70), Y = lat => Math.round((43.75 - lat) * K + 20);
  const R = n => Math.sqrt(n) * 0.75, fmt = n => n >= 10000 ? n.toLocaleString('it-IT') : String(n);
  const W = X(11.76) + 70, H = Y(43.45);
  let s = `<figure class="mappa-prof"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="mp-t mp-d"><title id="mp-t">Profughi e sfollati nei Comuni del Valdarno, autunno 1944</title><desc id="mp-d">Cerchi proporzionali al numero di profughi o sfollati: ${P.map(p => `${p[0]} ${p[3]}`).join(', ')}.</desc>`;
  s += `<polyline points="${ARNO.map(([la, lo]) => X(lo) + ',' + Y(la)).join(' ')}" fill="none" class="mp-arno" stroke-width="3" stroke-linejoin="round"/><text x="${X(11.462) + 6}" y="${Y(43.70)}" class="mp-fiume">Arno</text>`;
  for (const [n, la, lo, v, t, pos] of [...P].sort((a, b) => b[3] - a[3])) {
    const x = X(lo), y = Y(la), r = R(v);
    s += `<g><title>${n}: ${v} ${t === 'a' ? 'profughi (1° settembre 1944)' : 'sfollati (autunno 1944)'}</title><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" class="${t === 'a' ? 'mp-a' : 'mp-c'}"/></g>`;
  }
  for (const [n, la, lo, v, t, pos] of P) {
    const x = X(lo), y = Y(la), r = R(v);
    const [tx, ty, an] = pos === 'l' ? [x - r - 5, y + 4, 'end'] : pos === 'b' ? [x, y + r + 14, 'middle'] : pos === 't' ? [x, y - r - 6, 'middle'] : [x + r + 5, y + 4, 'start'];
    s += `<text x="${tx}" y="${ty}" text-anchor="${an}" class="mp-l">${n} <tspan class="mp-n">${fmt(v)}</tspan></text>`;
  }
  s += `</svg><figcaption class="cap"><svg class="mp-k" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" class="mp-a"/></svg> profughi il 1° settembre 1944, dal prospetto alleato qui sopra. <svg class="mp-k" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" class="mp-c" stroke-dasharray="3 2"/></svg> sfollati nelle relazioni comunali dell'autunno 1944 (Reggello e Incisa, provincia di Firenze), contati in modo diverso. L'area dei cerchi è proporzionale al numero. Per Figline e Rignano non abbiamo trovato cifre. Il corso dell'Arno è schematico.</figcaption></figure>`;
  h = h.replace(/<!--mappa-profughi-->[\s\S]*?<!--\/mappa-profughi-->/, `<!--mappa-profughi-->${s}<!--/mappa-profughi-->`);
  fs.writeFileSync(f, h);
};

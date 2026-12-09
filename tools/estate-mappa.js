/* Mappa animata dell'estate 1944 (pagina estate-1944.html). I dati sono in window.ESTATE:
   t: 's' strage, 'l' liberazione, 'e' altro fatto; d: giorni dal 1° giugno 1944. Nessun servizio esterno. */
(() => {
  const svg = document.getElementById('emap'); if (!svg) return;
  const E = window.ESTATE || [];
  const L0 = 11.36, L1 = 11.78, A0 = 43.40, A1 = 43.74, W = 540, H = 600;
  const P = (lon, lat) => [((lon - L0) / (L1 - L0) * W), ((A1 - lat) / (A1 - A0) * H)];
  const line = pts => pts.map((p, i) => (i ? 'L' : 'M') + P(p[0], p[1]).map(v => v.toFixed(1)).join(' ')).join(' ');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arno = [[11.76, 43.50], [11.72, 43.51], [11.66, 43.50], [11.60, 43.515], [11.57, 43.53], [11.53, 43.565], [11.50, 43.595], [11.47, 43.62], [11.45, 43.66], [11.45, 43.70], [11.42, 43.73], [11.39, 43.745]];
  const prato = [[11.53, 43.735], [11.60, 43.70], [11.65, 43.66], [11.70, 43.62], [11.75, 43.58]];
  const chianti = [[11.37, 43.66], [11.41, 43.59], [11.45, 43.52], [11.50, 43.45], [11.54, 43.41]];
  const MESI = ['giugno', 'luglio', 'agosto', 'settembre'];
  const data = d => { const t = new Date(Date.UTC(1944, 5, 1 + d)); return `${t.getUTCDate()} ${MESI[t.getUTCMonth() - 5]} 1944`; };
  let s = `<rect width="${W}" height="${H}" class="em-bg"/>
<path d="${line(prato)}" class="em-mont" stroke-width="44"/><path d="${line(chianti)}" class="em-mont" stroke-width="40"/>
<path d="${line(arno)}" class="em-arno"/>
<text x="${P(11.63, 43.695)[0]}" y="${P(11.63, 43.695)[1]}" class="em-lab" transform="rotate(-38 ${P(11.63, 43.695).join(' ')})">PRATOMAGNO</text>
<text x="${P(11.435, 43.425)[0]}" y="${P(11.435, 43.425)[1]}" class="em-lab" transform="rotate(-62 ${P(11.435, 43.425).join(' ')})">MONTI DEL CHIANTI</text>
<text x="${P(11.395, 43.735)[0] - 6}" y="22" class="em-dir" text-anchor="end">↖ Firenze</text>
<text x="${W - 10}" y="${P(11.76, 43.47)[1]}" class="em-dir" text-anchor="end">Arezzo ↘</text>` +
    [['Rignano', 11.45, 43.72], ['Incisa', 11.45, 43.66], ['Figline', 11.47, 43.62], ['Reggello', 11.53, 43.68], ['Pian di Scò', 11.55, 43.64], ['S. Giovanni V.', 11.53, 43.565], ['Terranuova B.', 11.59, 43.55], ['Loro Ciuffenna', 11.63, 43.59], ['Montevarchi', 11.57, 43.525], ['Cavriglia', 11.49, 43.52], ['Bucine', 11.61, 43.48], ['Laterina', 11.72, 43.51]]
      .map(([n, lo, la]) => { const [x, y] = P(lo, la); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" class="em-c"/><text x="${(x + 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="em-ct">${n}</text>`; }).join('') + `<g id="eg"></g>`;
  svg.innerHTML = s;
  const g = svg.querySelector('#eg');
  const CEN = ['Bucine', 'Laterina', 'Montevarchi', 'Terranuova Bracciolini', 'San Giovanni Valdarno', 'Cavriglia', 'Figline Valdarno', 'Rignano sull\'Arno', 'Pian di Scò', 'Incisa in Val d\'Arno', 'Reggello', 'Loro Ciuffenna', 'Castelfranco di Sopra'];
  const items = E.filter(e => e.t !== 'e').map(e => {
    const [x, y] = P(e.lon, e.lat);
    const el = document.createElementNS('http://www.w3.org/2000/svg', e.href ? 'a' : 'g');
    if (e.href) el.setAttribute('href', e.href);
    const r = e.t === 's' ? Math.max(6, Math.sqrt(e.n) * 2.2) : 6;
    const left = x > W - 170;
    const corto = e.nome.split(/,| e /)[0];
    // i Comuni liberati hanno già il nome sulla carta: basta il pallino azzurro
    const lab = e.t === 's' ? `${corto} · ${e.n}` : CEN.includes(e.nome) ? '' : corto;
    el.innerHTML = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="${e.t === 's' ? 'em-s' : 'em-l'}"/>${lab ? `<text x="${(e.t === 'l' ? x : left ? x - r - 4 : x + r + 4).toFixed(1)}" y="${(e.t === 'l' ? y - r - 5 : y + 4).toFixed(1)}" class="${e.t === 's' ? 'em-st' : 'em-lt'}${e.t === 's' && e.n < 20 ? ' em-small' : ''}" text-anchor="${e.t === 'l' ? 'middle' : left ? 'end' : 'start'}">${esc(lab)}</text>` : ''}<title>${esc(e.lab)}: ${esc(e.nome)}${e.t === 's' ? `, ${e.n} vittime` : ', liberazione'}</title>`;
    el.style.display = 'none'; g.appendChild(el);
    return [e, el];
  });
  const range = document.getElementById('eday'), out = document.getElementById('edate'), log = document.getElementById('elog'), btn = document.getElementById('eplay');
  const max = +range.max;
  const show = d => {
    out.textContent = data(d);
    items.forEach(([e, el]) => { el.style.display = e.d <= d ? '' : 'none'; el.classList.toggle('em-new', e.d === d || (e.d < d && e.d >= d - 2)); });
    const oggi = E.filter(e => e.d === d);
    log.innerHTML = oggi.length ? `<p class="k">${data(d)}</p><ul>${oggi.map(e => `<li class="${e.t}">${e.t === 's' ? `<b>${e.href ? `<a href="${e.href}">${esc(e.nome)}</a>` : esc(e.nome)}</b>: ${e.n} vittime. ${esc(e.x)}` : e.t === 'l' ? `<b>Liberazione di ${esc(e.nome)}.</b>` : esc(e.x)}</li>`).join('')}</ul>` : `<p class="k">${data(d)}</p><p class="src">${(() => { const v = E.filter(e => e.t === 's' && e.d <= d).reduce((a, e) => a + e.n, 0); const l = E.filter(e => e.t === 'l' && e.d <= d).length; return `Finora: ${v} vittime nelle stragi segnate sulla mappa, ${l} Comuni liberati.`; })()}</p>`;
  };
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; btn.textContent = 'Avvia'; };
  btn.addEventListener('click', () => {
    if (timer) return stop();
    if (+range.value >= max) range.value = 0;
    btn.textContent = 'Pausa';
    const fast = matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer = setInterval(() => { const v = +range.value + 1; if (v > max) return stop(); range.value = v; show(v); }, fast ? 120 : 450);
  });
  range.addEventListener('input', () => { stop(); show(+range.value); });
  show(+range.value);
})();

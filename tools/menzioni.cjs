// «Nel sito se ne parla anche in»: per ogni scheda di persone.html cerca il nome
// nelle altre pagine italiane del sito e aggiunge in fondo alla scheda i link,
// con la frase in cui compare. Scrive anche menzioni.js per la ricerca.
// Si lancia da solo (node tools/menzioni.cjs) o alla fine di tools/og.cjs.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

module.exports = function menzioni() {
  const P = path.join(ROOT, 'persone.html');
  let src = fs.readFileSync(P, 'utf8').replace(/<!--men-->[\s\S]*?<!--\/men-->/g, '');
  const dec = s => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'");

  // le schede: <li id="..."><b>Cognome Nome</b>
  const people = [...src.matchAll(/<li id="([a-z0-9-]+)"><b>([^<]+)<\/b>/g)].map(m => ({ id: m[1], n: dec(m[2]) }))
    .filter(p => !/ e |^Sette |\d/.test(p.n) && p.n.split(' ').length >= 2);
  // forme del nome: «Cognome Nome» e «Nome Cognome», con cognomi di una o due parole
  const forme = n => { n = n.replace(/\s*[«(][^»)]*[»)]/g, '').trim(); const w = n.split(' '), f = new Set([n]); for (let k = 1; k < w.length; k++) f.add([...w.slice(k), ...w.slice(0, k)].join(' ')); return [...f].map(norm); };

  // le pagine italiane, solo il contenuto principale
  const skip = new Set(['persone.html', 'cognomi.html', '404.html', 'privacy.html', 'aggiornamenti.html']);
  const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('en') && !skip.has(f)).sort().map(f => {
    const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const main = (h.match(/<main[\s\S]*?<\/main>/) || [''])[0];
    const h1 = dec(((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, f])[1]).replace(/<[^>]+>/g, '')).trim();
    const txt = dec(main.replace(/<(script|style|nav)[\s\S]*?<\/\1>/g, ' ').replace(/<br\s*\/?>|<\/(p|li|h\d|td|th|tr|div|section|figcaption|blockquote)>/g, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ');
    return { f, h1, txt, n: norm(txt) };
  });

  // la frase intorno al punto trovato
  const frase = (txt, i, len) => {
    let a = i, b = i + len;
    const fine = k => /[!?\n]/.test(txt[k]) || (txt[k] === '.' && !/(^|[\s(])[A-Z]$/.test(txt.slice(Math.max(0, k - 2), k)));
    while (a > 0 && !fine(a - 1) && i - a < 220) a--;
    while (b < txt.length && !fine(b) && b - i < 260) b++;
    let s = txt.slice(a, b + 1).replace(/\s+/g, ' ').replace(/ ([,.;:])/g, '$1').trim();
    if (s.length > 240) { const c = Math.max(0, i - a - 90); s = (c ? '…' : '') + s.slice(c, c + 230).trim() + '…'; }
    return s;
  };

  const IDX = {};
  let tot = 0;
  for (const p of people) {
    const fs_ = forme(p.n), hits = [];
    for (const pg of pages) {
      let best = -1, len = 0;
      for (const f of fs_) {
        const re = new RegExp('(^|[^a-z0-9])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z0-9])');
        const m = re.exec(pg.n);
        if (m && (best < 0 || m.index < best)) { best = m.index + m[1].length; len = f.length; }
      }
      if (best >= 0) hits.push({ f: pg.f, h1: pg.h1, s: frase(pg.txt, best, len), q: pg.txt.slice(best, best + len) });
    }
    if (!hits.length) continue;
    tot++;
    IDX[p.id] = [p.n, hits.map(h => [h.f, h.h1])];
    const li = hits.map(h => `<li><a href="${esc(h.f)}#:~:text=${encodeURIComponent(h.q)}">${esc(h.h1)}</a>: ${esc(h.s)}</li>`).join('');
    const block = `<!--men--><details class="men"><summary>Nel sito se ne parla anche in ${hits.length === 1 ? 'una pagina' : hits.length + ' pagine'}</summary><ul>${li}</ul></details><!--/men-->`;
    // in fondo alla scheda, prima della chiusura del suo <li>
    const start = src.indexOf(`<li id="${p.id}">`);
    let depth = 0, re = /<(\/?)li\b[^>]*>/g, m; re.lastIndex = start;
    while ((m = re.exec(src))) { depth += m[1] ? -1 : 1; if (!depth) break; }
    if (m) src = src.slice(0, m.index) + block + src.slice(m.index);
  }
  fs.writeFileSync(P, src);
  fs.writeFileSync(path.join(ROOT, 'menzioni.js'), '/* generato da tools/menzioni.cjs */\nwindow.MENZ=' + JSON.stringify(IDX) + ';\n');
  console.log(`menzioni: ${tot} schede su ${people.length} con altre pagine`);
};
if (require.main === module) module.exports();

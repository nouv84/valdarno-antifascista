// Data dell'ultima modifica vera di ogni pagina nella sitemap: oggi se il file è diverso
// dall'ultima versione registrata, altrimenti la data dell'ultimo commit che l'ha toccato.
// Lo lancia og.cjs, per ultimo. Senza la storia di git completa lascia le date che trova.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
module.exports = () => {
  const file = path.join(ROOT, 'sitemap.xml');
  const date = {}, oggi = new Date().toISOString().slice(0, 10);
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true') return;
    let d = '';
    for (const r of git('log', '--format=@%cs', '--name-only', '--', '*.html').split('\n')) {
      if (r[0] === '@') d = r.slice(1); else if (r && !date[r]) date[r] = d;
    }
    for (const r of git('status', '--porcelain', '--', '*.html').split('\n')) if (r) date[r.slice(3)] = oggi;
  } catch (e) { return; }
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/(<loc>https?:\/\/[^/]+\/)([^<]*)(<\/loc><lastmod>)[^<]*/g,
    (m, a, f, b) => date[f || 'index.html'] ? a + f + b + date[f || 'index.html'] : m));
};

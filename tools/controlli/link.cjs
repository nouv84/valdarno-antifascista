// Controlla i collegamenti esterni del sito, con calma: un sito alla volta per host, una richiesta
// ogni 2 secondi, e se un sito risponde 403 o 429 non lo si interroga più per questa volta.
// Sono «rotti» solo i link che rispondono 404 o 410, o il cui dominio non esiste più. Per questi
// cerca una copia su Internet Archive. Non modifica nessun file del sito: scrive solo il resoconto.
// Uso: node tools/controlli/link.cjs [resoconto.md]
const fs = require('fs'), path = require('path'), { execFile } = require('child_process');
const ROOT = path.resolve(__dirname, '../..');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'link-esterni.md');
const SALTA = /^(valdarnoantifascista\.it|www\.google\.com|creativecommons\.org|web\.archive\.org)$/;
const ATTESA = 2000;
const dec = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const dove = new Map();
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
  for (const m of fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/href="(https?:\/\/[^"#]+)/g)) {
    const u = dec(m[1]); if (!dove.has(u)) dove.set(u, new Set()); dove.get(u).add(f);
  }
}
const perHost = new Map();
for (const u of dove.keys()) { let h; try { h = new URL(u).host.toLowerCase(); } catch (_) { continue; } if (SALTA.test(h)) continue; if (!perHost.has(h)) perHost.set(h, []); perHost.get(h).push(u); }
const curl = (args) => new Promise(ok => execFile('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', '-m', '25', '-A', 'valdarnoantifascista-controllo-link', ...args], (e, out) => ok({ code: +out || 0, err: e ? e.code : 0 })));
const pausa = ms => new Promise(r => setTimeout(r, ms));
const esito = {};
async function host(h, list) {
  let fermo = false;
  for (const u of list) {
    if (fermo) { esito[u] = 'non controllato'; continue; }
    let r = await curl(['-I', '-L', u]);
    if ([0, 400, 403, 405, 501].includes(r.code) && r.err !== 6) { await pausa(ATTESA); r = await curl(['-L', '-r', '0-0', u]); }
    if (r.err === 6) esito[u] = 'rotto: il dominio non esiste';
    else if (r.code === 404 || r.code === 410) esito[u] = 'rotto: ' + r.code;
    else if (r.code === 429 || r.code === 403) { esito[u] = 'non verificabile: ' + r.code; fermo = true; }
    else if (r.code >= 200 && r.code < 400) esito[u] = 'ok';
    else esito[u] = 'non verificabile: ' + (r.code || 'nessuna risposta');
    await pausa(ATTESA);
  }
}
async function archivio(u) {
  return new Promise(ok => execFile('curl', ['-s', '-m', '30', 'https://archive.org/wayback/available?url=' + encodeURIComponent(u)], (e, out) => {
    try { const s = JSON.parse(out).archived_snapshots.closest; ok(s && s.available ? s.url.replace(/^http:/, 'https:') : ''); } catch (_) { ok(''); }
  }));
}
(async () => {
  const hosts = [...perHost.entries()];
  let i = 0; const lavora = async () => { while (i < hosts.length) { const [h, l] = hosts[i++]; await host(h, l); } };
  await Promise.all(Array.from({ length: 8 }, lavora));
  const rotti = Object.keys(esito).filter(u => esito[u].startsWith('rotto'));
  const righe = [];
  for (const u of rotti) { const a = await archivio(u); await pausa(1500); righe.push(`- ${u}\n  ${esito[u]}; pagine: ${[...dove.get(u)].sort().join(', ')}\n  ${a ? 'copia su Internet Archive: ' + a : 'nessuna copia su Internet Archive'}`); }
  const conta = k => Object.values(esito).filter(v => v.startsWith(k)).length;
  const nv = {}; for (const [u, v] of Object.entries(esito)) if (!v.startsWith('ok') && !v.startsWith('rotto')) { const h = new URL(u).host; nv[h] = (nv[h] || 0) + 1; }
  const testo = `# Collegamenti esterni, ${new Date().toISOString().slice(0, 10)}\n\n${Object.keys(esito).length} link controllati: ${conta('ok')} funzionano, ${rotti.length} rotti, ${conta('non')} non verificabili.\n\n## Rotti\n\n${righe.join('\n') || 'Nessuno.'}\n\n## Non verificabili (il sito non risponde o non accetta controlli automatici)\n\n${Object.entries(nv).sort((a, b) => b[1] - a[1]).map(([h, n]) => `- ${h}: ${n}`).join('\n') || 'Nessuno.'}\n`;
  fs.writeFileSync(OUT, testo);
  console.log(`link: ${Object.keys(esito).length} controllati, ${rotti.length} rotti, ${conta('non')} non verificabili. Resoconto in ${OUT}`);
})();

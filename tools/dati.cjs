// Legge i dati da site.js eseguendolo con un DOM finto, senza browser.
const fs = require('fs'), path = require('path'), vm = require('vm');
const NAMES = ['stragi','albo','people','episodi','ev','luoghi','LDEST','centri','luoghiS','voto','cpc','spagna','pers','lib',
  'SP','F','C','CAD','J','JT','O','LC','IT','CAL','LIB','G'];
module.exports = function dati() {
  let src = fs.readFileSync(path.join(__dirname, '..', 'site.js'), 'utf8');
  for (const n of NAMES) src = src.replace(new RegExp(`(^|[\\s;{])const ${n}=`, 'm'), `$1const ${n}=__D.${n}=`);
  const stub = () => new Proxy(function () {}, {
    get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'value' || k === 'textContent' || k === 'innerHTML' ? '' :
      k === 'dataset' ? {} : k === 'length' ? 0 : stub(),
    set: () => true, apply: () => stub(),
  });
  const document = new Proxy({}, { get: (t, k) =>
    k === 'getElementById' ? () => stub() : k === 'querySelectorAll' ? () => [] : k === 'querySelector' ? () => null : stub() });
  const ctx = { __D: {}, document, window: {}, localStorage: { getItem: () => null, setItem() {} },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} }, location: { hash: '' },
    MutationObserver: function () { return { observe() {} } }, addEventListener() {}, setTimeout() {}, console };
  vm.runInNewContext(src, ctx);
  return ctx.__D;
};
if (require.main === module) {
  const d = module.exports();
  for (const [k, v] of Object.entries(d)) console.log(k, Array.isArray(v) ? v.length : typeof v, JSON.stringify(Array.isArray(v) ? v[0] : v).slice(0, 160));
}

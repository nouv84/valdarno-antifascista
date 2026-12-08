/* Modulo contatti: invia il messaggio a Web3Forms, che lo inoltra per email ai curatori. */
(() => {
  const f = document.getElementById('cform');
  if (!f) return;
  const stato = f.querySelector('.fstato'), btn = f.querySelector('button[type=submit]');
  const key = f.dataset.key;
  if (!key) {
    stato.textContent = 'Il modulo sarà attivo a breve. Nel frattempo puoi rivolgerti alle sezioni ANPI del Valdarno.';
    btn.disabled = true;
    return;
  }
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (f.botcheck.checked) return;
    const d = Object.fromEntries(new FormData(f));
    btn.disabled = true; stato.className = 'fstato'; stato.textContent = 'Invio in corso…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key, subject: `[Valdarno antifascista] ${d.tipo}`, from_name: 'Valdarno antifascista',
          name: d.name, email: d.email, tipo: d.tipo, pagina: d.pagina || '—', message: d.message, botcheck: ''
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw new Error(j.message || r.status);
      f.reset(); stato.className = 'fstato ok';
      stato.textContent = 'Grazie! Il messaggio è stato inviato. Ti risponderemo appena possibile.';
    } catch (err) {
      stato.className = 'fstato err';
      stato.textContent = 'Il messaggio non è partito. Riprova tra qualche minuto.';
    } finally { btn.disabled = false; }
  });
})();

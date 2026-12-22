{
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const toggle = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
  });

  const ledger = document.getElementById('ledger');
  if (ledger) {
    const why = document.getElementById('why');
    ledger.tBodies[0].addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      for (const r of ledger.tBodies[0].rows) {
        r.classList.toggle('on', r === row);
        r.querySelector('button').setAttribute('aria-pressed', r === row);
      }
      why.textContent = row.dataset.why;
    });
  }
}

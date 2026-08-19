/* ==================================================
   DUULE TOURISM — MAIN
   ================================================== */

(function () {
  /* Inject shared UI icons */
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const name = el.getAttribute('data-icon');
    if (typeof icon === 'function') el.innerHTML = icon(name);
  });

  /* Inject motif illustrations wherever a static .motif[data-motif] exists in markup */
  document.querySelectorAll('.motif[data-motif]').forEach((el) => {
    const key = el.getAttribute('data-motif');
    if (typeof motifSVG === 'function') el.innerHTML = motifSVG(key);
  });

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* Newsletter form (no backend — front-end confirmation only) */
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      if (!input.value.trim() || !input.checkValidity()) {
        input.focus();
        return;
      }
      const originalLabel = btn.textContent;
      btn.textContent = 'Subscribed';
      input.value = '';
      setTimeout(() => { btn.textContent = originalLabel; }, 2600);
    });
  });
})();

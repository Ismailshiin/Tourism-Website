/* ==================================================
   DUULE TOURISM — SCROLL REVEAL ANIMATIONS
   ================================================== */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* Assign stagger index within reveal-group containers */
  function initStagger() {
    document.querySelectorAll('.reveal-group').forEach((group) => {
      [...group.children].forEach((child, i) => {
        child.style.setProperty('--i', i);
        child.classList.add('reveal');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initStagger();
    initReveal();
  });

  // Re-run for content injected later (destinations/experiences/gallery cards)
  window.reInitReveal = function () {
    initStagger();
    initReveal();
  };
})();

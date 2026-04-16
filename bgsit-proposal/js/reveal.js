/* ============================================================
   reveal.js — Intersection Observer scroll-reveal
   Adds .visible to any element with class .reveal when
   it enters the viewport.
   ============================================================ */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          /* Uncomment the line below to re-hide elements on scroll-out: */
          /* observer.unobserve(entry.target); */
        }
      });
    },
    {
      threshold:  0.1,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach(el => observer.observe(el));
})();

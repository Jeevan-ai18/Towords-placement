/* ============================================================
   parallax.js — Scroll-based parallax & navbar effects
   ============================================================ */
(function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  const navbar      = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    /* ── Hero content drifts upward on scroll ── */
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
    }

    /* ── Navbar becomes more opaque once user scrolls ── */
    if (navbar) {
      if (scrollY > 80) {
        navbar.style.background = 'rgba(2, 5, 8, 0.95)';
        navbar.style.boxShadow  = '0 4px 40px rgba(0,0,0,0.4)';
      } else {
        navbar.style.background = 'rgba(2, 5, 8, 0.7)';
        navbar.style.boxShadow  = 'none';
      }
    }
  });

  /* ── Smooth active-link highlighting ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + id
            ? 'var(--blue)'
            : '';
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => sectionObserver.observe(s));
})();

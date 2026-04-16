/* ============================================================
   dashboard.js — Animated counters, progress bars, activity bars
   Triggers once when #dashboard scrolls into view.
   ============================================================ */
(function initDashboard() {

  /* ── Utility: animate a number from start → end ── */
  function animateNumber(el, start, end, duration, suffix) {
    suffix = suffix || '';
    const range    = end - start;
    let   current  = start;
    const step     = range / (duration / 16);

    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 16);
  }

  /* ── Run all dashboard animations ── */
  function runAnimations() {
    /* Progress bars */
    document.querySelectorAll('.prog-fill').forEach(bar => {
      const w = bar.getAttribute('data-width');
      if (w) bar.style.width = w + '%';
    });

    /* Progress value labels */
    document.querySelectorAll('.prog-val').forEach(val => {
      const target = parseInt(val.getAttribute('data-target'), 10);
      if (!isNaN(target)) animateNumber(val, 0, target, 2000, '%');
    });

    /* Generic counters */
    document.querySelectorAll('.counter').forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (!isNaN(target)) animateNumber(el, 0, target, 2000, '');
    });

    /* Activity bars */
    document.querySelectorAll('.act-bar').forEach(bar => {
      const h = bar.getAttribute('data-h');
      if (h) bar.style.height = h + '%';
    });
  }

  /* ── Trigger once when dashboard enters viewport ── */
  const dashSection = document.getElementById('dashboard');
  if (!dashSection) return;

  let triggered = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        runAnimations();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(dashSection);
})();

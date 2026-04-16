/* ============================================================
   tilt.js — 3-D perspective tilt on solution cards
   Works on any element with class .sol-card
   ============================================================ */
(function initTilt() {
  const cards = document.querySelectorAll('.sol-card');

  cards.forEach(card => {

    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left  - rect.width  / 2;
      const y      = e.clientY - rect.top   - rect.height / 2;
      const tiltX  = (x / rect.width)  * 10;   /* max ±10 deg */
      const tiltY  = (y / rect.height) * 10;

      card.style.transform =
        `perspective(1000px) rotateY(${tiltX}deg) rotateX(${-tiltY}deg) translateZ(8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    });

    card.addEventListener('mouseenter', () => {
      /* Remove transition while moving so it tracks instantly */
      card.style.transition = 'transform 0.1s linear';
    });
  });
})();

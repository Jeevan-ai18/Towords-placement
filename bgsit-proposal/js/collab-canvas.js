/* ============================================================
   collab-canvas.js — Animated network graph for collaboration section
   Pure Canvas 2D — no dependencies required
   ============================================================ */
(function initCollabCanvas() {
  const canvas = document.getElementById('collab-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ── Scale for retina ── */
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width  = rect.width  * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Node definitions ── */
  /* Edit label, color, or relative position (0–1) to customize the graph */
  function getNodes() {
    const W = canvas.getBoundingClientRect().width;
    const H = canvas.getBoundingClientRect().height;
    return [
      { x: W * 0.50, y: H * 0.50, label: 'BGSIT',      r: 28, color: '#00c6ff' },
      { x: W * 0.15, y: H * 0.28, label: 'Swapnodaya', r: 20, color: '#8b5cf6' },
      { x: W * 0.85, y: H * 0.25, label: 'Industry',   r: 20, color: '#fbbf24' },
      { x: W * 0.10, y: H * 0.75, label: 'Alumni',     r: 16, color: '#06ffd4' },
      { x: W * 0.90, y: H * 0.70, label: 'TPO',        r: 16, color: '#f472b6' },
      { x: W * 0.50, y: H * 0.08, label: 'Mentors',    r: 16, color: '#22c55e' },
      { x: W * 0.50, y: H * 0.92, label: 'Students',   r: 22, color: '#00c6ff' },
    ];
  }

  /* ── Edges (pairs of node indices) ── */
  const EDGES = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [0, 5], [0, 6], [1, 6], [2, 4],
    [3, 6], [5, 6]
  ];

  let tick = 0;

  function draw() {
    const W = canvas.getBoundingClientRect().width;
    const H = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, W, H);
    tick += 0.015;

    const nodes = getNodes();

    /* Draw edges */
    EDGES.forEach(([a, b]) => {
      const na = nodes[a];
      const nb = nodes[b];

      /* Gradient line */
      const grad = ctx.createLinearGradient(na.x, na.y, nb.x, nb.y);
      grad.addColorStop(0, na.color + '44');
      grad.addColorStop(1, nb.color + '44');
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth   = 1;
      ctx.stroke();

      /* Animated dot travelling along each edge */
      const frac = (Math.sin(tick + a + b) + 1) / 2;
      const px   = na.x + (nb.x - na.x) * frac;
      const py   = na.y + (nb.y - na.y) * frac;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = na.color;
      ctx.fill();
    });

    /* Draw nodes */
    nodes.forEach((nd, i) => {
      const pulse = 1 + Math.sin(tick * 2 + i) * 0.05;

      /* Outer glow ring */
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle   = nd.color + '1a';
      ctx.fill();
      ctx.strokeStyle = nd.color + '66';
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      /* Inner filled circle */
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r * 0.5 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = nd.color;
      ctx.fill();

      /* Label below node */
      ctx.fillStyle    = '#fff';
      ctx.font         = 'bold 8px Syne, sans-serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(nd.label, nd.x, nd.y + nd.r + 12);
    });

    requestAnimationFrame(draw);
  }

  draw();
})();

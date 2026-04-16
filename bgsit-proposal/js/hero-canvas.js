/* ============================================================
   hero-canvas.js — Three.js neural-network particle background
   Requires: three.js (loaded via CDN in index.html)
   ============================================================ */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  /* ── Renderer ── */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  /* ── Particles ── */
  const PARTICLE_COUNT = 1200;
  const positions  = new Float32Array(PARTICLE_COUNT * 3);
  const colors     = new Float32Array(PARTICLE_COUNT * 3);
  const velocities = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

    // Colour: blue / violet / cyan
    const t = Math.random();
    if      (t < 0.33) { colors[i*3]=0;    colors[i*3+1]=0.78; colors[i*3+2]=1; }
    else if (t < 0.66) { colors[i*3]=0.54; colors[i*3+1]=0.36; colors[i*3+2]=0.97; }
    else               { colors[i*3]=0.02; colors[i*3+1]=1;    colors[i*3+2]=0.83; }

    velocities.push({
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.015,
      z: (Math.random() - 0.5) * 0.01
    });
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

  const mat       = new THREE.PointsMaterial({ size: 0.35, vertexColors: true, transparent: true, opacity: 0.8, sizeAttenuation: true });
  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  /* ── Neural network connections ── */
  const NODE_COUNT = 80;
  const nodes      = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      x:  (Math.random() - 0.5) * 80,
      y:  (Math.random() - 0.5) * 60,
      z:  (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 0.03,
      vy: (Math.random() - 0.5) * 0.025
    });
  }

  const MAX_LINES = NODE_COUNT * 3;
  const lPos = new Float32Array(MAX_LINES * 6);
  const lCol = new Float32Array(MAX_LINES * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3));
  lineGeo.setAttribute('color',    new THREE.BufferAttribute(lCol, 3));
  const lineMesh = new THREE.LineSegments(
    lineGeo,
    new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.15 })
  );
  scene.add(lineMesh);

  /* ── Mouse interaction ── */
  let mouseXn = 0, mouseYn = 0;
  document.addEventListener('mousemove', e => {
    mouseXn = (e.clientX / window.innerWidth  - 0.5) * 0.5;
    mouseYn = (e.clientY / window.innerHeight - 0.5) * 0.3;
  });

  /* ── Animation loop ── */
  let tick = 0;
  function animate() {
    requestAnimationFrame(animate);
    tick += 0.001;

    // Move particles
    const pos = geo.attributes.position.array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i*3]     += velocities[i].x;
      pos[i*3 + 1] += velocities[i].y;
      pos[i*3 + 2] += velocities[i].z;
      if (Math.abs(pos[i*3])     > 50) velocities[i].x *= -1;
      if (Math.abs(pos[i*3 + 1]) > 40) velocities[i].y *= -1;
      if (Math.abs(pos[i*3 + 2]) > 30) velocities[i].z *= -1;
    }
    geo.attributes.position.needsUpdate = true;

    // Move network nodes
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes[i].x += nodes[i].vx;
      nodes[i].y += nodes[i].vy;
      if (Math.abs(nodes[i].x) > 40) nodes[i].vx *= -1;
      if (Math.abs(nodes[i].y) > 30) nodes[i].vy *= -1;
    }

    // Draw connections between nearby nodes
    let li = 0;
    for (let i = 0; i < NODE_COUNT && li < MAX_LINES; i++) {
      for (let j = i + 1; j < NODE_COUNT && li < MAX_LINES; j++) {
        const dx   = nodes[i].x - nodes[j].x;
        const dy   = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 18) {
          lPos[li*6]   = nodes[i].x; lPos[li*6+1] = nodes[i].y; lPos[li*6+2] = nodes[i].z;
          lPos[li*6+3] = nodes[j].x; lPos[li*6+4] = nodes[j].y; lPos[li*6+5] = nodes[j].z;
          const a = 1 - dist / 18;
          lCol[li*6]=0; lCol[li*6+1]=0.78*a; lCol[li*6+2]=a;
          lCol[li*6+3]=0.54*a; lCol[li*6+4]=0.36*a; lCol[li*6+5]=a;
          li++;
        }
      }
    }
    lineGeo.setDrawRange(0, li * 2);
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate    = true;

    // Rotate with mouse parallax
    particles.rotation.y  = tick * 0.3 + mouseXn;
    particles.rotation.x  = tick * 0.1 - mouseYn;
    lineMesh.rotation.y   = tick * 0.2 + mouseXn * 0.5;
    lineMesh.rotation.x   = -mouseYn * 0.3;

    renderer.render(scene, camera);
  }
  animate();

  /* ── Resize ── */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

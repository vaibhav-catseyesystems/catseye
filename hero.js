// The 3D eye. Radial blades form an iris; scrolling opens it and moves the camera through the pupil.
{
  const canvas = document.getElementById('eye');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (from, to, p) => { const t = Math.min(1, Math.max(0, (p - from) / (to - from))); return t * t * (3 - 2 * t); };

  const start = () => {
    THREE.ColorManagement.enabled = true;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    const small = innerWidth < 800;
    const spokes = small ? 72 : 110;
    const rings = 9;

    const blades = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 }),
      spokes * rings,
    );
    blades.frustumCulled = false;
    const near = new THREE.Color('#dcf02a'), mid = new THREE.Color('#54b83a'), far = new THREE.Color('#0b5a31'), c = new THREE.Color();
    for (let i = 0; i < spokes * rings; i++) {
      const t = (i % rings) / (rings - 1);
      if (t < 0.4) c.copy(near).lerp(mid, t / 0.4); else c.copy(mid).lerp(far, (t - 0.4) / 0.6);
      blades.setColorAt(i, c);
    }
    scene.add(blades);
    scene.add(new THREE.AmbientLight('#bfe8c8', 0.12));
    const key = new THREE.DirectionalLight('#ffffff', 0.95); key.position.set(-5, 7, 8); scene.add(key);
    const glow = new THREE.PointLight('#d8ff3a', 0.7, 7); glow.position.set(0, 0, 1.6); scene.add(glow);

    const o = new THREE.Object3D();
    const R = 4.4;
    const place = (time, open) => {
      const a = mix(0.42, 3.6, open), b = mix(2.5, 3.9, open), outer = R + open * 2;
      let i = 0;
      for (let s = 0; s < spokes; s++) {
        for (let r = 0; r < rings; r++, i++) {
          const th = ((s + (r % 2) / 2) / spokes) * Math.PI * 2;
          const t = r / (rings - 1);
          const ix = a * Math.cos(th) * (1 - 0.35 * Math.abs(Math.sin(th))), iy = b * Math.sin(th);
          const dx = outer * Math.cos(th) - ix, dy = outer * Math.sin(th) - iy;
          const wave = Math.sin(t * 6 - time * 0.9 + 3 * th);
          o.position.set(ix + dx * t, iy + dy * t, 0.22 * wave - 1.5 * t * t);
          o.rotation.set(0, 0, Math.atan2(dy, dx));
          o.rotateX(0.7 + 0.55 * wave);
          o.scale.set((Math.hypot(dx, dy) / rings) * 1.02 + 0.05, 0.05 + 0.15 * t, 0.03);
          o.updateMatrix();
          blades.setMatrixAt(i, o.matrix);
        }
      }
      blades.instanceMatrix.needsUpdate = true;
    };

    let wide = 1;
    const size = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      wide = w / h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      renderer.setSize(w, h, false);
      camera.aspect = wide;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(() => { size(); if (still) draw(0); }).observe(canvas);

    let p = 0, px = 0, py = 0, tx = 0, ty = 0;
    const draw = (time) => {
      const centre = ease(0, 0.38, p);
      place(time, ease(0.26, 0.95, p));
      const side = wide > 1;
      blades.position.x = mix(side ? 4.9 : 0.4, 0, centre);
      blades.position.y = mix(side ? -0.35 : -5.6, 0, centre);
      blades.rotation.set(py * 0.25, px * 0.3 - (side ? 0.25 : 0) * (1 - centre), -0.12 * (1 - centre));
      glow.position.x = blades.position.x; glow.position.y = blades.position.y;
      camera.position.z = mix(side ? 14.5 : 21, -1.4, ease(0.1, 0.98, p));
      renderer.render(scene, camera);
    };

    addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    let seen = true, running = false;
    const loop = (ms) => {
      if (!seen || document.hidden) { running = false; return; }
      p += ((window.heroProgress || 0) - p) * 0.14;
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      if (p < 0.9) draw(ms / 1000);
      requestAnimationFrame(loop);
    };
    const wake = () => { if (!running && !still) { running = true; requestAnimationFrame(loop); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
    document.addEventListener('visibilitychange', wake);
    size();
    draw(0);
    canvas.classList.add('on');
    wake();
  };
  try { start(); } catch (err) { document.querySelector('.hero').classList.add('flat'); }
}

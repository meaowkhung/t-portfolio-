// ดาวเหลืองน่ารัก (แอร่าฟ้า) ตามเมาส์/นิ้ว + เอฟเฟกต์กราฟิกตอนคลิก
(() => {
  const star = document.getElementById('cursor-star'), cv = document.getElementById('fx'), g = cv.getContext('2d');
  let W, H, tx = -100, ty = -100, x = -100, y = -100, hideT, parts = [], last = performance.now();
  function resize() { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); }
  addEventListener('resize', resize); resize();
  const rnd = (a, b) => a + Math.random() * (b - a);

  function show(e) {
    tx = e.clientX; ty = e.clientY;
    if (!star.classList.contains('on')) { x = tx; y = ty; star.classList.add('on'); }
    clearTimeout(hideT);
    if (e.pointerType !== 'mouse') hideT = setTimeout(() => star.classList.remove('on'), 900);
  }
  addEventListener('pointermove', show, { passive: true });
  addEventListener('pointerdown', e => { show(e); burst(e.clientX, e.clientY); }, { passive: true, capture: true });
  document.addEventListener('mouseleave', () => star.classList.remove('on'));

  const SHAPES = ['tri', 'circle', 'square', 'rainbow', 'star', 'star', 'tri', 'rainbow'];
  function burst(px, py) {
    for (let i = 0; i < 20; i++) {
      const a = Math.random() * 6.283, v = rnd(90, 330);
      parts.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, rot: rnd(0, 6.3), vr: rnd(-8, 8), size: rnd(5, 11),
        life: 0, max: rnd(.6, 1.2), shape: SHAPES[i % SHAPES.length], hue: rnd(0, 360) });
    }
    if (parts.length > 320) parts.splice(0, parts.length - 320);
  }
  function shape(q) {
    const s = q.size, c = `hsl(${q.hue} 95% 66%)`;
    g.save(); g.translate(q.x, q.y); g.rotate(q.rot); g.fillStyle = g.strokeStyle = c; g.lineJoin = g.lineCap = 'round';
    switch (q.shape) {
      case 'tri': g.beginPath(); g.moveTo(0, -s); g.lineTo(s, s * .8); g.lineTo(-s, s * .8); g.closePath(); g.fill(); break;
      case 'circle': g.beginPath(); g.arc(0, 0, s * .7, 0, 6.3); g.fill(); break;
      case 'square': g.fillRect(-s * .7, -s * .7, s * 1.4, s * 1.4); break;
      case 'rainbow': g.lineWidth = 2.4; for (let k = -1; k <= 1; k++) { g.strokeStyle = `hsl(${(q.hue + k * 45) % 360} 95% 62%)`; g.beginPath(); g.moveTo(-s * 1.2, k * 3); g.lineTo(s * 1.2, k * 3); g.stroke(); } break;
      default: g.fillStyle = '#ffe66b'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .45 : s, a = i * Math.PI / 5 - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
    }
    g.restore();
  }
  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now;
    const px = x, py = y; x += (tx - x) * .2; y += (ty - y) * .2;
    star.style.transform = `translate(${x}px,${y}px) rotate(${Math.max(-35, Math.min(35, (tx - x) * 1.2))}deg)`;
    if (star.classList.contains('on') && Math.hypot(x - px, y - py) > 4 && Math.random() < .5)
      parts.push({ x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: rnd(-30, 30), vy: rnd(10, 50), rot: 0, vr: rnd(-3, 3), size: rnd(2.5, 5), life: 0, max: rnd(.4, .8), shape: 'star', hue: 200 });
    g.clearRect(0, 0, W, H);
    parts = parts.filter(q => (q.life += dt) < q.max);
    for (const q of parts) {
      q.vy += 520 * dt; q.vx *= 1 - 1.2 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt;
      g.globalAlpha = Math.min(1, (1 - q.life / q.max) * 1.6); shape(q);
    }
    g.globalAlpha = 1; requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

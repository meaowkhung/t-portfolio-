// พื้นหลัง: ดาววิบวับ + ดาวตกเป็นช่วง ๆ
(() => {
  const c = document.getElementById('sky');
  if (!c) return;
  const x = c.getContext('2d');
  let W, H, stars = [], meteors = [], next = 600, last = 0;
  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
    stars = Array.from({ length: Math.min(260, Math.round(W * H / 5200)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2,
      p: Math.random() * 6.28, s: Math.random() * 1.8 + .4,
      c: Math.random() < .12 ? '#ff8fd0' : Math.random() < .12 ? '#9aa6ff' : '#fff'
    }));
  }
  function meteor() {
    const v = 520 + Math.random() * 420;
    meteors.push({ x: Math.random() * W * .9 + W * .25, y: Math.random() * H * .4 - 40, vx: -v * .8, vy: v * .48, life: 0, max: .8 + Math.random() * .7 });
  }
  function frame(t) {
    const dt = Math.min((t - last) / 1000, .05); last = t;
    x.clearRect(0, 0, W, H);
    for (const s of stars) {
      x.globalAlpha = .25 + .75 * Math.abs(Math.sin(s.p + t / 1000 * s.s));
      x.fillStyle = s.c; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.28); x.fill();
    }
    if (t > next) {
      const burst = Math.random() < .25 ? 4 : 1;   // บางช่วงมาเป็นชุด
      for (let i = 0; i < burst; i++) setTimeout(meteor, i * 230);
      next = t + 1800 + Math.random() * 3800;
    }
    meteors = meteors.filter(m => (m.life += dt) < m.max);
    for (const m of meteors) {
      m.x += m.vx * dt; m.y += m.vy * dt;
      const a = Math.sin(Math.PI * m.life / m.max), tx = m.x - m.vx * .22, ty = m.y - m.vy * .22;
      const g = x.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, '#fff'); g.addColorStop(.3, '#ff6cc4'); g.addColorStop(1, 'transparent');
      x.globalAlpha = a; x.strokeStyle = g; x.lineWidth = 2;
      x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(tx, ty); x.stroke();
    }
    x.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  addEventListener('resize', resize);
  resize(); requestAnimationFrame(frame);
})();

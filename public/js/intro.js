// หน้าโหลด 1-100% (ดาวตกพุ่ง + ดาวห้อยลากเล่นได้) -> ดาวขยายเต็มจอ -> ตัวหนังสือ WELCOME TO PORTFOLIO
(() => {
  const root = document.documentElement;
  const L = document.getElementById('loader');
  if (!L) return;
  const intro = document.getElementById('intro');
  const cv = document.getElementById('loader-canvas'), g = cv.getContext('2d');
  const pctEl = document.getElementById('pct'), pctBox = L.querySelector('.pct');
  let finished = false;
  root.classList.add('intro-lock');

  function finish() {
    if (finished) return; finished = true;
    L.remove(); intro.hidden = true; root.classList.remove('intro-lock');
    if (!window.__introDone) { window.scrollTo(0, 0); window.__introDone = true; dispatchEvent(new Event('introdone')); }
  }
  document.getElementById('skip').addEventListener('click', finish);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }

  /* ---------- ตัวแปร ---------- */
  let W = 0, H = 0, stars = [], sparks = [], phase = 'load', phaseT = 0, p = 0, drag = null;
  const t0 = performance.now();
  let ready = false;
  setTimeout(() => ready = true, 800);

  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    if (!stars.length) {
      const n = W < 600 ? 5 : 8;
      stars = Array.from({ length: n }, (_, i) => ({
        i, len: 90 + Math.random() * H * .24, R: 13 + Math.random() * 9, x: 0, y: -60, vx: (Math.random() - .5) * 360, vy: 0,
        col: ['#ffffff', '#ffe27a', '#ffb3e0', '#bcd0ff'][i % 4], delay: (i * 150 + Math.random() * 250) / 1000, on: false
      }));
    }
    stars.forEach((s, i) => { s.ax = (i + .5) / stars.length * W + (s.i % 2 ? 14 : -14); if (!s.on) s.x = s.ax; });
  }
  addEventListener('resize', resize); resize();

  /* ---------- ลากดาว ---------- */
  cv.addEventListener('pointerdown', e => {
    let best = null, bd = 1e9;
    for (const s of stars) { if (!s.on) continue; const d = Math.hypot(e.clientX - s.x, e.clientY - s.y); if (d < bd) { bd = d; best = s; } }
    if (best && bd < best.R + 26) { drag = { s: best, px: e.clientX, py: e.clientY, lt: e.timeStamp }; cv.setPointerCapture(e.pointerId); }
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const s = drag.s, dt = Math.max(e.timeStamp - drag.lt, 8) / 1000;
    let dx = e.clientX - s.ax, dy = e.clientY, d = Math.hypot(dx, dy), max = s.len + 70;
    if (d > max) { dx *= max / d; dy *= max / d; }
    s.vx = (s.ax + dx - s.x) / dt; s.vy = (dy - s.y) / dt; s.x = s.ax + dx; s.y = dy; drag.lt = e.timeStamp;
  });
  const drop = () => { if (drag) { drag.s.vx = Math.max(-1200, Math.min(1200, drag.s.vx)); drag.s.vy = Math.max(-1200, Math.min(1200, drag.s.vy)); drag = null; } };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);

  /* ---------- วาด ---------- */
  function star(x, y, R, rot, col) {
    g.save(); g.translate(x, y); g.rotate(rot); g.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? R * .48 : R, a = i * Math.PI / 5 - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    g.closePath(); g.fillStyle = g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = R; g.lineJoin = 'round'; g.lineWidth = R * .2; g.fill(); g.stroke(); g.restore();
  }
  const ease = k => k * k * k;
  const bar = () => { const w = Math.min(560, W * .8); return { x0: (W - w) / 2, w, y: H * .6 }; };

  function physics(dt, rise) {
    for (const s of stars) {
      if (!s.on || (drag && drag.s === s)) continue;
      let fx = 0, fy = rise ? -2600 : 1700;
      if (!rise) {
        const dx = s.x - s.ax, dy = s.y, d = Math.hypot(dx, dy) || 1;
        if (d > s.len) {
          const k = 1400 * (d - s.len), nx = dx / d, ny = dy / d, vr = s.vx * nx + s.vy * ny;
          fx -= (k + 18 * vr) * nx; fy -= (k + 18 * vr) * ny;
        }
      }
      s.vx += fx * dt; s.vy += fy * dt;
      const damp = Math.exp(-.4 * dt); s.vx *= damp; s.vy *= rise ? 1 : damp;
      s.x += s.vx * dt; s.y += s.vy * dt;
    }
  }

  let last = performance.now(), acc = 0;
  function frame(now) {
    if (finished) return;
    const dt = Math.min((now - last) / 1000, .05); last = now; const t = (now - t0) / 1000;
    const B = bar();

    // ความคืบหน้า
    if (phase === 'load') {
      const k = Math.min(t / 2.8, 1), target = Math.min(100 * (1 - Math.pow(1 - k, 2.2)), ready ? 100 : 92);
      p = Math.max(p, target); pctEl.textContent = Math.floor(p);
      if (p >= 99.9) { p = 100; pctEl.textContent = 100; phase = 'hold'; phaseT = now; }
    } else if (phase === 'hold' && now - phaseT > 350) { phase = 'rise'; phaseT = now; }
    else if (phase === 'rise' && now - phaseT > 800) { phase = 'burst'; phaseT = now; pctBox.classList.add('gone'); }
    else if (phase === 'burst' && now - phaseT > 850) { phase = 'fade'; phaseT = now; L.classList.add('out'); root.classList.remove('intro-lock'); window.scrollTo(0, 0); window.__introDone = true; dispatchEvent(new Event('introdone')); setTimeout(finish, 750); }
    if (phase === 'fade' && now - phaseT > 700) return;

    for (const s of stars) if (!s.on && t >= s.delay) { s.on = true; s.x = s.ax; s.y = -20; }
    acc += dt; while (acc > 1 / 120) { physics(1 / 120, phase === 'rise' || phase === 'burst' || phase === 'fade'); acc -= 1 / 120; }

    g.clearRect(0, 0, W, H);
    // เชือก + ดาวห้อย
    for (const s of stars) {
      if (!s.on || s.y < -30) continue;
      g.shadowBlur = 0; g.strokeStyle = '#ffffffd0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(s.ax, 0); g.lineTo(s.x, s.y); g.stroke();
      star(s.x, s.y, s.R, -Math.atan2(s.x - s.ax, s.y) * .9, s.col);
    }
    g.shadowBlur = 0;
    // หลอดโหลด + ดาวตกพุ่ง
    const hx = B.x0 + B.w * p / 100;
    g.lineCap = 'round'; g.lineWidth = 4; g.strokeStyle = '#ffffff26'; g.beginPath(); g.moveTo(B.x0, B.y); g.lineTo(B.x0 + B.w, B.y); g.stroke();
    if (p > 0) {
      let gr = g.createLinearGradient(B.x0, 0, B.x0 + B.w, 0); gr.addColorStop(0, '#ff2ea6'); gr.addColorStop(.6, '#8a3dff'); gr.addColorStop(1, '#4356ff');
      g.strokeStyle = gr; g.lineWidth = 4; g.beginPath(); g.moveTo(B.x0, B.y); g.lineTo(hx, B.y); g.stroke();
      const tl = Math.min(150, hx - B.x0); gr = g.createLinearGradient(hx - tl, 0, hx, 0); gr.addColorStop(0, 'transparent'); gr.addColorStop(1, '#fff');
      g.strokeStyle = gr; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - tl, B.y); g.lineTo(hx, B.y); g.stroke();
      if (phase === 'load') for (let i = 0; i < 2; i++) sparks.push({ x: hx, y: B.y + (Math.random() - .5) * 10, vx: -60 - Math.random() * 180, vy: (Math.random() - .5) * 90, life: .55 });
    }
    sparks = sparks.filter(q => (q.life -= dt) > 0);
    for (const q of sparks) { q.x += q.vx * dt; q.y += q.vy * dt; g.globalAlpha = q.life * 1.6; g.fillStyle = '#ffd6f0'; g.beginPath(); g.arc(q.x, q.y, 1.8, 0, 6.3); g.fill(); }
    g.globalAlpha = 1;
    // ดาวหัว (ขยายเต็มจอตอน burst)
    let R = 16;
    if (phase === 'burst' || phase === 'fade') {
      const k = phase === 'fade' ? 1 : Math.min((now - phaseT) / 850, 1), far = Math.hypot(Math.max(hx, W - hx), Math.max(B.y, H - B.y));
      R = 16 + (far / .38 - 16) * ease(k);
    }
    star(hx, B.y, R, t * 9, R > 40 ? '#ffffff' : '#fff4b8');
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- ตัวหนังสือ WELCOME TO PORTFOLIO ---------- */
  function startIntro() {
    try {
      intro.hidden = false;
      const lines = [...intro.querySelectorAll('.line')], letters = [];
      lines.forEach(l => {
        const txt = l.textContent; l.textContent = '';
        [...txt].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; s._line = l; l.append(s); letters.push(s); });
      });
      const mid = new Map(lines.map(l => { const r = l.getBoundingClientRect(); return [l, r.left + r.width / 2]; }));
      const anims = letters.map((s, i) => {
        const r = s.getBoundingClientRect(), dx = mid.get(s._line) - (r.left + r.width / 2), rot = (Math.random() - .5) * 50;
        return s.animate([
          { transform: `translate(${dx}px,-75vh) rotate(${rot}deg) scale(1.5)`, opacity: 0, offset: 0, easing: 'cubic-bezier(.5,0,.9,.5)' },
          { transform: `translate(${dx}px,0) rotate(0deg) scale(1)`, opacity: 1, offset: .32, easing: 'ease-out' },
          { transform: `translate(${dx}px,-46px)`, offset: .42, easing: 'ease-in' },
          { transform: `translate(${dx}px,0)`, offset: .52 },
          { transform: `translate(${dx}px,0)`, offset: .62, easing: 'cubic-bezier(.3,1.3,.5,1)' },
          { transform: 'translate(0,0)', opacity: 1, offset: 1 }
        ], { duration: 1700, delay: i * 40, fill: 'both' });
      });
      Promise.all(anims.map(a => a.finished)).then(() => {
        if (finished) return;
        letters.forEach((s, i) => { s.style.setProperty('--d', (i * .13) + 's'); s.classList.add('float'); });
        setTimeout(() => {
          if (finished) return;
          letters.forEach((s, i) => s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(0,90px) scale(.3)', opacity: 0 }],
            { duration: 650, delay: i * 30, fill: 'forwards', easing: 'ease-in' }));
          setTimeout(finish, 650 + letters.length * 30 + 100);
        }, 1300);
      }).catch(finish);
    } catch (e) { finish(); }
  }
})();

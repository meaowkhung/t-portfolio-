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
  let ready = false, bg = null, dust = [];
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
    try { buildBg(); } catch (e) { bg = null; }
    stars.forEach((s, i) => { s.ax = (i + .5) / stars.length * W + (s.i % 2 ? 14 : -14); if (!s.on) s.x = s.ax; });
  }
  addEventListener('resize', resize); resize();
  addEventListener('error', () => setTimeout(finish, 1200));
  setTimeout(finish, 12000);


  /* ---------- ฉากอวกาศ (พื้นหลัง + ดาวระยิบ + ดาวเคราะห์ + HUD) ---------- */
  function PL() { return { x: W * (W < 600 ? .78 : .84), y: H * (W < 600 ? .17 : .24), r: Math.min(W, H) * (W < 600 ? .07 : .095) }; }
  function buildBg() {
    const c = document.createElement('canvas'), r = Math.min(devicePixelRatio || 1, 2);
    c.width = W * r; c.height = H * r; const x = c.getContext('2d'); x.scale(r, r);
    const blob = (cx, cy, rad, col) => { const gr = x.createRadialGradient(cx, cy, 0, cx, cy, rad); gr.addColorStop(0, col); gr.addColorStop(1, 'transparent'); x.fillStyle = gr; x.fillRect(0, 0, W, H); };
    blob(W * .18, H * .28, Math.max(W, H) * .55, 'rgba(255,46,166,.16)');
    blob(W * .85, H * .75, Math.max(W, H) * .6, 'rgba(67,86,255,.2)');
    blob(W * .5, H * .5, Math.max(W, H) * .45, 'rgba(138,61,255,.12)');
    // ดาวเคราะห์มีวง
    const P = PL();
    const ring = (front) => { x.save(); x.translate(P.x, P.y); x.rotate(-.35); x.beginPath(); x.ellipse(0, 0, P.r * 1.95, P.r * .5, 0, front ? 0 : Math.PI, front ? Math.PI : 2 * Math.PI);
      x.strokeStyle = 'rgba(255,190,235,.55)'; x.lineWidth = P.r * .16; x.shadowColor = '#ff2ea6'; x.shadowBlur = 12; x.stroke(); x.restore(); };
    ring(false);
    const pg = x.createRadialGradient(P.x - P.r * .4, P.y - P.r * .4, P.r * .1, P.x, P.y, P.r);
    pg.addColorStop(0, '#ffd6f0'); pg.addColorStop(.45, '#c25bff'); pg.addColorStop(1, '#2a0f5e');
    x.shadowColor = '#b35cff'; x.shadowBlur = P.r * .8; x.fillStyle = pg; x.beginPath(); x.arc(P.x, P.y, P.r, 0, 7); x.fill(); x.shadowBlur = 0;
    x.save(); x.beginPath(); x.arc(P.x, P.y, P.r, 0, 7); x.clip(); x.fillStyle = 'rgba(20,6,60,.28)';
    for (let i = -2; i <= 2; i++) x.fillRect(P.x - P.r, P.y + i * P.r * .3, P.r * 2, P.r * .09); x.restore();
    ring(true);
    // ดวงจันทร์เล็ก
    const mx = W * .12, my = H * .8, mr = Math.min(W, H) * .035, mg = x.createRadialGradient(mx - mr * .3, my - mr * .3, 1, mx, my, mr);
    mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, '#6a77c9'); x.fillStyle = mg; x.shadowColor = '#8ea2ff'; x.shadowBlur = mr; x.beginPath(); x.arc(mx, my, mr, 0, 7); x.fill();
    bg = c;
    dust = Array.from({ length: W < 600 ? 90 : 170 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .3, ph: Math.random() * 6.3, sp: .8 + Math.random() * 2.4, col: ['#ffffff', '#ffe9a8', '#ffc2ec', '#b9ccff'][Math.random() * 4 | 0] }));
  }
  function scene(t, B) {
    g.drawImage(bg, 0, 0, W, H);
    for (const d of dust) { g.globalAlpha = .25 + .75 * (.5 + .5 * Math.sin(t * d.sp + d.ph)); g.fillStyle = d.col; g.fillRect(d.x, d.y, d.r, d.r); }
    g.globalAlpha = 1;
    // วงโคจรจางๆ + ดาวเทียม
    const cx = W / 2, cy = B.y - H * .1;
    g.lineWidth = 1; g.setLineDash([3, 9]);
    [.22, .34].forEach((k, i) => { const rr = Math.min(W, H) * k * 1.5; g.strokeStyle = 'rgba(190,170,255,.18)'; g.beginPath(); g.ellipse(cx, cy, rr * 1.5, rr * .5, 0, 0, 7); g.stroke();
      const a = t * (.5 - i * .22) + i * 2; g.fillStyle = i ? '#9fb4ff' : '#ff9ad8'; g.shadowColor = g.fillStyle; g.shadowBlur = 10;
      g.beginPath(); g.arc(cx + Math.cos(a) * rr * 1.5, cy + Math.sin(a) * rr * .5, 3, 0, 7); g.fill(); g.shadowBlur = 0; });
    g.setLineDash([]);
    // กรอบมุม HUD
    const m = 16, l = 26; g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.5; g.beginPath();
    g.moveTo(m, m + l); g.lineTo(m, m); g.lineTo(m + l, m); g.moveTo(W - m - l, m); g.lineTo(W - m, m); g.lineTo(W - m, m + l);
    g.moveTo(m, H - m - l); g.lineTo(m, H - m); g.lineTo(m + l, H - m); g.moveTo(W - m - l, H - m); g.lineTo(W - m, H - m); g.lineTo(W - m, H - m - l); g.stroke();
    g.font = '600 11px Orbitron, monospace'; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'left'; g.fillText('MISSION // PORTFOLIO', m + 8, m + 30);
    g.textAlign = 'right'; g.fillText('SECTOR 01', W - m - 8, m + 30);
    // ข้อความสถานะ
    const msg = p >= 100 ? 'READY FOR LAUNCH' : p > 75 ? 'ALMOST THERE' : p > 50 ? 'LOADING ASSETS' : p > 25 ? 'CHARTING THE STARS' : 'WARMING UP ENGINES';
    g.textAlign = 'center'; g.font = '600 ' + (W < 600 ? 11 : 13) + 'px Orbitron, monospace'; g.fillStyle = '#ffd6f0'; g.shadowColor = '#ff2ea6'; g.shadowBlur = 10;
    g.fillText(msg + '.'.repeat(p >= 100 ? 0 : Math.max(0, Math.floor(t * 3)) % 4), W / 2, B.y + 38); g.shadowBlur = 0; g.textAlign = 'left';
  }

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
    if (bg) { try { scene(t, B); } catch (e) { bg = null; } }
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

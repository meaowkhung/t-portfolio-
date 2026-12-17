const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- ทั่วไป: ค่อย ๆ โผล่ + คัดลอก LINE ID ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}
$$('[data-copy]').forEach(a => a.addEventListener('click', () => {
  navigator.clipboard?.writeText(a.dataset.copy).then(() => toast('คัดลอก LINE ID: ' + a.dataset.copy + ' แล้ว')).catch(() => {});
}));

/* ---------- รูปบนบัตร: ไฟล์ในเว็บ -> Google Drive -> ไอคอน ---------- */
const photo = $('.photo img');
function photoFail() {
  if (photo.dataset.backup) { photo.src = photo.dataset.backup; photo.dataset.backup = ''; }
  else photo.hidden = true;
}
photo.addEventListener('error', photoFail);
if (photo.complete && !photo.naturalWidth) photoFail();

/* ---------- QR ---------- */
(() => {
  const c = $('#qr'), g = c.getContext('2d');
  const q = new QRCode(-1, QRLevel.M);
  q.addData(c.dataset.url || location.origin + location.pathname); q.make();
  const n = q.getModuleCount(), cell = Math.floor(c.width / (n + 8)), off = Math.floor((c.width - cell * n) / 2);
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#12071f';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++)
    if (q.isDark(r, k)) g.fillRect(off + k * cell, off + r * cell, cell, cell);
})();

/* ---------- บัตรห้อยคอ: ตกลงมา แกว่ง ลาก หมุน ---------- */
(() => {
  const stage = $('#badge-stage'), badge = $('#badge'), card = $('#card3d'), SL = $$('.sl', stage), SR = $$('.sr', stage); let lastD = '';
  /* สายคล้องเป็นริบบิ้นเส้นเดียวต่อเนื่อง บิดตามองศาบัตร (บิดมากที่ปลายล่าง ไม่บิดที่ไหล่) */
  const NS = 'http://www.w3.org/2000/svg', rib = $('#ribbon'), N = 22, SEG = 2 * N - 1, strapText = $('#strapText');
  const layers = [['#12081f', 7, 1, 'round'], ['#fff', 3, .2, 'round'], ['url(#strapGrad)', 0, 1, 'round'], ['url(#weave)', 0, 1, 'butt'], ['#fff', -1, .12, 'butt']].map(([stroke, , op, cap]) => {
    const g = document.createElementNS(NS, 'g'); rib.appendChild(g);
    return [...Array(SEG)].map(() => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke); p.setAttribute('stroke-opacity', op); p.setAttribute('stroke-linecap', cap); g.appendChild(p); return p; });
  });
  const pad = [7, 3, 0, 0, -1];
  const bez = (c, t) => { const u = 1 - t; return [u * u * c[0] + 2 * u * t * c[2] + t * t * c[4], u * u * c[1] + 2 * u * t * c[3] + t * t * c[5]]; };
  function drawStrap(L, R, deg) {
    const pts = [];
    for (let i = 0; i < N; i++) { const t = i / (N - 1); pts.push([...bez(L, t), t]); }
    for (let i = N - 1; i >= 0; i--) { const t = i / (N - 1); pts.push([...bez(R, t), t]); }
    for (let k = 0; k < SEG; k++) {
      const a = pts[k], b = pts[k + 1], s = (a[2] + b[2]) / 2;
      const c = Math.cos(deg * s * s * Math.PI / 180), w = Math.max(1.6, 29 * Math.abs(c));
      const d = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      for (let l = 0; l < 5; l++) {
        const p = layers[l][k]; p.setAttribute('d', d);
        p.setAttribute('stroke-width', (l === 4 ? w * .31 : w + pad[l]).toFixed(1));
        if (l === 2) p.setAttribute('stroke', c < 0 ? 'url(#strapBack)' : 'url(#strapGrad)');
      }
    }
    strapText.style.opacity = Math.max(0, Math.cos(deg * Math.PI / 180) * 1.3 - .3).toFixed(2);
  }
  const REST = 150;
  let x = 0, y = -720, vx = 0, vy = 0, ry = 0, vr = 0, target = 0;
  let drag = null, started = false, last = 0;
  let inView = false;
  new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: .25 }).observe(stage);

  badge.addEventListener('pointerdown', e => {
    badge.setPointerCapture(e.pointerId);
    drag = { px: e.clientX, py: e.clientY, x, y, lx: e.clientX, t: e.timeStamp, moved: 0 };
    vx = vy = vr = 0;
  });
  badge.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.lx, dt = Math.max(e.timeStamp - drag.t, 8) / 1000;
    const nx = Math.max(-170, Math.min(170, drag.x + (e.clientX - drag.px) * .6));
    const ny = Math.max(-90, Math.min(60, drag.y + e.clientY - drag.py));
    vx = (nx - x) / dt; vy = (ny - y) / dt; x = nx; y = ny;
    ry += dx * 1.1; vr = dx * 1.1 / dt;
    drag.moved += Math.abs(dx); drag.lx = e.clientX; drag.t = e.timeStamp;
  });
  function release(e) {
    if (!drag) return;
    if (drag.moved < 5 && e.type === 'pointerup') target = Math.round(ry / 180) * 180 + 180;
    else target = Math.round((ry + Math.max(-110, Math.min(110, vr * .18))) / 180) * 180;
    vx = Math.max(-900, Math.min(900, vx)); vy = Math.max(-900, Math.min(900, vy));
    drag = null;
  }
  badge.addEventListener('pointerup', release);
  badge.addEventListener('pointercancel', release);
  badge.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); target += 180; }
  });

  function frame(t) {
    const dt = Math.min((t - last) / 1000, .033); last = t;
    if (document.hidden || (started && !inView && !drag && Math.abs(vx) + Math.abs(vy) + Math.abs(vr) < 1)) { requestAnimationFrame(frame); return; }
    if (!started && inView && window.__introDone) { started = true; stage.classList.add('dropped'); vx = calm ? 0 : 260; if (calm) y = 0; }
    if (started && !drag) {
      vx += (-38 * x - 2.1 * vx) * dt; vy += (-110 * y - 9 * vy) * dt;
      x += vx * dt; y += vy * dt;
      vr += (55 * (target - ry) - 8.5 * vr) * dt; ry += vr * dt;
    }
    const angle = -x * .09, cx = stage.clientWidth / 2, top = REST + y;
    badge.style.transform = `translate(${x}px,${top}px) rotate(${angle}deg)`;
    card.style.transform = `rotateY(${ry}deg)`;
    const jx = cx + x, jy = top - 74, sy = -110, ey = jy - 8, my = (ey + sy) / 2;
    const L = [cx - 74, sy, cx - 50 + x * .2, my, jx - 1, ey], R = [cx + 74, sy, cx + 50 + x * .2, my, jx + 1, ey];
    const key = L.join() + R.join() + ry.toFixed(1);
    if (key !== lastD) { lastD = key; drawStrap(L, R, ry); SL.forEach(p => p.setAttribute('d', `M${L[0]} ${L[1]} Q${L[2]} ${L[3]} ${L[4]} ${L[5]}`)); SR.forEach(p => p.setAttribute('d', `M${R[0]} ${R[1]} Q${R[2]} ${R[3]} ${R[4]} ${R[5]}`)); }
    /* แสงสะท้อนตามมุมจริง: แสงจากซ้ายบน ปลายบัตรหันเข้าหาแสงถึงจะวาบ */
    let th = ((ry % 360) + 540) % 360 - 180; if (th > 90) th -= 180; else if (th < -90) th += 180;
    const hot = Math.exp(-Math.pow((th + 26) / 20, 2));
    card.style.setProperty('--g', (62 - th * .9 + x * .08).toFixed(1) + '%');
    card.style.setProperty('--ga', (.04 + .4 * hot + .1 * Math.min(1, (Math.abs(vr) + Math.abs(vx)) / 500)).toFixed(3));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- แถบเลื่อนอัตโนมัติ (ลาก/ปัดได้ ชี้หรือจิ้มค้างแล้วขยาย) ---------- */
function marquee(strip, itemSel) {
  const track = $('.track', strip), speed = +strip.dataset.speed;
  let originals = [...track.children];
  let pos = 0, span = 0, vel = 0, hover = false, drag = null, resumeAt = 0, zoomed = null, last = 0, justDragged = false;

  function build() {
    $$('[data-clone]', track).forEach(n => n.remove());
    if (!originals.length) return;
    span = originals.reduce((s, n) => s + n.offsetWidth + parseFloat(getComputedStyle(n).marginRight), 0);
    const copies = Math.ceil(strip.clientWidth / span) + 1;
    for (let i = 0; i < copies; i++) originals.forEach(n => {
      const k = n.cloneNode(true); k.dataset.clone = ''; k.classList.remove('zoom');
      k.setAttribute('aria-hidden', 'true'); $$('button', k).forEach(b => b.tabIndex = -1);
      track.append(k);
    });
  }
  function zoom(el) {
    if (zoomed === el) return;
    zoomed?.classList.remove('zoom'); zoomed = el; el?.classList.add('zoom');
  }
  strip.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && !drag) { hover = true; zoom(e.target.closest(itemSel)); } });
  strip.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hover = false; zoom(null); resumeAt = performance.now() + 500; } });
  strip.addEventListener('pointerdown', e => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, p: pos, lx: e.clientX, t: e.timeStamp, active: false };
    vel = 0; justDragged = false; zoom(e.target.closest(itemSel));
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.active && Math.abs(e.clientX - drag.x) > 7) { drag.active = true; strip.classList.add('dragging'); zoom(null); }
    if (drag.active) {
      pos = drag.p - (e.clientX - drag.x);
      vel = -(e.clientX - drag.lx) / Math.max(e.timeStamp - drag.t, 8) * 1000;
      drag.lx = e.clientX; drag.t = e.timeStamp;
    }
  });
  function end(e) {
    if (!drag) return;
    justDragged = drag.active; drag = null; strip.classList.remove('dragging');
    resumeAt = performance.now() + 1500;
    if (e.pointerType !== 'mouse') zoom(null);
  }
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  strip.addEventListener('click', e => { if (justDragged) { e.preventDefault(); e.stopPropagation(); justDragged = false; } }, true);
  strip.addEventListener('contextmenu', e => e.preventDefault());
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); pos += e.deltaX; resumeAt = performance.now() + 1500; }
  }, { passive: false });
  strip.addEventListener('focusin', () => { hover = true; strip.scrollLeft = 0; });
  strip.addEventListener('focusout', () => hover = false);

  function frame(t) {
    const dt = Math.min((t - last) / 1000, .05); last = t;
    if (!drag) {
      if (Math.abs(vel) > 8) { pos += vel * dt; vel *= Math.pow(.04, dt); }
      else if (!hover && t > resumeAt && !calm) pos += speed * dt;
    }
    if (span) track.style.transform = `translate3d(${-(((pos % span) + span) % span)}px,0,0)`;
    requestAnimationFrame(frame);
  }
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; build(); } });
  build(); requestAnimationFrame(frame);
  return { reset() { zoomed = null; pos = 0; vel = 0; $$('[data-clone]', track).forEach(n => n.remove()); originals = [...track.children]; build(); } };
}

$$('.glow-follow, .run-border').forEach(el => {
  const move = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move);
  el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '-500px'); el.style.setProperty('--my', '-500px'); });
});

/* ---------- ป้ายนีออน + หลอดแตก ---------- */
const sparkCanvas = $('#sparks'), sg = sparkCanvas.getContext('2d');
let bits = [], sparking = false;
function sizeSparks() { sparkCanvas.width = innerWidth; sparkCanvas.height = innerHeight; }
addEventListener('resize', sizeSparks); sizeSparks();
function burst(el) {
  if (calm) return;
  const range = document.createRange(); range.selectNodeContents(el);
  for (const r of range.getClientRects()) for (let i = 0; i < 70; i++) {
    const glass = i % 5 === 0, a = Math.random() * 6.28, v = 80 + Math.random() * 420;
    bits.push({ x: r.left + Math.random() * r.width, y: r.top + Math.random() * r.height, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160,
      life: .5 + Math.random() * .9, glass, color: glass ? '#cfe4ff' : ['#fff', '#ffd36b', '#ff2ea6'][i % 3] });
  }
  if (!sparking) { sparking = true; let last = performance.now(); requestAnimationFrame(function tick(t) {
    const dt = Math.max(0, Math.min((t - last) / 1000, .033)); last = t;
    sg.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
    bits = bits.filter(b => (b.life -= dt) > 0);
    for (const b of bits) {
      b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      sg.globalAlpha = Math.min(1, b.life * 2); sg.fillStyle = sg.strokeStyle = b.color;
      if (b.glass) { sg.beginPath(); sg.moveTo(b.x, b.y - 6); sg.lineTo(b.x + 5, b.y + 3); sg.lineTo(b.x - 3, b.y + 5); sg.fill(); }
      else { sg.lineWidth = 2; sg.beginPath(); sg.moveTo(b.x, b.y); sg.lineTo(b.x - b.vx * .025, b.y - b.vy * .025); sg.stroke(); }
    }
    if (bits.length) requestAnimationFrame(tick); else { sparking = false; sg.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height); }
  }); }
}
const reels = $$('.reel').map(sec => ({ sec, neon: $('.neon', sec), state: 'off' }));
function neonCheck() {
  for (const o of reels) {
    const r = o.sec.getBoundingClientRect(), h = innerHeight;
    // เลื่อนผ่านจนสุดหมวด -> หลอดแตก
    const next = r.top > h * .6 ? 'off' : r.bottom < h * .72 ? 'broken' : 'on';
    if (next === o.state) continue;
    o.neon.classList.remove('on', 'flicker', 'broken');
    if (next === 'on') o.neon.classList.add('on', 'flicker');
    if (next === 'broken') { o.neon.classList.add('broken'); if (o.state === 'on' && r.bottom > 0) burst(o.neon); }
    o.state = next;
  }
}
addEventListener('scroll', neonCheck, { passive: true }); addEventListener('resize', neonCheck); neonCheck();

/* ---------- วิดีโอ ---------- */
$$('.screen').forEach(box => {
  const src = box.dataset.src;
  const yt = src.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
  const gd = src.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (!src) { box.innerHTML = '<div class="empty"><i class="fa-solid fa-circle-play"></i><span>ใส่วิดีโอของคุณที่ data.py</span></div>'; return; }
  const el = document.createElement(yt || gd ? 'iframe' : 'video');
  if (yt) el.src = 'https://www.youtube-nocookie.com/embed/' + yt[1];
  else if (gd) el.src = `https://drive.google.com/file/d/${gd[1]}/preview`;
  else { el.src = src; el.controls = true; el.playsInline = true; el.preload = 'metadata'; }
  if (yt || gd) { el.allow = 'fullscreen; encrypted-media; picture-in-picture'; el.title = box.dataset.title; el.loading = 'lazy'; }
  box.append(el);
});

/* ---------- หน้าต่างคำอธิบาย ---------- */
const modal = $('#text-modal');
let opener;
$$('.caption').forEach(b => {
  b.addEventListener('click', () => {
    opener = b;
    $('h3', modal).textContent = b.dataset.title; $('.lead', modal).textContent = b.dataset.short; $('.more', modal).textContent = b.dataset.detail;
    modal.hidden = false; document.body.style.overflow = 'hidden'; $('.close', modal).focus();
  });
  b.addEventListener('pointerdown', () => b.classList.add('zoom'));
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, () => b.classList.remove('zoom')));
});
function closeAll() {
  if (modal.hidden && $('#detail').hidden && $('#folder-view').hidden) return;
  modal.hidden = true; $('#detail').hidden = true; $('#folder-view').hidden = true; document.body.style.overflow = ''; opener?.focus({ preventScroll: true });
}
$('.close', modal).addEventListener('click', closeAll);
modal.addEventListener('click', e => { if (e.target === modal) closeAll(); });
$('#d-back').addEventListener('click', closeAll);
$('#fv-back').addEventListener('click', closeAll);
addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

/* ---------- 2D Art: แท็บ + หน้ารายละเอียด ---------- */
const { arts, skills } = window.PORTFOLIO;
const artTrack = $('#art-track');
let current;
function make(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
function fillArt(key) {
  current = key;
  artTrack.replaceChildren(...(arts[key] || []).map((a, i) => {
    const card = make('div', { className: 'art-card' },
      make('div', { className: 'pic' }, make('img', { src: a.img, alt: a.title, draggable: false })),
      make('b', { textContent: a.title }),
      make('p', { textContent: a.concept }),
      make('p', { textContent: 'โปรแกรม: ' + a.apps.map(k => skills[k]?.name || k).join(', ') }),
      make('button', { type: 'button', textContent: 'View Detail' }));
    card.dataset.i = i;
    return card;
  }));
}
function openDetail(i) {
  const a = arts[current][i];
  $('#d-title').textContent = a.title; $('#d-concept').textContent = a.concept; $('#d-detail').textContent = a.detail;
  $('#d-img').src = a.img; $('#d-img').alt = a.title;
  $('#d-apps').replaceChildren(...a.apps.map(k => {
    const s = skills[k] || { name: k, icon: 'fa-solid fa-star' };
    return make('li', {}, s.img ? make('img', { src: s.img, alt: '' }) : make('i', { className: s.icon }), make('span', { textContent: s.name }));
  }));
  $('#detail').hidden = false; document.body.style.overflow = 'hidden'; $('#d-back').focus();
}
fillArt($('.tabs button').dataset.tab);
const artStrip = marquee($('.art-strip'), '.art-card');
$$('.tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.tabs button').forEach(o => o.setAttribute('aria-selected', o === b));
  fillArt(b.dataset.tab); artStrip.reset();
}));
artTrack.addEventListener('click', e => {
  const card = e.target.closest('.art-card');
  if (card) { opener = e.target.closest('button'); openDetail(+card.dataset.i); }
});

/* ---------- ตัวหนังสือเขียนด้วยหมึก ---------- */
const ink = $('.ink');
new IntersectionObserver(es => {
  const e = es[0];
  if (e.intersectionRatio > .5) ink.classList.add('draw');
  else if (!e.isIntersecting) ink.classList.remove('draw');
}, { threshold: [0, .55] }).observe(ink);

/* ---------- Graphic: โฟลเดอร์ -> ผลงาน ---------- */
const { folders } = window.PORTFOLIO;
function skillLi(k) {
  const s = skills[k] || { name: k, icon: 'fa-solid fa-star' };
  return make('li', {}, s.img ? make('img', { src: s.img, alt: '' }) : make('i', { className: s.icon }), make('span', { textContent: s.name }));
}
function openFolder(i) {
  const f = folders[i], grid = $('#fv-grid');
  $('#fv-title').textContent = f.name;
  grid.replaceChildren(...(f.works.length ? f.works.map(w => make('figure', { className: 'gw' },
    make('div', { className: 'pic' }, make('img', { src: w.img, alt: w.title, loading: 'lazy' })),
    make('b', { textContent: w.title }),
    make('p', { className: 'gc', textContent: w.concept }),
    make('h5', { textContent: 'Program' }),
    make('ul', { className: 'skills small' }, ...w.apps.map(skillLi))
  )) : [make('p', { className: 'gc', textContent: 'Coming soon' })]));
  const v = $('#folder-view'); v.hidden = false; v.scrollTop = 0;
  document.body.style.overflow = 'hidden'; $('#fv-back').focus();
}
$$('.folder').forEach(b => {
  b.addEventListener('click', () => { opener = b; openFolder(+b.dataset.i); });
});

/* ---------- ข้อความบนบัตรให้พอดีบรรทัดเดียว ---------- */
function fitText() {
  $$('.fit').forEach(el => {
    el.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth && fs > 7) { fs -= .5; el.style.fontSize = fs + 'px'; }
  });
}
fitText(); addEventListener('load', fitText); document.fonts?.ready.then(fitText);

/* ======================================================================
   เอฟเฟคหัวข้อ: About (Graphic / ข้อความ / Skills) + หัวข้อ Graphic Design + โฟลเดอร์
   เลื่อนเข้า = เล่นเข้า, เลื่อนผ่านไป = เล่นออก, เลื่อนกลับมา = เล่นซ้ำ
   ====================================================================== */
(() => {
  if (calm) return;
  const COLORS = ['#ff2ea6', '#8a3dff', '#4356ff', '#19d3f0', '#ffd23f', '#3ddc84', '#ff7a3d'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const TRI = 'polygon(50% 0,100% 100%,0 100%)', DIA = 'polygon(50% 0,100% 50%,50% 100%,0 50%)';
  const afterIntro = fn => window.__introDone ? fn() : addEventListener('introdone', fn, { once: true });
  const fin = a => a.finished.catch(() => { });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const cancelAll = el => el.getAnimations({ subtree: true }).forEach(a => a.cancel());

  function watch(el, fx, th = .35, ex = .12) {
    let st = 'hidden';
    new IntersectionObserver(es => {
      const e = es[es.length - 1], r = e.intersectionRatio;
      if (r >= th) { if (st !== 'shown') { st = 'shown'; afterIntro(() => { if (st === 'shown') fx.enter(); }); } }
      else if (r <= ex) {
        if (e.boundingClientRect.top < 0) { if (st === 'shown') { st = 'gone'; if (window.__introDone) fx.exit(); } }
        else if (r <= .12 && st !== 'hidden') { st = 'hidden'; fx.reset(); }
      }
    }, { threshold: [0, .12, ex, th].sort((x, y) => x - y) }).observe(el);
  }

  function letters(el, cls) {
    const text = el.textContent.trim(); el.setAttribute('aria-label', text); el.textContent = '';
    el.classList.remove('reveal'); el.classList.add(cls);
    const list = []; let word = null;
    [...text].forEach(c => {
      if (c === ' ') { word = null; el.appendChild(document.createTextNode(' ')); return; }
      if (!word) { word = make('span', { className: 'wd' }); el.appendChild(word); }
      const sp = make('span', { className: 'ch' });
      sp.setAttribute('aria-hidden', 'true');
      list.push({ c, sp }); word.appendChild(sp);
    });
    return { text, list };
  }

  /* ---------- 1) เลขาคณิต -> ตัวอักษร / แตกกระจายตอนออก ---------- */
  function morphHeading(el) {
    const { list } = letters(el, 'mh');
    list.forEach(({ c, sp }, i) => {
      sp.append(make('span', { className: 'g', textContent: c }));
      const s = make('span', { className: 's' });
      const k = i % 4; s.style.background = COLORS[(i * 3) % COLORS.length];
      s.style.boxShadow = `0 0 14px ${COLORS[(i * 3) % COLORS.length]}`;
      if (k === 0) s.style.borderRadius = '50%'; else if (k === 1) s.style.clipPath = TRI; else if (k === 3) s.style.clipPath = DIA;
      sp.append(s);
    });
    const enter = () => {
      cancelAll(el);
      list.forEach(({ sp }, i) => {
        const g = sp.firstChild, s = sp.lastChild, d = i * 75, k = i % 4;
        s.animate([
          { opacity: 0, transform: 'scale(0) rotate(-120deg)' },
          { opacity: 1, transform: 'scale(1.25) rotate(0deg)', offset: .28 },
          { opacity: 1, transform: 'scale(1) rotate(200deg)', borderRadius: k === 2 ? '50%' : undefined, offset: .6 },
          { opacity: 0, transform: 'scale(.2) rotate(380deg)', borderRadius: '50%' }
        ], { duration: 1000, delay: d, easing: 'ease-in-out', fill: 'both' });
        g.animate([
          { opacity: 0, transform: 'scale(.3) rotate(-25deg)', filter: 'blur(8px)', offset: 0 },
          { opacity: 0, transform: 'scale(.3) rotate(-25deg)', filter: 'blur(8px)', offset: .5 },
          { opacity: 1, transform: 'scale(1) rotate(0deg)', filter: 'blur(0)', offset: 1 }
        ], { duration: 1000, delay: d, easing: 'ease-out', fill: 'both' });
      });
    };
    const exit = () => {
      cancelAll(el);
      list.forEach(({ sp }, i) => {
        const g = sp.firstChild; sp.lastChild.style.opacity = 0;
        g.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.3)' }], { duration: 260, delay: i * 30, fill: 'both' });
        for (let n = 0; n < 6; n++) {
          const sh = make('span', { className: 'shard' }), z = rnd(6, 17), col = COLORS[(Math.random() * COLORS.length) | 0], k = n % 3;
          Object.assign(sh.style, { width: z + 'px', height: z + 'px', margin: -z / 2 + 'px 0 0 ' + -z / 2 + 'px', background: col, boxShadow: `0 0 10px ${col}` });
          if (k === 0) sh.style.borderRadius = '50%'; else if (k === 1) sh.style.clipPath = TRI;
          sp.append(sh);
          const ang = rnd(0, Math.PI * 2), dist = rnd(50, 170);
          const a = sh.animate([
            { opacity: 1, transform: 'translate(0,0) scale(1) rotate(0)' },
            { opacity: 1, transform: `translate(${Math.cos(ang) * dist * .6}px,${Math.sin(ang) * dist * .6}px) scale(1) rotate(${rnd(-200, 200)}deg)`, offset: .5 },
            { opacity: 0, transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist + 30}px) scale(.1) rotate(${rnd(-400, 400)}deg)` }
          ], { duration: rnd(700, 1100), delay: i * 30, easing: 'ease-out', fill: 'both' });
          fin(a).then(() => sh.remove());
        }
      });
    };
    const reset = () => { cancelAll(el); $$('.shard', el).forEach(s => s.remove()); list.forEach(({ sp }) => { sp.lastChild.style.opacity = ''; }); };
    watch(el, { enter, exit, reset }, .5, .6);
  }

  /* ---------- 2) พิมพ์ข้อความเร็ว ๆ ---------- */
  function typeBlock(box) {
    const items = $$('p', box).map(p => {
      const text = p.textContent.trim(); p.textContent = '';
      const a = make('span'), b = make('span', { textContent: text }); b.style.visibility = 'hidden';
      p.append(a, b); return { p, a, b, text };
    });
    let tok = 0;
    const set = (it, n) => { it.a.textContent = it.text.slice(0, n); it.b.textContent = it.text.slice(n); };
    const reset = () => { tok++; items.forEach(it => { set(it, 0); it.p.classList.remove('typing'); }); };
    const enter = () => {
      reset(); const my = ++tok, total = items.reduce((n, it) => n + it.text.length, 0), t0 = performance.now(), speed = 560;
      const step = now => {
        if (my !== tok) return;
        let left = Math.floor((now - t0) * speed / 1000);
        items.forEach(it => {
          const n = Math.max(0, Math.min(it.text.length, left)); left -= it.text.length; set(it, n);
          it.p.classList.toggle('typing', n > 0 && n < it.text.length);
        });
        if ((now - t0) * speed / 1000 < total) requestAnimationFrame(step);
        else items.forEach(it => { set(it, it.text.length); it.p.classList.remove('typing'); });
      };
      requestAnimationFrame(step);
    };
    watch(box, { enter, exit: reset, reset }, .3);
  }

  /* ---------- 3) ผุดทีละอัน (โปรแกรม / โฟลเดอร์) ---------- */
  function stagger(container, sel, wait = 0) {
    const els = $$(sel, container); els.forEach(e => { e.classList.remove('reveal'); e.classList.add('stg'); });
    const set = (step, on) => { els.forEach((e, i) => e.style.setProperty('--d', (i * step).toFixed(2) + 's')); void container.offsetWidth; els.forEach(e => e.classList.toggle('on', on)); };
    let tm; const clr = () => clearTimeout(tm);
    watch(container, { enter: () => { clr(); tm = setTimeout(() => set(.1, true), wait); }, exit: () => { clr(); set(.08, false); }, reset: () => { clr(); set(0, false); } }, .25);
  }

  /* ---------- 4) หัวข้อ Graphic Design: เมาส์ลากเส้น -> ตัวอักษรเด้งขึ้น -> เมาส์กลายเป็นจุด i ---------- */
  function measureDot(g) {
    const cs = getComputedStyle(g), size = parseFloat(cs.fontSize);
    const cv = document.createElement('canvas'), W = Math.ceil(size * 1.2), H = Math.ceil(size * 2), b = Math.round(size * 1.3);
    cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; cx.textBaseline = 'alphabetic'; cx.fillStyle = '#000'; cx.fillText('i', size * .15, b);
    const m = cx.measureText('i'), asc = m.fontBoundingBoxAscent || size * .95, desc = m.fontBoundingBoxDescent || size * .25;
    const lh = parseFloat(cs.lineHeight) || size * 1.2, baseBox = (lh - (asc + desc)) / 2 + asc;
    const data = cx.getImageData(0, 0, W, H).data, rows = [];
    for (let y = 0; y < H; y++) { let ink = false; for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 60) { ink = true; break; } rows.push(ink); }
    const runs = []; let s = -1;
    rows.forEach((v, y) => { if (v && s < 0) s = y; if (!v && s >= 0) { runs.push([s, y - 1]); s = -1; } });
    let d0, d1, s0;
    if (runs.length >= 2) { d0 = runs[0][0]; d1 = runs[0][1]; s0 = runs[1][0]; } else { d0 = b - size * .78; d1 = b - size * .62; s0 = b - size * .55; }
    const toBox = y => baseBox + (y - b);
    return { cut: toBox((d1 + s0) / 2), dotMid: toBox((d0 + d1) / 2), base: baseBox };
  }

  function titleDraw(el) {
    const { text, list } = letters(el, 'dt');
    const li = list.map(l => l.c).lastIndexOf('i'); let idl = null;
    list.forEach(({ c, sp }, i) => {
      sp.append(make('span', { className: 'g', textContent: c }));
      if (i === li) { sp.classList.add('idl'); idl = { sp, g: sp.firstChild, dot: make('span', { className: 'g dotp', textContent: 'i' }) }; sp.append(idl.dot); }
    });
    const ul = make('div', { className: 'fxu' });
    const cur = make('div', { className: 'fxc', innerHTML: '<svg viewBox="0 0 26 34" width="26" height="34"><path d="M2 2 L2 27 L8.5 21 L13 31.5 L17.5 29.5 L13 19.5 L22 19.5 Z" fill="#fff" stroke="#14061f" stroke-width="2" stroke-linejoin="round"/></svg>' });
    el.append(ul, cur);
    let tok = 0;
    const clear = () => { tok++; cancelAll(el); $$('.tri', el).forEach(x => x.remove()); ul.style.cssText = ''; cur.style.cssText = ''; if (idl) { idl.g.style.clipPath = ''; idl.dot.style.clipPath = ''; } };

    async function enter() {
      clear(); const my = tok, ok = () => my === tok;
      try { await document.fonts.ready; } catch (e) { }
      if (!ok()) return;
      let md = null; if (idl) { md = measureDot(idl.g); const h = idl.sp.getBoundingClientRect().height; idl.g.style.clipPath = `inset(${md.cut}px 0 0 0)`; idl.dot.style.clipPath = `inset(0 0 ${h - md.cut}px 0)`; idl.dot.style.transformOrigin = `50% ${md.dotMid}px`; }
      const tr = el.getBoundingClientRect(), rs = list.map(l => l.sp.getBoundingClientRect());
      const L = Math.min(...rs.map(r => r.left)) - tr.left, R = Math.max(...rs.map(r => r.right)) - tr.left;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      const base = rs[0].top - tr.top + (md ? md.base : fs); const Y = base + fs * .16;
      Object.assign(ul.style, { left: L + 'px', top: Y - 2 + 'px', width: R - L + 'px' });
      const move = (x0, y0, x1, y1, dur, ease) => cur.animate([{ translate: `${x0}px ${y0}px` }, { translate: `${x1}px ${y1}px` }], { duration: dur, easing: ease, fill: 'both' });
      cur.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: 'both' });
      await fin(move(L - 170, Y + 110, L, Y, 750, 'cubic-bezier(.2,.8,.3,1)')); if (!ok()) return;
      await fin(cur.animate([{ translate: `${L}px ${Y}px`, scale: 1 }, { translate: `${L}px ${Y}px`, scale: .85 }], { duration: 120, fill: 'both' })); if (!ok()) return;
      const dragT = 1000;
      cur.animate([{ translate: `${L}px ${Y}px`, scale: .85 }, { translate: `${R}px ${Y}px`, scale: .85 }], { duration: dragT, easing: 'ease-in-out', fill: 'both' });
      await fin(ul.animate([{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1 }], { duration: dragT, easing: 'ease-in-out', fill: 'both' })); if (!ok()) return;
      cur.animate([{ translate: `${R}px ${Y}px`, scale: .85 }, { translate: `${R}px ${Y}px`, scale: 1 }], { duration: 120, fill: 'both' });
      let last;
      list.forEach(({ sp }, i) => {
        last = sp.animate([
          { opacity: 0, transform: 'translateY(.3em) scale(.2)' },
          { opacity: 1, transform: 'translateY(-.28em) scale(1.15)', offset: .55 },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ], { duration: 520, delay: i * 70, easing: 'cubic-bezier(.3,.9,.4,1)', fill: 'both' });
      });
      await fin(last); if (!ok()) return;
      await sleep(150); if (!ok()) return;
      const fade = ul.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 550, fill: 'both' });
      if (idl) {
        const r = idl.sp.getBoundingClientRect(), t2 = el.getBoundingClientRect(), dx = r.left - t2.left + r.width / 2, dy = r.top - t2.top + md.dotMid;
        await fin(move(R, Y, dx + 3, dy + 3, 850, 'ease-in-out')); if (!ok()) return;
        idl.dot.animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1.35)', offset: .55 }, { opacity: 1, transform: 'scale(1)' }], { duration: 600, easing: 'ease-out', fill: 'both' });
        await fin(cur.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'both' }));
      } else await fin(cur.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'both' }));
      await fade.finished.catch(() => { });
    }

    function exit() {
      tok++; const my = tok; cancelAll(el); ul.style.opacity = 0; cur.style.opacity = 0;
      const tr = el.getBoundingClientRect(), rs = list.map(l => l.sp.getBoundingClientRect());
      const cx = (Math.min(...rs.map(r => r.left)) + Math.max(...rs.map(r => r.right))) / 2, cy = rs[0].top + rs[0].height / 2;
      const P = [[cx, cy - 62], [cx + 72, cy + 44], [cx - 72, cy + 44]], n = list.length, pts = [];
      for (let k = 0; k < n; k++) { const t = (k / n) * 3, e = Math.floor(t), f = t - e, a = P[e % 3], b = P[(e + 1) % 3]; pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
      list.forEach(({ sp }, i) => {
        const r = rs[i], dx = pts[i][0] - (r.left + r.width / 2), dy = pts[i][1] - (r.top + r.height / 2);
        sp.animate([
          { opacity: 1, transform: 'translate(0,0) scale(1) rotate(0)' },
          { opacity: 1, transform: `translate(${dx}px,${dy}px) scale(.42) rotate(${rnd(-25, 25)}deg)`, offset: .5 },
          { opacity: 1, transform: `translate(${dx}px,${dy}px) scale(.42) rotate(0)`, offset: .62 },
          { opacity: 0, transform: `translate(${dx}px,${dy + 90}px) scale(.12) rotate(0)` }
        ], { duration: 1400, delay: i * 12, easing: 'ease-in-out', fill: 'both' });
      });
    }
    watch(el, { enter, exit, reset: clear }, .5, .6);
  }


  /* ---------- เอฟเฟคเสริมหัวข้อ Welcome: วงคลื่น + ละอองดาว + แสงวิ่งผ่านตัวอักษร + ดาวหาง + เส้นเรืองแสง ---------- */
  function welcomeExtras(wl) {
    const sec = wl.closest('.welcome') || wl.parentElement, layer = make('div', { className: 'wfx' });
    sec.append(layer);
    const gl = () => $$('.ch>.g', wl), N = () => gl().length;
    const line = make('i', { className: 'wline' }); layer.append(line);
    const center = () => { const a = sec.getBoundingClientRect(), b = wl.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height, bottom: b.bottom - a.top }; };
    let timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const clear = () => { timers.forEach(clearTimeout); timers = []; layer.querySelectorAll('.fxp').forEach(n => n.remove()); wl.classList.remove('live'); line.getAnimations().forEach(a => a.cancel()); line.style.opacity = 0; };
    clear();
    const add = (cls, css) => { const n = make('i', { className: 'fxp ' + cls }); Object.assign(n.style, css); layer.append(n); return n; };

    const enter = () => {
      clear(); const c = center(), T = (N() - 1) * 75 + 1000;
      // 1) วงคลื่นแผ่ออกจากกลางหัวข้อ
      [0, 260, 520].forEach((dl, i) => {
        const r = add('wring', { left: c.x + 'px', top: c.y + 'px', borderColor: ['#ff2ea6', '#8a3dff', '#19d3f0'][i] });
        fin(r.animate([{ opacity: .9, transform: 'translate(-50%,-50%) scale(.05)' }, { opacity: 0, transform: `translate(-50%,-50%) scale(${Math.max(c.w * 1.05, 380) / 240})` }], { duration: 1500, delay: dl, easing: 'cubic-bezier(.1,.7,.2,1)', fill: 'both' })).then(() => r.remove());
      });
      // 2) ละอองดาวพุ่งออก
      for (let i = 0; i < 34; i++) {
        const z = rnd(4, 11), col = COLORS[i % COLORS.length], ang = rnd(0, 6.283), dist = rnd(.25, .62) * c.w * rnd(.6, 1) + 60;
        const st = add('wspark', { left: c.x + 'px', top: c.y + 'px', width: z + 'px', height: z + 'px', background: col, boxShadow: `0 0 12px ${col}` });
        if (i % 3 === 0) st.style.borderRadius = '50%'; else if (i % 3 === 1) st.style.clipPath = DIA;
        fin(st.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(0)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1.2)', offset: .12 },
        { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px),calc(-50% + ${Math.sin(ang) * dist * .55}px)) scale(.2) rotate(${rnd(-300, 300)}deg)` }],
          { duration: rnd(1100, 1900), delay: rnd(0, 500), easing: 'ease-out', fill: 'both' })).then(() => st.remove());
      }
      // 3) แสงวิ่งผ่านตัวอักษรทีละตัว
      later(() => gl().forEach((g, i) => g.animate([
        { filter: 'brightness(1) drop-shadow(0 0 0 #19d3f000)', transform: 'translateY(0) scale(1)' },
        { filter: 'brightness(2.2) drop-shadow(0 0 14px #19d3f0)', transform: 'translateY(-9px) scale(1.08)', offset: .35 },
        { filter: 'brightness(1) drop-shadow(0 0 0 #19d3f000)', transform: 'translateY(0) scale(1)' }
      ], { duration: 700, delay: i * 70, easing: 'ease-in-out' })), T + 100);
      // 4) ดาวหางพาดผ่าน
      [0, 1].forEach(k => later(() => {
        const y = c.y + (k ? .35 : -.4) * c.h, cm = add('wcomet', { top: y + 'px', left: '0px', width: '220px' });
        const from = k ? c.x + c.w * .75 : c.x - c.w * .75;
        fin(cm.animate([{ opacity: 0, transform: `translate(${from}px,0) rotate(${k ? 200 : -12}deg)` }, { opacity: 1, offset: .15 }, { opacity: 0, transform: `translate(${from + (k ? -1 : 1) * c.w * 1.1}px,${k ? -40 : 50}px) rotate(${k ? 200 : -12}deg)` }],
          { duration: 1100, easing: 'ease-in', fill: 'both' })).then(() => cm.remove());
      }, T - 200 + k * 380));
      // 5) เส้นเรืองแสงใต้หัวข้อ ขยายจากกลาง
      later(() => {
        line.style.top = c.bottom + 4 + 'px'; line.style.left = c.x + 'px'; line.style.opacity = 1;
        line.animate([{ transform: 'translateX(-50%) scaleX(0)' }, { transform: 'translateX(-50%) scaleX(1)' }], { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
        line.style.width = Math.min(c.w * .7, 620) + 'px';
      }, T - 300);
      // 6) หายใจเรืองแสงเบาๆ ต่อเนื่อง
      later(() => wl.classList.add('live'), T + 900);
    };
    const exit = () => {
      wl.classList.remove('live'); const c = center();
      line.animate([{ transform: 'translateX(-50%) scaleX(1)', opacity: 1 }, { transform: 'translateX(-50%) scaleX(0)', opacity: 0 }], { duration: 500, fill: 'both' });
      for (let i = 0; i < 18; i++) {
        const z = rnd(3, 8), col = COLORS[i % COLORS.length];
        const st = add('wspark', { left: c.x + rnd(-.45, .45) * c.w + 'px', top: c.y + 'px', width: z + 'px', height: z + 'px', background: col, boxShadow: `0 0 10px ${col}`, borderRadius: '50%' });
        fin(st.animate([{ opacity: 1, transform: 'translate(-50%,-50%)' }, { opacity: 0, transform: `translate(-50%,${rnd(60, 190)}px) scale(.2)` }], { duration: rnd(700, 1300), delay: rnd(0, 250), easing: 'ease-in', fill: 'both' })).then(() => st.remove());
      }
    };
    watch(wl, { enter, exit, reset: clear }, .5, .6);
  }

  /* ---------- เริ่มใช้งาน ---------- */
  const wl = $('#welcome .wl'); if (wl) { morphHeading(wl); welcomeExtras(wl); }
  const k = $('.about .kicker'), h3 = $('.about-box h3'), ab = $('.about-box'), sk = $('.about-box .skills');
  if (k) morphHeading(k);
  if (h3) morphHeading(h3);
  if (ab) { const ps = $$('p', ab); if (ps.length) { const wrap = make('div', { className: 'about-text' }); ps[0].before(wrap); ps.forEach(p => wrap.append(p)); typeBlock(wrap); } }
  if (sk) stagger(sk, 'li');
  const gt = $('#graphic .title'); if (gt) titleDraw(gt);
  const fo = $('#graphic .folders'); if (fo) stagger(fo, '.folder', 2600);
})();


/* ===== แถบความคืบหน้าการเลื่อน + เมนูไฮไลต์ตามหัวข้อที่อ่านอยู่ (เบา ใช้ได้ทุกเครื่อง) ===== */
(() => {
  const bar = document.createElement('div'); bar.id = 'prog'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  let tick = false;
  const upd = () => { tick = false; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const map = new Map(); links.forEach(a => { const id = a.getAttribute('href').slice(1), el = document.getElementById(id); if (el) map.set(el, a); });
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); map.get(e.target).classList.add('on'); } });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, el) => io.observe(el));
})();

/* ======================================================================
   ลูกเล่นเสริมแบบเบา (ไม่แลค): แถบความคืบหน้า, เมนูไฮไลต์ตามส่วนที่อยู่, แสงตามเมาส์บนการ์ด,
   เส้นคั่นส่วน, ปุ่มกลับขึ้นบน — ทุกอย่างใช้ transform/opacity, ปิดเองเมื่อเครื่องเบาหรือเลือกลดแอนิเมชัน
   ====================================================================== */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lite = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const mk = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };

  // 1) แถบความคืบหน้าการเลื่อน
  const bar = mk('div', 'sp-bar'); bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  // 6) ปุ่มกลับขึ้นบน
  const up = mk('button', 'sp-up', '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l5 9h-3.4v6h-3.2v-6H7z" fill="currentColor"/></svg>');
  up.type = 'button'; up.setAttribute('aria-label', 'กลับขึ้นบน'); document.body.append(up);
  up.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      tick = false;
      const h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      up.classList.toggle('show', y > innerHeight * .8);
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 2) เมนูไฮไลต์ตามส่วนที่กำลังดู
  const links = [...document.querySelectorAll('.nav a[href^="#"]')], map = new Map();
  links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) map.set(s, a); });
  if (map.size && 'IntersectionObserver' in window) {
    const vis = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => vis.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
      let best = null, bv = 0; vis.forEach((v, k) => { if (v > bv) { bv = v; best = k; } });
      links.forEach(a => a.classList.toggle('now', best && map.get(best) === a));
    }, { rootMargin: '-35% 0px -35% 0px', threshold: [0, .1, .3, .6, 1] });
    map.forEach((_, s) => io.observe(s));
  }

  // 4) เส้นคั่นส่วนที่มีดาว
  ['graphic', 'motion', 'animation', 'art'].forEach(id => {
    const s = document.getElementById(id); if (!s) return;
    const d = mk('div', 'sdiv reveal', '<i></i><b>✦</b><i></i>'); d.setAttribute('aria-hidden', 'true'); s.before(d);
  });

  // 3) แสงตามเมาส์บนการ์ด (เฉพาะเครื่องที่มีเมาส์ และไม่ใช่เครื่องเบา)
  if (fine && !lite) {
    document.querySelectorAll('.screen, .work, .art-card .pic').forEach(el => {
      el.classList.add('spot');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    });
  }
})();

/* ======================================================================
   ลูกเล่นเพิ่ม (เบา): ตัวอักษรวิ่งบอกสิ่งที่ทำ, ลูกศร SCROLL, เนบิวลาขยับตามการเลื่อน,
   ยานบินผ่านท้ายหน้า, การ์ดลอยเมื่อชี้  — ใช้ transform/opacity, เครื่องเบาจะปิดส่วนที่หนักเอง
   ====================================================================== */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const mk = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };
  const ROLES = ['Graphic Design', 'Motion Graphic', '2D Animation', '2D Art'];

  // 1) บรรทัดย่อยใต้ Welcome: พิมพ์ → ค้าง → ลบ วนไปทีละสิ่งที่ทำ
  const wl = document.querySelector('#welcome .wl');
  if (wl) {
    const sub = mk('p', 'wsub'); sub.setAttribute('aria-label', ROLES.join(' · '));
    const txt = mk('span', 'wsub-t'); sub.append(txt, mk('span', 'wsub-c')); wl.after(sub);
    if (calm) { txt.textContent = ROLES.join(' · '); }
    else {
      let ri = 0, ci = 0, dir = 1, on = true;
      new IntersectionObserver(es => { on = es[es.length - 1].isIntersecting; }, { threshold: 0 }).observe(sub);
      const step = () => {
        if (!on || document.hidden) return setTimeout(step, 600);
        const w = ROLES[ri];
        if (dir > 0) { ci++; txt.textContent = w.slice(0, ci); if (ci >= w.length) { dir = -1; return setTimeout(step, 1700); } return setTimeout(step, 70); }
        ci--; txt.textContent = w.slice(0, Math.max(ci, 0));
        if (ci <= 0) { dir = 1; ri = (ri + 1) % ROLES.length; return setTimeout(step, 350); }
        setTimeout(step, 32);
      };
      addEventListener('introdone', () => setTimeout(step, 2600), { once: true });
      if (window.__introDone) setTimeout(step, 2600);
    }
  }

  // 2) ลูกศร SCROLL ใต้ Welcome (หายเมื่อเริ่มเลื่อน)
  const sec = document.getElementById('welcome');
  if (sec) {
    const h = mk('div', 'shint', '<span class="mouse"><i></i></span><em>SCROLL</em><span class="chev"></span>');
    h.setAttribute('aria-hidden', 'true'); sec.append(h);
    const chk = () => h.classList.toggle('gone', scrollY > 60);
    addEventListener('scroll', chk, { passive: true }); chk();
  }

  // 3) เนบิวลาหลังเว็บ ขยับช้ากว่าการเลื่อนเล็กน้อย (เครื่องเบา/ลดการเคลื่อนไหวจะไม่ใช้)
  if (!calm && !lite && !document.getElementById('bg-video')) {
    const a = mk('div', 'neb a'), b = mk('div', 'neb b'); document.body.prepend(b); document.body.prepend(a);
    let tick = false;
    const mv = () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; const y = scrollY; a.style.transform = `translate3d(0,${-y * .06}px,0)`; b.style.transform = `translate3d(0,${y * .09}px,0)`; }); };
    addEventListener('scroll', mv, { passive: true });
  }

  // 4) ยานบินผ่านท้ายหน้าตอนเลื่อนถึง
  const ft = document.querySelector('footer');
  if (ft && !calm) {
    const rk = mk('span', 'frocket', '<svg viewBox="0 0 64 24" width="64" height="24"><defs><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stop-color="#ff2ea6" stop-opacity="0"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><path d="M0 12H20" stroke="url(#fl)" stroke-width="5" stroke-linecap="round"/><path d="M20 5l22 0q14 1 22 7q-8 6-22 7l-22 0q3-7 0-14z" fill="#fff"/><path d="M28 8h10v8H28z" fill="#8a3dff"/><circle cx="48" cy="12" r="3.2" fill="#19d3f0"/><path d="M20 5l-5-3v6zM20 19l-5 3v-6z" fill="#ff2ea6"/></svg>');
    rk.setAttribute('aria-hidden', 'true'); ft.append(rk);
    let busy = false;
    new IntersectionObserver(es => {
      if (!es[es.length - 1].isIntersecting || busy) return; busy = true;
      const W = ft.clientWidth;
      rk.animate([{ transform: `translateX(-90px)`, opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .88 }, { transform: `translateX(${W + 40}px)`, opacity: 0 }], { duration: Math.max(2600, W * 2.2), easing: 'ease-in-out' }).finished.catch(() => { }).then(() => setTimeout(() => { busy = false; }, 6000));
    }, { threshold: .6 }).observe(ft);
  }
})();

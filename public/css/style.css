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
  const stage = $('#badge-stage'), badge = $('#badge'), card = $('#card3d'), L = $('#strap-l'), R = $('#strap-r');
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
    if (!started && inView && window.__introDone) { started = true; stage.classList.add('dropped'); vx = calm ? 0 : 260; if (calm) y = 0; }
    if (started && !drag) {
      vx += (-38 * x - 2.1 * vx) * dt; vy += (-110 * y - 9 * vy) * dt;
      x += vx * dt; y += vy * dt;
      vr += (55 * (target - ry) - 8.5 * vr) * dt; ry += vr * dt;
    }
    const angle = -x * .09, cx = stage.clientWidth / 2, top = REST + y;
    badge.style.transform = `translate(${x}px,${top}px) rotate(${angle}deg)`;
    card.style.transform = `rotateY(${ry}deg)`;
    const ex = cx + x, ey = top - 18, my = (ey - 80) / 2;
    L.setAttribute('d', `M${cx - 62} -90 Q${cx - 40 + x * .2} ${my} ${ex - 6} ${ey}`);
    R.setAttribute('d', `M${cx + 62} -90 Q${cx + 40 + x * .2} ${my} ${ex + 6} ${ey}`);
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

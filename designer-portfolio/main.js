// Small progressive enhancements. The page reads fine with this file disabled.
const motionOK = document.documentElement.classList.contains('motion-ok');

// Photo that fails to load becomes the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => {
  img.parentElement.classList.add('is-empty'); img.remove();
}, { once: true }));

// Reveal-once observer: word rise, bar charts, quote lines.
if (motionOK) {
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });

  document.querySelectorAll('[data-word-rise]').forEach((el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="wr-w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    el.classList.add('wr-ready');
    io.observe(el);
  });
  document.querySelectorAll('[data-bars], .quote').forEach((el) => io.observe(el));
}

// Horizontal rail: pins on desktop and scrubs sideways with vertical scroll.
(() => {
  const rail = document.querySelector('.rail');
  if (!rail) return;
  const pin = rail.querySelector('.rail-pin'), track = rail.querySelector('.rail-track');
  const now = rail.querySelector('.rail-now'), n = track.children.length;
  const mq = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
  let dist = 0, ticking = false;
  const update = () => {
    ticking = false;
    if (!rail.classList.contains('is-pinned')) return;
    const p = dist ? Math.min(1, Math.max(0, -rail.getBoundingClientRect().top / dist)) : 0;
    track.style.transform = 'translate3d(' + (-p * dist) + 'px,0,0)';
    if (now) now.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, '0');
  };
  const measure = () => {
    const pinned = rail.classList.contains('is-pinned');
    dist = pinned ? Math.max(0, track.scrollWidth - pin.clientWidth) : 0;
    rail.style.height = pinned ? 'calc(100svh + ' + dist + 'px)' : '';
    update();
  };
  const set = () => {
    rail.classList.toggle('is-pinned', mq.matches);
    if (!mq.matches) track.style.transform = '';
    measure();
  };
  // Swipe mode: the counter follows the native scroll position.
  track.addEventListener('scroll', () => {
    if (rail.classList.contains('is-pinned') || !now) return;
    const max = track.scrollWidth - track.clientWidth;
    const p = max ? track.scrollLeft / max : 0;
    now.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, '0');
  }, { passive: true });
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  mq.addEventListener('change', set);
  track.addEventListener('focusin', (e) => {
    const item = e.target.closest('.rail-item');
    if (!item || !rail.classList.contains('is-pinned')) return;
    const x = Math.min(dist, Math.max(0, item.offsetLeft - innerWidth * 0.06));
    scrollTo({ top: rail.getBoundingClientRect().top + scrollY + x, behavior: 'instant' });
  });
  set();
})();

// Pinned image sequence: one photo per ~3 wheel notches.
(() => {
  const seq = document.querySelector('.seq');
  if (!seq) return;
  const frames = [...seq.querySelectorAll('.seq-frame')], now = seq.querySelector('.seq-now');
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  const NOTCH = 100;
  let step = 300, idx = -1, ticking = false;
  const show = (i) => {
    if (i === idx) return;
    idx = i;
    frames.forEach((f, k) => f.classList.toggle('is-on', k === i));
    if (now) now.textContent = String(i + 1).padStart(2, '0');
  };
  const update = () => {
    ticking = false;
    if (!seq.classList.contains('is-pinned')) return;
    const y = -seq.getBoundingClientRect().top;
    show(Math.min(frames.length - 1, Math.max(0, Math.floor(y / step))));
  };
  const measure = () => {
    step = (parseFloat(getComputedStyle(seq).getPropertyValue('--scrolls-per-image')) || 3) * NOTCH;
    seq.style.height = seq.classList.contains('is-pinned') ? 'calc(100svh + ' + step * frames.length + 'px)' : '';
    update();
  };
  const set = () => {
    seq.classList.toggle('is-pinned', mq.matches);
    idx = -1;
    if (mq.matches) {
      show(0);
      frames.forEach((f) => { const img = f.querySelector('img'); if (img) img.loading = 'eager'; });
    } else frames.forEach((f) => f.classList.add('is-on'));
    measure();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure);
  mq.addEventListener('change', set);
  set();
})();

// Contact overlay (also the mobile menu).
(() => {
  const dlg = document.getElementById('contact');
  if (!dlg || !dlg.showModal) return;
  document.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', () => dlg.showModal()));
  dlg.querySelectorAll('[data-close-contact]').forEach((b) => b.addEventListener('click', () => dlg.close()));
})();

// Magnetic CTA.
if (motionOK && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .3 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)';
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

// Cursor follower: grows over links, says "View" over projects.
(() => {
  const c = document.querySelector('.cursor');
  if (!c || getComputedStyle(c).display === 'none') return;
  addEventListener('pointermove', (e) => {
    c.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    c.classList.add('is-on');
    const t = e.target.closest ? e.target : null;
    c.classList.toggle('is-view', !!(t && t.closest('[data-cursor="view"]')));
    c.classList.toggle('is-link', !!(t && t.closest('a, button')) && !c.classList.contains('is-view'));
  }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
})();

// Local time in Lisbon, in the footer.
(() => {
  const el = document.querySelector('.local-time');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 30000);
})();

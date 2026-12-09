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


// Photo stack: each process photo wipes up over the last as you scroll.
(() => {
  const seq = document.querySelector('.seq');
  if (!seq) return;
  const box = seq.querySelector('.seq-pin') || seq; // the element whose height sets the pinned run
  const frames = [...seq.querySelectorAll('.seq-frame')], now = seq.querySelector('.seq-now');
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let step = innerHeight, tail = 0, shown = -1, ticking = false;
  const update = () => {
    ticking = false;
    if (!seq.classList.contains('is-pinned')) return;
    const y = -box.getBoundingClientRect().top;
    // Frame k wipes in over the first 80% of its step; the rest is a short hold. Always moving with the scroll.
    const ins = frames.map((f, k) => (k === 0 ? 1 : clamp((y - (k - 1) * step) / (step * 0.8))));
    frames.forEach((f, k) => { f.style.setProperty('--in', ins[k].toFixed(4)); f.style.setProperty('--out', (ins[k + 1] || 0).toFixed(4)); });
    seq.style.setProperty('--seq-done', clamp(y / (step * (frames.length - 1) + tail)).toFixed(4));
    const cur = ins.reduce((a, v, k) => (v > 0.5 ? k : a), 0);
    if (cur !== shown && now) { shown = cur; now.textContent = String(cur + 1).padStart(2, '0'); }
  };
  const measure = () => {
    step = (parseFloat(getComputedStyle(seq).getPropertyValue('--seq-pace')) || 1) * innerHeight;
    tail = step * 0.4;
    box.style.height = seq.classList.contains('is-pinned') ? (innerHeight + step * (frames.length - 1) + tail) + 'px' : '';
    update();
  };
  const set = () => {
    seq.classList.toggle('is-pinned', mq.matches);
    if (mq.matches) frames.forEach((f) => { const img = f.querySelector('img'); if (img) img.loading = 'eager'; });
    else frames.forEach((f) => { f.style.removeProperty('--in'); f.style.removeProperty('--out'); });
    measure();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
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

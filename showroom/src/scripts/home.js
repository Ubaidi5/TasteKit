// The home page's own behaviour, inlined after the shared shell script. Every part works without it: the install
// panels show stacked, the copy buttons stay hidden, and the labs row still scrolls.
(() => {
  // Cards off screen render late (content-visibility), so a jump to an anchor further down can land a little off.
  // After the native jump, re-align until the target stops moving.
  const settle = (t, n = 0) => requestAnimationFrame(() => { const y = t.getBoundingClientRect().top; t.scrollIntoView();
    if (n < 6 && Math.abs(t.getBoundingClientRect().top - y) > 1) settle(t, n + 1); else if (n < 2) settle(t, n + 1); });
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href*="#"]'); if (!a || a.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '')) return;
    const t = a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (t && t.closest('main')) settle(t); });
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t && t.closest('main')) addEventListener('load', () => settle(t), { once: true }); }

  // Hover scroll is CSS (transform only). will-change is set only while a mouse is over a frame.
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.querySelectorAll('.frame').forEach((a) => {
    const img = a.querySelector('.shot img'); if (!img) return;
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && fine.matches) img.style.willChange = 'transform'; });
    const drop = () => { if (!a.matches(':hover')) img.style.willChange = ''; };
    img.addEventListener('transitionend', drop); img.addEventListener('transitioncancel', drop);
  });

  // A site with no still yet runs live in an iframe: loaded when near, scaled to the frame.
  const frames = [...document.querySelectorAll('.shot iframe')];
  if (frames.length) {
    const fit = (f) => { f.style.transform = 'scale(' + f.parentElement.clientWidth / 1440 + ')'; };
    const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target.firstElementChild)));
    const lio = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const f = e.target.firstElementChild; f.src = f.dataset.src; lio.unobserve(e.target); }), { rootMargin: '700px 0px' });
    frames.forEach((f) => { ro.observe(f.parentElement); lio.observe(f.parentElement); });
  }

  // Install tabs (WAI-ARIA tabs, automatic activation).
  const tabs = document.querySelector('[data-tabs]');
  if (tabs) {
    const list = tabs.querySelector('[role="tablist"]'), btns = [...list.querySelectorAll('[role="tab"]')];
    const panels = btns.map((b) => document.getElementById(b.getAttribute('aria-controls')));
    panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', btns[i].id); p.tabIndex = 0; p.hidden = i !== 0; });
    list.hidden = false; tabs.classList.add('is-on');
    const narrow = matchMedia('(max-width: 860px)');
    const orient = () => list.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
    orient(); narrow.addEventListener('change', orient);
    const select = (i, focus) => {
      btns.forEach((b, j) => { const on = i === j; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; panels[j].hidden = !on; });
      if (focus) { btns[i].focus(); btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
    list.addEventListener('keydown', (e) => {
      const i = btns.indexOf(document.activeElement); if (i < 0) return;
      const n = btns.length, to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); select((to + n) % n, true);
    });
  }

  // Copy buttons: the label says what lands on the clipboard; a live region says it happened.
  const status = document.querySelector('[data-copy-status]');
  document.querySelectorAll('[data-copy]').forEach((btn) => { btn.hidden = false; btn.addEventListener('click', () => {
    const code = btn.parentElement.querySelector('code'), label = btn.dataset.label;
    const done = (t, say) => { btn.textContent = t; btn.classList.toggle('is-done', t === 'Copied'); if (status) status.textContent = say;
      setTimeout(() => { btn.textContent = label; btn.classList.remove('is-done'); if (status) status.textContent = ''; }, 1800); };
    const pick = () => { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      done('Selected', 'Copy failed. The text is selected; press Control or Command and C.'); };
    if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(() => done('Copied', 'Copied to the clipboard.'), pick); else pick();
  }); });

  // Labs carousel: the buttons page the row; at either end the button is marked unavailable.
  const track = document.querySelector('[data-carousel-track]');
  if (track) {
    const wrap = document.querySelector('.car-btns'), [prev, next] = wrap.querySelectorAll('[data-car]');
    wrap.hidden = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    [prev, next].forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      track.scrollBy({ left: Number(b.dataset.car) * track.clientWidth * .8, behavior: still.matches ? 'auto' : 'smooth' });
    }));
    const items = track.children, ends = new Map([[items[0], prev], [items[items.length - 1], next]]);
    if ('IntersectionObserver' in window) {
      const eio = new IntersectionObserver((es) => es.forEach((e) => ends.get(e.target).setAttribute('aria-disabled', String(e.intersectionRatio > .9))), { root: track, threshold: [0, .9, 1] });
      ends.forEach((_, el) => eio.observe(el));
    }
  }
})();

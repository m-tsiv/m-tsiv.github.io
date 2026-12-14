/* Top blur band (styles.css, .top-blur): 44px taller than the header, which has one or two rows of cells and grows on the
   main page's hero; followed with a ResizeObserver, so nothing runs while scrolling unless the header itself changes size. */
(() => {
  const band = document.querySelector('.top-blur'), nav = document.querySelector('header nav');
  if (!band || !nav || !window.ResizeObserver) return;
  const fit = () => { band.style.setProperty('--top-blur-h', Math.round(nav.getBoundingClientRect().bottom + 44) + 'px'); };
  new ResizeObserver(fit).observe(nav);
  fit();
})();

/* Parallax fallback for browsers without scroll-driven animations (styles.css, .px / .px-frame).
   Same motion as the CSS version: progress 0 when the frame's top meets the bottom of the screen, 1 when its bottom leaves the
   top; the image's translate goes from --px-from to --px-to (% of its own height). Only frames on screen are updated, once per frame. */
(() => {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) return;
  const items = Array.from(document.querySelectorAll('.px')).map((img) => {
    const cs = getComputedStyle(img);
    return { img, frame: img.closest('.px-frame') || img.parentElement,
      a: parseFloat(cs.getPropertyValue('--px-from')) || 0, b: parseFloat(cs.getPropertyValue('--px-to')) || 0 };
  });
  if (!items.length) return;
  let raf = 0, still = false;
  function update() {
    raf = 0;
    // Motion off (prefs.js, or the system's Reduce Motion): images back in place once, then nothing to do until it is on again
    if (window.mtNoMotion && window.mtNoMotion()) { if (!still) { still = true; items.forEach((it) => { it.img.style.translate = ''; }); } return; }
    still = false;
    const vh = window.innerHeight;
    for (const it of items) {
      const r = it.frame.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      it.img.style.translate = '0 ' + (it.a + (it.b - it.a) * p).toFixed(3) + '%';
    }
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('mt-motion', queue);   // the Motion switch takes effect at once, not at the next scroll
  update();
})();

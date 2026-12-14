/* Loading screen (styles.css, last section): runs only when the inline script in <head> has set html.is-loading, i.e. on the first page
   opened in this browser tab. Frame 1 stays while the page loads (at least 0.6 s, at most 8 s), then: box closes vertically
   0.8 s → line shrinks to a square 0.7 s → short pause → the screen fades 0.5 s and is removed. About 2.5 s in all.
   With reduced motion the box does not move: the screen only fades. */
(() => {
  const root = document.documentElement, ld = document.querySelector('.loader');
  if (!ld) return;
  if (!root.classList.contains('is-loading')) { ld.remove(); return; }
  try { sessionStorage.setItem('mt-loaded', '1'); } catch (e) { /* private mode: shown on every page, still works */ }

  const box = ld.querySelector('.ld-box'), text = ld.querySelector('.ld-text');
  const fit = () => box.style.setProperty('--ld-tw', Math.ceil(text.getBoundingClientRect().width) + 'px');
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  const reduce = (window.mtNoMotion ? window.mtNoMotion() : matchMedia('(prefers-reduced-motion: reduce)').matches);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })));

  Promise.race([Promise.all([loaded, wait(600)]), wait(8000)]).then(async () => {
    if (!reduce) {
      ld.classList.add('is-closing');
      await wait(800);
      ld.classList.add('is-line');
      await wait(800);
    }
    ld.classList.add('is-out');
    root.classList.remove('is-loading');
    await wait(520);
    ld.remove();
  });
})();

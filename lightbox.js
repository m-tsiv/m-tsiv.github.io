/* Lightbox for case visuals (case.css, .lb).
   Markup hook: a.cs-zoom[data-lightbox] with href = full-size picture, data-w / data-h = its pixel size. Without script the
   link simply opens the picture. With script it opens in a modal <dialog>: the picture fitted to the screen (never upscaled),
   48px from the edges on desktop and 20px on phones (the page gutter), in a frame with corner squares and a close square.
   Closes on the cross, a click outside the picture or Esc; focus goes back to where it was opened from (the link, or a button
   that opened it through window.csLightbox.open(link), like the Key decisions zoom button). */
(() => {
  const links = Array.from(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'Image');
  dlg.innerHTML = '<figure class="cell cell-light lb-frame"><img alt="" decoding="async">' +
    '<button type="button" class="lb-close" aria-label="Close"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" ' +
    'stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M1 1l10 10M11 1 1 11"/></svg></button></figure>';
  document.body.appendChild(dlg);
  const frame = dlg.querySelector('.lb-frame'), img = frame.querySelector('img'), btn = frame.querySelector('.lb-close');
  let w = 0, h = 0, closing = 0, opener = null;

  function fit() {
    const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 48;
    const s = Math.min((window.innerWidth - 2 * g) / w, (window.innerHeight - 2 * g) / h, 1);
    img.style.width = Math.floor(w * s) + 'px';
    img.style.height = Math.floor(h * s) + 'px';
  }

  function open(a) {
    clearTimeout(closing);
    if (!dlg.open) opener = document.activeElement;
    w = +a.dataset.w || 1600; h = +a.dataset.h || 1000;
    const inner = a.querySelector('img.is-open') || a.querySelector('img');   // stacked pictures: the one shown
    img.src = a.href;
    img.alt = inner ? inner.alt : '';
    dlg.setAttribute('aria-label', a.getAttribute('aria-label') || 'Image');
    fit();
    document.documentElement.classList.add('lb-lock');
    if (!dlg.open) dlg.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('is-in')));
  }

  function close() {
    if (!dlg.open) return;
    dlg.classList.remove('is-in');
    const done = () => {
      dlg.close();
      document.documentElement.classList.remove('lb-lock');
      if (opener && opener !== document.body && document.contains(opener)) opener.focus({ preventScroll: true });
      opener = null;
    };
    closing = setTimeout(done, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300);
  }

  links.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   // new tab / window still works
    e.preventDefault();
    open(a);
  }));
  btn.addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  window.addEventListener('resize', () => { if (dlg.open) fit(); });
  window.csLightbox = { open };
})();

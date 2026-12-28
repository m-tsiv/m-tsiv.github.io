/* Lightbox for case visuals (case.css, .lb).
   Markup hook: a.cs-zoom[data-lightbox] with href = full-size picture, data-w / data-h = its pixel size. Without script the
   link simply opens the picture. With script it opens in a modal <dialog>: the picture fitted to the screen (never upscaled)
   in a frame with corner squares, the page gutter away from the top and bottom, with room at the sides for the controls
   (SIDE). The cross stands beside the frame at the top, exactly halfway between the frame and the right screen edge.
   Closes on the cross, a click outside the picture or Esc; focus goes back to where it was opened from (the link, or a button
   that opened it through window.csLightbox.open(link), like the Key decisions zoom button).

   Videos: a link whose href is an .mp4 (the Key decisions animations) opens it as a muted loop that plays at once; with
   Motion off (prefs.js) it waits on its first frame with the player's controls, so the visitor chooses to play it.

   Galleries: links inside one [data-lb-group] element (a Key decisions subsection) page through each other. The lightbox then
   shows an arrow beside the middle of each side, on the cross's line and mirrored on the left (also the arrow keys and a swipe
   on touch screens; the ends wrap round), and a little below the picture a separate caption container with the title and text of the link's own <figcaption> (its heading and
   paragraphs) and the counter ("1 / 3") on the right of the title line. The picture leaves room for the longest caption of the
   gallery, so paging moves neither it nor the arrows; the container itself is as tall as its own text. On closing,
   the group gets an lb:close event with the picture shown last, so the page can show it too. */
(() => {
  const links = Array.from(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  const chevron = (d) => '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="square" aria-hidden="true"><path d="' + d + '"/></svg>';
  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'Image');
  dlg.innerHTML = '<div class="lb-box"><figure class="cell cell-light lb-frame"><img alt="" decoding="async">' +
    '<video muted loop playsinline disablepictureinpicture preload="auto" hidden></video>' +
    '<button type="button" class="lb-close" aria-label="Close" autofocus>' + chevron('M1 1l10 10M11 1 1 11') + '</button>' +
    '<button type="button" class="lb-nav lb-prev" aria-label="Previous image">' + chevron('M8 1 3 6l5 5') + '</button>' +
    '<button type="button" class="lb-nav lb-next" aria-label="Next image">' + chevron('M4 1l5 5-5 5') + '</button></figure>' +
    '<div class="cell cell-light lb-cap"><div class="lb-cap-head"><h2 class="lb-cap-title"></h2><span class="lb-count" aria-live="polite"></span></div>' +
    '<div class="lb-cap-text"></div></div></div>';
  document.body.appendChild(dlg);
  const box = dlg.querySelector('.lb-box'), frame = dlg.querySelector('.lb-frame'), img = frame.querySelector('img');
  const vid = frame.querySelector('video');
  let media = img;   // what is shown: the picture or the video
  const isVideo = (a) => /\.mp4(\?|#|$)/i.test(a.getAttribute('href'));
  const stopVideo = () => { vid.pause(); vid.removeAttribute('src'); vid.load(); };
  const count = dlg.querySelector('.lb-count'), btn = frame.querySelector('.lb-close');
  const prev = frame.querySelector('.lb-prev'), next = frame.querySelector('.lb-next');
  const cap = dlg.querySelector('.lb-cap'), capTitle = cap.querySelector('.lb-cap-title'), capText = cap.querySelector('.lb-cap-text');
  let w = 0, h = 0, closing = 0, opener = null, list = [], at = 0;

  // the caption of a gallery link: the heading and paragraphs of its own <figcaption>
  const caption = (a) => { const f = a.closest('figure'); return f && f.querySelector('figcaption'); };
  function fillCap(a) {
    const fc = caption(a), head = fc && fc.querySelector('h1, h2, h3, h4, h5, h6');
    capTitle.textContent = head ? head.textContent : '';
    capText.innerHTML = '';
    if (fc) fc.querySelectorAll('p').forEach((p) => capText.appendChild(p.cloneNode(true)));
  }

  // width kept free on each side of the picture for the cross and the arrows
  const SIDE = () => (window.innerWidth > 1023 ? 96 : window.innerWidth > 760 ? 72 : 44);

  // fit the frame into the screen minus the side spaces, the gutters and the caption. In a gallery the room for the caption is
  // that of the longest one, so paging never resizes or moves the picture. The caption's height depends on its width (the
  // frame's), so measure until it settles. On small screens a long caption would leave no room for the picture: there it gets
  // at most a third of the height (phones: 42%) and its text scrolls inside the container (.is-long). Low windows (small
  // laptops, phones held sideways) also keep less space above and below.
  function fit() {
    const page = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 48;
    const g = window.innerHeight < 760 ? Math.min(page, 24) : page;
    const phone = window.innerWidth <= 760 || window.innerHeight < 560;
    const limit = Math.floor((window.innerHeight - 2 * g) * (phone ? 0.42 : 0.34));
    const gap = parseFloat(getComputedStyle(box).rowGap) || 0, line = 2;   // line: the frame's border, left + right
    let below = 0;   // the gap and the longest caption
    cap.classList.remove('is-long');
    capText.style.maxHeight = '';
    capText.removeAttribute('tabindex');
    for (let pass = 0; pass < 6; pass += 1) {
      const s = Math.min((window.innerWidth - 2 * SIDE() - line) / w, (window.innerHeight - 2 * g - line - below) / h, 1);
      const mw = Math.floor(w * s), mh = Math.floor(h * s);
      media.style.width = mw + 'px';
      media.style.height = mh + 'px';
      box.style.width = (mw + line) + 'px';   // the frame and the caption share this width
      box.style.height = (mh + line + below) + 'px';
      dlg.style.setProperty('--lb-side', (window.innerWidth - mw - line) / 2 + 'px');
      if (cap.hidden) break;
      let tallest = 0;
      list.forEach((l) => { fillCap(l); tallest = Math.max(tallest, cap.offsetHeight); });
      fillCap(list[at]);
      tallest = Math.min(tallest, limit);
      if (gap + tallest <= below) break;
      below = gap + tallest;
    }
    if (!cap.hidden && cap.offsetHeight > limit) {
      capText.style.maxHeight = (limit - (cap.offsetHeight - capText.offsetHeight)) + 'px';
      capText.tabIndex = 0;   // arrow keys can scroll it
      capText.scrollTop = 0;
      cap.classList.add('is-long');
    }
  }

  function show(i) {
    at = (i + list.length) % list.length;
    const a = list[at];
    w = +a.dataset.w || 1600; h = +a.dataset.h || 1000;
    const inner = a.querySelector('img.is-open') || a.querySelector('img, video');   // stacked pictures: the one shown
    const label = inner ? inner.getAttribute('alt') || inner.getAttribute('aria-label') || '' : '';
    if (isVideo(a)) {
      const still = !!(window.mtNoMotion && window.mtNoMotion());
      img.hidden = true; img.removeAttribute('src');
      vid.hidden = false; vid.controls = still; vid.setAttribute('aria-label', label);
      if (vid.getAttribute('src') !== a.getAttribute('href')) vid.src = a.href;
      if (!still) vid.play().catch(() => {});
      media = vid;
    } else {
      if (!vid.hidden) { stopVideo(); vid.hidden = true; }
      img.hidden = false; img.src = a.href; img.alt = label;
      media = img;
    }
    const many = list.length > 1;
    dlg.classList.toggle('is-gallery', many);
    count.textContent = many ? (at + 1) + ' / ' + list.length : '';
    cap.hidden = !(many && caption(a));
    fillCap(a);
    dlg.setAttribute('aria-label', (a.dataset.label ? 'Open ' + a.dataset.label + ' full size' : a.getAttribute('aria-label')) || 'Image');
    fit();
  }

  function open(a) {
    clearTimeout(closing);
    if (!dlg.open) opener = document.activeElement;
    const group = a.closest('[data-lb-group]');
    list = group ? links.filter((l) => group.contains(l)) : [a];
    document.documentElement.classList.add('lb-lock');
    if (!dlg.open) dlg.showModal();   // open first: the caption can only be measured in an open dialog
    show(list.indexOf(a));
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('is-in')));
  }

  function close() {
    if (!dlg.open) return;
    dlg.classList.remove('is-in');
    // a gallery reports the picture shown last to its group (lb:close, detail.link): the Key decisions row opens that screen
    // (case.js). Focus goes to the same control of that picture: its link, or its zoom button if opened from one.
    const last = list[at], group = last && last.closest('[data-lb-group]');
    let back = opener;
    if (group && opener && group.contains(opener) && opener !== last) {
      const fig = last.closest('figure');
      back = opener.matches('a[data-lightbox]') ? last : (fig && opener.classList[0] && fig.querySelector('.' + opener.classList[0])) || last;
    }
    if (group) group.dispatchEvent(new CustomEvent('lb:close', { detail: { link: last } }));
    const done = () => {
      dlg.close();
      if (!vid.hidden) { stopVideo(); vid.hidden = true; }
      document.documentElement.classList.remove('lb-lock');
      if (back && back !== document.body && document.contains(back)) back.focus({ preventScroll: true });
      opener = null;
    };
    closing = setTimeout(done, (window.mtNoMotion ? window.mtNoMotion() : matchMedia('(prefers-reduced-motion: reduce)').matches) ? 0 : 300);
  }

  links.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   // new tab / window still works
    e.preventDefault();
    open(a);
  }));
  btn.addEventListener('click', close);
  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  dlg.addEventListener('keydown', (e) => {
    if (list.length < 2) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
  });
  // swipe on touch screens: a mostly sideways move of 40px or more
  let x0 = null, y0 = 0;
  box.addEventListener('touchstart', (e) => { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null || list.length < 2) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === box) close(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  window.addEventListener('resize', () => { if (dlg.open) fit(); });
  window.csLightbox = { open };
})();

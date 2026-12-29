/* Case study pages — layout on the same grid as the main page.
   The main page builds its grid from the hero (script.js, mgBuild): columns of ~67px (52px on phones)
   between the gutters of the 1800px frame. There is no hero here, so this file computes the same grid
   from the window width and snaps every cell border to a grid line.

   Markup hooks:
     data-cols="6 3 2"  on a .cs-row → cells per line on desktop / tablet / phone, equal widths in whole grid cells
     data-intro         on the intro: on desktop the metadata row sits beside the text, its three columns under the header's
                        last three cells; on tablets and phones it spans the frame under the text
     data-hdr           on the header nav (name, three items; prefs.js adds the switches' cell): laid out by header.js, as on the
                        main page; the item whose menu is open (nav.js, data-open on the nav) grows
     data-flow          on the user flow block: on desktop the picture takes about two thirds of the frame in whole grid cells and
                        the layers the rest; on tablets and phones both span the frame. Its layers open like What I offer.
     data-kd            on a row of key-decision screens: on desktop one is open, about 60 % of the frame (whole grid cells), the
                        others narrow and open on click; on tablets and phones they stack (case.css, .cs-kd).
   Header line colours: tone.js. */
(() => {
  const root = document.documentElement;

  function grid() {
    const W = root.clientWidth;
    const gutter = parseFloat(getComputedStyle(root).getPropertyValue('--gutter')) || 48;
    const left = Math.max(0, (W - 1800) / 2) + gutter;
    const span = Math.max(1, W - 2 * left);
    const n = Math.max(1, Math.round(span / (W < 760 ? 52 : 67)));
    return { c: span / n, n, wrap: W < 760 || span < 260 + 3 * 96 };
  }

  const px = (G, k, extra) => (k * G.c + extra).toFixed(2) + 'px';

  // desktop needs room for six metadata cells of at least three grid cells each
  const mode = (G) => (G.wrap ? 2 : G.n >= 18 ? 0 : 1);

  // span: the row's width in grid cells (default: the whole frame)
  // edges: the cells' borders in grid cells, when they are not equal (the intro's metadata under the header cells, layoutIntro)
  function layoutRow(row, G, span, edges) {
    const per = row.dataset.cols.split(/\s+/).map(Number)[mode(G)] || 1;
    const n = span || G.n;
    const cells = Array.from(row.children);
    const lines = Math.ceil(cells.length / per);
    const b = (i) => (edges && edges.length === per + 1 ? edges[i] : Math.round(n * i / per));
    cells.forEach((el, i) => {
      const line = Math.floor(i / per), pos = i % per;
      const lastInLine = pos === per - 1 || i === cells.length - 1;
      const lastLine = line === lines - 1;
      // the last cell of a line starts 1px short and grows into what is left, so rounding never pushes it to the next line
      const k = b(pos + 1) - b(pos);
      el.style.flex = lastInLine ? '1 1 ' + px(G, k, -1) : '0 0 ' + px(G, k, 1);
      el.style.minWidth = '0';
      el.style.margin = '0 ' + (lastInLine ? '0' : '-1px') + ' ' + (lastLine ? '0' : '-1px') + ' 0';
    });
  }

  // the header cells (header.js, the same rules as on the main page), and the cell whose menu is open
  function headerPlan(nav, G) {
    const links = Array.from(nav.querySelectorAll('.cs-navitem'));
    const open = links.findIndex((a) => a.dataset.key && a.dataset.key === nav.dataset.open);
    return window.mtHeader.plan({ n: G.n, c: G.c, phone: root.clientWidth < 760, ...window.mtHeader.measure(nav), open });
  }

  function layoutHeader(nav, G) {
    const p = headerPlan(nav, G), name = nav.querySelector('.hd-name'), ctl = nav.querySelector('.hd-ctl');
    name.style.flex = '0 0 ' + p.name;
    name.style.fontSize = p.font;
    nav.querySelectorAll('.cs-navitem').forEach((a, i) => { a.style.flex = '0 0 ' + p.nav[i]; });
    if (ctl) { ctl.style.flex = '0 0 ' + p.ctl; ctl.classList.toggle('is-lang', !p.both); ctl.classList.toggle('is-row', p.rows === 2); }
    nav.style.setProperty('--nav-fs', p.fs);
    nav.style.setProperty('--nav-px', p.pad);
    nav.style.setProperty('--nav-pt', p.pt);
  }

  // intro, desktop: the metadata block has the columns of the header's last three cells (What I offer, Contact, the switches), so
  // its left edge and inner lines continue the header's; right and bottom borders on the frame line and the intro's bottom
  // line; the text takes the rest. Tablets and phones: full width under the text (styles in case.css).
  // Desktop: both rows get the same height (the taller one), so the block is an even 3 × 2 grid; on tablets and phones each line
  // keeps its own height (one tall cell would otherwise leave the short ones mostly empty).
  function layoutIntro(intro, G) {
    const meta = intro.querySelector('.cs-metas');
    const nav = document.querySelector('[data-hdr]');
    const h = nav && headerPlan(nav, G);
    const side = mode(G) === 0 && !!h && h.rows === 1;
    intro.classList.toggle('is-side', side);
    if (!meta) return;
    // under the header's cells, which are not always equal (header.js)
    const edges = (h ? h.cols.slice(-3) : []).reduce((a, m) => a.concat(a[a.length - 1] + m), [0]), span = edges[edges.length - 1];
    meta.style.flex = side ? '0 0 ' + px(G, span, 0) : '';
    meta.style.margin = side ? '0 -1px -1px 0' : '';
    layoutRow(meta, G, side ? span : 0, side ? edges : null);
    const cells = Array.from(meta.children);
    cells.forEach((el) => { el.style.minHeight = ''; });
    if (!side) return;
    const tallest = Math.max.apply(null, cells.map((el) => el.offsetHeight));
    cells.forEach((el) => { el.style.minHeight = tallest + 'px'; });
  }

  // user flow: picture | heading and layers side by side on desktop, stacked otherwise
  function layoutFlow(flow, G) {
    const side = mode(G) === 0, k = Math.round(G.n * 2 / 3);
    const media = flow.querySelector('.cs-flow-media'), aside = flow.querySelector('.cs-flow-side');
    flow.classList.toggle('is-side', side);
    media.style.flex = side ? '0 0 ' + px(G, k, 1) : '0 0 100%';
    media.style.margin = side ? '0 -1px 0 0' : '0 0 -1px 0';
    aside.style.flex = side ? '0 0 ' + px(G, G.n - k, 0) : '0 0 100%';
  }

  // user flow layers: an accordion like What I offer (styles.css, .acc-*), but every layer can be closed again. The open layer
  // shows the flow with that layer highlighted (and the lightbox opens that picture); with none open the plain flow shows.
  function initFlow(flow) {
    const btns = Array.from(flow.querySelectorAll('.cs-flow-btn'));
    const imgs = Array.from(flow.querySelectorAll('.cs-flow-img'));
    const zoom = flow.querySelector('a[data-lightbox]');
    function pick(layer) {
      btns.forEach((b) => {
        const on = b.dataset.layer === layer;
        b.classList.toggle('is-open', on);
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
        b.querySelector('.cs-flow-sign').textContent = on ? '\u2212' : '+';
        document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', on);
      });
      imgs.forEach((img) => {
        const on = img.dataset.layer === layer;
        img.classList.toggle('is-open', on);
        if (on) { img.removeAttribute('aria-hidden'); if (zoom) zoom.href = img.getAttribute('src'); }
        else img.setAttribute('aria-hidden', 'true');
      });
    }
    btns.forEach((b) => b.addEventListener('click', () => pick(b.getAttribute('aria-expanded') === 'true' ? '' : b.dataset.layer)));
    // a click anywhere else closes the open layer and brings back the plain flow; the layers themselves, the picture (it opens
    // the lightbox with the picture shown) and the lightbox do not count
    document.addEventListener('click', (e) => {
      if (!btns.some((b) => b.getAttribute('aria-expanded') === 'true')) return;
      if (e.target.closest('.cs-flow-item, .cs-flow-media, .lb')) return;
      pick('');
    });
  }

  // key decisions: N screens in a row on desktop. The open one (.is-on) gets about 60 % of the frame and the others split the
  // rest, in whole grid cells. The last one starts 1px short and grows into what is left, as in layoutRow. All screens share
  // one height (--kd-h): the open screen's width at the pictures' 1498 × 1050, divided by 1.14 (the image box is 14 % taller
  // than the frame, room for the parallax; case.css, .cs-kd)
  const kdBig = (G) => Math.round(G.n * 0.6);
  const KD_MS = 400;   // width animation (case.css, .cs-kd-item); clicks on the opening screen wait for it
  function sizeKd(kd) {
    const G = kd._G;
    const items = Array.from(kd.children), N = items.length;
    if (!G || !kd.classList.contains('is-side')) { items.forEach((el) => { el.style.flex = ''; el.style.margin = ''; }); return; }
    const on = Math.max(0, items.findIndex((el) => el.classList.contains('is-on')));
    const big = kdBig(G), b = (i) => Math.round((G.n - big) * i / (N - 1));
    let j = 0;
    const ks = items.map((_, i) => { if (i === on) return big; j += 1; return b(j) - b(j - 1); });
    items.forEach((el, i) => {
      const last = i === N - 1;
      el.style.flex = last ? '1 1 ' + px(G, ks[i], -1) : '0 0 ' + px(G, ks[i], 1);
      el.style.margin = last ? '0' : '0 -1px 0 0';
    });
  }

  // the description under the open screen always takes the height of the longest one at the open width (--kd-desc-h), so the
  // section keeps its height when another screen opens and the content below never moves. Measured on copies of the texts.
  // The text is always set at the open width (--kd-text-w) and never reflows while a screen widens (case.css, .cs-kd-in).
  function reserveKd(kd, G) {
    const texts = Array.from(kd.querySelectorAll('.cs-kd-in p'));
    if (!texts.length) return;
    const m = document.createElement('div');
    m.className = 'cs-kd-in';
    m.setAttribute('aria-hidden', 'true');
    const tw = (kdBig(G) * G.c - 41).toFixed(2) + 'px';   // the open caption's inner width
    kd.style.setProperty('--kd-text-w', tw);
    m.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;width:' + tw;
    texts.forEach((p) => { const c = p.cloneNode(true); c.style.minHeight = '0'; m.appendChild(c); });
    kd.appendChild(m);
    const tallest = Math.max.apply(null, Array.from(m.children).map((c) => c.offsetHeight));
    m.remove();
    kd.style.setProperty('--kd-desc-h', tallest + 'px');
  }

  function layoutKd(kd, G) {
    const side = mode(G) === 0;
    kd._G = G;
    kd.classList.toggle('is-side', side);
    if (side) {
      kd.style.setProperty('--kd-h', (kdBig(G) * G.c * 1050 / 1498 / 1.14).toFixed(2) + 'px');
      reserveKd(kd, G);
    } else {
      kd.style.removeProperty('--kd-h');
      kd.style.removeProperty('--kd-desc-h');
      kd.style.removeProperty('--kd-text-w');
    }
    sizeKd(kd);
    if (kd._labels) kd._labels();
  }

  // Desktop (one row): a click, tap or Enter on a narrow screen or on its caption opens it; once its widening has finished
  // (.is-ready, KD_MS) the zoom button fades in and a click, tap or Enter on the screen opens the lightbox. Clicks during the
  // widening are ignored, so a double click on a narrow screen does not open the lightbox at once. The zoom button opens it too;
  // focus returns to whichever opened it (lightbox.js). Stacked screens (tablets and phones): the picture opens the lightbox at
  // the first tap. There is no hover logic here: hover styles live in CSS behind (hover: hover) and (pointer: fine).
  function initKd(kd) {
    const items = Array.from(kd.children);
    const side = () => kd.classList.contains('is-side');
    let timer = 0;

    function labels() {
      items.forEach((el) => {
        const a = el.querySelector('.cs-kd-link'), title = el.querySelector('.cs-kd-title').textContent;
        const live = !side() || el.classList.contains('is-on');
        el.querySelector('.cs-kd-sign').textContent = el.classList.contains('is-on') ? '\u2212' : '+';
        a.setAttribute('aria-label', live ? 'Open ' + a.dataset.label + ' full size' : 'Show ' + title);
      });
    }

    function open(item) {
      if (item.classList.contains('is-on')) return;
      items.forEach((el) => { el.classList.toggle('is-on', el === item); el.classList.remove('is-ready'); });
      sizeKd(kd);
      labels();
      clearTimeout(timer);
      timer = setTimeout(() => item.classList.add('is-ready'), (window.mtNoMotion && window.mtNoMotion()) ? 0 : KD_MS);
    }

    items.forEach((el) => {
      // capture phase: runs before the lightbox's own click handler on the link
      el.addEventListener('click', (e) => {
        if (!side() || e.target.closest('.cs-kd-zoom')) return;
        if (!el.classList.contains('is-on')) { e.preventDefault(); e.stopPropagation(); open(el); return; }
        if (!el.classList.contains('is-ready') && e.target.closest('.cs-kd-link')) { e.preventDefault(); e.stopPropagation(); }
      }, true);
      el.querySelector('.cs-kd-zoom').addEventListener('click', () => {
        const a = el.querySelector('.cs-kd-link');
        if (window.csLightbox) window.csLightbox.open(a); else window.location.href = a.href;
      });
    });
    // after the lightbox: the screen shown last becomes the open one (row only)
    kd.addEventListener('lb:close', (e) => {
      const item = e.detail && e.detail.link && e.detail.link.closest('.cs-kd-item');
      if (item && side()) open(item);
    });
    kd._labels = labels;
    labels();
  }

  function layout() {
    const G = grid();
    root.style.setProperty('--c', G.c.toFixed(2) + 'px');
    // hypotheses table (case.css, .cs-hyp): the hypothesis column is about half the frame, in whole grid cells after the # column
    root.dataset.csMode = mode(G);   // 0 desktop, 1 tablet, 2 phone, for layouts that only CSS changes (case.css, .cs-hyp)
    root.style.setProperty('--hyp-w', px(G, Math.ceil((G.n - 1) / 2), 0));
    document.querySelectorAll('.cs-row[data-cols]:not(.cs-metas)').forEach((row) => layoutRow(row, G));
    const intro = document.querySelector('[data-intro]');
    if (intro) layoutIntro(intro, G);
    const nav = document.querySelector('[data-hdr]');
    if (nav) layoutHeader(nav, G);
    const flow = document.querySelector('[data-flow]');
    if (flow) layoutFlow(flow, G);
    document.querySelectorAll('[data-kd]').forEach((kd) => layoutKd(kd, G));
  }

  layout();
  root.classList.remove('lay-wait');   // the page is shown once its layout is in place (inline script in <head>, styles.css)
  // header menus (nav.js): opening or closing one resizes the header cells
  const hdr = document.querySelector('[data-hdr]');
  if (hdr) hdr.addEventListener('cs:hdr', () => layoutHeader(hdr, grid()));
  // in German the labels are wider (Motion → Animation)
  if (hdr) {
    // the intro's metadata columns follow the header cells, which can change with the labels' language (header.js)
    window.addEventListener('mt-lang', () => { const G = grid(), intro = document.querySelector('[data-intro]'); if (intro) layoutIntro(intro, G); layoutHeader(hdr, G); });
  }
  const flow = document.querySelector('[data-flow]');
  if (flow) initFlow(flow);
  document.querySelectorAll('[data-kd]').forEach(initKd);

  // Key decisions animations (video[data-anim], muted loops in place of GIFs): they load and play only while on screen and
  // with Motion on (prefs.js); with Motion off they stop and show the still picture (data-still) instead
  document.querySelectorAll('video[data-anim]').forEach((v) => {
    let seen = false;
    const sync = () => {
      if (window.mtNoMotion && window.mtNoMotion()) {
        v.pause();
        if (v.dataset.still && !v.poster) v.poster = v.dataset.still;
      } else if (seen) v.play().catch(() => {});
      else v.pause();
    };
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; sync(); }, { rootMargin: '200px 0px' }).observe(v);
    else { seen = true; sync(); }
    window.addEventListener('mt-motion', sync);
    sync();
  });

  let t;
  window.addEventListener('resize', () => { cancelAnimationFrame(t); t = requestAnimationFrame(layout); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();

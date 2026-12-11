/* Case study pages — layout on the same grid as the main page.
   The main page builds its grid from the hero (script.js, mgBuild): columns of ~67px (52px on phones)
   between the gutters of the 1800px frame. There is no hero here, so this file computes the same grid
   from the window width and snaps every cell border to a grid line.

   Markup hooks:
     data-cols="6 3 2"  on a .cs-row → cells per line on desktop / tablet / phone, equal widths in whole grid cells
     data-intro         on the intro: on desktop the metadata row sits beside the text, its three columns under the header's
                        Work / What I offer / Contact cells; on tablets and phones it spans the frame under the text
     data-hdr           on the header nav (logo + three links, sized like the compact main header)
     data-ft-h          on the footer column whose min-height is one footer cell (as on the main page)
     data-flow          on the user flow block: on desktop the picture takes about two thirds of the frame in whole grid cells and
                        the layers the rest; on tablets and phones both span the frame. Its layers open like What I offer.
     data-kd            on a row of key-decision screens: on desktop one is always open, about 60 % of the frame (whole grid
                        cells), the others narrow; on tablets and phones they stack (case.css, .cs-kd).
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
  function layoutRow(row, G, span) {
    const per = row.dataset.cols.split(/\s+/).map(Number)[mode(G)] || 1;
    const n = span || G.n;
    const cells = Array.from(row.children);
    const lines = Math.ceil(cells.length / per);
    const b = (i) => Math.round(n * i / per);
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

  // compact main header: equal nav cells of k grid cells, the name takes the rest; oneRow is false when the name needs its own row
  function headerSplit(G, N) {
    const free = G.n * G.c - 260 - 96 * N, share = free / (N + 3);
    const k = Math.max(1, Math.round((96 + share) / G.c));
    const closedLogo = G.n - N * k;
    return { k, closedLogo, oneRow: !G.wrap && closedLogo * G.c >= 320 };
  }

  function layoutHeader(nav, G) {
    const logo = nav.firstElementChild, links = Array.from(nav.children).slice(1), N = links.length;
    const { k, closedLogo, oneRow } = headerSplit(G, N);
    if (!oneRow) {
      const b = (i) => Math.round(G.n * i / N);
      logo.style.flex = '0 0 100%';
      links.forEach((a, i) => { a.style.flex = i === N - 1 ? '1 1 ' + px(G, b(N) - b(i), -1) : '0 0 ' + px(G, b(i + 1) - b(i), 1); });
    } else {
      logo.style.flex = '0 0 ' + px(G, closedLogo, 1);
      links.forEach((a, i) => { a.style.flex = i === N - 1 ? '1 1 ' + px(G, k, -1) : '0 0 ' + px(G, k, 1); });
    }
  }

  // intro, desktop: the metadata block has the header nav's three columns (k grid cells each), so its left edge and inner lines
  // continue the header's Work / What I offer / Contact cells; right and bottom borders on the frame line and the intro's bottom
  // line; the text takes the rest. Tablets and phones: full width under the text (styles in case.css).
  // Desktop: both rows get the same height (the taller one), so the block is an even 3 × 2 grid; on tablets and phones each line
  // keeps its own height (one tall cell would otherwise leave the short ones mostly empty).
  function layoutIntro(intro, G) {
    const meta = intro.querySelector('.cs-metas');
    const nav = document.querySelector('[data-hdr]');
    const N = nav ? nav.children.length - 1 : 3;
    const h = headerSplit(G, N);
    const side = mode(G) === 0 && h.oneRow;
    intro.classList.toggle('is-side', side);
    if (!meta) return;
    meta.style.flex = side ? '0 0 ' + px(G, N * h.k, 0) : '';
    meta.style.margin = side ? '0 -1px -1px 0' : '';
    layoutRow(meta, G, side ? N * h.k : 0);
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

  function layoutKd(kd, G) {
    const side = mode(G) === 0;
    kd._G = G;
    kd.classList.toggle('is-side', side);
    if (side) kd.style.setProperty('--kd-h', (kdBig(G) * G.c * 1050 / 1498 / 1.14).toFixed(2) + 'px');
    else kd.style.removeProperty('--kd-h');
    sizeKd(kd);
  }

  // pointing at a screen or focusing it opens it for as long as the pointer or focus stays; clicking a screen (its picture or its
  // caption) pins it, so leaving the row brings back the pinned screen (the first until another is clicked). While the lightbox
  // is open (it covers the row) nothing changes. Stacked screens always show their descriptions.
  function initKd(kd) {
    const items = Array.from(kd.children);
    let pinned = items.find((el) => el.classList.contains('is-on')) || items[0];
    const lbOpen = () => !!document.querySelector('.lb[open]');
    function set(item) {
      item = item || pinned;
      if (item.classList.contains('is-on')) return;
      items.forEach((el) => el.classList.toggle('is-on', el === item));
      sizeKd(kd);
    }
    items.forEach((el) => {
      el.addEventListener('mouseenter', () => set(el));
      el.addEventListener('focusin', () => set(el));
      el.addEventListener('click', () => { pinned = el; set(el); });
    });
    kd.addEventListener('mouseleave', () => { if (!lbOpen()) set(null); });
    kd.addEventListener('focusout', (e) => { if (!lbOpen() && !kd.contains(e.relatedTarget)) set(null); });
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
    const ft = document.querySelector('[data-ft-h]');
    if (ft) ft.style.minHeight = G.wrap ? '0px' : px(G, Math.round(G.n / 4), 0);
  }

  layout();
  const flow = document.querySelector('[data-flow]');
  if (flow) initFlow(flow);
  document.querySelectorAll('[data-kd]').forEach(initKd);
  let t;
  window.addEventListener('resize', () => { cancelAnimationFrame(t); t = requestAnimationFrame(layout); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();

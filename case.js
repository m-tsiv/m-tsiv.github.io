/* Case study pages — layout on the same grid as the main page.
   The main page builds its grid from the hero (script.js, mgBuild): columns of ~67px (52px on phones)
   between the gutters of the 1800px frame. There is no hero here, so this file computes the same grid
   from the window width and snaps every cell border to a grid line.

   Markup hooks:
     data-cols="6 3 2"  on a .cs-row → cells per line on desktop / tablet / phone, equal widths in whole grid cells
     data-intro         on the intro: on desktop the metadata row sits beside the text, its three columns under the header's
                        Work / What I offer / Contact cells; on tablets and phones it spans the frame under the text
     data-hdr           on the header nav (logo + three items, sized like the compact main header); the item whose menu is open
                        (nav.js, data-open on the nav) grows by whole grid cells taken from the logo. prefs.js wraps the logo in a
                        cell box with the language and motion switches; this file decides which fit (layoutHeader)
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

  // compact main header: equal nav cells of k grid cells, the name takes the rest; oneRow is false when the name needs its own row
  function headerSplit(G, N) {
    const free = G.n * G.c - 260 - 96 * N, share = free / (N + 3);
    const k = Math.max(1, Math.round((96 + share) / G.c));
    const closedLogo = G.n - N * k;
    return { k, closedLogo, oneRow: !G.wrap && closedLogo * G.c >= 320 };
  }

  // the switches in the name cell (prefs.js adds them, .hd-ctl), with the main page's rules (script.js, headerLayout): at the top
  // of the page both when they fit next to the name, otherwise only EN | DE, for which the name may shrink (down to 18px); on
  // phones (name on its own row, under 760px) only EN | DE, and on very narrow ones the name shrinks to fit its row. Once the
  // page scrolls they dissolve (is-off); the name keeps its size either way.
  const NAME = 9.5, PAD = 28, GAP = 24, MIN_FONT = 18, FULL = 28, MIN_LOGO = 320;   // NAME: the name's width ÷ its font size
  const fit = (room) => Math.floor(room / NAME * 10) / 10;   // the largest name font for this much room
  const atTop = () => window.scrollY <= 0;

  // Phones (the name on its own row): the three nav cells share the row below in whole grid cells, split by the length of
  // their labels: of all splits, the one where the most cramped label has the most room (ties: the most even). Where even that
  // is too narrow at 16px (narrow phones, long German labels), all three labels shrink alike just enough to fit, down to 10px,
  // with 10px instead of 12px at the sides. texts: the labels' widths at 16px. Same rule in case.js / script.js (navSplit).
  function navTexts(nav) {
    const texts = Array.from(nav.querySelectorAll('.cs-navlink > span')).map((el) => {
      const r = document.createRange(); r.selectNodeContents(el);
      return r.getBoundingClientRect().width * 16 / (parseFloat(getComputedStyle(el).fontSize) || 16);
    });
    return texts.length === 3 && texts.every((t) => t) ? texts : [50, 110, 80];
  }

  function navSplit(nav, n, c) {
    const texts = navTexts(nav);
    let best = null;
    for (let a = 1; a <= n - 2; a += 1) {
      for (let b = 1; a + b <= n - 1; b += 1) {
        const cells = [a, b, n - a - b];
        const s = Math.min.apply(null, cells.map((k, i) => (k * c - 26) / texts[i]));
        const spread = Math.max.apply(null, cells) - Math.min.apply(null, cells);
        if (!best || s > best.s + 1e-6 || (Math.abs(s - best.s) <= 1e-6 && spread < best.spread)) best = { cells, s, spread };
      }
    }
    if (!best) return { cells: [1, 1, Math.max(1, n - 2)], fs: 16, px: 12 };
    if (best.s >= 1) return { cells: best.cells, fs: 16, px: 12 };
    const s2 = Math.min.apply(null, best.cells.map((k, i) => (k * c - 22) / texts[i]));
    return { cells: best.cells, fs: Math.max(10, Math.min(16, Math.floor(16 * s2 * 2) / 2)), px: 10 };
  }

  // One row (wider screens): equal cells of k grid cells; a label too long for its cell (German "Schwerpunkte") first takes
  // whole grid cells from the name cell, the most cramped label first, as far as the name cell has spare room (spare: what is
  // left next to the name and its switches at the top of the page, so the cells do not change on scroll); only then do all
  // labels shrink alike, down to 10px. Same rule in script.js (navFit).
  function navFit(texts, k, c, spare) {
    const cols = texts.map(() => k);
    const fits = (i) => (cols[i] * c - 26) / texts[i];
    for (let left = spare; left > 0; left -= 1) {
      let i = 0; cols.forEach((_, j) => { if (fits(j) < fits(i)) i = j; });
      if (fits(i) >= 1) break;
      cols[i] += 1;
    }
    if (Math.min.apply(null, cols.map((_, i) => fits(i))) >= 1) return { cols, fs: 16, px: 12 };
    const s2 = Math.min.apply(null, cols.map((m, i) => (m * c - 22) / texts[i]));
    return { cols, fs: Math.max(10, Math.min(16, Math.floor(16 * s2 * 2) / 2)), px: 10 };
  }

  // what the header looks like at this width: the switches' mode, the name's font and, in one row, the nav cells (in grid cells)
  function headerPlan(nav, G) {
    const cell = nav.firstElementChild, N = nav.children.length - 1, ctl = cell.querySelector('.hd-ctl');
    const { k, closedLogo, oneRow } = headerSplit(G, N);
    let mode = 'is-off', font = FULL, keepTop = MIN_LOGO;
    const lw = ctl ? ctl.querySelector('.hd-lang').offsetWidth : 0, mw = ctl ? ctl.querySelector('.hd-motion').offsetWidth : 0;
    const needLang = lw + GAP, needBoth = needLang + mw + GAP;
    if (!oneRow) {
      const L = G.n * G.c, fLang = fit(L - 32 - needLang), lang = ctl && fLang >= MIN_FONT;
      const both = ctl && window.innerWidth >= 760 && L - PAD - NAME * FULL >= needBoth;
      font = Math.min(FULL, lang ? fLang : fit(L - 32));
      mode = both ? '' : lang ? 'is-lang' : 'is-off';
    } else if (ctl) {
      const L0 = closedLogo * G.c;
      if (L0 - PAD - NAME * FULL >= needBoth) mode = '';
      else if (L0 - PAD - NAME * FULL >= needLang) mode = 'is-lang';
      else if (fit(L0 - PAD - needLang) >= MIN_FONT) { mode = 'is-lang'; font = fit(L0 - PAD - needLang); }
      if (mode !== 'is-off') keepTop = PAD + NAME * font + (mode === '' ? needBoth : needLang);
    }
    const texts = navTexts(nav);
    const one = oneRow && texts.length === N
      ? navFit(texts, k, G.c, Math.max(0, Math.floor((closedLogo * G.c - Math.max(MIN_LOGO, keepTop)) / G.c)))
      : { cols: Array(N).fill(k), fs: 16, px: 12 };
    return { k, closedLogo, oneRow, mode, font, keepTop, ...one };
  }

  function layoutHeader(nav, G) {
    const cell = nav.firstElementChild, links = Array.from(nav.children).slice(1), N = links.length;
    const name = cell.querySelector('.cs-logo') || cell, ctl = cell.querySelector('.hd-ctl');
    const P = headerPlan(nav, G), { k, closedLogo, oneRow, mode, font } = P;
    name.style.fontSize = font < FULL ? font + 'px' : '';
    if (ctl) {
      // scrolled: is-off; EN | DE keeps is-lang while it dissolves, so the Motion switch does not appear for the fade (script.js, ctlClass)
      ctl.classList.toggle('is-off', !atTop() || mode === 'is-off');
      ctl.classList.toggle('is-lang', mode === 'is-lang');
    }
    if (!oneRow) {
      const sp = N === 3 ? navSplit(nav, G.n, G.c) : null;
      const edges = sp ? [0, sp.cells[0], sp.cells[0] + sp.cells[1], G.n] : null;
      const b = (i) => (edges ? edges[i] : Math.round(G.n * i / N));
      const fs = sp ? sp.fs : 16;
      nav.style.setProperty('--nav-fs', fs + 'px');
      nav.style.setProperty('--nav-px', (sp ? sp.px : 12) + 'px');
      nav.style.setProperty('--nav-pt', ((40 - fs) / 2 - 0.75).toFixed(2) + 'px');
      cell.style.flex = '0 0 100%';
      links.forEach((a, i) => { a.style.flex = i === N - 1 ? '1 1 ' + px(G, b(N) - b(i), -1) : '0 0 ' + px(G, b(i + 1) - b(i), 1); });
    } else {
      // one row: the cells and label size from navFit (headerPlan)
      if (P.fs >= 16 && P.px === 12) ['--nav-fs', '--nav-px', '--nav-pt'].forEach((v) => nav.style.removeProperty(v));
      else {
        nav.style.setProperty('--nav-fs', P.fs + 'px');
        nav.style.setProperty('--nav-px', P.px + 'px');
        nav.style.setProperty('--nav-pt', ((40 - P.fs) / 2 - 0.75).toFixed(2) + 'px');
      }
      // the open menu (nav.js, data-open) grows by whole grid cells taken from the name cell, as on the main page (script.js,
      // headerLayout); at the top of the page the name cell keeps room for the name and the switches
      const open = links.findIndex((a) => a.dataset.key && a.dataset.key === nav.dataset.open);
      const keep = atTop() ? P.keepTop : MIN_LOGO, used = P.cols.reduce((a, m) => a + m, 0) - N * k;
      const share = (G.n * G.c - 260 - 96 * N) / (N + 3);
      const room = Math.max(0, Math.floor((closedLogo * G.c - Math.max(MIN_LOGO, keep)) / G.c) - used);
      const e = open < 0 ? 0 : Math.max(0, Math.min(room, Math.max(1, Math.round(share / G.c))));
      cell.style.flex = '0 0 ' + px(G, closedLogo - used - e, 1);
      links.forEach((a, i) => { const w = P.cols[i] + (i === open ? e : 0); a.style.flex = i === N - 1 ? '1 1 ' + px(G, w, -1) : '0 0 ' + px(G, w, 1); });
    }
  }

  // intro, desktop: the metadata block has the header nav's three columns (headerPlan), so its left edge and inner lines
  // continue the header's Work / What I offer / Contact cells; right and bottom borders on the frame line and the intro's bottom
  // line; the text takes the rest. Tablets and phones: full width under the text (styles in case.css).
  // Desktop: both rows get the same height (the taller one), so the block is an even 3 × 2 grid; on tablets and phones each line
  // keeps its own height (one tall cell would otherwise leave the short ones mostly empty).
  function layoutIntro(intro, G) {
    const meta = intro.querySelector('.cs-metas');
    const nav = document.querySelector('[data-hdr]');
    const N = nav ? nav.children.length - 1 : 3;
    const h = nav ? headerPlan(nav, G) : { ...headerSplit(G, N), cols: Array(N).fill(headerSplit(G, N).k) };
    const side = mode(G) === 0 && h.oneRow;
    intro.classList.toggle('is-side', side);
    if (!meta) return;
    // under the header's cells, which are not always equal (a long label takes a grid cell more, headerPlan)
    const edges = h.cols.reduce((a, m) => a.concat(a[a.length - 1] + m), [0]), span = edges[edges.length - 1];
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
  // the header switches: shown at the top of the page only, so the header is laid out again when that changes; in German the
  // labels are wider (Motion → Animation)
  if (hdr) {
    let top = atTop();
    window.addEventListener('scroll', () => { if (atTop() !== top) { top = !top; layoutHeader(hdr, grid()); } }, { passive: true });
    // the intro's metadata columns follow the header cells, which can change with the labels' language (headerPlan)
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

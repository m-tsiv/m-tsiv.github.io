/* Case study pages — layout on the same grid as the main page.
   The main page builds its grid from the hero (script.js, mgBuild): columns of ~67px (52px on phones)
   between the gutters of the 1800px frame. There is no hero here, so this file computes the same grid
   from the window width and snaps every cell border to a grid line.

   Markup hooks:
     data-cols="6 3 2"  on a .cs-row → cells per line on desktop / tablet / phone, equal widths in whole grid cells
     data-hdr           on the header nav (logo + three links, sized like the compact main header)
     data-ft-h          on the footer column whose min-height is one footer cell (as on the main page) */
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

  function layoutRow(row, G) {
    const per = row.dataset.cols.split(/\s+/).map(Number)[mode(G)] || 1;
    const cells = Array.from(row.children);
    const lines = Math.ceil(cells.length / per);
    const b = (i) => Math.round(G.n * i / per);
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

  // compact main header: equal nav cells in whole grid cells, the name takes the rest; on narrow screens the name gets its own row
  function layoutHeader(nav, G) {
    const logo = nav.firstElementChild, links = Array.from(nav.children).slice(1), N = links.length;
    const free = G.n * G.c - 260 - 96 * N, share = free / (N + 3);
    const k = Math.max(1, Math.round((96 + share) / G.c));
    const closedLogo = G.n - N * k;
    if (G.wrap || closedLogo * G.c < 320) {
      const b = (i) => Math.round(G.n * i / N);
      logo.style.flex = '0 0 100%';
      links.forEach((a, i) => { a.style.flex = i === N - 1 ? '1 1 ' + px(G, b(N) - b(i), -1) : '0 0 ' + px(G, b(i + 1) - b(i), 1); });
    } else {
      logo.style.flex = '0 0 ' + px(G, closedLogo, 1);
      links.forEach((a, i) => { a.style.flex = i === N - 1 ? '1 1 ' + px(G, k, -1) : '0 0 ' + px(G, k, 1); });
    }
  }

  function layout() {
    const G = grid();
    root.style.setProperty('--c', G.c.toFixed(2) + 'px');
    document.querySelectorAll('.cs-row[data-cols]').forEach((row) => layoutRow(row, G));
    const nav = document.querySelector('[data-hdr]');
    if (nav) layoutHeader(nav, G);
    const ft = document.querySelector('[data-ft-h]');
    if (ft) ft.style.minHeight = G.wrap ? '0px' : px(G, Math.round(G.n / 4), 0);
    tone();
  }

  // header lines: Off White over the coloured page, dark over the light footer (like the main page)
  function tone() {
    const footer = document.querySelector('.cs-footer');
    const top = footer ? footer.getBoundingClientRect().top : Infinity;
    document.querySelectorAll('[data-hdr] > .cell').forEach((el) => {
      const r = el.getBoundingClientRect();
      el.classList.toggle('on-dark', r.top + r.height / 2 < top);
    });
  }

  layout();
  let t;
  window.addEventListener('resize', () => { cancelAnimationFrame(t); t = requestAnimationFrame(layout); });
  document.addEventListener('scroll', tone, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();

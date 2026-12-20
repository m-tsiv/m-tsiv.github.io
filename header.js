/* The header's layout, shared by every page: script.js (main page) and case.js (case pages, Impressum, Datenschutz, 404) both
   call window.mtHeader.plan() and only apply the result. All cells are 40px tall and keep their size while the page scrolls.

   One row: name | Work | What I offer | Contact | switches (EN | DE and Animation), every divider on a line of the hero grid. The nav
   cells take a sixth of the grid each (24 columns: 8 | 4 | 4 | 4 | 4), the switches as much as a nav cell or more if they need it,
   the name the rest. Where the room runs out, in this order: the nav cells get narrower, the name and the labels shrink a little,
   the Animation switch goes, and finally the header takes two rows: name | switches above, the three nav cells below (phones). */
(() => {
  const NAME = 9.5, PAD = 28, FULL = 28;   // "MYKYTA TSIVKUNOV" in Inter Tight Bold, −0.038em: its width ÷ its font size
  const CTL_PAD = 26, CTL_GAP = 20;        // the switches' cell: 12px at the sides + borders; between EN | DE and Animation
  const nameFont = (w) => Math.min(FULL, Math.floor((w - PAD) / NAME * 10) / 10);

  // the labels' size for these cells: 16px, or just small enough for the most cramped one (down to 10px, with 10px at the sides, 3px if that is still too wide)
  function type(cols, texts, c) {
    if (cols.every((k, i) => k * c - 26 >= texts[i])) return { fs: 16, px: 12 };
    const s = Math.min.apply(null, cols.map((k, i) => (k * c - 22) / texts[i]));
    const fs = Math.floor(16 * s * 2) / 2;
    return fs < 10 ? { fs: 10, px: 3 } : { fs: Math.min(16, fs), px: 10 };
  }

  // one row: equal cells of k columns; a label too long for its cell takes whole columns from the name while it has any to spare
  function fitNav(texts, k, c, spare) {
    const cols = texts.map(() => k), room = (i) => (cols[i] * c - 26) / texts[i];
    for (; spare > 0; spare -= 1) {
      let i = 0; cols.forEach((_, j) => { if (room(j) < room(i)) i = j; });
      if (room(i) >= 1) break;
      cols[i] += 1;
    }
    return cols;
  }

  // two rows: of all splits of the second one, the one where the most cramped label has the most room (ties: the most even)
  function splitNav(texts, n, c) {
    let best = null;
    for (let a = 1; a <= n - 2; a += 1) for (let b = 1; a + b <= n - 1; b += 1) {
      const cols = [a, b, n - a - b];
      const s = Math.min.apply(null, cols.map((k, i) => (k * c - 26) / texts[i]));
      const spread = Math.max.apply(null, cols) - Math.min.apply(null, cols);
      if (!best || s > best.s + 1e-6 || (Math.abs(s - best.s) <= 1e-6 && spread < best.spread)) best = { cols, s, spread };
    }
    return best ? best.cols : [1, 1, 1];
  }

  function cells(n, c, phone, texts, ctl) {
    const ctlCols = (both) => Math.ceil((ctl.lang + (both ? CTL_GAP + ctl.motion : 0) + CTL_PAD) / c);
    if (!phone) {
      for (const both of [true, false]) for (const [minName, minLabel] of [[FULL, 16], [22, 13]]) {
        for (let k = Math.max(2, Math.floor(n / 6)); k >= 2; k -= 1) {
          const sw = both ? Math.max(k, ctlCols(true)) : ctlCols(false), name = n - 3 * k - sw, min = PAD + NAME * minName;
          if (name * c < min) continue;
          const cols = fitNav(texts, k, c, Math.floor((name * c - min) / c)), t = type(cols, texts, c);
          if (t.fs < minLabel) continue;
          return { rows: 1, both, name: n - cols[0] - cols[1] - cols[2] - sw, nav: cols, ctl: sw, ...t };
        }
      }
    }
    const both = !phone && (n - ctlCols(true)) * c >= PAD + NAME * FULL;
    const sw = Math.min(n - 1, ctlCols(both)), cols = splitNav(texts, n, c);
    return { rows: 2, both, name: n - sw, nav: cols, ctl: sw, ...type(cols, texts, c) };
  }

  /* n, c: the grid's columns and their width; phone: under 760px; texts: the labels' widths at 16px; ctl: the switches' widths
     { lang, motion }; open: index of the nav cell whose menu is open (−1: none). It grows by whole columns taken from the name.
     Returns CSS widths for the cells, the type sizes, and cols: the closed cells in grid columns (the case pages' metadata
     block stands under the last three). */
  function plan({ n, c, phone, texts, ctl, open = -1 }) {
    const p = cells(n, c, phone, texts, ctl), nav = p.nav.slice();
    const font = nameFont(p.name * c);
    let name = p.name;
    if (open >= 0 && p.rows === 1) {
      const room = Math.floor((name * c - PAD - NAME * font) / c);
      const grow = Math.max(0, Math.min(room, Math.max(1, Math.round((n * c - 548) / 6 / c))));
      nav[open] += grow; name -= grow;
    }
    // neighbours share a border (1px wider, −1px margin in the CSS); rounded down, so a row never adds up to more than the frame
    const px = (k, extra) => (Math.floor((k * c + extra) * 100) / 100).toFixed(2) + 'px';
    const lastNav = p.rows === 2 ? -0.05 : 1;
    return {
      rows: p.rows, both: p.both, cols: p.nav.concat(p.ctl),
      name: px(name, 1), nav: [px(nav[0], 1), px(nav[1], 1), px(nav[2], lastNav)], ctl: px(p.ctl, -0.05),
      font: font + 'px', fs: p.fs + 'px', pad: p.px + 'px', pt: ((40 - p.fs) / 2 - 0.75).toFixed(2) + 'px'
    };
  }

  // widths as they are now; they change with the language and once the web fonts have loaded
  function measure(nav) {
    const texts = Array.from(nav.querySelectorAll('[data-nav-label]')).map((el) => {
      const r = document.createRange(); r.selectNodeContents(el);
      return r.getBoundingClientRect().width * 16 / (parseFloat(getComputedStyle(el).fontSize) || 16);
    });
    const w = (sel) => { const el = nav.querySelector(sel); return el ? el.offsetWidth : 0; };
    return {
      texts: texts.length === 3 && texts.every((t) => t) ? texts : [50, 110, 80],
      ctl: { lang: w('.hd-lang') || 60, motion: w('.hd-motion') || 105 }
    };
  }

  window.mtHeader = { plan, measure };
})();

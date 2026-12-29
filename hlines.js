/* Design-system rule: a horizontal line that runs the whole width of the grid frame (from the left rail to the right rail)
   continues to the edges of the screen, as if it went on beyond it. Lines that stop inside the frame stay as they are.
   Case pages: only the lines BETWEEN sections and subsections go on to the screen edges (KEEP below); the lines inside one
   (intro → content, table rows, picture → caption) end at the frame. So the edge of the screen shows where a new part starts.

   How: every grid cell's top and bottom border (and the line of .seam-top, the hero → Selected Works edge) is collected;
   borders on the same pixel row are joined, and where they cover the frame from its left to its right edge, two 1px pieces
   in the same colour are drawn in the gutters, from the screen edge to the frame. They live in one layer (.hl-layer) in page
   coordinates, so they scroll with the page; recomputed only when the layout changes (resize, fonts, images, accordions).
   The floating glass cells (.tone: header) are not part of the frame and are skipped.
   Shared by index.html and the case pages. */
(() => {
  const layer = document.createElement('div');
  layer.className = 'hl-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  // case pages: the top edge of these elements starts a new section or subsection, or closes the last one (the rail, the footer).
  // A subsection directly under its section's intro belongs to that intro, so the first one is left out.
  const KEEP = document.querySelector('.cs-next')
    ? '.cs-section, .cs-next, .cs-kd-block + .cs-kd-block, :not(.cs-section) + .cs-principles, .cs-next + .cs-rail, .cs-footer .cs-row, .cs-footer .cs-row + .cs-rail, .cs-footer .cs-rail:last-child'
    : '';

  const visible = (c) => { const m = c.match(/[\d.]+/g); return m && (m[3] === undefined || +m[3] > 0); };

  function build() {
    const W = document.documentElement.clientWidth, sy = window.scrollY;
    const edges = [];
    let L = Infinity, R = -Infinity;
    document.querySelectorAll('.cell').forEach((el) => {
      if (el.closest('header') || el.classList.contains('tone')) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      L = Math.min(L, r.left); R = Math.max(R, r.right);
      const cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopWidth) && visible(cs.borderTopColor)) edges.push({ y: r.top + sy, a: r.left, b: r.right, c: cs.borderTopColor });
      if (parseFloat(cs.borderBottomWidth) && visible(cs.borderBottomColor)) edges.push({ y: r.bottom - 1 + sy, a: r.left, b: r.right, c: cs.borderBottomColor });
    });
    document.querySelectorAll('.seam-top').forEach((el) => {
      const r = el.getBoundingClientRect(), c = getComputedStyle(el).getPropertyValue('--grid-line').trim();
      if (r.width) edges.push({ y: r.top + 2 + sy, a: r.left + 2, b: r.right - 2, c: c || 'rgba(255,255,255,.13)' });
    });
    if (!isFinite(L) || L < 1) { layer.textContent = ''; return; }   // no gutters to extend into

    // rows: borders closer than a pixel (cells overlap by 1px) are one line
    edges.sort((p, q) => p.y - q.y);
    const rows = [];
    edges.forEach((e) => {
      const row = rows[rows.length - 1];
      if (row && e.y - row.y < 1) row.list.push(e); else rows.push({ y: e.y, list: [e] });
    });

    const tops = KEEP ? [...document.querySelectorAll(KEEP)].map((el) => el.getBoundingClientRect().top + sy) : null;

    const html = [];
    rows.forEach((row) => {
      const segs = row.list.slice().sort((p, q) => p.a - q.a);
      let reach = segs[0].a;
      if (reach > L + 2) return;
      for (const s of segs) { if (s.a > reach + 2) return; reach = Math.max(reach, s.b); }
      if (reach < R - 2) return;
      if (tops && !tops.some((t) => Math.abs(t - row.y) < 1.5)) return;
      const y = Math.round(row.y), c = row.list[0].c;
      html.push('<i style="top:' + y + 'px;left:0;width:' + Math.round(L) + 'px;background:' + c + '"></i>',
        '<i style="top:' + y + 'px;left:' + Math.round(R) + 'px;width:' + Math.max(0, W - Math.round(R)) + 'px;background:' + c + '"></i>');
    });
    const out = html.join('');
    if (out !== layer._html) { layer.innerHTML = out; layer._html = out; }
  }

  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => requestAnimationFrame(build)); };
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') schedule(); }, true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(schedule).observe(document.body);
  schedule();
})();

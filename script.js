/* Mykyta Tsivkunov — portfolio
   1. SETTINGS  — glass style, colours and the halftone headline (were the Tweaks on the design canvas)
   2. Runtime   — fills the bindings in index.html
   3. Component — header, magnet grid, halftone particles, line colours, layout on the grid */

/* ===== 1. Settings ===== */
const SETTINGS = {
  // Glass
  glass: "frosted", // liquid | frosted | blur
  // Halftone
  line1: "Complexity,",
  line2: "made clear",
  font: "900|Sofia Sans",
  size: 64, // 30–100%
  pattern: "dots", // dots | lines
  angle: 0, // 0–90°
  spacing: 5, // 5–22px
  dotSize: 91, // 20–120%
  fade: 7, // 0–100%
  radius: 78, // 20–320px
  drag: 44, // 0–200%
  scatter: 52, // 0–200%
  chaos: 18, // 0–100%
  stretch: 122, // 0–200%
  spring: 42, // 5–200
  damping: 9, // 1–40
  dots: "#efece4"
};

// German texts (prefs.js): the halftone lines are drawn on a canvas, so they are translated here
const T = (s) => (window.mtI18n ? window.mtI18n.t(s) : s);
const noMotion = () => (window.mtNoMotion ? window.mtNoMotion() : matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ===== 2. Runtime ===== */
/* Small render runtime.
   The page markup in index.html carries bindings instead of a framework:
     data-text="path"        → text content from renderVals()
     data-tpl-<attr>="… {{ path }} …" → attribute value filled from renderVals()
     data-if="path"          → element shown only while the value is truthy
     data-on-<event>="path"  → event handler from renderVals()
     data-ref="path"         → function called once with the element
   Component.setState() re-renders on the next animation frame. */
class DCLogic {
  constructor(props) { this.props = props; this.state = {}; }
  setState(patch) {
    const next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    this.state = Object.assign({}, this.state, next);
    DC.schedule();
  }
  forceUpdate() { DC.schedule(); }
}

const DC = (() => {
  const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
  const fill = (t, vals) => t.replace(/\{\{\s*([\w.$]+)\s*\}\}/g, (m, p) => { const v = get(vals, p); return v == null ? '' : String(v); });
  let comp, vals, queued = false;
  const tpls = [];
  function render() {
    queued = false;
    vals = comp.renderVals();
    document.querySelectorAll('[data-if]').forEach((el) => { el.hidden = !get(vals, el.dataset.if); });
    for (const [el, name, t] of tpls) { const v = fill(t, vals); if (el.getAttribute(name) !== v) el.setAttribute(name, v); }
    document.querySelectorAll('[data-text]').forEach((el) => { const v = get(vals, el.dataset.text); el.textContent = v == null ? '' : String(v); });
  }
  return {
    schedule() { if (!queued && comp) { queued = true; requestAnimationFrame(render); } },
    start(Component, props) {
      const root = document.documentElement;
      root.classList.add('lay-still');   // styles.css: no header transitions until the first layout is on screen
      comp = new Component(props);
      document.querySelectorAll('*').forEach((el) => {
        for (const a of Array.from(el.attributes)) {
          if (a.name.startsWith('data-tpl-')) tpls.push([el, a.name.slice(9), a.value]);
          if (a.name.startsWith('data-on-')) {
            const ev = a.name.slice(8), path = a.value;
            el.addEventListener(ev, (e) => { const fn = get(vals, path); if (typeof fn === 'function') fn(e); });
          }
        }
      });
      render();
      document.querySelectorAll('[data-ref]').forEach((el) => { const fn = get(vals, el.dataset.ref); if (typeof fn === 'function') fn(el); });
      if (comp.componentDidMount) comp.componentDidMount();
      // the page is shown once its layout is in place (inline script in <head>, styles.css): this frame runs after the render that
      // componentDidMount scheduled, before the next paint
      // (two frames later the header's transitions come back, once its first widths have been drawn)
      requestAnimationFrame(() => {
        root.classList.remove('lay-wait');
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('lay-still')));
      });
    }
  };
})();

/* ===== 3. Page logic ===== */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    // What I offer: a link from a case page header (nav.js, index.html?offer=brand#offer) opens that service
    const svc0 = { ux: 0, brand: 1, graphic: 2 }[new URLSearchParams(location.search).get('offer')] || 0;
    this.state = { open: null, svc: svc0, note: '', grid: null, compact: false };
    // CV file (PDF, downloaded under its own name: the links carry the download attribute)
    this.cvHref = 'assets/cv/Lebenslauf_Mykyta_Tsivkunov.pdf';
    // Magnet grid settings (from index.html)
    this.cfg = {
      // magnet: every dot within `range` (in grid cells) is drawn towards the pointer, the pull fading smoothly to zero at the
      // edge, so dots join and leave gradually; the spring is critically damped (damping 1 = no overshoot), so a dot glides to
      // its target and back home in a straight line instead of bouncing round it
      cell: 67, stiffness: 90, damping: 1.05, pull: 0.5, range: 2.3, maxDisp: 130,
      sqRest: 4, sqActive: 7, trail: true, trailLen: 14, link: true,
      lattice: 'rgba(255,255,255,.13)', square: [238, 247, 240], ring: 'rgba(238,247,240,.9)'
    };
    this.mg = { W: 0, H: 0, c: 67, cols: 0, rows: 0, ox: 0, oy: 0, dots: [], mouse: { x: -9999, y: -9999, inside: false }, ring: { x: 0, y: 0, a: 0 }, running: false, last: 0 };
    this.setHero = (el) => { this.heroEl = el; };
    this.setCanvas = (el) => { this.cvEl = el; };
    // phones (the same 760px breakpoint as styles.css): a still grid that does not follow the finger, the headline in plain
    // solid letters instead of halftone dots, and no floating Download CV (styles.css, .hero-cv; Contact has its own button)
    this.phoneMq = matchMedia('(max-width: 760px)');
    this.isPhone = () => this.phoneMq.matches;
    this.mgMove = (e) => { if (this.isPhone()) return; this.mgPointer(e); this.htPointer(e); };
    this.mgLeave = () => { this.mg.mouse.inside = false; this.mgWake(); this.ht.ptr.inside = false; this.htWake(); };
    this.mgUp = (e) => { if (e.pointerType !== 'mouse') { this.mg.mouse.inside = false; this.mgWake(); this.ht.ptr.inside = false; this.htWake(); } };
    // Halftone Wordmark (engine from "Halftone Wordmark — эффект частиц")
    this.ht = { W: 0, H: 0, P: [], running: false, last: 0, token: 0, ptr: { x: -1e4, y: -1e4, px: -1e4, py: -1e4, inside: false, moved: false } };
    this.setHt = (el) => { this.htEl = el; };
    this.setInfo = (el) => { this.infoEl = el; };
    this.setContact = (el) => { this.contactEl = el; };
    // line colours of the header cells and Download CV follow the background behind them: tone.js (class "tone")
    this.htLoop = (t) => {
      if (this.dead) return;
      const h = this.ht;
      const dt = Math.min(1 / 30, (t - h.last) / 1000 || 1 / 60); h.last = t;
      let e = this.htStep(dt / 2); e = this.htStep(dt / 2);   // two substeps, as in the original
      this.htDraw();
      if (e < 0.02 || document.hidden) { this.htSnap(); this.htDraw(); h.running = false; return; }
      this.htRaf = requestAnimationFrame(this.htLoop);
    };
    this.mgLoop = (t) => {
      if (this.dead) return;
      const m = this.mg;
      const dt = Math.min(0.033, (t - m.last) / 1000 || 0.016); m.last = t;
      const e = this.mgStep(dt); this.mgDraw();
      if (e < 0.5 || document.hidden) { m.running = false; return; }
      this.raf = requestAnimationFrame(this.mgLoop);
    };
  }

  componentDidMount() {
    if (!this.heroEl || !this.cvEl) return;
    this.ctx = this.cvEl.getContext('2d');
    this.reduced = noMotion();
    // the switches in the name cell (index.html, .hd-ctl): headerLayout measures them to see what fits next to the name
    this.langEl = document.querySelector('.hd-lang');
    this.motionEl = document.querySelector('.hd-motion');
    this.navLabelEls = document.querySelectorAll('header nav a[aria-haspopup] > span');   // Work, What I offer, Contact (navSplit)
    // Motion switched off (prefs.js): the hero stops at once, dots and headline back in place; switched on: the scroll effect resumes
    this.onMotion = () => {
      this.reduced = noMotion();
      if (this.reduced) {
        if (this.innerEl) this.innerEl.style.transform = '';
        if (this.shadeEl) this.shadeEl.style.opacity = '';
        if (this.sheetShadowEl) this.sheetShadowEl.style.opacity = '';
        for (const d of this.mg.dots) { d.x = d.hx; d.y = d.hy; d.vx = d.vy = 0; d.trail = []; }
        this.mgDraw(); this.htSnap(); this.htDraw();
      } else if (this.sheetFx) this.sheetFx();
    };
    window.addEventListener('mt-motion', this.onMotion);
    // language changed (prefs.js): new halftone lines, and the switches' widths may differ
    this.onLang = () => { clearTimeout(this.htT); this.htBuild(); this.setState({}); };
    window.addEventListener('mt-lang', this.onLang);
    this.fine = matchMedia('(pointer: fine)').matches;
    if (this.htEl) this.htCtx = this.htEl.getContext('2d');
    this.extEls = Array.from(this.heroEl.querySelectorAll('.mg-ext'));
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => { this.mgBuild(); clearTimeout(this.htT); this.htT = setTimeout(() => this.htBuild(), 120); });
      this.ro.observe(this.heroEl);
      if (this.infoEl) this.ro.observe(this.infoEl);
    }
    this.onVis = () => { if (!document.hidden) { this.mgWake(); this.htWake(); } };
    document.addEventListener('visibilitychange', this.onVis);
    // Hero → Selected Works: the hero is sticky; while Selected Works slides over it, the hero shrinks to 94% and darkens,
    // and the sheet's shadow grows (progress p: 0 at the top of the page → 1 once the hero is covered)
    this.innerEl = this.heroEl.querySelector('.mg-inner');
    this.shadeEl = this.heroEl.querySelector('.mg-shade');
    this.sheetEl = document.querySelector('.sheet');
    this.sheetShadowEl = this.sheetEl && this.sheetEl.querySelector('.sheet-shadow');
    this.sheetFx = () => {
      if (!this.innerEl || this.reduced) return;
      const H = this.heroEl.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / H));
      this.innerEl.style.transform = p ? 'scale(' + (1 - 0.06 * p).toFixed(4) + ')' : '';
      if (this.shadeEl) this.shadeEl.style.opacity = (0.55 * p).toFixed(3);
      if (this.sheetShadowEl) this.sheetShadowEl.style.opacity = p.toFixed(3);
    };
    // header: the name cell shrinks to the nav height once the hero has scrolled under the header
    // scroll work runs once per frame and reads the layout before writing to it (sheetFx), so the browser lays out only once
    this.scrollWork = () => {
      if (!this.heroEl) return;
      const compact = window.scrollY > 0;   // collapse as soon as the page starts scrolling (the hero itself is sticky)
      // the floating Download CV dissolves into a blur once Case Studies has slid over about a third of the screen,
      // and comes back when the page is scrolled up again (Contact further down has its own button)
      const cvHidden = !!(this.sheetEl && this.sheetEl.getBoundingClientRect().top < window.innerHeight * 2 / 3);
      // once Case Studies covers the hero completely, its drifting background stops (styles.css, .mg-hero.is-covered)
      const covered = window.scrollY >= this.heroEl.offsetHeight;
      this.sheetFx();
      if (covered !== this.covered) { this.covered = covered; this.heroEl.classList.toggle('is-covered', covered); }
      if (compact !== this.state.compact || cvHidden !== this.state.cvHidden) this.setState({ compact, cvHidden });
    };
    this.onScroll = () => { if (!this.scrollRaf) this.scrollRaf = requestAnimationFrame(() => { this.scrollRaf = 0; this.scrollWork(); }); };
    document.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    // Contact + footer fill at least one screen: Contact's min-height subtracts the footer height (index.html, #contact)
    const footer = document.querySelector('footer');
    if (this.contactEl && footer) {
      const setFt = () => this.contactEl.style.setProperty('--ft-h', footer.offsetHeight + 'px');
      setFt();
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(setFt).observe(footer);
    }
    // header menus open on click only: a click anywhere outside the header or Esc closes the open one
    document.addEventListener('click', (e) => { if (this.state.open && !e.target.closest('header nav')) this.setState({ open: null }); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !this.state.open) return;
      const link = document.querySelector('header nav a[aria-expanded="true"]');
      this.setState({ open: null });
      if (link) link.focus();
    });
    this.onScroll();
    this.mgBuild();
    this.htBuild();
    // the hero text's width (does it clear Download CV?) depends on the web fonts: measure again once they have loaded
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!this.dead) { this.mgBuild(); this.setState({}); } });
    // arriving with #work / #offer / #contact (links from the case pages): the browser jumps there before the grid layout is
    // set, while the sections are still stacked and taller, and ends up too far down. Jump again once the layout is in place
    // (next frames, fonts, load), unless the visitor has started scrolling by then.
    if (location.hash.length > 1) {
      let moved = false;
      const stop = () => { moved = true; };
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));
      const toHash = () => {
        const t = !moved && !this.dead && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
      };
      requestAnimationFrame(() => requestAnimationFrame(toHash));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(toHash);
      window.addEventListener('load', () => requestAnimationFrame(toHash), { once: true });
    }
  }

  componentDidUpdate(prev) {
    const rebuild = ['line1', 'line2', 'font', 'size', 'pattern', 'angle', 'spacing', 'dotSize', 'fade'];
    if (rebuild.some((k) => prev[k] !== this.props[k])) { clearTimeout(this.htT); this.htT = setTimeout(() => this.htBuild(), 60); }
    else if (['radius', 'drag', 'scatter', 'chaos', 'stretch', 'spring', 'damping', 'dots'].some((k) => prev[k] !== this.props[k])) { this.htDraw(); this.htWake(); }
  }

  // a halftone line in the current language (prefs.js), looked up once per line and language
  htLine(s) {
    const key = (window.mtI18n ? window.mtI18n.lang() : 'en') + '|' + s;
    if (!this.htT9 || !(key in this.htT9)) this.htT9 = Object.assign(this.htT9 || {}, { [key]: T(s) });
    return this.htT9[key];
  }

  htS() {
    const p = this.props, n = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v)) ? d : +v;
    return {
      line1: this.htLine(p.line1 ?? 'Complexity,'), line2: this.htLine(p.line2 ?? 'made clear'), font: p.font ?? '900|Sofia Sans', size: n(p.size, 64),
      pattern: p.pattern ?? 'dots', angle: n(p.angle, 0), spacing: Math.max(2, n(p.spacing, 5)), dotSize: n(p.dotSize, 91), fade: n(p.fade, 83),
      radius: n(p.radius, 78), drag: n(p.drag, 44), scatter: n(p.scatter, 52), chaos: n(p.chaos, 18), stretch: n(p.stretch, 122),
      spring: n(p.spring, 42), damping: n(p.damping, 9), fg: p.dots ?? '#efece4'
    };
  }

  async htBuild() {
    const cv = this.htEl, ctx = this.htCtx, hero = this.heroEl;
    if (!cv || !ctx || !hero) return;
    const h = this.ht, S = this.htS(), token = ++h.token;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = hero.clientWidth, H = hero.clientHeight;
    if (!W || !H) return;
    const [weight, family] = S.font.split('|');
    const l1 = (S.line1 || '').trim() || ' ', l2 = (S.line2 || '').trim();
    try { await document.fonts.load(weight + ' 100px "' + family + '"', l1 + l2); } catch (e) {}
    if (token !== h.token || this.dead) return;
    h.W = W; h.H = H;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. both lines into an offscreen mask: line 1 on the left gutter, line 2 on the right gutter, a little lower
    const m = document.createElement('canvas'); m.width = W; m.height = H;
    const mc = m.getContext('2d', { willReadFrequently: true });
    const gutter = parseFloat(getComputedStyle(hero).getPropertyValue('--gutter')) || 48;
    const left = Math.max(0, (W - 1800) / 2) + gutter, right = W - left, usableW = right - left;
    const topLimit = 20 + (W < 760 ? 112 : 72) + 40;
    const bottomLimit = (this.infoEl ? this.infoEl.offsetTop + (this.infoUp || 0) : H - 220) - 40;
    const font = (fs) => weight + ' ' + fs + 'px "' + family + '", sans-serif';
    mc.font = font(100);
    const a1 = mc.measureText(l1), a2 = mc.measureText(l2 || ' ');
    const cap = mc.measureText('H'), capH = cap.actualBoundingBoxAscent || 72;
    const h1 = a1.actualBoundingBoxAscent + a1.actualBoundingBoxDescent;
    const h2 = l2 ? a2.actualBoundingBoxAscent + a2.actualBoundingBoxDescent : 0;
    const gap = l2 ? capH * 0.55 : 0;
    let fs = 100 * (usableW * S.size / 100) / (a1.width || 1);
    if (l2) fs = Math.min(fs, 100 * usableW / (a2.width || 1));
    fs = Math.min(fs, 100 * Math.max(40, bottomLimit - topLimit) / (h1 + gap + h2 || 1));
    mc.font = font(fs);
    const t1 = mc.measureText(l1), t2 = mc.measureText(l2 || ' ');
    const k = fs / 100, blockH = (h1 + gap + h2) * k;
    const y0 = topLimit + Math.max(0, (bottomLimit - topLimit - blockH) / 2);
    const base1 = y0 + t1.actualBoundingBoxAscent;
    const base2 = base1 + t1.actualBoundingBoxDescent + gap * k + t2.actualBoundingBoxAscent;
    const x1 = left + t1.actualBoundingBoxLeft;
    const x2 = right - t2.actualBoundingBoxRight;
    // phones: the two lines as plain text in the same font, size and place, drawn by htDraw; no dots, no pointer
    if (this.isPhone()) {
      h.plain = { font: font(fs), l1, x1, base1, l2, x2, base2 }; h.P = []; h.ptr.inside = false;
      this.htDraw();
      return;
    }
    h.plain = null;
    mc.fillStyle = '#fff';
    mc.fillText(l1, x1, base1);
    if (l2) mc.fillText(l2, x2, base2);
    const lines = [{ top: base1 - t1.actualBoundingBoxAscent, bot: base1 + t1.actualBoundingBoxDescent }];
    if (l2) lines.push({ top: base2 - t2.actualBoundingBoxAscent, bot: base2 + t2.actualBoundingBoxDescent });
    const box = { x0: left - 20, x1: right + 20, y0: lines[0].top - 20, y1: lines[lines.length - 1].bot + 20 };

    // 2. summed-area table of alpha → average coverage per cell
    const img = mc.getImageData(0, 0, W, H).data;
    const sat = new Float32Array((W + 1) * (H + 1));
    for (let y = 0; y < H; y++) { let row = 0;
      for (let x = 0; x < W; x++) { row += img[(y * W + x) * 4 + 3] / 255; sat[(y + 1) * (W + 1) + x + 1] = sat[y * (W + 1) + x + 1] + row; } }
    const avg = (cx, cy, r) => {
      const xa = Math.max(0, Math.floor(cx - r)), xb = Math.min(W, Math.ceil(cx + r)), ya = Math.max(0, Math.floor(cy - r)), yb = Math.min(H, Math.ceil(cy + r));
      if (xb <= xa || yb <= ya) return 0;
      return (sat[yb * (W + 1) + xb] - sat[ya * (W + 1) + xb] - sat[yb * (W + 1) + xa] + sat[ya * (W + 1) + xa]) / ((xb - xa) * (yb - ya));
    };

    // 3. a (rotated) halftone grid over the text box
    const sp = S.spacing, an = S.angle * Math.PI / 180, ca = Math.cos(an), sa = Math.sin(an);
    const cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2;
    const R = Math.hypot(box.x1 - box.x0, box.y1 - box.y0) / 2 + sp, n = Math.ceil(R / sp);
    const P = [], map = new Map();
    const mid = lines.length > 1 ? (lines[0].bot + lines[1].top) / 2 : Infinity;
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
      const lx = i * sp, ly = j * sp, x = cx + lx * ca - ly * sa, y = cy + lx * sa + ly * ca;
      if (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1) continue;
      let cov = avg(x, y, sp * 0.5);
      if (S.fade > 0) { const L = y < mid ? lines[0] : lines[lines.length - 1]; const t = (y - L.top) / ((L.bot - L.top) || 1); cov *= 1 - (S.fade / 100) * Math.max(0, Math.min(1, t)); }
      if (cov < 0.04) continue;
      const r = Math.sqrt(cov) * sp * (S.dotSize / 100) / 2;      // halftone: area ∝ coverage
      map.set(j + ':' + i, P.length);
      P.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r, row: j, col: i, next: -1 });
    }
    P.forEach((q) => { const nx = map.get(q.row + ':' + (q.col + 1)); if (nx !== undefined) q.next = nx; });
    h.P = P;
    this.htDraw();
    this.htWake();
  }

  htPointer(e) {
    if (!this.heroEl || this.reduced || this.ht.plain) return;
    // canvas coordinates: the hero content may be scaled down by the scroll transition
    const p = this.ht.ptr, r = (this.htEl || this.heroEl).getBoundingClientRect(), s = r.width / (this.ht.W || r.width) || 1;
    const x = (e.clientX - r.left) / s, y = (e.clientY - r.top) / s;
    if (!p.inside) { p.px = x; p.py = y; }
    p.x = x; p.y = y; p.inside = true; p.moved = true; this.htWake();
  }

  htWake() {
    const h = this.ht;
    if (!h.running && this.htCtx && !this.dead) { h.running = true; h.last = performance.now(); this.htRaf = requestAnimationFrame(this.htLoop); }
  }

  htSnap() { for (const q of this.ht.P) { q.x = q.hx; q.y = q.hy; q.vx = q.vy = 0; } }

  htDistToSeg(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
    const qx = ax + t * dx, qy = ay + t * dy; return [Math.hypot(px - qx, py - qy), qx, qy];
  }

  htStep(dt) {
    const h = this.ht, S = this.htS(), ptr = h.ptr;
    let energy = 0;
    const mdx = ptr.x - ptr.px, mdy = ptr.y - ptr.py, speed = Math.hypot(mdx, mdy);
    const active = ptr.inside && ptr.moved && speed > 0.1;
    const Rr = S.radius, drag = S.drag / 100, sc = S.scatter / 100, ch = S.chaos / 100, k = S.spring, c = S.damping;
    for (const p of h.P) {
      if (active) {
        const [d, qx, qy] = this.htDistToSeg(p.x, p.y, ptr.px, ptr.py, ptr.x, ptr.y);
        if (d < Rr) {
          const f = (1 - d / Rr) ** 2;
          p.vx += mdx * drag * f * 9; p.vy += mdy * drag * f * 9;
          const ox = p.x - qx, oy = p.y - qy, ol = Math.hypot(ox, oy) || 1;
          p.vx += ox / ol * sc * f * speed * 7; p.vy += oy / ol * sc * f * speed * 7;
          if (ch > 0) { p.vx += (Math.random() - 0.5) * ch * f * speed * 14; p.vy += (Math.random() - 0.5) * ch * f * speed * 14; }
        }
      }
      const ax = (p.hx - p.x) * k - p.vx * c, ay = (p.hy - p.y) * k - p.vy * c;
      p.vx += ax * dt; p.vy += ay * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      energy += Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
    }
    ptr.px = ptr.x; ptr.py = ptr.y; ptr.moved = false;
    return energy / (h.P.length || 1);
  }

  htDraw() {
    const ctx = this.htCtx; if (!ctx) return;
    const h = this.ht, S = this.htS(), P = h.P;
    ctx.clearRect(0, 0, h.W, h.H);               // transparent: the green gradient and grid show through
    ctx.fillStyle = S.fg; ctx.strokeStyle = S.fg;
    if (h.plain) {
      const q = h.plain;
      ctx.font = q.font; ctx.fillText(q.l1, q.x1, q.base1);
      if (q.l2) ctx.fillText(q.l2, q.x2, q.base2);
      return;
    }
    const st = S.stretch / 100;
    if (S.pattern === 'dots') {
      ctx.beginPath();
      for (const p of P) {
        const v = Math.hypot(p.vx, p.vy);
        if (st > 0 && v > 20) {
          const e = Math.min(4, 1 + v * 0.004 * st), rot = Math.atan2(p.vy, p.vx);
          const rx = p.r * e, ry = p.r / Math.sqrt(e);
          ctx.moveTo(p.x + rx * Math.cos(rot), p.y + rx * Math.sin(rot));
          ctx.ellipse(p.x, p.y, rx, ry, rot, 0, Math.PI * 2);
        } else { ctx.moveTo(p.x + p.r, p.y); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); }
      }
      ctx.fill();
    } else {
      const buckets = new Map();
      for (const p of P) {
        const w = Math.max(0.6, p.r * 2);
        if (p.next >= 0) {
          const q = P[p.next], ww = Math.round((p.r + q.r) * 2) / 2;
          let path = buckets.get(ww); if (!path) { path = new Path2D(); buckets.set(ww, path); }
          path.moveTo(p.x, p.y); path.lineTo(q.x, q.y);
        } else { ctx.beginPath(); ctx.arc(p.x, p.y, w / 2, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.lineCap = 'round';
      for (const [w, path] of buckets) { ctx.lineWidth = Math.max(0.6, w * 0.62); ctx.stroke(path); }
    }
  }

  componentWillUnmount() {
    this.dead = true;
    if (this.ro) this.ro.disconnect();
    if (this.onVis) document.removeEventListener('visibilitychange', this.onVis);
    if (this.onScroll) document.removeEventListener('scroll', this.onScroll, { capture: true });
    if (this.onMotion) window.removeEventListener('mt-motion', this.onMotion);
    if (this.onLang) window.removeEventListener('mt-lang', this.onLang);
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.scrollRaf) cancelAnimationFrame(this.scrollRaf);
    if (this.htRaf) cancelAnimationFrame(this.htRaf);
    clearTimeout(this.htT);
  }

  mgBuild() {
    const hero = this.heroEl, cv = this.cvEl, ctx = this.ctx;
    if (!hero || !cv || !ctx) return;
    const m = this.mg;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    m.W = hero.clientWidth;
    if (!m.W || !hero.clientHeight) return;
    // columns sit exactly on the page gutters (same lines as the header and every section)
    const gutter = parseFloat(getComputedStyle(hero).getPropertyValue('--gutter')) || 48;
    const left = Math.max(0, (m.W - 1800) / 2) + gutter;
    const span = Math.max(1, m.W - 2 * left);
    const target = m.W < 760 ? 52 : this.cfg.cell;
    const cols = Math.max(1, Math.round(span / target));
    const c = span / cols; m.c = c;
    const wrap = m.W < 760 || span < 260 + 3 * 96;
    // rows: one line on the header's top edge (y = 20) and one on the hero's bottom edge, so the hero fills the screen
    // and its last row ends exactly where Selected Works begins (.seam-top in index.html). To fit both, the row height cy
    // differs from the column width c by at most c / (2 × rows) — under a pixel on a typical desktop screen.
    m.H = hero.getBoundingClientRect().height;
    const nRows = Math.max(1, Math.round((m.H - 20) / c));
    const cy = (m.H - 20) / nRows; m.cy = cy;
    const g0 = this.state.grid;
    if (!g0 || g0.n !== cols || Math.abs(g0.c - c) > 0.01 || Math.abs(g0.cy - cy) > 0.01 || g0.wrap !== wrap) this.setState({ grid: { c, cy, n: cols, wrap } });
    m.ox = left - Math.ceil(left / c) * c;
    m.oy = 20 - Math.ceil(20 / cy) * cy;             // a row line on the header's top edge
    document.documentElement.style.setProperty('--grid-c', c.toFixed(2) + 'px');
    cv.width = m.W * dpr; cv.height = m.H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    m.cols = Math.ceil((m.W - m.ox) / c) + 1; m.rows = Math.ceil((m.H - m.oy) / cy) + 1;
    if (this.isPhone()) m.mouse.inside = false;   // phones: the dots stay in place
    m.dots = [];
    for (let r = 0; r < m.rows; r++) for (let k = 0; k < m.cols; k++) {
      const x = m.ox + k * c, y = m.oy + r * cy;
      if (y > m.H - 1) continue;                     // the bottom row belongs to the Selected Works top line
      m.dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, trail: [] });
    }
    this.mgDraw();
    this.mgExt(dpr);
    this.mgWake();
    this.placeCv(left);
  }

  // Download CV: 3 grid cells wide, 1 cell tall, right edge on the right grid line, on the row of the "Augsburg, Germany…" line
  // Download CV: 4 grid cells wide, 1 cell tall; its right edge stays on the rightmost grid line at every screen width
  placeCv(left) {
    const m = this.mg, c = m.c, cy = m.cy || c, info = this.infoEl;
    if (!c || !m.W) return;
    const CELLS = 4;
    const x = m.W - left - CELLS * c;
    let k;
    const line = info && info.lastElementChild;
    if (info && line && m.W >= 760) {
      const mid = info.offsetTop + line.offsetTop + line.offsetHeight / 2;
      k = Math.floor((mid - m.oy) / cy);
    } else {
      k = Math.floor((m.H - m.oy) / cy) - 1;         // phones: the last full row of the hero
    }
    const vh = window.innerHeight || m.H;
    while (k > 0 && m.oy + (k + 1) * cy > Math.min(m.H, vh) - 4) k--;   // keep it on screen
    const box = { x, y: m.oy + k * cy, w: CELLS * c, h: cy };
    // the "UX/UI Designer… / Augsburg, Germany…" block drops so its last line ends on Download CV's bottom edge (one grid line).
    // A transform, not a new bottom: offsetTop stays the same, so this row and the headline's space are measured as before
    // Where the text would run into the button (tablets, phones), the block sits on the button's top edge instead.
    if (info && line) {
      let shift = 0;
      {
        const ir = (this.innerEl || this.heroEl).getBoundingClientRect(), s = ir.width / m.W || 1;
        // right end of the actual text (text nodes only: element boxes span the full width) and of the pills
        let right = -Infinity;
        const rg = document.createRange(), tw = document.createTreeWalker(info, NodeFilter.SHOW_TEXT);
        for (let n = tw.nextNode(); n; n = tw.nextNode()) {
          if (!n.textContent.trim()) continue;
          rg.selectNodeContents(n); right = Math.max(right, rg.getBoundingClientRect().right);
        }
        info.querySelectorAll('.mg-pill').forEach((p) => { right = Math.max(right, p.getBoundingClientRect().right); });
        // phones: no floating Download CV, so the text always ends on the hero's last row line
        const clear = this.isPhone() || (right - ir.left) / s + 16 <= x;
        shift = (clear ? box.y + box.h : box.y) - (info.offsetTop + line.offsetTop + line.offsetHeight);
      }
      info.style.transform = Math.abs(shift) > 0.5 ? 'translateY(' + shift.toFixed(2) + 'px)' : '';
      // lifted above the button: the headline must leave room for it (htBuild); rebuild it when the lift changes
      const up = Math.min(0, shift);
      if (Math.abs(up - (this.infoUp || 0)) > 0.5) { this.infoUp = up; if (this.htEl) { clearTimeout(this.htT); this.htT = setTimeout(() => this.htBuild(), 60); } }
    }
    const b0 = this.state.cvBox;
    if (!b0 || ['x', 'y', 'w', 'h'].some((key) => Math.abs(b0[key] - box[key]) > 0.5)) this.setState({ cvBox: box });
    if (this.onScroll) this.onScroll();
  }

  mgPointer(e) {
    if (!this.heroEl) return;
    const m = this.mg, r = (this.cvEl || this.heroEl).getBoundingClientRect(), s = r.width / (m.W || r.width) || 1;
    m.mouse.x = (e.clientX - r.left) / s; m.mouse.y = (e.clientY - r.top) / s;
    if (!m.mouse.inside) { m.ring.x = m.mouse.x; m.ring.y = m.mouse.y; }
    m.mouse.inside = true; this.mgWake();
  }

  mgWake() {
    const m = this.mg;
    if (!m.running && this.ctx && !this.dead) { m.running = true; m.last = performance.now(); this.raf = requestAnimationFrame(this.mgLoop); }
  }

  mgStep(dt) {
    const C = this.cfg, m = this.mg, dots = m.dots, mouse = m.mouse, ring = m.ring;
    const R = C.range * m.c, k = C.stiffness, c = 2 * Math.sqrt(k) * C.damping;
    const on = mouse.inside && !this.reduced;
    let energy = 0;
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i]; let tx = d.hx, ty = d.hy, held = false;
      if (on) {
        const dx = mouse.x - d.hx, dy = mouse.y - d.hy, dist = Math.hypot(dx, dy);
        if (dist < R) {
          const u = 1 - dist / R, f = C.pull * u * u * (3 - 2 * u);   // smoothstep: full pull at the pointer, none at the edge
          let px = dx * f, py = dy * f; const len = Math.hypot(px, py);
          if (len > C.maxDisp) { px *= C.maxDisp / len; py *= C.maxDisp / len; }
          tx += px; ty += py; held = true;
        }
      }
      const ax = (tx - d.x) * k - d.vx * c, ay = (ty - d.y) * k - d.vy * c;
      d.vx += ax * dt; d.vy += ay * dt; d.x += d.vx * dt; d.y += d.vy * dt;
      d.trail.unshift({ x: d.x, y: d.y }); if (d.trail.length > C.trailLen) d.trail.pop();
      // until every dot (held ones included) has settled on its target; then the loop stops, even with the pointer resting
      // on the hero, and the next pointer move wakes it again
      energy += Math.abs(d.vx) + Math.abs(d.vy) + Math.abs(d.x - tx) + Math.abs(d.y - ty);
    }
    const follow = this.reduced ? 1 : Math.min(1, dt * 18);   // motion off: the diamond sits on the pointer
    ring.x += (mouse.x - ring.x) * follow;
    ring.y += (mouse.y - ring.y) * follow;
    const target = mouse.inside ? 1 : 0;
    ring.a += (target - ring.a) * Math.min(1, dt * 8);
    return energy + Math.abs(ring.a - target) * 100 + (mouse.inside ? Math.abs(ring.x - mouse.x) + Math.abs(ring.y - mouse.y) : 0);
  }

  // the horizontal grid lines continue past the hero's left and right edges (two narrow static canvases, .mg-ext),
  // so while the hero shrinks behind Selected Works its rows still run to the screen edges; drawn once per layout
  mgExt(dpr) {
    const m = this.mg, C = this.cfg;
    (this.extEls || []).forEach((el) => {
      const w = Math.ceil(m.W * 0.04);                 // > 3.2%: enough to reach the screen edge at the 94% scale
      el.style.width = w + 'px'; el.width = w * dpr; el.height = m.H * dpr;
      const x = el.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, w, m.H); x.strokeStyle = C.lattice; x.lineWidth = 1; x.beginPath();
      for (let r = 0; r < m.rows; r++) { const yy = m.oy + r * m.cy; if (yy > m.H - 1) break; const y = Math.round(yy) + 0.5; x.moveTo(0, y); x.lineTo(w, y); }
      x.stroke();
    });
  }

  mgDraw() {
    const ctx = this.ctx; if (!ctx) return;
    const C = this.cfg, m = this.mg, W = m.W, H = m.H, c = m.c;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = C.lattice; ctx.lineWidth = 1; ctx.beginPath();
    for (let k = 0; k < m.cols; k++) { const x = Math.round(m.ox + k * c) + 0.5; ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let r = 0; r < m.rows; r++) { const yy = m.oy + r * m.cy; if (yy > H - 1) break; const y = Math.round(yy) + 0.5; ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
    const R = C.square[0], G = C.square[1], B = C.square[2];
    for (const d of m.dots) {
      const disp = Math.hypot(d.x - d.hx, d.y - d.hy), moved = disp > 0.5;
      const t = Math.min(1, disp / 40);
      if (moved && C.link) {
        ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(' + R + ',' + G + ',' + B + ',.45)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(d.hx, d.hy); ctx.lineTo(d.x, d.y); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(' + R + ',' + G + ',' + B + ',.35)';
        ctx.strokeRect(d.hx - 2.5, d.hy - 2.5, 5, 5);
      }
      if (moved && C.trail) {
        ctx.lineCap = 'butt';
        for (let k = 1; k < d.trail.length; k++) {
          const f = 1 - k / d.trail.length, p = d.trail[k - 1], q = d.trail[k];
          ctx.strokeStyle = 'rgba(' + R + ',' + G + ',' + B + ',' + (0.45 * f) + ')'; ctx.lineWidth = C.sqActive * f;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const s = C.sqRest + (C.sqActive - C.sqRest) * t;
      const ang = Math.max(-0.6, Math.min(0.6, (d.vx - d.vy) * 0.002));
      ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(ang);
      ctx.fillStyle = 'rgba(' + R + ',' + G + ',' + B + ',' + (0.55 + 0.45 * t) + ')';
      ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore();
    }
    const ring = m.ring, mouse = m.mouse;
    if (ring.a > 0.01 && this.fine && !window.mtCursor) {   // cursor.js draws it on every page instead
      ctx.globalAlpha = ring.a;
      ctx.strokeStyle = C.ring; ctx.lineWidth = 1.5;
      ctx.save(); ctx.translate(ring.x, ring.y); ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-15, -15, 30, 30); ctx.restore();
      ctx.fillStyle = C.ring; ctx.fillRect(mouse.x - 2.5, mouse.y - 2.5, 5, 5);
      ctx.globalAlpha = 1;
    }
  }

  // the switches' widths (EN | DE, and Motion with its toggle), measured: they change with the language and the web fonts
  ctlWidths() {
    const lang = this.langEl ? this.langEl.offsetWidth : 0, motion = this.motionEl ? this.motionEl.offsetWidth : 0;
    if (lang && motion) this.ctlW = { lang, motion };
    return this.ctlW || { lang: 60, motion: 130 };
  }

  // Header cells snap to the hero grid: every divider sits on a grid line; the hovered cell grows by whole grid cells.
  // On the hero (not compact) the name cell also holds the switches at its right end (index.html, .hd-ctl): both when they fit
  // next to the name, otherwise only EN | DE, for which the name may shrink (down to 18px); on phones (name on its own row, under
  // 760px) only EN | DE. Once the page scrolls they dissolve (is-off). The name never grows on the way down: compact it keeps the smaller size.
  // Phones (the name on its own row): the three nav cells share the row below in whole grid cells, split by the length of
  // their labels: of all splits, the one where the most cramped label has the most room (ties: the most even). Where even that
  // is too narrow at 16px (narrow phones, long German labels), all three labels shrink alike just enough to fit, down to 10px,
  // with 10px instead of 12px at the sides. texts: the labels' widths at 16px. Same rule in case.js / script.js (navSplit).
  // One row (wider screens): equal cells of k grid cells; a label too long for its cell (German "Schwerpunkte") first takes
  // whole grid cells from the name cell, the most cramped label first, as far as the name cell has spare room (spare: what is
  // left next to the name and its switches at the top of the page, so the cells do not change on scroll); only then do all
  // labels shrink alike, down to 10px. Same rule in case.js (navFit).
  navFit(k, c, spare) {
    const texts = this.navTexts(), cols = texts.map(() => k);
    const fits = (i) => (cols[i] * c - 26) / texts[i];
    for (let left = spare; left > 0; left -= 1) {
      let i = 0; cols.forEach((_, j) => { if (fits(j) < fits(i)) i = j; });
      if (fits(i) >= 1) break;
      cols[i] += 1;
    }
    const nav = { cols };
    if (Math.min.apply(null, cols.map((_, i) => fits(i))) >= 1) return { ...nav, navFs: '16px', navPx: '12px', navPt: '11.25px' };
    const s2 = Math.min.apply(null, cols.map((m, i) => (m * c - 22) / texts[i]));
    const fs = Math.max(10, Math.min(16, Math.floor(16 * s2 * 2) / 2));
    return { ...nav, navFs: fs + 'px', navPx: '10px', navPt: ((40 - fs) / 2 - 0.75).toFixed(2) + 'px' };
  }

  navTexts() {
    const texts = Array.from(this.navLabelEls || []).map((el) => {
      const r = document.createRange(); r.selectNodeContents(el);
      return r.getBoundingClientRect().width * 16 / (parseFloat(getComputedStyle(el).fontSize) || 16);
    });
    return texts.length === 3 && texts.every((t) => t) ? texts : [50, 110, 80];
  }

  navSplit(n, c) {
    const texts = this.navTexts();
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

  // the switches' classes: at the top of the page their mode ('' both, 'is-lang' EN | DE only, 'is-off'); scrolled, is-off. EN | DE
  // keeps is-lang while it dissolves, so the Motion switch does not appear next to it for the fade (phones: the row grew over the
  // name and the blurred toggle showed as a dark smudge behind it)
  ctlClass(mode, top) {
    return top ? mode : mode === 'is-lang' ? 'is-lang is-off' : 'is-off';
  }

  headerLayout(o) {
    const G = this.state.grid, top = !this.state.compact;
    const logoH = this.state.compact ? '40px' : (G ? ((G.cy || G.c) + 1).toFixed(2) + 'px' : '72px');   // hero: one grid row, edge to edge on the grid lines
    const full = top ? 30 : 28;   // the name: full size on the hero, shrinks with the cell
    const NAV = ['work', 'offer', 'contact'];
    if (!G) return { wrap: 'wrap', logo: '50%', work: 'calc(50% / 3)', offer: 'calc(50% / 3)', contact: 'calc(50% / 3)', logoH, logoFont: full + 'px', ctl: 'is-off', navFs: '16px', navPx: '12px', navPt: '11.25px' };
    // "MYKYTA TSIVKUNOV" in Inter Tight Bold, letter-spacing -0.038em, is about 9.5 × the font size wide
    const NAME = 9.5, PAD = 28, GAP = 24, MIN_FONT = 18;
    const w = this.ctlWidths(), needLang = w.lang + GAP, needBoth = needLang + w.motion + GAP;
    const fit = (room) => Math.floor(room / NAME * 10) / 10;   // the largest name font for this much room
    // widths rounded down to 0.01px: rounded to nearest, three cells could add up to a hair more than the row (372.01 of 372px on a
    // 412px phone) and the last one wrapped onto a row of its own
    const c = G.c, n = G.n, px = (k, extra) => (Math.floor((k * c + extra) * 100) / 100).toFixed(2) + 'px';
    const MIN_LOGO = 320;   // the name in Inter Tight Bold 30px + padding
    const free = n * c - 260 - 96 * NAV.length, share = free / (NAV.length + 3);
    const k = Math.max(1, Math.round((96 + share) / c));
    const closedLogo = n - NAV.length * k;
    if (G.wrap || closedLogo * c < MIN_LOGO) {
      // name on its own row, the nav cells share the row below, still on grid lines
      const sp = this.navSplit(n, c), b = [0, sp.cells[0], sp.cells[0] + sp.cells[1], n];
      const nav = { navFs: sp.fs + 'px', navPx: sp.px + 'px', navPt: ((40 - sp.fs) / 2 - 0.75).toFixed(2) + 'px' };
      // very narrow phones (under ~355px): the name would be wider than the row and push the page sideways, so it shrinks to fit
      // (32px = padding, borders and a little air); on the hero it also leaves room for EN | DE
      // (tablets in portrait, where the row is wide enough, show both switches; phones only EN | DE)
      const L = n * c, fLang = fit(L - 32 - needLang), lang = fLang >= MIN_FONT;
      const both = window.innerWidth >= 760 && L - PAD - NAME * 30 >= needBoth;
      const fTop = Math.min(30, lang ? fLang : fit(L - 32));
      return { wrap: 'wrap', logo: px(n, 0), work: px(b[1] - b[0], 1), offer: px(b[2] - b[1], 1), contact: px(b[3] - b[2], -0.05), logoH,
               logoFont: Math.min(full, fTop, fit(L - 32)) + 'px', ctl: this.ctlClass(both ? '' : lang ? 'is-lang' : 'is-off', top), ...nav };
    }
    // which switches fit next to the name in the closed name cell
    const L0 = closedLogo * c;
    let mode = 'is-off', fTop = 30;
    if (L0 - PAD - NAME * 30 >= needBoth) mode = '';
    else if (L0 - PAD - NAME * 30 >= needLang) mode = 'is-lang';
    else if (fit(L0 - PAD - needLang) >= MIN_FONT) { mode = 'is-lang'; fTop = fit(L0 - PAD - needLang); }
    // closed: equal nav cells in whole grid cells; hovered: grows by whole cells taken from the name cell, which keeps room for
    // the name (and, on the hero, the switches)
    const keepTop = mode !== 'is-off' ? PAD + NAME * fTop + (mode === '' ? needBoth : needLang) : MIN_LOGO;
    const { cols: fitCols, ...navType } = this.navFit(k, c, Math.max(0, Math.floor((L0 - Math.max(MIN_LOGO, keepTop)) / c)));
    const used = fitCols.reduce((a, m) => a + m, 0) - NAV.length * k;   // grid cells the labels took from the name cell
    const keep = top ? keepTop : MIN_LOGO;
    const room = Math.max(0, Math.floor((L0 - Math.max(MIN_LOGO, keep)) / c) - used);
    const e = o ? Math.max(0, Math.min(room, Math.max(1, Math.round(share / c)))) : 0;
    const cols = {}; NAV.forEach((key, i) => { cols[key] = fitCols[i] + (o === key ? e : 0); });
    const logo = Math.max(1, n - NAV.reduce((a, key) => a + cols[key], 0));
    return { wrap: 'nowrap', logo: px(logo, 1), work: px(cols.work, 1), offer: px(cols.offer, 1), contact: px(cols.contact, 0), logoH,
             logoFont: Math.min(full, fTop) + 'px', ctl: this.ctlClass(mode, top), ...navType };
  }

  // Selected Work and What I offer: every preview is exactly 14 hero-grid cells wide, the text block takes the remaining cells
  workLayout() {
    const G = this.state.grid;
    const stack = { wrap: 'wrap', textA: '100%', imgB: '100%', imgA: '100%', textB: '100%', firstMargin: '0 0 -1px 0', imgBMargin: '0 0 -1px 0', textOrder: 2 };
    if (!G || G.wrap || G.n - 14 < 4) return stack;
    const c = G.c, rest = G.n - 14, px = (k, extra) => (k * c + extra).toFixed(2) + 'px';
    return { wrap: 'nowrap', textA: px(rest, 1), imgB: px(14, 0), imgA: px(14, 1), textB: px(rest, 0), firstMargin: '0 -1px 0 0', imgBMargin: '0', textOrder: 0 };
  }

  // Footer: four equal cells between the rails (boundaries on grid lines), as tall as their text; 2 per row on phones.
  // The space above them is the 1.5-cell spacer at the end of Contact, so the footer adds no height of its own (h).
  footerLayout() {
    const G = this.state.grid;
    if (!G) return { a: '25%', b: '25%', c: '25%', d: '25%', m1: '0', m2: '0', m3: '0', m4: '0', h: '0px' };
    const c = G.c, n = G.n, px = (k, extra) => (k * c + extra).toFixed(2) + 'px';
    if (G.wrap) {
      const k = Math.round(n / 2);
      return { a: px(k, 1), b: px(n - k, 0), c: px(k, 1), d: px(n - k, 0), m1: '0 -1px -1px 0', m2: '0 0 -1px 0', m3: '0 -1px 0 0', m4: '0', h: '0px' };
    }
    const b = [0, 1, 2, 3, 4].map((i) => Math.round(n * i / 4));
    return { a: px(b[1] - b[0], 1), b: px(b[2] - b[1], 1), c: px(b[3] - b[2], 1), d: px(b[4] - b[3], 0),
             m1: '0 -1px 0 0', m2: '0 -1px 0 0', m3: '0 -1px 0 0', m4: '0', h: '0px' };
  }

  // Contact, one row on the grid: photo | Hiring a UX/UI designer? | four links in a 2×2 block (each link 4 grid cells wide).
  // Tablet: photo + hiring on one row, the four links in a row below. Phone: everything stacked, links 2×2.
  contactLayout() {
    const G = this.state.grid;
    const stackAll = { photo: '100%', mPhoto: '0 0 -1px 0', photoAR: '4 / 5', hire: '100%', mHire: '0 0 -1px 0', links: '100%', mLinks: '0',
      c1: '50%', c2: '50%', c3: '50%', c4: '50%', m1: '0 0 -1px 0', m2: '0 0 -1px 0', m3: '0 0 -1px 0', m4: '0' };
    if (!G) return stackAll;
    const c = G.c, n = G.n, px = (k, extra) => (k * c + extra).toFixed(2) + 'px';
    if (G.wrap) {
      const k = Math.round(n / 2);
      return Object.assign(stackAll, { c1: px(k, 1), c2: px(n - k, 0), c3: px(k, 1), c4: px(n - k, 0),
        m1: '0 -1px -1px 0', m2: '0 0 -1px 0', m3: '0 -1px 0 0', m4: '0' });
    }
    if (n < 18) {
      const k = Math.round(n / 2), b = [0, 1, 2, 3, 4].map((i) => Math.round(n * i / 4));
      return { photo: px(k, 1), mPhoto: '0 -1px -1px 0', photoAR: 'auto', hire: px(n - k, 0), mHire: '0 0 -1px 0', links: '100%', mLinks: '0',
        c1: px(b[1], 1), c2: px(b[2] - b[1], 1), c3: px(b[3] - b[2], 1), c4: px(n - b[3], 0),
        m1: '0 -1px 0 0', m2: '0 -1px 0 0', m3: '0 -1px 0 0', m4: '0' };
    }
    const photo = Math.floor((n - 8) / 2), hire = n - 8 - photo;
    return { photo: px(photo, 1), mPhoto: '0 -1px 0 0', photoAR: 'auto', hire: px(hire, 1), mHire: '0 -1px 0 0', links: px(8, 0), mLinks: '0',
      c1: px(4, 1), c2: px(4, 0), c3: px(4, 1), c4: px(4, 0), m1: '0 -1px -1px 0', m2: '0 0 -1px 0', m3: '0 -1px 0 0', m4: '0' };
  }

  renderVals() {
    const o = this.state.open;
    const s = this.state.svc;
    const open = (k) => () => { if (this.state.open !== k) this.setState({ open: k }); };
    // header items: a click opens their menu or closes it again; it does not scroll to the section (the menu entries do)
    const toggle = (k) => (e) => { e.preventDefault(); this.setState({ open: this.state.open === k ? null : k }); };
    const pick = (i, close) => () => this.setState(close ? { svc: i, open: null } : { svc: i });
    return {
      gc: 'g-' + (this.props.glass ?? 'frosted'),
      cv: { href: this.cvHref },
      ct: this.contactLayout(),
      ft: this.footerLayout(),
      setContact: this.setContact,
      cvb: (() => {
        const b = this.state.cvBox, hidden = !!this.state.cvHidden;
        const geo = b ? { left: b.x.toFixed(2) + 'px', top: b.y.toFixed(2) + 'px', width: b.w.toFixed(2) + 'px', height: b.h.toFixed(2) + 'px' }
                      : { left: 'calc(100% - var(--gutter) - 268px)', top: 'calc(100% - 160px)', width: '268px', height: '67px' };
        return Object.assign(geo, { opacity: hidden ? 0 : 1, filter: hidden ? 'blur(10px)' : 'none', pe: hidden ? 'none' : 'auto', tab: hidden ? -1 : 0, ariaHidden: hidden ? 'true' : 'false' });
      })(),
      setHero: this.setHero,
      setCanvas: this.setCanvas,
      setHt: this.setHt,
      setInfo: this.setInfo,
      ht: { line1: T(this.props.line1 ?? 'Complexity,'), line2: T(this.props.line2 ?? 'made clear') },
      mgMove: this.mgMove,
      mgLeave: this.mgLeave,
      mgUp: this.mgUp,
      o: { work: o === 'work', offer: o === 'offer', contact: o === 'contact' },
      cls: { work: o === 'work' ? 'is-open' : '', offer: o === 'offer' ? 'is-open' : '', contact: o === 'contact' ? 'is-open' : '' },
      g: { logo: o ? 2 : 3, work: o === 'work' ? 2 : 1, offer: o === 'offer' ? 2 : 1, contact: o === 'contact' ? 2 : 1 },
      hdr: this.headerLayout(o),
      wk: this.workLayout(),
      toggleWork: toggle('work'),
      toggleOffer: toggle('offer'),
      toggleContact: toggle('contact'),
      close: open(null),
      // the name cell: back to the hero. The hero is sticky, so the browser counts #top as already on screen and would not scroll
      toTop: (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;   // new tab / window: the browser's own
        e.preventDefault();
        this.setState({ open: null });
        window.scrollTo({ top: 0, behavior: noMotion() ? 'auto' : 'smooth' });
        if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      },
      svc: { ux: s === 0, brand: s === 1, graphic: s === 2 },
      svcCls: { ux: s === 0 ? 'is-open' : '', brand: s === 1 ? 'is-open' : '', graphic: s === 2 ? 'is-open' : '' },   // What I offer: open panel, picture shown
      sign: { ux: s === 0 ? '−' : '+', brand: s === 1 ? '−' : '+', graphic: s === 2 ? '−' : '+' },
      pickUx: pick(0, false),
      pickBrand: pick(1, false),
      pickGraphic: pick(2, false),
      pickUxClose: pick(0, true),
      pickBrandClose: pick(1, true),
      pickGraphicClose: pick(2, true)
    };
  }
}

DC.start(Component, SETTINGS);

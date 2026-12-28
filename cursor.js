/* Custom cursor on every page (desktop: a mouse or trackpad that can hover), the same as the hero's: a small square on the
   pointer and a diamond outline that glides after it (script.js draws the hero's own on its canvas; with this file loaded it
   leaves that to here, window.mtCursor).

   Colour: Off White over dark backgrounds, the dark sheet colour over light ones (tone.js reads the colour under the pointer,
   pictures and videos included). It is always one or the other, only the change is eased: a blend in between would fade into
   mid-tones such as the orange of the App case. The green hero keeps the light cursor; the glass cells (header, its menus) are
   pale, so the cursor turns dark over them. Over pictures and videos the lines also get a thin soft contour of the opposite
   colour, because the diamond is larger than the point read and often lies across a light and a dark part at once.
   Over links and buttons the diamond grows a little. Motion off (prefs.js): the diamond sits on the pointer, no easing.
   Touch, pen and devices without hover keep the system cursor. Load after tone.js; a new page only needs the script tag.

   Modal dialogs (the case lightbox, lightbox.js, and any later one opened with showModal): a modal sits in the browser's top
   layer, above every z-index, so while one is open the cursor moves inside it and comes back to <body> when it closes.
   Over its dimmed backdrop the colour follows the backdrop, over the picture the picture. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const root = document.documentElement;
  const LIGHT = [238, 247, 240];      // the hero's cursor colour
  const DARK = [44, 66, 63];          // #2C423F
  const LO = 0.22, HI = 0.3;          // background luminance: below LO → light cursor, above HI → dark; in between it keeps its
                                      // colour. At 0.26 both have the same contrast, about 3:1
  const SIZE = 30, GROW = 1.4;        // the diamond's side in px; its scale over links and buttons
  const SAMPLE_MS = 50;
  const LINK = 'a[href], button, [role="button"], [role="switch"], summary, label, [data-lightbox], .cs-kd-item';

  const el = document.createElement('div');
  el.className = 'mt-cursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<i class="mt-cur-ring"></i><i class="mt-cur-dot"></i>';
  document.body.appendChild(el);
  const ring = el.firstChild, dot = el.lastChild;
  root.classList.add('mt-cur');
  window.mtCursor = true;

  const noMotion = () => !!(window.mtNoMotion && window.mtNoMotion());
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const bgCache = new WeakMap();
  const bgOf = (n) => {
    if (bgCache.has(n)) return bgCache.get(n);
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
    const v = m && (m[3] === undefined || +m[3] > 0.5) ? [+m[0], +m[1], +m[2]] : null;
    bgCache.set(n, v);
    return v;
  };

  // the open modal dialog, if any (the cursor lives in it meanwhile, see the top of this file)
  const modalOf = () => { try { return document.querySelector('dialog:modal'); } catch (e) { return document.querySelector('dialog[open]'); } };
  let modal = null;
  function follow() {
    const m = modalOf();
    if (m === modal) return;
    modal = m;
    (m || document.body).appendChild(el);
    lastSample = -1e9; wake();
  }
  new MutationObserver(follow).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

  // luminance of what is under the pointer; onPic = 1 if that is a picture or a video
  let onPic = 0;
  function lumAt(x, y) {
    onPic = 0;
    for (const n of document.elementsFromPoint(x, y)) {
      if (n === el || el.contains(n)) continue;
      if (modal && n === modal) {                              // a modal's own empty area: its backdrop, not the page under it
        const m = getComputedStyle(modal, '::backdrop').backgroundColor.match(/[\d.]+/g);
        return m ? lum([+m[0], +m[1], +m[2]]) : 0;
      }
      if (n.closest('.glass')) return 1;                       // pale glass cells: dark cursor
      const forced = n.closest('[data-tone]');
      if (forced) return forced.getAttribute('data-tone') === 'dark' ? 0 : 1;
      if (n.closest('.mg-hero')) return 0;                     // the green hero: light cursor, as before
      if (n.tagName === 'IMG' || n.tagName === 'VIDEO') {
        const c = window.mtTone && window.mtTone.imageAt(n, x, y);
        if (c) { onPic = 1; return lum(c); }
        continue;
      }
      if (n.tagName === 'CANVAS') continue;
      const c = bgOf(n);
      if (c) return lum(c);
    }
    return 1;
  }
  const p = { x: -100, y: -100 }, r = { x: -100, y: -100 };
  let shown = 0, show = 0, scale = 1, grow = 1, tone = 0, toneT = 0, edge = 0;
  let raf = 0, last = 0, lastSample = -1e9, seen = false;

  function sample() {
    const L = lumAt(p.x, p.y);
    if (L < LO) toneT = 0; else if (L > HI) toneT = 1; else if (!shown) toneT = L > (LO + HI) / 2 ? 1 : 0;
    const t = document.elementFromPoint(p.x, p.y);
    grow = t && t.closest(LINK) && !t.closest('[aria-disabled="true"], .is-soon') ? GROW : 1;
  }

  function frame(t) {
    raf = 0;
    const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60; last = t;
    if (t - lastSample >= SAMPLE_MS && seen) { lastSample = t; sample(); }
    const still = noMotion();
    const f = still ? 1 : Math.min(1, dt * 18);               // the hero's diamond follows at the same rate (script.js)
    r.x += (p.x - r.x) * f; r.y += (p.y - r.y) * f;
    const e = still ? 1 : Math.min(1, dt * 8);
    shown += (show - shown) * e;
    scale += (grow - scale) * (still ? 1 : Math.min(1, dt * 12));
    tone += (toneT - tone) * (still ? 1 : 1 - Math.exp(-dt / 0.09));
    edge += (onPic - edge) * (still ? 1 : 1 - Math.exp(-dt / 0.09));
    const c = LIGHT.map((v, i) => Math.round(v + (DARK[i] - v) * tone)), o = LIGHT.map((v, i) => Math.round(DARK[i] + (v - DARK[i]) * tone));
    el.style.color = 'rgb(' + c.join(',') + ')';
    el.style.setProperty('--cur-edge', 'rgba(' + o.join(',') + ',' + (0.6 * edge).toFixed(3) + ')');
    el.style.opacity = shown.toFixed(3);
    dot.style.transform = 'translate3d(' + (p.x - 2.5) + 'px,' + (p.y - 2.5) + 'px,0)';
    ring.style.transform = 'translate3d(' + (r.x - SIZE / 2) + 'px,' + (r.y - SIZE / 2) + 'px,0) rotate(45deg) scale(' + scale.toFixed(3) + ')';
    const moving = Math.abs(p.x - r.x) + Math.abs(p.y - r.y) > 0.2 || Math.abs(show - shown) > 0.005 ||
                   Math.abs(grow - scale) > 0.005 || Math.abs(toneT - tone) > 0.005 || Math.abs(onPic - edge) > 0.005;
    if (moving || t - lastSample < SAMPLE_MS * 2) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') { show = 0; root.classList.remove('mt-cur'); wake(); return; }
    // only when it is missing: adding it again still counts as a class change and would wake tone.js on every mouse move
    if (!root.classList.contains('mt-cur')) root.classList.add('mt-cur');
    if (!seen || !show) { r.x = e.clientX; r.y = e.clientY; }   // appears where the pointer is, no glide in from afar
    p.x = e.clientX; p.y = e.clientY; seen = true; show = 1;
    lastSample = -1e9;
    wake();
  }, { passive: true });
  // leaving the window: fade out; scrolling: what is under the pointer changes, so sample again
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget) { show = 0; wake(); } });
  window.addEventListener('blur', () => { show = 0; wake(); });
  window.addEventListener('scroll', () => { if (seen) { lastSample = -1e9; wake(); } }, { passive: true, capture: true });
  document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { p.x = e.clientX; p.y = e.clientY; lastSample = -1e9; wake(); } });
  document.addEventListener('click', () => { lastSample = -1e9; wake(); });
})();

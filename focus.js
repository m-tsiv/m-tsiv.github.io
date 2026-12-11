/* Design-system rule: accessibility-focus-color.
   Every element focused from the keyboard (:focus-visible) gets a focus ring (styles.css) whose colour is the colour of the
   background it sits on, moved by 30 points of HSL Lightness, same hue and saturation:
     ring L = background L + 30   (example: Desk page #0F5A70 = hsl(194 76% 25%) → ring hsl(194 76% 55%))
     ring L = background L − 30   when L + 30 would pass 100 % (light backgrounds; example: #DCE5DF = hsl(140 15% 88%) → hsl(140 15% 58%))
   The background is measured, not declared: four points just outside the element (where the ring is drawn) are read with
   elementsFromPoint, every layer painted there is composited (semi-transparent glass, the lightbox backdrop, …), pictures and
   canvases are looked through to the surface under them, and the four colours are averaged. So the rule holds on every current
   and future page and section without per-page colours: a new page only has to load this file (and styles.css).
   The result goes to --focus on the element; it is measured again while the element keeps focus and the page scrolls (the
   sticky header moves over different sections) or its own background eases in (glass hover). Shared by all pages. */
(() => {
  const GAP = 4;   // px outside the element's box: the middle of the ring (outline-offset 3px + 2px width)

  const rgba = (s) => { const m = s && s.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };

  // the colour painted at (x, y) under everything that belongs to the focused element, as [r, g, b]
  function colourAt(el, x, y) {
    if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) return null;
    const dlg = el.closest('dialog[open]');
    const layers = [];   // top to bottom, each [r, g, b, a]
    let backdropDone = !dlg;
    for (const node of document.elementsFromPoint(x, y)) {
      if (el.contains(node)) continue;
      if (!backdropDone && !dlg.contains(node)) {          // a modal dialog: its ::backdrop lies between it and the page
        const b = rgba(getComputedStyle(dlg, '::backdrop').backgroundColor);
        if (b && b[3] > 0) layers.push(b);
        backdropDone = true;
      }
      if (/^(IMG|CANVAS|VIDEO|svg)$/i.test(node.tagName)) continue;   // look through pictures to the surface under them
      const c = rgba(getComputedStyle(node).backgroundColor);
      if (!c || c[3] === 0) continue;
      layers.push(c);
      if (c[3] >= 1) break;
    }
    if (!backdropDone) { const b = rgba(getComputedStyle(dlg, '::backdrop').backgroundColor); if (b && b[3] > 0) layers.push(b); }
    let out = [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) {
      const [r, g, b, a] = layers[i];
      out = [r * a + out[0] * (1 - a), g * a + out[1] * (1 - a), b * a + out[2] * (1 - a)];
    }
    return out;
  }

  function hsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [h, s * 100, l * 100];
  }

  function measure(el) {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const pts = [[cx, r.top - GAP], [cx, r.bottom + GAP], [r.left - GAP, cy], [r.right + GAP, cy]];
    const cols = pts.map(([x, y]) => colourAt(el, x, y)).filter(Boolean);
    if (!cols.length) return;
    const avg = [0, 1, 2].map((i) => cols.reduce((t, c) => t + c[i], 0) / cols.length);
    const [h, s, l] = hsl(avg);
    const ring = l + 30 <= 100 ? l + 30 : l - 30;
    el.style.setProperty('--focus', 'hsl(' + h.toFixed(0) + ' ' + s.toFixed(0) + '% ' + ring.toFixed(0) + '%)');
  }

  let current = null, raf = 0;
  const again = () => { if (current && !raf) raf = requestAnimationFrame(() => { raf = 0; if (current) measure(current); }); };
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (!(el instanceof Element) || !el.matches(':focus-visible')) { current = null; return; }
    current = el;
    measure(el);
    setTimeout(again, 400);   // backgrounds that ease in on focus (glass, focus-within tints)
  });
  document.addEventListener('focusout', () => { current = null; });
  window.addEventListener('scroll', again, { passive: true, capture: true });
  window.addEventListener('resize', again);
})();

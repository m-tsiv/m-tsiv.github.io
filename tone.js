/* Adaptive line colour for the floating glass cells (header, its dropdowns): every element with class "tone".
   Instead of one colour per cell, each edge is sampled every few pixels against what is painted behind it, and drawn as a
   gradient: dark lines over light backgrounds, Off White lines over dark ones, with a soft blend where the background
   changes (like the frosted glass blurs it). Colours also ease over time, so a boundary sliding under a cell fades smoothly.

   CSS side (styles.css, ".tone"): borders are drawn from --tone-top / --tone-bottom / --tone-left / --tone-right,
   the corner squares from --tone-tl / --tone-tr / --tone-bl / --tone-br.
   Shared by index.html and the case pages. */
(() => {
  const DARK = [44, 66, 63];          // #2C423F, lines on light backgrounds
  const LIGHT = [242, 240, 239];      // #F2F0EF, lines on dark backgrounds
  const SHADE = [19, 37, 34];         // the hero's darkening layer (.mg-shade)
  const STEP_X = 32, STEP_Y = 16;     // px between samples along horizontal / vertical edges (≈ 100 samples per pass)
  const SAMPLE_MS = 40;               // sampling is the costly part (a hit test per point): at most 25 passes a second, fewer on a slow computer;
                                      // the colours still ease every frame, so the lines move just as smoothly
  const LO = 0.15, HI = 0.25;         // background luminance: below LO → light lines, above HI → dark lines, blended between
  const TAU = 0.09;                   // s, time constant of the fade

  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const luminance = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const darkness = (L) => { const t = Math.min(1, Math.max(0, (L - LO) / (HI - LO))); return t * t * (3 - 2 * t); };   // 1 = dark lines

  // background colours never change on scroll, so they are read once per element (cleared on resize)
  let bgCache = new WeakMap();
  function bgOf(el) {
    if (bgCache.has(el)) return bgCache.get(el);
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    const v = m && (m[3] === undefined || +m[3] > 0.5) ? [+m[0], +m[1], +m[2]] : null;
    bgCache.set(el, v);
    return v;
  }

  // images: a 64×64 copy of the picture, mapped through object-fit, so the colour under each point is the real one. Videos work
  // the same way; their copy is taken again from the frame on screen every VIDEO_MS
  const VIDEO_MS = 120;
  const imgCache = new WeakMap();
  // The copy of a picture is made in the background as soon as it has loaded: drawing it here would decode the full picture on the spot
  // and hold up the page for a moment, just while a menu opens or the page scrolls. Until the copy is ready the picture counts as not
  // there. Where the file cannot be fetched (page opened from disk) or read this way (SVG), it is drawn in imageAt, as videos are.
  let copying = Promise.resolve();
  function copy(img) {
    const src = img.currentSrc, d = { src, px: null, N: 64, fit: getComputedStyle(img).objectFit, wait: true };
    imgCache.set(img, d);
    copying = copying.then(() => fetch(src, { cache: 'force-cache' })).then((r) => r.blob())
      .then((b) => createImageBitmap(b, { resizeWidth: d.N, resizeHeight: d.N, resizeQuality: 'medium' }))
      .then((bmp) => {
        const cv = document.createElement('canvas'); cv.width = cv.height = d.N;
        const cx = cv.getContext('2d', { willReadFrequently: true });
        cx.drawImage(bmp, 0, 0); bmp.close();
        d.px = cx.getImageData(0, 0, d.N, d.N).data;
      }).catch(() => { d.draw = true; }).then(() => { d.wait = false; hits.clear(); kick(60); });
  }
  function imageAt(img, x, y) {
    const video = img.tagName === 'VIDEO';
    if (video ? img.readyState < 2 : !img.complete || !img.naturalWidth) return null;
    let d = imgCache.get(img);
    if (!video && (!d || d.src !== img.currentSrc)) { copy(img); return null; }
    if (d && d.wait) return null;
    if (d && d.draw) d = null;
    if (!d || d.src !== img.currentSrc || (video && performance.now() - d.at > VIDEO_MS)) {   // videos, and pictures copy() could not read
      d = { src: img.currentSrc, px: null, N: 64, fit: getComputedStyle(img).objectFit, at: performance.now(), cv: d && d.cv };
      try {
        const cv = d.cv || document.createElement('canvas'); d.cv = video ? cv : null;
        if (cv.width !== d.N || cv.height !== d.N) cv.width = cv.height = d.N;
        const cx = cv.getContext('2d', { willReadFrequently: true });
        cx.drawImage(img, 0, 0, d.N, d.N);
        d.px = cx.getImageData(0, 0, d.N, d.N).data;
      } catch (e) { /* opened from disk: the picture cannot be read, look further down */ }
      imgCache.set(img, d);
    }
    if (!d.px) return null;
    const r = img.getBoundingClientRect(), nw = video ? img.videoWidth : img.naturalWidth, nh = video ? img.videoHeight : img.naturalHeight;
    let dw = r.width, dh = r.height;
    if (d.fit === 'cover' || d.fit === 'contain') {
      const s = (d.fit === 'cover' ? Math.max : Math.min)(r.width / nw, r.height / nh);
      dw = nw * s; dh = nh * s;
    }
    const u = (x - r.left - (r.width - dw) / 2) / dw, v = (y - r.top - (r.height - dh) / 2) / dh;
    if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    const o = (Math.min(d.N - 1, Math.floor(v * d.N)) * d.N + Math.min(d.N - 1, Math.floor(u * d.N))) * 4;
    return d.px[o + 3] < 128 ? null : [d.px[o], d.px[o + 1], d.px[o + 2]];
  }

  // cursor.js reads the colour of pictures under the pointer with the same sampler
  window.mtTone = { imageAt };

  // What is painted at (x, y) behind the tone elements and the header: an element and either its luminance or, for pictures and
  // videos, img: true (the luminance is then read from the picture at each point), for the main page's hero hero: true (it darkens).
  const PAPER = { el: null, L: 1 };
  function painterAt(x, y, header) {
    for (const el of document.elementsFromPoint(x, y)) {
      if ((header && header.contains(el)) || el.closest('.tone')) continue;
      // the loading screen (loader.js) covers the page only for the first seconds: the lines follow the page under it, so they
      // are already right when it fades out (sampled under the dark loader, the hero header started with light lines in Chrome)
      if (el.closest('.loader')) continue;
      const forced = el.closest('[data-tone]');
      if (forced) return { el: forced, L: forced.getAttribute('data-tone') === 'dark' ? 0 : 1 };
      if (el.tagName === 'IMG') { if (imageAt(el, x, y)) return { el, img: true }; continue; }
      if (el.tagName === 'CANVAS' || el.tagName === 'VIDEO') continue;
      // the hero's drifting background (blurred, half transparent blobs): the lines follow the hero's own colour and its darkening,
      // so they stay dark on the green hero instead of flickering to light over a dark blob
      if (el.closest('.mg-bg')) continue;
      const c = bgOf(el);
      if (c) return el.classList.contains('mg-hero') ? { el, hero: true } : { el, L: luminance(c) };
    }
    return PAPER;
  }

  // The hit test in painterAt is by far the most expensive step (opening a menu or a second of scrolling took thousands of them), so
  // 1. results are kept for HIT_MS on a grid of 1 × HIT_PX over the page (exact across, because the case pictures
  //    begin and end on the same grid lines as the header cells): neighbouring cells share their edges, and a cell that grows or a
  //    menu that opens passes over the same background again. The hero stays in place while the page scrolls, so its results only count
  //    at the same scroll position;
  // 2. an edge is tested at every COARSE-th sample, and in between only where the two ends show different things (see edge()).
  const HIT_PX = 4, HIT_MS = 400, COARSE = 3;
  const hits = new Map();
  function painter(x, y, header) {
    if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) return PAPER;
    const sy = window.scrollY, now = performance.now();
    const key = Math.round((y + sy) / HIT_PX) * 16384 + Math.round(x + window.scrollX);
    const hit = hits.get(key);
    if (hit && now - hit.at < HIT_MS && (!hit.p.hero || hit.sy === sy)) return hit.p;
    const p = painterAt(x, y, header);
    if (hits.size > 4000) hits.clear();
    hits.set(key, { p, at: now, sy });
    return p;
  }
  function heroLum(el) {                 // the sticky hero darkens while Selected Works covers it
    const sh = el.querySelector('.mg-shade'), a = sh ? parseFloat(sh.style.opacity) || 0 : 0;
    return luminance(mix(bgOf(el), SHADE, a));
  }
  function lumOf(p, x, y, header) {
    let c = p.img && imageAt(p.el, x, y);
    if (p.img && !c) { p = painterAt(x, y, header); c = p.img && imageAt(p.el, x, y); }   // just outside the picture, or a transparent part of it
    return c ? luminance(c) : p.hero ? heroLum(p.el) : p.img ? 1 : p.L;
  }
  function edge(pts, header) {
    const n = pts.length, ps = new Array(n);
    for (let i = 0; ; i = Math.min(i + COARSE, n - 1)) { ps[i] = painter(pts[i][0], pts[i][1], header); if (i === n - 1) break; }
    for (let a = 0; a < n - 1;) {
      const b = Math.min(a + COARSE, n - 1), same = ps[a].el === ps[b].el;
      for (let i = a + 1; i < b; i++) ps[i] = same ? ps[a] : painter(pts[i][0], pts[i][1], header);
      a = b;
    }
    return soften(pts.map(([x, y], i) => darkness(lumOf(ps[i], x, y, header))));
  }

  // soften the samples the way the frosted glass softens the background (two passes of a 1-2-1 blur)
  function soften(a) {
    for (let pass = 0; pass < 2; pass++) {
      const b = a.slice();
      for (let i = 0; i < a.length; i++) b[i] = (a[Math.max(0, i - 1)] + 2 * a[i] + a[Math.min(a.length - 1, i + 1)]) / 4;
      a = b;
    }
    return a;
  }

  function sample(el, header) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > window.innerHeight) return false;
    if (el._tone && getComputedStyle(el).opacity === '0') return false;   // faded out
    const nx = Math.max(2, Math.round(r.width / STEP_X) + 1), ny = Math.max(2, Math.round(r.height / STEP_Y) + 1);
    const along = (n, a, b) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
    const xs = along(nx, r.left + 1, r.right - 1), ys = along(ny, r.top + 1, r.bottom - 1);
    const tgt = {
      top: edge(xs.map((x) => [x, r.top + 1]), header), bottom: edge(xs.map((x) => [x, r.bottom - 1]), header),
      left: edge(ys.map((y) => [r.left + 1, y]), header), right: edge(ys.map((y) => [r.right - 1, y]), header)
    };
    const key = nx + 'x' + ny;
    const s = el._tone;
    if (!s || s.key !== key) el._tone = { key, tgt, cur: JSON.parse(JSON.stringify(tgt)) };   // new size: no fade
    else s.tgt = tgt;
    return true;
  }

  function ease(el, k) {
    const s = el._tone; if (!s) return false;
    let moving = false;
    for (const side in s.cur) {
      const c = s.cur[side], t = s.tgt[side];
      for (let i = 0; i < c.length; i++) { const d = t[i] - c[i]; if (Math.abs(d) > 0.003) { c[i] += d * k; moving = true; } else c[i] = t[i]; }
    }
    return moving;
  }

  const colour = (t) => { const c = mix(LIGHT, DARK, t); return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')'; };
  function gradient(dir, vals) {
    const q = vals.map((v) => Math.round(v * 48) / 48);
    if (q.every((v) => v === q[0])) return 'linear-gradient(' + colour(q[0]) + ',' + colour(q[0]) + ')';
    const stops = [];
    q.forEach((v, i) => {   // keep only the ends of runs of the same colour
      if (i > 0 && i < q.length - 1 && v === q[i - 1] && v === q[i + 1]) return;
      stops.push(colour(v) + ' ' + (100 * i / (q.length - 1)).toFixed(2) + '%');
    });
    return 'linear-gradient(' + dir + ',' + stops.join(',') + ')';
  }

  function render(el) {
    const s = el._tone; if (!s) return;
    const c = s.cur, out = {
      '--tone-top': gradient('to right', c.top), '--tone-bottom': gradient('to right', c.bottom),
      '--tone-left': gradient('to bottom', c.left), '--tone-right': gradient('to bottom', c.right),
      '--tone-tl': colour(c.top[0]), '--tone-tr': colour(c.top[c.top.length - 1]),
      '--tone-bl': colour(c.bottom[0]), '--tone-br': colour(c.bottom[c.bottom.length - 1])
    };
    const prev = s.out || {};
    for (const k in out) if (prev[k] !== out[k]) el.style.setProperty(k, out[k]);
    s.out = out;
  }

  // sample while something moves (scroll, resize, header hover animations), then let the colours settle
  let sampleUntil = 0, raf = 0, last = 0, lastSample = -1e9, gap = SAMPLE_MS;
  function frame(t) {
    raf = 0;
    const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60; last = t;
    const k = 1 - Math.exp(-dt / TAU);
    const header = document.querySelector('header');
    const sampling = t < sampleUntil && t - lastSample >= gap;
    if (sampling) lastSample = t;
    let moving = false;
    // first read everything, then write: a write between two hit tests would make the browser recalculate the page for each cell
    const els = Array.from(document.querySelectorAll('.tone')), fresh = els.map((el) => !el._tone);
    const t0 = performance.now();
    els.forEach((el, i) => { if (sampling || fresh[i]) sample(el, header); });
    // a slow computer samples less often, so sampling never takes more than about a tenth of the time
    if (sampling) gap = Math.min(160, Math.max(SAMPLE_MS, (performance.now() - t0) * 10));
    els.forEach((el, i) => { if (!fresh[i]) moving = ease(el, k) || moving; render(el); });
    if (t < sampleUntil || moving) raf = requestAnimationFrame(frame); else last = 0;
  }
  function kick(ms) {
    sampleUntil = Math.max(sampleUntil, performance.now() + (ms || 0));
    if (!raf) raf = requestAnimationFrame(frame);
  }

  window.addEventListener('scroll', () => kick(120), { passive: true, capture: true });
  window.addEventListener('resize', () => { bgCache = new WeakMap(); hits.clear(); kick(400); });
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') { copy(e.target); hits.clear(); kick(60); } }, true);
  ['pointerover', 'pointerout', 'focusin', 'focusout', 'click'].forEach((ev) =>
    document.addEventListener(ev, (e) => { if (e.target.closest && e.target.closest('header, .tone')) kick(750); }, true));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => kick(400));
  window.addEventListener('load', () => kick(400));
  // once the loading screen is gone (loader.js removes html.is-loading), sample again
  new MutationObserver(() => { if (!document.documentElement.classList.contains('is-loading')) { hits.clear(); kick(400); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  kick(400);
})();

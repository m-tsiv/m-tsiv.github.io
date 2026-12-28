/* Header menus on the case pages (and the other pages built on the case page shell: impressum.html, datenschutz.html).
   Same behaviour as the main page header (index.html + script.js): a click (or Enter) on Work, What I offer or Contact opens
   its dropdown (styles.css, .drop) and the cell grows by whole grid cells taken from the name cell (header.js; case.js,
   listens for "cs:hdr"); a second click, a click outside the header, a menu entry, Esc or tabbing out of the header closes it.

   Markup hook (case page header): <div class="cs-navitem" data-key="work|offer|contact"><a class="cs-navlink" …></a></div>.
   A new case page only needs that header and this script. The menu entries live here, once for all case pages; keep them
   in step with the main page header in index.html. */
(() => {
  const nav = document.querySelector('.cs-nav[data-hdr]');
  if (!nav) return;

  const CAPS = "display: block; font-family: 'Inter Tight', 'Helvetica Neue', Arial, sans-serif; letter-spacing: 0.015em; font-size: 15px; font-weight: 700; text-transform: uppercase";
  // the second line of an entry (what it is, the email address, the phone number): sans serif, as in the main page header
  const SUB = "display: block; margin-top: 3px; font-family: 'Inter Tight', 'Helvetica Neue', Arial, sans-serif; font-size: 14px; color: #31403D; overflow-wrap: anywhere";
  const SUB_SANS = SUB;
  const CELL = 'cell glass g-frosted tone';
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // two-line entry (title + serif note, or sans), as in the main page dropdowns
  const entry = (href, title, note, ext, sans) => '<a href="' + esc(href) + '" class="' + CELL + '"' + (ext ? ' target="_blank" rel="noopener"' : '') +
    ' style="display: block; min-height: 68px; padding: 10px 12px; margin-bottom: -1px"><span style="' + CAPS + '">' + esc(title) +
    '</span><span style="' + (sans ? SUB_SANS : SUB) + '">' + esc(note) + '</span></a>';
  // one-line entry (LinkedIn, Behance)
  const short = (href, title) => '<a href="' + esc(href) + '" class="' + CELL + '" target="_blank" rel="noopener" style="display: block; min-height: 44px; padding: 12px; margin-bottom: -1px; ' +
    CAPS.replace('display: block; ', '') + '">' + esc(title) + '</a>';
  const cv = '<a href="assets/cv/Lebenslauf_Mykyta_Tsivkunov.pdf" download class="' + CELL + '" style="display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 52px; padding: 12px; margin-bottom: -1px; ' +
    CAPS.replace('display: block; ', '') + '">Download CV (PDF)<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M7 2v7.5M3.8 6.5 7 9.7l3.2-3.2M2.5 12h9"></path></svg></a>';

  const MENUS = {
    work: [
      entry('raumfinder-desk.html', 'Raumfinder Desk', 'Web platform, PropTech'),
      entry('raumfinder-app.html', 'Raumfinder App', 'Mobile app, PropTech'),
      entry('index.html#work', 'Raumfinder Landing Page', 'Landing page, PropTech')
    ],
    // ?offer= opens that service on the main page's What I offer (script.js)
    offer: [
      entry('index.html?offer=ux#offer', 'UX/UI Design', 'Websites, apps and product interfaces'),
      entry('index.html?offer=brand#offer', 'Brand Identity', 'Logo, type, color and guidelines'),
      entry('index.html?offer=graphic#offer', 'Graphic Design', 'Print, packaging and editorial')
    ],
    contact: [
      cv,
      entry('mailto:tsivkunovmykyta@gmail.com', 'Email', 'tsivkunovmykyta@gmail.com', false, true),
      entry('tel:+4915158747735', 'Phone', '+49 1515 8747735', false, true),
      short('https://www.linkedin.com/in/mykyta-tsivkunov', 'LinkedIn'),
      short('https://www.behance.net/tsivkunov', 'Behance')
    ]
  };

  const items = Array.from(nav.querySelectorAll('.cs-navitem[data-key]')).filter((w) => MENUS[w.dataset.key]);
  let open = null;

  function close() {
    if (!open) return;
    const link = open.querySelector('.cs-navlink'), drop = open.querySelector('.drop');
    // clear the state first: removing a drop that holds the focused link fires focusout, which calls close() again
    open = null;
    delete nav.dataset.open;
    link.classList.remove('is-open');
    link.setAttribute('aria-expanded', 'false');
    if (drop) drop.remove();
    nav.dispatchEvent(new Event('cs:hdr'));
  }

  function show(w) {
    if (open === w) return;
    close();
    const key = w.dataset.key, link = w.querySelector('.cs-navlink');
    const list = MENUS[key].slice();
    list[list.length - 1] = list[list.length - 1].replace('margin-bottom: -1px', 'margin-bottom: 0');   // the last cell closes the column
    const drop = document.createElement('div');
    drop.className = 'drop';
    drop.style.cssText = 'position: absolute; top: 39px; ' + (key === 'contact' ? 'right' : 'left') + ': 0; width: 100%; min-width: 240px';
    drop.innerHTML = '<div class="drop-in">' + list.join('') + '</div>';
    w.appendChild(drop);
    link.classList.add('is-open');
    link.setAttribute('aria-expanded', 'true');
    open = w;
    nav.dataset.open = key;
    nav.dispatchEvent(new Event('cs:hdr'));
  }

  items.forEach((w) => {
    const link = w.querySelector('.cs-navlink');
    link.setAttribute('aria-expanded', 'false');
    link.setAttribute('aria-haspopup', 'true');
    // a click opens the menu or closes it again; it does not go to the main page section (the menu entries do)
    link.addEventListener('click', (e) => { e.preventDefault(); if (open === w) close(); else show(w); });
    w.addEventListener('click', (e) => { if (e.target.closest('.drop a')) close(); });
  });
  // a click anywhere outside the header, or Esc, closes the open menu
  document.addEventListener('click', (e) => { if (open && !nav.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !open) return;
    const link = open.querySelector('.cs-navlink');
    close();
    link.focus();
  });
  // keyboard: tabbing out of the header closes the open menu
  nav.addEventListener('focusout', (e) => { if (!e.relatedTarget || !nav.contains(e.relatedTarget)) close(); });
  // coming back to a page from the browser cache: start closed
  window.addEventListener('pageshow', close);
})();

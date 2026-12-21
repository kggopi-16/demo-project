/* ARCHNOVA core: helpers, header/footer, reveal, counters, testimonials, FAQ, materials, static sections */
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ready = (fn) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn());
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Math.round(n).toLocaleString('en-IN');
const rupees = (n) => '₹' + fmt(n);
const PAGE = body_page();
function body_page() { return document.body.dataset.page || 'index'; }
const params = new URLSearchParams(location.search);
const getProject = (id) => PROJECTS.find((p) => p.id === id);
const getService = (id) => SERVICES.find((s) => s.id === id);
const getCat = (id) => CATEGORIES.find((c) => c.id === id);
const projectImg = (p, i = 0, w = 1200) => U(p.imgs[i % p.imgs.length], w);

function setMeta(title, desc) {
  document.title = title;
  const set = (sel, val) => { const el = $(sel); if (el) el.setAttribute('content', val); };
  set('meta[name=description]', desc); set('meta[property="og:title"]', title); set('meta[property="og:description"]', desc);
}
const fallbackImg = (label) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#E6DECD"/><path d="M420 520V360l180-120 180 120v160z M560 520v-100h80v100" fill="none" stroke="#8B6A44" stroke-width="10" stroke-linejoin="round"/><text x="600" y="610" font-family="Georgia,serif" font-size="34" fill="#5B554D" text-anchor="middle">${String(label || 'ARCHNOVA').replace(/[<&>]/g, '')}</text></svg>`);
document.addEventListener('error', (e) => {
  const t = e.target;
  if (t.tagName === 'IMG' && !t.dataset.failed) { t.dataset.failed = '1'; t.src = fallbackImg(t.alt); }
}, true);

const ICON = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.300 18.800L4 20z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.500-2.5-2.500l.8-1-1-2z"/></svg>'
};
const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- chrome ---------- */
const NAV = [['index', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'], ['process', 'Process'], ['gallery', 'Gallery'], ['contact', 'Contact']];
const NAV_PARENT = { 'project-details': 'projects', 'service-details': 'services' };
function mountChrome() {
  const active = NAV_PARENT[PAGE] || PAGE;
  const links = NAV.map(([id, label]) => `<li><a href="${id}.html"${id === active ? ' class="active" aria-current="page"' : ''}>${label}</a></li>`).join('');
  $('#site-header').outerHTML = `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header${PAGE === 'index' ? ' on-hero' : ''}" id="siteHeader"><div class="wrap bar">
    <a class="logo" href="index.html" aria-label="ARCHNOVA home"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 25 16 7l9 18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>ARCHNOVA</span></a>
    <nav class="nav" id="nav" aria-label="Primary"><ul>${links}<li class="only-mobile"><a class="btn btn-bronze" href="quote.html">Get a Quote</a></li></ul></nav>
    <a class="btn btn-sm btn-bronze only-desktop" href="quote.html"${PAGE === 'quote' ? ' aria-current="page"' : ''}>Get a Quote</a>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
  </div></header>`;
  $('#site-footer').outerHTML = `<footer class="footer"><div class="wrap">
    <div class="foot-grid">
      <div><a class="logo" href="index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 25 16 7l9 18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>ARCHNOVA</span></a><p>Architecture, construction and interior design. A fictional studio, built as a frontend demonstration.</p></div>
      <div><h3>Studio</h3><ul><li><a href="about.html">About us</a></li><li><a href="projects.html">Projects</a></li><li><a href="process.html">Our process</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>
      <div><h3>Services</h3><ul>${SERVICES.map((s) => `<li><a href="service-details.html?id=${s.id}">${s.name}</a></li>`).join('')}</ul></div>
      <div><h3>Contact</h3><ul><li>${esc(SITE.address)}</li><li><a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="quote.html">Get a quote</a></li></ul></div>
    </div>
    <p class="demo-note"><strong>Demo website.</strong> ARCHNOVA is a fictional company. Projects, testimonials, figures and contact details are invented. Forms and the calculator do not create bookings, orders or quotations.</p>
    <div class="copy">© 2026 ARCHNOVA (fictional). Photographs courtesy of Unsplash contributors.</div>
  </div></footer>
  <a class="wa-float" href="${waLink('Hello ARCHNOVA, I am exploring your demo website.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp (demo number)">${ICON.wa}</a>
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" aria-hidden="true">
    <button class="lb-btn lb-close" data-lb="close" aria-label="Close">${ICON.close}</button>
    <button class="lb-btn lb-prev" data-lb="prev" aria-label="Previous image">${ICON.prev}</button>
    <figure class="lb-fig"><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure>
    <button class="lb-btn lb-next" data-lb="next" aria-label="Next image">${ICON.next}</button>
  </div>
  <div class="toasts" id="toasts" aria-live="polite"></div>`;

  const header = $('#siteHeader'), burger = $('#burger');
  const onScroll = () => header.classList.toggle('solid', scrollY > 60 || document.body.classList.contains('nav-open'));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setNav = (open) => {
    document.body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); onScroll();
  };
  burger.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { setNav(false); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 900) setNav(false); });
}

function toast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + type; t.textContent = msg; $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3200);
}

/* images declared in HTML as data-pool="villa:5" */
function hydratePoolImages(root = document) {
  $$('img[data-pool]', root).forEach((img) => {
    const [pool, i] = img.dataset.pool.split(':');
    img.src = U(POOL[pool][Number(i) % POOL[pool].length], Number(img.dataset.w) || 1200);
    img.removeAttribute('data-pool');
  });
}

/* ---------- reveal + counters ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in'); io.unobserve(en.target);
  if (en.target.dataset.count !== undefined) runCounter(en.target);
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
function observe(root = document) {
  $$('.reveal, .reveal-img, .split-in, [data-count]', root).forEach((el) => {
    if (el.dataset.obs) return; el.dataset.obs = '1';
    if (io) io.observe(el); else { el.classList.add('in'); if (el.dataset.count !== undefined) el.textContent = el.dataset.count + (el.dataset.suffix || ''); }
  });
}
function runCounter(el) {
  const end = Number(el.dataset.count), dec = String(end).includes('.') ? 1 : 0, suf = el.dataset.suffix || '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = end.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1400;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
    el.textContent = v.toFixed(dec) + suf; if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- FAQ accordion ---------- */
function renderFaq(el, items) {
  if (!el) return;
  el.innerHTML = items.map(([q, a], i) => `<div class="faq-item"><h3><button class="faq-q" id="fqb${i}" aria-expanded="false" aria-controls="fqa${i}">${esc(q)}<span class="plus" aria-hidden="true"></span></button></h3>
    <div class="faq-a" id="fqa${i}" role="region" aria-labelledby="fqb${i}"><div><p>${esc(a)}</p></div></div></div>`).join('');
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.faq-q'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !open); b.closest('.faq-item').classList.toggle('open', !open);
  });
}

/* ---------- testimonial slider ---------- */
function initTestimonials() {
  const root = $('#testimonials'); if (!root) return;
  root.innerHTML = `<div class="tslider" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
    <div class="tview"><div class="ttrack" id="tTrack">${TESTIMONIALS.map((t, i) => `<figure class="tslide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${TESTIMONIALS.length}"><blockquote>“${esc(t.q)}”</blockquote><figcaption><strong>${esc(t.n)}</strong><span>${esc(t.r)}</span><em>${esc(t.p)}</em></figcaption></figure>`).join('')}</div></div>
    <div class="tctrl"><button class="circ" data-t="prev" aria-label="Previous testimonial">${ICON.prev}</button><div class="dots" id="tDots">${TESTIMONIALS.map((_, i) => `<button data-i="${i}" aria-label="Show testimonial ${i + 1}"></button>`).join('')}</div><button class="circ" data-t="next" aria-label="Next testimonial">${ICON.next}</button></div></div>`;
  let i = 0, timer = null;
  const slides = $$('.tslide', root), dots = $$('#tDots button', root);
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    $('#tTrack').style.transform = `translateX(-${i * 100}%)`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k !== i));
    dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i); });
  };
  const play = () => { stop(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(i + 1), 6500); };
  const stop = () => { clearInterval(timer); timer = null; };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) go(i + (b.dataset.t === 'next' ? 1 : -1)); else if (b.dataset.i) go(Number(b.dataset.i));
    play();
  });
  root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', stop); root.addEventListener('focusout', play);
  let x0 = null;
  root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; play(); });
  go(0); play();
}

/* ---------- material + finish showcase ---------- */
function initMaterials() {
  const root = $('#materials'); if (!root) return;
  root.innerHTML = `<div class="mat">
    <div class="mat-tabs" role="tablist" aria-label="Materials">${MATERIALS.map((m, i) => `<button role="tab" id="mt${i}" aria-selected="${i === 0}" aria-controls="matPanel" data-i="${i}" tabindex="${i === 0 ? 0 : -1}">${m.name}</button>`).join('')}</div>
    <div class="mat-panel" id="matPanel" role="tabpanel" aria-live="polite"><div class="swatch" id="swatch" role="img"></div>
      <div class="mat-info"><h3 id="matName"></h3><p id="matDesc"></p><p class="small"><strong>Best for:</strong> <span id="matBest"></span></p>
        <p class="kicker">Finish</p><div class="fin" id="matFin" role="group" aria-label="Finishes"></div><p class="finnote" id="finNote"></p></div></div></div>`;
  let mi = 0, fi = 0;
  const draw = () => {
    const m = MATERIALS[mi], f = m.fin[fi];
    $$('.mat-tabs button', root).forEach((b, k) => { b.setAttribute('aria-selected', k === mi); b.tabIndex = k === mi ? 0 : -1; });
    $('#matPanel').setAttribute('aria-labelledby', 'mt' + mi);
    const sw = $('#swatch'); sw.style.background = m.bg; sw.style.filter = f[2]; sw.setAttribute('aria-label', `${m.name}, ${f[0]} finish swatch`);
    $('#matName').textContent = m.name; $('#matDesc').textContent = m.desc; $('#matBest').textContent = m.best;
    $('#matFin').innerHTML = m.fin.map((x, k) => `<button type="button" data-f="${k}" aria-pressed="${k === fi}">${x[0]}</button>`).join('');
    $('#finNote').textContent = `${f[0]}: ${f[1]}.`;
  };
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-i]'), f = e.target.closest('[data-f]');
    if (t) { mi = Number(t.dataset.i); fi = 0; draw(); } else if (f) { fi = Number(f.dataset.f); draw(); }
  });
  root.addEventListener('keydown', (e) => {
    if (!e.target.closest('.mat-tabs') || !['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault(); mi = (mi + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1) + MATERIALS.length) % MATERIALS.length; fi = 0; draw(); $('#mt' + mi).focus();
  });
  draw();
}

/* ---------- static section renderers ---------- */
function renderStatic() {
  const stats = $('#statsGrid');
  if (stats) stats.innerHTML = STATS.map(([n, s, l]) => `<div class="stat"><b data-count="${n}" data-suffix="${s}">0${s}</b><span>${l}</span></div>`).join('');
  const svc = $('#svcList');
  if (svc) svc.innerHTML = SERVICES.map((s, i) => `<li class="reveal"><a href="service-details.html?id=${s.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t"><b>${s.name}</b><small>${s.summary}</small></span><span class="go">${ICON.arrow}</span></a></li>`).join('');
  const sh = $('#stepsHome');
  if (sh) sh.innerHTML = PROCESS.map((p, i) => `<li class="reveal"><span class="sn">${String(i + 1).padStart(2, '0')}</span><h3>${p.t}</h3><p>${p.d}</p></li>`).join('');
  const sl = $('#stepsLong');
  if (sl) sl.innerHTML = PROCESS.map((p, i) => `<li class="long-step reveal"><span class="sn">${String(i + 1).padStart(2, '0')}</span><div><h2>${p.t}</h2><p>${p.long}</p></div><dl><dt>Typical duration</dt><dd>${p.time}</dd><dt>You receive</dt><dd>${p.out}</dd></dl></li>`).join('');
  const rows = $('#svcRows');
  if (rows) rows.innerHTML = SERVICES.map((s, i) => `<article class="svc-row reveal ${i % 2 ? 'flip' : ''}"><a class="svc-img reveal-img" href="service-details.html?id=${s.id}" tabindex="-1" aria-hidden="true"><img src="${U(POOL[s.pool][s.idx], 1000)}" alt="${esc(s.name)}" loading="lazy"></a>
    <div><p class="kicker">${String(i + 1).padStart(2, '0')}  ${s.tag}</p><h2>${s.name}</h2><p>${s.summary}</p><ul class="ticks">${s.includes.slice(0, 3).map((x) => `<li>${x}</li>`).join('')}</ul><a class="btn btn-dark" href="service-details.html?id=${s.id}">Service details</a></div></article>`).join('');
  const v = $('#values');
  if (v) v.innerHTML = VALUES.map(([t, d], i) => `<div class="value reveal"><span class="sn">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div>`).join('');
  const tl = $('#timeline');
  if (tl) tl.innerHTML = TIMELINE.map(([y, d]) => `<li class="reveal"><b>${y}</b><p>${d}</p></li>`).join('');
  const tm = $('#team');
  if (tm) tm.innerHTML = TEAM.map(([n, r]) => `<div class="member reveal"><span class="avatar" aria-hidden="true">${n.split(' ').map((w) => w[0]).join('')}</span><h3>${n}</h3><p>${r}</p></div>`).join('');
  renderFaq($('#faq'), FAQS);
  const addr = $('#cAddr');
  if (addr) {
    addr.textContent = SITE.address; $('#cHours').textContent = SITE.hours;
    $('#cPhone').innerHTML = `<a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a>`;
    $('#cMail').innerHTML = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
    $('#cWa').href = waLink('Hello ARCHNOVA, I would like to discuss a project (demo).');
  }
}

/* ---------- init ---------- */
mountChrome();
ready(() => {
  hydratePoolImages();
  const heroImg = $('#heroImg');
  if (heroImg) {
    heroImg.src = U(POOL.villa[0], 2000);
    const cap = $('#heroCap'); if (cap) cap.textContent = 'Cauvery Crest Villa, Tiruchirappalli';
    requestAnimationFrame(() => $('.hero').classList.add('go'));
  }
  renderStatic(); initTestimonials(); initMaterials();
  observe();
});

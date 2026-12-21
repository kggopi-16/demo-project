/* Project cards, filters, featured grid, project + service detail pages, floor plan viewer */
const SERVICE_FOR_CAT = { villa: 'residential-construction', apartment: 'residential-construction', commercial: 'commercial-construction', office: 'interior-design', living: 'interior-design', kitchen: 'interior-design', bedroom: 'interior-design', renovation: 'renovation-remodeling' };

function projectCard(p, i = 0, size = '') {
  const href = `project-details.html?id=${p.id}`;
  return `<article class="pcard ${size}" style="animation-delay:${Math.min(i, 8) * 55}ms">
    <a class="pc-media" href="${href}" tabindex="-1" aria-hidden="true"><img src="${projectImg(p, 0, size === 'big' ? 1400 : 900)}" alt="${esc(p.name)}" loading="lazy"><span class="pc-cat">${getCat(p.cat).name}</span></a>
    <div class="pc-body"><h3><a href="${href}">${esc(p.name)}</a></h3><p class="pc-meta"><span>${esc(p.loc)}</span><span>${fmt(p.area)} sq ft</span></p></div></article>`;
}

function initProjectsPage() {
  const grid = $('#projGrid'); if (!grid) return;
  let cat = getCat(params.get('cat')) ? params.get('cat') : 'all';
  $('#projChips').innerHTML = [{ id: 'all', name: 'All projects' }, ...CATEGORIES].map((c) => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="false">${c.name}</button>`).join('');
  const draw = () => {
    const list = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
    grid.innerHTML = list.map((p, i) => projectCard(p, i)).join('');
    $('#projCount').textContent = `${list.length} project${list.length === 1 ? '' : 's'}`;
    $$('#projChips .chip').forEach((c) => { const on = c.dataset.cat === cat; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on); });
  };
  $('#projChips').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { cat = c.dataset.cat; draw(); } });
  draw();
}

function initFeatured() {
  const g = $('#featGrid'); if (!g) return;
  const ids = ['cauvery-crest-villa', 'meridian-tower', 'walnut-kitchen'];
  g.innerHTML = ids.map((id, i) => projectCard(getProject(id), i, i === 0 ? 'big' : '')).join('');
}

/* ---------- floor plans (illustrative, 100 x 64 grid) ---------- */
const PLANS = {
  villa: [
    { name: 'Ground floor', rooms: [['Living', 0, 0, 36, 30, 'Double-height, opens to the courtyard'], ['Dining', 36, 0, 26, 30, 'Seats ten, next to the kitchen'], ['Kitchen', 62, 0, 38, 30, 'Island with pantry behind'], ['Foyer', 0, 30, 24, 34, 'Entrance with feature screen'], ['Courtyard', 24, 30, 30, 34, 'Open to sky, cools the house'], ['Guest bedroom', 54, 30, 26, 34, 'With ensuite bath'], ['Utility', 80, 30, 20, 34, 'Laundry and service access']] },
    { name: 'First floor', rooms: [['Master suite', 0, 0, 44, 34, 'Dressing room and spa bath'], ['Bedroom 2', 44, 0, 28, 34, 'Garden views'], ['Bedroom 3', 72, 0, 28, 34, 'Study alcove'], ['Family lounge', 0, 34, 50, 30, 'Overlooks the courtyard'], ['Terrace', 50, 34, 50, 30, 'Shaded by deep eaves']] }
  ],
  apartment: [{ name: 'Typical unit', rooms: [['Living & dining', 0, 0, 42, 30, 'Cross-ventilated, opens to balcony'], ['Kitchen', 42, 0, 26, 22, 'Modular, with service access'], ['Utility', 68, 0, 12, 22, 'Wash and storage'], ['Balcony', 80, 0, 20, 30, 'Shaded, planter edge'], ['Master bedroom', 0, 30, 32, 34, 'Ensuite and wardrobe'], ['Bath', 32, 30, 12, 20, 'Common bathroom'], ['Bedroom 2', 44, 30, 28, 34, 'Built-in storage'], ['Bedroom 3', 72, 30, 28, 34, 'Can serve as study']] }],
  office: [{ name: 'Workspace floor', rooms: [['Reception', 0, 0, 24, 22, 'Welcome desk and waiting'], ['Open workspace', 24, 0, 48, 40, 'Flexible desks, daylight on two sides'], ['Meeting room A', 72, 0, 28, 20, 'Glass-fronted, 10 seats'], ['Meeting room B', 72, 20, 28, 20, 'Glass-fronted, 6 seats'], ['Director cabin', 0, 22, 24, 18, 'Private, acoustic'], ['Pantry', 0, 40, 30, 24, 'Social centre of the floor'], ['Lounge', 30, 40, 42, 24, 'Informal collaboration'], ['Print & server', 72, 40, 28, 24, 'Secure, ventilated']] }],
  commercial: [{ name: 'Typical floor', rooms: [['Lobby', 0, 0, 30, 40, 'Daylit atrium'], ['Unit A', 30, 0, 35, 26, 'Divisible tenancy'], ['Unit B', 65, 0, 35, 26, 'Divisible tenancy'], ['Anchor space', 30, 26, 70, 38, 'Column-free floor plate'], ['Core', 0, 40, 30, 24, 'Lifts, stairs and risers']] }],
  kitchen: [{ name: 'Kitchen layout', rooms: [['Prep & cook wall', 0, 0, 62, 18, 'Hob, sink and extraction'], ['Tall pantry', 62, 0, 38, 18, 'Full-height storage'], ['Island', 14, 28, 40, 14, 'Cooking and casual seating'], ['Breakfast counter', 60, 28, 40, 14, 'Stools for four'], ['Dining nook', 0, 46, 100, 18, 'Adjoins the main kitchen']] }],
  bedroom: [{ name: 'Suite layout', rooms: [['Sleep zone', 0, 0, 52, 64, 'Padded headboard wall'], ['Wardrobe wall', 52, 0, 48, 26, 'Floor-to-ceiling, lit inside'], ['Dressing nook', 52, 26, 24, 20, 'Mirror and seating'], ['Ensuite bath', 76, 26, 24, 38, 'Stone-clad spa bath'], ['Reading corner', 52, 46, 24, 18, 'Chair and floor lamp']] }],
  living: [{ name: 'Room layout', rooms: [['Seating zone', 0, 0, 60, 44, 'Sofa group around the rug'], ['Media wall', 60, 0, 40, 24, 'Panelled, hides equipment'], ['Bar nook', 60, 24, 40, 20, 'Display and drinks'], ['Dining edge', 0, 44, 60, 20, 'Table by the window'], ['Balcony edge', 60, 44, 40, 20, 'Sliding doors to outdoors']] }]
};

function initPlan(root, p) {
  const floors = PLANS[p.plan] || PLANS.villa, perFloor = p.planArea || p.area / floors.length;
  const tones = ['#F1EBDD', '#E9E1CF', '#F6F1E7', '#E3D9C4'];
  let fi = 0, ri = 0;
  const rooms = () => floors[fi].rooms.map(([n, x, y, w, h, note], i) => ({ n, x, y, w, h, note, area: Math.max(5, Math.round((perFloor * w * h) / (100 * 64) / 5) * 5), i }));
  root.innerHTML = `<div class="plan">
    ${floors.length > 1 ? `<div class="plan-tabs" role="tablist" aria-label="Floors">${floors.map((f, i) => `<button role="tab" type="button" data-f="${i}" aria-selected="${i === 0}">${f.name}</button>`).join('')}</div>` : `<p class="plan-title">${floors[0].name}${p.planNote ? ', ' + esc(p.planNote.toLowerCase()) : ''}</p>`}
    <div class="plan-body"><div class="plan-svg" id="planSvg"></div>
    <div class="plan-side"><ul class="plan-list" id="planList" aria-label="Rooms"></ul><div class="plan-detail" id="planDetail" aria-live="polite"></div></div></div>
    <p class="small muted">Illustrative plan, not to scale. Areas are approximate${p.planArea ? ` and based on a ${esc((p.planNote || 'typical plan').toLowerCase())} of about ${fmt(p.planArea)} sq ft` : ''}.</p></div>`;
  const draw = () => {
    const rs = rooms(); if (ri >= rs.length) ri = 0;
    $('#planSvg').innerHTML = `<svg viewBox="-1 -1 102 66" role="group" aria-label="Floor plan, ${esc(floors[fi].name)}">${rs.map((r) => {
      const label = r.n.length * 1.25 > r.w ? r.n.split(' ')[0] : r.n, show = label.length * 1.25 <= r.w;
      return `<g class="room${r.i === ri ? ' sel' : ''}" data-r="${r.i}" tabindex="0" role="button" aria-label="${esc(r.n)}, about ${r.area} square feet" aria-pressed="${r.i === ri}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${tones[r.i % 4]}"/>${show ? `<text x="${r.x + r.w / 2}" y="${r.y + r.h / 2 + .8}" text-anchor="middle">${esc(label)}</text>` : ''}</g>`; }).join('')}</svg>`;
    $('#planList').innerHTML = rs.map((r) => `<li><button type="button" data-r="${r.i}" aria-pressed="${r.i === ri}">${esc(r.n)}<span>${fmt(r.area)} sq ft</span></button></li>`).join('');
    const r = rs[ri];
    $('#planDetail').innerHTML = `<h4>${esc(r.n)}</h4><p><b>${fmt(r.area)} sq ft</b> approx. (${Math.round(r.w * r.h / 64)}% of this plan)</p><p>${esc(r.note)}</p>`;
  };
  const select = (i, focus) => { ri = i; draw(); if (focus) $(`#planSvg [data-r="${i}"]`).focus(); };
  root.addEventListener('click', (e) => {
    const f = e.target.closest('[data-f]'), r = e.target.closest('[data-r]');
    if (f) { fi = Number(f.dataset.f); ri = 0; $$('.plan-tabs button', root).forEach((b, k) => b.setAttribute('aria-selected', k === fi)); draw(); }
    else if (r) select(Number(r.dataset.r), r.closest('.plan-list') ? false : true);
  });
  root.addEventListener('keydown', (e) => {
    const g = e.target.closest('.room'); if (!g) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(Number(g.dataset.r), true); }
  });
  draw();
}

/* ---------- project details page ---------- */
function initProjectDetail() {
  const root = $('#projDetail'); if (!root) return;
  const idx = PROJECTS.findIndex((x) => x.id === params.get('id')), p = PROJECTS[idx];
  if (!p) {
    setMeta('Project not found | ARCHNOVA', 'The requested ARCHNOVA project could not be found.');
    root.innerHTML = `<section class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="projects.html">Projects</a><span>Not found</span></nav><h1>Project not found</h1><p class="lede">We could not find that project. It may have been moved.</p><a class="btn btn-dark" href="projects.html">Browse all projects</a></div></section>`;
    return;
  }
  setMeta(`${p.name} | ${getCat(p.cat).name} in ${p.loc} | ARCHNOVA`, p.desc);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(idx + 1) % PROJECTS.length];
  const rel = [...PROJECTS.filter((x) => x.cat === p.cat && x.id !== p.id), ...PROJECTS.filter((x) => x.cat !== p.cat && x.id !== p.id)].slice(0, 3);
  const items = p.imgs.map((id, i) => ({ full: U(id, 1800), alt: `${p.name}, view ${i + 1}`, caption: `${p.name}, view ${i + 1}` }));
  root.innerHTML = `<section class="page-head tight"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="projects.html">Projects</a><span>${esc(p.name)}</span></nav>
    <p class="kicker">${getCat(p.cat).name}</p><h1 class="split-in">${esc(p.name)}</h1><p class="lede">${esc(p.desc)}</p></div></section>
    <div class="wrap"><figure class="pd-hero reveal-img"><img src="${projectImg(p, 0, 1800)}" alt="${esc(p.name)}, main view" fetchpriority="high"></figure>
    <dl class="pd-meta"><div><dt>Location</dt><dd>${esc(p.loc)}</dd></div><div><dt>Area</dt><dd>${fmt(p.area)} sq ft</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div><div><dt>Duration</dt><dd>${p.dur}</dd></div><div><dt>Category</dt><dd>${getCat(p.cat).name}</dd></div></dl></div>
    <section class="section"><div class="wrap pd-two"><div class="reveal"><p class="kicker">Design concept</p><h2>The idea</h2><p>${esc(p.concept)}</p></div>
      <div class="reveal"><p class="kicker">Specifications</p><table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></div></section>
    <section class="section tint"><div class="wrap"><div class="sec-head reveal"><div><p class="kicker">Gallery</p><h2>Inside the project</h2></div><p class="muted small">Select an image to enlarge.</p></div>
      <div class="pd-gal" id="pdGal">${items.map((it, i) => `<button type="button" class="pdg reveal-img" data-i="${i}" aria-label="Open image ${i + 1} of ${items.length}"><img src="${U(p.imgs[i], 900)}" alt="${esc(it.alt)}" loading="lazy"></button>`).join('')}</div></div></section>
    <section class="section"><div class="wrap"><div class="sec-head reveal"><div><p class="kicker">Interactive plan</p><h2>Floor plan viewer</h2></div><p class="muted small">Select a room on the plan or from the list.</p></div><div id="planViewer" class="reveal"></div></div></section>
    <section class="section tint"><div class="wrap"><div class="sec-head reveal"><div><p class="kicker">Keep exploring</p><h2>Related projects</h2></div></div><div class="rel-grid">${rel.map((x, i) => projectCard(x, i)).join('')}</div>
      <nav class="pn" aria-label="Project navigation"><a href="project-details.html?id=${prev.id}"><span>Previous</span>${esc(prev.name)}</a><a href="project-details.html?id=${next.id}"><span>Next</span>${esc(next.name)}</a></nav></div></section>
    <section class="cta-band"><div class="wrap cta-in"><h2>Planning something like ${esc(p.name)}?</h2><div><p>Start a demo enquiry with the details pre-filled. Nothing is sent, and no quotation is created.</p><a class="btn btn-light" href="quote.html?service=${SERVICE_FOR_CAT[p.cat]}&location=${encodeURIComponent(p.loc)}#enquiry">Enquire about a similar project</a></div></div></section>`;
  $('#pdGal').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) openLightbox(items, Number(b.dataset.i), b); });
  initPlan($('#planViewer'), p);
}

/* ---------- service details page ---------- */
function initServiceDetail() {
  const root = $('#svcDetail'); if (!root) return;
  const s = getService(params.get('id'));
  if (!s) {
    setMeta('Service not found | ARCHNOVA', 'The requested ARCHNOVA service could not be found.');
    root.innerHTML = `<section class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="services.html">Services</a><span>Not found</span></nav><h1>Service not found</h1><p class="lede">We could not find that service.</p><a class="btn btn-dark" href="services.html">See all services</a></div></section>`;
    return;
  }
  setMeta(`${s.name} | ARCHNOVA Services`, s.summary);
  const related = PROJECTS.filter((p) => s.cats.includes(p.cat)).slice(0, 3);
  const others = SERVICES.filter((x) => x.id !== s.id);
  root.innerHTML = `<section class="page-head tight"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="services.html">Services</a><span>${esc(s.name)}</span></nav><p class="kicker">${esc(s.tag)}</p><h1 class="split-in">${esc(s.name)}</h1><p class="lede">${esc(s.summary)}</p></div></section>
    <div class="wrap"><figure class="pd-hero reveal-img"><img src="${U(POOL[s.pool][s.idx], 1800)}" alt="${esc(s.name)}"></figure></div>
    <section class="section"><div class="wrap pd-two"><div class="reveal"><p class="kicker">Overview</p><h2>How we approach it</h2>${s.long.map((t) => `<p>${esc(t)}</p>`).join('')}<p><b>Typical timeline:</b> ${esc(s.timeline)}</p></div>
      <div class="reveal"><p class="kicker">What is included</p><ul class="ticks">${s.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="kicker" style="margin-top:28px">What you receive</p><ul class="ticks">${s.deliver.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>
    <section class="section tint"><div class="wrap"><div class="sec-head reveal"><div><p class="kicker">Our work</p><h2>Related projects</h2></div><a class="link" href="projects.html">All projects</a></div><div class="rel-grid">${related.map((p, i) => projectCard(p, i)).join('')}</div></div></section>
    <section class="section"><div class="wrap faq-wrap"><div class="reveal"><p class="kicker">Questions</p><h2>About ${esc(s.name.toLowerCase())}</h2></div><div id="faq" class="reveal"></div></div></section>
    <section class="section tint"><div class="wrap"><div class="sec-head"><div><p class="kicker">More</p><h2>Other services</h2></div></div><div class="chips">${others.map((x) => `<a class="chip" href="service-details.html?id=${x.id}">${esc(x.name)}</a>`).join('')}</div></div></section>
    <section class="cta-band"><div class="wrap cta-in"><h2>Interested in ${esc(s.name.toLowerCase())}?</h2><div><p>Open the demo enquiry form with this service pre-selected.</p><a class="btn btn-light" href="quote.html?service=${s.id}#enquiry">Start an enquiry</a></div></div></section>`;
  renderFaq($('#faq'), s.faqs);
}

ready(() => { initFeatured(); initProjectsPage(); initProjectDetail(); initServiceDetail(); hydratePoolImages(); observe(); });

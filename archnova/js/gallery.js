/* Gallery page, lightbox viewer and before/after compare slider */
const LB = { items: [], i: 0, opener: null };
function lbShow() {
  const it = LB.items[LB.i], img = $('#lbImg');
  img.src = it.full; img.alt = it.alt; $('#lbCap').textContent = `${it.caption}  (${LB.i + 1} of ${LB.items.length})`;
  const n = LB.items.length > 1; $('.lb-prev').hidden = !n; $('.lb-next').hidden = !n;
  [1, -1].forEach((d) => { const nb = LB.items[(LB.i + d + LB.items.length) % LB.items.length]; if (nb) new Image().src = nb.full; });
}
function openLightbox(items, i, opener) {
  LB.items = items; LB.i = i; LB.opener = opener || document.activeElement;
  const box = $('#lightbox'); box.classList.add('open'); box.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock'); lbShow(); $('.lb-close').focus();
}
function closeLightbox() {
  const box = $('#lightbox'); box.classList.remove('open'); box.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock'); if (LB.opener) LB.opener.focus();
}
function lbMove(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; lbShow(); }
(function bindLightbox() {
  const box = $('#lightbox'); if (!box) return;
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lb]');
    if (b) { b.dataset.lb === 'close' ? closeLightbox() : lbMove(b.dataset.lb === 'next' ? 1 : -1); }
    else if (e.target === box || e.target.classList.contains('lb-fig')) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') lbMove(1); else if (e.key === 'ArrowLeft') lbMove(-1);
    else if (e.key === 'Tab') {   // keep focus inside the viewer
      const f = $$('button:not([hidden])', box), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbMove(dx < 0 ? 1 : -1); x0 = null; });
})();

/* ---------- before / after compare ---------- */
function makeCompare(el) {
  const [pool, idx] = el.dataset.pool.split(':'), id = POOL[pool][Number(idx) % POOL[pool].length], src = U(id, 1400);
  const lb = el.dataset.before || 'Before', la = el.dataset.after || 'After';
  el.innerHTML = `<img class="cmp-after" src="${src}" alt="Finished interior" loading="lazy">
    <div class="cmp-before" aria-hidden="true"><img src="${src}" alt="" loading="lazy"></div>
    <span class="cmp-tag b">${esc(lb)}</span><span class="cmp-tag a">${esc(la)}</span>
    <div class="cmp-handle" aria-hidden="true"><i>${ICON.prev}${ICON.next}</i></div>
    <input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="Drag to compare ${esc(lb)} and ${esc(la)} views">`;
  el.classList.add('cmp');
  const range = $('.cmp-range', el);
  const set = (v) => { v = Math.max(0, Math.min(100, v)); el.style.setProperty('--pos', v + '%'); range.value = v; range.setAttribute('aria-valuetext', `${Math.round(v)} percent ${lb} shown`); };
  const fromX = (x) => { const r = el.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); };
  let drag = false;
  el.addEventListener('pointerdown', (e) => { if (e.target === range) return; drag = true; el.setPointerCapture && el.setPointerCapture(e.pointerId); fromX(e.clientX); el.classList.add('drag'); });
  el.addEventListener('pointermove', (e) => { if (drag) fromX(e.clientX); });
  const end = () => { drag = false; el.classList.remove('drag'); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  range.addEventListener('input', () => set(Number(range.value)));
  set(50);
}

/* ---------- gallery page ---------- */
function galleryItems() {
  const seen = new Set(), out = [];
  PROJECTS.forEach((p) => p.imgs.forEach((id) => {
    if (seen.has(id)) return; seen.add(id);
    out.push({ id, cat: p.cat, thumb: U(id, 700), full: U(id, 1800), alt: `${p.name}, ${p.loc}`, caption: `${p.name}, ${p.loc}` });
  }));
  return out;
}
function initGalleryPage() {
  const grid = $('#galGrid'); if (!grid) return;
  const all = galleryItems(); let cat = 'all';
  $('#galChips').innerHTML = [{ id: 'all', name: 'All' }, ...CATEGORIES].map((c) => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="false">${c.name}</button>`).join('');
  const draw = () => {
    const list = cat === 'all' ? all : all.filter((x) => x.cat === cat);
    grid.innerHTML = list.map((it, i) => `<figure class="mitem" style="animation-delay:${Math.min(i, 10) * 40}ms"><button type="button" data-i="${i}" aria-label="Open image: ${esc(it.alt)}"><img src="${it.thumb}" alt="${esc(it.alt)}" loading="lazy"><span class="mcap">${esc(it.caption)}</span></button></figure>`).join('');
    $('#galCount').textContent = `${list.length} image${list.length === 1 ? '' : 's'}`;
    $$('#galChips .chip').forEach((c) => { const on = c.dataset.cat === cat; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on); });
    grid._list = list;
  };
  $('#galChips').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { cat = c.dataset.cat; draw(); } });
  grid.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) openLightbox(grid._list.map(({ full, alt, caption }) => ({ full, alt, caption })), Number(b.dataset.i), b); });
  draw();
}

ready(() => { $$('[data-compare]').forEach(makeCompare); initGalleryPage(); observe(); });

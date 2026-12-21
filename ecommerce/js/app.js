/* UI layer: rendering, events, animations */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const state = { category: 'All', sort: 'default', query: '', wishOnly: false };
  let lastFocus = null;

  /* ---------- helpers ---------- */
  const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function toast(msg, type = '') {
    const t = document.createElement('div');
    t.className = 'toast ' + type;
    t.textContent = msg;
    $('#toasts').appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2400);
  }

  function bounce(el) { el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce'); }

  function fly(fromImg) {
    const target = $('#cartBtn');
    if (!fromImg || !target || !fromImg.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = fromImg.getBoundingClientRect(), b = target.getBoundingClientRect();
    if (!a.width) return;
    const clone = document.createElement('img');
    clone.src = fromImg.currentSrc || fromImg.src;
    clone.className = 'fly';
    Object.assign(clone.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(clone);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.6}px,${dy * 0.6 - 60}px) scale(.45)`, opacity: .9, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: .2 }
    ], { duration: 750, easing: 'cubic-bezier(.5,0,.75,.4)' });
    anim.onfinish = () => { clone.remove(); bounce($('#cartCount')); };
    anim.oncancel = () => clone.remove();
  }

  /* ---------- product cards ---------- */
  function cardHTML(p, i = 0) {
    const d = discountOf(p), wished = Wishlist.has(p.id);
    return `<article class="card" data-id="${p.id}" style="animation-delay:${Math.min(i, 8) * 45}ms">
      <div class="card-media" data-action="preview" data-id="${p.id}">
        <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" data-fb>
        ${d ? `<span class="off">-${d}%</span>` : ''}
        <button class="wish ${wished ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${heart}</button>
        <span class="quick" data-action="preview" data-id="${p.id}" role="button" tabindex="0">Quick view</span>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <h3 data-action="preview" data-id="${p.id}">${esc(p.name)}</h3>
        <div class="stars" aria-label="${p.rating} out of 5 stars">${stars(p.rating)}<em>${p.rating} (${p.reviews})</em></div>
        <div class="price"><b>${money(p.price)}</b>${p.original ? `<s>${money(p.original)}</s>` : ''}</div>
        <button class="add" data-action="add" data-id="${p.id}">Add to cart</button>
      </div>
    </article>`;
  }

  const emptyHTML = (title, text) => `<div class="empty">
    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8.5 11h5"/></svg>
    <h3>${title}</h3><p>${text}</p><button class="btn btn-ghost" data-action="reset">Clear filters</button></div>`;

  const skeleton = (n) => Array.from({ length: n }, () => '<div class="skel"><i></i><i></i><i></i><i></i></div>').join('');

  function visibleProducts() {
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) =>
      (state.category === 'All' || p.category === state.category) &&
      (!state.wishOnly || Wishlist.has(p.id)) &&
      (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
    if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
    return list;
  }

  function renderShop() {
    const list = visibleProducts();
    const grid = $('#shopGrid');
    grid.innerHTML = list.length
      ? list.map(cardHTML).join('')
      : emptyHTML(state.wishOnly ? 'Your wishlist is empty' : 'No products found',
          state.wishOnly ? 'Tap the heart on any product to save it here.' : 'Try a different search term or category.');
    const bits = [`${list.length} product${list.length === 1 ? '' : 's'}`];
    if (state.query) bits.push(`matching "${state.query}"`);
    if (state.wishOnly) bits.push('in your wishlist');
    $('#resultInfo').textContent = bits.join(' ');
    $$('.chip').forEach((c) => {
      const on = c.dataset.cat === state.category;
      c.classList.toggle('active', on); c.setAttribute('aria-selected', on);
    });
    $('#wishBtn').classList.toggle('on', state.wishOnly);
    $('#sortSel').value = state.sort;
  }

  function renderStatic() {
    $('#catGrid').innerHTML = CATEGORIES.map((c) => `<button class="cat" data-action="category" data-cat="${c.name}">
      <img src="${c.img}" alt="" loading="lazy" data-fb><span>${c.name}<small>${c.tagline}</small></span></button>`).join('');
    $('#chips').innerHTML = ['All', ...CATEGORIES.map((c) => c.name)]
      .map((n) => `<button class="chip" role="tab" data-action="chip" data-cat="${n}">${n}</button>`).join('');
    $('#featuredGrid').innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(cardHTML).join('');
    $('#trendingGrid').innerHTML = PRODUCTS.filter((p) => p.trending).slice(0, 4).map(cardHTML).join('');
    renderShop();
  }

  function refreshWishUI() {
    const n = Wishlist.count(), badge = $('#wishCount');
    badge.textContent = n; badge.hidden = n === 0;
    $$('.card').forEach((card) => {
      const on = Wishlist.has(card.dataset.id), b = $('.wish', card);
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    const pvBtn = $('#previewBox .wish');
    if (pvBtn) { const on = Wishlist.has(pvBtn.dataset.id); pvBtn.classList.toggle('on', on); pvBtn.setAttribute('aria-pressed', on); }
  }

  /* ---------- cart ---------- */
  function renderCart() {
    const items = Cart.items(), n = Cart.count();
    const badge = $('#cartCount');
    const prev = Number(badge.textContent);
    badge.textContent = n;
    if (n !== prev && badge.dataset.ready) bounce(badge);
    badge.dataset.ready = '1';

    const body = $('#cartBody'), foot = $('#cartFoot');
    if (!items.length) {
      body.innerHTML = `<div class="cart-empty"><div>
        <svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.5a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/></svg>
        <h3>Your cart is empty</h3><p>Add something you like and it will show up here.</p></div></div>`;
      foot.innerHTML = '<button class="btn btn-primary btn-block" data-action="close-cart">Start shopping</button>';
      return;
    }
    body.innerHTML = items.map(({ product: p, qty }) => `<div class="item" data-id="${p.id}">
      <img src="${p.img}" alt="${esc(p.name)}" data-fb>
      <div><h4>${esc(p.name)}</h4><div class="unit">${money(p.price)} each</div>
        <div class="qty"><button data-action="dec" data-id="${p.id}" aria-label="Decrease quantity">−</button><span aria-live="polite">${qty}</span><button data-action="inc" data-id="${p.id}" aria-label="Increase quantity">+</button></div>
        <div><button class="rm" data-action="remove" data-id="${p.id}">Remove</button></div></div>
      <div class="sum">${money(p.price * qty)}</div></div>`).join('');
    foot.innerHTML = `<div class="line"><span>Subtotal (${n} item${n > 1 ? 's' : ''})</span><span>${money(Cart.subtotal())}</span></div>
      <div class="line"><span>Delivery</span><span>Free</span></div>
      <div class="line total"><span>Total</span><span>${money(Cart.total())}</span></div>
      <button class="btn btn-primary btn-block" data-action="checkout">Checkout</button>
      <button class="btn btn-ghost btn-block" data-action="close-cart">Continue shopping</button>`;
  }

  function addToCart(id, qty, btn, imgEl) {
    const p = getProduct(id); if (!p) return;
    Cart.add(id, qty);
    toast(`${p.name} added to cart`);
    fly(imgEl);
    if (btn) {
      const label = btn.dataset.label || btn.textContent;
      btn.dataset.label = label; btn.classList.add('done'); btn.textContent = 'Added ✓';
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.classList.remove('done'); btn.textContent = label; }, 1000);
    }
  }

  function setLocked(on) { document.body.classList.toggle('lock', on); }
  function openCart() {
    lastFocus = document.activeElement;
    $('#drawer').classList.add('open'); $('#overlay').classList.add('open');
    $('#drawer').setAttribute('aria-hidden', 'false'); setLocked(true);
    setTimeout(() => $('#drawer .icon-btn').focus(), 60);
  }
  function closeCart() {
    $('#drawer').classList.remove('open'); $('#overlay').classList.remove('open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    if (!$('.modal.open')) setLocked(false);
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- modals ---------- */
  function openModal(el) {
    lastFocus = document.activeElement;
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); setLocked(true);
    setTimeout(() => { const f = $('button, input', $('.modal-box', el)); if (f) f.focus(); }, 60);
  }
  function closeModals() {
    $$('.modal.open').forEach((m) => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); });
    if (!$('#drawer.open')) setLocked(false);
    if (lastFocus) lastFocus.focus();
  }

  function openPreview(id) {
    const p = getProduct(id), d = discountOf(p), wished = Wishlist.has(p.id);
    $('#previewBox').innerHTML = `
      <button class="icon-btn x" data-action="close-modal" aria-label="Close">${closeIcon}</button>
      <div class="pv-img"><img id="pvImg" src="${p.img}" alt="${esc(p.name)}" data-fb></div>
      <div class="pv-info">
        <span class="card-cat">${p.category}</span>
        <h2>${esc(p.name)}</h2>
        <div class="stars">${stars(p.rating)}<em>${p.rating} · ${p.reviews} reviews</em></div>
        <div class="price"><b>${money(p.price)}</b>${p.original ? `<s>${money(p.original)}</s><span class="off" style="position:static">-${d}%</span>` : ''}</div>
        <p>${esc(p.desc)}</p>
        <div class="pv-row">
          <div class="qty"><button data-action="pv-dec" aria-label="Decrease quantity">−</button><span id="pvQty">1</span><button data-action="pv-inc" aria-label="Increase quantity">+</button></div>
          <button class="add" data-action="pv-add" data-id="${p.id}">Add to cart</button>
          <button class="wish ${wished ? 'on' : ''}" style="position:static;box-shadow:none;border:1px solid var(--line)" data-action="wish" data-id="${p.id}" aria-pressed="${wished}" aria-label="Toggle wishlist">${heart}</button>
        </div>
      </div>`;
    openModal($('#previewModal'));
  }

  /* ---------- checkout ---------- */
  function openCheckout() {
    if (!Cart.count()) { toast('Your cart is empty', 'error'); return; }
    closeCart();
    const rows = Cart.items().map(({ product: p, qty }) => `<div class="line"><span>${esc(p.name)} × ${qty}</span><span>${money(p.price * qty)}</span></div>`).join('');
    $('#checkoutBox').innerHTML = `
      <button class="icon-btn x" data-action="close-modal" aria-label="Close">${closeIcon}</button>
      <h2>Checkout</h2><p class="muted">Demo only. No payment is taken and nothing is sent anywhere.</p>
      <form class="form" id="coForm" novalidate>
        <div class="field"><label for="coName">Full name</label><input id="coName" autocomplete="name"><p class="err">Enter your full name.</p></div>
        <div class="field"><label for="coEmail">Email</label><input id="coEmail" type="email" autocomplete="email"><p class="err">Enter a valid email, like name@example.com.</p></div>
        <div class="field"><label for="coPhone">Phone number</label><input id="coPhone" type="tel" autocomplete="tel"><p class="err">Enter a 10-digit phone number.</p></div>
        <div class="field"><label for="coAddr">Delivery address</label><textarea id="coAddr" rows="3" autocomplete="street-address"></textarea><p class="err">Enter an address of at least 10 characters.</p></div>
        <div class="sum-box"><strong>Order summary</strong>${rows}<div class="line"><span>Delivery</span><span>Free</span></div><div class="line total"><span>Total</span><span>${money(Cart.total())}</span></div></div>
        <button class="btn btn-primary btn-block" type="submit">Place order · ${money(Cart.total())}</button>
      </form>`;
    openModal($('#checkoutModal'));
  }

  function submitCheckout(form) {
    const rules = {
      coName: (v) => v.trim().length >= 2,
      coEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      coPhone: (v) => /^\d{10}$/.test(v.replace(/[\s()+-]/g, '').slice(-10)) && v.replace(/\D/g, '').length >= 10,
      coAddr: (v) => v.trim().length >= 10
    };
    let ok = true, first = null;
    Object.keys(rules).forEach((id) => {
      const input = $('#' + id), good = rules[id](input.value);
      input.closest('.field').classList.toggle('bad', !good);
      if (!good) { ok = false; first = first || input; }
    });
    if (!ok) { first.focus(); toast('Please fix the highlighted fields', 'error'); return; }
    const name = $('#coName').value.trim().split(' ')[0];
    const orderId = 'FH-' + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).slice(2, 6).toUpperCase();
    const total = Cart.total();
    Cart.clear();
    $('#checkoutBox').innerHTML = `<div class="done-box">
      <div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg></div>
      <h2>Thanks, ${esc(name)}!</h2><p class="muted">Your demo order for ${money(total)} is confirmed.</p>
      <div class="oid">${orderId}</div><br>
      <button class="btn btn-primary" data-action="close-modal">Back to store</button></div>`;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action, id = el.dataset.id;
    switch (act) {
      case 'add': {
        const card = el.closest('.card');
        addToCart(id, 1, el, card && $('.card-media img', card)); break;
      }
      case 'wish': {
        e.stopPropagation();
        const added = Wishlist.toggle(id);
        toast(added ? 'Saved to wishlist' : 'Removed from wishlist');
        if (state.wishOnly) renderShop();
        break;
      }
      case 'preview': if (!e.target.closest('.wish')) openPreview(id); break;
      case 'pv-inc': { const s = $('#pvQty'); s.textContent = Math.min(20, +s.textContent + 1); break; }
      case 'pv-dec': { const s = $('#pvQty'); s.textContent = Math.max(1, +s.textContent - 1); break; }
      case 'pv-add': addToCart(id, +$('#pvQty').textContent, el, $('#pvImg')); break;
      case 'inc': { const l = Cart.items().find((i) => i.id === +id); Cart.setQty(id, l.qty + 1); break; }
      case 'dec': { const l = Cart.items().find((i) => i.id === +id); Cart.setQty(id, l.qty - 1); break; }
      case 'remove': Cart.remove(id); toast('Item removed'); break;
      case 'open-cart': openCart(); break;
      case 'close-cart': closeCart(); break;
      case 'close-modal': closeModals(); break;
      case 'checkout': openCheckout(); break;
      case 'chip': state.category = el.dataset.cat; renderShop(); break;
      case 'category': state.category = el.dataset.cat; state.wishOnly = false; renderShop(); $('#shop').scrollIntoView({ behavior: 'smooth' }); break;
      case 'wishlist-filter': state.wishOnly = !state.wishOnly; renderShop(); $('#shop').scrollIntoView({ behavior: 'smooth' }); break;
      case 'reset': Object.assign(state, { category: 'All', query: '', wishOnly: false, sort: 'default' }); $('#searchInput').value = ''; renderShop(); break;
      case 'menu': { const nav = $('#nav'), open = nav.classList.toggle('open'); el.setAttribute('aria-expanded', open); break; }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if ($('.modal.open')) closeModals(); else if ($('#drawer.open')) closeCart(); }
    if (e.key === 'Enter' && e.target.classList.contains('quick')) openPreview(e.target.dataset.id);
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'coForm') { e.preventDefault(); submitCheckout(e.target); }
  });

  $('#nav').addEventListener('click', (e) => { if (e.target.tagName === 'A') $('#nav').classList.remove('open'); });
  $('#sortSel').addEventListener('change', (e) => { state.sort = e.target.value; renderShop(); });

  let timer;
  $('#searchInput').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.query = e.target.value; renderShop(); if (state.query) $('#shop').scrollIntoView({ behavior: 'smooth' }); }, 250);
  });
  $('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); state.query = $('#searchInput').value; renderShop(); $('#shop').scrollIntoView({ behavior: 'smooth' }); });

  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#newsEmail'), err = $('#newsErr');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) { err.textContent = 'Enter a valid email, like name@example.com.'; input.focus(); return; }
    err.textContent = ''; input.value = ''; toast('You are subscribed. Welcome!');
  });

  // image fallback (error events don't bubble, so use capture)
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t.tagName === 'IMG' && !t.dataset.failed) { t.dataset.failed = '1'; t.src = FALLBACK_IMG; }
  }, true);

  /* ---------- init ---------- */
  Cart.onChange(renderCart);
  Wishlist.onChange(refreshWishUI);

  ['#shopGrid', '#featuredGrid', '#trendingGrid'].forEach((s) => { $(s).innerHTML = skeleton(4); });  // shimmer while "loading"
  renderCart();
  setTimeout(() => { renderStatic(); refreshWishUI(); }, 500);

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .08 })
    : null;
  $$('.reveal').forEach((s) => (io ? io.observe(s) : s.classList.add('in')));
})();

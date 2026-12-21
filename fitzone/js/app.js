/* FITZONE shared UI: header/footer/drawer, cards, filters, modals, animations */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || 'home';
const params = new URLSearchParams(location.search);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const IC = {
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1"/></svg>',
  smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5S16 14 16 14M9 9.5h.01M15 9.5h.01"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 3 5 13h6l-1 8 8-10h-6l1-8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><path d="M16.5 7.5h.01"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
  yt: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4 4 20"/></svg>'
};

const INFO = {
  shipping: ['Shipping information', `<p>We dispatch in-stock orders within 1–2 working days and deliver in 3–6 working days.</p><p>Delivery is ${money(DELIVERY_CHARGE)} per order, and free on orders of ${money(FREE_DELIVERY_OVER)} or more. (Demo values.)</p>`],
  returns: ['Return policy', '<p>Unused items in original packaging can be returned within 7 days of delivery. Opened supplements cannot be returned for hygiene reasons.</p><p>Refunds are issued to the original payment method within 5–7 working days after we receive the item. (Demo policy.)</p>'],
  support: ['Customer support', '<p>Email: <a class="link" href="mailto:support@fitzone.example">support@fitzone.example</a></p><p>Phone: <a class="link" href="tel:+910000000000">+91 00000 00000</a></p><p>Hours: Monday to Saturday, 9am to 7pm.</p>'],
  about: ['About FITZONE', '<p>FITZONE is a one-stop shop for supplements, equipment, accessories and apparel. We stock what we train with, and we price it fairly.</p>']
};

/* ---------- chrome (header, footer, drawer, modal, toasts) ---------- */
function mountChrome() {
  const cat = params.get('cat');
  const a = (href, label, on) => `<a href="${href}"${on ? ' class="active" aria-current="page"' : ''}>${label}</a>`;
  $('#site-header').outerHTML = `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header"><div class="wrap bar">
    <button class="icon-btn menu-btn" data-action="menu" aria-label="Open menu" aria-expanded="false">${IC.menu}</button>
    <a class="logo" href="index.html" aria-label="FITZONE home">FIT<span>ZONE</span></a>
    <nav class="nav" id="nav" aria-label="Main">
      ${a('index.html', 'Home', PAGE === 'home')}${a('shop.html', 'Shop', PAGE === 'shop' && !cat)}${a('shop.html?cat=supplements', 'Supplements', cat === 'supplements')}${a('shop.html?cat=equipment', 'Equipment', cat === 'equipment')}${a('shop.html?cat=apparel', 'Apparel', cat === 'apparel')}${a('index.html#about', 'About Us', false)}${a('#contact', 'Contact', false)}
    </nav>
    <div class="actions">
      <button class="icon-btn" data-action="search-toggle" aria-label="Search products" aria-expanded="false">${IC.search}</button>
      <button class="icon-btn" data-action="open-wishlist" aria-label="Open wishlist">${IC.heart}<span class="badge" id="wishCount" hidden>0</span></button>
      <button class="icon-btn" data-action="open-cart" aria-label="Open cart" id="cartBtn">${IC.bag}<span class="badge" id="cartCount">0</span></button>
    </div>
  </div>
  <div class="searchbar" id="searchbar"><div class="wrap"><form id="searchForm" role="search"><input id="searchInput" type="search" placeholder="Search products, e.g. whey, kettlebell" aria-label="Search products" autocomplete="off"><button class="btn btn-lime" type="submit">Search</button></form></div></div>
  </header>`;

  $('#site-footer').outerHTML = `<footer class="footer" id="contact"><div class="wrap">
    <div class="foot-grid">
      <div><a class="logo" href="index.html">FIT<span>ZONE</span></a><p style="margin-top:12px;max-width:34ch">Premium supplements, equipment and apparel for people who train.</p>
        <div class="social"><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">${IC.ig}</a><a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">${IC.fb}</a><a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">${IC.yt}</a><a href="https://x.com" target="_blank" rel="noopener" aria-label="X">${IC.x}</a></div></div>
      <div><h3>FITZONE</h3><ul><li><button data-action="info" data-info="about">About FITZONE</button></li><li><a href="shop.html">Shop all</a></li><li><a href="index.html#about">Why FITZONE</a></li></ul></div>
      <div><h3>Help</h3><ul><li><button data-action="info" data-info="support">Customer support</button></li><li><button data-action="info" data-info="shipping">Shipping information</button></li><li><button data-action="info" data-info="returns">Return policy</button></li></ul></div>
      <div><h3>Newsletter</h3><p>Training tips and first access to deals. No spam.</p>
        <form class="news-form" id="newsForm" novalidate><input id="newsEmail" type="email" placeholder="you@example.com" aria-label="Email address"><button class="btn btn-lime" type="submit">Join</button><p class="err" id="newsErr" role="alert" style="flex-basis:100%"></p></form></div>
    </div>
    <div class="copy">© 2026 FITZONE. Demo store: no real orders or payments.</div>
  </div></footer>
  <div class="overlay" id="overlay" data-action="close-cart"></div>
  <aside class="drawer" id="drawer" aria-hidden="true" aria-label="Shopping cart">
    <div class="drawer-head"><h2>Your cart</h2><button class="icon-btn" data-action="close-cart" aria-label="Close cart">${IC.close}</button></div>
    <div class="drawer-body" id="cartBody"></div><div class="drawer-foot" id="cartFoot"></div>
  </aside>
  <div class="modal" id="modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Details"><div class="modal-bg" data-action="close-modal"></div><div class="modal-box" id="modalBox"></div></div>
  <div class="toasts" id="toasts" aria-live="polite"></div>`;
}

/* ---------- small UI helpers ---------- */
function toast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + type; t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2400);
}
function bounce(el) { el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce'); }
function flyToCart(img) {
  const target = $('#cartBtn');
  if (!img || !target || !img.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (!a.width) return;
  const c = document.createElement('img');
  c.src = img.currentSrc || img.src; c.className = 'fly'; c.alt = '';
  Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = c.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * .6}px,${dy * .6 - 60}px) scale(.45)`, opacity: .9, offset: .55 },
    { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: .2 }
  ], { duration: 750, easing: 'cubic-bezier(.5,0,.75,.4)' });
  anim.onfinish = () => { c.remove(); bounce($('#cartCount')); };
  anim.oncancel = () => c.remove();
}
let lastFocus = null;
function setLocked() { document.body.classList.toggle('lock', !!($('#modal.open') || $('#drawer.open'))); }
function showModal(html, wide) {
  if (!$('#modal.open')) lastFocus = document.activeElement;
  const box = $('#modalBox');
  box.className = 'modal-box' + (wide ? ' wide' : '');
  box.innerHTML = `<button class="icon-btn x" data-action="close-modal" aria-label="Close">${IC.close}</button>` + html;
  const m = $('#modal'); m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); setLocked();
  box.scrollTop = 0; setTimeout(() => $('.x', box).focus(), 50);
}
function closeModal() {
  const m = $('#modal'); m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); setLocked();
  if (lastFocus) lastFocus.focus();
}
function openCart() {
  lastFocus = document.activeElement;
  $('#drawer').classList.add('open'); $('#overlay').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); setLocked();
  setTimeout(() => $('#drawer .icon-btn').focus(), 60);
}
function closeCart() {
  $('#drawer').classList.remove('open'); $('#overlay').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); setLocked();
  if (lastFocus) lastFocus.focus();
}

/* ---------- badges ---------- */
let lastCount = null;
function updateCartBadge() {
  const n = cartCount(), el = $('#cartCount');
  if (!el) return;
  el.textContent = n;
  if (lastCount !== null && n !== lastCount) bounce(el);
  lastCount = n;
}
function updateWishBadge() {
  const n = getWishlist().length, el = $('#wishCount');
  if (!el) return;
  el.textContent = n; el.hidden = n === 0;
  $$('.card [data-action=wish]').forEach((b) => { const on = isWished(b.dataset.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const pv = $('#modalBox .pv-row .wish'); if (pv) { const on = isWished(pv.dataset.id); pv.classList.toggle('on', on); pv.setAttribute('aria-pressed', on); }
}

/* ---------- products ---------- */
function productCard(p, i = 0) {
  const d = discountOf(p), w = isWished(p.id), av = availability(p), oos = p.stock <= 0;
  return `<article class="card${oos ? ' oos' : ''}" data-id="${p.id}" style="animation-delay:${Math.min(i, 8) * 40}ms">
    <div class="card-media" data-action="open-product" data-id="${p.id}">
      <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" data-label="${esc(p.name)}">
      ${d ? `<span class="off">-${d}%</span>` : ''}
      <button class="wish ${w ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${w}" aria-label="Toggle wishlist: ${esc(p.name)}">${IC.heart}</button>
      <span class="quick" data-action="open-product" data-id="${p.id}" role="button" tabindex="0">Quick view</span>
    </div>
    <div class="card-body">
      <span class="card-cat">${getCategory(p.cat).name}</span>
      <h3 data-action="open-product" data-id="${p.id}">${esc(p.name)}</h3>
      <div class="stars" aria-label="${p.rating} out of 5">${stars(p.rating)}<em>${p.rating} (${p.reviews.toLocaleString('en-IN')})</em></div>
      <span class="stock ${av.cls}">${av.text}</span>
      <div class="price"><b>${money(p.price)}</b>${p.original ? `<s>${money(p.original)}</s>` : ''}</div>
      <button class="add" data-action="add" data-id="${p.id}"${oos ? ' disabled' : ''}>${oos ? 'Out of stock' : 'Add to cart'}</button>
    </div></article>`;
}

function renderProducts(container, list, emptyHTML) {
  container.innerHTML = list.length ? list.map(productCard).join('') : (emptyHTML || '');
}
const emptyState = (title, text) => `<div class="empty">${IC.search}<h3>${title}</h3><p>${text}</p><button class="btn btn-lime" data-action="reset-filters">Clear filters</button></div>`;

/* filtering + sorting (shop page) */
const shopState = { cat: 'all', q: '', sort: 'featured', disc: 0, inStock: false };
function filterProducts(s = shopState) {
  const q = s.q.trim().toLowerCase();
  return PRODUCTS.filter((p) =>
    (s.cat === 'all' || p.cat === s.cat) &&
    (!q || p.name.toLowerCase().includes(q) || getCategory(p.cat).name.toLowerCase().includes(q)) &&
    discountOf(p) >= s.disc && (!s.inStock || p.stock > 0));
}
function sortProducts(list, by = shopState.sort) {
  const l = list.slice();
  if (by === 'asc') l.sort((a, b) => a.price - b.price);
  else if (by === 'desc') l.sort((a, b) => b.price - a.price);
  else if (by === 'rating') l.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  else if (by === 'discount') l.sort((a, b) => discountOf(b) - discountOf(a));
  return l;
}
function renderShop() {
  const list = sortProducts(filterProducts());
  renderProducts($('#shopGrid'), list, emptyState('No products found', 'Try a different search, category or discount level.'));
  const bits = [`${list.length} product${list.length === 1 ? '' : 's'}`];
  if (shopState.q) bits.push(`for "${shopState.q}"`);
  $('#resultInfo').textContent = bits.join(' ');
  $$('.chip').forEach((c) => { const on = c.dataset.cat === shopState.cat; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on); });
  $('#sortSel').value = shopState.sort; $('#discSel').value = String(shopState.disc); $('#stockOnly').checked = shopState.inStock;
  $('#searchInput').value = shopState.q;
}
function initShop() {
  const cat = params.get('cat');
  if (cat && getCategory(cat)) shopState.cat = cat;
  shopState.q = params.get('q') || '';
  if (['asc', 'desc', 'rating', 'discount'].includes(params.get('sort'))) shopState.sort = params.get('sort');
  shopState.disc = Number(params.get('disc')) || 0;
  $('#chips').innerHTML = [{ id: 'all', name: 'All' }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.short }))]
    .map((c) => `<button class="chip" type="button" data-action="chip" data-cat="${c.id}" aria-pressed="false">${c.name}</button>`).join('');
  $('#sortSel').addEventListener('change', (e) => { shopState.sort = e.target.value; renderShop(); });
  $('#discSel').addEventListener('change', (e) => { shopState.disc = Number(e.target.value); renderShop(); });
  $('#stockOnly').addEventListener('change', (e) => { shopState.inStock = e.target.checked; renderShop(); });
  renderShop();
}

/* ---------- cart UI ---------- */
function renderCart() {
  const lines = cartLines(), n = cartCount(), body = $('#cartBody'), foot = $('#cartFoot');
  if (!lines.length) {
    body.innerHTML = `<div class="empty-box"><div>${IC.bag}<h3>Your cart is empty</h3><p>Add some gear and it will show up here.</p></div></div>`;
    foot.innerHTML = '<button class="btn btn-lime btn-block" data-action="shop-now">Start shopping</button>';
    return;
  }
  const sub = calculateSubtotal(), del = calculateDelivery(sub), left = FREE_DELIVERY_OVER - sub;
  body.innerHTML = lines.map(({ product: p, qty }) => `<div class="item">
    <img src="${p.img}" alt="${esc(p.name)}" data-label="${esc(p.name)}">
    <div><h4>${esc(p.name)}</h4><div class="unit">${money(p.price)} each</div>
      <div class="qty"><button data-action="dec" data-id="${p.id}" aria-label="Decrease quantity of ${esc(p.name)}">−</button><span>${qty}</span><button data-action="inc" data-id="${p.id}" aria-label="Increase quantity of ${esc(p.name)}">+</button></div>
      <div><button class="rm" data-action="remove" data-id="${p.id}">Remove</button></div></div>
    <div class="sum">${money(p.price * qty)}</div></div>`).join('');
  foot.innerHTML = `<div class="ship-note">${left > 0 ? `Add <b>${money(left)}</b> more for free delivery` : '<b>You get free delivery</b>'}</div>
    <div class="bar-track"><i style="width:${Math.min(100, sub / FREE_DELIVERY_OVER * 100)}%"></i></div>
    <div class="line"><span>Subtotal (${n} item${n > 1 ? 's' : ''})</span><span>${money(sub)}</span></div>
    <div class="line"><span>Delivery</span><span>${del ? money(del) : 'Free'}</span></div>
    <div class="line total"><span>Total</span><span>${money(sub + del)}</span></div>
    <button class="btn btn-lime btn-block" data-action="checkout">Proceed to Checkout</button>
    <button class="btn btn-line btn-block" data-action="close-cart">Continue Shopping</button>`;
}

function handleAdd(id, qty, btn, imgEl) {
  const p = getProduct(id), r = addToCart(id, qty);
  if (r === 'oos') return toast('Sorry, that item is out of stock', 'error');
  if (r === 'max') return toast(`Maximum quantity reached for ${p.name}`, 'error');
  toast(`${p.name} added to cart`);
  flyToCart(imgEl);
  if (btn) {
    const label = btn.dataset.label || btn.textContent;
    btn.dataset.label = label; btn.classList.add('done'); btn.textContent = 'Added ✓';
    clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('done'); btn.textContent = label; }, 1000);
  }
}

/* ---------- modals: product, wishlist, info ---------- */
function openProduct(id) {
  const p = getProduct(id), d = discountOf(p), av = availability(p), w = isWished(p.id), oos = p.stock <= 0;
  const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  showModal(`<div class="pv">
    <div class="pv-img"><img id="pvImg" src="${p.img}" alt="${esc(p.name)}" data-label="${esc(p.name)}"></div>
    <div class="pv-info">
      <span class="card-cat">${getCategory(p.cat).name}</span>
      <h2>${esc(p.name)}</h2>
      <div class="stars">${stars(p.rating)}<em>${p.rating} · ${p.reviews.toLocaleString('en-IN')} reviews</em></div>
      <div class="price"><b>${money(p.price)}</b>${p.original ? `<s>${money(p.original)}</s><span class="off" style="position:static">-${d}%</span>` : ''}</div>
      <span class="stock ${av.cls}">${av.text}</span>
      <p>${esc(p.desc)}</p>
      <table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      <div class="pv-row">
        ${oos ? '' : `<div class="qty"><button data-action="pv-dec" aria-label="Decrease quantity">−</button><span id="pvQty">1</span><button data-action="pv-inc" data-max="${Math.min(MAX_PER_ITEM, p.stock)}" aria-label="Increase quantity">+</button></div>`}
        <button class="add" data-action="pv-add" data-id="${p.id}"${oos ? ' disabled' : ''}>${oos ? 'Out of stock' : 'Add to cart'}</button>
        <button class="wish ${w ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${w}" aria-label="Toggle wishlist">${IC.heart}</button>
      </div>
    </div>
    ${rel.length ? `<div class="related"><h3>Related products</h3><div class="rel-grid">${rel.map((r) => `<button class="rel" data-action="open-product" data-id="${r.id}"><img src="${r.img}" alt="" loading="lazy" data-label="${esc(r.name)}"><span>${esc(r.name)}</span><b>${money(r.price)}</b></button>`).join('')}</div></div>` : ''}
  </div>`, true);
}
function openWishlist() {
  const ids = getWishlist();
  showModal(`<h2>Your wishlist</h2>` + (ids.length ? ids.map((id) => { const p = getProduct(id); return `<div class="wl-row">
    <img src="${p.img}" alt="${esc(p.name)}" data-label="${esc(p.name)}"><div><h4>${esc(p.name)}</h4><div class="price" style="padding:0"><b>${money(p.price)}</b>${p.original ? `<s>${money(p.original)}</s>` : ''}</div></div>
    <div class="acts"><button class="mini" data-action="wl-add" data-id="${p.id}"${p.stock <= 0 ? ' disabled' : ''}>${p.stock <= 0 ? 'Out of stock' : 'Add to cart'}</button><button class="mini ghost" data-action="wish" data-id="${p.id}">Remove</button></div></div>`; }).join('')
    : `<div class="empty-box" style="padding:30px 0">${'<div>' + IC.heart}<h3>No saved items yet</h3><p>Tap the heart on any product to save it here.</p><a class="btn btn-lime" href="shop.html">Browse products</a></div></div>`));
}
function openInfo(key) { const [t, html] = INFO[key]; showModal(`<h2>${t}</h2>${html}`); }

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const act = el.dataset.action, id = el.dataset.id;
  switch (act) {
    case 'add': { const card = el.closest('.card'); handleAdd(id, 1, el, card && $('.card-media img', card)); break; }
    case 'pv-add': handleAdd(id, Number($('#pvQty').textContent), el, $('#pvImg')); break;
    case 'pv-inc': { const s = $('#pvQty'); s.textContent = Math.min(Number(el.dataset.max), Number(s.textContent) + 1); break; }
    case 'pv-dec': { const s = $('#pvQty'); s.textContent = Math.max(1, Number(s.textContent) - 1); break; }
    case 'wl-add': { handleAdd(id, 1, null, el.closest('.wl-row').querySelector('img')); break; }
    case 'wish': {
      e.stopPropagation();
      const added = toggleWishlist(id);
      toast(added ? 'Saved to wishlist' : 'Removed from wishlist');
      if ($('#modalBox .wl-row') || $('#modalBox h2')?.textContent === 'Your wishlist') openWishlist();
      break;
    }
    case 'open-product': if (!e.target.closest('.wish')) openProduct(id); break;
    case 'open-wishlist': openWishlist(); break;
    case 'inc': { const l = getCart().find((i) => i.id === Number(id)); updateQuantity(id, l.qty + 1); break; }
    case 'dec': { const l = getCart().find((i) => i.id === Number(id)); updateQuantity(id, l.qty - 1); break; }
    case 'remove': removeFromCart(id); toast('Item removed'); break;
    case 'open-cart': openCart(); break;
    case 'close-cart': closeCart(); break;
    case 'close-modal': closeModal(); break;
    case 'shop-now': closeCart(); if (PAGE === 'shop') $('#shopGrid').scrollIntoView({ behavior: 'smooth' }); else location.href = 'shop.html'; break;
    case 'checkout': if (!cartCount()) toast('Your cart is empty', 'error'); else location.href = 'checkout.html'; break;
    case 'info': openInfo(el.dataset.info); break;
    case 'menu': { const nav = $('#nav'), open = nav.classList.toggle('open'); el.setAttribute('aria-expanded', open); break; }
    case 'search-toggle': { const bar = $('#searchbar'), open = bar.classList.toggle('open'); el.setAttribute('aria-expanded', open); if (open) setTimeout(() => $('#searchInput').focus(), 150); break; }
    case 'chip': shopState.cat = el.dataset.cat; renderShop(); break;
    case 'reset-filters': Object.assign(shopState, { cat: 'all', q: '', sort: 'featured', disc: 0, inStock: false }); renderShop(); break;
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if ($('#modal.open')) closeModal(); else if ($('#drawer.open')) closeCart(); }
  if (e.key === 'Enter' && e.target.classList.contains('quick')) openProduct(e.target.dataset.id);
});
/* broken image -> branded placeholder (error events don't bubble, so capture) */
document.addEventListener('error', (e) => {
  const t = e.target;
  if (t.tagName === 'IMG' && !t.dataset.failed) { t.dataset.failed = '1'; t.src = fallbackImg(t.dataset.label); }
}, true);

function bindForms() {
  $('#searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('#searchInput').value.trim();
    if (PAGE === 'shop') { shopState.q = q; renderShop(); $('#shopGrid').scrollIntoView({ behavior: 'smooth' }); }
    else location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
  $('#searchInput').addEventListener('input', (e) => { if (PAGE === 'shop') { shopState.q = e.target.value; renderShop(); $('#searchInput').value = shopState.q; } });
  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#newsEmail'), err = $('#newsErr');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { err.textContent = 'Enter a valid email, like name@example.com.'; inp.focus(); return; }
    err.textContent = ''; inp.value = ''; toast('You are subscribed. Welcome to FITZONE!');
  });
  $('#nav').addEventListener('click', (e) => { if (e.target.tagName === 'A') $('#nav').classList.remove('open'); });
}

/* ---------- init ---------- */
mountChrome();
bindForms();
function refreshCartUI() { updateCartBadge(); renderCart(); }
document.addEventListener('cart:change', refreshCartUI);
document.addEventListener('wishlist:change', updateWishBadge);
window.addEventListener('storage', (e) => { if (e.key === CART_KEY) refreshCartUI(); if (e.key === WISH_KEY) updateWishBadge(); });
refreshCartUI(); updateWishBadge();

if (PAGE === 'home') {
  $('#catGrid').innerHTML = CATEGORIES.map((c) => `<a class="cat" href="shop.html?cat=${c.id}"><img src="${c.img}" alt="" loading="lazy" data-label="${esc(c.name)}"><div class="cat-txt"><h3>${c.name}</h3><p>${c.tag}</p></div></a>`).join('');
  renderProducts($('#trendingGrid'), PRODUCTS.filter((p) => p.trending).slice(0, 8));
  $('#whyGrid').innerHTML = [
    [IC.star, 'Premium quality products', 'Every item is tested by people who train, before it gets listed.'],
    [IC.bolt, 'Fitness essentials in one place', 'Supplements, equipment, accessories and apparel in a single order.'],
    [IC.tag, 'Competitive pricing', 'Fair prices all year, with regular offers up to 30% off.'],
    [IC.smile, 'Customer satisfaction', 'Friendly support and an easy 7-day return policy.']
  ].map(([i, t, d]) => `<div class="why">${i}<h3>${t}</h3><p>${d}</p></div>`).join('');
}
if (PAGE === 'shop') initShop();

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .08 }) : null;
$$('.reveal').forEach((s) => (io ? io.observe(s) : s.classList.add('in')));

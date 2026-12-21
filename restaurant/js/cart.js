/* SAVORA — demo cart, wishlist and coupon state (localStorage) */
(function () {
  'use strict';

  const S = (window.Savora = window.Savora || {});
  const U = S.utils;
  const CART_KEY = 'savora_cart_v1';
  const COUPON_KEY = 'savora_coupon_v1';
  const WISHLIST_KEY = 'savora_wishlist_v1';
  const MAX_QTY = 20;
  const DELIVERY_FEE = 49;
  const FREE_DELIVERY_ABOVE = 999;
  const TAX_RATE = 0.05;

  let cart = loadCart();
  let wishlist = loadWishlist();
  let couponCode = U.storage.get(COUPON_KEY, null);
  let lastFocused = null;
  let uiReady = false;

  function loadCart() {
    const raw = U.storage.get(CART_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(function (line) { return line && U.getMenuItem(line.id); })
      .map(function (line) {
        return { id: line.id, qty: Math.max(1, Math.min(MAX_QTY, parseInt(line.qty, 10) || 1)) };
      });
  }

  function loadWishlist() {
    const raw = U.storage.get(WISHLIST_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (id) { return Boolean(U.getMenuItem(id)); });
  }

  function persistCart() {
    U.storage.set(CART_KEY, cart);
  }

  function emit(name) {
    document.dispatchEvent(new CustomEvent(name, { detail: { totals: getTotals() } }));
  }

  function clampQty(qty) {
    qty = parseInt(qty, 10);
    if (isNaN(qty)) return 1;
    return Math.max(1, Math.min(MAX_QTY, qty));
  }

  /* ---------------- Cart API ---------------- */
  function getCart() {
    return cart.map(function (line) { return { id: line.id, qty: line.qty }; });
  }

  function getCount() {
    return cart.reduce(function (sum, line) { return sum + line.qty; }, 0);
  }

  function getQty(id) {
    const line = cart.find(function (entry) { return entry.id === id; });
    return line ? line.qty : 0;
  }

  function add(id, qty) {
    const item = U.getMenuItem(id);
    if (!item) return null;
    const line = cart.find(function (entry) { return entry.id === id; });
    if (line) {
      line.qty = Math.min(MAX_QTY, line.qty + clampQty(qty || 1));
    } else {
      cart.push({ id: id, qty: clampQty(qty || 1) });
    }
    persistCart();
    emit('savora:cartchange');
    return item;
  }

  function setQty(id, qty) {
    const line = cart.find(function (entry) { return entry.id === id; });
    if (!line) return;
    line.qty = clampQty(qty);
    persistCart();
    emit('savora:cartchange');
  }

  function increment(id) {
    const line = cart.find(function (entry) { return entry.id === id; });
    if (!line) return false;
    if (line.qty >= MAX_QTY) return false;
    line.qty += 1;
    persistCart();
    emit('savora:cartchange');
    return true;
  }

  function decrement(id) {
    const line = cart.find(function (entry) { return entry.id === id; });
    if (!line) return { removed: false, qty: 0 };
    if (line.qty <= 1) {
      cart = cart.filter(function (entry) { return entry.id !== id; });
      persistCart();
      emit('savora:cartchange');
      return { removed: true, qty: 0 };
    }
    line.qty -= 1;
    persistCart();
    emit('savora:cartchange');
    return { removed: false, qty: line.qty };
  }

  function remove(id) {
    const before = cart.length;
    cart = cart.filter(function (entry) { return entry.id !== id; });
    if (cart.length !== before) {
      persistCart();
      emit('savora:cartchange');
      return true;
    }
    return false;
  }

  function clear() {
    cart = [];
    couponCode = null;
    U.storage.remove(COUPON_KEY);
    persistCart();
    emit('savora:cartchange');
  }

  /* ---------------- Wishlist API ---------------- */
  function getWishlist() {
    return wishlist.slice();
  }

  function isWishlisted(id) {
    return wishlist.indexOf(id) !== -1;
  }

  function toggleWishlist(id) {
    if (!U.getMenuItem(id)) return false;
    let added;
    if (isWishlisted(id)) {
      wishlist = wishlist.filter(function (entry) { return entry !== id; });
      added = false;
    } else {
      wishlist.push(id);
      added = true;
    }
    U.storage.set(WISHLIST_KEY, wishlist);
    document.dispatchEvent(new CustomEvent('savora:wishlistchange', { detail: { id: id, added: added } }));
    return added;
  }

  /* ---------------- Coupon & totals ---------------- */
  function getCoupon() {
    const coupons = (window.SAVORA_DATA && window.SAVORA_DATA.COUPONS) || {};
    return couponCode && coupons[couponCode] ? coupons[couponCode] : null;
  }

  function applyCoupon(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const coupons = (window.SAVORA_DATA && window.SAVORA_DATA.COUPONS) || {};
    if (!code) return { ok: false, message: 'Enter a coupon code first.' };
    if (!coupons[code]) return { ok: false, message: 'That coupon code is not valid. Try SAVORA10.' };
    const subtotal = getTotals(null).subtotal;
    if (subtotal <= 0) return { ok: false, message: 'Add a dish to your cart before applying a coupon.' };
    const coupon = coupons[code];
    if (subtotal < coupon.minOrder) {
      return { ok: false, message: 'Add ' + U.formatINR(coupon.minOrder - subtotal) + ' more to use ' + code + '.' };
    }
    couponCode = code;
    U.storage.set(COUPON_KEY, code);
    emit('savora:cartchange');
    return { ok: true, message: code + ' applied. ' + coupon.label + '.', coupon: coupon };
  }

  function removeCoupon() {
    couponCode = null;
    U.storage.remove(COUPON_KEY);
    emit('savora:cartchange');
  }

  function getTotals(codeOverride) {
    const coupons = (window.SAVORA_DATA && window.SAVORA_DATA.COUPONS) || {};
    const lines = [];
    let subtotal = 0;

    cart.forEach(function (line) {
      const item = U.getMenuItem(line.id);
      if (!item) return;
      const lineTotal = item.price * line.qty;
      subtotal += lineTotal;
      lines.push({ id: item.id, item: item, qty: line.qty, lineTotal: lineTotal });
    });

    const activeCode = codeOverride === undefined ? couponCode : codeOverride;
    const coupon = activeCode && coupons[activeCode] ? coupons[activeCode] : null;
    const couponEligible = Boolean(coupon && subtotal >= coupon.minOrder);
    let discount = 0;

    if (couponEligible) {
      if (coupon.type === 'percent') {
        discount = Math.round((subtotal * coupon.value) / 100);
        if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
      } else if (coupon.type === 'flat') {
        discount = Math.min(coupon.value, subtotal);
      }
    }

    const discounted = Math.max(0, subtotal - discount);
    const hasItems = subtotal > 0;
    const deliveryFree = hasItems && (
      (couponEligible && coupon.type === 'delivery') || discounted >= FREE_DELIVERY_ABOVE
    );
    const delivery = hasItems && !deliveryFree ? DELIVERY_FEE : 0;
    const tax = Math.round(discounted * TAX_RATE);
    const total = discounted + tax + delivery;

    return {
      lines: lines,
      count: lines.reduce(function (sum, line) { return sum + line.qty; }, 0),
      subtotal: subtotal,
      discount: discount,
      discounted: discounted,
      tax: tax,
      taxRate: TAX_RATE,
      delivery: delivery,
      deliveryFee: DELIVERY_FEE,
      deliveryFree: deliveryFree,
      freeDeliveryAbove: FREE_DELIVERY_ABOVE,
      total: total,
      coupon: coupon,
      couponEligible: couponEligible,
      couponRemaining: coupon && !couponEligible ? coupon.minOrder - subtotal : 0,
      amountToFreeDelivery: hasItems && !deliveryFree ? Math.max(0, FREE_DELIVERY_ABOVE - discounted) : 0
    };
  }

  /* ---------------- Drawer UI ---------------- */
  function lineHTML(line) {
    const item = line.item;
    return (
      '<div class="cart-line">' +
        '<a class="cart-line__media" href="item-details.html?id=' + item.id + '"><img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + '" width="80" height="80" loading="lazy"></a>' +
        '<div class="cart-line__info">' +
          '<a class="cart-line__name" href="item-details.html?id=' + item.id + '">' + U.escapeHTML(item.name) + '</a>' +
          '<span class="cart-line__unit">' + U.formatINR(item.price) + ' each</span>' +
          '<div class="qty qty--small">' +
            '<button type="button" data-cart-dec="' + item.id + '" aria-label="Decrease quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('minus') + '</button>' +
            '<span aria-label="Quantity">' + line.qty + '</span>' +
            '<button type="button" data-cart-inc="' + item.id + '" aria-label="Increase quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('plus') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-line__side">' +
          '<span class="cart-line__total">' + U.formatINR(line.lineTotal) + '</span>' +
          '<button type="button" class="text-btn text-btn--danger" data-cart-remove="' + item.id + '">Remove</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCartDrawer() {
    const body = U.qs('#cart-drawer-body');
    const foot = U.qs('#cart-drawer-foot');
    if (!body || !foot) return;
    const totals = getTotals();

    if (!totals.lines.length) {
      body.innerHTML =
        '<div class="drawer-empty">' +
          '<span class="drawer-empty__icon">' + U.icon('cart') + '</span>' +
          '<h3>Your table is waiting</h3>' +
          '<p>Your cart is empty. Add a signature dish and we will keep it here for you.</p>' +
          '<a href="menu.html" class="btn btn--primary" data-close-drawers>Explore the Menu ' + U.icon('arrow-right') + '</a>' +
        '</div>';
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = totals.lines.map(lineHTML).join('');
    foot.innerHTML =
      '<div class="summary-row"><span>Subtotal</span><span>' + U.formatINR(totals.subtotal) + '</span></div>' +
      (totals.discount ? '<div class="summary-row summary-row--discount"><span>Coupon ' + U.escapeHTML(totals.coupon.code) + '</span><span>− ' + U.formatINR(totals.discount) + '</span></div>' : '') +
      (totals.coupon && !totals.couponEligible ? '<p class="summary-note">' + U.escapeHTML(totals.coupon.code) + ' needs ' + U.formatINR(totals.couponRemaining) + ' more.</p>' : '') +
      '<div class="summary-row"><span>GST (5%)</span><span>' + U.formatINR(totals.tax) + '</span></div>' +
      '<div class="summary-row"><span>Delivery</span><span>' + (totals.deliveryFree ? '<span class="free-tag">Free</span>' : U.formatINR(totals.delivery)) + '</span></div>' +
      '<div class="summary-row summary-row--total"><span>Total</span><span>' + U.formatINR(totals.total) + '</span></div>' +
      '<a href="order.html" class="btn btn--primary btn--block">View Cart & Checkout ' + U.icon('arrow-right') + '</a>' +
      '<p class="summary-note">Demo store — no real payment is taken.</p>';
  }

  function renderWishlistDrawer() {
    const body = U.qs('#wishlist-drawer-body');
    if (!body) return;
    const items = wishlist.map(U.getMenuItem).filter(Boolean).reverse();
    if (!items.length) {
      body.innerHTML =
        '<div class="drawer-empty">' +
          '<span class="drawer-empty__icon">' + U.icon('heart') + '</span>' +
          '<h3>Nothing saved yet</h3>' +
          '<p>Tap the heart on a dish to keep it here for your next visit.</p>' +
          '<a href="menu.html" class="btn btn--primary" data-close-drawers>Discover Dishes ' + U.icon('arrow-right') + '</a>' +
        '</div>';
      return;
    }
    body.innerHTML = items.map(function (item) {
      return (
        '<div class="cart-line">' +
          '<a class="cart-line__media" href="item-details.html?id=' + item.id + '"><img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + '" width="80" height="80" loading="lazy"></a>' +
          '<div class="cart-line__info">' +
            '<a class="cart-line__name" href="item-details.html?id=' + item.id + '">' + U.escapeHTML(item.name) + '</a>' +
            '<span class="cart-line__unit">' + U.formatINR(item.price) + '</span>' +
            '<div class="cart-line__actions">' +
              '<button type="button" class="text-btn text-btn--accent" data-wishlist-add="' + item.id + '">' + U.icon('plus') + ' Add to cart</button>' +
              '<button type="button" class="text-btn text-btn--danger" data-wishlist-remove="' + item.id + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function syncIndicators() {
    const cartCount = getCount();
    U.qsa('[data-cart-count]').forEach(function (el) {
      el.textContent = cartCount;
      el.hidden = cartCount === 0;
    });
    const wishCount = wishlist.length;
    U.qsa('[data-wishlist-count]').forEach(function (el) {
      el.textContent = wishCount;
      el.hidden = wishCount === 0;
    });
    U.qsa('[data-wishlist-toggle]').forEach(function (btn) {
      const active = isWishlisted(btn.getAttribute('data-wishlist-toggle'));
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      const label = btn.getAttribute('data-wishlist-label');
      if (label) btn.setAttribute('aria-label', (active ? 'Remove ' : 'Save ') + label + (active ? ' from' : ' to') + ' wishlist');
    });
  }

  function openDrawer(name) {
    if (!uiReady) return;
    lastFocused = document.activeElement;
    U.qsa('.drawer').forEach(function (drawer) {
      drawer.classList.toggle('is-open', drawer.id === name + '-drawer');
      drawer.setAttribute('aria-hidden', drawer.id === name + '-drawer' ? 'false' : 'true');
    });
    const overlay = U.qs('#drawer-overlay');
    if (overlay) overlay.classList.add('is-open');
    document.body.classList.add('no-scroll');
    const active = U.qs('#' + name + '-drawer');
    const closeBtn = active && active.querySelector('[data-close-drawers]');
    if (closeBtn) window.setTimeout(function () { closeBtn.focus(); }, 120);
  }

  function closeDrawers() {
    let wasOpen = false;
    U.qsa('.drawer').forEach(function (drawer) {
      if (drawer.classList.contains('is-open')) wasOpen = true;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    });
    const overlay = U.qs('#drawer-overlay');
    if (overlay) overlay.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    if (wasOpen && lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function injectDrawers() {
    if (U.qs('#cart-drawer')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<div class="drawer-overlay" id="drawer-overlay" data-close-drawers></div>' +
      '<aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" aria-hidden="true">' +
        '<div class="drawer__head">' +
          '<div><span class="kicker">Your Selection</span><h2 id="cart-drawer-title">Your Cart</h2></div>' +
          '<button type="button" class="icon-btn icon-btn--plain" data-close-drawers aria-label="Close cart">' + U.icon('close') + '</button>' +
        '</div>' +
        '<div class="drawer__body" id="cart-drawer-body"></div>' +
        '<div class="drawer__foot" id="cart-drawer-foot"></div>' +
      '</aside>' +
      '<aside class="drawer" id="wishlist-drawer" role="dialog" aria-modal="true" aria-labelledby="wishlist-drawer-title" aria-hidden="true">' +
        '<div class="drawer__head">' +
          '<div><span class="kicker">Saved for Later</span><h2 id="wishlist-drawer-title">Your Wishlist</h2></div>' +
          '<button type="button" class="icon-btn icon-btn--plain" data-close-drawers aria-label="Close wishlist">' + U.icon('close') + '</button>' +
        '</div>' +
        '<div class="drawer__body" id="wishlist-drawer-body"></div>' +
      '</aside>';
    while (wrapper.firstChild) document.body.appendChild(wrapper.firstChild);
  }

  function initUI() {
    if (uiReady) return;
    injectDrawers();
    uiReady = true;
    renderCartDrawer();
    renderWishlistDrawer();
    syncIndicators();

    document.addEventListener('click', function (event) {
      const target = event.target.closest('button, a');
      if (!target) return;

      if (target.hasAttribute('data-cart-open')) {
        event.preventDefault();
        openDrawer('cart');
        return;
      }
      if (target.hasAttribute('data-wishlist-open')) {
        event.preventDefault();
        openDrawer('wishlist');
        return;
      }
      if (target.hasAttribute('data-close-drawers')) {
        if (target.closest('.drawer') || target.id === 'drawer-overlay') {
          event.preventDefault();
          closeDrawers();
        }
        return;
      }
      const addId = target.getAttribute('data-add-to-cart');
      if (addId) {
        event.preventDefault();
        const qty = parseInt(target.getAttribute('data-qty'), 10) || 1;
        const item = add(addId, qty);
        if (item) U.toast(item.name + ' added to your cart.');
        return;
      }
      const toggleId = target.getAttribute('data-wishlist-toggle');
      if (toggleId) {
        event.preventDefault();
        const item = U.getMenuItem(toggleId);
        const added = toggleWishlist(toggleId);
        if (item) U.toast(added ? item.name + ' saved to your wishlist.' : item.name + ' removed from your wishlist.');
        return;
      }
      const incId = target.getAttribute('data-cart-inc');
      if (incId) {
        if (!increment(incId)) U.toast('You can add up to 20 of one dish. Change the quantity from the order page.', 'error');
        return;
      }
      const decId = target.getAttribute('data-cart-dec');
      if (decId) {
        const result = decrement(decId);
        if (result.removed) {
          const item = U.getMenuItem(decId);
          U.toast((item ? item.name : 'Dish') + ' removed from your cart.');
        }
        return;
      }
      const removeId = target.getAttribute('data-cart-remove');
      if (removeId) {
        if (remove(removeId)) {
          const item = U.getMenuItem(removeId);
          U.toast((item ? item.name : 'Dish') + ' removed from your cart.');
        }
        return;
      }
      const wishRemoveId = target.getAttribute('data-wishlist-remove');
      if (wishRemoveId) {
        const item = U.getMenuItem(wishRemoveId);
        toggleWishlist(wishRemoveId);
        if (item) U.toast(item.name + ' removed from your wishlist.');
        return;
      }
      const wishAddId = target.getAttribute('data-wishlist-add');
      if (wishAddId) {
        const item = add(wishAddId, 1);
        if (item) U.toast(item.name + ' added to your cart.');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeDrawers();
    });

    document.addEventListener('savora:cartchange', function () {
      renderCartDrawer();
      syncIndicators();
    });

    document.addEventListener('savora:wishlistchange', function () {
      renderWishlistDrawer();
      syncIndicators();
    });

    window.addEventListener('storage', function (event) {
      if ([CART_KEY, COUPON_KEY, WISHLIST_KEY].indexOf(event.key) === -1) return;
      cart = loadCart();
      wishlist = loadWishlist();
      couponCode = U.storage.get(COUPON_KEY, null);
      renderCartDrawer();
      renderWishlistDrawer();
      syncIndicators();
      emit('savora:cartchange');
    });
  }

  S.cart = {
    initUI: initUI,
    getCart: getCart,
    getCount: getCount,
    getQty: getQty,
    add: add,
    setQty: setQty,
    increment: increment,
    decrement: decrement,
    remove: remove,
    clear: clear,
    getWishlist: getWishlist,
    isWishlisted: isWishlisted,
    toggleWishlist: toggleWishlist,
    applyCoupon: applyCoupon,
    removeCoupon: removeCoupon,
    getCoupon: getCoupon,
    getTotals: getTotals,
    openDrawer: openDrawer,
    closeDrawers: closeDrawers,
    MAX_QTY: MAX_QTY
  };
})();

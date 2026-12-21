/* SAVORA — online ordering page (demo only, localStorage-backed) */
(function () {
  'use strict';

  const S = window.Savora;
  const U = S.utils;
  const D = window.SAVORA_DATA;
  const PREFS_KEY = 'savora_order_prefs_v1';
  const ORDERS_KEY = 'savora_orders_v1';

  function initOrderPage() {
    const grid = U.qs('#order-grid');
    if (!grid) return;

    const catWrap = U.qs('#order-categories');
    const searchInput = U.qs('#order-search');
    const searchClear = U.qs('#order-search-clear');
    const countEl = U.qs('#order-count');
    const emptyEl = U.qs('#order-empty');
    const cartEl = U.qs('#order-cart');
    const mobileBar = U.qs('#order-mobile-bar');
    const modal = U.qs('#order-modal');
    const modalSummary = U.qs('#order-modal-summary');
    const confirmBtn = U.qs('#order-confirm');

    const saved = U.storage.get(PREFS_KEY, {}) || {};
    const state = {
      category: D.CATEGORIES.some(function (c) { return c.id === saved.category; }) ? saved.category : 'all',
      search: ''
    };
    const urlCategory = U.getParam('category');
    if (urlCategory && D.CATEGORIES.some(function (c) { return c.id === urlCategory; })) state.category = urlCategory;

    let couponMessage = null;
    let lastOrder = null;
    let pendingOrder = null;
    let modalLastFocus = null;

    /* ---------------- Menu grid ---------------- */
    function renderCategories() {
      const allActive = state.category === 'all';
      catWrap.innerHTML =
        '<button type="button" class="order-cat' + (allActive ? ' is-active' : '') + '" data-order-category="all" aria-pressed="' + allActive + '"><span>All Dishes</span><em>' + D.MENU.length + '</em></button>' +
        D.CATEGORIES.map(function (category) {
          const count = D.MENU.filter(function (item) { return item.category === category.id; }).length;
          const active = state.category === category.id;
          return '<button type="button" class="order-cat' + (active ? ' is-active' : '') + '" data-order-category="' + category.id + '" aria-pressed="' + active + '"><span>' + U.escapeHTML(category.name) + '</span><em>' + count + '</em></button>';
        }).join('');
    }

    function getFiltered() {
      const query = state.search.trim().toLowerCase();
      return D.MENU.filter(function (item) {
        if (state.category !== 'all' && item.category !== state.category) return false;
        if (!query) return true;
        const haystack = [item.name, item.desc, U.getCategoryName(item.category), item.ingredients.join(' ')].join(' ').toLowerCase();
        return query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
      });
    }

    function controlHTML(id) {
      const qty = S.cart.getQty(id);
      const item = U.getMenuItem(id);
      if (!qty) {
        return '<button type="button" class="btn btn--small btn--outline" data-order-add="' + id + '" aria-label="Add ' + U.escapeHTML(item.name) + ' to cart">' + U.icon('plus') + '<span>Add</span></button>';
      }
      return (
        '<div class="qty qty--small" role="group" aria-label="Quantity for ' + U.escapeHTML(item.name) + '">' +
          '<button type="button" data-order-dec="' + id + '" aria-label="Decrease quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('minus') + '</button>' +
          '<span>' + qty + '</span>' +
          '<button type="button" data-order-inc="' + id + '" aria-label="Increase quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('plus') + '</button>' +
        '</div>'
      );
    }

    function orderCardHTML(item, index) {
      const href = 'item-details.html?id=' + encodeURIComponent(item.id);
      return (
        '<article class="order-card reveal" style="--delay:' + Math.min(index, 7) * 0.04 + 's">' +
          '<div class="order-card__media">' +
            '<a href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + '" loading="lazy" width="800" height="600"></a>' +
            '<div class="dish-card__badges">' + U.badges(item.badges) + '</div>' +
          '</div>' +
          '<div class="order-card__body">' +
            '<div class="order-card__meta"><span>' + U.escapeHTML(U.getCategoryName(item.category)) + '</span>' + U.dietLabel(item.diet) + '</div>' +
            '<h3><a href="' + href + '">' + U.escapeHTML(item.name) + '</a></h3>' +
            '<p class="order-card__desc">' + U.escapeHTML(item.desc) + '</p>' +
            '<div class="order-card__foot">' +
              '<span class="order-card__price">' + U.formatINR(item.price) + '</span>' +
              '<div class="order-card__control" data-order-control="' + item.id + '">' + controlHTML(item.id) + '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    function renderGrid() {
      const items = getFiltered();
      const hasFilters = state.category !== 'all' || state.search.trim() !== '';
      grid.innerHTML = items.map(orderCardHTML).join('');
      grid.hidden = items.length === 0;
      if (emptyEl) emptyEl.hidden = items.length !== 0;
      if (countEl) countEl.textContent = 'Showing ' + items.length + ' of ' + D.MENU.length + ' dishes' + (state.category !== 'all' ? ' in ' + U.getCategoryName(state.category) : '');
      if (searchClear) searchClear.hidden = state.search.trim() === '';
      S.initReveal(grid);
    }

    function syncControls() {
      U.qsa('[data-order-control]').forEach(function (wrap) {
        wrap.innerHTML = controlHTML(wrap.getAttribute('data-order-control'));
      });
    }

    function showSkeleton() {
      grid.setAttribute('aria-busy', 'true');
      let html = '';
      for (let i = 0; i < 6; i += 1) {
        html += '<div class="order-card order-card--skeleton" aria-hidden="true"><div class="skeleton skeleton--order-media"></div><div class="order-card__body"><div class="skeleton skeleton--line skeleton--short"></div><div class="skeleton skeleton--line skeleton--title"></div><div class="skeleton skeleton--line"></div><div class="skeleton skeleton--line skeleton--medium"></div></div></div>';
      }
      grid.innerHTML = html;
    }

    /* ---------------- Cart panel ---------------- */
    function cartLineHTML(line) {
      const item = line.item;
      return (
        '<div class="order-line">' +
          '<a class="order-line__media" href="item-details.html?id=' + item.id + '"><img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + '" width="80" height="80" loading="lazy"></a>' +
          '<div class="order-line__info">' +
            '<div class="order-line__top"><a href="item-details.html?id=' + item.id + '">' + U.escapeHTML(item.name) + '</a><span>' + U.formatINR(line.lineTotal) + '</span></div>' +
            '<div class="order-line__meta">' + U.dietMark(item.diet) + '<span>' + U.formatINR(item.price) + ' each</span></div>' +
            '<div class="order-line__controls">' +
              '<div class="qty qty--small" role="group" aria-label="Quantity for ' + U.escapeHTML(item.name) + '">' +
                '<button type="button" data-order-dec="' + item.id + '" aria-label="Decrease quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('minus') + '</button>' +
                '<span>' + line.qty + '</span>' +
                '<button type="button" data-order-inc="' + item.id + '" aria-label="Increase quantity of ' + U.escapeHTML(item.name) + '">' + U.icon('plus') + '</button>' +
              '</div>' +
              '<button type="button" class="text-btn text-btn--danger" data-order-remove="' + item.id + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function couponHTML(totals) {
      const coupon = totals.coupon;
      let html = '';

      if (coupon && totals.couponEligible) {
        html +=
          '<div class="coupon-applied">' +
            '<span class="coupon-applied__icon">' + U.icon('tag') + '</span>' +
            '<div class="coupon-applied__text"><span>Coupon applied</span><strong>' + U.escapeHTML(coupon.code) + '</strong><small>' + U.escapeHTML(coupon.label) + '</small></div>' +
            '<button type="button" class="text-btn text-btn--danger" data-order-remove-coupon>Remove</button>' +
          '</div>';
      } else if (coupon) {
        html +=
          '<div class="coupon-applied coupon-applied--pending">' +
            '<span class="coupon-applied__icon">' + U.icon('tag') + '</span>' +
            '<div class="coupon-applied__text"><span>Coupon saved</span><strong>' + U.escapeHTML(coupon.code) + '</strong><small>Add ' + U.formatINR(totals.couponRemaining) + ' more to unlock this offer.</small></div>' +
            '<button type="button" class="text-btn text-btn--danger" data-order-remove-coupon>Remove</button>' +
          '</div>';
      } else {
        html +=
          '<form class="coupon-form" id="coupon-form" novalidate>' +
            '<label class="sr-only" for="coupon-input">Coupon code</label>' +
            '<input type="text" id="coupon-input" name="coupon" placeholder="Enter coupon code" autocomplete="off" spellcheck="false" maxlength="20" aria-describedby="coupon-message">' +
            '<button type="submit" class="btn btn--small btn--primary">Apply</button>' +
          '</form>';
      }

      html += '<p class="coupon-message' + (couponMessage ? ' is-' + couponMessage.type : '') + '" id="coupon-message" role="status" aria-live="polite">' + (couponMessage ? U.escapeHTML(couponMessage.text) : '') + '</p>';

      if (!coupon) {
        html += '<div class="offer-list"><p class="offer-list__title">Demo coupon codes — tap to apply</p>' +
          Object.keys(D.COUPONS).map(function (code) {
            const c = D.COUPONS[code];
            const locked = totals.subtotal < c.minOrder;
            return '<button type="button" class="offer' + (locked ? ' is-locked' : '') + '" data-order-coupon="' + code + '"><span class="offer__code">' + code + '</span><span class="offer__text">' + U.escapeHTML(c.label) + '</span><span class="offer__cta">' + (locked ? 'Add ' + U.formatINR(c.minOrder - totals.subtotal) + ' more' : 'Apply') + '</span></button>';
          }).join('') +
        '</div>';
      }
      return html;
    }

    function summaryHTML(totals) {
      const progress = totals.deliveryFree ? 100 : Math.min(100, Math.round((totals.discounted / totals.freeDeliveryAbove) * 100));
      const deliveryText = totals.deliveryFree
        ? 'Free delivery unlocked' + (totals.coupon && totals.coupon.type === 'delivery' ? ' with ' + U.escapeHTML(totals.coupon.code) + '.' : '.')
        : 'Add ' + U.formatINR(totals.amountToFreeDelivery) + ' more for free delivery.';
      return (
        '<div class="delivery-meter">' +
          '<div class="delivery-meter__bar" role="progressbar" aria-label="Progress to free delivery" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><span style="width:' + progress + '%"></span></div>' +
          '<p>' + deliveryText + '</p>' +
        '</div>' +
        '<div class="order-summary">' +
          '<div class="summary-row"><span>Subtotal</span><span>' + U.formatINR(totals.subtotal) + '</span></div>' +
          (totals.discount ? '<div class="summary-row summary-row--discount"><span>Coupon discount</span><span>− ' + U.formatINR(totals.discount) + '</span></div>' : '') +
          '<div class="summary-row"><span>GST (5%)</span><span>' + U.formatINR(totals.tax) + '</span></div>' +
          '<div class="summary-row"><span>Delivery charge</span><span>' + (totals.deliveryFree ? '<span class="free-tag">Free</span>' : U.formatINR(totals.delivery)) + '</span></div>' +
          '<div class="summary-row summary-row--total"><span>Grand total</span><span>' + U.formatINR(totals.total) + '</span></div>' +
        '</div>'
      );
    }

    function successHTML(order) {
      return (
        '<div class="order-success">' +
          '<span class="order-success__icon">' + U.icon('check') + '</span>' +
          '<span class="kicker">Demo Order Saved</span>' +
          '<h2>Thank you, your demo order is in.</h2>' +
          '<p class="order-success__ref">Reference <strong>' + U.escapeHTML(order.id) + '</strong></p>' +
          '<p class="order-success__note">This is a demonstration only. No order was sent to the kitchen, no payment was taken, and no delivery will happen.</p>' +
          '<ul class="order-success__items">' +
            order.lines.map(function (line) { return '<li><span>' + line.qty + ' × ' + U.escapeHTML(line.name) + '</span><span>' + U.formatINR(line.lineTotal) + '</span></li>'; }).join('') +
          '</ul>' +
          '<div class="summary-row summary-row--total"><span>Demo total</span><span>' + U.formatINR(order.total) + '</span></div>' +
          '<button type="button" class="btn btn--primary btn--block" data-order-new>Start a New Demo Order</button>' +
          '<a href="menu.html" class="btn btn--outline btn--block">Back to the Menu</a>' +
        '</div>'
      );
    }

    function updateMobileBar() {
      if (!mobileBar) return;
      const totals = S.cart.getTotals();
      const show = totals.count > 0 && !lastOrder;
      mobileBar.hidden = !show;
      if (show) {
        mobileBar.innerHTML =
          '<div class="order-mobile-bar__info"><span>' + totals.count + (totals.count === 1 ? ' item' : ' items') + '</span><strong>' + U.formatINR(totals.total) + '</strong></div>' +
          '<button type="button" class="btn btn--primary btn--small" data-order-view-cart>View Cart ' + U.icon('arrow-right') + '</button>';
      }
    }

    function renderCart() {
      const totals = S.cart.getTotals();
      let html = '';

      if (lastOrder) {
        cartEl.innerHTML = successHTML(lastOrder);
        updateMobileBar();
        return;
      }

      html +=
        '<div class="order-cart__head">' +
          '<div><span class="kicker">Your Order</span><h2>Your Cart</h2></div>' +
          '<span class="order-cart__count">' + totals.count + (totals.count === 1 ? ' item' : ' items') + '</span>' +
        '</div>';

      if (!totals.lines.length) {
        html +=
          '<div class="empty-cart" id="empty-cart">' +
            '<span class="empty-cart__icon">' + U.icon('cart') + '</span>' +
            '<h3>Your cart is empty</h3>' +
            '<p>Start with a SAVORA signature — your selections stay saved in this browser, even after a refresh.</p>' +
            '<button type="button" class="btn btn--primary" data-order-empty-browse>Browse the Menu ' + U.icon('arrow-right') + '</button>' +
          '</div>';
      } else {
        html +=
          '<div class="order-cart__lines">' + totals.lines.map(cartLineHTML).join('') + '</div>' +
          '<div class="order-cart__calc">' +
            couponHTML(totals) +
            summaryHTML(totals) +
            '<button type="button" class="btn btn--primary btn--block btn--place" data-order-place>Place Demo Order ' + U.icon('arrow-right') + '</button>' +
            '<p class="summary-note">Demo checkout only. No real order is placed and no payment is collected. Prices in Indian Rupees, inclusive of GST at 5%.</p>' +
          '</div>';
      }

      cartEl.innerHTML = html;
      updateMobileBar();
    }

    function updateCouponMessage() {
      const el = U.qs('#coupon-message');
      if (!el) return;
      el.textContent = couponMessage ? couponMessage.text : '';
      el.className = 'coupon-message' + (couponMessage ? ' is-' + couponMessage.type : '');
    }

    function applyCouponCode(code) {
      const input = U.qs('#coupon-input');
      if (input) input.value = code;
      const result = S.cart.applyCoupon(code);
      couponMessage = { type: result.ok ? 'success' : 'error', text: result.message };
      updateCouponMessage();
      if (result.ok) {
        U.toast(result.message);
      } else {
        U.toast(result.message, 'error');
        if (input) input.focus();
      }
    }

    function resetBrowse() {
      state.category = 'all';
      state.search = '';
      if (searchInput) searchInput.value = '';
      U.storage.set(PREFS_KEY, { category: state.category });
      renderCategories();
      renderGrid();
      const top = U.qs('#order-browse');
      if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ---------------- Demo order modal ---------------- */
    function openModal() {
      const totals = S.cart.getTotals();
      if (!totals.lines.length) {
        U.toast('Your cart is empty. Add a dish first.', 'error');
        return;
      }
      pendingOrder = totals;
      modalLastFocus = document.activeElement;
      modalSummary.innerHTML =
        '<ul class="modal-lines">' +
          totals.lines.map(function (line) { return '<li><span>' + line.qty + ' × ' + U.escapeHTML(line.item.name) + '</span><span>' + U.formatINR(line.lineTotal) + '</span></li>'; }).join('') +
        '</ul>' +
        '<div class="summary-row"><span>Subtotal</span><span>' + U.formatINR(totals.subtotal) + '</span></div>' +
        (totals.discount ? '<div class="summary-row summary-row--discount"><span>Discount (' + U.escapeHTML(totals.coupon.code) + ')</span><span>− ' + U.formatINR(totals.discount) + '</span></div>' : '') +
        '<div class="summary-row"><span>GST (5%)</span><span>' + U.formatINR(totals.tax) + '</span></div>' +
        '<div class="summary-row"><span>Delivery</span><span>' + (totals.deliveryFree ? 'Free' : U.formatINR(totals.delivery)) + '</span></div>' +
        '<div class="summary-row summary-row--total"><span>Grand total</span><span>' + U.formatINR(totals.total) + '</span></div>';
      modal.hidden = false;
      document.body.classList.add('no-scroll');
      window.setTimeout(function () {
        modal.classList.add('is-open');
        if (confirmBtn) confirmBtn.focus();
      }, 20);
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.classList.remove('is-open');
      window.setTimeout(function () {
        modal.hidden = true;
        pendingOrder = null;
        document.body.classList.remove('no-scroll');
        if (modalLastFocus && typeof modalLastFocus.focus === 'function') modalLastFocus.focus();
      }, 180);
    }

    function confirmOrder() {
      if (!pendingOrder) return;
      const now = new Date();
      const order = {
        id: 'SAV-ORD-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
        createdAt: now.toISOString(),
        lines: pendingOrder.lines.map(function (line) {
          return { id: line.id, name: line.item.name, price: line.item.price, qty: line.qty, lineTotal: line.lineTotal };
        }),
        subtotal: pendingOrder.subtotal,
        discount: pendingOrder.discount,
        coupon: pendingOrder.coupon ? pendingOrder.coupon.code : null,
        tax: pendingOrder.tax,
        delivery: pendingOrder.delivery,
        total: pendingOrder.total,
        status: 'demo-only'
      };
      const orders = U.storage.get(ORDERS_KEY, []);
      if (!Array.isArray(orders)) orders.length = 0;
      orders.unshift(order);
      U.storage.set(ORDERS_KEY, orders.slice(0, 10));
      lastOrder = order;
      closeModal();
      S.cart.clear();
      U.toast('Demo order ' + order.id + ' saved in this browser.');
    }

    /* ---------------- Events ---------------- */
    catWrap.addEventListener('click', function (event) {
      const button = event.target.closest('[data-order-category]');
      if (!button) return;
      state.category = button.getAttribute('data-order-category');
      U.storage.set(PREFS_KEY, { category: state.category });
      renderCategories();
      renderGrid();
    });

    if (searchInput) {
      searchInput.addEventListener('input', U.debounce(function () {
        state.search = searchInput.value;
        renderGrid();
      }, 150));
    }
    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.search = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderGrid();
      });
    }

    grid.addEventListener('click', function (event) {
      const addBtn = event.target.closest('[data-order-add]');
      if (addBtn) {
        const item = S.cart.add(addBtn.getAttribute('data-order-add'), 1);
        if (item) U.toast(item.name + ' added to your cart.');
        return;
      }
      const incBtn = event.target.closest('[data-order-inc]');
      if (incBtn) {
        if (!S.cart.increment(incBtn.getAttribute('data-order-inc'))) U.toast('You can add up to 20 of one dish.', 'error');
        return;
      }
      const decBtn = event.target.closest('[data-order-dec]');
      if (decBtn) {
        const id = decBtn.getAttribute('data-order-dec');
        const result = S.cart.decrement(id);
        if (result.removed) {
          const item = U.getMenuItem(id);
          U.toast((item ? item.name : 'Dish') + ' removed from your cart.');
        }
      }
    });

    if (emptyEl) {
      emptyEl.addEventListener('click', function (event) {
        if (event.target.closest('[data-order-reset]')) resetBrowse();
      });
    }

    cartEl.addEventListener('click', function (event) {
      const target = event.target.closest('button');
      if (!target) return;

      if (target.hasAttribute('data-order-empty-browse')) {
        resetBrowse();
        return;
      }
      if (target.hasAttribute('data-order-new')) {
        lastOrder = null;
        renderCart();
        U.toast('Ready for a fresh demo order.');
        return;
      }
      if (target.hasAttribute('data-order-remove-coupon')) {
        couponMessage = null;
        S.cart.removeCoupon();
        U.toast('Coupon removed.');
        return;
      }
      const offerCode = target.getAttribute('data-order-coupon');
      if (offerCode) {
        applyCouponCode(offerCode);
        return;
      }
      if (target.hasAttribute('data-order-place')) {
        openModal();
        return;
      }
      const incId = target.getAttribute('data-order-inc');
      if (incId) {
        if (!S.cart.increment(incId)) U.toast('You can add up to 20 of one dish.', 'error');
        return;
      }
      const decId = target.getAttribute('data-order-dec');
      if (decId) {
        const result = S.cart.decrement(decId);
        if (result.removed) {
          const item = U.getMenuItem(decId);
          U.toast((item ? item.name : 'Dish') + ' removed from your cart.');
        }
        return;
      }
      const removeId = target.getAttribute('data-order-remove');
      if (removeId) {
        const item = U.getMenuItem(removeId);
        S.cart.remove(removeId);
        U.toast((item ? item.name : 'Dish') + ' removed from your cart.');
      }
    });

    cartEl.addEventListener('submit', function (event) {
      if (event.target && event.target.id === 'coupon-form') {
        event.preventDefault();
        const input = U.qs('#coupon-input');
        applyCouponCode(input ? input.value : '');
      }
    });

    if (mobileBar) {
      mobileBar.addEventListener('click', function (event) {
        if (event.target.closest('[data-order-view-cart]')) {
          cartEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    if (modal) {
      modal.addEventListener('click', function (event) {
        if (event.target.closest('[data-modal-close]')) closeModal();
      });
      if (confirmBtn) confirmBtn.addEventListener('click', confirmOrder);
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !modal.hidden) closeModal();
      });
    }

    document.addEventListener('savora:cartchange', function () {
      couponMessage = null;
      renderCart();
      syncControls();
    });

    /* ---------------- Initial load ---------------- */
    renderCategories();
    renderCart();
    showSkeleton();
    window.setTimeout(function () {
      grid.setAttribute('aria-busy', 'false');
      renderGrid();
      syncControls();
    }, 360);
  }

  document.addEventListener('DOMContentLoaded', initOrderPage);
})();

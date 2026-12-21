/* SAVORA — shared utilities */
(function () {
  'use strict';

  const S = (window.Savora = window.Savora || {});
  const U = (S.utils = {});

  U.qs = function (selector, context) {
    return (context || document).querySelector(selector);
  };

  U.qsa = function (selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  };

  U.formatINR = function (value) {
    return '₹' + Math.round(Number(value) || 0).toLocaleString('en-IN');
  };

  U.escapeHTML = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  U.storage = {
    get: function (key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem(key);
      } catch (error) {
        /* Storage can be blocked in private browsing. The site still works. */
      }
    }
  };

  U.debounce = function (fn, wait) {
    let timer;
    return function () {
      const context = this;
      const args = arguments;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        fn.apply(context, args);
      }, wait || 200);
    };
  };

  U.getParam = function (name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (error) {
      return null;
    }
  };

  U.getMenuItem = function (id) {
    const data = window.SAVORA_DATA;
    if (!data) return null;
    return data.MENU.find(function (item) { return item.id === id; }) || null;
  };

  U.getCategoryName = function (id) {
    const data = window.SAVORA_DATA;
    const category = data && data.CATEGORIES.find(function (c) { return c.id === id; });
    return category ? category.name : id;
  };

  U.icon = function (name, className) {
    return '<svg class="icon ' + (className || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  };

  U.dietMark = function (diet) {
    const isVeg = diet === 'veg';
    const label = isVeg ? 'Vegetarian' : 'Non-vegetarian';
    return '<span class="diet-mark ' + (isVeg ? 'diet-mark--veg' : 'diet-mark--nonveg') + '" role="img" aria-label="' + label + '" title="' + label + '"><span></span></span>';
  };

  U.dietLabel = function (diet) {
    return '<span class="diet-label">' + U.dietMark(diet) + '<span>' + (diet === 'veg' ? 'Veg' : 'Non-veg') + '</span></span>';
  };

  U.badges = function (badges) {
    if (!badges || !badges.length) return '';
    return badges.map(function (badge) {
      const text = badge === 'chef-special' ? "Chef's Special" : badge === 'popular' ? 'Popular' : badge === 'new' ? 'New' : badge;
      return '<span class="badge badge--' + badge + '">' + U.escapeHTML(text) + '</span>';
    }).join('');
  };

  U.whatsappUrl = function (message) {
    const number = (window.SAVORA_DATA && window.SAVORA_DATA.RESTAURANT.whatsapp) || '919876543210';
    const text = message || 'Hello SAVORA, I would like to know more about dining and reservations. (Demo enquiry)';
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
  };

  U.formatDate = function (isoDate) {
    if (!isoDate) return '';
    const parts = String(isoDate).split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  };

  U.todayISO = function () {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
  };

  U.isValidEmail = function (value) {
    return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(String(value || '').trim());
  };

  U.isValidIndianPhone = function (value) {
    const cleaned = String(value || '').replace(/[\s\-()]/g, '');
    return /^(\+91)?[6-9]\d{9}$/.test(cleaned);
  };

  U.toast = function (message, type) {
    let region = U.qs('#toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    const iconName = type === 'error' ? 'close' : 'check';
    toast.innerHTML = U.icon(iconName) + '<span>' + U.escapeHTML(message) + '</span>';
    region.appendChild(toast);
    window.setTimeout(function () {
      toast.classList.add('is-leaving');
      window.setTimeout(function () { toast.remove(); }, 350);
    }, 3200);
  };

  U.stars = function (rating) {
    let html = '<span class="stars" aria-label="' + rating + ' out of 5 stars">';
    for (let i = 1; i <= 5; i += 1) {
      html += '<span class="' + (i <= rating ? 'is-filled' : '') + '">' + U.icon('star') + '</span>';
    }
    return html + '</span>';
  };

  U.imageFallback = function (img) {
    img.classList.add('img-fallback');
    img.removeAttribute('src');
  };

  /* Menu card markup shared by the home page, menu page and related dishes. */
  U.dishCard = function (item, options) {
    const opts = options || {};
    const wishlist = S.cart ? S.cart.isWishlisted(item.id) : false;
    const href = 'item-details.html?id=' + encodeURIComponent(item.id);
    return (
      '<article class="dish-card reveal" data-category="' + item.category + '"' + (opts.style ? ' style="' + opts.style + '"' : '') + '>' +
        '<div class="dish-card__media">' +
          '<a href="' + href + '" class="dish-card__image-link" aria-label="View ' + U.escapeHTML(item.name) + '">' +
            '<img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + '" loading="lazy" width="1200" height="900">' +
          '</a>' +
          '<div class="dish-card__badges">' + U.badges(item.badges) + '</div>' +
          '<button type="button" class="icon-btn wishlist-btn' + (wishlist ? ' is-active' : '') + '" data-wishlist-toggle="' + item.id + '" aria-pressed="' + wishlist + '" aria-label="' + (wishlist ? 'Remove ' : 'Save ') + U.escapeHTML(item.name) + (wishlist ? ' from' : ' to') + ' wishlist">' + U.icon('heart') + '</button>' +
        '</div>' +
        '<div class="dish-card__body">' +
          '<div class="dish-card__meta"><span class="dish-card__category">' + U.escapeHTML(U.getCategoryName(item.category)) + '</span>' + U.dietLabel(item.diet) + '</div>' +
          '<h3 class="dish-card__title"><a href="' + href + '">' + U.escapeHTML(item.name) + '</a></h3>' +
          '<p class="dish-card__desc">' + U.escapeHTML(item.desc) + '</p>' +
          '<div class="dish-card__footer">' +
            '<span class="dish-card__price">' + U.formatINR(item.price) + '</span>' +
            '<button type="button" class="btn btn--small btn--outline" data-add-to-cart="' + item.id + '" aria-label="Add ' + U.escapeHTML(item.name) + ' to cart">' + U.icon('plus') + '<span>Add</span></button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  };

  S.utils = U;
})();

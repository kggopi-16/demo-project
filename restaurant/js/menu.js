/* SAVORA — menu browsing, filtering, search, sorting and dish details */
(function () {
  'use strict';

  const S = window.Savora;
  const U = S.utils;
  const D = window.SAVORA_DATA;
  const PREFS_KEY = 'savora_menu_prefs_v1';
  const SPICE_LABELS = ['No chilli heat', 'Mild', 'Medium', 'Fiery'];

  /* =========================================================
     MENU PAGE
     ========================================================= */
  function initMenuPage() {
    const grid = U.qs('#menu-grid');
    if (!grid) return;

    const catWrap = U.qs('#menu-categories');
    const searchInput = U.qs('#menu-search');
    const sortSelect = U.qs('#menu-sort');
    const dietSelect = U.qs('#menu-diet');
    const countEl = U.qs('#menu-count');
    const clearBtn = U.qs('#menu-clear');
    const emptyWrap = U.qs('#menu-empty');

    const saved = U.storage.get(PREFS_KEY, {}) || {};
    const state = {
      category: D.CATEGORIES.some(function (c) { return c.id === saved.category; }) ? saved.category : 'all',
      sort: ['recommended', 'price-asc', 'price-desc', 'name-asc'].indexOf(saved.sort) !== -1 ? saved.sort : 'recommended',
      diet: ['all', 'veg', 'non-veg'].indexOf(saved.diet) !== -1 ? saved.diet : 'all',
      search: ''
    };

    const urlCategory = U.getParam('category');
    if (urlCategory && D.CATEGORIES.some(function (c) { return c.id === urlCategory; })) state.category = urlCategory;

    function savePrefs() {
      U.storage.set(PREFS_KEY, { category: state.category, sort: state.sort, diet: state.diet });
    }

    function renderCategories() {
      const all = '<button type="button" class="filter-chip' + (state.category === 'all' ? ' is-active' : '') + '" data-menu-category="all" aria-pressed="' + (state.category === 'all') + '">All Dishes <span>' + D.MENU.length + '</span></button>';
      catWrap.innerHTML = all + D.CATEGORIES.map(function (category) {
        const count = D.MENU.filter(function (item) { return item.category === category.id; }).length;
        const active = state.category === category.id;
        return '<button type="button" class="filter-chip' + (active ? ' is-active' : '') + '" data-menu-category="' + category.id + '" aria-pressed="' + active + '">' + U.escapeHTML(category.name) + ' <span>' + count + '</span></button>';
      }).join('');
    }

    function getFiltered() {
      const query = state.search.trim().toLowerCase();
      let items = D.MENU.filter(function (item) {
        if (state.category !== 'all' && item.category !== state.category) return false;
        if (state.diet !== 'all' && item.diet !== state.diet) return false;
        if (!query) return true;
        const haystack = [item.name, item.desc, item.longDesc, U.getCategoryName(item.category), item.ingredients.join(' '), item.badges.join(' ')].join(' ').toLowerCase();
        return query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
      });

      if (state.sort === 'price-asc') {
        items = items.slice().sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        items = items.slice().sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'name-asc') {
        items = items.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else {
        items = items.slice().sort(function (a, b) {
          const aRank = a.badges.indexOf('chef-special') !== -1 ? 0 : a.badges.indexOf('popular') !== -1 ? 1 : 2;
          const bRank = b.badges.indexOf('chef-special') !== -1 ? 0 : b.badges.indexOf('popular') !== -1 ? 1 : 2;
          if (aRank !== bRank) return aRank - bRank;
          return D.MENU.indexOf(a) - D.MENU.indexOf(b);
        });
      }
      return items;
    }

    function render() {
      const items = getFiltered();
      const hasFilters = state.category !== 'all' || state.diet !== 'all' || state.search.trim() !== '';
      grid.setAttribute('aria-busy', 'false');
      grid.innerHTML = items.map(function (item, index) {
        return U.dishCard(item, { style: '--delay:' + Math.min(index, 8) * 0.045 + 's' });
      }).join('');
      if (countEl) countEl.textContent = 'Showing ' + items.length + ' of ' + D.MENU.length + ' dishes';
      if (clearBtn) clearBtn.hidden = !hasFilters;
      if (emptyWrap) emptyWrap.hidden = items.length !== 0;
      grid.hidden = items.length === 0;
      S.initReveal(grid);
    }

    function showSkeleton() {
      grid.setAttribute('aria-busy', 'true');
      let html = '';
      for (let i = 0; i < 6; i += 1) {
        html += '<div class="dish-card dish-card--skeleton" aria-hidden="true"><div class="skeleton skeleton--media"></div><div class="dish-card__body"><div class="skeleton skeleton--line skeleton--short"></div><div class="skeleton skeleton--line skeleton--title"></div><div class="skeleton skeleton--line"></div><div class="skeleton skeleton--line skeleton--medium"></div><div class="skeleton skeleton--line skeleton--price"></div></div></div>';
      }
      grid.innerHTML = html;
      if (countEl) countEl.textContent = 'Loading the menu…';
    }

    function updateControls() {
      if (sortSelect) sortSelect.value = state.sort;
      if (dietSelect) dietSelect.value = state.diet;
    }

    function resetFilters() {
      state.category = 'all';
      state.sort = 'recommended';
      state.diet = 'all';
      state.search = '';
      if (searchInput) searchInput.value = '';
      updateControls();
      renderCategories();
      savePrefs();
      render();
    }

    catWrap.addEventListener('click', function (event) {
      const button = event.target.closest('[data-menu-category]');
      if (!button) return;
      state.category = button.getAttribute('data-menu-category');
      renderCategories();
      savePrefs();
      render();
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        savePrefs();
        render();
      });
    }

    if (dietSelect) {
      dietSelect.addEventListener('change', function () {
        state.diet = dietSelect.value;
        savePrefs();
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', U.debounce(function () {
        state.search = searchInput.value;
        render();
      }, 160));
    }

    if (clearBtn) clearBtn.addEventListener('click', resetFilters);
    if (emptyWrap) {
      emptyWrap.addEventListener('click', function (event) {
        if (event.target.closest('[data-menu-reset]')) resetFilters();
      });
    }

    renderCategories();
    updateControls();
    showSkeleton();
    window.setTimeout(function () {
      render();
      S.initReveal();
    }, 380);
  }

  /* =========================================================
     ITEM DETAILS PAGE
     ========================================================= */
  function spiceMeterHTML(level) {
    let flames = '';
    for (let i = 0; i < 3; i += 1) {
      flames += '<span class="spice-flame' + (i < level ? ' is-on' : '') + '">' + U.icon('flame') + '</span>';
    }
    return '<span class="spice-meter" role="img" aria-label="Spice level: ' + SPICE_LABELS[level] + ', ' + level + ' out of 3">' + flames + '<span class="spice-meter__label">' + SPICE_LABELS[level] + '</span></span>';
  }

  function renderRelated(current) {
    const wrap = U.qs('#related-dishes');
    if (!wrap) return;
    let related = D.MENU.filter(function (item) { return item.category === current.category && item.id !== current.id; });
    const fillers = D.MENU.filter(function (item) {
      return item.category !== current.category && item.badges.indexOf('popular') !== -1;
    });
    related = related.concat(fillers).slice(0, 4);
    wrap.innerHTML = related.map(function (item, index) {
      return U.dishCard(item, { style: '--delay:' + index * 0.06 + 's' });
    }).join('');
    S.initReveal(wrap);
  }

  function initItemDetails() {
    const root = U.qs('#item-detail');
    if (!root) return;

    const id = U.getParam('id');
    const item = id ? U.getMenuItem(id) : null;

    if (!item) {
      root.innerHTML =
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="menu.html">Menu</a><span>/</span><span>Dish not found</span></nav>' +
        '<div class="empty-state empty-state--page">' +
          '<span class="empty-state__icon">' + U.icon('search') + '</span>' +
          '<h1>We could not find that dish</h1>' +
          '<p>The dish may have moved, or the link is incomplete. Explore the full menu to find your next favourite.</p>' +
          '<a href="menu.html" class="btn btn--primary">Explore the Menu ' + U.icon('arrow-right') + '</a>' +
        '</div>';
      document.title = 'Dish not found — SAVORA';
      const relatedWrap = U.qs('#related-section');
      if (relatedWrap) relatedWrap.hidden = true;
      return;
    }

    document.title = item.name + ' — SAVORA';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', item.desc + ' Order ' + item.name + ' at SAVORA, Chennai. Demo menu.');

    const wish = S.cart.isWishlisted(item.id);
    const allergens = item.allergens.length ? item.allergens.join(', ') : 'None declared';
    const dietText = item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian';

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '<a href="index.html">Home</a><span>/</span><a href="menu.html">Menu</a><span>/</span><a href="menu.html?category=' + item.category + '">' + U.escapeHTML(U.getCategoryName(item.category)) + '</a><span>/</span><span aria-current="page">' + U.escapeHTML(item.name) + '</span>' +
      '</nav>' +
      '<div class="detail-layout">' +
        '<div class="detail-media reveal">' +
          '<div class="detail-media__badges">' + U.badges(item.badges) + '</div>' +
          '<img src="' + item.image + '" alt="' + U.escapeHTML(item.name) + ' — ' + U.escapeHTML(item.desc) + '" width="1200" height="900">' +
          '<button type="button" class="icon-btn wishlist-btn wishlist-btn--large' + (wish ? ' is-active' : '') + '" data-wishlist-toggle="' + item.id + '" data-wishlist-label="' + U.escapeHTML(item.name) + '" aria-pressed="' + wish + '" aria-label="' + (wish ? 'Remove ' : 'Save ') + U.escapeHTML(item.name) + (wish ? ' from' : ' to') + ' wishlist">' + U.icon('heart') + '</button>' +
          '<div class="detail-media__caption"><span>' + U.escapeHTML(U.getCategoryName(item.category)) + '</span><span>' + U.escapeHTML(item.prepTime) + ' to prepare</span></div>' +
        '</div>' +
        '<div class="detail-info reveal" style="--delay:.1s">' +
          '<span class="kicker">' + U.escapeHTML(U.getCategoryName(item.category)) + '</span>' +
          '<h1 class="detail-title">' + U.escapeHTML(item.name) + '</h1>' +
          '<div class="detail-facts">' +
            '<span class="detail-fact">' + U.dietMark(item.diet) + ' ' + dietText + '</span>' +
            spiceMeterHTML(item.spice) +
            '<span class="detail-fact">' + U.escapeHTML(item.calories) + ' kcal (approx.)</span>' +
          '</div>' +
          '<p class="detail-lead">' + U.escapeHTML(item.longDesc) + '</p>' +
          '<div class="detail-price"><span class="detail-price__value">' + U.formatINR(item.price) + '</span><span class="detail-price__note">plus applicable taxes</span></div>' +
          '<div class="detail-buy">' +
            '<div class="qty qty--large" role="group" aria-label="Select quantity">' +
              '<button type="button" id="detail-minus" aria-label="Decrease quantity">' + U.icon('minus') + '</button>' +
              '<span id="detail-qty" aria-live="polite">1</span>' +
              '<button type="button" id="detail-plus" aria-label="Increase quantity">' + U.icon('plus') + '</button>' +
            '</div>' +
            '<button type="button" class="btn btn--primary btn--grow" id="detail-add" data-add-to-cart="' + item.id + '" data-qty="1">Add to Cart ' + U.icon('cart') + '</button>' +
          '</div>' +
          '<p class="detail-note">' + U.icon('sparkle') + ' Demo ordering only. No payment is taken and no real order is placed.</p>' +
          '<div class="detail-block">' +
            '<h2>Ingredients</h2>' +
            '<ul class="ingredient-list">' + item.ingredients.map(function (ing) { return '<li>' + U.escapeHTML(ing) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div class="detail-block detail-block--split">' +
            '<div><h2>Dietary information</h2><p>' + (item.diet === 'veg' ? 'Suitable for vegetarians.' : 'Contains non-vegetarian ingredients.') + (item.diet === 'veg' ? ' Eggs are used only where listed in allergens.' : '') + '</p><p><strong>Allergens:</strong> ' + U.escapeHTML(allergens) + '.</p></div>' +
            '<div><h2>Spice level</h2><p>' + SPICE_LABELS[item.spice] + ' (' + item.spice + ' of 3). Our kitchen can adjust the heat on request for most dishes.</p></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    let qty = 1;
    const qtyEl = U.qs('#detail-qty', root);
    const addBtn = U.qs('#detail-add', root);
    const minusBtn = U.qs('#detail-minus', root);
    const plusBtn = U.qs('#detail-plus', root);

    function updateQty(next) {
      qty = Math.max(1, Math.min(S.cart.MAX_QTY, next));
      qtyEl.textContent = qty;
      addBtn.setAttribute('data-qty', String(qty));
      minusBtn.disabled = qty <= 1;
      plusBtn.disabled = qty >= S.cart.MAX_QTY;
    }
    minusBtn.addEventListener('click', function () { updateQty(qty - 1); });
    plusBtn.addEventListener('click', function () { updateQty(qty + 1); });
    updateQty(1);

    renderRelated(item);
    S.initReveal(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMenuPage();
    initItemDetails();
  });
})();

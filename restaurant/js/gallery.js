/* SAVORA — gallery filters and accessible lightbox */
(function () {
  'use strict';

  const S = window.Savora;
  const U = S.utils;
  const D = window.SAVORA_DATA;
  const PREFS_KEY = 'savora_gallery_prefs_v1';

  const FILTERS = [
    { id: 'all', label: 'All Moments' },
    { id: 'interior', label: 'Interior' },
    { id: 'dishes', label: 'Signature Dishes' },
    { id: 'chefs', label: 'Chef Preparation' },
    { id: 'ambience', label: 'Dining Ambience' },
    { id: 'events', label: 'Events & Celebrations' }
  ];

  const LABELS = {
    interior: 'Interior',
    dishes: 'Signature Dishes',
    chefs: 'Chef Preparation',
    ambience: 'Dining Ambience',
    events: 'Events & Celebrations'
  };

  function initGallery() {
    const grid = U.qs('#gallery-grid');
    if (!grid) return;

    const filterWrap = U.qs('#gallery-filters');
    const lightbox = U.qs('#lightbox');
    const lbImg = U.qs('#lightbox-img');
    const lbTitle = U.qs('#lightbox-title');
    const lbCat = U.qs('#lightbox-cat');
    const lbCount = U.qs('#lightbox-count');
    const lbClose = U.qs('[data-lb-close]', lightbox || document);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const saved = U.storage.get(PREFS_KEY, {}) || {};
    const state = {
      filter: FILTERS.some(function (f) { return f.id === saved.filter; }) ? saved.filter : 'all'
    };
    let visibleItems = [];
    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = null;

    function getVisible() {
      if (state.filter === 'all') return D.GALLERY.slice();
      return D.GALLERY.filter(function (item) { return item.category === state.filter; });
    }

    function renderFilters() {
      if (!filterWrap) return;
      filterWrap.innerHTML = FILTERS.map(function (filter) {
        const count = filter.id === 'all' ? D.GALLERY.length : D.GALLERY.filter(function (item) { return item.category === filter.id; }).length;
        const active = state.filter === filter.id;
        return '<button type="button" class="filter-chip' + (active ? ' is-active' : '') + '" data-gallery-filter="' + filter.id + '" aria-pressed="' + active + '">' + U.escapeHTML(filter.label) + ' <span>' + count + '</span></button>';
      }).join('');
    }

    function renderGrid() {
      visibleItems = getVisible();
      grid.innerHTML = visibleItems.map(function (item, index) {
        const spanClass = item.span === 'wide' ? ' gallery-item--wide' : item.span === 'tall' ? ' gallery-item--tall' : '';
        return (
          '<button type="button" class="gallery-item' + spanClass + ' reveal" data-gallery-index="' + index + '" style="--delay:' + Math.min(index, 7) * 0.05 + 's" aria-label="Open larger image: ' + U.escapeHTML(item.title) + '">' +
            '<img src="' + item.image + '" alt="' + U.escapeHTML(item.title) + '" loading="' + (index < 4 ? 'eager' : 'lazy') + '" width="1200" height="900">' +
            '<span class="gallery-item__overlay"><span class="gallery-item__cat">' + U.escapeHTML(LABELS[item.category] || item.category) + '</span><span class="gallery-item__title">' + U.escapeHTML(item.title) + '</span></span>' +
            '<span class="gallery-item__zoom">' + U.icon('plus') + '</span>' +
          '</button>'
        );
      }).join('');
      S.initReveal(grid);
    }

    function showSkeleton() {
      let html = '';
      for (let i = 0; i < 8; i += 1) {
        html += '<div class="skeleton skeleton--gallery' + (i === 0 || i === 5 ? ' skeleton--gallery-wide' : '') + '" aria-hidden="true"></div>';
      }
      grid.innerHTML = html;
    }

    function preload(index) {
      const item = visibleItems[index];
      if (!item) return;
      const img = new Image();
      img.src = item.image;
    }

    function updateLightbox() {
      const item = visibleItems[currentIndex];
      if (!item) return;
      const figure = U.qs('.lightbox__figure', lightbox);
      if (figure) figure.classList.add('is-loading');
      lbImg.onload = function () {
        if (figure) figure.classList.remove('is-loading');
      };
      lbImg.src = item.image;
      lbImg.alt = item.title + ' — SAVORA gallery';
      lbTitle.textContent = item.title;
      lbCat.textContent = LABELS[item.category] || item.category;
      lbCount.textContent = (currentIndex + 1) + ' / ' + visibleItems.length;
      preload((currentIndex + 1) % visibleItems.length);
      preload((currentIndex - 1 + visibleItems.length) % visibleItems.length);
    }

    function openLightbox(index) {
      if (!lightbox) return;
      currentIndex = index;
      lastFocused = document.activeElement;
      updateLightbox();
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
      window.requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
      if (lbClose) window.setTimeout(function () { lbClose.focus(); }, 80);
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      window.setTimeout(function () {
        lightbox.hidden = true;
        lbImg.removeAttribute('src');
      }, reduceMotion ? 0 : 220);
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    function stepLightbox(delta) {
      if (lightbox.hidden || !visibleItems.length) return;
      currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
      updateLightbox();
    }

    if (filterWrap) {
      filterWrap.addEventListener('click', function (event) {
        const button = event.target.closest('[data-gallery-filter]');
        if (!button) return;
        const next = button.getAttribute('data-gallery-filter');
        if (next === state.filter) return;
        state.filter = next;
        U.storage.set(PREFS_KEY, { filter: state.filter });
        renderFilters();
        grid.classList.add('is-switching');
        window.setTimeout(function () {
          renderGrid();
          grid.classList.remove('is-switching');
        }, reduceMotion ? 0 : 180);
      });
    }

    grid.addEventListener('click', function (event) {
      const item = event.target.closest('[data-gallery-index]');
      if (item) openLightbox(parseInt(item.getAttribute('data-gallery-index'), 10));
    });

    if (lightbox) {
      lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
        if (event.target.closest('[data-lb-close]')) closeLightbox();
        if (event.target.closest('[data-lb-prev]')) stepLightbox(-1);
        if (event.target.closest('[data-lb-next]')) stepLightbox(1);
      });

      lightbox.addEventListener('touchstart', function (event) {
        touchStartX = event.changedTouches[0].clientX;
      }, { passive: true });

      lightbox.addEventListener('touchend', function (event) {
        if (touchStartX == null) return;
        const delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 55) stepLightbox(delta < 0 ? 1 : -1);
      }, { passive: true });

      document.addEventListener('keydown', function (event) {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') stepLightbox(-1);
        if (event.key === 'ArrowRight') stepLightbox(1);
        if (event.key === 'Tab') {
          const focusable = U.qsa('button', lightbox).filter(function (btn) { return btn.offsetParent !== null; });
          if (!focusable.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }

    renderFilters();
    showSkeleton();
    window.setTimeout(function () {
      renderGrid();
    }, 260);
  }

  document.addEventListener('DOMContentLoaded', initGallery);
})();

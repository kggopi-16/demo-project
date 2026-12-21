/* SAVORA — shared layout, navigation and page interactions */
(function () {
  'use strict';

  const S = window.Savora;
  const U = S.utils;
  const D = window.SAVORA_DATA;
  const R = D.RESTAURANT;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NAV_LINKS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'menu', label: 'Menu', href: 'menu.html' },
    { id: 'order', label: 'Order', href: 'order.html' },
    { id: 'chefs', label: 'Chefs', href: 'chefs.html' },
    { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
    { id: 'events', label: 'Events', href: 'events.html' },
    { id: 'reservation', label: 'Reserve', href: 'reservation.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  const SPRITE =
    '<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite" aria-hidden="true" focusable="false">' +
      '<symbol id="i-cart" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></symbol>' +
      '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></symbol>' +
      '<symbol id="i-menu" viewBox="0 0 24 24"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></symbol>' +
      '<symbol id="i-close" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></symbol>' +
      '<symbol id="i-arrow-right" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></symbol>' +
      '<symbol id="i-arrow-left" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></symbol>' +
      '<symbol id="i-arrow-up" viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></symbol>' +
      '<symbol id="i-chevron-left" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></symbol>' +
      '<symbol id="i-chevron-right" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></symbol>' +
      '<symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 8.8c.4 2.4 2.2 4.3 4.7 4.9l1.1-1.5 2.2 1.1v1.9c0 .6-.5 1.1-1.1 1.1-4.8-.3-8.9-4.4-9.2-9.2 0-.6.5-1.1 1.1-1.1h1.9l1.1 2.2L9 8.8z"/></symbol>' +
      '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>' +
      '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/></symbol>' +
      '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></symbol>' +
      '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></symbol>' +
      '<symbol id="i-star" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></symbol>' +
      '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></symbol>' +
      '<symbol id="i-plus" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></symbol>' +
      '<symbol id="i-minus" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/></symbol>' +
      '<symbol id="i-check" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></symbol>' +
      '<symbol id="i-users" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol>' +
      '<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></symbol>' +
      '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></symbol>' +
      '<symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2L12 3z"/><path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z"/></symbol>' +
      '<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></symbol>' +
      '<symbol id="i-flame" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></symbol>' +
      '<symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></symbol>' +
      '<symbol id="i-send" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></symbol>' +
      '<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></symbol>' +
      '<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></symbol>' +
      '<symbol id="i-x" viewBox="0 0 24 24"><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></symbol>' +
      '<symbol id="i-youtube" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10 9 16 12 10 15 10 9"/></symbol>' +
      '<symbol id="i-map" viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></symbol>' +
      '<symbol id="i-gift" viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></symbol>' +
    '</svg>';

  const SOCIALS = [
    { name: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { name: 'x', label: 'X (Twitter)', url: 'https://x.com/' },
    { name: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' }
  ];

  function injectSprite() {
    if (U.qs('.svg-sprite')) return;
    const holder = document.createElement('div');
    holder.innerHTML = SPRITE;
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
  }

  function headerHTML(active) {
    const links = NAV_LINKS.map(function (link) {
      const isActive = link.id === active;
      return '<li><a class="nav-link' + (isActive ? ' is-active' : '') + '" href="' + link.href + '"' + (isActive ? ' aria-current="page"' : '') + '>' + link.label + '</a></li>';
    }).join('');

    return (
      '<header class="site-header" id="site-header-el">' +
        '<div class="container header-inner">' +
          '<a class="brand" href="index.html" aria-label="SAVORA — home">' +
            '<span class="brand__name">SAVORA</span>' +
            '<span class="brand__tag">Modern Dining Experience</span>' +
          '</a>' +
          '<nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">' +
            '<ul class="nav-list">' + links + '</ul>' +
            '<div class="nav-mobile-extra">' +
              '<p class="nav-mobile-extra__label">Reservations</p>' +
              '<a href="tel:+914440001234" class="nav-mobile-extra__phone">' + R.phone + '</a>' +
              '<p>18, Cathedral Road, Gopalapuram, Chennai</p>' +
              '<a href="reservation.html" class="btn btn--primary btn--block">Book a Table ' + U.icon('arrow-right') + '</a>' +
            '</div>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="header-icon" data-wishlist-open aria-label="Open wishlist">' + U.icon('heart') + '<span class="count-badge" data-wishlist-count hidden>0</span></button>' +
            '<button type="button" class="header-icon" data-cart-open aria-label="Open cart">' + U.icon('cart') + '<span class="count-badge" data-cart-count hidden>0</span></button>' +
            '<a href="reservation.html" class="btn btn--primary btn--header">Book a Table</a>' +
            '<button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-controls="primary-nav" aria-expanded="false">' +
              '<span class="nav-toggle__bars"><span></span><span></span><span></span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="nav-overlay" id="nav-overlay" data-nav-close></div>'
    );
  }

  function footerHTML() {
    const socials = SOCIALS.map(function (social) {
      return '<a href="' + social.url + '" target="_blank" rel="noopener noreferrer" aria-label="SAVORA on ' + social.label + ' (opens in a new tab, demo link)">' + U.icon(social.name) + '</a>';
    }).join('');

    return (
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a class="brand brand--footer" href="index.html" aria-label="SAVORA — home"><span class="brand__name">SAVORA</span><span class="brand__tag">Modern Dining Experience</span></a>' +
              '<p class="footer-brand__line">Where Every Bite Becomes a Memory.</p>' +
              '<p>A modern dining room on Cathedral Road, Chennai — serving regional Indian favourites and continental classics with quiet confidence.</p>' +
              '<div class="social-links" aria-label="Social media">' + socials + '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h3 class="footer-title">Explore</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html">Home</a></li>' +
                '<li><a href="about.html">Our Story</a></li>' +
                '<li><a href="menu.html">Menu</a></li>' +
                '<li><a href="chefs.html">Our Chefs</a></li>' +
                '<li><a href="gallery.html">Gallery</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h3 class="footer-title">Experience</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="reservation.html">Book a Table</a></li>' +
                '<li><a href="order.html">Order Online</a></li>' +
                '<li><a href="events.html">Events &amp; Private Dining</a></li>' +
                '<li><a href="contact.html">Contact &amp; Directions</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col footer-visit">' +
              '<h3 class="footer-title">Visit</h3>' +
              '<address>' + R.address + '</address>' +
              '<p><a href="' + R.phoneHref + '">' + R.phone + '</a><br><a href="mailto:' + R.email + '">' + R.email + '</a></p>' +
              '<p class="footer-hours">Lunch &amp; dinner, Tuesday to Sunday<br>Closed on Mondays</p>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>© <span data-year>2026</span> SAVORA. A fictional restaurant brand created for a web design demo.</p>' +
            '<p>Demo site · No real orders, bookings or payments.</p>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function injectChrome() {
    const active = document.body.getAttribute('data-page') || '';
    const headerSlot = U.qs('#site-header');
    const footerSlot = U.qs('#site-footer');
    if (headerSlot) headerSlot.innerHTML = headerHTML(active);
    if (footerSlot) footerSlot.innerHTML = footerHTML();

    if (!U.qs('.floating-actions')) {
      const float = document.createElement('div');
      float.className = 'floating-actions';
      float.innerHTML =
        '<a class="float-btn float-btn--whatsapp" href="' + U.whatsappUrl() + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with SAVORA on WhatsApp (demo number)" title="WhatsApp us (demo number)">' + U.icon('whatsapp') + '</a>' +
        '<button type="button" class="float-btn float-btn--top" id="back-to-top" aria-label="Back to top" title="Back to top">' + U.icon('arrow-up') + '</button>';
      document.body.appendChild(float);
    }

    U.qsa('[data-whatsapp]').forEach(function (link) {
      link.href = U.whatsappUrl(link.getAttribute('data-wa-message') || '');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
    U.qsa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------------- Mobile navigation ---------------- */
  let navOpen = false;

  function setNav(open) {
    navOpen = open;
    const toggle = U.qs('#nav-toggle');
    const overlay = U.qs('#nav-overlay');
    document.body.classList.toggle('nav-open', open);
    document.body.classList.toggle('no-scroll', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (overlay) overlay.classList.toggle('is-visible', open);
    if (open) {
      const firstLink = U.qs('.nav-list a');
      if (firstLink) window.setTimeout(function () { firstLink.focus(); }, 200);
    } else if (toggle) {
      toggle.focus();
    }
  }

  function initNav() {
    const toggle = U.qs('#nav-toggle');
    const nav = U.qs('#primary-nav');
    if (toggle) {
      toggle.addEventListener('click', function () { setNav(!navOpen); });
    }
    const overlay = U.qs('#nav-overlay');
    if (overlay) overlay.addEventListener('click', function () { setNav(false); });
    if (nav) {
      nav.addEventListener('click', function (event) {
        if (event.target.closest('a') && navOpen) setNav(false);
      });
    }
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navOpen) setNav(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1120 && navOpen) setNav(false);
    });
  }

  /* ---------------- Header scroll state & back to top ---------------- */
  function initScrollUI() {
    const header = U.qs('#site-header-el');
    const topBtn = U.qs('#back-to-top');
    let ticking = false;

    function update() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 650);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ---------------- Reveal on scroll ---------------- */
  let revealObserver = null;

  function observeReveal(el) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      el.classList.add('in-view');
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    }
    revealObserver.observe(el);
  }

  function initReveal(root) {
    U.qsa('.reveal:not(.in-view)', root || document).forEach(observeReveal);
  }
  S.initReveal = initReveal;

  /* ---------------- Testimonials slider ---------------- */
  function initials(name) {
    return name.split(/\s+/).filter(function (part) { return /^[A-Za-z]/.test(part); }).slice(0, 2).map(function (part) { return part.charAt(0).toUpperCase(); }).join('');
  }

  function initTestimonialSlider() {
    const slider = U.qs('[data-testimonial-slider]');
    if (!slider) return;
    const slidesWrap = U.qs('[data-testimonial-slides]', slider);
    const dotsWrap = U.qs('[data-testimonial-dots]', slider);
    if (!slidesWrap || !dotsWrap) return;

    slidesWrap.innerHTML = D.TESTIMONIALS.map(function (t, index) {
      return (
        '<figure class="testimonial-slide' + (index === 0 ? ' is-active' : '') + '" data-slide="' + index + '" aria-hidden="' + (index === 0 ? 'false' : 'true') + '">' +
          '<div class="testimonial-slide__top">' + U.stars(t.rating) + '<span class="testimonial-slide__score">' + t.rating.toFixed(1) + ' / 5</span></div>' +
          '<blockquote>“' + U.escapeHTML(t.text) + '”</blockquote>' +
          '<figcaption class="testimonial-author">' +
            '<span class="testimonial-avatar" aria-hidden="true">' + initials(t.name) + '</span>' +
            '<span><strong>' + U.escapeHTML(t.name) + '</strong><small>' + U.escapeHTML(t.role) + '</small></span>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');

    dotsWrap.innerHTML = D.TESTIMONIALS.map(function (t, index) {
      return '<button type="button" class="slider-dot' + (index === 0 ? ' is-active' : '') + '" data-slide-to="' + index + '" aria-label="Show testimonial ' + (index + 1) + ' of ' + D.TESTIMONIALS.length + '"' + (index === 0 ? ' aria-current="true"' : '') + '></button>';
    }).join('');

    const slides = U.qsa('.testimonial-slide', slidesWrap);
    const dots = U.qsa('.slider-dot', dotsWrap);
    let current = 0;
    let timer = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
        slide.setAttribute('aria-hidden', String(i !== current));
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
        if (i === current) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
      });
    }

    function start() {
      stop();
      if (!reduceMotion) timer = window.setInterval(function () { goTo(current + 1); }, 6500);
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    slider.addEventListener('click', function (event) {
      const prev = event.target.closest('[data-testimonial-prev]');
      const next = event.target.closest('[data-testimonial-next]');
      const dot = event.target.closest('[data-slide-to]');
      if (prev) { goTo(current - 1); start(); }
      if (next) { goTo(current + 1); start(); }
      if (dot) { goTo(parseInt(dot.getAttribute('data-slide-to'), 10)); start(); }
    });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    slider.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { goTo(current - 1); start(); }
      if (event.key === 'ArrowRight') { goTo(current + 1); start(); }
    });

    start();
  }

  /* ---------------- Static cards on the home page ---------------- */
  function initStaticDishCards() {
    U.qsa('[data-featured-dishes]').forEach(function (grid) {
      const ids = (grid.getAttribute('data-featured-dishes') || '').split(',').filter(Boolean);
      grid.innerHTML = ids.map(function (id, index) {
        const item = U.getMenuItem(id);
        return item ? U.dishCard(item, { style: '--delay:' + (index * 0.07) + 's' }) : '';
      }).join('');
    });
  }

  /* ---------------- Newsletter ---------------- */
  function initNewsletter() {
    U.qsa('.js-newsletter-form').forEach(function (form) {
      const input = U.qs('input[type="email"]', form);
      const message = U.qs('[data-form-message]', form) || (form.parentElement ? U.qs('[data-form-message]', form.parentElement) : null);
      if (!input) return;
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const email = input.value.trim();
        if (!U.isValidEmail(email)) {
          form.classList.remove('is-success');
          form.classList.add('is-error');
          if (message) message.textContent = 'Please enter a valid email address.';
          input.setAttribute('aria-invalid', 'true');
          input.focus();
          return;
        }
        const list = U.storage.get('savora_newsletter_v1', []);
        if (!Array.isArray(list)) list.length = 0;
        if (list.indexOf(email.toLowerCase()) === -1) list.push(email.toLowerCase());
        U.storage.set('savora_newsletter_v1', list);
        form.classList.remove('is-error');
        form.classList.add('is-success');
        input.removeAttribute('aria-invalid');
        if (message) message.textContent = 'You are on the list (demo). No emails will be sent.';
        U.toast('Subscribed in demo mode. No emails will be sent.');
        input.value = '';
      });
      input.addEventListener('input', function () {
        form.classList.remove('is-error');
        input.removeAttribute('aria-invalid');
      });
    });
  }

  /* ---------------- Demo forms (contact & events) ---------------- */
  function fieldError(field, message) {
    const wrapper = field.closest('.field');
    if (!wrapper) return;
    const errorEl = U.qs('.field__error', wrapper);
    wrapper.classList.toggle('has-error', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message || '';
  }

  function validateField(field) {
    const value = field.value.trim();
    const label = field.getAttribute('data-label') || 'This field';
    const type = field.getAttribute('data-validate') || field.type;
    let message = '';
    if (field.hasAttribute('required') && !value) {
      message = label + ' is required.';
    } else if (value && type === 'email' && !U.isValidEmail(value)) {
      message = 'Enter a valid email address, like name@example.com.';
    } else if (value && type === 'phone' && !U.isValidIndianPhone(value)) {
      message = 'Enter a valid 10-digit Indian mobile number.';
    } else if (value && type === 'date' && field.min && value < field.min) {
      message = label + ' cannot be in the past.';
    } else if (value && type === 'date' && field.max && value > field.max) {
      message = label + ' is too far ahead. Please choose an earlier date.';
    } else if (value && type === 'number' && field.min !== '' && Number(value) < Number(field.min)) {
      message = label + ' must be at least ' + field.min + '.';
    } else if (value && type === 'number' && field.max !== '' && Number(value) > Number(field.max)) {
      message = label + ' must be ' + field.max + ' or fewer. For larger parties, please mention it in your message.';
    } else if (value && type === 'message' && value.length < 10) {
      message = 'Please share a little more detail (at least 10 characters).';
    }
    fieldError(field, message);
    return !message;
  }

  function addReference(prefix) {
    return prefix + '-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(10 + Math.random() * 89);
  }

  function initDemoForms() {
    U.qsa('[data-demo-form]').forEach(function (form) {
      const formType = form.getAttribute('data-demo-form');
      const fields = U.qsa('[data-validate], [required]', form).filter(function (el, index, arr) {
        return el.matches('input, select, textarea') && arr.indexOf(el) === index;
      });
      const success = U.qs('[data-form-success]', form.parentElement) || U.qs('[data-form-success]');
      const successText = success ? U.qs('[data-success-text]', success) : null;

      fields.forEach(function (field) {
        if ((field.type === 'date' || field.getAttribute('data-validate') === 'date') && !field.min) {
          field.min = U.todayISO();
        }
        field.addEventListener('blur', function () { validateField(field); });
        field.addEventListener('input', function () {
          if (field.closest('.field') && field.closest('.field').classList.contains('has-error')) validateField(field);
        });
        field.addEventListener('change', function () {
          if (field.closest('.field') && field.closest('.field').classList.contains('has-error')) validateField(field);
        });
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        let valid = true;
        let firstInvalid = null;
        fields.forEach(function (field) {
          const ok = validateField(field);
          if (!ok) {
            valid = false;
            if (!firstInvalid) firstInvalid = field;
          }
        });
        if (!valid) {
          U.toast('Please check the highlighted fields.', 'error');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const data = {};
        fields.forEach(function (field) {
          data[field.name] = field.value.trim();
        });
        const record = Object.assign({ reference: addReference(formType === 'event' ? 'EVT' : 'MSG'), createdAt: new Date().toISOString() }, data);

        if (formType === 'event') {
          const list = U.storage.get('savora_event_enquiries_v1', []);
          if (!Array.isArray(list)) list.length = 0;
          list.unshift(record);
          U.storage.set('savora_event_enquiries_v1', list.slice(0, 20));
          if (successText) successText.textContent = 'Thank you, ' + data.name + '. Your enquiry ' + record.reference + ' was saved in this browser only. This is a demo — no message was sent and no event is booked.';
          U.toast('Demo enquiry saved. Nothing was sent.');
        } else {
          const list = U.storage.get('savora_inquiries_v1', []);
          if (!Array.isArray(list)) list.length = 0;
          list.unshift(record);
          U.storage.set('savora_inquiries_v1', list.slice(0, 20));
          if (successText) successText.textContent = 'Thank you, ' + data.name + '. Your message ' + record.reference + ' was saved in this browser only. This is a demo — no email was sent.';
          U.toast('Demo message saved. Nothing was sent.');
        }

        form.reset();
        fields.forEach(function (field) { fieldError(field, ''); });
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.classList.add('is-visible');
          success.focus({ preventScroll: true });
          success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }
      });
    });

    U.qsa('[data-form-reset]').forEach(function (button) {
      button.addEventListener('click', function () {
        const success = button.closest('[data-form-success]');
        const scope = success ? success.parentElement : document;
        const form = U.qs('[data-demo-form]', scope);
        if (success) {
          success.hidden = true;
          success.classList.remove('is-visible');
        }
        if (form) {
          form.hidden = false;
          const first = U.qs('input, select, textarea', form);
          if (first) first.focus();
        }
      });
    });
  }

  /* ---------------- Event type presets ---------------- */
  function initEventPresets() {
    U.qsa('[data-event-preset]').forEach(function (link) {
      link.addEventListener('click', function () {
        const select = U.qs('#ev-type');
        const form = U.qs('#event-form');
        const success = U.qs('#event-enquiry [data-form-success]');
        if (success) {
          success.hidden = true;
          success.classList.remove('is-visible');
        }
        if (form) form.hidden = false;
        if (select) {
          select.value = link.getAttribute('data-event-preset');
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });
  }

  /* ---------------- Image fallback ---------------- */
  function initImageFallback() {
    document.addEventListener('error', function (event) {
      const el = event.target;
      if (el && el.tagName === 'IMG' && !el.classList.contains('img-fallback')) {
        U.imageFallback(el);
      }
    }, true);
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    injectSprite();
    injectChrome();
    initNav();
    initScrollUI();
    initImageFallback();
    initStaticDishCards();
    initTestimonialSlider();
    initNewsletter();
    initDemoForms();
    initEventPresets();
    if (S.cart) S.cart.initUI();
    initReveal();
    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

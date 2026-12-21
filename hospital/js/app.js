/* ==========================================================================
   MEDICARE HOSPITAL — Shared UI layer (Vanilla JavaScript)
   Handles: icons, shared templates, navigation, modal dialog, toasts,
            scroll reveal, package details, contact form and page helpers.
   ========================================================================== */
(function () {
  'use strict';

  const D = window.MedicareData || {};
  const M = window.Medicare = window.Medicare || {};

  /* ------------------------------------------------------------------------
     Inline SVG icon set (hand-written, no external icon library)
     ------------------------------------------------------------------------ */
  const ICONS = {
    heart: '<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4Z"/>',
    brain: '<path d="M9.5 4.5A2.5 2.5 0 0 0 7 7v.3A2.8 2.8 0 0 0 5 10a2.8 2.8 0 0 0 .8 2A2.8 2.8 0 0 0 5 14.3 2.8 2.8 0 0 0 8 17a2.5 2.5 0 0 0 4.5 1.5V5.8a2 2 0 0 0-3-1.3Z"/><path d="M14.5 4.5A2.5 2.5 0 0 1 17 7v.3a2.8 2.8 0 0 1 2 2.7 2.8 2.8 0 0 1-.8 2 2.8 2.8 0 0 1 .8 2.3A2.8 2.8 0 0 1 16 17a2.5 2.5 0 0 1-4.5 1.5V5.8a2 2 0 0 1 3-1.3Z"/><path d="M9 9h1.5M13.5 12H15M9 14h1.5"/>',
    bone: '<path d="M17 10c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5Z"/>',
    stethoscope: '<path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    baby: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2-2 2c-.8 0-1.5-.4-1.5-1"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c0-2.5 1-4.5 3-4.5s2.5 3 0 4.5M14.5 12c2.5 0 4.5 1 4.5 3s-3 2.5-4.5 0M12 14.5c0 2.5-1 4.5-3 4.5s-2.5-3 0-4.5M9.5 12C7 12 5 11 5 9s3-2.5 4.5 0"/>',
    ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    tooth: '<path d="M12 5.5c-1.5-1.2-3-1.8-4.6-1.8C4.8 3.7 3 5.9 3 9c0 2.4.8 4.2 1.4 6.3.5 1.8.8 4.7 2.5 4.7 1.6 0 1.7-2.6 2.2-4.4.3-1 .9-1.8 2.9-1.8s2.6.8 2.9 1.8c.5 1.8.6 4.4 2.2 4.4 1.7 0 2-2.9 2.5-4.7.6-2.1 1.4-3.9 1.4-6.3 0-3.1-1.8-5.3-4.4-5.3-1.6 0-3.1.6-4.6 1.8Z"/>',
    ribbon: '<path d="M12 12c-2-2.8-3.5-4.5-3.5-6.5a3.5 3.5 0 0 1 7 0c0 2-1.5 3.7-3.5 6.5Z"/><path d="M12 12c-2 2.8-3.5 4.5-3.5 6.5a3.5 3.5 0 0 0 3.5-2 3.5 3.5 0 0 0 3.5 2c0-2-1.5-3.7-3.5-6.5Z"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8V7M12 17v-1.8M8.8 12H7M17 12h-1.8"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    flask: '<path d="M9 3h6M10 3v6.5L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/>',
    pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    ambulance: '<path d="M3 17V7a1 1 0 0 1 1-1h10v11"/><path d="M14 9h4l3 4v4h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6M8.5 10.5v3M7 12h3"/>',
    bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6M2 18h20"/>',
    siren: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21h14M5 18h14v3H5zM12 2v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4M2 12h2M20 12h2"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    star: '<path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9Z"/>',
    quote: '<path d="M9.5 6C6 7.5 4 10.5 4 14.5V18h5.5v-5.5H7c0-1.8 1-3.2 3-4.2L9.5 6Zm10 0c-3.5 1.5-5.5 4.5-5.5 8.5V18H19.5v-5.5H17c0-1.8 1-3.2 3-4.2L19.5 6Z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.2 7 22l5-3 5 3-1.2-8.8"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
    'badge-check': '<path d="m9 12 2 2 4-4"/><path d="M12 2.5 14.5 5l3.5.2.7 3.4 2.8 2.1-1.5 3.2 1.5 3.2-2.8 2.1-.7 3.4-3.5.2L12 21.5 9.5 19l-3.5-.2-.7-3.4-2.8-2.1 1.5-3.2-1.5-3.2 2.8-2.1.7-3.4L9.5 5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
    'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.info;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function parseISO(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
    return d;
  }

  function formatDate(iso, opts) {
    const d = parseISO(iso);
    if (!d) return iso || '';
    return d.toLocaleDateString('en-US', opts || { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }

  function money(n) { return '$' + Number(n); }

  function getDoctor(id) { return (D.doctors || []).find(function (d) { return d.id === id; }); }
  function getDepartment(id) { return (D.departments || []).find(function (d) { return d.id === id; }); }
  function getPackage(id) { return (D.packages || []).find(function (p) { return p.id === id; }); }

  function stars(rating) {
    let html = '<span class="stars" role="img" aria-label="' + rating + ' out of 5 stars (demo rating)">';
    for (let i = 1; i <= 5; i++) {
      html += icon('star', i <= rating ? 'icon--star icon--fill' : 'icon--star icon--empty');
    }
    html += '</span>';
    return html;
  }

  function initials(name) {
    return String(name || '').replace(/^Dr\.\s*/i, '').split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }

  function debounce(fn, wait) {
    let t;
    return function () {
      const args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  M.icon = icon;
  M.escapeHtml = escapeHtml;
  M.pad = pad;
  M.parseISO = parseISO;
  M.formatDate = formatDate;
  M.money = money;
  M.getDoctor = getDoctor;
  M.getDepartment = getDepartment;
  M.getPackage = getPackage;
  M.stars = stars;
  M.initials = initials;
  M.debounce = debounce;
  M.prefersReducedMotion = prefersReducedMotion;

  /* ------------------------------------------------------------------------
     Card templates
     ------------------------------------------------------------------------ */
  function departmentCard(dept, index, variant) {
    const detailed = variant === 'detailed';
    const highlights = detailed && dept.highlights
      ? '<ul class="dept-card__list">' + dept.highlights.map(function (h) { return '<li>' + icon('check') + '<span>' + escapeHtml(h) + '</span></li>'; }).join('') + '</ul>'
      : '';
    return '' +
      '<article class="dept-card' + (detailed ? ' dept-card--detailed' : '') + ' reveal" style="--reveal-delay:' + ((index % 4) * 70) + 'ms">' +
        '<div class="dept-card__top">' +
          '<span class="dept-card__icon dept-card__icon--' + (index % 3) + '">' + icon(dept.icon) + '</span>' +
          '<span class="dept-card__num" aria-hidden="true">' + pad(index + 1) + '</span>' +
        '</div>' +
        '<h3>' + escapeHtml(dept.name) + '</h3>' +
        '<p>' + escapeHtml(detailed ? dept.description : dept.short) + '</p>' +
        highlights +
        '<div class="dept-card__actions">' +
          '<a class="dept-card__link" href="doctors.html?department=' + encodeURIComponent(dept.id) + '">View Doctors ' + icon('arrow-right') + '</a>' +
          (detailed ? '<button class="btn btn--primary btn--sm" type="button" data-book data-department="' + escapeHtml(dept.id) + '">Book Appointment</button>' : '') +
        '</div>' +
      '</article>';
  }

  function doctorCard(doc, index) {
    const dept = getDepartment(doc.department);
    return '' +
      '<article class="doctor-card reveal" style="--reveal-delay:' + ((index % 4) * 70) + 'ms">' +
        '<div class="doctor-card__media">' +
          '<img src="' + escapeHtml(doc.image) + '" alt="Portrait of ' + escapeHtml(doc.name) + ' (fictional demo doctor)" width="1024" height="1024" loading="lazy">' +
          '<span class="availability-badge"><span class="availability-badge__dot"></span>' + escapeHtml(doc.availability) + '</span>' +
        '</div>' +
        '<div class="doctor-card__body">' +
          '<span class="doctor-card__dept">' + escapeHtml(dept ? dept.name : 'Specialist') + '</span>' +
          '<h3 class="doctor-card__name">' + escapeHtml(doc.name) + '</h3>' +
          '<p class="doctor-card__qual">' + escapeHtml(doc.qualification) + '</p>' +
          '<p class="doctor-card__spec">' + escapeHtml(doc.specialization) + '</p>' +
          '<dl class="doctor-card__meta">' +
            '<div><dt>Experience</dt><dd>' + doc.experience + ' years</dd></div>' +
            '<div><dt>Consultation fee</dt><dd class="doctor-card__fee">' + money(doc.fee) + ' <small>(sample)</small></dd></div>' +
          '</dl>' +
          '<div class="doctor-card__actions">' +
            '<button type="button" class="btn btn--primary btn--sm btn--block" data-book data-doctor="' + escapeHtml(doc.id) + '">Book Appointment</button>' +
            '<button type="button" class="btn btn--outline btn--sm btn--block" data-doctor-profile="' + escapeHtml(doc.id) + '">View Profile</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function packageCard(pkg, index) {
    const preview = pkg.tests.slice(0, 4).map(function (t) { return '<li>' + icon('check') + '<span>' + escapeHtml(t) + '</span></li>'; }).join('');
    const more = pkg.tests.length > 4 ? '<li class="package-card__more">+ ' + (pkg.tests.length - 4) + ' more tests</li>' : '';
    return '' +
      '<article class="package-card' + (pkg.featured ? ' package-card--featured' : '') + ' reveal" style="--reveal-delay:' + ((index % 3) * 80) + 'ms">' +
        '<div class="package-card__head">' +
          '<span class="package-card__icon">' + icon(pkg.icon) + '</span>' +
          (pkg.featured ? '<span class="package-card__flag">Most popular (demo)</span>' : '') +
        '</div>' +
        '<h3>' + escapeHtml(pkg.name) + '</h3>' +
        '<p class="package-card__tagline">' + escapeHtml(pkg.tagline) + '</p>' +
        '<div class="package-card__price"><strong>' + money(pkg.price) + '</strong><span>sample price</span></div>' +
        '<p class="package-card__includes">Includes</p>' +
        '<ul class="package-card__tests">' + preview + more + '</ul>' +
        '<div class="package-card__actions">' +
          '<button type="button" class="btn btn--primary btn--sm" data-book data-package="' + escapeHtml(pkg.id) + '">Book Package</button>' +
          '<button type="button" class="btn btn--outline btn--sm" data-package-details="' + escapeHtml(pkg.id) + '">View Details</button>' +
        '</div>' +
        '<p class="package-card__note">Demo package and sample price only. Not a real offer.</p>' +
      '</article>';
  }

  function facilityCard(facility, index) {
    return '' +
      '<article class="facility-card reveal" style="--reveal-delay:' + ((index % 4) * 70) + 'ms">' +
        '<span class="facility-card__num" aria-hidden="true">' + pad(index + 1) + '</span>' +
        '<span class="facility-card__icon">' + icon(facility.icon) + '</span>' +
        '<h3>' + escapeHtml(facility.name) + '</h3>' +
        '<p>' + escapeHtml(facility.desc) + '</p>' +
      '</article>';
  }

  function testimonialCard(t, index) {
    return '' +
      '<article class="testimonial-card reveal" style="--reveal-delay:' + ((index % 3) * 80) + 'ms">' +
        '<div class="testimonial-card__top">' + stars(t.rating) + '<span class="demo-tag">Demo</span></div>' +
        '<blockquote>&ldquo;' + escapeHtml(t.text) + '&rdquo;</blockquote>' +
        '<footer class="testimonial-card__author">' +
          '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(t.name)) + '</span>' +
          '<span><cite>' + escapeHtml(t.name) + '</cite><span>' + escapeHtml(t.role) + '</span></span>' +
        '</footer>' +
      '</article>';
  }

  M.departmentCard = departmentCard;
  M.doctorCard = doctorCard;
  M.packageCard = packageCard;
  M.facilityCard = facilityCard;
  M.testimonialCard = testimonialCard;

  /* ------------------------------------------------------------------------
     Toast notifications
     ------------------------------------------------------------------------ */
  let toastRegion = null;

  function ensureToastRegion() {
    if (toastRegion && document.body.contains(toastRegion)) return toastRegion;
    toastRegion = document.createElement('div');
    toastRegion.className = 'toast-region';
    toastRegion.setAttribute('role', 'status');
    toastRegion.setAttribute('aria-live', 'polite');
    toastRegion.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastRegion);
    return toastRegion;
  }

  function toast(message, type, title) {
    const region = ensureToastRegion();
    type = type || 'info';
    const iconName = type === 'success' ? 'badge-check' : type === 'error' ? 'alert' : type === 'warning' ? 'alert' : 'info';
    const el = document.createElement('div');
    el.className = 'toast toast--' + type;
    el.innerHTML = '' +
      '<span class="toast__icon">' + icon(iconName) + '</span>' +
      '<div class="toast__content">' +
        (title ? '<strong>' + escapeHtml(title) + '</strong>' : '') +
        '<p>' + escapeHtml(message) + '</p>' +
      '</div>' +
      '<button class="toast__close" type="button" aria-label="Dismiss notification">' + icon('x') + '</button>';
    region.appendChild(el);
    const remove = function () {
      if (el.classList.contains('is-leaving')) return;
      el.classList.add('is-leaving');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    };
    el.querySelector('.toast__close').addEventListener('click', remove);
    setTimeout(remove, 5200);
  }

  M.toast = toast;

  /* ------------------------------------------------------------------------
     Modal dialog
     ------------------------------------------------------------------------ */
  let modal = null;
  let modalDialog = null;
  let modalTitleEl = null;
  let modalBodyEl = null;
  let modalOpen = false;
  let modalLastFocus = null;
  let modalCloseTimer = null;

  function ensureModal() {
    if (modal && document.body.contains(modal)) return;
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'appModal';
    modal.hidden = true;
    modal.innerHTML = '' +
      '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="appModalTitle" tabindex="-1">' +
        '<header class="modal__header">' +
          '<div>' +
            '<span class="modal__kicker">Medicare Hospital &middot; Demo</span>' +
            '<h2 class="modal__title" id="appModalTitle"></h2>' +
          '</div>' +
          '<button class="modal__close" type="button" aria-label="Close dialog" data-modal-close>' + icon('x') + '</button>' +
        '</header>' +
        '<div class="modal__body" id="appModalBody"></div>' +
      '</div>';
    document.body.appendChild(modal);
    modalDialog = modal.querySelector('.modal__dialog');
    modalTitleEl = modal.querySelector('.modal__title');
    modalBodyEl = modal.querySelector('.modal__body');
    // Close when the backdrop or the header close button is clicked.
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-modal-close]')) closeModal();
    });
  }

  function getFocusable(container) {
    const selector = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(container.querySelectorAll(selector)).filter(function (el) {
      return el.getClientRects().length > 0 && el.getAttribute('aria-hidden') !== 'true';
    });
  }

  function openDialog(opts) {
    ensureModal();
    opts = opts || {};
    clearTimeout(modalCloseTimer);
    if (!modalOpen) {
      modalLastFocus = opts.trigger || document.activeElement;
    }
    modalTitleEl.textContent = opts.title || 'Details';
    modalBodyEl.innerHTML = opts.html || '';
    modalDialog.className = 'modal__dialog' + (opts.size ? ' modal__dialog--' + opts.size : '');
    modalBodyEl.scrollTop = 0;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalOpen = true;
    // Two frames let the browser apply the hidden -> visible change before transition.
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (modalOpen) modal.classList.add('is-open');
      });
    });
    window.setTimeout(function () {
      if (!modalOpen) return;
      const auto = modalDialog.querySelector('[data-autofocus]');
      const target = auto || modalDialog;
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    }, 80);
    document.dispatchEvent(new CustomEvent('medicare:modal-opened', {
      detail: { dialog: modalDialog, body: modalBodyEl, trigger: opts.trigger || null }
    }));
  }

  function closeModal(restoreFocus) {
    if (!modalOpen || !modal) return;
    modalOpen = false;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    const shouldRestore = restoreFocus !== false;
    const focusTarget = modalLastFocus;
    modalCloseTimer = window.setTimeout(function () {
      if (modalOpen) return;
      modal.hidden = true;
      modalBodyEl.innerHTML = '';
    }, 260);
    if (shouldRestore && focusTarget && document.contains(focusTarget)) {
      try { focusTarget.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    document.dispatchEvent(new CustomEvent('medicare:modal-closed'));
  }

  M.openDialog = openDialog;
  M.closeModal = closeModal;

  document.addEventListener('keydown', function (e) {
    if (!modalOpen || !modal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusable(modalDialog);
      if (!items.length) { e.preventDefault(); modalDialog.focus(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || active === modalDialog || !modalDialog.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Package details modal (shared by homepage and services page)
     ------------------------------------------------------------------------ */
  function openPackageDetails(packageId, trigger) {
    const pkg = getPackage(packageId);
    if (!pkg) return;
    const tests = pkg.tests.map(function (t) { return '<li>' + icon('check') + '<span>' + escapeHtml(t) + '</span></li>'; }).join('');
    const dept = getDepartment(pkg.departmentId);
    const html = '' +
      '<div class="package-modal">' +
        '<div class="package-modal__head">' +
          '<span class="package-modal__icon">' + icon(pkg.icon) + '</span>' +
          '<div>' +
            '<h3>' + escapeHtml(pkg.name) + '</h3>' +
            '<p>' + escapeHtml(pkg.tagline) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="package-modal__price">' +
          '<strong>' + money(pkg.price) + '</strong><span>sample price &middot; demo package</span>' +
        '</div>' +
        '<div class="package-modal__grid">' +
          '<div>' +
            '<h4>Tests and consultations included</h4>' +
            '<ul class="check-list check-list--compact">' + tests + '</ul>' +
          '</div>' +
          '<div class="package-modal__aside">' +
            '<div class="info-tile"><span class="info-tile__label">' + icon('clock') + 'Duration</span><strong>' + escapeHtml(pkg.duration) + '</strong></div>' +
            '<div class="info-tile"><span class="info-tile__label">' + icon('user') + 'Best for</span><strong>' + escapeHtml(pkg.bestFor) + '</strong></div>' +
            '<div class="info-tile"><span class="info-tile__label">' + icon('info') + 'Preparation (sample)</span><strong>' + escapeHtml(pkg.prep) + '</strong></div>' +
            (dept ? '<div class="info-tile"><span class="info-tile__label">' + icon('stethoscope') + 'Related department</span><strong>' + escapeHtml(dept.name) + '</strong></div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="demo-callout">' + icon('info') + '<p><strong>Demo content only.</strong> This package, its tests and its price are fictional examples. They are not a real hospital offering or medical advice. Talk to a qualified doctor before any health check.</p></div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn--primary" data-book data-package="' + escapeHtml(pkg.id) + '">' + icon('calendar') + 'Book Package</button>' +
          '<button type="button" class="btn btn--outline" data-close-modal>Close</button>' +
        '</div>' +
      '</div>';
    openDialog({ title: 'Health checkup package', size: 'lg', html: html, trigger: trigger });
  }

  /* ------------------------------------------------------------------------
     Dynamic section rendering
     ------------------------------------------------------------------------ */
  function renderDynamicSections() {
    const grids = document.querySelectorAll('[data-grid]');
    Array.prototype.forEach.call(grids, function (grid) {
      const type = grid.getAttribute('data-grid');
      const limit = parseInt(grid.getAttribute('data-limit') || '0', 10);
      let html = '';
      if (type === 'departments') {
        const items = limit ? D.departments.slice(0, limit) : D.departments;
        html = items.map(function (d, i) { return departmentCard(d, i, grid.getAttribute('data-variant') || 'compact'); }).join('');
      } else if (type === 'doctors') {
        let items = D.doctors.filter(function (d) { return grid.getAttribute('data-featured') === 'true' ? d.featured : true; });
        if (limit) items = items.slice(0, limit);
        html = items.map(function (d, i) { return doctorCard(d, i); }).join('');
      } else if (type === 'packages') {
        const items = limit ? D.packages.slice(0, limit) : D.packages;
        html = items.map(function (p, i) { return packageCard(p, i); }).join('');
      } else if (type === 'facilities') {
        const items = limit ? D.facilities.slice(0, limit) : D.facilities;
        html = items.map(function (f, i) { return facilityCard(f, i); }).join('');
      } else if (type === 'testimonials') {
        const items = limit ? D.testimonials.slice(0, limit) : D.testimonials;
        html = items.map(function (t, i) { return testimonialCard(t, i); }).join('');
      } else if (type === 'services') {
        html = (D.services || []).map(function (s, i) {
          let action = '';
          const a = s.action || {};
          if (a.type === 'book') {
            action = '<button type="button" class="btn btn--outline btn--sm" data-book' + (a.packageId ? ' data-package="' + escapeHtml(a.packageId) + '"' : '') + '>' + escapeHtml(a.label) + ' ' + icon('arrow-right') + '</button>';
          } else if (a.href) {
            action = '<a class="btn btn--outline btn--sm" href="' + escapeHtml(a.href) + '">' + escapeHtml(a.label) + ' ' + icon('arrow-right') + '</a>';
          }
          return '' +
            '<article class="service-card reveal" style="--reveal-delay:' + ((i % 3) * 80) + 'ms">' +
              '<div class="service-card__top"><span class="service-card__icon">' + icon(s.icon) + '</span><span class="service-card__num" aria-hidden="true">' + pad(i + 1) + '</span></div>' +
              '<h3>' + escapeHtml(s.name) + '</h3>' +
              '<p class="service-card__summary">' + escapeHtml(s.summary) + '</p>' +
              '<ul class="service-card__points">' + s.points.map(function (p) { return '<li>' + icon('check') + '<span>' + escapeHtml(p) + '</span></li>'; }).join('') + '</ul>' +
              (action ? '<div class="service-card__action">' + action + '</div>' : '') +
            '</article>';
        }).join('');
      }
      grid.innerHTML = html;
    });

    // Quick info cards (homepage)
    document.querySelectorAll('[data-quick-info]').forEach(function (grid) {
      grid.innerHTML = (D.quickInfo || []).map(function (q, i) {
        return '' +
          '<article class="quick-card reveal" style="--reveal-delay:' + (i * 70) + 'ms">' +
            '<span class="quick-card__icon">' + icon(q.icon) + '</span>' +
            '<div><h3>' + escapeHtml(q.title) + '</h3><p>' + escapeHtml(q.text) + '</p></div>' +
          '</article>';
      }).join('');
    });

    // Fill placeholder hospital details from one source of truth
    const h = D.hospital || {};
    document.querySelectorAll('[data-hospital]').forEach(function (el) {
      const key = el.getAttribute('data-hospital');
      if (Object.prototype.hasOwnProperty.call(h, key)) el.textContent = h[key];
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function bindRevealObservers() {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    }
    document.querySelectorAll('.reveal:not([data-reveal-bound])').forEach(function (el) {
      el.setAttribute('data-reveal-bound', '1');
      revealObserver.observe(el);
    });
  }

  M.refreshReveal = bindRevealObservers;

  /* ------------------------------------------------------------------------
     Header: sticky state, mobile menu, smooth in-page scrolling
     ------------------------------------------------------------------------ */
  let menuOpen = false;
  let navToggleEl = null;
  let navMenuEl = null;

  function setMobileMenu(open) {
    if (!navToggleEl || !navMenuEl) return;
    menuOpen = open;
    navToggleEl.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggleEl.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navMenuEl.classList.toggle('is-open', open);
  }

  function initHeader() {
    const header = document.getElementById('siteHeader');
    navToggleEl = document.getElementById('navToggle');
    navMenuEl = document.getElementById('primaryMenu');

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 6);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (navToggleEl && navMenuEl) {
      navToggleEl.addEventListener('click', function () { setMobileMenu(!menuOpen); });
      navMenuEl.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMobileMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuOpen) {
          setMobileMenu(false);
          navToggleEl.focus();
        }
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 991 && menuOpen) setMobileMenu(false);
      });
      document.addEventListener('click', function (e) {
        if (menuOpen && !navMenuEl.contains(e.target) && !navToggleEl.contains(e.target)) setMobileMenu(false);
      });
    }

    // Smooth scroll for same-page anchors with room for the sticky navbar.
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      setMobileMenu(false);
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', href);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Delegated actions: Book Appointment, close dialog, package details
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    const bookBtn = e.target.closest('[data-book]');
    if (bookBtn) {
      e.preventDefault();
      if (window.MedicareAppointments && typeof window.MedicareAppointments.open === 'function') {
        window.MedicareAppointments.open({
          doctorId: bookBtn.getAttribute('data-doctor') || '',
          departmentId: bookBtn.getAttribute('data-department') || '',
          packageId: bookBtn.getAttribute('data-package') || '',
          trigger: bookBtn
        });
      } else {
        window.location.href = 'appointments.html';
      }
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      e.preventDefault();
      closeModal();
      return;
    }

    const detailsBtn = e.target.closest('[data-package-details]');
    if (detailsBtn) {
      e.preventDefault();
      openPackageDetails(detailsBtn.getAttribute('data-package-details'), detailsBtn);
    }
  });

  /* ------------------------------------------------------------------------
     Contact form (frontend demo only — no email is sent)
     ------------------------------------------------------------------------ */
  const CONTACT_KEY = 'medicare_contact_submissions_v1';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function readStore(key) {
    try {
      const raw = window.localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) { return false; }
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const successBox = document.getElementById('contactSuccess');
    const submitBtn = form.querySelector('[type="submit"]');
    const submitLabel = submitBtn ? submitBtn.querySelector('.btn__label') : null;

    // Pre-select a subject from links such as contact.html?subject=billing
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get('subject');
    const subjectSelect = form.querySelector('#contactSubject');
    if (subjectParam && subjectSelect) {
      const match = Array.prototype.some.call(subjectSelect.options, function (o) { return o.value === subjectParam; });
      if (match) subjectSelect.value = subjectParam;
    }

    function setError(name, message) {
      const err = form.querySelector('[data-error-for="' + name + '"]');
      const input = form.elements[name];
      if (err) err.textContent = message || '';
      if (input && input.setAttribute) {
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        const field = input.closest('.field');
        if (field) field.classList.toggle('has-error', Boolean(message));
      }
    }

    function validate() {
      const errors = {};
      const name = form.elements.contactName.value.trim();
      const email = form.elements.contactEmail.value.trim();
      const phone = form.elements.contactPhone.value.trim();
      const subject = form.elements.contactSubject.value;
      const message = form.elements.contactMessage.value.trim();
      if (!name) errors.contactName = 'Please enter your full name.';
      else if (name.length < 2 || name.length > 60) errors.contactName = 'Please enter 2 to 60 characters.';
      if (!email) errors.contactEmail = 'Please enter your email address.';
      else if (!EMAIL_RE.test(email)) errors.contactEmail = 'Enter a valid email address, such as name@example.com.';
      if (phone && (!/^[+()\-.\s\d]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) errors.contactPhone = 'Enter a valid phone number or leave this field empty.';
      if (!subject) errors.contactSubject = 'Please choose a subject.';
      if (!message) errors.contactMessage = 'Please enter your message.';
      else if (message.length < 10) errors.contactMessage = 'Please add at least 10 characters.';
      else if (message.length > 800) errors.contactMessage = 'Please keep your message under 800 characters.';
      return errors;
    }

    ['contactName', 'contactEmail', 'contactPhone', 'contactSubject', 'contactMessage'].forEach(function (name) {
      const input = form.elements[name];
      if (!input) return;
      const clear = function () { setError(name, ''); };
      input.addEventListener('input', clear);
      input.addEventListener('change', clear);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.dataset.submitting === '1') return;
      const errors = validate();
      Object.keys({ contactName: 1, contactEmail: 1, contactPhone: 1, contactSubject: 1, contactMessage: 1 }).forEach(function (name) {
        setError(name, errors[name] || '');
      });
      const keys = Object.keys(errors);
      if (keys.length) {
        const first = form.elements[keys[0]];
        if (first && first.focus) first.focus();
        toast(keys.length === 1 ? errors[keys[0]] : 'Please fix the ' + keys.length + ' highlighted fields.', 'error', 'Check your message');
        return;
      }
      if (successBox) successBox.hidden = true;
      form.dataset.submitting = '1';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.classList.add('is-loading'); }
      if (submitLabel) submitLabel.textContent = 'Saving demo message…';

      window.setTimeout(function () {
        const submission = {
          id: 'MSG-' + Date.now().toString(36).toUpperCase(),
          name: form.elements.contactName.value.trim(),
          email: form.elements.contactEmail.value.trim(),
          phone: form.elements.contactPhone.value.trim(),
          subject: form.elements.contactSubject.value,
          message: form.elements.contactMessage.value.trim(),
          createdAt: new Date().toISOString(),
          demo: true
        };
        const all = readStore(CONTACT_KEY);
        all.unshift(submission);
        const saved = writeStore(CONTACT_KEY, all);

        form.reset();
        form.dataset.submitting = '0';
        if (submitBtn) { submitBtn.disabled = false; submitBtn.classList.remove('is-loading'); }
        if (submitLabel) submitLabel.textContent = 'Send demo message';
        if (successBox) {
          successBox.hidden = false;
          const msg = successBox.querySelector('[data-contact-success-text]');
          if (msg) {
            msg.textContent = saved
              ? 'Thanks, ' + submission.name.split(' ')[0] + '. Your demo message was saved in this browser only. No email was sent and no hospital team received it.'
              : 'Thanks, ' + submission.name.split(' ')[0] + '. This is a demo confirmation. Your browser blocked local storage, so the message was not saved.';
          }
          try { successBox.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' }); } catch (err) { /* ignore */ }
        }
        toast(saved ? 'Demo message saved in this browser. No email was sent.' : 'Demo message validated. Local storage is not available.', saved ? 'success' : 'warning', 'Message submitted (demo)');
      }, 650);
    });
  }

  /* ------------------------------------------------------------------------
     App start
     ------------------------------------------------------------------------ */
  function initApp() {
    renderDynamicSections();
    initHeader();
    bindRevealObservers();
    initContactForm();

    const yearEls = document.querySelectorAll('[data-year]');
    yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // Optional: open the booking dialog directly with appointments.html?book=1
    if (new URLSearchParams(window.location.search).get('book') === '1' && window.MedicareAppointments && typeof window.MedicareAppointments.open === 'function') {
      window.setTimeout(function () { window.MedicareAppointments.open({}); }, 250);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();

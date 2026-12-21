/* ==========================================================================
   MEDICARE HOSPITAL — Patient appointment dashboard (frontend demo)
   Reads demo appointments from localStorage via MedicareAppointments.
   ========================================================================== */
(function () {
  'use strict';

  const D = window.MedicareData || {};
  const M = window.Medicare || {};
  const A = window.MedicareAppointments;
  if (!D.doctors || !A) return;

  const root = document.getElementById('dashboardApp');
  if (!root) return;

  const state = { filter: 'all' };
  const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' }
  ];

  function pad(n) { return String(n).padStart(2, '0'); }
  function todayISO() {
    const n = new Date();
    return n.getFullYear() + '-' + pad(n.getMonth() + 1) + '-' + pad(n.getDate());
  }

  function displayStatus(appt) {
    if (appt.status === 'cancelled') return { key: 'cancelled', label: 'Cancelled (Demo)' };
    if (appt.date < todayISO()) return { key: 'completed', label: 'Completed (Demo)' };
    return { key: 'upcoming', label: 'Confirmed (Demo)' };
  }

  function formatLongDate(iso) {
    const d = M.parseISO ? M.parseISO(iso) : null;
    if (!d) return iso || '—';
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }

  function formatShortDate(iso) {
    const d = M.parseISO ? M.parseISO(iso) : null;
    if (!d) return iso || '—';
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatStamp(iso) {
    const d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function initials(name) {
    return String(name || '').replace(/^Dr\.\s*/i, '').split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }

  function sortAppointments(list) {
    return list.slice().sort(function (a, b) {
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }

  function filteredList(list) {
    if (state.filter === 'all') return list;
    return list.filter(function (a) { return displayStatus(a).key === state.filter; });
  }

  function emptyStateHtml(filter) {
    const messages = {
      all: { title: 'No demo appointments yet', text: 'Book a demo appointment above or from the booking button. Your bookings will appear here and stay in this browser.' },
      upcoming: { title: 'No upcoming demo appointments', text: 'You have no confirmed demo appointments coming up. Book a new one to see it here.' },
      completed: { title: 'No completed demo appointments', text: 'Demo appointments move here automatically after their date has passed.' },
      cancelled: { title: 'No cancelled demo appointments', text: 'Demo appointments that you cancel will be listed here for your records.' }
    };
    const m = messages[filter] || messages.all;
    return '' +
      '<div class="dash-empty">' +
        '<span class="dash-empty__icon">' + M.icon('calendar') + '</span>' +
        '<h3>' + m.title + '</h3>' +
        '<p>' + m.text + '</p>' +
        '<button type="button" class="btn btn--primary" data-book>' + M.icon('calendar') + 'Book an appointment</button>' +
      '</div>';
  }

  function appointmentCardHtml(appt, index) {
    const ds = displayStatus(appt);
    const doc = D.doctors.find(function (d) { return d.id === appt.doctorId; });
    const img = doc ? doc.image : appt.doctorImage;
    return '' +
      '<article class="appt-card reveal" style="--reveal-delay:' + ((index % 4) * 60) + 'ms" data-appt-id="' + M.escapeHtml(appt.id) + '">' +
        '<div class="appt-card__top">' +
          '<span class="appt-card__id">' + M.icon('badge-check') + M.escapeHtml(appt.id) + '</span>' +
          '<span class="status-pill status-pill--' + ds.key + '">' + ds.label + '</span>' +
        '</div>' +
        '<div class="appt-card__doctor">' +
          (img ? '<img src="' + M.escapeHtml(img) + '" alt="" width="64" height="64" loading="lazy">' : '<span class="appt-card__avatar" aria-hidden="true">' + M.escapeHtml(initials(appt.doctorName)) + '</span>') +
          '<div>' +
            '<h3>' + M.escapeHtml(appt.doctorName) + '</h3>' +
            '<p>' + M.escapeHtml(appt.doctorSpecialization || 'Specialist') + ' &middot; ' + M.escapeHtml(appt.departmentName) + '</p>' +
          '</div>' +
        '</div>' +
        '<dl class="appt-card__meta">' +
          '<div><dt>' + M.icon('calendar') + 'Date</dt><dd>' + M.escapeHtml(formatShortDate(appt.date)) + '</dd></div>' +
          '<div><dt>' + M.icon('clock') + 'Time</dt><dd>' + M.escapeHtml(appt.timeSlot) + '</dd></div>' +
          '<div><dt>' + M.icon('user') + 'Patient</dt><dd>' + M.escapeHtml(appt.patientName) + '</dd></div>' +
          '<div><dt>' + M.icon('card') + 'Fee</dt><dd>' + M.money(appt.fee) + ' <small>(sample)</small></dd></div>' +
        '</dl>' +
        '<div class="appt-card__actions">' +
          '<button type="button" class="btn btn--outline btn--sm" data-appt-view="' + M.escapeHtml(appt.id) + '">' + M.icon('eye', '') + 'View Details</button>' +
          (ds.key === 'upcoming'
            ? '<button type="button" class="btn btn--danger-ghost btn--sm" data-appt-cancel="' + M.escapeHtml(appt.id) + '">' + M.icon('trash') + 'Cancel Appointment</button>'
            : '') +
        '</div>' +
      '</article>';
  }

  function render() {
    const all = sortAppointments(A.list());
    const counts = { all: all.length, upcoming: 0, completed: 0, cancelled: 0 };
    all.forEach(function (a) { counts[displayStatus(a).key] += 1; });
    const visible = filteredList(all);

    // Keep focus on the filter button if the user was using it.
    const activeEl = document.activeElement;
    const activeFilter = activeEl && activeEl.getAttribute && activeEl.getAttribute('data-dash-filter');

    let html = '' +
      '<div class="dash-stats" aria-label="Demo appointment totals">' +
        '<div class="dash-stat">' +
          '<span class="dash-stat__icon">' + M.icon('calendar') + '</span>' +
          '<div><span class="dash-stat__value">' + counts.all + '</span><span class="dash-stat__label">Total bookings (demo)</span></div>' +
        '</div>' +
        '<div class="dash-stat dash-stat--upcoming">' +
          '<span class="dash-stat__icon">' + M.icon('clock') + '</span>' +
          '<div><span class="dash-stat__value">' + counts.upcoming + '</span><span class="dash-stat__label">Upcoming (demo)</span></div>' +
        '</div>' +
        '<div class="dash-stat dash-stat--cancelled">' +
          '<span class="dash-stat__icon">' + M.icon('x') + '</span>' +
          '<div><span class="dash-stat__value">' + counts.cancelled + '</span><span class="dash-stat__label">Cancelled (demo)</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="dash-toolbar">' +
        '<div class="dash-tabs" role="group" aria-label="Filter demo appointments">' +
          FILTERS.map(function (f) {
            return '<button type="button" class="dash-tab' + (state.filter === f.id ? ' is-active' : '') + '" data-dash-filter="' + f.id + '" aria-pressed="' + (state.filter === f.id ? 'true' : 'false') + '">' +
              M.escapeHtml(f.label) + ' <span class="dash-tab__count">' + counts[f.id] + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="dash-toolbar__note">' + M.icon('shield') + 'Saved in this browser only &middot; no real hospital records</p>' +
      '</div>';

    if (visible.length === 0) {
      html += emptyStateHtml(state.filter);
    } else {
      html += '<div class="dash-list" role="list">' + visible.map(function (appt, i) {
        return '<div role="listitem">' + appointmentCardHtml(appt, i) + '</div>';
      }).join('') + '</div>';
    }

    root.innerHTML = html;
    if (M.refreshReveal) M.refreshReveal();

    if (activeFilter) {
      const btn = root.querySelector('[data-dash-filter="' + activeFilter + '"]');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------------
     Details dialog
     ------------------------------------------------------------------------ */
  function showDetails(id) {
    const appt = A.get(id);
    if (!appt) { M.toast('That demo appointment could not be found.', 'error'); render(); return; }
    const ds = displayStatus(appt);
    const html = '' +
      '<div class="appt-detail">' +
        '<div class="appt-detail__head">' +
          '<span class="appt-card__id">' + M.icon('badge-check') + M.escapeHtml(appt.id) + '</span>' +
          '<span class="status-pill status-pill--' + ds.key + '">' + ds.label + '</span>' +
        '</div>' +
        '<div class="appt-detail__doctor">' +
          (appt.doctorImage ? '<img src="' + M.escapeHtml(appt.doctorImage) + '" alt="" width="72" height="72">' : '') +
          '<div><h3>' + M.escapeHtml(appt.doctorName) + '</h3><p>' + M.escapeHtml(appt.doctorSpecialization || 'Specialist') + ' &middot; ' + M.escapeHtml(appt.departmentName) + '</p></div>' +
        '</div>' +
        '<dl class="confirm-grid">' +
          '<div><dt>Patient name</dt><dd>' + M.escapeHtml(appt.patientName) + '</dd></div>' +
          '<div><dt>Booking status</dt><dd>' + M.escapeHtml(ds.label) + '</dd></div>' +
          '<div><dt>Email</dt><dd>' + M.escapeHtml(appt.email) + '</dd></div>' +
          '<div><dt>Mobile</dt><dd>' + M.escapeHtml(appt.mobile) + '</dd></div>' +
          '<div><dt>Department</dt><dd>' + M.escapeHtml(appt.departmentName) + '</dd></div>' +
          '<div><dt>Doctor</dt><dd>' + M.escapeHtml(appt.doctorName) + '</dd></div>' +
          '<div><dt>Appointment date</dt><dd>' + M.escapeHtml(formatLongDate(appt.date)) + '</dd></div>' +
          '<div><dt>Appointment time</dt><dd>' + M.escapeHtml(appt.timeSlot) + '</dd></div>' +
          '<div><dt>Consultation fee</dt><dd>' + M.money(appt.fee) + ' <small>(sample)</small></dd></div>' +
          (appt.packageName ? '<div><dt>Package</dt><dd>' + M.escapeHtml(appt.packageName) + ' <small>(demo)</small></dd></div>' : '') +
          '<div><dt>Requested on</dt><dd>' + M.escapeHtml(formatStamp(appt.createdAt)) + '</dd></div>' +
          (appt.cancelledAt ? '<div><dt>Cancelled on</dt><dd>' + M.escapeHtml(formatStamp(appt.cancelledAt)) + '</dd></div>' : '') +
        '</dl>' +
        '<div class="appt-detail__reason"><span>Reason for visit</span><p>' + M.escapeHtml(appt.reason) + '</p></div>' +
        '<div class="demo-callout demo-callout--compact">' + M.icon('info') + '<p><strong>Demo record only.</strong> This is not a real hospital appointment. It is stored only in this browser and can be removed by clearing browser data.</p></div>' +
        '<div class="modal-actions">' +
          (ds.key === 'upcoming' ? '<button type="button" class="btn btn--danger-ghost" data-appt-cancel="' + M.escapeHtml(appt.id) + '">' + M.icon('trash') + 'Cancel Appointment</button>' : '') +
          '<button type="button" class="btn btn--outline" data-close-modal>Close</button>' +
        '</div>' +
      '</div>';
    M.openDialog({ title: 'Appointment details', size: 'lg', html: html, trigger: document.activeElement });
  }

  /* ------------------------------------------------------------------------
     Cancel confirmation dialog
     ------------------------------------------------------------------------ */
  function confirmCancel(id) {
    const appt = A.get(id);
    if (!appt) { M.toast('That demo appointment could not be found.', 'error'); render(); return; }
    if (displayStatus(appt).key !== 'upcoming') {
      M.toast('Only upcoming demo appointments can be cancelled.', 'warning');
      return;
    }
    const html = '' +
      '<div class="cancel-dialog">' +
        '<span class="cancel-dialog__icon">' + M.icon('trash') + '</span>' +
        '<h3>Cancel this demo appointment?</h3>' +
        '<p>You are about to cancel the demo booking <strong>' + M.escapeHtml(appt.id) + '</strong> with ' + M.escapeHtml(appt.doctorName) + ' on <strong>' + M.escapeHtml(formatShortDate(appt.date)) + '</strong> at <strong>' + M.escapeHtml(appt.timeSlot) + '</strong>.</p>' +
        '<div class="demo-callout demo-callout--compact">' + M.icon('info') + '<p>This only changes the demo record in this browser. No real hospital appointment exists or will be affected.</p></div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn--danger" data-confirm-cancel="' + M.escapeHtml(appt.id) + '">' + M.icon('trash') + 'Yes, cancel appointment</button>' +
          '<button type="button" class="btn btn--outline" data-close-modal>Keep appointment</button>' +
        '</div>' +
      '</div>';
    M.openDialog({ title: 'Cancel appointment', size: 'sm', html: html, trigger: document.activeElement });
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */
  root.addEventListener('click', function (e) {
    const filterBtn = e.target.closest('[data-dash-filter]');
    if (filterBtn) {
      state.filter = filterBtn.getAttribute('data-dash-filter');
      render();
      return;
    }
    const viewBtn = e.target.closest('[data-appt-view]');
    if (viewBtn) {
      showDetails(viewBtn.getAttribute('data-appt-view'));
      return;
    }
    const cancelBtn = e.target.closest('[data-appt-cancel]');
    if (cancelBtn) {
      confirmCancel(cancelBtn.getAttribute('data-appt-cancel'));
    }
  });

  // Cancel buttons also appear inside modal dialogs, so listen on document.
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-confirm-cancel]');
    if (!btn) return;
    const id = btn.getAttribute('data-confirm-cancel');
    const ok = A.cancel(id);
    M.closeModal();
    if (ok) {
      state.filter = 'all';
      render();
      M.toast('Demo appointment ' + id + ' was cancelled and saved in this browser.', 'success', 'Appointment cancelled (demo)');
    } else {
      M.toast('The demo appointment could not be cancelled. Please try again.', 'error');
    }
  });

  document.addEventListener('medicare:appointments-updated', function () {
    // Re-render when the dialog closes, so focus returns cleanly to the page.
    if (document.body.classList.contains('modal-open')) {
      window.setTimeout(function () { if (!document.body.classList.contains('modal-open')) render(); }, 60);
    } else {
      render();
    }
  });

  // Refresh after any dialog closes, so bookings made in the modal show up.
  document.addEventListener('medicare:modal-closed', function () {
    render();
  });

  window.addEventListener('storage', function (e) {
    if (e.key === A.STORAGE_KEY) render();
  });

  function init() {
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ==========================================================================
   MEDICARE HOSPITAL — Doctor directory, search, filters and profile dialog
   All profiles, credentials, fees and availability are fictional demo data.
   ========================================================================== */
(function () {
  'use strict';

  const D = window.MedicareData || {};
  const M = window.Medicare || {};
  if (!D.doctors || !M.openDialog) return;

  const state = {
    q: '',
    department: '',
    specialization: '',
    sort: 'featured'
  };

  function byId(id) { return document.getElementById(id); }

  function getDoctors() {
    const term = state.q.trim().toLowerCase();
    let list = D.doctors.filter(function (doc) {
      if (term && doc.name.toLowerCase().indexOf(term) === -1) return false;
      if (state.department && doc.department !== state.department) return false;
      if (state.specialization && doc.specialization !== state.specialization) return false;
      return true;
    });

    list = list.slice();
    switch (state.sort) {
      case 'exp-desc':
        list.sort(function (a, b) { return b.experience - a.experience || a.name.localeCompare(b.name); });
        break;
      case 'exp-asc':
        list.sort(function (a, b) { return a.experience - b.experience || a.name.localeCompare(b.name); });
        break;
      case 'fee-asc':
        list.sort(function (a, b) { return a.fee - b.fee || a.name.localeCompare(b.name); });
        break;
      case 'name-asc':
        list.sort(function (a, b) { return a.name.localeCompare(b.name); });
        break;
      default:
        // Recommended demo order: featured profiles first, then data order.
        list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    }
    return list;
  }

  function renderDirectory() {
    const grid = byId('doctorGrid');
    const results = byId('doctorResults');
    const empty = byId('doctorEmpty');
    if (!grid) return;

    const list = getDoctors();
    grid.innerHTML = list.map(function (doc, i) { return M.doctorCard(doc, i); }).join('');
    if (results) {
      results.textContent = list.length === D.doctors.length
        ? 'Showing all ' + D.doctors.length + ' demo doctors'
        : 'Showing ' + list.length + ' of ' + D.doctors.length + ' demo doctors';
    }
    if (empty) empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    if (M.refreshReveal) M.refreshReveal();
  }

  function syncControls() {
    const search = byId('doctorSearch');
    const dept = byId('deptFilter');
    const spec = byId('specFilter');
    const sort = byId('sortFilter');
    if (search) search.value = state.q;
    if (dept) dept.value = state.department;
    if (spec) spec.value = state.specialization;
    if (sort) sort.value = state.sort;
  }

  function resetFilters(focusSearch) {
    state.q = '';
    state.department = '';
    state.specialization = '';
    state.sort = 'featured';
    syncControls();
    renderDirectory();
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    if (focusSearch) {
      const search = byId('doctorSearch');
      if (search) search.focus();
    }
  }

  function initDirectory() {
    const grid = byId('doctorGrid');
    if (!grid) return;

    const search = byId('doctorSearch');
    const dept = byId('deptFilter');
    const spec = byId('specFilter');
    const sort = byId('sortFilter');
    const reset = byId('clearDoctorFilters');
    const emptyReset = byId('emptyResetFilters');

    // Populate department filter
    if (dept) {
      dept.innerHTML = '<option value="">All departments</option>' + D.departments.map(function (d) {
        return '<option value="' + M.escapeHtml(d.id) + '">' + M.escapeHtml(d.name) + '</option>';
      }).join('');
    }
    // Populate specialization filter (unique values from the demo data)
    if (spec) {
      const specs = D.doctors.map(function (d) { return d.specialization; }).filter(function (value, index, arr) {
        return arr.indexOf(value) === index;
      }).sort(function (a, b) { return a.localeCompare(b); });
      spec.innerHTML = '<option value="">All specializations</option>' + specs.map(function (s) {
        return '<option value="' + M.escapeHtml(s) + '">' + M.escapeHtml(s) + '</option>';
      }).join('');
    }

    // Read optional query parameters (used by department cards)
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q') || '';
    const deptParam = params.get('department') || '';
    const specParam = params.get('specialization') || '';
    if (qParam) state.q = qParam.slice(0, 60);
    if (D.departments.some(function (d) { return d.id === deptParam; })) state.department = deptParam;
    if (D.doctors.some(function (d) { return d.specialization === specParam; })) state.specialization = specParam;
    syncControls();

    if (search) {
      const onSearch = M.debounce(function () {
        state.q = search.value;
        renderDirectory();
      }, 140);
      search.addEventListener('input', onSearch);
    }
    if (dept) dept.addEventListener('change', function () { state.department = dept.value; renderDirectory(); });
    if (spec) spec.addEventListener('change', function () { state.specialization = spec.value; renderDirectory(); });
    if (sort) sort.addEventListener('change', function () { state.sort = sort.value; renderDirectory(); });
    if (reset) reset.addEventListener('click', function () { resetFilters(true); });
    if (emptyReset) emptyReset.addEventListener('click', function () { resetFilters(true); });

    renderDirectory();
  }

  /* ------------------------------------------------------------------------
     Doctor profile dialog
     ------------------------------------------------------------------------ */
  function openProfile(doctorId, trigger) {
    const doc = D.doctors.find(function (d) { return d.id === doctorId; });
    if (!doc) return;
    const dept = D.departments.find(function (d) { return d.id === doc.department; });
    const expertise = doc.expertise.map(function (tag) { return '<span class="tag">' + M.escapeHtml(tag) + '</span>'; }).join('');

    const html = '' +
      '<div class="profile-modal">' +
        '<div class="profile-modal__media">' +
          '<img src="' + M.escapeHtml(doc.image) + '" alt="Portrait of ' + M.escapeHtml(doc.name) + ' (fictional demo doctor)" width="1024" height="1024">' +
          '<span class="profile-modal__badge"><span class="availability-badge__dot"></span>' + M.escapeHtml(doc.availability) + '</span>' +
        '</div>' +
        '<div class="profile-modal__body">' +
          '<span class="chip">' + M.escapeHtml(dept ? dept.name : 'Specialist') + '</span>' +
          '<h3>' + M.escapeHtml(doc.name) + '</h3>' +
          '<p class="profile-modal__spec">' + M.escapeHtml(doc.specialization) + '</p>' +
          '<p class="profile-modal__qual">' + M.escapeHtml(doc.qualification) + '</p>' +
          '<p class="profile-modal__bio">' + M.escapeHtml(doc.bio) + '</p>' +
          '<dl class="profile-facts">' +
            '<div><dt>Experience</dt><dd>' + doc.experience + ' years (demo)</dd></div>' +
            '<div><dt>Consultation fee</dt><dd>' + M.money(doc.fee) + ' <small>(sample)</small></dd></div>' +
            '<div><dt>Languages</dt><dd>' + M.escapeHtml(doc.languages) + '</dd></div>' +
            '<div><dt>OPD schedule</dt><dd>' + M.escapeHtml(doc.opd) + '</dd></div>' +
          '</dl>' +
          '<div class="profile-modal__tags">' +
            '<h4>Areas of expertise (demo)</h4>' +
            '<div class="tag-list">' + expertise + '</div>' +
          '</div>' +
          '<div class="demo-callout demo-callout--compact">' + M.icon('info') + '<p><strong>Fictional profile.</strong> Name, credentials, experience, fee and availability are demo content, not a real doctor or medical claim.</p></div>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn--primary" data-book data-doctor="' + M.escapeHtml(doc.id) + '">' + M.icon('calendar') + 'Book Appointment</button>' +
            '<button type="button" class="btn btn--outline" data-close-modal>Close</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    M.openDialog({
      title: 'Doctor profile',
      size: 'lg',
      html: html,
      trigger: trigger
    });
  }

  // Delegated so profile buttons work on every page (homepage cards included).
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-doctor-profile]');
    if (!btn) return;
    e.preventDefault();
    openProfile(btn.getAttribute('data-doctor-profile'), btn);
  });

  function init() {
    initDirectory();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

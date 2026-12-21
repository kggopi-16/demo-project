/* ==========================================================================
   MEDICARE HOSPITAL — Appointment booking system (frontend demo only)
   - Stores demo appointments in localStorage
   - Reusable booking form used in the global modal and on appointments.html
   - No network requests, no real hospital connection
   ========================================================================== */
(function () {
  'use strict';

  const D = window.MedicareData || {};
  const M = window.Medicare || {};
  if (!D.doctors || !M.openDialog) return;

  const APPT_KEY = 'medicare_appointments_v1';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let NAME_RE;
  try {
    NAME_RE = new RegExp("^[\\p{L}][\\p{L} .'-]{1,59}$", 'u');
  } catch (e) {
    NAME_RE = /^[A-Za-z][A-Za-z .'-]{1,59}$/;
  }

  /* ------------------------------------------------------------------------
     Date + storage helpers
     ------------------------------------------------------------------------ */
  function pad(n) { return String(n).padStart(2, '0'); }
  function toISO(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }
  function todayDate() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function todayISO() { return toISO(todayDate()); }
  function maxDate() { const d = todayDate(); d.setDate(d.getDate() + 90); return d; }
  function maxISO() { return toISO(maxDate()); }
  function parseDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function dateLabel(iso) {
    const d = parseDate(iso);
    return d ? d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : 'Not selected';
  }
  function dateShort(iso) {
    const d = parseDate(iso);
    return d ? d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '—';
  }

  function readStore() {
    try {
      const raw = window.localStorage.getItem(APPT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }

  function writeStore(list) {
    try {
      window.localStorage.setItem(APPT_KEY, JSON.stringify(list));
      return true;
    } catch (e) { return false; }
  }

  function notifyChange() {
    document.dispatchEvent(new CustomEvent('medicare:appointments-updated'));
  }

  function findDoctor(id) { return D.doctors.find(function (d) { return d.id === id; }) || null; }
  function findDepartment(id) { return D.departments.find(function (d) { return d.id === id; }) || null; }
  function findPackage(id) { return D.packages.find(function (p) { return p.id === id; }) || null; }
  function doctorsForDepartment(deptId) { return D.doctors.filter(function (d) { return d.department === deptId; }); }

  function generateId() {
    const now = new Date();
    const prefix = 'MCR-' + String(now.getFullYear()).slice(-2) + pad(now.getMonth() + 1) + pad(now.getDate());
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const existing = readStore();
    let id;
    do {
      let rand = '';
      for (let i = 0; i < 4; i++) rand += chars.charAt(Math.floor(Math.random() * chars.length));
      id = prefix + '-' + rand;
    } while (existing.some(function (a) { return a.id === id; }));
    return id;
  }

  /* ------------------------------------------------------------------------
     Public appointment store API (also used by dashboard.js)
     ------------------------------------------------------------------------ */
  const api = {
    STORAGE_KEY: APPT_KEY,
    list: function () { return readStore(); },
    get: function (id) { return readStore().find(function (a) { return a.id === id; }) || null; },
    add: function (appointment) {
      const all = readStore();
      all.unshift(appointment);
      const ok = writeStore(all);
      if (ok) notifyChange();
      return ok;
    },
    cancel: function (id) {
      const all = readStore();
      const appt = all.find(function (a) { return a.id === id; });
      if (!appt || appt.status === 'cancelled') return false;
      appt.status = 'cancelled';
      appt.cancelledAt = new Date().toISOString();
      const ok = writeStore(all);
      if (ok) notifyChange();
      return ok;
    },
    generateId: generateId,
    dateLabel: dateLabel,
    todayISO: todayISO
  };

  /* ------------------------------------------------------------------------
     Booking form template
     ------------------------------------------------------------------------ */
  function slotsHtml(uid) {
    let idx = 0;
    return D.timeSlots.map(function (group) {
      const pills = group.slots.map(function (slot) {
        const id = uid + '-slot-' + (idx++);
        return '<label class="slot-pill" for="' + id + '">' +
          '<input class="slot-input" type="radio" id="' + id + '" name="timeSlot" value="' + M.escapeHtml(slot) + '" disabled>' +
          '<span>' + M.escapeHtml(slot) + '</span>' +
        '</label>';
      }).join('');
      return '<div class="slot-group">' +
        '<span class="slot-group__label">' + M.icon(group.icon) + M.escapeHtml(group.label) + '</span>' +
        '<div class="slot-group__pills">' + pills + '</div>' +
      '</div>';
    }).join('');
  }

  function doctorOptionsHtml(deptId, selectedId) {
    const docs = deptId ? doctorsForDepartment(deptId) : [];
    if (!deptId) return '<option value="">Select a department first</option>';
    if (!docs.length) return '<option value="">No demo doctors in this department</option>';
    return '<option value="">Select a doctor</option>' + docs.map(function (d) {
      return '<option value="' + M.escapeHtml(d.id) + '"' + (d.id === selectedId ? ' selected' : '') + '>' + M.escapeHtml(d.name) + ' — ' + M.escapeHtml(d.specialization) + '</option>';
    }).join('');
  }

  function formHtml(uid, state) {
    const dept = state.departmentId;
    const doctors = dept ? doctorsForDepartment(dept) : [];
    const docDisabled = !dept || !doctors.length;
    const deptOptions = '<option value="">Select a department</option>' + D.departments.map(function (d) {
      return '<option value="' + M.escapeHtml(d.id) + '"' + (d.id === dept ? ' selected' : '') + '>' + M.escapeHtml(d.name) + '</option>';
    }).join('');
    const pkg = state.packageId ? findPackage(state.packageId) : null;
    const autofocus = state.context === 'modal' ? ' data-autofocus' : '';
    const reasonValue = pkg ? 'I would like to book the ' + pkg.name + ' (demo package). Please share the available slots and preparation instructions.' : '';

    return '' +
      '<form class="booking-form" novalidate>' +
        (pkg ? '<div class="booking-package-note">' + M.icon('clipboard') + '<p><strong>Booking for:</strong> ' + M.escapeHtml(pkg.name) + ' <span class="demo-tag">Demo package</span></p></div>' : '') +
        '<div class="booking-grid">' +
          '<div class="booking-fields">' +
            '<div class="booking-fields__intro">' +
              '<h3>Your details</h3>' +
              '<p>All fields marked <span class="req">*</span> are required. Use sample details only — this is a demo, not a medical form.</p>' +
            '</div>' +

            '<div class="field">' +
              '<label for="' + uid + '-name">Patient full name <span class="req" aria-hidden="true">*</span></label>' +
              '<input class="input" type="text" id="' + uid + '-name" name="patientName" placeholder="e.g. Jordan Lee (sample name)" autocomplete="name" maxlength="60" required aria-describedby="' + uid + '-name-err"' + autofocus + '>' +
              '<p class="field-error" id="' + uid + '-name-err" data-error-for="patientName"></p>' +
            '</div>' +

            '<div class="form-row form-row--2">' +
              '<div class="field">' +
                '<label for="' + uid + '-email">Email address <span class="req" aria-hidden="true">*</span></label>' +
                '<input class="input" type="email" id="' + uid + '-email" name="email" placeholder="name@example.com" autocomplete="email" maxlength="100" required aria-describedby="' + uid + '-email-err">' +
                '<p class="field-error" id="' + uid + '-email-err" data-error-for="email"></p>' +
              '</div>' +
              '<div class="field">' +
                '<label for="' + uid + '-mobile">Mobile number <span class="req" aria-hidden="true">*</span></label>' +
                '<input class="input" type="tel" id="' + uid + '-mobile" name="mobile" placeholder="+1 555 010 0000" autocomplete="tel" maxlength="20" required aria-describedby="' + uid + '-mobile-err">' +
                '<p class="field-error" id="' + uid + '-mobile-err" data-error-for="mobile"></p>' +
              '</div>' +
            '</div>' +

            '<div class="form-row form-row--2">' +
              '<div class="field">' +
                '<label for="' + uid + '-dept">Department <span class="req" aria-hidden="true">*</span></label>' +
                '<div class="select-wrap">' +
                  '<select class="input select" id="' + uid + '-dept" name="department" required aria-describedby="' + uid + '-dept-err">' + deptOptions + '</select>' +
                '</div>' +
                '<p class="field-error" id="' + uid + '-dept-err" data-error-for="department"></p>' +
              '</div>' +
              '<div class="field">' +
                '<label for="' + uid + '-doctor">Doctor <span class="req" aria-hidden="true">*</span></label>' +
                '<div class="select-wrap">' +
                  '<select class="input select" id="' + uid + '-doctor" name="doctor" required' + (docDisabled ? ' disabled' : '') + ' aria-describedby="' + uid + '-doctor-err">' + doctorOptionsHtml(dept, state.doctorId) + '</select>' +
                '</div>' +
                '<p class="field-error" id="' + uid + '-doctor-err" data-error-for="doctor"></p>' +
              '</div>' +
            '</div>' +

            '<div class="field">' +
              '<label for="' + uid + '-date">Preferred appointment date <span class="req" aria-hidden="true">*</span></label>' +
              '<input class="input" type="date" id="' + uid + '-date" name="date" min="' + todayISO() + '" max="' + maxISO() + '" required aria-describedby="' + uid + '-date-err ' + uid + '-date-hint">' +
              '<p class="field-hint" id="' + uid + '-date-hint">Choose a date from today up to 90 days ahead. Demo OPD is closed on Sundays.</p>' +
              '<p class="field-error" id="' + uid + '-date-err" data-error-for="date"></p>' +
            '</div>' +

            '<fieldset class="field slot-fieldset" aria-describedby="' + uid + '-slot-hint ' + uid + '-slot-err">' +
              '<legend>Preferred time slot <span class="req" aria-hidden="true">*</span></legend>' +
              '<p class="field-hint" id="' + uid + '-slot-hint" data-slot-hint>Choose a date first to unlock the demo time slots.</p>' +
              '<div class="slot-groups is-locked" data-slots>' + slotsHtml(uid) + '</div>' +
              '<p class="field-error" id="' + uid + '-slot-err" data-error-for="timeSlot"></p>' +
            '</fieldset>' +

            '<div class="field">' +
              '<label for="' + uid + '-reason">Reason for visit <span class="req" aria-hidden="true">*</span></label>' +
              '<textarea class="input textarea" id="' + uid + '-reason" name="reason" rows="4" maxlength="500" placeholder="e.g. Routine consultation for a demo booking. Do not enter real health details." required aria-describedby="' + uid + '-reason-err ' + uid + '-reason-hint">' + M.escapeHtml(reasonValue) + '</textarea>' +
              '<p class="field-hint" id="' + uid + '-reason-hint">10 to 500 characters. Please do not include real medical records or sensitive health information.</p>' +
              '<p class="field-error" id="' + uid + '-reason-err" data-error-for="reason"></p>' +
            '</div>' +
          '</div>' +

          '<aside class="booking-summary" aria-label="Appointment summary">' +
            '<div class="booking-summary__head">' +
              '<span class="eyebrow">Live preview</span>' +
              '<h3>Appointment summary</h3>' +
            '</div>' +
            '<dl class="summary-list">' +
              '<div><dt>Patient</dt><dd data-summary="patient">Not entered</dd></div>' +
              '<div><dt>Department</dt><dd data-summary="department">Not selected</dd></div>' +
              '<div><dt>Doctor</dt><dd data-summary="doctor">Not selected</dd></div>' +
              '<div><dt>Date &amp; time</dt><dd data-summary="datetime">Not selected</dd></div>' +
              '<div><dt>Consultation fee</dt><dd data-summary="fee">—</dd></div>' +
            '</dl>' +
            '<div class="booking-summary__package" data-summary="package"' + (pkg ? '' : ' hidden') + '>' + (pkg ? M.icon('clipboard') + '<span>' + M.escapeHtml(pkg.name) + ' · ' + M.money(pkg.price) + ' <small>(sample)</small></span>' : '') + '</div>' +
            '<div class="demo-callout demo-callout--compact">' + M.icon('info') + '<p><strong>Demo only.</strong> This does not create a real hospital appointment. Details are saved only in this browser.</p></div>' +
            '<button class="btn btn--primary btn--lg btn--block" type="submit" data-submit>' +
              '<span class="btn__spinner" aria-hidden="true"></span>' +
              '<span class="btn__label">Confirm demo appointment</span>' +
              M.icon('arrow-right') +
            '</button>' +
            '<p class="booking-summary__secure">' + M.icon('shield') + 'Please use sample information only.</p>' +
          '</aside>' +
        '</div>' +
      '</form>';
  }

  /* ------------------------------------------------------------------------
     Booking form controller
     ------------------------------------------------------------------------ */
  function mountBookingForm(root, options) {
    if (!root) return;
    options = options || {};
    const context = options.context || 'inline';

    let departmentId = options.departmentId || '';
    let doctorId = options.doctorId || '';
    let packageId = options.packageId || '';
    const pkg = packageId ? findPackage(packageId) : null;

    if (pkg) {
      departmentId = pkg.departmentId;
      doctorId = '';
    }
    if (doctorId) {
      const d = findDoctor(doctorId);
      if (d) departmentId = d.department;
      else doctorId = '';
    }
    if (departmentId && !findDepartment(departmentId)) departmentId = '';
    if (!doctorId && departmentId) {
      const docs = doctorsForDepartment(departmentId);
      if (docs.length === 1) doctorId = docs[0].id;
    }
    if (packageId && !pkg) packageId = '';

    const baseOptions = {
      departmentId: options.departmentId || '',
      doctorId: options.doctorId || '',
      packageId: options.packageId || '',
      context: context
    };

    const uid = 'bf' + Math.random().toString(36).slice(2, 8);
    const state = { departmentId: departmentId, doctorId: doctorId, packageId: packageId, context: context };
    root.innerHTML = formHtml(uid, state);

    const form = root.querySelector('.booking-form');
    if (!form) return;

    const els = {
      name: form.elements.patientName,
      email: form.elements.email,
      mobile: form.elements.mobile,
      department: form.elements.department,
      doctor: form.elements.doctor,
      date: form.elements.date,
      reason: form.elements.reason
    };
    const slotWrap = form.querySelector('[data-slots]');
    const slotHint = form.querySelector('[data-slot-hint]');
    const submitBtn = form.querySelector('[data-submit]');
    const submitLabel = submitBtn.querySelector('.btn__label');

    function getSelectedSlot() {
      const checked = form.querySelector('input[name="timeSlot"]:checked');
      return checked ? checked.value : '';
    }

    function setError(name, message) {
      const err = form.querySelector('[data-error-for="' + name + '"]');
      if (err) err.textContent = message || '';
      const controls = form.querySelectorAll('[name="' + name + '"]');
      Array.prototype.forEach.call(controls, function (control) {
        control.setAttribute('aria-invalid', message ? 'true' : 'false');
        const field = control.closest('.field');
        if (field) field.classList.toggle('has-error', Boolean(message));
      });
    }

    function selectedDoctor() { return findDoctor(els.doctor.value); }
    function selectedDepartment() { return findDepartment(els.department.value); }

    function updateSummary() {
      const name = els.name.value.trim();
      const dept = selectedDepartment();
      const doc = selectedDoctor();
      const d = parseDate(els.date.value);
      const slot = getSelectedSlot();
      let when = 'Not selected';
      if (d && slot) when = dateShort(els.date.value) + ' at ' + slot;
      else if (d) when = dateShort(els.date.value) + ' · choose a time';
      const set = function (key, text) {
        const el = form.querySelector('[data-summary="' + key + '"]');
        if (el) el.textContent = text;
      };
      set('patient', name || 'Not entered');
      set('department', dept ? dept.name : 'Not selected');
      set('doctor', doc ? doc.name : 'Not selected');
      set('datetime', when);
      set('fee', doc ? M.money(doc.fee) + ' (sample)' : '—');
      const pkgEl = form.querySelector('[data-summary="package"]');
      if (pkgEl && pkg && els.department.value === pkg.departmentId) {
        pkgEl.hidden = false;
      } else if (pkgEl) {
        pkgEl.hidden = true;
      }
    }

    function refreshDoctors(preferredId) {
      const deptId = els.department.value;
      const docs = deptId ? doctorsForDepartment(deptId) : [];
      els.doctor.innerHTML = doctorOptionsHtml(deptId, '');
      els.doctor.disabled = !deptId || docs.length === 0;
      if (preferredId && docs.some(function (d) { return d.id === preferredId; })) {
        els.doctor.value = preferredId;
      } else if (docs.length === 1) {
        els.doctor.value = docs[0].id;
      } else {
        els.doctor.value = '';
      }
    }

    function updateSlots() {
      const date = parseDate(els.date.value);
      const today = todayDate();
      const limit = maxDate();
      let open = false;
      let hint = 'Choose a date first to unlock the demo time slots.';

      if (!els.date.value) {
        hint = 'Choose a date first to unlock the demo time slots.';
      } else if (!date) {
        hint = 'Enter a valid date to see the demo time slots.';
      } else if (date < today) {
        hint = 'Past dates are not available. Please choose today or a later date.';
      } else if (date > limit) {
        hint = 'Please choose a date within the next 90 days.';
      } else if (date.getDay() === 0) {
        hint = 'The demo OPD is closed on Sundays. Choose another date to see the slots.';
      } else {
        open = true;
        hint = 'All times below are sample slots for this demo (hospital local time).';
      }

      slotHint.textContent = hint;
      slotWrap.classList.toggle('is-locked', !open);
      Array.prototype.forEach.call(slotWrap.querySelectorAll('.slot-input'), function (input) {
        input.disabled = !open;
        if (!open) input.checked = false;
      });
    }

    function validate() {
      const errors = {};
      const name = els.name.value.trim();
      const email = els.email.value.trim();
      const mobile = els.mobile.value.trim();
      const dept = selectedDepartment();
      const doc = selectedDoctor();
      const d = parseDate(els.date.value);
      const slot = getSelectedSlot();
      const reason = els.reason.value.trim();

      if (!name) errors.patientName = 'Please enter the patient name.';
      else if (!NAME_RE.test(name)) errors.patientName = 'Enter 2 to 60 characters using letters, spaces, apostrophes or hyphens.';

      if (!email) errors.email = 'Please enter an email address.';
      else if (!EMAIL_RE.test(email) || email.length > 100) errors.email = 'Enter a valid email address, such as name@example.com.';

      const digits = mobile.replace(/\D/g, '');
      if (!mobile) errors.mobile = 'Please enter a mobile number.';
      else if (!/^[+()\-.\s\d]+$/.test(mobile) || digits.length < 7 || digits.length > 15) errors.mobile = 'Enter a valid mobile number with 7 to 15 digits.';

      if (!els.department.value || !dept) errors.department = 'Please select a department.';
      if (!els.doctor.value || !doc) errors.doctor = 'Please select a doctor.';
      else if (dept && doc.department !== dept.id) errors.doctor = 'Please choose a doctor from the selected department.';

      if (!els.date.value) errors.date = 'Please choose a preferred date.';
      else if (!d) errors.date = 'Please enter a valid date.';
      else if (d < todayDate()) errors.date = 'Past dates are not allowed. Please choose today or a later date.';
      else if (d > maxDate()) errors.date = 'Please choose a date within the next 90 days.';
      else if (d.getDay() === 0) errors.date = 'The demo OPD is closed on Sundays. Please choose another date.';

      if (!slot) errors.timeSlot = 'Please select a time slot.';
      else if (!D.timeSlots.some(function (g) { return g.slots.indexOf(slot) !== -1; })) errors.timeSlot = 'Please select one of the demo time slots.';
      else if (!d || d.getDay() === 0 || d < todayDate() || d > maxDate()) errors.timeSlot = 'Please choose an open date before selecting a time.';

      if (!reason) errors.reason = 'Please enter a reason for the visit.';
      else if (reason.length < 10) errors.reason = 'Please add at least 10 characters (use sample text only).';
      else if (reason.length > 500) errors.reason = 'Please keep the reason under 500 characters.';

      return errors;
    }

    function applyErrors(errors) {
      ['patientName', 'email', 'mobile', 'department', 'doctor', 'date', 'timeSlot', 'reason'].forEach(function (key) {
        setError(key, errors[key] || '');
      });
    }

    function focusFirstError(errors) {
      const order = ['patientName', 'email', 'mobile', 'department', 'doctor', 'date', 'timeSlot', 'reason'];
      for (let i = 0; i < order.length; i++) {
        if (errors[order[i]]) {
          const control = form.querySelector('[name="' + order[i] + '"]');
          if (control && control.focus) {
            control.focus();
            if (control.scrollIntoView) {
              try { control.scrollIntoView({ block: 'center', behavior: M.prefersReducedMotion && M.prefersReducedMotion() ? 'auto' : 'smooth' }); } catch (e) { /* ignore */ }
            }
          }
          break;
        }
      }
    }

    function setSubmitting(loading) {
      form.dataset.submitting = loading ? '1' : '0';
      submitBtn.disabled = loading;
      submitBtn.classList.toggle('is-loading', loading);
      submitLabel.textContent = loading ? 'Saving demo booking…' : 'Confirm demo appointment';
    }

    function handleFieldActivity(e) {
      const t = e.target;
      if (!t || !t.name) return;
      const name = t.name;
      if (name === 'timeSlot' || name === 'date' || name === 'patientName' || name === 'email' || name === 'mobile' || name === 'department' || name === 'doctor' || name === 'reason') {
        setError(name, '');
      }
      if (name === 'date' || name === 'timeSlot') setError('date', '');
      updateSummary();
    }

    els.department.addEventListener('change', function () {
      refreshDoctors('');
      updateSummary();
    });

    els.date.addEventListener('change', function () {
      setError('date', '');
      setError('timeSlot', '');
      els.date.setAttribute('aria-invalid', 'false');
      updateSlots();
      updateSummary();
    });

    form.addEventListener('input', handleFieldActivity);
    form.addEventListener('change', function (e) {
      const t = e.target;
      if (t && t.name === 'date') return; // handled above
      handleFieldActivity(e);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.dataset.submitting === '1') return;
      const errors = validate();
      applyErrors(errors);
      const keys = Object.keys(errors);
      if (keys.length) {
        focusFirstError(errors);
        M.toast(keys.length === 1 ? errors[keys[0]] : 'Please fix the ' + keys.length + ' highlighted fields.', 'error', 'Check your details');
        return;
      }

      const doc = selectedDoctor();
      const dept = selectedDepartment();
      const chosenPkg = pkg && els.department.value === pkg.departmentId ? pkg : null;
      const appointment = {
        id: generateId(),
        patientName: els.name.value.trim(),
        email: els.email.value.trim(),
        mobile: els.mobile.value.trim(),
        departmentId: dept.id,
        departmentName: dept.name,
        doctorId: doc.id,
        doctorName: doc.name,
        doctorSpecialization: doc.specialization,
        doctorImage: doc.image,
        date: els.date.value,
        timeSlot: getSelectedSlot(),
        fee: doc.fee,
        reason: els.reason.value.trim(),
        packageId: chosenPkg ? chosenPkg.id : '',
        packageName: chosenPkg ? chosenPkg.name : '',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        demo: true
      };

      setSubmitting(true);
      window.setTimeout(function () {
        const saved = api.add(appointment);
        showConfirmation(root, appointment, saved, baseOptions);
        if (saved) M.toast('Demo appointment saved in this browser. It is not a real hospital booking.', 'success', 'Appointment booked (demo)');
        else M.toast('Your demo booking is shown, but local storage is blocked so it was not saved.', 'warning', 'Not saved');
      }, 650);
    });

    refreshDoctors(doctorId);
    updateSlots();
    updateSummary();
  }

  function showConfirmation(root, appt, saved, baseOptions) {
    const firstName = appt.patientName.split(/\s+/)[0] || 'there';
    root.innerHTML = '' +
      '<div class="booking-confirm" role="status" aria-live="polite">' +
        '<div class="confirm-check" aria-hidden="true">' +
          '<svg viewBox="0 0 64 64" width="64" height="64">' +
            '<circle class="confirm-check__circle" cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="3"></circle>' +
            '<path class="confirm-check__tick" d="M19 33.5 28 42l17-19" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>' +
          '</svg>' +
        '</div>' +
        '<span class="eyebrow">Demo appointment request received</span>' +
        '<h3>Thank you, ' + M.escapeHtml(firstName) + '!</h3>' +
        '<p class="booking-confirm__lead">' + (saved
          ? 'Your demo appointment has been saved in this browser. No request was sent to a hospital.'
          : 'Your demo appointment is ready, but this browser blocked local storage, so it was not saved.') + '</p>' +
        '<div class="confirm-id">' +
          '<span>Demo appointment ID</span>' +
          '<strong>' + M.escapeHtml(appt.id) + '</strong>' +
          '<button type="button" class="confirm-id__copy" data-copy-id="' + M.escapeHtml(appt.id) + '" aria-label="Copy demo appointment ID">' + M.icon('clipboard') + '<span>Copy</span></button>' +
        '</div>' +
        '<dl class="confirm-grid">' +
          '<div><dt>Patient</dt><dd>' + M.escapeHtml(appt.patientName) + '</dd></div>' +
          '<div><dt>Status</dt><dd><span class="status-pill status-pill--upcoming">Booked (Demo)</span></dd></div>' +
          '<div><dt>Doctor</dt><dd>' + M.escapeHtml(appt.doctorName) + '</dd></div>' +
          '<div><dt>Department</dt><dd>' + M.escapeHtml(appt.departmentName) + '</dd></div>' +
          '<div><dt>Date</dt><dd>' + M.escapeHtml(dateLabel(appt.date)) + '</dd></div>' +
          '<div><dt>Time</dt><dd>' + M.escapeHtml(appt.timeSlot) + '</dd></div>' +
          '<div><dt>Consultation fee</dt><dd>' + M.money(appt.fee) + ' <small>(sample)</small></dd></div>' +
          (appt.packageName ? '<div><dt>Package</dt><dd>' + M.escapeHtml(appt.packageName) + ' <small>(demo)</small></dd></div>' : '') +
        '</dl>' +
        '<div class="demo-callout demo-callout--warn">' + M.icon('info') + '<p><strong>This is not a confirmed hospital appointment.</strong> Medicare Hospital is a fictional demo. Keep your demo ID to find this booking in the patient dashboard on this browser.</p></div>' +
        '<div class="booking-confirm__actions">' +
          '<a class="btn btn--primary" href="appointments.html#dashboard">' + M.icon('calendar') + 'View my appointments</a>' +
          '<button class="btn btn--outline" type="button" data-book-again>Book another</button>' +
        '</div>' +
      '</div>';

    const copyBtn = root.querySelector('[data-copy-id]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const id = copyBtn.getAttribute('data-copy-id');
        const done = function () {
          const label = copyBtn.querySelector('span');
          if (label) label.textContent = 'Copied';
          M.toast('Demo appointment ID copied: ' + id, 'success');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(id).then(done).catch(function () { M.toast('Demo ID: ' + id, 'info'); });
        } else {
          M.toast('Demo ID: ' + id, 'info');
        }
      });
    }

    root.onclick = function (e) {
      const again = e.target.closest('[data-book-again]');
      if (again) {
        e.preventDefault();
        root.onclick = null;
        mountBookingForm(root, baseOptions);
      }
    };
  }

  /* ------------------------------------------------------------------------
     Mounting helpers + modal integration
     ------------------------------------------------------------------------ */
  function mountFromDataset(el) {
    const ctx = el.getAttribute('data-context') || 'inline';
    mountBookingForm(el, {
      departmentId: el.getAttribute('data-department-id') || '',
      doctorId: el.getAttribute('data-doctor-id') || '',
      packageId: el.getAttribute('data-package-id') || '',
      context: ctx
    });
  }

  function openBookingModal(options) {
    options = options || {};
    const attrs = [
      'data-booking-mount',
      'data-context="modal"',
      'data-doctor-id="' + M.escapeHtml(options.doctorId || '') + '"',
      'data-department-id="' + M.escapeHtml(options.departmentId || '') + '"',
      'data-package-id="' + M.escapeHtml(options.packageId || '') + '"'
    ].join(' ');
    M.openDialog({
      title: 'Book an appointment',
      size: 'xl',
      html: '<div class="booking-form-mount" ' + attrs + '></div>',
      trigger: options.trigger || document.activeElement
    });
  }

  document.addEventListener('medicare:modal-opened', function (e) {
    const body = e.detail && e.detail.body;
    if (!body) return;
    const mountEl = body.querySelector('[data-booking-mount]');
    if (mountEl) mountFromDataset(mountEl);
  });

  api.open = openBookingModal;
  api.mount = mountBookingForm;

  window.MedicareAppointments = api;
  M.Appointments = api;

  function init() {
    document.querySelectorAll('[data-booking-mount]').forEach(function (el) {
      mountFromDataset(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

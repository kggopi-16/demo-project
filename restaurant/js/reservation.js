/* SAVORA — demo table reservation form */
(function () {
  'use strict';

  const S = window.Savora;
  const U = S.utils;
  const STORE_KEY = 'savora_reservations_v1';
  const MAX_DAYS_AHEAD = 90;

  function initReservation() {
    const form = U.qs('#reservation-form');
    if (!form) return;

    const successEl = U.qs('#reservation-success');
    const savedSection = U.qs('#saved-requests');
    const savedList = U.qs('#saved-list');
    const dateInput = U.qs('#res-date', form);
    const requestsInput = U.qs('#res-requests', form);
    const requestsCount = U.qs('#requests-count');

    const fields = {
      name: U.qs('#res-name', form),
      email: U.qs('#res-email', form),
      phone: U.qs('#res-phone', form),
      date: U.qs('#res-date', form),
      time: U.qs('#res-time', form),
      guests: U.qs('#res-guests', form),
      seating: U.qs('#res-seating', form),
      requests: U.qs('#res-requests', form)
    };

    function isoFromDate(date) {
      return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    }

    function setDateLimits() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const max = new Date(today);
      max.setDate(max.getDate() + MAX_DAYS_AHEAD);
      if (dateInput) {
        dateInput.min = isoFromDate(today);
        dateInput.max = isoFromDate(max);
      }
    }

    function isMonday(iso) {
      const parts = iso.split('-').map(Number);
      if (parts.length !== 3) return false;
      const date = new Date(parts[0], parts[1] - 1, parts[2]);
      return date.getDay() === 1;
    }

    function setError(field, message) {
      if (!field) return;
      const wrapper = field.closest('.field');
      if (!wrapper) return;
      const errorEl = U.qs('.field__error', wrapper);
      wrapper.classList.toggle('has-error', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) errorEl.textContent = message || '';
    }

    function validate(fieldName) {
      const field = fields[fieldName];
      if (!field) return true;
      const value = field.value.trim();
      let message = '';

      switch (fieldName) {
        case 'name':
          if (!value) message = 'Please enter your full name.';
          else if (value.length < 2) message = 'Your name must be at least 2 characters.';
          else if (!/^[A-Za-z\u00C0-\u024F.' -]+$/.test(value)) message = 'Please use letters, spaces, hyphens or apostrophes only.';
          break;
        case 'email':
          if (!value) message = 'Please enter your email address.';
          else if (!U.isValidEmail(value)) message = 'Enter a valid email address, like name@example.com.';
          break;
        case 'phone':
          if (!value) message = 'Please enter your mobile number.';
          else if (!U.isValidIndianPhone(value)) message = 'Enter a valid 10-digit Indian mobile number. You may add +91.';
          break;
        case 'date': {
          if (!value) { message = 'Please choose a date for your visit.'; break; }
          const todayISO = U.todayISO();
          const maxDate = new Date();
          maxDate.setHours(0, 0, 0, 0);
          maxDate.setDate(maxDate.getDate() + MAX_DAYS_AHEAD);
          if (value < todayISO) message = 'Please choose today or a future date.';
          else if (value > isoFromDate(maxDate)) message = 'Demo requests can be made up to ' + MAX_DAYS_AHEAD + ' days ahead.';
          else if (isMonday(value)) message = 'SAVORA is closed on Mondays. Please choose another day.';
          break;
        }
        case 'time':
          if (!value) message = 'Please select a time slot.';
          else {
            const validSlot = Array.prototype.some.call(field.options, function (opt) { return opt.value === value; });
            if (!validSlot) message = 'Please choose one of the available time slots.';
          }
          break;
        case 'guests':
          if (!value) message = 'Please select the number of guests.';
          else if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 12) message = 'For 1 to 12 guests, use this form. For larger parties, see Private Dining.';
          break;
        case 'seating':
          if (!value) message = 'Please choose a seating preference.';
          break;
        case 'requests':
          if (value.length > 400) message = 'Please keep special requests under 400 characters.';
          break;
        default:
          break;
      }
      setError(field, message);
      return !message;
    }

    function validateAll() {
      let valid = true;
      let firstInvalid = null;
      Object.keys(fields).forEach(function (name) {
        if (!validate(name)) {
          valid = false;
          if (!firstInvalid) firstInvalid = fields[name];
        }
      });
      return { valid: valid, firstInvalid: firstInvalid };
    }

    function bindField(fieldName) {
      const field = fields[fieldName];
      if (!field) return;
      field.addEventListener('blur', function () { validate(fieldName); });
      const liveValidate = function () {
        if (field.closest('.field') && field.closest('.field').classList.contains('has-error')) validate(fieldName);
      };
      field.addEventListener('input', liveValidate);
      field.addEventListener('change', liveValidate);
    }

    Object.keys(fields).forEach(bindField);

    if (dateInput) {
      dateInput.addEventListener('change', function () {
        if (dateInput.value && isMonday(dateInput.value)) {
          setError(dateInput, 'SAVORA is closed on Mondays. Please choose Tuesday to Sunday.');
        }
      });
    }

    if (requestsInput && requestsCount) {
      requestsInput.addEventListener('input', function () {
        requestsCount.textContent = requestsInput.value.length + ' / 400';
      });
    }

    function getReservations() {
      const list = U.storage.get(STORE_KEY, []);
      return Array.isArray(list) ? list : [];
    }

    function seatingText(value) {
      if (!fields.seating) return value;
      const option = Array.prototype.find.call(fields.seating.options, function (opt) { return opt.value === value; });
      return option ? option.textContent : value;
    }

    function renderSaved() {
      if (!savedSection || !savedList) return;
      const list = getReservations();
      if (!list.length) {
        savedSection.hidden = true;
        savedList.innerHTML = '';
        return;
      }
      savedSection.hidden = false;
      savedList.innerHTML = list.slice(0, 5).map(function (res) {
        return (
          '<li class="saved-request">' +
            '<div class="saved-request__top"><strong>' + U.escapeHTML(res.id) + '</strong><span class="saved-tag">Demo request</span></div>' +
            '<p class="saved-request__when">' + U.escapeHTML(U.formatDate(res.date)) + ' · ' + U.escapeHTML(res.time) + '</p>' +
            '<p class="saved-request__meta">' + U.escapeHTML(res.guests) + (Number(res.guests) === 1 ? ' guest' : ' guests') + ' · ' + U.escapeHTML(res.seatingLabel || seatingText(res.seating)) + '</p>' +
          '</li>'
        );
      }).join('');
    }

    function showSuccess(record) {
      if (!successEl) return;
      const firstName = record.name.split(' ')[0];
      successEl.innerHTML =
        '<span class="confirmation__icon">' + U.icon('check') + '</span>' +
        '<span class="kicker">Demo Request Saved</span>' +
        '<h2>Thank you, ' + U.escapeHTML(firstName) + '.</h2>' +
        '<p class="confirmation__lead">Your table request has been saved in this browser. <strong>This is a demo only — no real reservation has been made.</strong> A real restaurant team would check availability and confirm by email or phone.</p>' +
        '<div class="confirmation__ref"><span>Reference</span><strong>' + U.escapeHTML(record.id) + '</strong></div>' +
        '<dl class="confirmation__grid">' +
          '<div><dt>Guest</dt><dd>' + U.escapeHTML(record.name) + '</dd></div>' +
          '<div><dt>Date</dt><dd>' + U.escapeHTML(U.formatDate(record.date)) + '</dd></div>' +
          '<div><dt>Time</dt><dd>' + U.escapeHTML(record.time) + '</dd></div>' +
          '<div><dt>Party size</dt><dd>' + U.escapeHTML(record.guests) + (Number(record.guests) === 1 ? ' guest' : ' guests') + '</dd></div>' +
          '<div><dt>Seating</dt><dd>' + U.escapeHTML(record.seatingLabel) + '</dd></div>' +
          '<div><dt>Email</dt><dd>' + U.escapeHTML(record.email) + '</dd></div>' +
          '<div><dt>Phone</dt><dd>' + U.escapeHTML(record.phone) + '</dd></div>' +
          '<div class="confirmation__grid-wide"><dt>Special requests</dt><dd>' + (record.requests ? U.escapeHTML(record.requests) : 'None added') + '</dd></div>' +
        '</dl>' +
        '<div class="confirmation__actions">' +
          '<button type="button" class="btn btn--primary" data-reservation-new>Make Another Demo Request ' + U.icon('arrow-right') + '</button>' +
          '<a href="events.html" class="btn btn--outline">Plan a Private Event</a>' +
        '</div>' +
        '<p class="confirmation__foot">' + U.icon('sparkle') + ' Need a real table? This demo site cannot book one. Please call the restaurant directly if this were a live site.</p>';
      form.hidden = true;
      successEl.hidden = false;
      successEl.focus({ preventScroll: true });
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const result = validateAll();
      if (!result.valid) {
        U.toast('Please check the highlighted fields.', 'error');
        if (result.firstInvalid) result.firstInvalid.focus();
        return;
      }

      const record = {
        id: 'SAV-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        createdAt: new Date().toISOString(),
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        date: fields.date.value,
        time: fields.time.value,
        guests: Number(fields.guests.value),
        seating: fields.seating.value,
        seatingLabel: seatingText(fields.seating.value),
        requests: fields.requests.value.trim(),
        status: 'demo-request'
      };

      const list = getReservations();
      list.unshift(record);
      U.storage.set(STORE_KEY, list.slice(0, 20));

      form.reset();
      Object.keys(fields).forEach(function (name) { setError(fields[name], ''); });
      if (requestsCount) requestsCount.textContent = '0 / 400';
      setDateLimits();
      renderSaved();
      showSuccess(record);
      U.toast('Demo request ' + record.id + ' saved in this browser.');
    });

    document.addEventListener('click', function (event) {
      if (event.target.closest('[data-reservation-new]')) {
        if (successEl) {
          successEl.hidden = true;
          successEl.innerHTML = '';
        }
        form.hidden = false;
        setDateLimits();
        fields.name.focus();
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (event.target.closest('[data-clear-reservations]')) {
        U.storage.remove(STORE_KEY);
        renderSaved();
        U.toast('Saved demo requests cleared from this browser.');
      }
    });

    setDateLimits();
    renderSaved();
  }

  document.addEventListener('DOMContentLoaded', initReservation);
})();

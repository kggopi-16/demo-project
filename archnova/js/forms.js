/* Demo project enquiry form: validation, localStorage, WhatsApp link */
const ENQ_KEY = 'archnova_enquiries';
const PROPS = ['Independent house', 'Villa', 'Apartment', 'Commercial building', 'Office space', 'Retail space', 'Other'];
const BUDGETS = ['Under ₹25 lakh', '₹25 lakh to ₹50 lakh', '₹50 lakh to ₹1 crore', '₹1 crore to ₹3 crore', 'Above ₹3 crore', 'Not sure yet'];
const getEnquiries = () => { try { return JSON.parse(localStorage.getItem(ENQ_KEY)) || []; } catch (e) { return []; } };
const saveEnquiries = (list) => { try { localStorage.setItem(ENQ_KEY, JSON.stringify(list.slice(0, 20))); } catch (e) { /* storage unavailable */ } };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const ENQ_RULES = {
  enqName: [(v) => v.trim().length >= 2, 'Enter your full name.'],
  enqEmail: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), 'Enter a valid email, like name@example.com.'],
  enqPhone: [(v) => { const d = v.replace(/\D/g, ''); return d.length === 10 || (d.length === 12 && d.startsWith('91')); }, 'Enter a 10-digit phone number.'],
  enqCat: [(v) => !!v, 'Choose a project category.'],
  enqLoc: [(v) => v.trim().length >= 2, 'Enter the project location.'],
  enqProp: [(v) => !!v, 'Choose a property type.'],
  enqArea: [(v) => Number(v) >= 50 && Number(v) <= 1000000, 'Enter the built-up area in sq ft (at least 50).'],
  enqBudget: [(v) => !!v, 'Choose a budget range.'],
  enqDate: [(v) => !!v && v >= todayStr(), 'Choose a start date from today onward.'],
  enqReq: [(v) => v.trim().length >= 15, 'Tell us a little more (at least 15 characters).']
};

function enquiryFormHTML() {
  const f = (id, label, ctl, cls = '') => `<div class="field ${cls}"><label for="${id}">${label}<span class="req" aria-hidden="true"> *</span></label>${ctl}<p class="err" id="${id}E"></p></div>`;
  const sel = (id, opts) => `<select id="${id}" aria-required="true"><option value="">Select</option>${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
  return `<form class="enq" id="enqForm" novalidate aria-label="Project enquiry (demo)">
    <p class="demo-banner"><strong>Demo form.</strong> Nothing is sent to a real company, and no booking or quotation is created.</p>
    <div class="grid2">${f('enqName', 'Name', '<input id="enqName" autocomplete="name" aria-required="true">')}${f('enqEmail', 'Email', '<input id="enqEmail" type="email" autocomplete="email" aria-required="true">')}</div>
    <div class="grid2">${f('enqPhone', 'Phone', '<input id="enqPhone" type="tel" autocomplete="tel" inputmode="tel" aria-required="true">')}${f('enqCat', 'Project category', sel('enqCat', SERVICES.map((s) => s.name)))}</div>
    <div class="grid2">${f('enqLoc', 'Location', '<input id="enqLoc" autocomplete="address-level2" aria-required="true">')}${f('enqProp', 'Property type', sel('enqProp', PROPS))}</div>
    <div class="grid2">${f('enqArea', 'Built-up area (sq ft)', '<input id="enqArea" type="number" inputmode="numeric" min="50" aria-required="true">')}${f('enqBudget', 'Budget range', sel('enqBudget', BUDGETS))}</div>
    ${f('enqDate', 'Expected start date', `<input id="enqDate" type="date" min="${todayStr()}" aria-required="true">`)}
    ${f('enqReq', 'Requirements', '<textarea id="enqReq" rows="4" aria-required="true" placeholder="Rooms, style, constraints, timeline..."></textarea>')}
    <div class="row"><button class="btn btn-dark" type="submit">Submit demo enquiry</button><button class="btn btn-wa" type="button" id="enqWa">${ICON.wa} Enquire on WhatsApp</button></div>
  </form>`;
}

function prefillEnquiry(v) {
  const set = (id, val) => { const el = $('#' + id); if (!el || val === undefined || val === null || val === '') return; el.value = val; };
  const svc = getService(v.service);
  set('enqCat', svc ? svc.name : v.service); set('enqProp', v.property); set('enqArea', v.area); set('enqLoc', v.location); set('enqReq', v.requirements);
}

function readEnquiry() {
  const g = (id) => $('#' + id).value.trim();
  return { name: g('enqName'), email: g('enqEmail'), phone: g('enqPhone'), category: g('enqCat'), location: g('enqLoc'), property: g('enqProp'), area: g('enqArea'), budget: g('enqBudget'), start: g('enqDate'), requirements: g('enqReq') };
}
function validateEnquiry() {
  let first = null;
  Object.entries(ENQ_RULES).forEach(([id, [test, msg]]) => {
    const input = $('#' + id), ok = test(input.value), err = $('#' + id + 'E');
    input.closest('.field').classList.toggle('bad', !ok); input.setAttribute('aria-invalid', String(!ok));
    err.textContent = ok ? '' : msg; if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', id + 'E');
    if (!ok && !first) first = input;
  });
  if (first) first.focus();
  return !first;
}
const enquiryMessage = (e, id) => `Hello ARCHNOVA, this is a demo enquiry (${id}).\nName: ${e.name}\nCategory: ${e.category}\nLocation: ${e.location}\nProperty: ${e.property}, ${e.area} sq ft\nBudget: ${e.budget}\nStart: ${e.start}\nRequirements: ${e.requirements}`;

function renderRecent() {
  const box = $('#recentEnq'); if (!box) return;
  const list = getEnquiries();
  if (!list.length) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="recent"><h3>Saved in this browser (demo)</h3><ul>${list.slice(0, 5).map((e) => `<li><b>${esc(e.id)}</b><span>${esc(e.category)}, ${esc(e.location)}</span><time>${new Date(e.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time></li>`).join('')}</ul><button type="button" class="link-btn" id="clearEnq">Clear saved demo enquiries</button></div>`;
  $('#clearEnq').addEventListener('click', () => { saveEnquiries([]); renderRecent(); toast('Saved demo enquiries cleared'); });
}

function mountEnquiry(host, prefill) {
  host.innerHTML = enquiryFormHTML();
  const form = $('#enqForm', host);
  if (prefill) prefillEnquiry(prefill);
  Object.keys(ENQ_RULES).forEach((id) => { const el = $('#' + id); ['input', 'change'].forEach((ev) => el.addEventListener(ev, () => { if (el.closest('.field').classList.contains('bad')) validateEnquiry(); })); });
  const finish = (viaWa) => {
    if (!validateEnquiry()) { toast('Please fix the highlighted fields', 'error'); return; }
    const e = readEnquiry(), id = 'AN-DEMO-' + Date.now().toString(36).toUpperCase().slice(-3) + Math.random().toString(36).slice(2, 5).toUpperCase();
    saveEnquiries([{ id, at: new Date().toISOString(), ...e }, ...getEnquiries()]);
    const wa = waLink(enquiryMessage(e, id));
    if (viaWa) window.open(wa, '_blank', 'noopener');
    host.innerHTML = `<div class="success" role="status"><span class="tick">${ICON.check}</span><h3>Demo enquiry recorded</h3><p>Thank you, ${esc(e.name.split(/\s+/)[0])}. Your demo enquiry ID is</p><p class="eid">${id}</p>
      <p class="muted">This is a demonstration. Nothing was sent to ARCHNOVA, and no booking or quotation has been created. The details are saved only in this browser.</p>
      <dl class="rows lite"><dt>Category</dt><dd>${esc(e.category)}</dd><dt>Location</dt><dd>${esc(e.location)}</dd><dt>Property</dt><dd>${esc(e.property)}, ${esc(e.area)} sq ft</dd><dt>Budget</dt><dd>${esc(e.budget)}</dd><dt>Start</dt><dd>${esc(e.start)}</dd></dl>
      <div class="row"><a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener">${ICON.wa} Send details on WhatsApp</a><button class="btn btn-ghost-dark" type="button" id="enqAgain">New enquiry</button></div></div>`;
    $('.success', host).focus && $('.success', host).setAttribute('tabindex', '-1'); $('.success', host).focus();
    $('#enqAgain').addEventListener('click', () => mountEnquiry(host));
    renderRecent(); toast('Demo enquiry recorded: ' + id);
  };
  form.addEventListener('submit', (ev) => { ev.preventDefault(); finish(false); });
  $('#enqWa').addEventListener('click', () => finish(true));
}

function initForms() {
  const host = $('[data-enquiry-form]'); if (!host) return;
  const svc = params.get('service');
  mountEnquiry(host, { service: svc, location: params.get('location'), area: params.get('area'), property: (CALC.types.find((t) => t.id === params.get('type')) || {}).property });
  const t = CALC.types.find((x) => x.id === params.get('type'));
  if (t) prefillEnquiry({ service: t.service === 'Interior Design' ? 'interior-design' : SERVICES.find((s) => s.name === t.service)?.id, property: t.property, area: params.get('area') });
  renderRecent();
}
ready(() => { initForms(); observe(); });

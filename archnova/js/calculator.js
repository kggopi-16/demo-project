/* Illustrative construction cost calculator. Rates live in CALC (data.js). */
function calculateEstimate({ type, area, quality, floors }) {
  const t = CALC.types.find((x) => x.id === type), q = CALC.quality.find((x) => x.id === quality);
  const rate = t.rate * q.mult * (1 + CALC.floorStep * (floors - 1));
  const total = rate * area;
  return { type: t, quality: q, area, floors, rate, total, low: total * (1 - CALC.spread), high: total * (1 + CALC.spread) };
}
function inrShort(n) {
  if (n >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr';
  if (n >= 1e5) return '₹' + (n / 1e5).toFixed(2) + ' Lakh';
  return rupees(n);
}
function initCalculator() {
  const root = $('#calc'); if (!root) return;
  const pick = (v, list, d) => (list.some((x) => x.id === v) ? v : d);
  const st = { type: pick(params.get('type'), CALC.types, 'house'), quality: pick(params.get('quality'), CALC.quality, 'standard'), area: Number(params.get('area')) || 2400, floors: Math.min(CALC.maxFloors, Math.max(1, Number(params.get('floors')) || 2)) };
  root.innerHTML = `<div class="calc-grid">
    <form class="calc-form" id="calcForm" novalidate>
      <h2>Construction cost calculator</h2>
      <p class="muted">Illustrative only. Rates are sample values, not a price list.</p>
      <div class="field"><label for="cType">Building type</label><select id="cType">${CALC.types.map((t) => `<option value="${t.id}">${t.name}</option>`).join('')}</select></div>
      <div class="field"><label for="cArea">Built-up area (sq ft)</label><input id="cArea" type="number" inputmode="numeric" min="${CALC.minArea}" max="${CALC.maxArea}" step="50" aria-describedby="cAreaE"><input id="cAreaR" class="range" type="range" min="${CALC.minArea}" max="10000" step="50" aria-label="Built-up area slider"><p class="err" id="cAreaE" role="alert"></p></div>
      <fieldset class="field"><legend>Construction quality</legend><div class="qopts">${CALC.quality.map((q) => `<label class="qopt"><input type="radio" name="cQuality" value="${q.id}"><span><b>${q.name}</b><small>${q.note}</small></span></label>`).join('')}</div></fieldset>
      <div class="field"><label for="cFloors">Number of floors</label><select id="cFloors">${Array.from({ length: CALC.maxFloors }, (_, i) => `<option value="${i + 1}">${i + 1}${i === 0 ? ' floor' : ' floors'}</option>`).join('')}</select></div>
      <button class="btn btn-dark" type="submit">Calculate estimate</button>
    </form>
    <div class="calc-out" id="cOut" aria-live="polite"></div></div>`;
  const $a = $('#cArea'), $r = $('#cAreaR');
  $('#cType').value = st.type; $('#cFloors').value = st.floors; $a.value = st.area; $r.value = Math.min(st.area, 10000);
  $$('input[name=cQuality]', root).forEach((r) => { r.checked = r.value === st.quality; });

  function render() {
    const area = Number($a.value), err = $('#cAreaE');
    const bad = !Number.isFinite(area) || area < CALC.minArea || area > CALC.maxArea;
    $a.setAttribute('aria-invalid', bad); err.textContent = bad ? `Enter an area between ${fmt(CALC.minArea)} and ${fmt(CALC.maxArea)} sq ft.` : '';
    const out = $('#cOut');
    if (bad) { out.innerHTML = '<div class="calc-empty"><h3>Enter a valid area</h3><p>Your estimate will appear here.</p></div>'; return null; }
    Object.assign(st, { type: $('#cType').value, quality: $('input[name=cQuality]:checked', root).value, floors: Number($('#cFloors').value), area });
    const e = calculateEstimate(st);
    out.innerHTML = `<p class="kicker light">Estimated construction cost</p>
      <p class="big" id="cTotal">${inrShort(e.total)}</p><p class="full">${rupees(e.total)} <span>(likely range ${inrShort(e.low)} to ${inrShort(e.high)})</span></p>
      <dl class="rows"><dt>Selected area</dt><dd>${fmt(e.area)} sq ft</dd><dt>Building category</dt><dd>${e.type.name}</dd><dt>Quality</dt><dd>${e.quality.name}</dd><dt>Floors</dt><dd>${e.floors}</dd><dt>Sample rate</dt><dd>${rupees(e.rate)} per sq ft</dd></dl>
      <div class="split">${CALC.split.map(([n, f]) => `<div><span>${n}</span><b>${inrShort(e.total * f)}</b><i style="width:${f * 100}%"></i></div>`).join('')}</div>
      <p class="disclaimer"><strong>Not a quotation.</strong> This is an illustrative estimate using sample rates. Real costs depend on the site, design, materials, market prices and a detailed bill of quantities.</p>
      <div class="row"><button class="btn btn-bronze" type="button" id="cUse">Use these details in the enquiry</button></div>`;
    $('#cUse').addEventListener('click', () => {
      if (typeof prefillEnquiry === 'function' && $('#enqForm')) {
        prefillEnquiry({ service: e.type.service, property: e.type.property, area: e.area, requirements: `Project: ${e.type.name}, ${e.quality.name.toLowerCase()} quality, ${e.floors} floor(s), about ${fmt(e.area)} sq ft. Illustrative calculator estimate: ${inrShort(e.total)}.` });
        $('#enquiry').scrollIntoView({ behavior: 'smooth' }); toast('Details copied into the enquiry form');
      } else location.href = `quote.html?type=${e.type.id}&area=${e.area}&quality=${e.quality.id}&floors=${e.floors}#enquiry`;
    });
    return e;
  }
  root.addEventListener('input', (ev) => {
    if (ev.target === $r) $a.value = $r.value; else if (ev.target === $a && Number($a.value) <= 10000) $r.value = $a.value;
    render();
  });
  root.addEventListener('change', render);
  $('#calcForm').addEventListener('submit', (ev) => { ev.preventDefault(); if (render()) { if (innerWidth < 900) $('#cOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); } else $a.focus(); });
  render();
}
ready(() => { initCalculator(); observe(); });

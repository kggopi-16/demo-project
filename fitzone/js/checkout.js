/* Checkout page: summary, validation, demo order confirmation */
(() => {
  if (PAGE !== 'checkout') return;
  let placed = false;
  const rules = {
    coName:  [(v) => v.trim().length >= 2, 'Enter your full name.'],
    coEmail: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), 'Enter a valid email, like name@example.com.'],
    coPhone: [(v) => { const d = v.replace(/\D/g, ''); return d.length === 10 || (d.length === 12 && d.startsWith('91')); }, 'Enter a 10-digit phone number.'],
    coAddr:  [(v) => v.trim().length >= 10, 'Enter your full address (at least 10 characters).'],
    coCity:  [(v) => /^[A-Za-z][A-Za-z .'-]{1,}$/.test(v.trim()), 'Enter your city.'],
    coPin:   [(v) => /^\d{6}$/.test(v.trim()), 'Enter a 6-digit postal code.']
  };
  const linesHTML = (lines) => lines.map(({ product: p, qty }) => `<div class="sum-line"><img src="${p.img}" alt="" data-label="${esc(p.name)}"><div>${esc(p.name)}<br><small>Qty ${qty} × ${money(p.price)}</small></div><b>${money(p.price * qty)}</b></div>`).join('');

  function renderSummary() {
    if (placed) return;
    const lines = cartLines();
    if (!lines.length) {
      $('#coGrid').innerHTML = `<div class="co-form" style="grid-column:1/-1;text-align:center"><h2>Your cart is empty</h2><p style="color:var(--mute)">Add something to your cart before checking out.</p><a class="btn btn-lime" href="shop.html" style="justify-self:center">Browse products</a></div>`;
      return;
    }
    const sub = calculateSubtotal(), del = calculateDelivery(sub);
    $('#coSummary').innerHTML = `<h2>Order summary</h2>${linesHTML(lines)}
      <div class="line"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="line"><span>Delivery</span><span>${del ? money(del) : 'Free'}</span></div>
      <div class="line total"><span>Total</span><span>${money(sub + del)}</span></div>`;
    $('#placeBtn').textContent = `Place Order · ${money(sub + del)}`;
  }

  function validate() {
    let first = null;
    Object.entries(rules).forEach(([id, [test, msg]]) => {
      const input = $('#' + id), ok = test(input.value), err = $('#' + id + 'E');
      input.closest('.field').classList.toggle('bad', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (err) { err.textContent = ok ? '' : msg; input.setAttribute('aria-describedby', id + 'E'); }
      if (!ok && !first) first = input;
    });
    if (first) first.focus();
    return !first;
  }

  document.addEventListener('cart:change', renderSummary);
  renderSummary();

  const form = $('#coForm');
  if (!form) return;
  Object.keys(rules).forEach((id) => $('#' + id).addEventListener('input', () => { if ($('#' + id).closest('.field').classList.contains('bad')) validate(); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cartCount()) return toast('Your cart is empty', 'error');
    if (!validate()) return toast('Please fix the highlighted fields', 'error');
    const lines = cartLines(), sub = calculateSubtotal(), del = calculateDelivery(sub);
    const orderId = 'FZ-' + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).slice(2, 6).toUpperCase();
    const name = $('#coName').value.trim().split(/\s+/)[0], city = $('#coCity').value.trim();
    placed = true;
    clearCart();                       // cart + badge reset
    $('#coGrid').hidden = true;
    const done = $('#coDone');
    done.innerHTML = `<div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg></div>
      <h2>Order confirmed, ${esc(name)}!</h2><p style="color:var(--mute)">We'll deliver to ${esc(city)} in 3–6 working days. This is a demo, so nothing was charged.</p>
      <div class="oid">${orderId}</div>
      <div style="margin:18px 0">${linesHTML(lines)}
        <div class="line" style="margin-top:10px"><span>Delivery</span><span>${del ? money(del) : 'Free'}</span></div>
        <div class="line total"><span>Total</span><span>${money(sub + del)}</span></div></div>
      <a class="btn btn-lime" href="shop.html">Continue Shopping</a>`;
    done.hidden = false; done.scrollIntoView({ behavior: 'smooth' });
    toast('Order placed successfully');
  });
})();

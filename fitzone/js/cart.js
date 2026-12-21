/* Cart logic: every number is derived from the saved cart ({id, qty} lines) */
const CART_KEY = 'fitzone_cart';
const FREE_DELIVERY_OVER = 2999;
const DELIVERY_CHARGE = 99;
const MAX_PER_ITEM = 10;

function getCart() { return (store.get(CART_KEY, []) || []).filter((i) => getProduct(i.id) && i.qty > 0); }
function saveCart(cart) { store.set(CART_KEY, cart); document.dispatchEvent(new CustomEvent('cart:change')); }
const maxQty = (p) => Math.min(MAX_PER_ITEM, p.stock);

/* returns 'ok' | 'oos' | 'max' */
function addToCart(id, qty = 1) {
  const p = getProduct(id);
  if (!p || p.stock <= 0) return 'oos';
  const cart = getCart(), line = cart.find((i) => i.id === p.id);   // same product: bump quantity, no duplicate line
  let status = 'ok';
  if (line) { if (line.qty >= maxQty(p)) return 'max'; line.qty = Math.min(maxQty(p), line.qty + qty); }
  else cart.push({ id: p.id, qty: Math.min(maxQty(p), qty) });
  saveCart(cart);
  return status;
}
function removeFromCart(id) { saveCart(getCart().filter((i) => i.id !== Number(id))); }
function updateQuantity(id, qty) {
  const p = getProduct(id);
  if (qty <= 0) return removeFromCart(id);
  const cart = getCart(), line = cart.find((i) => i.id === Number(id));
  if (!line) return;
  line.qty = Math.min(maxQty(p), qty);
  saveCart(cart);
}
function clearCart() { saveCart([]); }
function cartLines() { return getCart().map((i) => ({ ...i, product: getProduct(i.id) })); }
function cartCount() { return getCart().reduce((n, i) => n + i.qty, 0); }
function calculateSubtotal() { return getCart().reduce((s, i) => s + getProduct(i.id).price * i.qty, 0); }
function calculateDelivery(sub = calculateSubtotal()) { return sub === 0 || sub >= FREE_DELIVERY_OVER ? 0 : DELIVERY_CHARGE; }
function calculateTotal() { const s = calculateSubtotal(); return s + calculateDelivery(s); }

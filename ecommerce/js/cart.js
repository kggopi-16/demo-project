/* Cart state, persisted in localStorage. Items are {id, qty}. */
const Cart = (() => {
  const KEY = 'fernhill_cart';
  const MAX_QTY = 20;
  let items = (store.get(KEY, []) || []).filter((i) => getProduct(i.id) && i.qty > 0);
  const listeners = [];
  const emit = () => { store.set(KEY, items); listeners.forEach((fn) => fn(items)); };
  const find = (id) => items.find((i) => i.id === Number(id));
  return {
    add(id, qty = 1) {
      id = Number(id);
      const line = find(id);
      if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);   // same product: bump quantity
      else items.push({ id, qty: Math.min(MAX_QTY, qty) });
      emit();
    },
    setQty(id, qty) {
      const line = find(id);
      if (!line) return;
      if (qty <= 0) return this.remove(id);
      line.qty = Math.min(MAX_QTY, qty);
      emit();
    },
    remove(id) { items = items.filter((i) => i.id !== Number(id)); emit(); },
    clear() { items = []; emit(); },
    items: () => items.map((i) => ({ ...i, product: getProduct(i.id) })),
    count: () => items.reduce((n, i) => n + i.qty, 0),
    subtotal: () => items.reduce((sum, i) => sum + getProduct(i.id).price * i.qty, 0),
    total() { return this.subtotal(); },   // delivery is free in this demo
    onChange: (fn) => listeners.push(fn)
  };
})();

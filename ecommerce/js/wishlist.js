/* Wishlist state, persisted in localStorage */
const Wishlist = (() => {
  const KEY = 'fernhill_wishlist';
  let ids = (store.get(KEY, []) || []).filter((id) => getProduct(id));
  const listeners = [];
  const emit = () => { store.set(KEY, ids); listeners.forEach((fn) => fn(ids)); };
  return {
    has: (id) => ids.includes(Number(id)),
    toggle(id) {
      id = Number(id);
      const added = !ids.includes(id);
      ids = added ? [...ids, id] : ids.filter((x) => x !== id);
      emit();
      return added;
    },
    all: () => ids.slice(),
    count: () => ids.length,
    onChange: (fn) => listeners.push(fn)
  };
})();

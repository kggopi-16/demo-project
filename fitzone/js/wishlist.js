/* Wishlist: persisted in localStorage */
const WISH_KEY = 'fitzone_wishlist';
function getWishlist() { return (store.get(WISH_KEY, []) || []).filter((id) => getProduct(id)); }
function isWished(id) { return getWishlist().includes(Number(id)); }
function toggleWishlist(id) {
  id = Number(id);
  const list = getWishlist();
  const added = !list.includes(id);
  store.set(WISH_KEY, added ? [...list, id] : list.filter((x) => x !== id));
  document.dispatchEvent(new CustomEvent('wishlist:change'));
  return added;
}

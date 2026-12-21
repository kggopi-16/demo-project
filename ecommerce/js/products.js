/* Product data + shared helpers (loaded first) */
const CURRENCY = '₹';
const U = (id) => `https://images.unsplash.com/photo-${id}?w=700&q=80&auto=format&fit=crop`;

const CATEGORIES = [
  { name: 'Audio',    tagline: 'Headphones & speakers', img: U('1505740420928-5e560c06d30e') },
  { name: 'Watches',  tagline: 'Analog & smart',        img: U('1523275335684-37898b6baf30') },
  { name: 'Bags',     tagline: 'Carry it all',          img: U('1553062407-98eeb64c6a62') },
  { name: 'Footwear', tagline: 'Built for miles',       img: U('1542291026-7eec264c27ff') }
];

const PRODUCTS = [
  { id: 1,  name: 'Halo Wireless Headphones',  category: 'Audio',    price: 7499, original: 9999,  rating: 4.7, reviews: 412, featured: true,  trending: true,  img: U('1505740420928-5e560c06d30e'), desc: 'Over-ear headphones with active noise cancelling and 40 hours of battery. Soft memory-foam cushions stay comfortable all day.' },
  { id: 2,  name: 'Pulse Studio Headset',      category: 'Audio',    price: 5299, original: null,  rating: 4.4, reviews: 188, featured: false, trending: false, img: U('1583394838336-acd977736f90'), desc: 'Closed-back studio headset with a flat, honest sound. Detachable cable and a folding frame for travel.' },
  { id: 3,  name: 'Drift True Wireless Buds',  category: 'Audio',    price: 3299, original: 4499,  rating: 4.5, reviews: 640, featured: true,  trending: true,  img: U('1590658268037-6bf12165a8df'), desc: 'Compact earbuds with 8 hours of playback per charge, 24 more in the case, and a water-resistant body.' },
  { id: 4,  name: 'Meridian Steel Watch',      category: 'Watches',  price: 8999, original: 12499, rating: 4.8, reviews: 256, featured: true,  trending: false, img: U('1523275335684-37898b6baf30'), desc: 'Brushed stainless steel case, sapphire-coated glass and a quartz movement that keeps time within seconds a month.' },
  { id: 5,  name: 'Orbit Smartwatch',          category: 'Watches',  price: 6499, original: 7999,  rating: 4.3, reviews: 903, featured: false, trending: true,  img: U('1546868871-7041f2a55e12'),    desc: 'Heart-rate, sleep and step tracking with a bright always-on display and a 7-day battery.' },
  { id: 6,  name: 'Field Canvas Watch',        category: 'Watches',  price: 3999, original: null,  rating: 4.2, reviews: 97,  featured: false, trending: false, img: U('1524592094714-0f0654e20314'), desc: 'A simple three-hand watch on a washed canvas strap. Light enough to forget you are wearing it.' },
  { id: 7,  name: 'Summit Daypack 22L',        category: 'Bags',     price: 3499, original: 4999,  rating: 4.6, reviews: 531, featured: true,  trending: true,  img: U('1553062407-98eeb64c6a62'),    desc: 'Water-resistant daypack with a padded 15-inch laptop sleeve, hidden pocket and breathable straps.' },
  { id: 8,  name: 'Harbor Leather Satchel',    category: 'Bags',     price: 6999, original: null,  rating: 4.5, reviews: 144, featured: false, trending: false, img: U('1548036328-c9fa89d128fa'),    desc: 'Full-grain leather satchel that softens and darkens with use. Fits a tablet, notebook and daily essentials.' },
  { id: 9,  name: 'Market Everyday Tote',      category: 'Bags',     price: 1799, original: 2299,  rating: 4.1, reviews: 321, featured: false, trending: false, img: U('1590874103328-eac38a683ce7'), desc: 'Heavyweight cotton tote with an inner zip pocket. Machine washable and made to carry a lot.' },
  { id: 10, name: 'Stride Run Sneakers',       category: 'Footwear', price: 4999, original: 6999,  rating: 4.6, reviews: 778, featured: true,  trending: true,  img: U('1542291026-7eec264c27ff'),    desc: 'Lightweight running shoes with a responsive foam midsole and a breathable knit upper.' },
  { id: 11, name: 'Court Classic Low',         category: 'Footwear', price: 3799, original: null,  rating: 4.4, reviews: 459, featured: false, trending: false, img: U('1491553895911-0055eca6402d'), desc: 'A clean low-top for everyday wear, with a cushioned insole and a grippy rubber cupsole.' },
  { id: 12, name: 'Trail Grip Runners',        category: 'Footwear', price: 5599, original: 6999,  rating: 4.3, reviews: 215, featured: false, trending: false, img: U('1549298916-b41d501d3772'),    desc: 'Rugged outsole and a reinforced toe cap for wet trails and uneven ground.' }
];

/* shared helpers */
const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#e8ebef"/><text x="300" y="310" font-family="sans-serif" font-size="28" fill="#98a2ad" text-anchor="middle">Image unavailable</text></svg>');
const money = (n) => CURRENCY + Math.round(n).toLocaleString('en-IN');
const discountOf = (p) => (p.original ? Math.round((1 - p.price / p.original) * 100) : 0);
const getProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const store = {
  get(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; } },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ } }
};

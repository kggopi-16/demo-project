/* Product data + shared helpers (loaded first) */
const CURRENCY = '₹';
const U = (id) => `https://images.unsplash.com/photo-${id}?w=700&q=80&auto=format&fit=crop`;

const CATEGORIES = [
  { id: 'supplements', name: 'Protein & Supplements', short: 'Supplements', tag: 'Fuel every rep',   img: U('1593095948071-474c5cc2989d') },
  { id: 'equipment',   name: 'Gym Equipment',         short: 'Equipment',   tag: 'Iron that lasts', img: U('1583454110551-21f2fa2afe61') },
  { id: 'accessories', name: 'Fitness Accessories',   short: 'Accessories', tag: 'Grip, wrap, lift', img: U('1517836357463-d25dfeac3438') },
  { id: 'apparel',     name: 'Gym Apparel',           short: 'Apparel',     tag: 'Train in comfort', img: U('1556821840-3a63f95609a7') },
  { id: 'home',        name: 'Home Workout Essentials', short: 'Home Workout', tag: 'No gym, no excuses', img: U('1601925260368-ae2f83cf8b7f') },
  { id: 'recovery',    name: 'Health & Recovery',     short: 'Recovery',    tag: 'Rest like you mean it', img: U('1599901860904-17e6ed7083a0') }
];

const P = (id, name, cat, price, original, rating, reviews, stock, img, desc, specs, trending = false) =>
  ({ id, name, cat, price, original, rating, reviews, stock, img: U(img), desc, specs, trending });

const PRODUCTS = [
  P(1,  'Whey Protein Isolate 2kg',        'supplements', 4999, 6499, 4.7, 1280, 40, '1593095948071-474c5cc2989d', 'Fast-absorbing whey isolate with 25g protein per scoop and very low sugar. Mixes smooth in water or milk, with no clumps.', [['Size','2 kg (66 servings)'],['Protein','25 g per 30 g scoop'],['Flavour','Double chocolate'],['Best for','Post-workout']], true),
  P(2,  'Creatine Monohydrate 250g',       'supplements', 1299, 1799, 4.8, 2104, 80, '1579722821273-0f6c7d44362f', 'Micronized creatine monohydrate for strength and power. Unflavoured, so it mixes into anything.', [['Size','250 g (83 servings)'],['Serving','3 g daily'],['Form','Micronized powder'],['Flavour','Unflavoured']], true),
  P(3,  'Ultra Mass Gainer 3kg',          'supplements', 3499, 4499, 4.2, 612,  25, '1546483875-ad9014c88eba', 'A calorie-dense blend of carbs and protein for lifters who struggle to gain weight. 1,250 kcal per serving.', [['Size','3 kg'],['Calories','1,250 kcal / serving'],['Protein','50 g / serving'],['Flavour','Vanilla']]),
  P(4,  'Ignite Pre-Workout 300g',         'supplements', 1899, 2499, 4.4, 890,  4,  '1622484211148-7d5a0c2f7b7f', 'Clean energy and focus with caffeine, citrulline and beta-alanine. Mild tingles, no crash.', [['Size','300 g (30 servings)'],['Caffeine','200 mg / serving'],['Flavour','Blue raspberry'],['Best for','30 min before training']]),
  P(5,  'Protein Bars, Box of 12',         'supplements', 1199, 1499, 4.3, 745,  60, '1622484212850-eb596d769edc', '20g protein per bar with a soft cookie-dough texture. Easy to toss in a gym bag.', [['Pack','12 × 60 g bars'],['Protein','20 g per bar'],['Sugar','Under 3 g'],['Flavour','Cookie dough']]),
  P(6,  'Pro Shaker Bottle 700ml',         'supplements', 399,  599,  4.5, 1530, 150,'1602143407151-7111542de6e8', 'Leak-proof shaker with a stainless mixing ball and a measuring window. BPA-free and dishwasher safe.', [['Capacity','700 ml'],['Material','BPA-free PP'],['Lid','Leak-proof flip cap'],['Mixer','Stainless steel ball']]),
  P(7,  'Adjustable Dumbbell Set 24kg',    'equipment',   9999, 13999,4.6, 438,  12, '1583454110551-21f2fa2afe61', 'Replaces a full rack: change from 2.5 kg to 24 kg per hand in seconds with the quick-lock dial.', [['Range','2.5 – 24 kg per dumbbell'],['Increments','2.5 kg'],['Grip','Knurled steel handle'],['Tray','Included']], true),
  P(8,  'Resistance Band Set (5 Levels)',  'equipment',   899,  1299, 4.4, 1760, 90, '1598289431512-b97b0917affc', 'Five latex loop bands, light to extra heavy, with a carry pouch and a printed exercise guide.', [['Pieces','5 bands'],['Resistance','5–50 kg'],['Material','Natural latex'],['Includes','Pouch and guide']]),
  P(9,  'Olympic Weight Plates, 20kg Pair','equipment',   4499, null, 4.7, 205,  18, '1517344884509-a0c97ec11bcc', 'Rubber-coated cast iron plates with a 50 mm bore. Quiet on the floor and easy on the barbell.', [['Weight','2 × 10 kg'],['Bore','50 mm (Olympic)'],['Finish','Rubber coated'],['Tolerance','± 1%']]),
  P(10, 'Cast Iron Kettlebell 12kg',       'equipment',   2299, 2999, 4.5, 367,  30, '1517344884509-a0c97ec11bcc', 'Single-piece cast iron kettlebell with a smooth wide handle for swings, cleans and goblet squats.', [['Weight','12 kg'],['Material','Cast iron'],['Handle','Powder coated'],['Base','Flat, stable']], true),
  P(11, 'Olympic Barbell 20kg, 7ft',       'equipment',   12999,16999,4.8, 142,  3,  '1534368786749-b63e05c92717', 'A 7 ft, 20 kg Olympic bar with dual knurl marks and bronze bushings. Rated to 450 kg.', [['Length','2.2 m (7 ft)'],['Weight','20 kg'],['Load rating','450 kg'],['Sleeves','Rotating, bushing']]),
  P(12, 'Adjustable Bench Pro',            'equipment',   7999, 10499,4.5, 289,  0,  '1540497077202-7c8a3999166f', 'Seven back positions and three seat positions on a heavy-gauge steel frame. Folds flat for storage.', [['Positions','7 back / 3 seat'],['Capacity','300 kg'],['Frame','Heavy-gauge steel'],['Folds','Yes']]),
  P(13, 'Lifting Straps, Cotton',          'accessories', 499,  799,  4.4, 934,  120,'1517836357463-d25dfeac3438', 'Padded cotton straps that take the load off your grip on deadlifts, rows and shrugs.', [['Length','60 cm'],['Material','Heavy cotton'],['Padding','Neoprene wrist'],['Sold as','Pair']]),
  P(14, 'Gym Gloves, Pro Grip',            'accessories', 699,  999,  4.2, 521,  70, '1583454155184-870a1f63aebc', 'Breathable gloves with silicone palm grip and a padded wrist closure. Sizes S to XL.', [['Palm','Silicone grip'],['Back','Mesh'],['Closure','Velcro wrist'],['Sizes','S – XL']]),
  P(15, 'Wrist Wraps 18 inch',             'accessories', 599,  null, 4.5, 402,  55, '1517836357463-d25dfeac3438', 'Firm cotton wraps with a thumb loop for pressing days. Keep your wrists stacked under heavy loads.', [['Length','18 in (46 cm)'],['Closure','Velcro'],['Loop','Thumb'],['Sold as','Pair']]),
  P(16, 'Knee Sleeves 7mm (Pair)',         'accessories', 1999, 2799, 4.7, 318,  28, '1517836357463-d25dfeac3438', 'Compressive 7 mm neoprene sleeves that keep knees warm and supported on squats and lunges.', [['Thickness','7 mm neoprene'],['Fit','Compression'],['Sizes','S – XL'],['Sold as','Pair']]),
  P(17, 'Speed Skipping Rope',             'accessories', 449,  699,  4.3, 1104, 100,'1434596922112-19c563067271', 'Ball-bearing rope with an adjustable steel cable and foam handles. Built for double-unders.', [['Length','Adjustable, up to 3 m'],['Cable','Coated steel'],['Handles','Foam, ball bearing'],['Weight','180 g']]),
  P(18, 'Insulated Gym Bottle 1L',         'accessories', 799,  1099, 4.6, 686,  65, '1602143407151-7111542de6e8', 'Double-wall steel bottle: 24 hours cold, 12 hours hot. Fits most cup holders.', [['Capacity','1 litre'],['Material','18/8 stainless'],['Cold','24 h'],['Hot','12 h']]),
  P(19, 'Compression T-Shirt',             'apparel',     1299, 1999, 4.4, 540,  45, '1581009146145-b5ef050c2e1e', 'Four-way stretch compression top that wicks sweat and stays put through heavy sets.', [['Fabric','88% polyester, 12% elastane'],['Fit','Compression'],['Sizes','S – XXL'],['Care','Machine wash cold']]),
  P(20, 'Training Shorts 2-in-1',          'apparel',     1099, 1499, 4.3, 477,  50, '1591195853828-11db59a44f6b', 'Lightweight shorts with a built-in compression liner and a zip pocket for your phone or keys.', [['Fabric','Quick-dry polyester'],['Length','7 in inseam'],['Pocket','Zip'],['Sizes','S – XXL']]),
  P(21, 'Heavyweight Training Hoodie',     'apparel',     2799, 3999, 4.7, 389,  22, '1556821840-3a63f95609a7',  'A 400 gsm brushed fleece hoodie with a roomy hood and a kangaroo pocket. Warm-ups and cold mornings sorted.', [['Fabric','400 gsm cotton fleece'],['Fit','Relaxed'],['Sizes','S – XXL'],['Care','Machine wash cold']], true),
  P(22, 'Pro Trainer Shoes',               'apparel',     5499, 7999, 4.6, 764,  35, '1542291026-7eec264c27ff',  'A stable flat sole for lifting with enough cushion for cardio. Breathable knit upper and a locked-in heel.', [['Sole','Flat, high-density'],['Upper','Knit mesh'],['Drop','4 mm'],['Sizes','UK 6 – 12']], true),
  P(23, 'Anti-Slip Yoga Mat 8mm',          'home',        1199, 1699, 4.5, 842,  75, '1601925260368-ae2f83cf8b7f', 'Extra-thick 8 mm mat with a textured non-slip surface. Comes with a carry strap.', [['Thickness','8 mm'],['Size','183 × 61 cm'],['Material','TPE, non-toxic'],['Includes','Carry strap']], true),
  P(24, 'Ab Roller Wheel with Knee Pad',   'home',        799,  1199, 4.2, 455,  60, '1571019613454-1cb2f99b2d8b', 'Dual-wheel ab roller with non-slip handles and a thick knee pad. Compact enough for a drawer.', [['Wheel','Dual, rubber tread'],['Handles','Foam, non-slip'],['Includes','Knee pad'],['Load','Up to 150 kg']]),
  P(25, 'High-Density Foam Roller',        'recovery',    999,  1499, 4.5, 623,  48, '1599901860904-17e6ed7083a0', 'Firm 33 cm foam roller with a grid texture for loosening quads, back and calves after training.', [['Length','33 cm'],['Density','High'],['Surface','Grid texture'],['Core','Hollow EVA']]),
  P(26, 'Percussion Massage Gun',          'recovery',    3999, 5999, 4.6, 910,  16, '1571019613454-1cb2f99b2d8b', 'Quiet brushless motor with 6 speeds and 4 heads. Up to 6 hours of battery on a single USB-C charge.', [['Speeds','6'],['Heads','4'],['Battery','2,500 mAh, 6 h'],['Charging','USB-C']], true)
];

/* shared helpers */
const money = (n) => CURRENCY + Math.round(n).toLocaleString('en-IN');
const discountOf = (p) => (p.original ? Math.round((1 - p.price / p.original) * 100) : 0);
const getProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
const store = {
  get(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; } },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ } }
};
/* If a photo fails to load, swap in a branded placeholder so nothing looks broken */
const fallbackImg = (label) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700"><rect width="700" height="700" fill="#1c1f24"/><g fill="none" stroke="#c8ff00" stroke-width="14" stroke-linecap="round"><path d="M250 350h200M230 300v100M200 320v60M470 300v100M500 320v60"/></g><text x="350" y="500" font-family="Arial Narrow,Arial,sans-serif" font-size="30" font-weight="700" fill="#a3abb4" text-anchor="middle">${String(label || 'FITZONE').replace(/[<&>]/g, '')}</text></svg>`);
const availability = (p) => (p.stock <= 0 ? { cls: 'out', text: 'Out of stock' } : p.stock <= 5 ? { cls: 'low', text: `Only ${p.stock} left` } : { cls: 'in', text: 'In stock' });

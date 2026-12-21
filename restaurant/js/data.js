/* SAVORA — Demo content and menu data. All items, people, reviews and details are fictional. */
(function () {
  'use strict';

  const CATEGORIES = [
    { id: 'starters', name: 'Starters', blurb: 'Small plates, bold first impressions.' },
    { id: 'soups', name: 'Soups', blurb: 'Slow-simmered warmth in every spoon.' },
    { id: 'mains', name: 'Main Course', blurb: 'The heart of the SAVORA table.' },
    { id: 'indian', name: 'Indian Cuisine', blurb: 'Regional classics, thoughtfully recreated.' },
    { id: 'continental', name: 'Continental', blurb: 'Clean flavours with European finesse.' },
    { id: 'pizza-pasta', name: 'Pizza & Pasta', blurb: 'Hand-stretched, wood-fired, made to order.' },
    { id: 'desserts', name: 'Desserts', blurb: 'A quiet, sweet finish.' },
    { id: 'beverages', name: 'Beverages', blurb: 'Sips that lift every course.' }
  ];

  const MENU = [
    /* ---------------- STARTERS ---------------- */
    {
      id: 'paneer-tikka', name: 'Paneer Tikka', category: 'starters', price: 280, diet: 'veg', spice: 1,
      badges: ['popular', 'chef-special'], calories: 340, prepTime: '18 min',
      desc: 'Charred cottage cheese, smoked yoghurt, mint chutney and pickled onion.',
      longDesc: 'Thick cubes of hand-set paneer rest overnight in a smoked yoghurt and Kashmiri chilli marinade, then meet the charcoal grill until softly blistered. Served with house mint chutney, pickled onion and a dusting of chaat masala.',
      ingredients: ['Hand-set paneer', 'Smoked yoghurt', 'Kashmiri chilli', 'Ginger & garlic', 'Mint chutney', 'Pickled onion', 'Chaat masala'],
      allergens: ['Milk']
    },
    {
      id: 'chicken-65', name: 'Chicken 65', category: 'starters', price: 320, diet: 'non-veg', spice: 2,
      badges: ['popular'], calories: 410, prepTime: '20 min',
      desc: 'Crisp fried chicken tossed with curry leaf, chilli and yoghurt drizzle.',
      longDesc: 'A Chennai tavern favourite, reimagined. Boneless chicken is marinated in ginger, garlic and red chilli, fried until feather-light, then tossed in a hot pan with curry leaves, green chilli and a cooling yoghurt drizzle.',
      ingredients: ['Chicken thigh', 'Curry leaf', 'Green chilli', 'Ginger & garlic', 'Rice flour', 'Yoghurt', 'Lime'],
      allergens: ['Milk']
    },
    {
      id: 'truffle-crostini', name: 'Truffle Mushroom Crostini', category: 'starters', price: 290, diet: 'veg', spice: 0,
      badges: ['new'], calories: 290, prepTime: '15 min',
      desc: 'Sourdough, garlic-butter mushrooms, truffle cream and chives.',
      longDesc: 'Toasted sourdough rubbed with roasted garlic, piled with buttery button and oyster mushrooms, finished with a light truffle cream and a shower of chives. Elegant, earthy and made for sharing.',
      ingredients: ['Sourdough', 'Button mushroom', 'Oyster mushroom', 'Truffle cream', 'Cultured butter', 'Garlic', 'Chives'],
      allergens: ['Gluten', 'Milk']
    },
    {
      id: 'pepper-chicken', name: 'Chettinad Pepper Chicken', category: 'starters', price: 340, diet: 'non-veg', spice: 3,
      badges: ['chef-special'], calories: 380, prepTime: '22 min',
      desc: 'Dry-roasted pepper chicken with curry leaf and coconut slivers.',
      longDesc: 'Inspired by the kitchens of Chettinad, this fiery dry starter uses freshly ground black pepper, fennel, stone flower and coconut. The chicken is slow-roasted in a cast-iron pan until every piece is glossy and deeply aromatic.',
      ingredients: ['Chicken', 'Black pepper', 'Fennel', 'Stone flower', 'Coconut', 'Curry leaf', 'Shallots'],
      allergens: []
    },
    {
      id: 'crispy-corn', name: 'Crispy Corn Chaat', category: 'starters', price: 210, diet: 'veg', spice: 1,
      badges: [], calories: 260, prepTime: '12 min',
      desc: 'Golden corn kernels, tamarind glaze, onion, sev and coriander.',
      longDesc: 'Sweet corn kernels are lightly battered and fried until crisp, then tossed in a tangy tamarind glaze with finely chopped onion, tomato, coriander and a generous crunch of sev.',
      ingredients: ['Sweet corn', 'Tamarind', 'Red onion', 'Tomato', 'Sev', 'Coriander', 'Chaat masala'],
      allergens: ['Gluten']
    },

    /* ---------------- SOUPS ---------------- */
    {
      id: 'mushroom-soup', name: 'Cream of Mushroom Soup', category: 'soups', price: 180, diet: 'veg', spice: 0,
      badges: ['popular'], calories: 210, prepTime: '12 min',
      desc: 'Velvety wild mushroom soup with thyme oil and toasted seeds.',
      longDesc: 'A slow-cooked blend of button, shiitake and oyster mushrooms finished with a touch of cream and perfumed with thyme oil. Toasted pumpkin seeds add a delicate crunch to every spoon.',
      ingredients: ['Button mushroom', 'Shiitake', 'Oyster mushroom', 'Cream', 'Thyme', 'Vegetable stock', 'Pumpkin seeds'],
      allergens: ['Milk']
    },
    {
      id: 'tomato-shorba', name: 'Roasted Tomato & Basil Shorba', category: 'soups', price: 190, diet: 'veg', spice: 1,
      badges: [], calories: 150, prepTime: '10 min',
      desc: 'Fire-roasted vine tomatoes, basil and a hint of black pepper.',
      longDesc: 'Vine tomatoes are roasted until sweet and concentrated, then simmered with basil, garlic and a whisper of black pepper. A bright, comforting shorba that is naturally light.',
      ingredients: ['Vine tomato', 'Basil', 'Garlic', 'Black pepper', 'Olive oil', 'Vegetable stock'],
      allergens: []
    },
    {
      id: 'chicken-soup', name: 'Chicken Clear Soup', category: 'soups', price: 200, diet: 'non-veg', spice: 0,
      badges: [], calories: 170, prepTime: '10 min',
      desc: 'Double-cleared chicken broth with tender chicken and spring onion.',
      longDesc: 'A clean, restorative broth simmered for six hours with root vegetables and herbs, then cleared until golden. Shredded chicken, spring onion and a squeeze of lime keep it light and bright.',
      ingredients: ['Chicken broth', 'Chicken breast', 'Carrot', 'Spring onion', 'Celery', 'Lime', 'Bay leaf'],
      allergens: []
    },
    {
      id: 'rasam', name: 'Rasam & Rice Crisps', category: 'soups', price: 160, diet: 'veg', spice: 1,
      badges: [], calories: 140, prepTime: '10 min',
      desc: 'Peppery Tamil rasam with tomato, tamarind and crisp rice crackers.',
      longDesc: 'Our rasam is a house staple: tamarind, ripe tomato, crushed pepper and cumin tempered with ghee and curry leaves. Served piping hot with thin rice crisps for dipping.',
      ingredients: ['Tamarind', 'Tomato', 'Black pepper', 'Cumin', 'Curry leaf', 'Ghee', 'Rice crisps'],
      allergens: ['Milk']
    },

    /* ---------------- MAIN COURSE ---------------- */
    {
      id: 'butter-chicken', name: 'Butter Chicken', category: 'mains', price: 390, diet: 'non-veg', spice: 1,
      badges: ['popular', 'chef-special'], calories: 560, prepTime: '25 min',
      desc: 'Tandoori chicken, slow-cooked tomato gravy, cream and fenugreek.',
      longDesc: 'Chicken is marinated in yoghurt and spices, grilled in the tandoor, then folded into a silky tomato gravy simmered with butter, cream and kasuri methi. Rich, aromatic and best mopped up with laccha paratha.',
      ingredients: ['Chicken', 'Tomato', 'Cultured butter', 'Cream', 'Kasuri methi', 'Yoghurt', 'Garam masala'],
      allergens: ['Milk']
    },
    {
      id: 'paneer-butter-masala', name: 'Paneer Butter Masala', category: 'mains', price: 310, diet: 'veg', spice: 1,
      badges: ['popular'], calories: 480, prepTime: '22 min',
      desc: 'Soft paneer in a velvet tomato-cashew gravy with toasted kasuri methi.',
      longDesc: 'A house favourite made with creamy tomato and cashew gravy, a knob of butter and a pinch of sugar to balance the acidity. Cubes of fresh paneer are added at the last moment so they stay pillowy soft.',
      ingredients: ['Paneer', 'Tomato', 'Cashew', 'Cultured butter', 'Cream', 'Kasuri methi', 'Garam masala'],
      allergens: ['Milk', 'Nuts']
    },
    {
      id: 'chicken-biryani', name: 'Chicken Biryani', category: 'mains', price: 350, diet: 'non-veg', spice: 2,
      badges: ['popular', 'chef-special'], calories: 690, prepTime: '35 min',
      desc: 'Seeraga samba rice dum-cooked with chicken, mint and fried onion.',
      longDesc: 'We use fragrant seeraga samba rice, layered with tender chicken, mint, coriander and crisp fried onions, then sealed and dum-cooked with saffron milk. Served with raita and a lightly spiced brinjal gravy.',
      ingredients: ['Seeraga samba rice', 'Chicken', 'Yoghurt', 'Mint', 'Fried onion', 'Saffron', 'Whole spices'],
      allergens: ['Milk', 'Nuts']
    },
    {
      id: 'veg-biryani', name: 'Veg Biryani', category: 'mains', price: 260, diet: 'veg', spice: 1,
      badges: [], calories: 580, prepTime: '30 min',
      desc: 'Aromatic rice with seasonal vegetables, herbs and caramelised onion.',
      longDesc: 'Seeraga samba rice is dum-cooked with carrot, beans, potato, green peas and cauliflower, perfumed with mint, coriander and whole spices. Finished with fried onions and served with cooling raita.',
      ingredients: ['Seeraga samba rice', 'Seasonal vegetables', 'Mint', 'Coriander', 'Fried onion', 'Yoghurt', 'Whole spices'],
      allergens: ['Milk', 'Nuts']
    },
    {
      id: 'mutton-rogan-josh', name: 'Mutton Rogan Josh', category: 'mains', price: 440, diet: 'non-veg', spice: 3,
      badges: ['chef-special'], calories: 620, prepTime: '40 min',
      desc: 'Slow-braised mutton, Kashmiri chillies, fennel and smoked ghee.',
      longDesc: 'Tender pieces of bone-in mutton are braised slowly with Kashmiri chilli, fennel, ginger and yoghurt until the gravy turns deep red and glossy. A finish of smoked ghee adds a gentle, lingering warmth.',
      ingredients: ['Mutton', 'Kashmiri chilli', 'Fennel', 'Yoghurt', 'Ginger', 'Ghee', 'Whole spices'],
      allergens: ['Milk']
    },

    /* ---------------- INDIAN CUISINE ---------------- */
    {
      id: 'chettinad-chicken', name: 'Chettinad Chicken Curry', category: 'indian', price: 380, diet: 'non-veg', spice: 3,
      badges: ['chef-special'], calories: 520, prepTime: '30 min',
      desc: 'Robust country chicken curry with freshly ground Chettinad masala.',
      longDesc: 'A bold, rustic curry built on freshly roasted and ground Chettinad spices — black pepper, fennel, star anise and stone flower. Country chicken is simmered until tender and the gravy is finished with coconut oil and curry leaves.',
      ingredients: ['Country chicken', 'Black pepper', 'Fennel', 'Star anise', 'Stone flower', 'Coconut', 'Curry leaf'],
      allergens: []
    },
    {
      id: 'malabar-fish', name: 'Malabar Fish Curry', category: 'indian', price: 420, diet: 'non-veg', spice: 2,
      badges: [], calories: 430, prepTime: '28 min',
      desc: 'Seer fish simmered in coconut, raw mango and kudampuli.',
      longDesc: 'Thick slices of seer fish are gently poached in a coconut milk gravy sharpened with kudampuli and raw mango. The result is a coastal curry that is tangy, creamy and delicately spiced.',
      ingredients: ['Seer fish', 'Coconut milk', 'Kudampuli', 'Raw mango', 'Shallots', 'Green chilli', 'Curry leaf'],
      allergens: ['Fish']
    },
    {
      id: 'dal-makhani', name: 'Dal Makhani', category: 'indian', price: 270, diet: 'veg', spice: 1,
      badges: ['popular'], calories: 390, prepTime: '25 min',
      desc: 'Black urad dal slow-cooked overnight with butter and cream.',
      longDesc: 'Whole black lentils and kidney beans are soaked, then simmered overnight on a low flame with tomato, ginger and garlic. Finished with cultured butter and cream, it is as smooth as it is soulful.',
      ingredients: ['Black urad dal', 'Kidney beans', 'Tomato', 'Cultured butter', 'Cream', 'Ginger', 'Garlic'],
      allergens: ['Milk']
    },
    {
      id: 'kadai-mushroom', name: 'Kadai Mushroom', category: 'indian', price: 290, diet: 'veg', spice: 2,
      badges: [], calories: 310, prepTime: '20 min',
      desc: 'Mushrooms and bell peppers in a coarse, freshly pounded masala.',
      longDesc: 'Button mushrooms and tri-colour bell peppers are tossed in a kadai with onions, tomato and a coarse masala of coriander and red chilli. A sprinkle of crushed kasuri methi brings everything together.',
      ingredients: ['Button mushroom', 'Bell pepper', 'Onion', 'Tomato', 'Coriander seed', 'Red chilli', 'Kasuri methi'],
      allergens: ['Milk']
    },
    {
      id: 'parotta-kurma', name: 'Kerala Parotta & Kurma', category: 'indian', price: 240, diet: 'veg', spice: 1,
      badges: [], calories: 520, prepTime: '25 min',
      desc: 'Flaky layered parotta with a fragrant vegetable and coconut kurma.',
      longDesc: 'A street-side classic from Tamil Nadu and Kerala. Hand-slapped parotta is griddled until flaky and served with a mild coconut kurma of potato, carrot, peas and whole spices.',
      ingredients: ['Maida', 'Potato', 'Carrot', 'Green peas', 'Coconut', 'Onion', 'Whole spices'],
      allergens: ['Gluten', 'Milk']
    },

    /* ---------------- CONTINENTAL ---------------- */
    {
      id: 'grilled-chicken', name: 'Grilled Herb Chicken', category: 'continental', price: 420, diet: 'non-veg', spice: 0,
      badges: [], calories: 480, prepTime: '28 min',
      desc: 'Chargrilled chicken breast, rosemary jus, mash and garden greens.',
      longDesc: 'Chicken breast is brined for twelve hours, rubbed with rosemary, thyme and garlic, then chargrilled until juicy. Served over truffle mash with a glossy rosemary jus and seasonal greens.',
      ingredients: ['Chicken breast', 'Rosemary', 'Thyme', 'Potato', 'Truffle', 'Butter', 'Seasonal greens'],
      allergens: ['Milk']
    },
    {
      id: 'lemon-basa', name: 'Pan-Seared Basa with Lemon Butter', category: 'continental', price: 460, diet: 'non-veg', spice: 0,
      badges: ['chef-special'], calories: 420, prepTime: '25 min',
      desc: 'Crisp-skinned basa, lemon butter sauce, asparagus and herb rice.',
      longDesc: 'Basa fillets are seared skin-side down until crackling crisp and basted with brown butter, lemon and capers. Served with herbed pilaf and tender asparagus for a bright, refined plate.',
      ingredients: ['Basa fish', 'Lemon', 'Capers', 'Butter', 'Asparagus', 'Basmati rice', 'Parsley'],
      allergens: ['Fish', 'Milk']
    },
    {
      id: 'mushroom-risotto', name: 'Mushroom Risotto', category: 'continental', price: 360, diet: 'veg', spice: 0,
      badges: [], calories: 450, prepTime: '25 min',
      desc: 'Creamy carnaroli rice, wild mushrooms, parmesan and truffle oil.',
      longDesc: 'Carnaroli rice is stirred slowly with mushroom stock until al dente, then enriched with sautéed wild mushrooms, aged parmesan and a restrained touch of truffle oil. Finished with fresh parsley.',
      ingredients: ['Carnaroli rice', 'Wild mushroom', 'Parmesan', 'Vegetable stock', 'Shallot', 'Truffle oil', 'Parsley'],
      allergens: ['Milk']
    },
    {
      id: 'lamb-chops', name: 'Herb-Crusted Lamb Chops', category: 'continental', price: 540, diet: 'non-veg', spice: 0,
      badges: ['chef-special'], calories: 590, prepTime: '32 min',
      desc: 'New Zealand lamb, pistachio herb crust, smoked carrot and mint jus.',
      longDesc: 'Lamb racks are seared and pressed with a pistachio, parsley and thyme crust, then roasted to a blushing medium. Served with smoked carrot purée, charred baby carrots and a mint-scented lamb jus.',
      ingredients: ['Lamb chops', 'Pistachio', 'Parsley', 'Thyme', 'Carrot', 'Mint', 'Lamb jus'],
      allergens: ['Nuts', 'Milk']
    },

    /* ---------------- PIZZA & PASTA ---------------- */
    {
      id: 'margherita', name: 'Margherita Pizza', category: 'pizza-pasta', price: 320, diet: 'veg', spice: 0,
      badges: ['popular'], calories: 620, prepTime: '18 min',
      desc: 'San Marzano tomato, fior di latte and basil on a blistered crust.',
      longDesc: 'Our dough is fermented for 48 hours and stretched by hand. It meets a bright San Marzano tomato sauce, creamy fior di latte and fresh basil, then bakes in the wood-fired oven until leopard-spotted.',
      ingredients: ['Fermented dough', 'San Marzano tomato', 'Fior di latte', 'Basil', 'Olive oil', 'Sea salt'],
      allergens: ['Gluten', 'Milk']
    },
    {
      id: 'chicken-pizza', name: 'Smoked Chicken Pizza', category: 'pizza-pasta', price: 390, diet: 'non-veg', spice: 1,
      badges: [], calories: 720, prepTime: '20 min',
      desc: 'Smoked chicken, caramelised onion, jalapeño and mozzarella.',
      longDesc: 'House-smoked chicken is layered over tomato sauce with sweet caramelised onions, pickled jalapeños, mozzarella and a drizzle of smoked chilli honey. Hot, sweet and smoky in every slice.',
      ingredients: ['Fermented dough', 'Smoked chicken', 'Mozzarella', 'Caramelised onion', 'Jalapeño', 'Smoked chilli honey'],
      allergens: ['Gluten', 'Milk']
    },
    {
      id: 'alfredo-pasta', name: 'Alfredo Pasta', category: 'pizza-pasta', price: 340, diet: 'veg', spice: 0,
      badges: ['popular'], calories: 560, prepTime: '18 min',
      desc: 'Fettuccine in a parmesan cream sauce with garlic and cracked pepper.',
      longDesc: 'Silky fettuccine is tossed in a rich sauce of cream, aged parmesan, roasted garlic and cracked black pepper. Finished with fresh herbs and a little lemon zest to keep it lifted.',
      ingredients: ['Fettuccine', 'Cream', 'Parmesan', 'Garlic', 'Black pepper', 'Butter', 'Parsley'],
      allergens: ['Gluten', 'Milk']
    },
    {
      id: 'arrabbiata', name: 'Arrabbiata Pasta', category: 'pizza-pasta', price: 300, diet: 'veg', spice: 2,
      badges: [], calories: 470, prepTime: '16 min',
      desc: 'Penne in a fiery tomato sauce with garlic, chilli and basil.',
      longDesc: 'Penne rigate is coated in a lively sauce of crushed tomatoes, garlic, red chilli flakes and olive oil, simmered briefly to keep the flavours fresh. Finished with basil and a touch of extra virgin olive oil.',
      ingredients: ['Penne', 'Tomato', 'Garlic', 'Red chilli flakes', 'Olive oil', 'Basil'],
      allergens: ['Gluten']
    },
    {
      id: 'aglio-olio', name: 'Spaghetti Aglio e Olio', category: 'pizza-pasta', price: 290, diet: 'veg', spice: 1,
      badges: [], calories: 460, prepTime: '15 min',
      desc: 'Spaghetti, golden garlic, olive oil, chilli and parsley.',
      longDesc: 'A study in simplicity. Spaghetti is emulsified with garlic-infused olive oil, a little pasta water and chilli flakes until glossy, then finished with flat-leaf parsley and toasted breadcrumbs.',
      ingredients: ['Spaghetti', 'Garlic', 'Olive oil', 'Red chilli', 'Parsley', 'Sourdough crumbs'],
      allergens: ['Gluten']
    },

    /* ---------------- DESSERTS ---------------- */
    {
      id: 'brownie', name: 'Chocolate Brownie', category: 'desserts', price: 190, diet: 'veg', spice: 0,
      badges: ['popular'], calories: 380, prepTime: '12 min',
      desc: 'Warm 62% dark chocolate brownie, vanilla bean ice cream, sea salt.',
      longDesc: 'A dense, fudgy brownie made with 62% Belgian dark chocolate and browned butter, served warm with a scoop of vanilla bean ice cream, toasted walnuts and a few flakes of sea salt.',
      ingredients: ['Dark chocolate', 'Cultured butter', 'Egg', 'Walnut', 'Vanilla ice cream', 'Sea salt'],
      allergens: ['Gluten', 'Milk', 'Nuts', 'Egg']
    },
    {
      id: 'tiramisu', name: 'Classic Tiramisu', category: 'desserts', price: 260, diet: 'veg', spice: 0,
      badges: [], calories: 340, prepTime: '10 min',
      desc: 'Espresso-soaked savoiardi, mascarpone cream and cocoa.',
      longDesc: 'Airy mascarpone cream is layered with espresso-soaked savoiardi and finished with a generous veil of Dutch cocoa. Prepared fresh each morning and rested overnight for the perfect balance.',
      ingredients: ['Mascarpone', 'Savoiardi', 'Espresso', 'Cocoa', 'Egg', 'Sugar'],
      allergens: ['Gluten', 'Milk', 'Egg']
    },
    {
      id: 'gulab-jamun-cheesecake', name: 'Gulab Jamun Cheesecake', category: 'desserts', price: 240, diet: 'veg', spice: 0,
      badges: ['chef-special', 'new'], calories: 360, prepTime: '10 min',
      desc: 'Baked cheesecake, rose syrup gulab jamun, pistachio and cardamom.',
      longDesc: 'Our pastry kitchen\'s signature dessert: a creamy baked cheesecake on a cardamom biscuit base, topped with warm mini gulab jamun, rose syrup, slivered pistachio and edible rose petals.',
      ingredients: ['Cream cheese', 'Gulab jamun', 'Rose syrup', 'Pistachio', 'Cardamom', 'Biscuit base'],
      allergens: ['Gluten', 'Milk', 'Nuts']
    },
    {
      id: 'panna-cotta', name: 'Coconut Panna Cotta', category: 'desserts', price: 220, diet: 'veg', spice: 0,
      badges: [], calories: 280, prepTime: '8 min',
      desc: 'Silky coconut panna cotta with passion fruit and toasted coconut.',
      longDesc: 'A delicate coconut milk panna cotta set until just trembling, served with tangy passion fruit coulis, toasted coconut flakes and a crisp tuile.',
      ingredients: ['Coconut milk', 'Cream', 'Passion fruit', 'Sugar', 'Toasted coconut', 'Tuile'],
      allergens: ['Milk', 'Nuts']
    },

    /* ---------------- BEVERAGES ---------------- */
    {
      id: 'lime-soda', name: 'Fresh Lime Soda', category: 'beverages', price: 100, diet: 'veg', spice: 0,
      badges: [], calories: 90, prepTime: '5 min',
      desc: 'Hand-pressed lime, soda and your choice of sweet or salted.',
      longDesc: 'Freshly squeezed Indian lime topped with chilled soda and a pinch of black salt or cane sugar. Simple, sparkling and endlessly refreshing.',
      ingredients: ['Lime', 'Soda', 'Black salt or cane sugar', 'Mint'],
      allergens: []
    },
    {
      id: 'masala-chai', name: 'Masala Chai', category: 'beverages', price: 80, diet: 'veg', spice: 0,
      badges: [], calories: 110, prepTime: '6 min',
      desc: 'Assam tea brewed with ginger, cardamom and green chilli.',
      longDesc: 'A proper cutting chai: strong Assam tea simmered with milk, crushed ginger, green cardamom and a tiny kick of green chilli. Poured hot from the kettle.',
      ingredients: ['Assam tea', 'Milk', 'Ginger', 'Cardamom', 'Green chilli', 'Sugar'],
      allergens: ['Milk']
    },
    {
      id: 'filter-coffee', name: 'Filter Coffee', category: 'beverages', price: 90, diet: 'veg', spice: 0,
      badges: ['popular'], calories: 100, prepTime: '6 min',
      desc: 'Degree coffee served in a traditional tumbler and davara.',
      longDesc: 'A strong decoction of Chikmagalur coffee and chicory, blended with hot frothy milk in the traditional back-and-forth pour. Served in a steel tumbler and davara.',
      ingredients: ['Coffee decoction', 'Milk', 'Sugar'],
      allergens: ['Milk']
    },
    {
      id: 'mango-lassi', name: 'Alphonso Mango Lassi', category: 'beverages', price: 140, diet: 'veg', spice: 0,
      badges: [], calories: 190, prepTime: '5 min',
      desc: 'Alphonso mango, thick curd, saffron and crushed pistachio.',
      longDesc: 'Seasonal Alphonso mango pulp is blended with thick set curd, a little honey and saffron, then topped with crushed pistachio. Cold, creamy and fragrant.',
      ingredients: ['Alphonso mango', 'Curd', 'Honey', 'Saffron', 'Pistachio'],
      allergens: ['Milk', 'Nuts']
    }
  ];

  const COUPONS = {
    SAVORA10: { code: 'SAVORA10', type: 'percent', value: 10, minOrder: 500, maxDiscount: 150, label: '10% off up to ₹150 on orders above ₹500' },
    WELCOME100: { code: 'WELCOME100', type: 'flat', value: 100, minOrder: 700, label: '₹100 off on orders above ₹700' },
    FEAST20: { code: 'FEAST20', type: 'percent', value: 20, minOrder: 1500, maxDiscount: 400, label: '20% off up to ₹400 on orders above ₹1500' },
    FREEDEL: { code: 'FREEDEL', type: 'delivery', value: 0, minOrder: 400, label: 'Free delivery on orders above ₹400' }
  };

  const CHEFS = [
    {
      id: 'arjun', name: 'Chef Arjun Nair', role: 'Head Chef & Culinary Director', shortRole: 'Head Chef',
      experience: '18 years', image: 'assets/images/chefs/chef-arjun.jpg',
      specialities: ['Modern Indian', 'Tandoor & Charcoal', 'Coastal Tamil Cuisine'],
      signature: ['butter-chicken', 'chettinad-chicken', 'chicken-biryani'],
      quote: 'A plate should taste like a place. My work begins with the memory of a kitchen and ends with the guest\'s first bite.',
      bio: 'Born in Palakkad and raised around his grandmother\'s kitchen, Arjun trained in Chennai and later with celebrated kitchens in Bengaluru and London. He leads SAVORA with a simple belief: respect the ingredient, then surprise the guest. His tasting menus pair Tamil pantry staples with modern technique.'
    },
    {
      id: 'meera', name: 'Chef Meera Krishnan', role: 'Sous Chef', shortRole: 'Sous Chef',
      experience: '11 years', image: 'assets/images/chefs/chef-meera.jpg',
      specialities: ['Regional Curries', 'Plant-forward Cooking', 'Fermentation'],
      signature: ['malabar-fish', 'kadai-mushroom', 'paneer-butter-masala'],
      quote: 'Vegetables deserve the centre of the plate. We coax depth from them with fire, time and patience.',
      bio: 'Meera grew up in Madurai, where her family ran a small mess for students. She trained in hotel management in Chennai and worked across South Indian and European kitchens before joining SAVORA. She runs our fermentation lab and develops the vegetable-led menu.'
    },
    {
      id: 'rahul', name: 'Chef Rahul Menon', role: 'Chef de Cuisine — Continental', shortRole: 'Chef de Cuisine',
      experience: '13 years', image: 'assets/images/chefs/chef-rahul.jpg',
      specialities: ['European Classics', 'Wood-fired Pizza', 'Grills & Jus'],
      signature: ['lamb-chops', 'lemon-basa', 'margherita'],
      quote: 'Good cooking is mostly discipline. The drama belongs on the plate, not in the process.',
      bio: 'Rahul started his career in Mumbai and spent five years in Italy learning dough, pasta and the art of the wood-fired oven. At SAVORA he keeps the continental kitchen precise and produce-led, pairing imported technique with ingredients from Tamil Nadu farms.'
    },
    {
      id: 'ananya', name: 'Chef Ananya Iyer', role: 'Pastry Chef', shortRole: 'Pastry Chef',
      experience: '9 years', image: 'assets/images/chefs/chef-ananya.jpg',
      specialities: ['Indian-inspired Desserts', 'Chocolate', 'Viennoiserie'],
      signature: ['gulab-jamun-cheesecake', 'tiramisu', 'brownie'],
      quote: 'Dessert is the last sentence of the meal. I want it to be the one guests remember.',
      bio: 'Ananya fell in love with baking through her mother\'s Christmas cakes in Coimbatore. After patisserie training in Bengaluru and a stint in Paris, she returned home to create desserts that feel familiar yet new — think gulab jamun in a cheesecake or filter coffee in a tiramisu.'
    }
  ];

  const TESTIMONIALS = [
    { name: 'Aarthi Raghavan', role: 'Food writer, Chennai', rating: 5, text: 'SAVORA understands restraint. The Chettinad chicken had all the fire I expected, but it was the balance that stayed with me. Easily one of the most thoughtful dining rooms in the city.' },
    { name: 'Karthik Venkatesh', role: 'Guest since 2023', rating: 5, text: 'We came for our anniversary and left feeling genuinely looked after. The team remembered our names, the lamp lighting was perfect, and that gulab jamun cheesecake is still a topic at home.' },
    { name: 'Priya Natarajan', role: 'Architect, Coimbatore', rating: 5, text: 'The room is beautiful without trying too hard. Warm wood, soft light, space between tables. And the paneer tikka is smoky in a way I have not found elsewhere in Tamil Nadu.' },
    { name: 'Rohan Mehta', role: 'Visiting from Mumbai', rating: 4, text: 'I booked on a whim and was impressed by the service and the biryani. The kitchen was happy to adjust the spice for my daughter. A lovely evening, and I would return on my next trip.' },
    { name: 'Divya & Sanjay', role: 'Corporate dinner hosts', rating: 5, text: 'We hosted twelve clients in the private room. Every course arrived on time, the dietary notes were handled quietly, and the team made us look good. That is rare.' }
  ];

  const GALLERY = [
    { id: 'g1', title: 'The Main Dining Room', category: 'interior', image: 'assets/images/interiors/gallery-interior-1.jpg', span: 'wide' },
    { id: 'g2', title: 'The Brass Bar', category: 'interior', image: 'assets/images/interiors/gallery-interior-2.jpg', span: 'tall' },
    { id: 'g3', title: 'Quiet Corners', category: 'interior', image: 'assets/images/interiors/gallery-interior-3.jpg', span: 'normal' },
    { id: 'g4', title: 'The SAVORA Thali', category: 'dishes', image: 'assets/images/food/gallery-dish-1.jpg', span: 'normal' },
    { id: 'g5', title: 'Petit Four, Big Finish', category: 'dishes', image: 'assets/images/food/gallery-dish-2.jpg', span: 'normal' },
    { id: 'g6', title: 'Sips at Sundown', category: 'dishes', image: 'assets/images/food/gallery-dish-3.jpg', span: 'tall' },
    { id: 'g7', title: 'The Final Garnish', category: 'chefs', image: 'assets/images/interiors/gallery-chef-1.jpg', span: 'normal' },
    { id: 'g8', title: 'Fire & Patience', category: 'chefs', image: 'assets/images/interiors/gallery-chef-2.jpg', span: 'wide' },
    { id: 'g9', title: 'Service, Together', category: 'chefs', image: 'assets/images/interiors/gallery-chef-3.jpg', span: 'normal' },
    { id: 'g10', title: 'Evenings at SAVORA', category: 'ambience', image: 'assets/images/interiors/gallery-ambience-1.jpg', span: 'normal' },
    { id: 'g11', title: 'Under the Lights', category: 'ambience', image: 'assets/images/interiors/gallery-ambience-2.jpg', span: 'normal' },
    { id: 'g12', title: 'Candlelit Celebrations', category: 'events', image: 'assets/images/interiors/gallery-event-1.jpg', span: 'normal' },
    { id: 'g13', title: 'Gather Around', category: 'events', image: 'assets/images/interiors/gallery-event-2.jpg', span: 'normal' },
    { id: 'g14', title: 'A Seat by the Window', category: 'interior', image: 'assets/images/interiors/about-table.jpg', span: 'normal' }
  ];

  const EVENT_TYPES = [
    { id: 'birthday', name: 'Birthday Celebrations', tagline: 'Make the next year sweeter.', image: 'assets/images/interiors/event-birthday.jpg', capacity: '10–60 guests', price: 'From ₹1,499 per guest', desc: 'A candlelit table, a cake from our pastry kitchen and a menu built around the guest of honour. We handle the details so you can be present.' },
    { id: 'corporate', name: 'Corporate Dining', tagline: 'Conversations worth lingering over.', image: 'assets/images/interiors/event-corporate.jpg', capacity: '8–80 guests', price: 'From ₹1,799 per guest', desc: 'Private rooms, pre-plated or family-style menus, and discreet service that keeps business moving. AV support and custom printed menus on request.' },
    { id: 'anniversary', name: 'Anniversary Dinners', tagline: 'For the stories you keep telling.', image: 'assets/images/interiors/event-anniversary.jpg', capacity: '2–20 guests', price: 'From ₹2,499 per guest', desc: 'A five-course tasting menu, a quiet corner, and a few thoughtful touches planned with you. Personalise the evening with a favourite dish or a handwritten note.' },
    { id: 'private', name: 'Private Parties & Buyouts', tagline: 'The whole room, just for you.', image: 'assets/images/interiors/event-private.jpg', capacity: '30–140 guests', price: 'On enquiry', desc: 'Take over the dining room or the terrace for a milestone, a launch or a family reunion. Bespoke menus, a dedicated event captain and full styling available.' }
  ];

  const TIMELINE = [
    { year: '2014', title: 'A Kitchen Table Begins', text: 'Arjun Nair starts hosting twelve-seat supper clubs from a rented kitchen in Alwarpet, cooking the food of his childhood.' },
    { year: '2016', title: 'SAVORA Finds a Home', text: 'The first SAVORA dining room opens on Cathedral Road with 42 covers, an open kitchen and a menu of just sixteen dishes.' },
    { year: '2018', title: 'The Tasting Menu', text: 'A seven-course seasonal tasting menu launches, tracing the Tamil coast from Pulicat to Kanyakumari.' },
    { year: '2020', title: 'Community Kitchen', text: 'During a difficult year, the team prepares and delivers over 20,000 meals with a local food charity.' },
    { year: '2022', title: 'The Garden & Private Room', text: 'A courtyard garden and an intimate private dining room are added, designed around a 60-year-old tamarind tree.' },
    { year: '2025', title: 'A New Chapter', text: 'Meera, Rahul and Ananya join the leadership team. The menu grows to celebrate regional Indian cooking alongside continental craft.' }
  ];

  const RESTAURANT = {
    name: 'SAVORA',
    tagline: 'Where Every Bite Becomes a Memory.',
    phone: '+91 44 4000 1234',
    phoneHref: 'tel:+914440001234',
    email: 'hello@savora.example',
    whatsapp: '919876543210',
    address: '18, Cathedral Road, Gopalapuram, Chennai, Tamil Nadu 600086',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cathedral+Road+Gopalapuram+Chennai',
    hours: [
      { day: 'Tuesday – Thursday', lunch: '12:00 – 3:30 PM', dinner: '6:30 – 11:00 PM' },
      { day: 'Friday – Sunday', lunch: '12:00 – 4:00 PM', dinner: '6:30 – 11:30 PM' },
      { day: 'Monday', lunch: 'Closed', dinner: 'Closed' }
    ]
  };

  /* Every dish image is named after its id inside assets/images/food/. */
  MENU.forEach(function (item) {
    if (!item.image) item.image = 'assets/images/food/' + item.id + '.jpg';
  });

  window.SAVORA_DATA = { CATEGORIES, MENU, COUPONS, CHEFS, TESTIMONIALS, GALLERY, EVENT_TYPES, TIMELINE, RESTAURANT };
})();

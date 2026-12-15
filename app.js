// ==================== INITIAL DATA & STATE ====================
const DEFAULT_CATEGORIES = [
  { id: 'cat-1', name: 'Burgers', order: 1, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-2', name: 'Poulet', order: 2, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-3', name: 'Menus & Combos', order: 3, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-4', name: 'Sandwichs', order: 4, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-5', name: 'Snacks', order: 5, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-6', name: 'Accompagnements', order: 6, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-7', name: 'Boissons', order: 7, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
  { id: 'cat-8', name: 'Desserts', order: 8, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80' }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Classic American Cheese',
    category: 'Burgers',
    price: 3500,
    oldPrice: null,
    promo: false,
    bestseller: true,
    available: true,
    description: 'Steak de bœuf grillé à la flamme, cheddar fondant, salade croquante, tomates fraîches, cornichons et sauce signature.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: 'Simple', extra: 0 }, { label: 'Double Steak', extra: 1500 }],
      sauces: ['Sauce American', 'Barbecue', 'Algerienne', 'Mayonnaise'],
      extras: [{ label: 'Supplément Cheddar', price: 500 }, { label: 'Oignons caramélisés', price: 400 }]
    }
  },
  {
    id: 'prod-2',
    name: 'Double Smash & Bacon',
    category: 'Burgers',
    price: 4800,
    oldPrice: 5500,
    promo: true,
    bestseller: true,
    available: true,
    description: 'Deux steaks smashés croustillants sur les bords, double cheddar, bacon grillé et sauce fumée maison.',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: 'Double (Standard)', extra: 0 }, { label: 'Triple Smash', extra: 1800 }],
      sauces: ['Sauce Fumée', 'Sauce American', 'Poivre'],
      extras: [{ label: 'Supplément Cheddar', price: 500 }, { label: 'Supplément Viande', price: 1500 }]
    }
  },
  {
    id: 'prod-3',
    name: 'Bucket Poulet Croustillant (8 pièces)',
    category: 'Poulet',
    price: 6500,
    oldPrice: 7500,
    promo: true,
    bestseller: true,
    available: true,
    description: '8 morceaux de poulet marinés aux épices secrètes, panés et frits jusqu’à obtenir un croustillant doré.',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: '8 Pièces', extra: 0 }, { label: '12 Pièces', extra: 2500 }],
      sauces: ['Barbecue', 'Spicy Chili', 'Ail & Herbes', 'Ketchup'],
      extras: [{ label: 'Grande frite', price: 1200 }]
    }
  },
  {
    id: 'prod-4',
    name: 'Tenders Croustillants (5 pièces)',
    category: 'Poulet',
    price: 3200,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Filets de poulet tendres à l’intérieur et ultra-croustillants à l’extérieur, servis avec 2 sauces au choix.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80',
    options: {
      sauces: ['Barbecue', 'Miel Moutarde', 'Spicy', 'Mayonnaise']
    }
  },
  {
    id: 'prod-5',
    name: 'Menu King American Burger',
    category: 'Menus & Combos',
    price: 5200,
    oldPrice: 6000,
    promo: true,
    bestseller: true,
    available: true,
    description: 'Double Cheese Burger + Portion de frites dorées + Boisson fraîche 33cl au choix.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: 'Menu Normal', extra: 0 }, { label: 'Menu XL (Grandes frites + 50cl)', extra: 800 }],
      sides: ['Frites Classiques', 'Frites Épicées', 'Coleslaw'],
      sauces: ['Sauce American', 'Ketchup', 'Mayonnaise', 'Barbecue'],
      extras: [{ label: 'Supplément Cheddar', price: 500 }]
    }
  },
  {
    id: 'prod-6',
    name: 'Combo Duo Poulet & Burgers',
    category: 'Menus & Combos',
    price: 8900,
    oldPrice: 10200,
    promo: true,
    bestseller: false,
    available: true,
    description: '2 Burgers Classic Cheese + 4 Tenders croustillants + 2 portions de frites + 2 boissons 33cl.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
    options: {
      sides: ['2x Frites Classiques', '2x Frites Épicées'],
      sauces: ['Sauce American', 'Barbecue', 'Algerienne']
    }
  },
  {
    id: 'prod-7',
    name: 'Crispy Chicken Sandwich',
    category: 'Sandwichs',
    price: 3400,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Filet de poulet pané croustillant, salade iceberg, cheddar fondu et mayonnaise relevée dans un pain moelleux.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80',
    options: {
      sauces: ['Mayonnaise Relevée', 'Barbecue', 'Algerienne'],
      extras: [{ label: 'Supplément Cheddar', price: 500 }]
    }
  },
  {
    id: 'prod-8',
    name: 'Hot Wings Épicées (6 pièces)',
    category: 'Snacks',
    price: 2800,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Ailes de poulet marinées et relevées, croustillantes à souhait.',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80',
    options: {
      sauces: ['Spicy Chili', 'Barbecue', 'Ail & Herbes']
    }
  },
  {
    id: 'prod-9',
    name: 'Frites Croustillantes Cheddar',
    category: 'Accompagnements',
    price: 1800,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Frites dorées nappées de sauce cheddar chaude et onctueuse.',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: 'Moyenne', extra: 0 }, { label: 'Grande', extra: 500 }]
    }
  },
  {
    id: 'prod-10',
    name: 'Soda Frais 33cl',
    category: 'Boissons',
    price: 1000,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Boisson gazeuse bien fraîche servie au retrait.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=700&q=80',
    options: {
      sizes: [{ label: 'Canette 33cl', extra: 0 }, { label: 'Bouteille 50cl', extra: 400 }]
    }
  },
  {
    id: 'prod-11',
    name: 'Sundae Caramel Fondant',
    category: 'Desserts',
    price: 1500,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: true,
    description: 'Crème glacée vanille onctueuse nappée de coulis caramel beurre salé.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80',
    options: {}
  },
  {
    id: 'prod-12',
    name: 'Texas BBQ Burger',
    category: 'Burgers',
    price: 4200,
    oldPrice: null,
    promo: false,
    bestseller: false,
    available: false,
    description: 'Steak de bœuf, oignons croustillants, cheddar affiné et sauce barbecue fumée.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80',
    options: {}
  }
];

const DEFAULT_SETTINGS = {
  name: 'AMERICAN BURGER',
  phone: '[Numéro de téléphone à renseigner]',
  whatsapp: '[Numéro WhatsApp à renseigner]',
  address: '[Adresse du restaurant à renseigner]',
  hours: '[Horaires d\'ouverture à renseigner]',
  pickupNote: 'Présentez votre numéro de commande au comptoir retrait dès réception de la notification.'
};

const SAMPLE_ORDERS = [
  {
    id: 'AB-1001',
    customerName: 'Diop Moussa',
    phone: '77 123 45 67',
    email: '',
    createdAt: 'Aujourd\'hui, 13:15',
    items: [
      { name: 'Menu King American Burger', qty: 1, unitPrice: 5200, optionsText: 'Menu Normal, Frites Classiques, Sauce American' }
    ],
    total: 5200,
    paymentMethod: 'wave',
    paymentStatus: 'Payé (Wave)',
    status: 'En préparation',
    history: [
      { status: 'Commande reçue', time: '13:15' },
      { status: 'Commande acceptée', time: '13:17' },
      { status: 'En préparation', time: '13:20' }
    ]
  },
  {
    id: 'AB-1002',
    customerName: 'Ndiaye Fatou',
    phone: '78 987 65 43',
    email: 'fatou@exemple.com',
    createdAt: 'Aujourd\'hui, 13:28',
    items: [
      { name: 'Bucket Poulet Croustillant (8 pièces)', qty: 1, unitPrice: 6500, optionsText: '8 Pièces, Sauce Barbecue' },
      { name: 'Soda Frais 33cl', qty: 2, unitPrice: 1000, optionsText: 'Canette 33cl' }
    ],
    total: 8500,
    paymentMethod: 'onsite',
    paymentStatus: 'À régler sur place',
    status: 'Commande reçue',
    history: [
      { status: 'Commande reçue', time: '13:28' }
    ]
  }
];

const FAQ_DATA = [
  {
    q: 'Comment passer une commande ?',
    a: 'Parcourez « Notre menu », cliquez sur les produits souhaités pour choisir vos options, ajoutez-les au panier puis validez votre commande en renseignant votre nom et votre numéro de téléphone.'
  },
  {
    q: 'Puis-je commander sans compte ?',
    a: 'Oui, absolument. Aucune inscription ni création de compte n’est demandée pour commander sur American Burger.'
  },
  {
    q: 'Comment payer avec Wave ?',
    a: 'Lors de la validation de commande, sélectionnez « Payer avec Wave ». Vous accédez à l’interface de paiement Wave avec le montant exact et votre référence de commande. Une fois le paiement validé, votre commande est transmise en cuisine.'
  },
  {
    q: 'Puis-je payer directement au restaurant ?',
    a: 'Oui. Choisissez l’option « Payer sur place » lors de la commande, puis réglez directement à la caisse du restaurant au moment de récupérer votre repas.'
  },
  {
    q: 'Où récupérer ma commande ?',
    a: 'Toutes les commandes sont à récupérer directement au comptoir du restaurant American Burger. Aucun service de livraison n’est proposé.'
  },
  {
    q: 'Comment suivre ma commande ?',
    a: 'Rendez-vous dans l’onglet « Suivre ma commande » et saisissez votre numéro de commande (ex : AB-1001) ainsi que votre numéro de téléphone pour suivre chaque étape en temps réel.'
  },
  {
    q: 'Puis-je modifier une commande ?',
    a: 'Une fois validée, la commande est envoyée rapidement en cuisine. En cas de besoin urgent, contactez directement le restaurant par téléphone ou WhatsApp avec votre numéro de commande.'
  }
];

// ==================== STATE PERSISTENCE ====================
let state = {
  categories: JSON.parse(localStorage.getItem('ab_categories')) || DEFAULT_CATEGORIES,
  products: JSON.parse(localStorage.getItem('ab_products')) || DEFAULT_PRODUCTS,
  orders: JSON.parse(localStorage.getItem('ab_orders')) || SAMPLE_ORDERS,
  settings: JSON.parse(localStorage.getItem('ab_settings')) || DEFAULT_SETTINGS,
  cart: JSON.parse(localStorage.getItem('ab_cart')) || [],
  selectedCategory: 'Tout',
  selectedPayment: 'wave',
  pendingWaveOrder: null,
  lastConfirmedOrder: null,
  adminLoggedIn: false,
  adminTab: 'dashboard',
  adminOrderFilter: 'Toutes'
};

function saveState() {
  localStorage.setItem('ab_categories', JSON.stringify(state.categories));
  localStorage.setItem('ab_products', JSON.stringify(state.products));
  localStorage.setItem('ab_orders', JSON.stringify(state.orders));
  localStorage.setItem('ab_settings', JSON.stringify(state.settings));
  localStorage.setItem('ab_cart', JSON.stringify(state.cart));
  updateCartBadges();
  updateNewOrdersBadge();
}

function formatPrice(amount) {
  return Number(amount).toLocaleString('fr-FR') + ' FCFA';
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3600);
}

// ==================== NAVIGATION ====================
function navigate(pageId) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link, .mobile-nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });

  if (pageId === 'menu') renderCatalog();
  if (pageId === 'cart') renderFullCart();
  if (pageId === 'checkout') renderCheckoutSummary();
  if (pageId === 'offers') renderOffersPage();
  if (pageId === 'faq') renderFaq();
  applySettingsToDOM();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMenuCategory(catName) {
  state.selectedCategory = catName;
  navigate('menu');
}

function applySettingsToDOM() {
  document.getElementById('headerBrandName').textContent = state.settings.name;
  document.querySelectorAll('.dyn-address').forEach(el => el.textContent = state.settings.address);
  document.querySelectorAll('.dyn-hours').forEach(el => el.textContent = state.settings.hours);
  document.querySelectorAll('.dyn-phone').forEach(el => el.textContent = state.settings.phone);
  document.querySelectorAll('.dyn-whatsapp').forEach(el => el.textContent = state.settings.whatsapp);
}

// ==================== RENDER PRODUCT CARD ====================
function createProductCardHTML(product) {
  const isAvail = product.available;
  return `
    <article class="product-card ${isAvail ? '' : 'unavailable'}">
      <div class="product-img-box" onclick="openProductModal('${product.id}')">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-badges">
          <div>
            ${product.promo ? '<span class="badge badge-yellow">🔥 PROMO</span>' : ''}
            ${product.bestseller && !product.promo ? '<span class="badge badge-red">TOP VENTE</span>' : ''}
          </div>
          <span class="badge ${isAvail ? 'badge-green' : 'badge-gray'}">
            ${isAvail ? 'Disponible' : 'Indisponible'}
          </span>
        </div>
      </div>
      <div class="product-body">
        <span class="product-cat-tag">${product.category}</span>
        <h3 class="product-title" onclick="openProductModal('${product.id}')">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div>
            ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
            <span class="product-price">${formatPrice(product.price)}</span>
          </div>
          <button class="btn btn-primary btn-sm" ${isAvail ? '' : 'disabled'} onclick="openProductModal('${product.id}')">
            ${isAvail ? '+ Ajouter' : 'Épuisé'}
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==================== HOME RENDERING ====================
function renderHome() {
  const catsSorted = [...state.categories].sort((a, b) => a.order - b.order);
  document.getElementById('homeCategoriesGrid').innerHTML = catsSorted.map(c => `
    <div class="cat-card" onclick="openMenuCategory('${c.name}')">
      <div class="cat-card-img"><img src="${c.image}" alt="${c.name}" /></div>
      <div class="cat-card-body">
        <h3>${c.name}</h3>
        <span style="color:var(--red);font-weight:800;">→</span>
      </div>
    </div>
  `).join('');

  const bestsellers = state.products.filter(p => p.bestseller).slice(0, 4);
  document.getElementById('homeBestSellersGrid').innerHTML = bestsellers.map(createProductCardHTML).join('');

  const combos = state.products.filter(p => p.category === 'Menus & Combos').slice(0, 4);
  document.getElementById('homeCombosGrid').innerHTML = combos.map(createProductCardHTML).join('');

  const promos = state.products.filter(p => p.promo).slice(0, 2);
  document.getElementById('homePromosGrid').innerHTML = promos.map(p => `
    <div class="promo-card">
      <div class="promo-card-content">
        <span class="badge badge-red" style="width:fit-content;">OFFRE SPÉCIALE</span>
        <h3 style="font-size:1.45rem;">${p.name}</h3>
        <p style="font-size:0.86rem;color:var(--gray-text);">${p.description}</p>
        <div>
          ${p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : ''}
          <strong style="font-family:var(--font-display);font-size:1.4rem;color:var(--red);">${formatPrice(p.price)}</strong>
        </div>
        <button class="btn btn-primary btn-sm" style="width:fit-content;" onclick="openProductModal('${p.id}')">Commander cette offre</button>
      </div>
      <div class="promo-card-img"><img src="${p.image}" alt="${p.name}" /></div>
    </div>
  `).join('');
}

// ==================== CATALOG PAGE ====================
function renderCatalog() {
  const cats = ['Tout', ...[...state.categories].sort((a, b) => a.order - b.order).map(c => c.name)];
  document.getElementById('catalogCategoryTabs').innerHTML = cats.map(cat => `
    <button class="cat-tab ${state.selectedCategory === cat ? 'active' : ''}" onclick="selectCatalogCat('${cat}')">${cat}</button>
  `).join('');

  const query = (document.getElementById('menuSearchInput')?.value || '').toLowerCase().trim();
  const filtered = state.products.filter(p => {
    const matchCat = state.selectedCategory === 'Tout' || p.category === state.selectedCategory;
    const matchQuery = !query || p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  const grid = document.getElementById('catalogProductGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card-panel" style="grid-column:1/-1;text-align:center;padding:40px;">
      <h3>Aucun produit trouvé</h3>
      <p style="color:var(--gray-text);margin:8px 0 16px;">Essayez une autre catégorie ou réinitialisez votre recherche.</p>
      <button class="btn btn-primary btn-sm" onclick="selectCatalogCat('Tout')">Voir tout le menu</button>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(createProductCardHTML).join('');
}

function selectCatalogCat(cat) {
  state.selectedCategory = cat;
  renderCatalog();
}

function renderOffersPage() {
  const offers = state.products.filter(p => p.promo || p.category === 'Menus & Combos');
  document.getElementById('offersPageGrid').innerHTML = offers.map(createProductCardHTML).join('');
}

// ==================== PRODUCT DETAIL MODAL ====================
let currentModalState = null;

function openProductModal(productId) {
  const p = state.products.find(item => item.id === productId);
  if (!p || !p.available) return;

  const opts = p.options || {};
  currentModalState = {
    product: p,
    qty: 1,
    selectedSize: opts.sizes && opts.sizes.length ? opts.sizes[0] : null,
    selectedSide: opts.sides && opts.sides.length ? opts.sides[0] : null,
    selectedSauce: opts.sauces && opts.sauces.length ? opts.sauces[0] : null,
    selectedExtras: []
  };

  renderProductModalContent();
  document.getElementById('productModalBackdrop').classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModalBackdrop').classList.remove('open');
}

function getModalUnitPrice() {
  if (!currentModalState) return 0;
  let total = currentModalState.product.price;
  if (currentModalState.selectedSize) total += currentModalState.selectedSize.extra;
  currentModalState.selectedExtras.forEach(ex => { total += ex.price; });
  return total;
}

function renderProductModalContent() {
  const { product, qty, selectedSize, selectedSide, selectedSauce, selectedExtras } = currentModalState;
  const opts = product.options || {};
  const unitPrice = getModalUnitPrice();
  const totalPrice = unitPrice * qty;

  document.getElementById('productModalContent').innerHTML = `
    <div style="aspect-ratio:16/9;overflow:hidden;background:var(--gray-light);">
      <img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;" />
    </div>
    <div style="padding:24px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:10px;">
        <div>
          <span class="badge badge-red">${product.category}</span>
          <h2 style="font-size:1.75rem;margin-top:6px;">${product.name}</h2>
        </div>
        <span style="font-family:var(--font-display);font-size:1.55rem;font-weight:700;color:var(--red);">${formatPrice(product.price)}</span>
      </div>
      <p style="color:var(--gray-text);font-size:0.94rem;margin-bottom:20px;">${product.description}</p>

      ${opts.sizes && opts.sizes.length ? `
        <div class="option-group">
          <div class="option-group-title"><span>Choix de taille / format</span><span class="badge badge-gray">Optionnel</span></div>
          <div class="option-pills">
            ${opts.sizes.map((s, idx) => `
              <button type="button" class="option-pill ${selectedSize && selectedSize.label === s.label ? 'selected' : ''}" onclick="selectModalSize(${idx})">
                ${s.label} ${s.extra > 0 ? `(+${formatPrice(s.extra)})` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${opts.sides && opts.sides.length ? `
        <div class="option-group">
          <div class="option-group-title"><span>Accompagnement</span></div>
          <div class="option-pills">
            ${opts.sides.map(side => `
              <button type="button" class="option-pill ${selectedSide === side ? 'selected' : ''}" onclick="selectModalSide('${side}')">
                ${side}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${opts.sauces && opts.sauces.length ? `
        <div class="option-group">
          <div class="option-group-title"><span>Choix de sauce</span></div>
          <div class="option-pills">
            ${opts.sauces.map(sauce => `
              <button type="button" class="option-pill ${selectedSauce === sauce ? 'selected' : ''}" onclick="selectModalSauce('${sauce}')">
                ${sauce}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${opts.extras && opts.extras.length ? `
        <div class="option-group">
          <div class="option-group-title"><span>Suppléments gourmands</span></div>
          <div class="option-pills">
            ${opts.extras.map((ex, idx) => {
              const active = selectedExtras.some(item => item.label === ex.label);
              return `
                <button type="button" class="option-pill ${active ? 'selected' : ''}" onclick="toggleModalExtra(${idx})">
                  ${active ? '✓ ' : '+ '}${ex.label} (+${formatPrice(ex.price)})
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-top:18px;border-top:1px solid var(--gray-mid);margin-top:20px;">
        <div style="display:flex;align-items:center;gap:12px;background:var(--gray-light);padding:6px 12px;border-radius:10px;">
          <button type="button" onclick="changeModalQty(-1)" style="width:32px;height:32px;border:none;background:var(--white);border-radius:8px;font-weight:800;cursor:pointer;">−</button>
          <strong style="min-width:24px;text-align:center;">${qty}</strong>
          <button type="button" onclick="changeModalQty(1)" style="width:32px;height:32px;border:none;background:var(--white);border-radius:8px;font-weight:800;cursor:pointer;">+</button>
        </div>
        <button type="button" class="btn btn-primary" style="flex:1;" onclick="addModalProductToCart()">
          Ajouter au panier • ${formatPrice(totalPrice)}
        </button>
      </div>
    </div>
  `;
}

function selectModalSize(idx) {
  currentModalState.selectedSize = currentModalState.product.options.sizes[idx];
  renderProductModalContent();
}
function selectModalSide(side) {
  currentModalState.selectedSide = side;
  renderProductModalContent();
}
function selectModalSauce(sauce) {
  currentModalState.selectedSauce = sauce;
  renderProductModalContent();
}
function toggleModalExtra(idx) {
  const ex = currentModalState.product.options.extras[idx];
  const exists = currentModalState.selectedExtras.findIndex(i => i.label === ex.label);
  if (exists >= 0) currentModalState.selectedExtras.splice(exists, 1);
  else currentModalState.selectedExtras.push(ex);
  renderProductModalContent();
}
function changeModalQty(delta) {
  currentModalState.qty = Math.max(1, currentModalState.qty + delta);
  renderProductModalContent();
}

function addModalProductToCart() {
  const { product, qty, selectedSize, selectedSide, selectedSauce, selectedExtras } = currentModalState;
  const parts = [];
  if (selectedSize) parts.push(selectedSize.label);
  if (selectedSide) parts.push(selectedSide);
  if (selectedSauce) parts.push('Sauce ' + selectedSauce);
  if (selectedExtras.length) parts.push(selectedExtras.map(e => '+ ' + e.label).join(', '));

  const optionsText = parts.join(' • ') || 'Standard';
  const unitPrice = getModalUnitPrice();
  const cartKey = product.id + '|' + optionsText;

  const existing = state.cart.find(item => item.key === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key: cartKey,
      productId: product.id,
      name: product.name,
      image: product.image,
      optionsText,
      unitPrice,
      qty
    });
  }

  saveState();
  closeProductModal();
  showToast(`✓ ${product.name} ajouté au panier`);
}

// ==================== CART MANAGEMENT ====================
function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadges() {
  const count = getCartCount();
  document.getElementById('cartCountBadge').textContent = count;
  document.getElementById('mobileCartCount').textContent = count;
}

function updateCartItemQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveState();
  renderCartDrawer();
  renderFullCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveState();
  renderCartDrawer();
  renderFullCart();
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawerBackdrop').classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('cartDrawerBackdrop').classList.remove('open');
}

function renderCartDrawer() {
  const body = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');

  if (state.cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center;padding:48px 16px;">
        <div style="font-size:3rem;margin-bottom:12px;">🍔</div>
        <h3>Votre panier est vide</h3>
        <p style="color:var(--gray-text);font-size:0.9rem;margin:8px 0 20px;">Découvrez nos burgers généreux, notre poulet croustillant et nos menus gourmands.</p>
        <button class="btn btn-primary btn-sm" onclick="closeCartDrawer();navigate('menu');">Découvrir le menu</button>
      </div>
    `;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML = state.cart.map((item, idx) => `
    <div style="display:flex;gap:12px;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid var(--gray-mid);">
      <img src="${item.image}" alt="${item.name}" style="width:66px;height:66px;border-radius:10px;object-fit:cover;" />
      <div style="flex:1;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <strong style="font-size:0.94rem;">${item.name}</strong>
          <button onclick="removeCartItem(${idx})" style="background:none;border:none;color:var(--gray-text);cursor:pointer;font-size:0.85rem;">✕</button>
        </div>
        <div style="font-size:0.78rem;color:var(--gray-text);margin:3px 0 8px;">${item.optionsText}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="display:flex;align-items:center;gap:8px;background:var(--gray-light);padding:3px 8px;border-radius:6px;">
            <button onclick="updateCartItemQty(${idx}, -1)" style="border:none;background:none;font-weight:800;cursor:pointer;">−</button>
            <span style="font-size:0.85rem;font-weight:700;">${item.qty}</span>
            <button onclick="updateCartItemQty(${idx}, 1)" style="border:none;background:none;font-weight:800;cursor:pointer;">+</button>
          </div>
          <strong style="font-size:0.92rem;color:var(--red);">${formatPrice(item.unitPrice * item.qty)}</strong>
        </div>
      </div>
    </div>
  `).join('');

  footer.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.88rem;">
      <span>Mode de service</span>
      <strong>Retrait au restaurant (Gratuit)</strong>
    </div>
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;font-size:1.1rem;">
      <strong>Total à régler</strong>
      <strong style="color:var(--red);font-family:var(--font-display);font-size:1.35rem;">${formatPrice(getCartTotal())}</strong>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:10px;">
      <button class="btn btn-outline btn-sm" onclick="closeCartDrawer();navigate('cart');">Voir panier</button>
      <button class="btn btn-primary btn-sm" onclick="closeCartDrawer();navigate('checkout');">Passer commande</button>
    </div>
  `;
}

function renderFullCart() {
  const container = document.getElementById('fullCartContainer');
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="card-panel" style="text-align:center;padding:56px 20px;">
        <div style="font-size:3.5rem;margin-bottom:12px;">🛍️</div>
        <h2 style="font-size:1.8rem;">Votre panier est actuellement vide</h2>
        <p style="color:var(--gray-text);margin:10px 0 22px;">Ajoutez vos burgers ou menus préférés pour préparer votre retrait au restaurant.</p>
        <button class="btn btn-primary" onclick="navigate('menu')">Retourner au menu</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="checkout-grid">
      <div class="card-panel">
        ${state.cart.map((item, idx) => `
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--gray-light);">
            <img src="${item.image}" alt="${item.name}" style="width:82px;height:82px;border-radius:12px;object-fit:cover;" />
            <div style="flex:1;min-width:180px;">
              <h3 style="font-size:1.15rem;">${item.name}</h3>
              <p style="font-size:0.84rem;color:var(--gray-text);margin:4px 0;">${item.optionsText}</p>
              <span style="font-size:0.84rem;font-weight:700;">Prix unitaire : ${formatPrice(item.unitPrice)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;background:var(--gray-light);padding:6px 12px;border-radius:8px;">
              <button onclick="updateCartItemQty(${idx}, -1)" style="border:none;background:var(--white);width:28px;height:28px;border-radius:6px;font-weight:800;cursor:pointer;">−</button>
              <strong>${item.qty}</strong>
              <button onclick="updateCartItemQty(${idx}, 1)" style="border:none;background:var(--white);width:28px;height:28px;border-radius:6px;font-weight:800;cursor:pointer;">+</button>
            </div>
            <div style="text-align:right;min-width:110px;">
              <strong style="display:block;font-size:1.05rem;">${formatPrice(item.unitPrice * item.qty)}</strong>
              <button onclick="removeCartItem(${idx})" style="background:none;border:none;color:var(--red);font-size:0.8rem;font-weight:700;cursor:pointer;margin-top:4px;">Supprimer</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="card-panel" style="height:fit-content;">
        <h3 style="font-size:1.35rem;margin-bottom:16px;">Récapitulatif</h3>
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
          <span style="color:var(--gray-text);">Sous-total</span>
          <strong>${formatPrice(getCartTotal())}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid var(--gray-mid);">
          <span style="color:var(--gray-text);">Retrait au restaurant</span>
          <span class="badge badge-green">Sur place</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:20px;font-size:1.2rem;">
          <strong>Total général</strong>
          <strong style="font-family:var(--font-display);font-size:1.5rem;color:var(--red);">${formatPrice(getCartTotal())}</strong>
        </div>
        <button class="btn btn-primary" style="width:100%;" onclick="navigate('checkout')">Passer la commande</button>
      </div>
    </div>
  `;
}

// ==================== CHECKOUT & WAVE PAYMENT ====================
function selectPaymentMethod(method) {
  state.selectedPayment = method;
  document.getElementById('payOptWave').classList.toggle('selected', method === 'wave');
  document.getElementById('payOptOnsite').classList.toggle('selected', method === 'onsite');
}

function renderCheckoutSummary() {
  if (state.cart.length === 0) {
    navigate('menu');
    return;
  }
  const box = document.getElementById('checkoutSummaryBox');
  box.innerHTML = `
    <h3 style="font-size:1.35rem;margin-bottom:14px;">Votre commande (${getCartCount()})</h3>
    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid var(--gray-mid);">
      ${state.cart.map(item => `
        <div style="display:flex;justify-content:space-between;gap:10px;font-size:0.9rem;">
          <div>
            <strong>${item.qty}x ${item.name}</strong>
            <div style="font-size:0.78rem;color:var(--gray-text);">${item.optionsText}</div>
          </div>
          <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:1.15rem;">
      <strong>Total à payer</strong>
      <strong style="font-family:var(--font-display);font-size:1.45rem;color:var(--red);">${formatPrice(getCartTotal())}</strong>
    </div>
  `;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const lastName = document.getElementById('custLastName').value.trim();
  const firstName = document.getElementById('custFirstName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const email = document.getElementById('custEmail').value.trim();
  const errBox = document.getElementById('checkoutErrorBox');

  if (!lastName || !firstName || phone.length < 7) {
    errBox.style.display = 'block';
    errBox.textContent = 'Veuillez renseigner votre nom, votre prénom et un numéro de téléphone valide.';
    return;
  }
  errBox.style.display = 'none';

  const orderNumber = 'AB-' + (1000 + state.orders.length + 1);
  const nowStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  const newOrder = {
    id: orderNumber,
    customerName: `${lastName} ${firstName}`,
    phone,
    email,
    createdAt: `Aujourd'hui, ${nowStr}`,
    items: state.cart.map(i => ({
      name: i.name,
      qty: i.qty,
      unitPrice: i.unitPrice,
      optionsText: i.optionsText
    })),
    total: getCartTotal(),
    paymentMethod: state.selectedPayment,
    paymentStatus: state.selectedPayment === 'wave' ? 'En attente Wave' : 'À régler sur place',
    status: 'Commande reçue',
    history: [{ status: 'Commande reçue', time: nowStr }]
  };

  if (state.selectedPayment === 'wave') {
    state.pendingWaveOrder = newOrder;
    renderWavePaymentScreen('pending');
    navigate('wave');
  } else {
    finalizeOrder(newOrder);
  }
}

function renderWavePaymentScreen(waveStatus) {
  const order = state.pendingWaveOrder;
  if (!order) return;
  const container = document.getElementById('wavePaymentContainer');

  const statusConfig = {
    pending: {
      badge: '<span class="badge badge-wave">⏳ Paiement en attente</span>',
      title: 'Finalisez votre paiement avec Wave',
      desc: 'Scannez ou validez le paiement sur votre application mobile Wave pour confirmer l’envoi de votre commande en cuisine.'
    },
    failed: {
      badge: '<span class="badge badge-red">❌ Paiement échoué</span>',
      title: 'Le paiement Wave n’a pas abouti',
      desc: 'La transaction a été refusée ou le délai a expiré. Vous pouvez relancer le paiement Wave ou choisir le paiement sur place.'
    },
    cancelled: {
      badge: '<span class="badge badge-gray">⚠️ Paiement annulé</span>',
      title: 'Paiement annulé',
      desc: 'Vous avez annulé la transaction Wave. Votre panier est toujours conservé.'
    }
  };

  const cfg = statusConfig[waveStatus] || statusConfig.pending;

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
      <span class="wave-logo-badge">🐧 Wave Paiement</span>
      ${cfg.badge}
    </div>
    <h2 style="font-size:1.65rem;margin-bottom:8px;">${cfg.title}</h2>
    <p style="color:var(--gray-text);font-size:0.92rem;margin-bottom:20px;">${cfg.desc}</p>

    <div style="background:var(--gray-light);border-radius:12px;padding:18px;margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <span>Référence commande</span>
        <strong>${order.id}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <span>Client</span>
        <strong>${order.customerName} (${order.phone})</strong>
      </div>
      <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--gray-mid);font-size:1.15rem;">
        <strong>Montant à régler</strong>
        <strong style="font-family:var(--font-display);font-size:1.45rem;color:var(--red);">${formatPrice(order.total)}</strong>
      </div>
    </div>

    <div style="background:#F0F9FF;border:1px solid #BAE6FD;border-radius:10px;padding:14px 16px;margin-bottom:22px;font-size:0.88rem;">
      <strong>Instructions Wave :</strong>
      <ol style="margin:8px 0 0 18px;display:flex;flex-direction:column;gap:5px;">
        <li>Ouvrez votre application <strong>Wave</strong> sur votre téléphone.</li>
        <li>Validez la demande de paiement de <strong>${formatPrice(order.total)}</strong> destinée à <strong>American Burger</strong>.</li>
        <li>Une fois confirmé dans Wave, cliquez ci-dessous sur « Confirmer le paiement effectué ».</li>
      </ol>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      <button class="btn btn-primary" onclick="confirmWaveSuccess()">✓ J'ai validé le paiement dans Wave</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="btn btn-outline btn-sm" onclick="renderWavePaymentScreen('failed')">Simuler échec</button>
        <button class="btn btn-outline btn-sm" onclick="renderWavePaymentScreen('cancelled')">Annuler paiement</button>
      </div>
      <button class="btn btn-dark btn-sm" onclick="switchWaveToOnsite()">Basculer sur Paiement sur place</button>
    </div>
  `;
}

function confirmWaveSuccess() {
  if (!state.pendingWaveOrder) return;
  state.pendingWaveOrder.paymentStatus = 'Payé (Wave)';
  finalizeOrder(state.pendingWaveOrder);
  state.pendingWaveOrder = null;
}

function switchWaveToOnsite() {
  if (!state.pendingWaveOrder) return;
  state.pendingWaveOrder.paymentMethod = 'onsite';
  state.pendingWaveOrder.paymentStatus = 'À régler sur place';
  finalizeOrder(state.pendingWaveOrder);
  state.pendingWaveOrder = null;
}

function finalizeOrder(order) {
  state.orders.unshift(order);
  state.lastConfirmedOrder = order;
  state.cart = [];
  saveState();
  renderOrderConfirmation(order);
  navigate('confirmation');
  showToast(`📲 Notification WhatsApp/SMS envoyée : Commande ${order.id} enregistrée !`);
}

function renderOrderConfirmation(order) {
  document.getElementById('orderConfirmationContainer').innerHTML = `
    <div style="text-align:center;margin-bottom:24px;">
      <div style="width:64px;height:64px;border-radius:50%;background:#DCFCE7;color:var(--green);font-size:2rem;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">✓</div>
      <span class="badge badge-green">Confirmation</span>
      <h1 class="sec-title" style="margin-top:8px;">Votre commande a bien été enregistrée !</h1>
      <p style="color:var(--gray-text);margin-top:6px;">Conservez votre numéro de commande pour le retrait au restaurant.</p>
    </div>

    <div style="background:var(--gray-light);border-radius:12px;padding:20px;margin-bottom:22px;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--gray-mid);">
        <span>Numéro de commande</span>
        <strong style="font-family:var(--font-display);font-size:1.5rem;color:var(--red);">${order.id}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <span>Statut actuel</span>
        <span class="badge badge-yellow">${order.status}</span>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <span>Mode de paiement</span>
        <strong>${order.paymentStatus}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:14px;">
        <span>Montant total</span>
        <strong>${formatPrice(order.total)}</strong>
      </div>
      <div style="background:var(--white);padding:12px 14px;border-radius:8px;font-size:0.88rem;">
        <strong>🏪 Retrait au restaurant :</strong> ${state.settings.address} — ${state.settings.pickupNote}
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
      <button class="btn btn-primary" onclick="goToTrackOrder('${order.id}', '${order.phone}')">Suivre ma commande</button>
      <button class="btn btn-outline" onclick="navigate('home')">Retour à l'accueil</button>
    </div>
  `;
}

// ==================== ORDER TRACKING ====================
const ORDER_STEPS = [
  'Commande reçue',
  'Commande acceptée',
  'En préparation',
  'Prête à être récupérée',
  'Récupérée'
];

function goToTrackOrder(orderId, phone) {
  navigate('tracking');
  document.getElementById('trackOrderId').value = orderId;
  document.getElementById('trackPhone').value = phone;
  displayOrderTracking(orderId, phone);
}

function handleTrackSearch(e) {
  e.preventDefault();
  const id = document.getElementById('trackOrderId').value.trim().toUpperCase();
  const phone = document.getElementById('trackPhone').value.trim();
  displayOrderTracking(id, phone);
}

function displayOrderTracking(orderId, phone) {
  const container = document.getElementById('trackingResultContainer');
  const order = state.orders.find(o => o.id.toUpperCase() === orderId && o.phone.replace(/\s+/g, '') === phone.replace(/\s+/g, ''));

  if (!order) {
    container.innerHTML = `
      <div class="card-panel" style="border-left:4px solid var(--red);">
        <h3>Aucune commande trouvée</h3>
        <p style="color:var(--gray-text);font-size:0.9rem;margin-top:6px;">Vérifiez le numéro de commande (ex : AB-1001) et le numéro de téléphone saisi lors de la commande.</p>
      </div>
    `;
    return;
  }

  const currentIdx = ORDER_STEPS.indexOf(order.status);

  container.innerHTML = `
    <div class="card-panel">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-bottom:16px;border-bottom:1px solid var(--gray-mid);">
        <div>
          <span class="badge badge-black">Commande ${order.id}</span>
          <h3 style="font-size:1.45rem;margin-top:6px;">Statut : <span style="color:var(--red);">${order.status}</span></h3>
          <span style="font-size:0.84rem;color:var(--gray-text);">Passée ${order.createdAt} • ${order.paymentStatus}</span>
        </div>
        <div style="text-align:right;">
          <span style="font-size:0.82rem;color:var(--gray-text);display:block;">Total</span>
          <strong style="font-family:var(--font-display);font-size:1.45rem;">${formatPrice(order.total)}</strong>
        </div>
      </div>

      <div class="stepper">
        ${ORDER_STEPS.map((step, i) => {
          let cls = '';
          if (i < currentIdx) cls = 'done';
          else if (i === currentIdx) cls = 'current';
          return `
            <div class="step-item ${cls}">
              <div class="step-dot">${i < currentIdx ? '✓' : i + 1}</div>
              <div class="step-label">${step}</div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="background:var(--gray-light);padding:16px;border-radius:10px;">
        <strong style="display:block;margin-bottom:8px;">Détail des produits :</strong>
        ${order.items.map(item => `
          <div style="display:flex;justify-content:space-between;font-size:0.9rem;margin-bottom:5px;">
            <span>${item.qty}x ${item.name} (${item.optionsText})</span>
            <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== FAQ ====================
function renderFaq() {
  document.getElementById('faqAccordionList').innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}">
      <button class="faq-q" onclick="this.parentElement.classList.toggle('open')">
        <span>${item.q}</span>
        <span>+</span>
      </button>
      <div class="faq-a">${item.a}</div>
    </div>
  `).join('');
}

// ==================== ADMIN PORTAL ====================
function openAdminPortal() {
  document.getElementById('clientApp').style.display = 'none';
  document.getElementById('adminPortal').style.display = 'block';
  if (state.adminLoggedIn) {
    document.getElementById('adminLoginView').style.display = 'none';
    document.getElementById('adminWorkspace').classList.add('active');
    renderAdminView();
  } else {
    document.getElementById('adminLoginView').style.display = 'flex';
    document.getElementById('adminWorkspace').classList.remove('active');
  }
}

function exitAdminPortal() {
  document.getElementById('adminPortal').style.display = 'none';
  document.getElementById('clientApp').style.display = 'block';
  renderHome();
  renderCatalog();
}

function toggleAdminPwd() {
  const inp = document.getElementById('adminPassword');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('adminEmail').value.trim();
  const pwd = document.getElementById('adminPassword').value.trim();
  if (!email || !pwd) return;
  state.adminLoggedIn = true;
  document.getElementById('adminLoginView').style.display = 'none';
  document.getElementById('adminWorkspace').classList.add('active');
  renderAdminView();
}

function logoutAdmin() {
  state.adminLoggedIn = false;
  openAdminPortal();
}

function updateNewOrdersBadge() {
  const count = state.orders.filter(o => o.status === 'Commande reçue').length;
  const badge = document.getElementById('adminNewOrdersBadge');
  if (badge) badge.textContent = count;
}

function switchAdminTab(tab) {
  state.adminTab = tab;
  document.querySelectorAll('.admin-nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.adminTab === tab);
  });
  renderAdminView();
}

function renderAdminView() {
  updateNewOrdersBadge();
  const area = document.getElementById('adminContentArea');

  if (state.adminTab === 'dashboard') {
    const newCount = state.orders.filter(o => o.status === 'Commande reçue').length;
    const prepCount = state.orders.filter(o => o.status === 'En préparation' || o.status === 'Commande acceptée').length;
    const readyCount = state.orders.filter(o => o.status === 'Prête à être récupérée').length;
    const pickedCount = state.orders.filter(o => o.status === 'Récupérée').length;

    area.innerHTML = `
      <h1 style="font-size:1.9rem;margin-bottom:6px;">Tableau de bord</h1>
      <p style="color:var(--gray-text);margin-bottom:24px;">Vue d'ensemble des commandes en retrait au restaurant.</p>

      <div class="kpi-grid">
        <div class="kpi-card"><span class="badge badge-red">Nouvelles</span><div class="kpi-val">${newCount}</div></div>
        <div class="kpi-card"><span class="badge badge-yellow">En préparation</span><div class="kpi-val">${prepCount}</div></div>
        <div class="kpi-card"><span class="badge badge-green">Prêtes</span><div class="kpi-val">${readyCount}</div></div>
        <div class="kpi-card"><span class="badge badge-gray">Récupérées</span><div class="kpi-val">${pickedCount}</div></div>
        <div class="kpi-card"><span class="badge badge-black">Total du jour</span><div class="kpi-val">${state.orders.length}</div></div>
      </div>

      <h3 style="font-size:1.35rem;margin-bottom:14px;">Commandes récentes</h3>
      ${renderOrdersTableHTML(state.orders.slice(0, 6))}
    `;
  } else if (state.adminTab === 'orders') {
    const filters = ['Toutes', 'Commande reçue', 'Commande acceptée', 'En préparation', 'Prête à être récupérée', 'Récupérée', 'Annulée'];
    const filtered = state.adminOrderFilter === 'Toutes'
      ? state.orders
      : state.orders.filter(o => o.status === state.adminOrderFilter);

    area.innerHTML = `
      <h1 style="font-size:1.9rem;margin-bottom:16px;">Gestion des commandes</h1>
      <div class="cat-tabs" style="margin-bottom:20px;">
        ${filters.map(f => `
          <button class="cat-tab ${state.adminOrderFilter === f ? 'active' : ''}" onclick="setAdminOrderFilter('${f}')">${f}</button>
        `).join('')}
      </div>
      ${renderOrdersTableHTML(filtered)}
    `;
  } else if (state.adminTab === 'products') {
    area.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
        <div>
          <h1 style="font-size:1.9rem;">Gestion des produits</h1>
          <p style="color:var(--gray-text);">Ajoutez, modifiez ou désactivez les produits de la carte.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openAdminProductForm()">+ Ajouter un produit</button>
      </div>

      <table class="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Prix</th>
            <th>Disponibilité</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${state.products.map(p => `
            <tr>
              <td><img src="${p.image}" alt="${p.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;" /></td>
              <td><strong>${p.name}</strong></td>
              <td>${p.category}</td>
              <td><strong>${formatPrice(p.price)}</strong></td>
              <td>
                <button class="btn btn-sm ${p.available ? 'badge-green' : 'badge-gray'}" onclick="toggleProductAvailability('${p.id}')">
                  ${p.available ? 'Disponible' : 'Indisponible'}
                </button>
              </td>
              <td>
                <button class="btn btn-outline btn-sm" onclick="openAdminProductForm('${p.id}')">Modifier</button>
                <button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B;" onclick="deleteAdminProduct('${p.id}')">Supprimer</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (state.adminTab === 'categories') {
    const sorted = [...state.categories].sort((a, b) => a.order - b.order);
    area.innerHTML = `
      <h1 style="font-size:1.9rem;margin-bottom:16px;">Gestion des catégories</h1>
      <form class="card-panel" onsubmit="addAdminCategory(event)" style="margin-bottom:22px;display:flex;flex-wrap:wrap;gap:12px;align-items:end;">
        <div class="form-group" style="flex:1;min-width:200px;">
          <label>Nouvelle catégorie</label>
          <input type="text" id="newCatName" class="form-control" placeholder="Ex: Wraps" required />
        </div>
        <div class="form-group" style="width:120px;">
          <label>Ordre</label>
          <input type="number" id="newCatOrder" class="form-control" value="${sorted.length + 1}" min="1" required />
        </div>
        <button type="submit" class="btn btn-primary btn-sm">Ajouter</button>
      </form>

      <table class="admin-table">
        <thead>
          <tr><th>Ordre</th><th>Nom de la catégorie</th><th>Actions</th></tr>
        </thead>
        <tbody>
          ${sorted.map(c => `
            <tr>
              <td><strong>#${c.order}</strong></td>
              <td>${c.name}</td>
              <td>
                <button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B;" onclick="deleteAdminCategory('${c.id}')">Supprimer</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (state.adminTab === 'settings') {
    area.innerHTML = `
      <h1 style="font-size:1.9rem;margin-bottom:16px;">Paramètres du restaurant</h1>
      <form class="card-panel" onsubmit="saveAdminSettings(event)" style="max-width:680px;">
        <div class="form-grid">
          <div class="form-group">
            <label>Nom du restaurant</label>
            <input type="text" id="setBrandName" class="form-control" value="${state.settings.name}" required />
          </div>
          <div class="form-group">
            <label>Téléphone</label>
            <input type="text" id="setPhone" class="form-control" value="${state.settings.phone}" required />
          </div>
          <div class="form-group">
            <label>Numéro WhatsApp</label>
            <input type="text" id="setWhatsapp" class="form-control" value="${state.settings.whatsapp}" required />
          </div>
          <div class="form-group">
            <label>Adresse du restaurant</label>
            <input type="text" id="setAddress" class="form-control" value="${state.settings.address}" required />
          </div>
          <div class="form-group">
            <label>Horaires d'ouverture</label>
            <input type="text" id="setHours" class="form-control" value="${state.settings.hours}" required />
          </div>
          <div class="form-group">
            <label>Consignes pratiques de retrait</label>
            <textarea id="setPickupNote" class="form-control" rows="2">${state.settings.pickupNote}</textarea>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="margin-top:18px;">Enregistrer les paramètres</button>
      </form>
    `;
  }
}

function renderOrdersTableHTML(ordersList) {
  if (!ordersList.length) {
    return '<div class="card-panel"><p>Aucune commande dans cette catégorie.</p></div>';
  }
  return `
    <table class="admin-table">
      <thead>
        <tr>
          <th>N° Commande</th>
          <th>Client</th>
          <th>Téléphone</th>
          <th>Heure</th>
          <th>Montant</th>
          <th>Paiement</th>
          <th>Statut</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${ordersList.map(o => `
          <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customerName}</td>
            <td>${o.phone}</td>
            <td>${o.createdAt}</td>
            <td><strong>${formatPrice(o.total)}</strong></td>
            <td><span class="badge ${o.paymentMethod === 'wave' ? 'badge-wave' : 'badge-gray'}">${o.paymentStatus}</span></td>
            <td><span class="badge badge-yellow">${o.status}</span></td>
            <td><button class="btn btn-dark btn-sm" onclick="openAdminOrderModal('${o.id}')">Gérer</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function setAdminOrderFilter(filter) {
  state.adminOrderFilter = filter;
  renderAdminView();
}

function openAdminOrderModal(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  document.getElementById('adminOrderModalContent').innerHTML = `
    <span class="badge badge-black">Commande ${order.id}</span>
    <h2 style="font-size:1.6rem;margin:8px 0 14px;">Détail & Suivi en cuisine</h2>

    <div style="background:var(--gray-light);padding:14px;border-radius:10px;margin-bottom:16px;font-size:0.9rem;">
      <div><strong>Client :</strong> ${order.customerName}</div>
      <div><strong>Téléphone :</strong> ${order.phone}</div>
      <div><strong>Paiement :</strong> ${order.paymentStatus}</div>
      <div><strong>Statut actuel :</strong> <span class="badge badge-red">${order.status}</span></div>
    </div>

    <div style="margin-bottom:18px;">
      <strong>Produits commandés :</strong>
      <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
        ${order.items.map(i => `
          <div style="display:flex;justify-content:space-between;font-size:0.9rem;padding:6px 0;border-bottom:1px solid var(--gray-light);">
            <span>${i.qty}x ${i.name} (${i.optionsText})</span>
            <strong>${formatPrice(i.unitPrice * i.qty)}</strong>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:1.1rem;">
        <strong>Total</strong>
        <strong style="color:var(--red);">${formatPrice(order.total)}</strong>
      </div>
    </div>

    <div style="margin-bottom:18px;">
      <strong style="display:block;margin-bottom:10px;">Changer le statut (synchronisé avec le suivi client) :</strong>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="updateOrderStatus('${order.id}', 'Commande acceptée')">✓ Accepter</button>
        <button class="btn btn-secondary btn-sm" onclick="updateOrderStatus('${order.id}', 'En préparation')">🔥 En préparation</button>
        <button class="btn btn-primary btn-sm" onclick="updateOrderStatus('${order.id}', 'Prête à être récupérée')">🛍️ Marquer Prête</button>
        <button class="btn btn-dark btn-sm" onclick="updateOrderStatus('${order.id}', 'Récupérée')">✅ Confirmer retrait</button>
        <button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B;" onclick="updateOrderStatus('${order.id}', 'Annulée')">✕ Refuser / Annuler</button>
      </div>
    </div>

    <div style="font-size:0.82rem;color:var(--gray-text);">
      <strong>Historique :</strong>
      ${order.history.map(h => `<div>• ${h.time} — ${h.status}</div>`).join('')}
    </div>
  `;
  document.getElementById('adminOrderModalBackdrop').classList.add('open');
}

function closeAdminOrderModal() {
  document.getElementById('adminOrderModalBackdrop').classList.remove('open');
}

function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const nowStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  order.status = newStatus;
  order.history.push({ status: newStatus, time: nowStr });
  saveState();
  openAdminOrderModal(orderId);
  renderAdminView();
  showToast(`📲 Statut mis à jour : "${newStatus}" (Notification envoyée au client ${order.phone})`);
}

// ==================== ADMIN PRODUCT & CATEGORY CRUD ====================
function toggleProductAvailability(prodId) {
  const p = state.products.find(item => item.id === prodId);
  if (!p) return;
  p.available = !p.available;
  saveState();
  renderAdminView();
}

function deleteAdminProduct(prodId) {
  state.products = state.products.filter(p => p.id !== prodId);
  saveState();
  renderAdminView();
  showToast('Produit supprimé du catalogue.');
}

function openAdminProductForm(prodId = null) {
  const p = prodId ? state.products.find(item => item.id === prodId) : null;
  document.getElementById('adminProductModalContent').innerHTML = `
    <h2 style="font-size:1.55rem;margin-bottom:16px;">${p ? 'Modifier le produit' : 'Ajouter un produit'}</h2>
    <form onsubmit="saveAdminProduct(event, '${prodId || ''}')">
      <div class="form-grid">
        <div class="form-group">
          <label>Nom du produit *</label>
          <input type="text" id="prodFormName" class="form-control" value="${p ? p.name : ''}" required />
        </div>
        <div class="form-group">
          <label>Catégorie *</label>
          <select id="prodFormCategory" class="form-control">
            ${state.categories.map(c => `<option value="${c.name}" ${p && p.category === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Prix (FCFA) *</label>
          <input type="number" id="prodFormPrice" class="form-control" value="${p ? p.price : 3500}" min="100" required />
        </div>
        <div class="form-group">
          <label>URL de la photographie *</label>
          <input type="url" id="prodFormImage" class="form-control" value="${p ? p.image : 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80'}" required />
        </div>
        <div class="form-group">
          <label>Description *</label>
          <textarea id="prodFormDesc" class="form-control" rows="2" required>${p ? p.description : ''}</textarea>
        </div>
        <div style="display:flex;gap:16px;">
          <label><input type="checkbox" id="prodFormPromo" ${p && p.promo ? 'checked' : ''} /> En promotion</label>
          <label><input type="checkbox" id="prodFormAvailable" ${!p || p.available ? 'checked' : ''} /> Disponible</label>
        </div>
      </div>
      <button type="submit" class="btn btn-primary" style="margin-top:18px;width:100%;">Enregistrer le produit</button>
    </form>
  `;
  document.getElementById('adminProductModalBackdrop').classList.add('open');
}

function closeAdminProductModal() {
  document.getElementById('adminProductModalBackdrop').classList.remove('open');
}

function saveAdminProduct(e, prodId) {
  e.preventDefault();
  const data = {
    name: document.getElementById('prodFormName').value.trim(),
    category: document.getElementById('prodFormCategory').value,
    price: Number(document.getElementById('prodFormPrice').value),
    image: document.getElementById('prodFormImage').value.trim(),
    description: document.getElementById('prodFormDesc').value.trim(),
    promo: document.getElementById('prodFormPromo').checked,
    available: document.getElementById('prodFormAvailable').checked
  };

  if (prodId) {
    const idx = state.products.findIndex(p => p.id === prodId);
    if (idx >= 0) state.products[idx] = { ...state.products[idx], ...data };
  } else {
    state.products.unshift({
      id: 'prod-' + Date.now(),
      oldPrice: null,
      bestseller: false,
      options: {},
      ...data
    });
  }
  saveState();
  closeAdminProductModal();
  renderAdminView();
  showToast('✓ Catalogue mis à jour.');
}

function addAdminCategory(e) {
  e.preventDefault();
  const name = document.getElementById('newCatName').value.trim();
  const order = Number(document.getElementById('newCatOrder').value);
  if (!name) return;
  state.categories.push({
    id: 'cat-' + Date.now(),
    name,
    order,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
  });
  saveState();
  renderAdminView();
  showToast('✓ Catégorie ajoutée.');
}

function deleteAdminCategory(catId) {
  state.categories = state.categories.filter(c => c.id !== catId);
  saveState();
  renderAdminView();
}

function saveAdminSettings(e) {
  e.preventDefault();
  state.settings = {
    name: document.getElementById('setBrandName').value.trim(),
    phone: document.getElementById('setPhone').value.trim(),
    whatsapp: document.getElementById('setWhatsapp').value.trim(),
    address: document.getElementById('setAddress').value.trim(),
    hours: document.getElementById('setHours').value.trim(),
    pickupNote: document.getElementById('setPickupNote').value.trim()
  };
  saveState();
  applySettingsToDOM();
  showToast('✓ Paramètres du restaurant enregistrés.');
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  applySettingsToDOM();
  updateCartBadges();
  updateNewOrdersBadge();
  renderHome();
  renderCatalog();
  renderFaq();
});

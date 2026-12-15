const FOOD_IMAGES = {
  Burgers: [
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=80'
  ],
  Pizza: [
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80'
  ],
  Sushi: [
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80'
  ],
  Healthy: [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=80'
  ],
  Desserts: [
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80'
  ]
};

const CATEGORIES = [
  { name: 'Burgers', emoji: '🍔' },
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Healthy', emoji: '🥗' },
  { name: 'Desserts', emoji: '🍰' }
];

const RESTAURANTS = [
  {
    id: 1, name: 'Ember & Oak', cuisine: 'Burgers', rating: '4.9', time: '15-25 min', emoji: '🍔',
    menu: [
      { id: 101, name: 'Truffle Smash Burger', price: 14.50, emoji: '🍔' },
      { id: 102, name: 'Crispy Rosemary Fries', price: 6.00, emoji: '🍟' }
    ]
  },
  {
    id: 2, name: 'Napoli Woodfire', cuisine: 'Pizza', rating: '4.8', time: '20-30 min', emoji: '🍕',
    menu: [
      { id: 201, name: 'Margherita DOP', price: 16.00, emoji: '🍕' },
      { id: 202, name: 'Spicy Diavola', price: 18.50, emoji: '🌶️' }
    ]
  },
  {
    id: 3, name: 'Kaze Sushi Bar', cuisine: 'Sushi', rating: '4.9', time: '25-35 min', emoji: '🍣',
    menu: [
      { id: 301, name: 'Salmon Nigiri Set (8pc)', price: 19.00, emoji: '🍣' },
      { id: 302, name: 'Dragon Roll', price: 15.50, emoji: '🐉' }
    ]
  },
  {
    id: 4, name: 'Greenhouse Bowl', cuisine: 'Healthy', rating: '4.7', time: '15-20 min', emoji: '🥗',
    menu: [
      { id: 401, name: 'Avocado Quinoa Bowl', price: 13.50, emoji: '🥗' },
      { id: 402, name: 'Matcha Chia Pudding', price: 7.50, emoji: '🍵' }
    ]
  }
];

// Generate 100 additional restaurants and 200 menu items (2 items each)
(() => {
  const prefixes = ['Golden', 'Urban', 'Spice', 'Velvet', 'Crispy', 'Sunset', 'Royal', 'Fresh', 'Bistro', 'Craft'];
  const suffixes = ['Kitchen', 'Table', 'Grill', 'House', 'Corner', 'Hub', 'Oven', 'Garden', 'Express', 'Lounge'];
  const cuisineTemplates = [
    { cuisine: 'Burgers', emoji: '🍔', items: ['Classic Cheeseburger', 'Smoky BBQ Burger', 'Crispy Chicken Burger'] },
    { cuisine: 'Pizza', emoji: '🍕', items: ['Pepperoni Feast', 'Four Cheese Pizza', 'Truffle Mushroom Pie'] },
    { cuisine: 'Sushi', emoji: '🍣', items: ['Spicy Tuna Roll', 'California Roll', 'Tempura Shrimp Roll'] },
    { cuisine: 'Healthy', emoji: '🥗', items: ['Mediterranean Salad', 'Grilled Salmon Bowl', 'Kale Caesar Wrap'] },
    { cuisine: 'Desserts', emoji: '🍰', items: ['Molten Lava Cake', 'Berry Cheesecake', 'Tiramisu Cup'] }
  ];

  for (let i = 0; i < 100; i++) {
    const id = 5 + i;
    const tpl = cuisineTemplates[i % cuisineTemplates.length];
    const name = `${prefixes[i % prefixes.length]} ${suffixes[Math.floor(i / prefixes.length) % suffixes.length]} #${i + 1}`;
    const rating = (4.3 + ((i % 7) * 0.1)).toFixed(1);
    const minTime = 15 + (i % 4) * 5;
    const itemA = tpl.items[i % tpl.items.length];
    const itemB = tpl.items[(i + 1) % tpl.items.length];

    RESTAURANTS.push({
      id,
      name,
      cuisine: tpl.cuisine,
      rating,
      time: `${minTime}-${minTime + 10} min`,
      emoji: tpl.emoji,
      menu: [
        { id: id * 100 + 1, name: itemA, price: Number((9.5 + (i % 8) * 1.25).toFixed(2)), emoji: tpl.emoji },
        { id: id * 100 + 2, name: itemB, price: Number((7.5 + (i % 6) * 1.15).toFixed(2)), emoji: tpl.emoji }
      ]
    });
  }

  // Attach a food photo to every restaurant and every menu item
  RESTAURANTS.forEach((r, rIdx) => {
    const imgs = FOOD_IMAGES[r.cuisine] || FOOD_IMAGES.Burgers;
    r.image = imgs[rIdx % imgs.length];
    r.menu.forEach((m, mIdx) => {
      m.image = imgs[(rIdx + mIdx) % imgs.length];
    });
  });
})();

const TRACK_STEPS = [
  { title: 'Order Confirmed', desc: 'Restaurant has accepted your order', pos: { top: '18%', left: '15%' }, eta: '22 mins' },
  { title: 'Preparing Your Feast', desc: 'Chef is freshly cooking your meal', pos: { top: '28%', left: '28%' }, eta: '16 mins' },
  { title: 'Out for Delivery', desc: 'Marcus is on the way to your address', pos: { top: '48%', left: '52%' }, eta: '8 mins' },
  { title: 'Delivered', desc: 'Enjoy your meal! Left at front door', pos: { top: '74%', left: '78%' }, eta: 'Arrived' }
];

let cart = [];
let currentStep = 2;
let activeFilter = 'All';
let orders = [
  { id: '#FF-4821', restaurant: 'Ember & Oak', total: 20.50, status: 'Out for Delivery', date: 'Today, 11:05 AM' },
  { id: '#FF-4790', restaurant: 'Kaze Sushi Bar', total: 34.50, status: 'Delivered', date: 'Yesterday' }
];

// Auth
const loginView = document.getElementById('login-view');
const appView = document.getElementById('app-view');

let isRegisterMode = false;
let selectedUpiApp = 'Google Pay';

function isAuthenticated() {
  return Boolean(localStorage.getItem('feastflow_user') && localStorage.getItem('feastflow_token'));
}

function checkAuth() {
  const user = localStorage.getItem('feastflow_user');
  const name = localStorage.getItem('feastflow_name') || 'Alex Rivera';
  let cid = localStorage.getItem('feastflow_id');
  if (!cid) {
    cid = String(Math.floor(100000 + Math.random() * 900000));
    localStorage.setItem('feastflow_id', cid);
  }
  const role = localStorage.getItem('feastflow_role') || 'Customer';

  if (isAuthenticated()) {
    loginView.classList.add('hidden');
    appView.classList.remove('hidden');
    document.getElementById('profile-email').textContent = user;
    document.getElementById('profile-name').textContent = name;
    document.getElementById('profile-customer-id').textContent = `ID: #${cid}`;
    document.querySelector('.profile-avatar').textContent = name.charAt(0).toUpperCase();
    applyRoleUI(role);
    initApp();
    navigateTo('home');
  } else {
    loginView.classList.remove('hidden');
    appView.classList.add('hidden');
  }
}

document.getElementById('auth-toggle-btn').addEventListener('click', () => {
  isRegisterMode = !isRegisterMode;
  document.getElementById('register-name-group').classList.toggle('hidden', !isRegisterMode);
  document.getElementById('auth-submit-btn').textContent = isRegisterMode ? 'Create Account' : 'Sign In to Feast Flow';
  document.getElementById('auth-switch-text').textContent = isRegisterMode ? 'Already have an account?' : "Don't have an account?";
  document.getElementById('auth-toggle-btn').textContent = isRegisterMode ? 'Sign in' : 'Register here';
  document.getElementById('demo-hint').classList.toggle('hidden', isRegisterMode);
});

document.getElementById('email').addEventListener('input', (e) => {
  if (/^\d+$/.test(e.target.value) && e.target.value.length > 10) {
    e.target.value = e.target.value.slice(0, 10);
  }
});

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const inputVal = document.getElementById('email').value.trim();
  if (isRegisterMode) {
    if (!/^\d{10}$/.test(inputVal)) {
      alert('Registration requires a valid 10-digit phone number.');
      return;
    }
  } else {
    const isPhone = /^\d+$/.test(inputVal);
    if (isPhone && inputVal.length !== 10) {
      alert('Phone number must be exactly 10 digits.');
      return;
    }
    if (!isPhone && !inputVal.includes('@')) {
      alert('Email must contain @ symbol (e.g. name@gmail.com) or enter a 10-digit phone number.');
      return;
    }
  }

  const password = document.getElementById('password').value;

  if (isRegisterMode) {
    const name = document.getElementById('reg-name').value.trim() || 'Feast User';
    localStorage.setItem('feastflow_name', name);
    localStorage.setItem('feastflow_id', String(Math.floor(100000 + Math.random() * 900000)));
    localStorage.setItem('feastflow_reg_user', inputVal);
    localStorage.setItem('feastflow_reg_pass', password);
    alert('Account created successfully! Please sign in with your registered email/phone and password.');
    document.getElementById('auth-toggle-btn').click();
    return;
  }

  const regUser = localStorage.getItem('feastflow_reg_user');
  const regPass = localStorage.getItem('feastflow_reg_pass');
  const isRegisteredMatch = regUser && inputVal === regUser && password === regPass;

  if (!isRegisteredMatch) {
    alert('Invalid email/phone or password. Only registered users with matching credentials can sign in.');
    return;
  }

  localStorage.setItem('feastflow_user', inputVal);
  localStorage.setItem('feastflow_token', btoa(`${inputVal}:${Date.now()}`));
  checkAuth();
});

function switchRole(role) {
  localStorage.setItem('feastflow_role', role);
  signOutUser();
}

function applyRoleUI(role) {
  const badge = document.getElementById('profile-role-badge');
  if (badge) badge.textContent = role;
  const ownerPanel = document.getElementById('owner-admin-panel');
  if (ownerPanel) ownerPanel.classList.toggle('hidden', role !== 'Restaurant Owner');
  const bikePanel = document.getElementById('delivery-partner-panel');
  if (bikePanel) bikePanel.classList.toggle('hidden', role !== 'Delivery Boy');

  const select = document.getElementById('admin-restaurant-select');
  if (select && select.options.length === 0) {
    select.innerHTML = RESTAURANTS.slice(0, 20).map(r => `<option value="${r.id}">${r.name}</option>`).join('');
  }
}

document.getElementById('add-item-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const restId = Number(document.getElementById('admin-restaurant-select').value);
  const itemName = document.getElementById('admin-item-name').value.trim();
  const itemPrice = Number(document.getElementById('admin-item-price').value);
  const rest = RESTAURANTS.find(r => r.id === restId);
  if (rest && itemName && itemPrice > 0) {
    rest.menu.push({
      id: Date.now(),
      name: itemName,
      price: itemPrice,
      emoji: rest.emoji,
      image: rest.image
    });
    document.getElementById('admin-item-name').value = '';
    document.getElementById('admin-item-price').value = '';
    alert(`Added "${itemName}" (₹${itemPrice.toFixed(2)}) to ${rest.name}!`);
  }
});

document.getElementById('bike-verify-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const license = document.getElementById('bike-license').value.trim();
  const status = document.getElementById('bike-status-select').value;
  document.getElementById('bike-verify-msg').textContent = `✅ Approved! License ${license} • Bike Status: ${status}`;
});

function toggleEditDetails() {
  const form = document.getElementById('edit-details-form');
  form.classList.toggle('hidden');
  document.getElementById('edit-name-input').value = document.getElementById('profile-name').textContent;
  document.getElementById('edit-address-input').value = document.getElementById('profile-address').textContent;
}

document.getElementById('edit-details-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const newName = document.getElementById('edit-name-input').value.trim();
  const newAddr = document.getElementById('edit-address-input').value.trim();
  if (newName) {
    localStorage.setItem('feastflow_name', newName);
    document.getElementById('profile-name').textContent = newName;
    document.querySelector('.profile-avatar').textContent = newName.charAt(0).toUpperCase();
  }
  if (newAddr) {
    document.getElementById('profile-address').textContent = newAddr;
  }
  document.getElementById('edit-details-form').classList.add('hidden');
});

function signOutUser() {
  localStorage.removeItem('feastflow_user');
  // Always show Login page first when entering the website
localStorage.removeItem('feastflow_user');
checkAuth();
}

document.getElementById('logout-btn').addEventListener('click', signOutUser);
document.getElementById('profile-signout-btn').addEventListener('click', signOutUser);

function showMyPayments() {
  const summary = orders.map(o => `${o.id}: ₹${o.total.toFixed(2)} (${o.date})`).join('\n');
  alert(`My Payments History:\n\n${summary || 'No payments yet.'}`);
}

// Navigation
function navigateTo(pageId) {
  if (!isAuthenticated()) {
    checkAuth();
    return;
  }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`page-${pageId}`).classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
  if (btn) btn.classList.add('active');
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => navigateTo(btn.dataset.page));
});

// Renderers
function renderHome() {
  document.getElementById('categories-grid').innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" onclick="filterByCategory('${c.name}')">
      <span class="cat-emoji">${c.emoji}</span>
      <strong>${c.name}</strong>
    </div>
  `).join('');

  const popular = RESTAURANTS.slice(0, 54).flatMap(r => r.menu.slice(0, 1).map(m => ({ ...m, restaurant: r.name })));
  document.getElementById('popular-dishes').innerHTML = popular.map(d => `
    <div class="card">
      <img class="card-img" src="${d.image}" alt="${d.name}" loading="lazy" />
      <div>
        <h4>${d.name}</h4>
        <p class="muted">${d.restaurant}</p>
      </div>
      <div class="card-meta">
        <span class="price">₹${d.price.toFixed(2)}</span>
        <div style="display:flex;gap:6px;">
          <button class="btn-outline" onclick="addToCart(${d.id}, '${d.name}', ${d.price})">+ Add</button>
          <button class="btn-primary" onclick="buyNow(${d.id}, '${d.name}', ${d.price})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterByCategory(cat) {
  activeFilter = cat;
  navigateTo('restaurants');
  renderRestaurants();
}

function renderRestaurants() {
  const filters = ['All', ...CATEGORIES.map(c => c.name)];
  document.getElementById('cuisine-filters').innerHTML = filters.map(f => `
    <button class="filter-pill ${activeFilter === f ? 'active' : ''}" onclick="setFilter('${f}')">${f}</button>
  `).join('');

  const query = document.getElementById('restaurant-search').value.toLowerCase();
  const list = RESTAURANTS.filter(r =>
    (activeFilter === 'All' || r.cuisine === activeFilter) &&
    (r.name.toLowerCase().includes(query) || r.cuisine.toLowerCase().includes(query))
  );

  document.getElementById('restaurants-grid').innerHTML = list.map(r => `
    <div class="card">
      <img class="card-img" src="${r.image}" alt="${r.name}" loading="lazy" />
      <div>
        <h4>${r.name}</h4>
        <p class="muted">${r.cuisine} • ${r.time}</p>
      </div>
      <div class="card-meta">
        <span>★ ${r.rating}</span>
        <button class="btn-secondary" onclick="openMenu(${r.id})">View Menu</button>
      </div>
    </div>
  `).join('');
}

function setFilter(f) {
  activeFilter = f;
  renderRestaurants();
}

document.getElementById('restaurant-search').addEventListener('input', renderRestaurants);

// Menu Modal
function openMenu(id) {
  const r = RESTAURANTS.find(x => x.id === id);
  document.getElementById('modal-restaurant-name').textContent = `${r.emoji} ${r.name}`;
  document.getElementById('modal-menu-items').innerHTML = r.menu.map(m => `
    <div class="menu-item-row">
      <div class="menu-item-left">
        <img class="menu-item-img" src="${m.image}" alt="${m.name}" />
        <div>
          <strong>${m.name}</strong>
          <div class="muted">₹${m.price.toFixed(2)}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn-outline" onclick="addToCart(${m.id}, '${m.name}', ${m.price})">+ Add</button>
        <button class="btn-primary" onclick="buyNow(${m.id}, '${m.name}', ${m.price})">Buy Now</button>
      </div>
    </div>
  `).join('');
  document.getElementById('menu-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('menu-modal').classList.add('hidden');
}

// Cart
function addToCart(id, name, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, qty: 1 });
  updateCartUI();
}

function buyNow(id, name, price) {
  addToCart(id, name, price);
  closeModal();
  toggleCart(true);
}

let selectedTip = 0;

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = count;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const coupon = document.getElementById('coupon-select') ? document.getElementById('coupon-select').value : '';
  let discount = 0;
  if (coupon === 'WELCOME50') discount = Math.min(subtotal * 0.5, 100);
  else if (coupon === 'FLAT100') discount = Math.min(subtotal, 100);
  const total = Math.max(0, subtotal - discount) + (cart.length ? selectedTip : 0);

  document.getElementById('cart-total').textContent = `₹${total.toFixed(2)}`;
  document.getElementById('cart-items').innerHTML = cart.length
    ? cart.map(i => `
        <div class="cart-item">
          <div><strong>${i.name}</strong><div class="muted">x${i.qty}</div></div>
          <span>₹${(i.price * i.qty).toFixed(2)}</span>
        </div>
      `).join('')
    : '<p class="muted">Your cart is empty.</p>';
}

function toggleCart(show) {
  document.getElementById('cart-drawer').classList.toggle('hidden', !show);
}

document.getElementById('cart-toggle-btn').addEventListener('click', () => toggleCart(true));

document.getElementById('coupon-select').addEventListener('change', updateCartUI);

document.querySelectorAll('.tip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tip-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTip = Number(btn.dataset.tip);
    updateCartUI();
  });
});

document.getElementById('payment-method').addEventListener('change', (e) => {
  document.getElementById('upi-apps-box').classList.toggle('hidden', e.target.value !== 'UPI');
});

document.querySelectorAll('.upi-app-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.upi-app-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedUpiApp = btn.dataset.upi;
  });
});

document.getElementById('checkout-btn').addEventListener('click', () => {
  if (!cart.length) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const method = document.getElementById('payment-method').value;
  const payment = method === 'UPI' ? `UPI (${selectedUpiApp})` : method;
  const newId = `#FF-${Math.floor(1000 + Math.random() * 9000)}`;
  orders.unshift({ id: newId, restaurant: 'Feast Flow Kitchen', total, status: 'Order Confirmed', date: `Just now • ${payment}` });
  document.getElementById('track-order-id').textContent = `Order ${newId} • From Feast Flow Kitchen (${payment})`;
  cart = [];
  currentStep = 0;
  updateCartUI();
  toggleCart(false);
  renderTrack();
  renderOrders();
  alert(`Payment Successful! Order ${newId} processed via ${payment}.`);
  navigateTo('track');
});

// Live Track
function renderTrack() {
  const step = TRACK_STEPS[currentStep];
  document.getElementById('track-eta').textContent = `ETA: ${step.eta}`;
  const coords = [
    { lat: '12.9310', lng: '77.6190' },
    { lat: '12.9332', lng: '77.6215' },
    { lat: '12.9352', lng: '77.6245' },
    { lat: '12.9380', lng: '77.6280' }
  ][currentStep];
  const riderIcon = document.getElementById('moving-rider-icon');
  if (riderIcon) {
    riderIcon.style.top = step.pos.top;
    riderIcon.style.left = step.pos.left;
  }
  const badge = document.getElementById('driver-coords-badge');
  if (badge) badge.textContent = `🛵 Marcus V. • ${coords.lat}° N, ${coords.lng}° E`;
  const riderStatus = document.getElementById('rider-status');
  if (riderStatus) riderStatus.textContent = `Status: ${step.title} • OTP: 4928`;

  document.getElementById('track-timeline').innerHTML = TRACK_STEPS.map((s, idx) => {
    const cls = idx < currentStep ? 'done' : idx === currentStep ? 'current' : '';
    return `
      <div class="timeline-step ${cls}">
        <div class="step-dot"></div>
        <div>
          <strong>${s.title}</strong>
          <p class="muted">${s.desc}</p>
        </div>
      </div>
    `;
  }).join('');
}

// AI Agent Chat
document.getElementById('ai-chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  const q = input.value.trim();
  if (!q) return;

  const log = document.getElementById('ai-chat-log');
  log.innerHTML += `<div class="ai-msg user">${q}</div>`;

  const lower = q.toLowerCase();
  const step = TRACK_STEPS[currentStep];
  let reply = `Your order is currently **${step.title}** (ETA: ${step.eta}). Delivery partner Marcus V. is on an electric scooter.`;
  if (lower.includes('eta') || lower.includes('time') || lower.includes('when')) {
    reply = `Estimated arrival is **${step.eta}** (${step.title}).`;
  } else if (lower.includes('otp') || lower.includes('code')) {
    reply = `Your delivery verification OTP is **4928**. Share it with Marcus V. at your doorstep.`;
  } else if (lower.includes('driver') || lower.includes('partner') || lower.includes('where') || lower.includes('location')) {
    reply = `Marcus V. (4.9 ★) is currently at **${document.getElementById('driver-coords-badge').textContent.replace('🛵 Marcus V. • ', '')}** heading toward your address.`;
  }

  log.innerHTML += `<div class="ai-msg bot">${reply}</div>`;
  log.scrollTop = log.scrollHeight;
  input.value = '';
});

function simulateProgress() {
  currentStep = (currentStep + 1) % TRACK_STEPS.length;
  renderTrack();
}

function renderOrders() {
  document.getElementById('orders-list').innerHTML = orders.map(o => `
    <div class="order-row">
      <div>
        <strong>${o.id} • ${o.restaurant}</strong>
        <div class="muted">${o.date}</div>
      </div>
      <div>
        <span class="pill" style="background:#f1f5f9;color:#0f172a;margin-right:10px;">${o.status}</span>
        <strong>₹${o.total.toFixed(2)}</strong>
      </div>
    </div>
  `).join('');
}

function initApp() {
  renderHome();
  renderRestaurants();
  renderTrack();
  renderOrders();
  updateCartUI();
}

// Always show Login page first when entering the website
localStorage.removeItem('feastflow_user');
checkAuth();

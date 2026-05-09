const products = [
  {
    id: 1,
    name: 'Organic Bananas',
    price: 2.99,
    description: 'Fresh yellow bananas, perfect for smoothies and snacks.',
    image: 'https://www.producebusiness.com/wp-content/uploads/2024/11/september-featurebananas-featured.jpg'
  },
  {
    id: 2,
    name: 'Red Apples',
    price: 4.49,
    description: 'Crisp gala apples, great for baking or eating raw.',
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'Baby Spinach',
    price: 3.25,
    description: 'Tender baby spinach leaves for salads and smoothies.',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'Almond Milk',
    price: 5.45,
    description: 'Creamy unsweetened almond milk for cereals and coffee.',
    image: 'https://wowprodmedia002aae.azureedge.net/content/wowproductimages/large/761604.jpg'
  },
  {
    id: 5,
    name: 'Whole Grain Bread',
    price: 3.99,
    description: 'Freshly baked bread made with whole grains and seeds.',
    image: 'https://th.bing.com/th/id/OIP.k-oxuMQOSlPtb6nEfX980wHaE7?w=275&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
  },
  {
    id: 6,
    name: 'Free-Range Eggs',
    price: 6.75,
    description: 'A dozen free-range eggs from happy hens.',
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    name: 'Greek Yogurt',
    price: 4.25,
    description: 'Creamy plain Greek yogurt for breakfasts and smoothies.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    name: 'Avocado',
    price: 2.75,
    description: 'Ripe avocado ready for toast, salads, and guacamole.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 9,
    name: 'Organic Honey',
    price: 8.99,
    description: 'Pure organic honey to sweeten tea, toast, and desserts.',
    image: 'https://1.bp.blogspot.com/-GxoPKQaVh_U/VvpsdVipQBI/AAAAAAAAAIo/7ICTWPv2RpAC2ElhyOJBobP4onWsovt9QCKgB/s1600/453744653.jpg'
  },
  {
    id: 10,
    name: 'Brown Rice',
    price: 3.49,
    description: 'Nutty whole grain rice for healthy home meals.',
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 11,
    name: 'Cherry Tomatoes',
    price: 3.99,
    description: 'Sweet and juicy cherry tomatoes perfect for salads.',
    image: 'https://cdn.shopify.com/s/files/1/0620/2749/7724/products/tomato-small-red-cherry-1.jpg?v=1653505569'
  },
  {
    id: 12,
    name: 'Cheddar Cheese',
    price: 7.25,
    description: 'Sharp cheddar cheese block for sandwiches and snacks.',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 13,
    name: 'Quinoa',
    price: 5.99,
    description: 'Protein-rich quinoa for salads and grain bowls.',
    image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 14,
    name: 'Blueberries',
    price: 6.49,
    description: 'Fresh blueberries for smoothies and breakfast bowls.',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 15,
    name: 'Olive Oil',
    price: 9.99,
    description: 'Extra virgin olive oil for cooking and dressings.',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80'
  }
];

const productsGrid = document.getElementById('productsGrid');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');
const signupForm = document.getElementById('signupForm');

let cart = JSON.parse(localStorage.getItem('freshBasketCart')) || {};

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  productsGrid.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)}</span>
      </div>
      <div class="product-actions">
        <button class="add-to-cart" data-id="${product.id}" data-qty="1">Add to cart</button>
        <button class="add-to-cart" data-id="${product.id}" data-qty="10">Add 10</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function updateCartDisplay() {
  const items = Object.values(cart);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  if (cartCount) cartCount.textContent = totalCount;
  if (cartTotal) cartTotal.textContent = formatPrice(totalPrice);

  localStorage.setItem('freshBasketCart', JSON.stringify(cart));

  if (!cartItemsEl) return;

  if (items.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty. Add some fresh groceries!</p>';
    return;
  }

  cartItemsEl.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p>${formatPrice(item.price)} × ${item.quantity}</p>
      </div>
      <div class="cart-item-controls">
        <button data-action="decrease" data-id="${item.id}">-</button>
        <button data-action="increase" data-id="${item.id}">+</button>
        <button data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });
}

function addToCart(productId, quantity = 1) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  if (!cart[productId]) {
    cart[productId] = { ...product, quantity: 0 };
  }
  cart[productId].quantity += quantity;
  updateCartDisplay();
}

function handleCartAction(action, productId) {
  const item = cart[productId];
  if (!item) return;

  if (action === 'increase') {
    item.quantity += 1;
  } else if (action === 'decrease') {
    item.quantity -= 1;
    if (item.quantity <= 0) delete cart[productId];
  } else if (action === 'remove') {
    delete cart[productId];
  }
  updateCartDisplay();
}

if (productsGrid) {
  productsGrid.addEventListener('click', event => {
    const target = event.target;
    if (target.matches('.add-to-cart')) {
      const id = Number(target.dataset.id);
      const qty = Number(target.dataset.qty) || 1;
      addToCart(id, qty);
    }
  });
}

if (cartItemsEl) {
  cartItemsEl.addEventListener('click', event => {
    const target = event.target;
    if (target.matches('button[data-action]')) {
      const id = Number(target.dataset.id);
      const action = target.dataset.action;
      handleCartAction(action, id);
    }
  });
}

if (cartToggle) {
  cartToggle.addEventListener('click', () => {
    cartDrawer.classList.toggle('open');
  });
}

if (closeCart) {
  closeCart.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });
}

if (checkoutButton) {
  checkoutButton.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
      alert('Your cart is empty. Add groceries first!');
      return;
    }
    alert('Thank you for shopping with Fresh Basket!');
    cart = {};
    localStorage.removeItem('freshBasketCart');
    updateCartDisplay();
    // If on cart page, redirect to shop or home
    if (window.location.pathname.includes('cart.html')) {
      window.location.href = 'shop.html';
    }
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(signupForm);
    const name = formData.get('name');
    const email = formData.get('email');
    alert(`Thanks, ${name}! A confirmation email will be sent to ${email}.`);
    signupForm.reset();
  });
}

renderProducts();
updateCartDisplay();

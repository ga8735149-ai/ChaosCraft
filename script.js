// ===== Cart System (localStorage) =====
const CART_KEY = 'chaoscraft_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, name, price, emoji) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, emoji, qty: 1 });
  }
  saveCart(cart);
  showToast(`${name} added to cart`);
}

function removeFromCart(id) {
  let cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  if (typeof renderCart === 'function') renderCart();
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveCart(cart);
    if (typeof renderCart === 'function') renderCart();
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
  if (typeof renderCart === 'function') renderCart();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    background: #e11d48; color: white; padding: 12px 20px;
    border-radius: 8px; font-weight: 500; z-index: 9999;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    animation: slideIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
});

// ===== Fake Auth (for demo) =====
function fakeLogin(email) {
  localStorage.setItem('cc_user', JSON.stringify({ email, name: email.split('@')[0] }));
  window.location.href = 'dashboard.html';
}

function fakeRegister(name, email) {
  localStorage.setItem('cc_user', JSON.stringify({ email, name }));
  window.location.href = 'dashboard.html';
}

function logout() {
  localStorage.removeItem('cc_user');
  window.location.href = 'index.html';
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('cc_user'));
  } catch {
    return null;
  }
}

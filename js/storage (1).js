// ===== Mugiez Hotel & Apartments — Storage Layer =====
// Everything lives in localStorage. This file is the ONLY place that reads/writes
// storage directly — if you later swap to Firebase, this is the file to change.

const KEYS = {
  MENU: "mugiez_menu",
  CATEGORIES: "mugiez_categories",
  CART: "mugiez_cart",
  ORDERS: "mugiez_orders"
};

function initStorage() {
  if (!localStorage.getItem(KEYS.MENU)) {
    localStorage.setItem(KEYS.MENU, JSON.stringify(DEFAULT_MENU));
  }
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(KEYS.CART)) {
    localStorage.setItem(KEYS.CART, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }
}

// ---------- Menu ----------
function getMenu() {
  return JSON.parse(localStorage.getItem(KEYS.MENU) || "[]");
}
function saveMenu(menu) {
  localStorage.setItem(KEYS.MENU, JSON.stringify(menu));
}
function addMenuItem(item) {
  const menu = getMenu();
  item.id = "m_" + Date.now();
  menu.push(item);
  saveMenu(menu);
  return item;
}
function updateMenuItem(id, updates) {
  const menu = getMenu();
  const idx = menu.findIndex(m => m.id === id);
  if (idx !== -1) {
    menu[idx] = { ...menu[idx], ...updates };
    saveMenu(menu);
  }
}
function deleteMenuItem(id) {
  saveMenu(getMenu().filter(m => m.id !== id));
}

// ---------- Categories ----------
function getCategories() {
  return JSON.parse(localStorage.getItem(KEYS.CATEGORIES) || "[]");
}
function saveCategories(cats) {
  localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(cats));
}
function addCategory(name) {
  const cats = getCategories();
  const cat = { id: "cat_" + Date.now(), name };
  cats.push(cat);
  saveCategories(cats);
  return cat;
}
function deleteCategory(id) {
  saveCategories(getCategories().filter(c => c.id !== id));
}

// ---------- Cart ----------
// Cart = [{ id: menuItemId, qty: number }]
function getCart() {
  return JSON.parse(localStorage.getItem(KEYS.CART) || "[]");
}
function saveCart(cart) {
  localStorage.setItem(KEYS.CART, JSON.stringify(cart));
}
function addToCart(menuItemId, qty) {
  const cart = getCart();
  const existing = cart.find(c => c.id === menuItemId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: menuItemId, qty });
  }
  saveCart(cart);
}
function updateCartQty(menuItemId, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter(c => c.id !== menuItemId);
  } else {
    const item = cart.find(c => c.id === menuItemId);
    if (item) item.qty = qty;
  }
  saveCart(cart);
}
function removeFromCart(menuItemId) {
  saveCart(getCart().filter(c => c.id !== menuItemId));
}
function clearCart() {
  saveCart([]);
}
function getCartCount() {
  return getCart().reduce((sum, c) => sum + c.qty, 0);
}
function getCartDetailed() {
  const menu = getMenu();
  return getCart().map(c => {
    const item = menu.find(m => m.id === c.id);
    return item ? { ...item, qty: c.qty, lineTotal: item.price * c.qty } : null;
  }).filter(Boolean);
}
function getCartSubtotal() {
  return getCartDetailed().reduce((sum, i) => sum + i.lineTotal, 0);
}

// Order type: "pickup" or "delivery", persisted so it carries across pages
function getOrderType() {
  return localStorage.getItem("mugiez_order_type") || "pickup";
}
function setOrderType(type) {
  localStorage.setItem("mugiez_order_type", type);
}

// ---------- Orders ----------
function generateOrderId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return "MGZ-" + Date.now().toString().slice(-6) + n;
}
function getOrders() {
  return JSON.parse(localStorage.getItem(KEYS.ORDERS) || "[]");
}
function saveOrder(order) {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
}
function getOrderById(orderId) {
  return getOrders().find(o => o.orderId === orderId);
}
function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const order = orders.find(o => o.orderId === orderId);
  if (order) {
    order.status = status;
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  }
}

// Derive a demo status based on how long ago the order was placed.
// (No real kitchen/delivery backend — this simulates progress for the coursework demo.)
function getSimulatedStatus(order) {
  if (order.status === "Completed") return "Completed";
  const minutesElapsed = (Date.now() - order.timestamp) / 60000;
  if (minutesElapsed < 2) return "Order Received";
  if (minutesElapsed < 5) return "Preparing";
  if (minutesElapsed < 10) return order.orderType === "delivery" ? "Out for Delivery" : "Ready for Pickup";
  return "Completed";
}

function formatCurrency(amount) {
  return RESTAURANT.currency + " " + amount.toLocaleString();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "inline-flex" : "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  updateCartBadge();
});

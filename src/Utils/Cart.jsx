// Utility functions for Managing Booking Cart in Local Storage

export function loadCart() {
  let cart = localStorage.getItem("cart");

  if (!cart) {
    const today = formatDate(new Date());
    const tomorrow = formatDate(new Date(Date.now() + 24 * 60 * 60 * 1000));
    const initialCart = {
      orderedItems: [],
      days: 1,
      startingDate: today,
      endingDate: tomorrow,
    };
    localStorage.setItem("cart", JSON.stringify(initialCart));
    return initialCart;
  }

  try {
    return JSON.parse(cart);
  } catch (err) {
    console.error("Failed to parse cart JSON:", err);
    localStorage.removeItem("cart");
    return loadCart();
  }
}

export function addToCart(key, quantity = 1) {
  const cart = loadCart();
  let found = false;

  if (!Array.isArray(cart.orderedItems)) {
    cart.orderedItems = [];
  }

  for (let i = 0; i < cart.orderedItems.length; i++) {
    if (cart.orderedItems[i].key === key) {
      cart.orderedItems[i].quantity += quantity;
      if (cart.orderedItems[i].quantity <= 0) {
        cart.orderedItems.splice(i, 1);
      }
      found = true;
      break;
    }
  }

  if (!found && quantity > 0) {
    cart.orderedItems.push({ key, quantity });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cart }));
  return cart;
}

export function removeFromCart(key) {
  const cart = loadCart();
  if (Array.isArray(cart.orderedItems)) {
    cart.orderedItems = cart.orderedItems.filter((item) => item.key !== key);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cart }));
  return cart;
}

export function clearCart() {
  const today = formatDate(new Date());
  const tomorrow = formatDate(new Date(Date.now() + 24 * 60 * 60 * 1000));
  const newCart = {
    orderedItems: [],
    days: 1,
    startingDate: today,
    endingDate: tomorrow,
  };
  localStorage.setItem("cart", JSON.stringify(newCart));
  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: newCart }));
  return newCart;
}

export function getCartTotalItems(cart) {
  const currentCart = cart || loadCart();
  if (!currentCart || !Array.isArray(currentCart.orderedItems)) return 0;
  return currentCart.orderedItems.reduce((acc, it) => acc + (it.quantity || 1), 0);
}

export function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

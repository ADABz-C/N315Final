const CART_KEY = "brewlyCart";

let products = [];

// ---------- Products ----------
export async function loadProducts() {
  if (products.length > 0) return products;
  const response = await fetch("data/products.json");
  products = await response.json();
  return products;
}

export const getProducts = () => products;

export const getProductById = (id) =>
  products.find((product) => product.id === Number(id));

// ---------- Cart (saved in localStorage) ----------
// The cart is stored as an array of { id, qty } objects.
export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export function addToCart(id) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === Number(id));
  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id: Number(id), qty: 1 });
  }
  saveCart(cart);
}

export function emptyCart() {
  saveCart([]);
}

export const getCartCount = () =>
  getCart().reduce((total, item) => total + item.qty, 0);

// Cart items joined with their product details
export function getCartItems() {
  return getCart()
    .map((item) => ({ ...getProductById(item.id), qty: item.qty }))
    .filter((item) => item.name);
}

export const getCartTotal = () =>
  getCartItems().reduce((total, item) => total + item.price * item.qty, 0);

export const formatPrice = (price) => `$${price.toFixed(2)}`;

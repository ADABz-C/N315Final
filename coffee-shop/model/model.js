const CART_KEY = "brewlyCart";

let products = [];

// Current search / filter / sort choices on the shop page
const shopState = { search: "", type: "All", price: "all", sort: "popular" };

// [min, max) price ranges for the price filter
const priceRanges = {
  all: [0, Infinity],
  under100: [0, 100],
  mid: [100, 200],
  over200: [200, Infinity],
};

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

export const getProductTypes = () => [
  ...new Set(products.map((product) => product.type)),
];

// ---------- Search / filter / sort ----------
export const getShopState = () => shopState;

export const setShopState = (changes) => Object.assign(shopState, changes);

export function getVisibleProducts() {
  const [min, max] = priceRanges[shopState.price] || priceRanges.all;
  const query = shopState.search.trim().toLowerCase();

  const list = products.filter((product) => {
    const matchesType =
      shopState.type === "All" || product.type === shopState.type;
    const matchesPrice = product.price >= min && product.price < max;
    const matchesSearch = `${product.name} ${product.description} ${product.type}`
      .toLowerCase()
      .includes(query);
    return matchesType && matchesPrice && matchesSearch;
  });

  if (shopState.sort === "priceLow") list.sort((a, b) => a.price - b.price);
  if (shopState.sort === "priceHigh") list.sort((a, b) => b.price - a.price);
  if (shopState.sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
}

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

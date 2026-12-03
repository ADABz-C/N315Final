import {
  loadProducts,
  addToCart,
  emptyCart,
  getCartCount,
  getShopState,
  setShopState,
} from "../model/model.js";
import { listenToAuth, getCurrentUser, signUp, logIn, logOut } from "../model/auth.js";
import { getBanner } from "../components/banner.js";
import { getNav } from "../components/nav.js";
import { getFooter } from "../components/footer.js";
import { getShopPage, getProductGrid } from "../pages/shop.js";
import { getCartPage } from "../pages/cart.js";
import { getLoginPage } from "../pages/login.js";
import { getSignupPage } from "../pages/signup.js";

// ---------- Routes (hash-based view injection) ----------
const routes = {
  shop: getShopPage,
  cart: getCartPage,
  login: getLoginPage,
  signup: getSignupPage,
};

let bannerClosed = false;

const getRouteName = () => {
  const route = window.location.hash.replace("#/", "").replace("#", "");
  return routes[route] ? route : "shop";
};

function renderLayout() {
  const banner = bannerClosed ? "" : getBanner();
  document.getElementById("header").innerHTML = banner + getNav(getCurrentUser());
  document.getElementById("footer").innerHTML = getFooter();
  initNavListeners();
}

function renderPage() {
  const routeName = getRouteName();
  document.getElementById("app").innerHTML = routes[routeName]();
  window.scrollTo(0, 0);

  if (routeName === "shop") initShopListeners();
  if (routeName === "cart") initCartListeners();
  if (routeName === "login") initLoginListeners();
  if (routeName === "signup") initSignupListeners();
}

// ---------- Listeners ----------
function updateCartCount() {
  document.getElementById("cartCount").textContent = getCartCount();
}

function updateProductGrid() {
  const grid = document.getElementById("productGrid");
  if (grid) grid.innerHTML = getProductGrid();
}

function initNavListeners() {
  const accountBtn = document.getElementById("accountBtn");
  const accountMenu = document.getElementById("accountMenu");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  const bannerClose = document.getElementById("bannerClose");
  if (bannerClose) {
    bannerClose.addEventListener("click", () => {
      bannerClosed = true;
      bannerClose.closest(".promo-banner").remove();
    });
  }

  accountBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    accountMenu.classList.toggle("account-menu--open");
  });

  accountMenu.addEventListener("click", () => {
    accountMenu.classList.remove("account-menu--open");
  });

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("nav__links--open");
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("nav__links--open");
  });

  document.getElementById("supportBtn").addEventListener("click", () => {
    document.querySelector(".footer").scrollIntoView({ behavior: "smooth" });
  });

  // Search: filters the product grid as you type
  searchInput.value = getShopState().search;
  searchInput.addEventListener("input", () => {
    setShopState({ search: searchInput.value });
    if (getRouteName() === "shop") {
      updateProductGrid();
    } else {
      window.location.hash = "#/shop";
    }
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (getRouteName() !== "shop") {
      window.location.hash = "#/shop";
    } else {
      document.getElementById("productGrid").scrollIntoView({ behavior: "smooth" });
    }
  });

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await logOut();
      window.location.hash = "#/shop";
    });
  }
}

function initShopListeners() {
  // Buy Now buttons (one listener on the grid, since the cards get re-drawn)
  document.getElementById("productGrid").addEventListener("click", (e) => {
    const button = e.target.closest(".buy-btn");
    if (!button) return;
    addToCart(button.dataset.id);
    updateCartCount();
    button.textContent = "Added!";
    setTimeout(() => (button.textContent = "Buy Now"), 800);
  });

  document.getElementById("typeFilter").addEventListener("change", (e) => {
    setShopState({ type: e.target.value });
    updateProductGrid();
  });

  document.getElementById("priceFilter").addEventListener("change", (e) => {
    setShopState({ price: e.target.value });
    updateProductGrid();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    setShopState({ sort: e.target.value });
    updateProductGrid();
  });
}

function initCartListeners() {
  const emptyBtn = document.getElementById("emptyCartBtn");
  if (emptyBtn) {
    emptyBtn.addEventListener("click", () => {
      emptyCart();
      updateCartCount();
      renderPage();
    });
  }
}

const showMessage = (text, isError) => {
  const message = document.getElementById("authMessage");
  message.textContent = text;
  message.className = `auth__message ${isError ? "auth__message--error" : "auth__message--success"}`;
};

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

function initLoginListeners() {
  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!isValidEmail(email)) return showMessage("Please enter a valid email.", true);
    if (password.length === 0) return showMessage("Please enter your password.", true);

    const result = await logIn(email, password);
    showMessage(result.message, !result.ok);
    if (result.ok) setTimeout(() => (window.location.hash = "#/shop"), 800);
  });
}

function initSignupListeners() {
  document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;

    if (!isValidEmail(email)) return showMessage("Please enter a valid email.", true);
    if (password.length < 6) return showMessage("Password must be at least 6 characters.", true);
    if (password !== confirm) return showMessage("Passwords do not match.", true);

    const result = await signUp(email, password);
    showMessage(result.message, !result.ok);
    if (result.ok) setTimeout(() => (window.location.hash = "#/shop"), 800);
  });
}

// ---------- Start the app ----------
async function initApp() {
  await loadProducts();
  renderLayout();
  renderPage();

  // Close the account menu when clicking elsewhere
  document.addEventListener("click", () => {
    const menu = document.getElementById("accountMenu");
    if (menu) menu.classList.remove("account-menu--open");
  });

  // View injection: swap pages without a full reload
  window.addEventListener("hashchange", renderPage);

  // Re-draw the nav whenever the login state changes
  listenToAuth(() => renderLayout());
}

initApp();

import { getCartCount } from "../model/model.js";

const accountMenu = (user) => {
  if (user) {
    return `
      <p class="account-menu__email">${user.email}</p>
      <button class="account-menu__item" id="logoutBtn">Logout</button>
    `;
  }
  return `
    <a class="account-menu__item" href="#/login">Login</a>
    <a class="account-menu__item" href="#/signup">Create Account</a>
  `;
};

export const getNav = (user) => `
  <nav class="nav">
    <button class="nav__toggle" id="navToggle" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
    <a class="nav__logo" href="#/shop">Brew<span>ly</span></a>
    <ul class="nav__links" id="navLinks">
      <li><a href="#/shop">Coffee Makers</a></li>
      <li><a href="#/shop">Pods</a></li>
      <li><a href="#/shop">Deals</a></li>
      <li><a href="#/shop">Support</a></li>
    </ul>
    <div class="nav__icons">
      <div class="account">
        <button class="nav__icon" id="accountBtn" aria-label="Account">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
          ${user ? '<span class="nav__dot"></span>' : ""}
        </button>
        <div class="account-menu" id="accountMenu">${accountMenu(user)}</div>
      </div>
      <a class="nav__icon" href="#/cart" aria-label="Shopping cart">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/></svg>
        <span class="nav__count" id="cartCount">${getCartCount()}</span>
      </a>
    </div>
  </nav>
`;

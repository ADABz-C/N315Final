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
    <div class="nav__top">
      <button class="nav__toggle" id="navToggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <a class="nav__logo" href="#/shop">BREWLY<small>coffee co.</small></a>

      <form class="nav__search" id="searchForm" role="search">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/></svg>
        <input type="search" id="searchInput" placeholder="Search" aria-label="Search coffee makers" autocomplete="off" />
      </form>

      <p class="nav__shipping">FREE SHIPPING $75+</p>

      <div class="nav__icons">
        <button class="nav__icon nav__icon--support" id="supportBtn" aria-label="Support">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/></svg>
          <span class="nav__label">Support</span>
        </button>
        <div class="account">
          <button class="nav__icon" id="accountBtn" aria-label="Account">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
            ${user ? '<span class="nav__dot"></span>' : ""}
            <span class="nav__label">Account</span>
          </button>
          <div class="account-menu" id="accountMenu">${accountMenu(user)}</div>
        </div>
        <a class="nav__icon" href="#/cart" aria-label="Shopping cart">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/></svg>
          <span class="nav__count" id="cartCount">${getCartCount()}</span>
          <span class="nav__label">Cart</span>
        </a>
      </div>
    </div>

    <ul class="nav__links" id="navLinks">
      <li><a href="#/shop">Coffee Makers</a></li>
      <li><a href="#/shop">Pods</a></li>
      <li><a href="#/shop">Ground Coffee</a></li>
      <li><a href="#/shop">Creamers</a></li>
      <li><a href="#/shop">Accessories</a></li>
      <li><a class="nav__deal" href="#/shop"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Deals</a></li>
      <li><a href="#/shop">Outlet</a></li>
      <li><a href="#/shop">Perks</a></li>
    </ul>
  </nav>
`;

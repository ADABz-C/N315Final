import { getCartItems, getCartTotal, formatPrice } from "../model/model.js";

const getCartItem = (item) => `
  <div class="cart-item">
    <img class="cart-item__img" src="${item.image}" alt="${item.name}" />
    <div class="cart-item__info">
      <h3 class="cart-item__name">${item.name}</h3>
      <p class="cart-item__price">${formatPrice(item.price)}</p>
    </div>
    <p class="cart-item__qty">Qty: ${item.qty}</p>
    <p class="cart-item__subtotal">${formatPrice(item.price * item.qty)}</p>
  </div>
`;

export const getCartPage = () => {
  const items = getCartItems();

  if (items.length === 0) {
    return `
      <section class="cart">
        <h1 class="section-title">Your Cart</h1>
        <div class="cart__empty">
          <p>Your cart is empty.</p>
          <a class="btn btn--primary" href="#/shop">Continue Shopping</a>
        </div>
      </section>
    `;
  }

  return `
    <section class="cart">
      <h1 class="section-title">Your Cart</h1>
      <div class="cart__items">
        ${items.map(getCartItem).join("")}
      </div>
      <div class="cart__summary">
        <p class="cart__total">Total: <strong>${formatPrice(getCartTotal())}</strong></p>
        <button class="btn btn--outline" id="emptyCartBtn">Empty Cart</button>
      </div>
    </section>
  `;
};

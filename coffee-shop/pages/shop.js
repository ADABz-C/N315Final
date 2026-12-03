import {
  getVisibleProducts,
  getProductTypes,
  getShopState,
  formatPrice,
} from "../model/model.js";
import { getDeals } from "../components/deals.js";

const getSwatches = (colors = []) => `
  <div class="product-card__swatches" aria-hidden="true">
    ${colors
      .map((color) => `<span class="product-card__swatch" style="background:${color}"></span>`)
      .join("")}
  </div>
`;

const getProductCard = (product) => `
  <article class="product-card">
    ${
      product.tag
        ? `<span class="product-card__tag product-card__tag--${product.tagStyle}">${product.tag}</span>`
        : ""
    }
    <img class="product-card__img" src="${product.image}" alt="${product.name}" loading="lazy" />
    ${getSwatches(product.colors)}
    <h3 class="product-card__name">${product.name}</h3>
    <p class="product-card__desc">${product.description}</p>
    <p class="product-card__price">
      ${product.oldPrice ? `<span class="product-card__old">${formatPrice(product.oldPrice)}</span>` : ""}
      <span>${formatPrice(product.price)}</span>
    </p>
    <button class="btn btn--primary buy-btn" data-id="${product.id}">Buy Now</button>
  </article>
`;

// Only the grid is re-drawn when search / filters / sort change
export const getProductGrid = () => {
  const list = getVisibleProducts();
  if (list.length === 0) {
    return `<p class="products__empty">No coffee makers match your search. Try clearing a filter.</p>`;
  }
  return list.map(getProductCard).join("");
};

const getOptions = (options, selected) =>
  options
    .map(
      ([value, label]) =>
        `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`
    )
    .join("");

const priceOptions = [
  ["all", "All Prices"],
  ["under100", "Under $100"],
  ["mid", "$100 - $200"],
  ["over200", "Over $200"],
];

const sortOptions = [
  ["popular", "Popularity"],
  ["priceLow", "Price: Low to High"],
  ["priceHigh", "Price: High to Low"],
  ["name", "Name: A to Z"],
];

export const getShopPage = () => {
  const state = getShopState();
  const typeOptions = [
    ["All", "All Brew Types"],
    ...getProductTypes().map((type) => [type, type]),
  ];

  return `
    ${getDeals()}
    <div class="shop">
      <section class="hero">
        <div class="hero__content">
          <span class="hero__tag">Cyber Week Savings</span>
          <h1 class="hero__title">Up to 50% off coffee makers</h1>
          <p class="hero__fine">Details apply. Ends 12/31.</p>
        </div>
        <img class="hero__img" src="images/hero.svg" alt="Coffee maker with a red mug and gift boxes" />
      </section>

      <div class="filters">
        <select class="filters__select" id="typeFilter" aria-label="Filter by brew type">
          ${getOptions(typeOptions, state.type)}
        </select>
        <select class="filters__select" id="priceFilter" aria-label="Filter by price">
          ${getOptions(priceOptions, state.price)}
        </select>
        <div class="filters__sort">
          <label for="sortSelect">Sort by</label>
          <select class="filters__select filters__select--sort" id="sortSelect">
            ${getOptions(sortOptions, state.sort)}
          </select>
        </div>
      </div>

      <section class="products" id="products">
        <div class="products__grid" id="productGrid">${getProductGrid()}</div>
      </section>
    </div>
  `;
};

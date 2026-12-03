import { getProducts, formatPrice } from "../model/model.js";

const getProductCard = (product) => `
  <article class="product-card">
    <img class="product-card__img" src="${product.image}" alt="${product.name}" loading="lazy" />
    <h3 class="product-card__name">${product.name}</h3>
    <p class="product-card__desc">${product.description}</p>
    <p class="product-card__price">${formatPrice(product.price)}</p>
    <button class="btn btn--primary buy-btn" data-id="${product.id}">Buy Now</button>
  </article>
`;

export const getShopPage = () => `
  <section class="hero">
    <div class="hero__content">
      <p class="hero__eyebrow">Coffee Makers 101</p>
      <h1 class="hero__title">Find the perfect brewer for your morning</h1>
      <p class="hero__text">
        From compact single serve machines to full-size carafe brewers,
        discover a coffee maker that fits your kitchen and your routine.
      </p>
      <a class="btn btn--light" href="#products">Shop Coffee Makers</a>
    </div>
    <img class="hero__img" src="images/hero.svg" alt="Brewly coffee maker with a fresh cup of coffee" />
  </section>

  <section class="perks">
    <div class="perks__item">Free shipping over $75</div>
    <div class="perks__item">30-day easy returns</div>
    <div class="perks__item">1-year limited warranty</div>
  </section>

  <section class="products" id="products">
    <h2 class="section-title">Shop All Coffee Makers</h2>
    <div class="products__grid">
      ${getProducts().map(getProductCard).join("")}
    </div>
  </section>
`;

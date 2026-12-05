const deals = [
  ["LIMITED TIME", "Mini Single Serve only $79.99", "Ends 12/31."],
  ["Up to 50% off Coffee Makers", "Use code: BREWDEAL", "Ends 12/31."],
  ["Free shipping on orders $75+", "No code needed", "Ends 12/31."],
  ["Extra 10% off your first order", "Use code: WELCOME10", "Ends 12/31."],
];

const getDeal = (lines) => `
  <div class="deals__item">
    <div class="deals__box">
      <p>${lines.join("<br />")}</p>
    </div>
    <a class="deals__details" href="#/shop">See Details</a>
  </div>
`;

export const getDeals = () => `
  <section class="deals">
    ${deals.map(getDeal).join("")}
  </section>
`;

export const getFooter = () => `
  <footer class="footer">
    <div class="footer__columns">
      <div class="footer__col">
        <h4>Shop</h4>
        <a href="#/shop">Coffee Makers</a>
        <a href="#/shop">Pods</a>
        <a href="#/shop">Accessories</a>
      </div>
      <div class="footer__col">
        <h4>Support</h4>
        <a href="#/shop">Help Center</a>
        <a href="#/shop">Descaling Guide</a>
        <a href="#/shop">Contact Us</a>
      </div>
      <div class="footer__col">
        <h4>Account</h4>
        <a href="#/login">Login</a>
        <a href="#/signup">Create Account</a>
        <a href="#/cart">My Cart</a>
      </div>
      <div class="footer__col footer__col--signup">
        <h4>Brewly Newsletter</h4>
        <p>Get brewing tips and deals in your inbox.</p>
        <div class="footer__form">
          <input type="email" placeholder="Email address" aria-label="Email address" />
          <button type="button">Join</button>
        </div>
      </div>
    </div>
    <p class="footer__legal">
      &copy; 2026 Brewly. Student project for N315. Not a real store.
    </p>
  </footer>
`;

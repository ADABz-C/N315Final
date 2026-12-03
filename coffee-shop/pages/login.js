export const getLoginPage = () => `
  <section class="auth">
    <form class="auth__form" id="loginForm" novalidate>
      <h1 class="auth__title">Login</h1>
      <label class="auth__label" for="loginEmail">Email</label>
      <input class="auth__input" type="email" id="loginEmail" autocomplete="email" />
      <label class="auth__label" for="loginPassword">Password</label>
      <input class="auth__input" type="password" id="loginPassword" autocomplete="current-password" />
      <p class="auth__message" id="authMessage" role="alert"></p>
      <button class="btn btn--primary auth__submit" type="submit">Login</button>
      <p class="auth__switch">New here? <a href="#/signup">Create Account</a></p>
    </form>
  </section>
`;

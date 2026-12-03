export const getSignupPage = () => `
  <section class="auth">
    <form class="auth__form" id="signupForm" novalidate>
      <h1 class="auth__title">Create Account</h1>
      <label class="auth__label" for="signupEmail">Email</label>
      <input class="auth__input" type="email" id="signupEmail" autocomplete="email" />
      <label class="auth__label" for="signupPassword">Password</label>
      <input class="auth__input" type="password" id="signupPassword" autocomplete="new-password" />
      <label class="auth__label" for="signupConfirm">Confirm Password</label>
      <input class="auth__input" type="password" id="signupConfirm" autocomplete="new-password" />
      <p class="auth__message" id="authMessage" role="alert"></p>
      <button class="btn btn--primary auth__submit" type="submit">Create Account</button>
      <p class="auth__switch">Already have an account? <a href="#/login">Login</a></p>
    </form>
  </section>
`;

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  firebaseConfig,
  isFirebaseConfigured,
} from "../app/firebaseConfig.js";

let auth = null;
let currentUser = null;

if (isFirebaseConfigured()) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
}

const friendlyError = (error) => {
  const messages = {
    "auth/email-already-in-use": "That email is already registered.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found with that email.",
    "auth/wrong-password": "Incorrect email or password.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/operation-not-allowed":
      "Email/Password sign-in is not enabled in Firebase yet.",
  };
  return messages[error.code] || "Something went wrong. Please try again.";
};

const notConfigured = () => ({
  ok: false,
  message:
    "Firebase is not configured yet. Add your config to app/firebaseConfig.js.",
});

export function listenToAuth(callback) {
  if (!auth) {
    callback(null);
    return;
  }
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    callback(user);
  });
}

export const getCurrentUser = () => currentUser;

export async function signUp(email, password) {
  if (!auth) return notConfigured();
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    return { ok: true, message: "Account created! You are now logged in." };
  } catch (error) {
    return { ok: false, message: friendlyError(error) };
  }
}

export async function logIn(email, password) {
  if (!auth) return notConfigured();
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { ok: true, message: "Welcome back! You are now logged in." };
  } catch (error) {
    return { ok: false, message: friendlyError(error) };
  }
}

export async function logOut() {
  if (!auth) return notConfigured();
  try {
    await signOut(auth);
    return { ok: true, message: "You have been logged out." };
  } catch (error) {
    return { ok: false, message: friendlyError(error) };
  }
}

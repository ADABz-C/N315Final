// ============================================================
// FIREBASE CONFIGURATION  <-- PASTE YOUR FIREBASE CONFIG HERE
// ------------------------------------------------------------
// Firebase Console > Project settings (gear icon) > General >
// "Your apps" > Web app > SDK setup and configuration > Config.
// Replace every "YOUR_..." placeholder below with your own values.
// ============================================================
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Returns true once the placeholders have been replaced.
export const isFirebaseConfigured = () =>
  !firebaseConfig.apiKey.startsWith("YOUR_");

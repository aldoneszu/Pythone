// ============================================
// FIREBASE CONFIGURATION
// Python Learning Platform
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  browserLocalPersistence,
  setPersistence
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  child,
  onValue,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// Firebase project config (public config is safe to expose)
const firebaseConfig = {
  apiKey: "AIzaSyDtyoR3uh3Cb9jPy2nAvw2_4Ine6KVeeaw",
  authDomain: "adminscriptstarko.firebaseapp.com",
  databaseURL: "https://adminscriptstarko-default-rtdb.firebaseio.com",
  projectId: "adminscriptstarko",
  storageBucket: "adminscriptstarko.appspot.com",
  appId: "1:310036534754:android:45427d91753bb43b4e15bb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

// Set persistence to LOCAL so user stays logged in after refresh
setPersistence(auth, browserLocalPersistence).catch(console.error);

// ── Exports ──
export {
  auth,
  db,
  ref,
  set,
  get,
  update,
  child,
  onValue,
  serverTimestamp,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};

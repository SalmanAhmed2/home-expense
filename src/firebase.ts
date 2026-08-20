import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database"; // Realtime DB

const firebaseConfig = {
  apiKey: "AIzaSyD2dfKFSOPezfBtowPZJhFw3qL2-A7BZAQ",
  authDomain: "expense-b2cd6.firebaseapp.com",
  projectId: "expense-b2cd6",
  storageBucket: "expense-b2cd6.firebasestorage.app",
  messagingSenderId: "401461838058",
  appId: "1:401461838058:web:7a90c448dfe2f7b6109793",
  measurementId: "G-Z54VCR9G62"
};

const app = initializeApp(firebaseConfig);

// Use one or both depending on your DB
export const database = getDatabase(app); // Realtime DB
export const auth = getAuth(app);



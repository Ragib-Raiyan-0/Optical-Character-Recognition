// src/firebase/firebase.config.js

// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1c85ibJW3K9fgkY2pfTItjAHxlyKglVs",
  authDomain: "ocr-auth-system.firebaseapp.com",
  projectId: "ocr-auth-system",
  storageBucket: "ocr-auth-system.firebasestorage.app",
  messagingSenderId: "63597716705",
  appId: "1:63597716705:web:b1d9e36b0a9f20f97a03a0",
  measurementId: "G-6FC7K9RD3G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication
const auth = getAuth(app);

export { app, analytics, auth };

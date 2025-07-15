// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDV3mJPk8NVvAXhXx1OgDpjGOzXsU7ykPY",
  authDomain: "ecommerce-62b72.firebaseapp.com",
  projectId: "ecommerce-62b72",
  storageBucket: "ecommerce-62b72.appspot.com",
  messagingSenderId: "627931671374",
  appId: "1:627931671374:web:b033f60089bbff48100c1f",
  measurementId: "G-JMYTY8ZLT6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// Firestore
export const db = getFirestore(app);

// Storage
export const storage = getStorage(app);

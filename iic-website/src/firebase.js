import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Analytics is optional — add later if needed

const firebaseConfig = {
  apiKey: "AIzaSyCrV9MCfwSVj6vPX89QJgEw27JvHJuH92w",
  authDomain: "iic-s-website.firebaseapp.com",
  projectId: "iic-s-website",
  storageBucket: "iic-s-website.firebasestorage.app",
  messagingSenderId: "920951683339",
  appId: "1:920951683339:web:8251da611456a568ff4a0e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

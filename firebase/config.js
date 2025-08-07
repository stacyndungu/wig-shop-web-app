import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBsPPk2v_50ySLQM36l7BliA3Rx9v9e9v8",
  authDomain: "wig-shop-67c98.firebaseapp.com",
  projectId: "wig-shop-67c98",
  storageBucket: "wig-shop-67c98.firebasestorage.app",
  messagingSenderId: "477405034494",
  appId: "1:477405034494:web:1839bb2503f9a1f57f72af"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

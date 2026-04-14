import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Suas credenciais do Firebase (já com os valores que você enviou)
const firebaseConfig = {
  apiKey: "AIzaSyAXkPk_IxzwTwUQflkdWcuhQeEAJaTZ7tU",
  authDomain: "base-saas-50923.firebaseapp.com",
  projectId: "base-saas-50923",
  storageBucket: "base-saas-50923.firebasestorage.app",
  messagingSenderId: "732773651147",
  appId: "1:732773651147:web:240513f9222c67361b414e",
  measurementId: "G-M2WH7ZMDYL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Exports necessários para o seu SaaS
export const auth = getAuth(app);
export const db = getFirestore(app);
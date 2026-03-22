import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBBFIE-ojJIQnPczQTc65A_C-3J5dpaqsU",
  authDomain: "chsh-food.firebaseapp.com",
  projectId: "chsh-food",
  storageBucket: "chsh-food.firebasestorage.app",
  messagingSenderId: "552172426620",
  appId: "1:552172426620:web:e6d75fe686f9ffd0d500f9",
  measurementId: "G-R37E72SM2S"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };

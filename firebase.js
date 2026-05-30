import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCE941b1F2Bp5mqK5JZDoghI44sHBSTT-o",
  authDomain: "contato-app-b9eeb.firebaseapp.com",
  projectId: "contato-app-b9eeb",
  storageBucket: "contato-app-b9eeb.firebasestorage.app",
  messagingSenderId: "602192416147",
  appId: "1:602192416147:web:af5456290a7a62bfe0ac66"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
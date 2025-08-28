// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAIANQ6yyURBXHhIgwGwU_EZhacfZIjQpY",
  authDomain: "dux-auth.firebaseapp.com",
  projectId: "dux-auth",
  storageBucket: "dux-auth.firebasestorage.app",
  messagingSenderId: "525901618267",
  appId: "1:525901618267:web:21233f60301bee43ecf37e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

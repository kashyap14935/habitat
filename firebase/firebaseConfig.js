// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_3p7n2c0aXaTa8ay5np47pPjceM-XO1I",
  authDomain: "habitat-b7344.firebaseapp.com",
  projectId: "habitat-b7344",
  storageBucket: "habitat-b7344.firebasestorage.app",
  messagingSenderId: "903100477341",
  appId: "1:903100477341:web:d7abce3eb3ca0c23aa4974",
  measurementId: "G-ZGFKQPE27K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
const analytics = getAnalytics(app);


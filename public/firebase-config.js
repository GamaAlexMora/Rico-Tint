// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB7b2vD9vMUo6MC8wYzhzs82ZwdfJMbjHk",
  authDomain: "rico-tint.firebaseapp.com",
  projectId: "rico-tint",
  storageBucket: "rico-tint.firebasestorage.app",
  messagingSenderId: "407524878194",
  appId: "1:407524878194:web:29e64c911f5780207adfeb",
  measurementId: "G-JTF863B88Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
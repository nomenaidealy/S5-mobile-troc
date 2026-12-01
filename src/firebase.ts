// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbpspccFYwG4fpqm7PHmSC1wvH-WPlQ2s",
  authDomain: "echange-troc.firebaseapp.com",
  projectId: "echange-troc",
  storageBucket: "echange-troc.firebasestorage.app",
  messagingSenderId: "286365095848",
  appId: "1:286365095848:web:6aec1a0209de628f11ef9d",
  measurementId: "G-CSWH9PM28N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
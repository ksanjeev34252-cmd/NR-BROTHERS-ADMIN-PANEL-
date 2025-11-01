// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBqg5TSZ_gmbgs_q3iq7PqZ91VYKWDCj3s",
  authDomain: "admin-panel-110d6.firebaseapp.com",
  databaseURL: "https://admin-panel-110d6-default-rtdb.firebaseio.com",
  projectId: "admin-panel-110d6",
  storageBucket: "admin-panel-110d6.firebasestorage.app",
  messagingSenderId: "227067903073",
  appId: "1:227067903073:web:aabe009d814db6e607fe20",
  measurementId: "G-TNPQLQENW8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
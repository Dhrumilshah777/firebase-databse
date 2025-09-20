// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWDH0Si8bax-QUkpW_Inm09eUA3jBvcno",
  authDomain: "inventory-83a70.firebaseapp.com",
  projectId: "inventory-83a70",
  storageBucket: "inventory-83a70.firebasestorage.app",
  messagingSenderId: "906559822020",
  appId: "1:906559822020:web:1331590e8afd18e3fcd191",
  measurementId: "G-LB2Y43Q97D"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const productsRef = ref(db, "products");
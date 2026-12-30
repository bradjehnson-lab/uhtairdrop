// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHZsGQ3J2mAvS4X3VF3p6pVWA8IFtLf4U",
  authDomain: "storeadmin-24cf9.firebaseapp.com",
  projectId: "storeadmin-24cf9",
  storageBucket: "storeadmin-24cf9.firebasestorage.app",
  messagingSenderId: "864945495695",
  appId: "1:864945495695:web:15b078a9360de3897a1afa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };

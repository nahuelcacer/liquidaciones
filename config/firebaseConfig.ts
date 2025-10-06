// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCT2xJhRID0g7cyN6Wxdt5oKHeV1eXUKEY",
    authDomain: "liquidaciones-2a208.firebaseapp.com",
    projectId: "liquidaciones-2a208",
    storageBucket: "liquidaciones-2a208.firebasestorage.app",
    messagingSenderId: "56892801313",
    appId: "1:56892801313:web:1367ebea18a5444f03be60"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
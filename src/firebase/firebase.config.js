// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZg9J10kbytGtpfcn_c-6lCF3KujWk8Xo",
  authDomain: "skill-efd01.firebaseapp.com",
  projectId: "skill-efd01",
  storageBucket: "skill-efd01.firebasestorage.app",
  messagingSenderId: "653220575943",
  appId: "1:653220575943:web:950c56de3929cb14b79ce2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app
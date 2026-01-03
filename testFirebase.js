import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC_gX0E7vV_wM-HTqzpr0uRQPzVd5hNJHc",
  authDomain: "haircurepro.firebaseapp.com",
  projectId: "haircurepro",
  storageBucket: "haircurepro.firebasestorage.app",
  messagingSenderId: "779811908258",
  appId: "1:779811908258:web:adf6feff15c3d07d8945fb",
  measurementId: "G-77QQVM9Y4R"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

console.log("Auth initialized:", auth);

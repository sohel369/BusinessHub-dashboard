import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNHKYbgeHsSx3fmLMNLquCD8TlZZfPzSE",
  authDomain: "car-rental-dubai-86748.firebaseapp.com",
  projectId: "car-rental-dubai-86748",
  storageBucket: "car-rental-dubai-86748.firebasestorage.app",
  messagingSenderId: "436752043263",
  appId: "1:436752043263:web:2776b12711b66681aad0ca",
  measurementId: "G-0MLN1RWTB0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);

export { auth, analytics };

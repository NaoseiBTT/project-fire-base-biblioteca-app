import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAo7dv_PRa8AMfoiVgxpmFAeyMZBjmJ7Os",
  authDomain: "biblioteca-app-617ee.firebaseapp.com",
  projectId: "biblioteca-app-617ee",
  storageBucket: "biblioteca-app-617ee.firebasestorage.app",
  messagingSenderId: "37607987686",
  appId: "1:37607987686:web:be68b9caa4d2e25cedde27",
  measurementId: "G-1988JGFXWR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
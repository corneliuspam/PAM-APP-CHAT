// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxqIlyMQ4HVMPOvk_8JIfWXNI2LqRYKKc",
  authDomain: "pam-app-e50bc.firebaseapp.com",
  projectId: "pam-app-e50bc",
  storageBucket: "pam-app-e50bc.firebasestorage.app",
  messagingSenderId: "162891280898",
  appId: "1:162891280898:web:46245fe80629f5a38e6d1b"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
// auth.js
import { auth } from "./firebase.js";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

// Helper function to trim inputs
const getInput = (id) => document.getElementById(id).value.trim();

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

signupBtn?.addEventListener("click", async () => {
  const email = getInput("email");
  const password = getInput("password");

  if(!email || !password){
    alert("Please fill in both email and password.");
    return;
  }

  if(!emailRegex.test(email)){
    alert("Please enter a valid email address.");
    return;
  }

  if(password.length < 6){
    alert("Password must be at least 6 characters.");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Account created successfully! You can now login.");
    document.getElementById("password").value = ""; // clear password field
  } catch (e) {
    alert("Signup failed: " + e.message);
  }
});

loginBtn?.addEventListener("click", async () => {
  const email = getInput("email");
  const password = getInput("password");

  if(!email || !password){
    alert("Please fill in both email and password.");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch(e) {
    alert("Login failed: " + e.message);
  }
});

// Keep user logged in
onAuthStateChanged(auth, user => {
  if(user){
    localStorage.setItem("pamUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  }
});
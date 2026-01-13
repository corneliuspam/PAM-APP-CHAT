// chat.js
import { auth, db } from "./firebase.js";
import {
  collection, addDoc, serverTimestamp, query, orderBy, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

let currentUser;

onAuthStateChanged(auth, user => {
  if(!user) window.location.href = "index.html";
  currentUser = user;
});

sendBtn.addEventListener("click", async () => {
  if(input.value.trim() === "") return;

  await addDoc(collection(db, "messages"), {
    text: input.value,
    uid: currentUser.uid,
    name: currentUser.displayName,
    photo: currentUser.photoURL,
    createdAt: serverTimestamp()
  });
  input.value = "";
});

const q = query(collection(db, "messages"), orderBy("createdAt"));
onSnapshot(q, snapshot => {
  messagesDiv.innerHTML = "";
  snapshot.forEach(doc => {
    const m = doc.data();
    const div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = `
      <img src="${m.photo}">
      <div>
        <b>${m.name}</b>
        <p>${m.text}</p>
      </div>
    `;
    messagesDiv.appendChild(div);
  });
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
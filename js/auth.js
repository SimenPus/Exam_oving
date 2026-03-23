import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword,
createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const email = document.getElementById("email");
const password = document.getElementById("password");

document.getElementById("loginBtn").onclick = () => {

signInWithEmailAndPassword(auth,email.value,password.value)
.then(()=>{
alert("Logget inn");
window.location="index.html";
})

.catch(err=>alert(err.message));

};

document.getElementById("registerBtn").onclick = () => {

createUserWithEmailAndPassword(auth,email.value,password.value)
.then(()=>{
alert("Bruker opprettet");
})

.catch(err=>alert(err.message));

};
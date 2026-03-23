import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDCla8pVQjgKgCbZQc50dj08qdrWk6rNLE",
  authDomain: "examen-ccaf1.firebaseapp.com",
  projectId: "examen-ccaf1",
  databaseURL: "https://examen-ccaf1-default-rtdb.firebaseio.com",
  storageBucket: "examen-ccaf1.firebasestorage.app",
  messagingSenderId: "452232239981",
  appId: "1:452232239981:web:0b53e1f0772a4836491864"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
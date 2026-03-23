// import { db, auth } from "./firebase.js";
// import { ref, push, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
// import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// const bookList = document.getElementById("bookList");

// async function loadBooks() {
//   const snapshot = await get(ref(db, "books"));
//   if (snapshot.exists()) {
//     snapshot.forEach(child => {
//       const book = child.val();
//       bookList.innerHTML += `
//         <div>
//           <h3>${book.title}</h3>
//           <p>${book.author}</p>
//           <p>${book.category}</p>
//           <a href="book.html?id=${child.key}">Se bok</a>
//         </div>
//       `;
//     });
//   }
// }

// if (bookList) loadBooks();

// const addBtn = document.getElementById("addBook");

// onAuthStateChanged(auth, (user) => {
//   if (addBtn) {
//     addBtn.onclick = async () => {
//       if (!user) {
//         alert("Du må være logget inn!");
//         return;
//       }

//       await push(ref(db, "books"), {
//         title: document.getElementById("title").value,
//         author: document.getElementById("author").value,
//         category: document.getElementById("category").value,
//         description: document.getElementById("description").value,
//         user: user.email
//       });

//       alert("Bok lagt til!");
//     };
//   }
// });

import { db, auth } from "./firebase.js";
import { ref, push, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const bookList = document.getElementById("bookList");

async function loadBooks() {

  const snapshot = await get(ref(db, "books"));

  if (snapshot.exists()) {

    snapshot.forEach(child => {

      const book = child.val();

      bookList.innerHTML += `
      <div class="book">
        <img src="${book.imageUrl}" width="120">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <p>${book.category}</p>
        <a href="book.html?id=${child.key}">Se bok</a>
      </div>
      `;

    });

  }

}

if (bookList) loadBooks();


const addBtn = document.getElementById("addBook");

onAuthStateChanged(auth, (user) => {

  if (addBtn) {

    addBtn.onclick = async () => {

      if (!user) {
        alert("Du må være logget inn!");
        return;
      }

      await push(ref(db, "books"), {

        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        imageUrl: document.getElementById("imageUrl").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        user: user.email

      });

      alert("Bok lagt til!");

    };

  }

});
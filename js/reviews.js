import { db, auth } from "./firebase.js";
import { ref, push, get, update } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const urlParams = new URLSearchParams(window.location.search);
const bookId = urlParams.get("id");

const reviewsDiv = document.getElementById("reviews");

async function loadReviews() {
  reviewsDiv.innerHTML = "";
  const snapshot = await get(ref(db, "reviews"));
  if (snapshot.exists()) {
    snapshot.forEach(child => {
      const r = child.val();
      if (r.bookId === bookId) {
        reviewsDiv.innerHTML += `
          <div>
            <p>${r.text}</p>
            <p>Rating: ${r.rating}</p>
            <button onclick="like('${child.key}')">👍 ${r.likes || 0}</button>
            <button onclick="dislike('${child.key}')">👎 ${r.dislikes || 0}</button>
            <button onclick="report('${child.key}')">Rapporter</button>
          </div>
        `;
      }
    });
  }
}

if (reviewsDiv) loadReviews();

const addReviewBtn = document.getElementById("addReview");

onAuthStateChanged(auth, (user) => {
  if (addReviewBtn) {
    addReviewBtn.onclick = async () => {
      if (!user) {
        alert("Du må være logget inn for å legge til en anmeldelse!");
        return;
      }

      await push(ref(db, "reviews"), {
        bookId: bookId,
        text: document.getElementById("reviewText").value,
        rating: document.getElementById("rating").value,
        likes: 0,
        dislikes: 0,
        user: user.email
      });

      alert("Anmeldelse lagt til!");
      loadReviews();
    };
  }
});

window.like = async (id) => {
  const reviewRef = ref(db, `reviews/${id}`);
  const snapshot = await get(reviewRef);
  const current = snapshot.val().likes || 0;
  await update(reviewRef, { likes: current + 1 });
  loadReviews();
};

window.dislike = async (id) => {
  const reviewRef = ref(db, `reviews/${id}`);
  const snapshot = await get(reviewRef);
  const current = snapshot.val().dislikes || 0;
  await update(reviewRef, { dislikes: current + 1 });
  loadReviews();
};

window.report = async (id) => {
  const reviewRef = ref(db, `reviews/${id}`);
  await update(reviewRef, { reported: true });
  alert("Anmeldelsen er rapportert!");
};
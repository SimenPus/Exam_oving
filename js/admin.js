import { db } from "./firebase.js";

import {
ref,
get,
remove
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const reportsDiv = document.getElementById("reports");

async function loadReports(){

const snapshot = await get(ref(db,"reports"));

reportsDiv.innerHTML = "";

if(snapshot.exists()){

snapshot.forEach(child=>{

const data = child.val();

reportsDiv.innerHTML += `

<div class="report">

<p><b>Kommentar:</b> ${data.comment}</p>
<p><b>Bruker:</b> ${data.user}</p>

<button onclick="deleteContent('${data.contentId}')">
Slett innhold
</button>

<button onclick="deleteUser('${data.user}')">
Fjern bruker
</button>

</div>

`;

});

}

}

loadReports();


// Slett anmeldelse
window.deleteContent = async function(id){

await remove(ref(db,"reviews/"+id));

alert("Innhold slettet");

location.reload();

}


// Fjern bruker (sletter alle anmeldelser fra brukeren)
window.deleteUser = async function(email){

if(!confirm("Er du sikker?")) return;

const snapshot = await get(ref(db,"reviews"));

snapshot.forEach(child=>{

const review = child.val();

if(review.user === email){
remove(ref(db,"reviews/"+child.key));
}

});

alert("Brukerens anmeldelser slettet");

location.reload();

}
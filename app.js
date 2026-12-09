/* MotionKit - JavaScript
   JS only switches the state (idle, loading, loaded, error).
   All the visuals are done by CSS reading the data-state attribute. */

const DELAY_MS = 2000;     // simulated loading time
const FAIL_CHANCE = 0.2;   // 20% chance of failure

// ----- Grab elements -----
const form = document.getElementById("search-form");
const input = document.getElementById("destination");
const searchBtn = document.getElementById("search-btn");
const btnLabel = document.getElementById("btn-label");
const retryBtn = document.getElementById("retry-btn");
const forceError = document.getElementById("force-error");
const results = document.getElementById("results");
const message = document.getElementById("message");
const liveStatus = document.getElementById("live-status");
const successText = document.getElementById("success-text");
const cardList = document.getElementById("card-list");
const motionNote = document.getElementById("motion-note");

// ----- Mock data -----
const stays = [
  { name: "Harbour Light Inn", type: "Sea-facing rooms", price: 3200, rating: 4.5 },
  { name: "The Banyan Retreat", type: "Garden villa", price: 4800, rating: 4.7 },
  { name: "Courtyard and Co.", type: "Boutique hotel", price: 2900, rating: 4.3 }
];

// ----- Mock API: returns a promise that resolves after 2 seconds -----
function fetchStays(destination) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = forceError.checked || Math.random() < FAIL_CHANCE;
      if (shouldFail) {
        reject(new Error("Network error"));
      } else {
        resolve(stays.map((s) => ({ ...s, place: destination })));
      }
    }, DELAY_MS);
  });
}

// ----- One function controls every state change -----
function setState(state, destination) {
  const isLoading = state === "loading";

  results.dataset.state = state;                       // CSS reads this
  results.setAttribute("aria-busy", String(isLoading)); // tells assistive tech we are loading

  searchBtn.disabled = isLoading;                      // stops repeated clicks
  btnLabel.textContent = isLoading ? "Searching..." : "Search stays";

  let text = "Search for a destination to see stays.";
  if (isLoading) text = "Loading results...";
  if (state === "loaded") text = "Showing stays in " + destination + ".";
  if (state === "error") text = "Something went wrong.";

  message.textContent = text;
  liveStatus.textContent = isLoading ? "Loading results" : text; // screen reader message
}

function renderCards(items) {
  cardList.textContent = "";                           // clear old cards
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<div class="card__image" aria-hidden="true"></div>' +
      '<div class="card__body"><h3></h3><p class="type"></p><p class="rating"></p><p class="price"></p></div>';
    card.querySelector("h3").textContent = item.name;
    card.querySelector(".type").textContent = item.type + " in " + item.place;
    card.querySelector(".rating").textContent = "Rated " + item.rating + " out of 5";
    card.querySelector(".price").textContent = "Rs. " + item.price.toLocaleString("en-IN") + " per night";
    cardList.appendChild(card);
  });
}

// ----- Main search flow -----
async function search() {
  if (results.dataset.state === "loading") return;     // ignore double clicks

  const destination = input.value.trim() || "your destination";
  setState("loading", destination);

  try {
    const data = await fetchStays(destination);
    renderCards(data);
    successText.textContent = data.length + " stays found in " + destination;
    setState("loaded", destination);
  } catch (err) {
    setState("error", destination);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  search();
});
retryBtn.addEventListener("click", search);

// ----- Show whether reduced motion is on (helps with Q12 testing) -----
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
function showMotionNote() {
  motionNote.textContent = motionQuery.matches
    ? "Reduced motion is ON: animations are replaced with static or fading indicators."
    : "Reduced motion is OFF: full animations are playing.";
}
showMotionNote();
motionQuery.addEventListener("change", showMotionNote);

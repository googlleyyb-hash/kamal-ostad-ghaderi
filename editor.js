const form = document.querySelector("#profile-form");
const savedProfile = JSON.parse(localStorage.getItem("bio-profile") || "{}");

for (const [key, value] of Object.entries(savedProfile)) {
  const field = form.elements.namedItem(key);
  if (field && typeof value === "string") {
    field.value = value;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = Object.fromEntries(new FormData(form));
  localStorage.setItem("bio-profile", JSON.stringify(profile));
  window.location.href = "index.html";
});

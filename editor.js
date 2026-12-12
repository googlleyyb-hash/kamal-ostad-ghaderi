const form = document.querySelector("#profile-form");
const defaultProfile = {
  name: "کمال استادقادری",
  title: "پژوهشگر و مدرس امنیت سایبری",
  city: "",
  email: "googlle.yyb@gmail.com",
  intro: "پژوهشگر و مدرس امنیت سایبری، با تمرکز بر هک اخلاقی، امنیت شبکه، تست نفوذ و تحلیل بدافزار.",
  about:
    "در کانال سایبر سکیوریتی کمال استادقادری، مفاهیم امنیت سایبری را به زبانی ساده، کاربردی و حرفه‌ای آموزش می‌دهم تا علاقه‌مندان بتوانند دانش خود را به‌روز نگه دارند. دربارهٔ تهدیدات سایبری، روش‌های دفاع از اطلاعات، ابزارهای امنیتی، تحلیل حملات و فناوری‌های تازهٔ این حوزه می‌نویسم و آموزش می‌دهم. اگر به امنیت سایبری علاقه‌مندید و می‌خواهید دانش‌تان را گسترش دهید، خوش آمدید.",
  aboutLede: "آموزش امنیت سایبری به زبانی ساده، کاربردی و حرفه‌ای.",
  youtube: "https://www.youtube.com/@Cybersecurity_ostadghaderi",
  aparat: "https://www.aparat.com/kamal_ostad_ghaderi",
  linkedin: "",
  instagram: "",
  github: "",
};
const savedProfile = {
  ...defaultProfile,
  ...JSON.parse(localStorage.getItem("bio-profile") || "{}"),
};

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

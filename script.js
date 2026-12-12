document.querySelector("#year").textContent = new Intl.NumberFormat("fa-IR").format(
  new Date().getFullYear()
);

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
const profile = { ...defaultProfile, ...JSON.parse(localStorage.getItem("bio-profile") || "{}") };
if (profile.name) {
  document.title = `صفحهٔ شخصی | ${profile.name}`;
}

const profileText = {
  name: profile.name,
  title: profile.title,
  city: profile.city,
  intro: profile.intro,
  about: profile.about,
  "about-lede": profile.aboutLede,
};

for (const [key, value] of Object.entries(profileText)) {
  if (value) {
    document.querySelectorAll(`[data-profile="${key}"]`).forEach((element) => {
      element.textContent = value;
    });
  }
}

if (profile.name) {
  document.querySelectorAll('[data-profile="initial"]').forEach((element) => {
    element.textContent = profile.name.trim().charAt(0);
  });
}

if (profile.email) {
  const emailLink = document.querySelector(".email-link");
  emailLink.href = `mailto:${profile.email}`;
  emailLink.querySelector(".email-text").textContent = profile.email;
}

for (const network of ["youtube", "aparat", "linkedin", "instagram", "github"]) {
  const link = document.querySelector(`[data-profile-link="${network}"]`);
  if (profile[network]) {
    link.href = profile[network];
  } else {
    link.hidden = true;
  }
}

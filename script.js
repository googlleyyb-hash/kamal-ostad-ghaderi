document.querySelector("#year").textContent = new Intl.NumberFormat("fa-IR").format(
  new Date().getFullYear()
);

const defaultProfile = {
  name: "کمال استاد قادری",
  title: "پژوهشگر و مدرس امنیت سایبری",
  city: "",
  email: "googlle.yyb@gmail.com",
  intro:
    "پژوهشگر و فعال حوزهٔ امنیت سایبری هستم و مفاهیم تخصصی را به زبانی ساده و کاربردی آموزش می‌دهم تا متخصصان و کاربران عادی بتوانند آگاهانه‌تر و امن‌تر در فضای مجازی فعالیت کنند.",
  about:
    "من کمال استاد قادری، پژوهشگر و فعال حوزهٔ امنیت سایبری هستم. در این صفحه و کانال، موضوعاتی مانند امنیت شبکه، هک قانونمند و تست نفوذ، تحلیل بدافزار و راه‌های محافظت از حساب‌های کاربری را به زبانی ساده، کاربردی و با تأکید بر استفادهٔ قانونی آموزش می‌دهم. همچنین در نگارش و بهبود مقاله‌های علمی مرتبط با امنیت سایبری در ویکی‌پدیا مشارکت دارم. هدفم کمک به علاقه‌مندان و کاربران عادی است تا دانش امنیتی خود را افزایش دهند و با اطمینان بیشتری از فضای مجازی استفاده کنند.",
  aboutLede: "یاد بگیر، محافظت کن و در فضای مجازی امن بمان.",
  youtube: "https://www.youtube.com/@Cybersecurity_ostadghaderi",
  aparat: "https://www.aparat.com/kamal_ostad_ghaderi",
  linkedin: "",
  instagram: "",
  github: "",
};
const profile = { ...defaultProfile, ...JSON.parse(localStorage.getItem("bio-profile") || "{}") };
if (profile.name) {
  document.title = `${profile.name} | آموزش امنیت سایبری`;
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

const form = document.querySelector("#profile-form");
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

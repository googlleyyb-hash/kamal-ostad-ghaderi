document.querySelector("#year").textContent = new Intl.NumberFormat("fa-IR").format(
  new Date().getFullYear()
);

const profile = JSON.parse(localStorage.getItem("bio-profile") || "{}");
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

const header = document.getElementById("siteHeader");
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const privacyOpen = document.getElementById("privacyOpen");
const privacyClose = document.getElementById("privacyClose");
const privacyModal = document.getElementById("privacyModal");
const revealItems = document.querySelectorAll(".reveal");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  if (currentScroll > lastScroll && currentScroll > 120) {
    header.classList.add("header-hidden");
    mobileMenu.classList.add("hidden");
    menuButton.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  } else {
    header.classList.remove("header-hidden");
  }
  lastScroll = Math.max(currentScroll, 0);
});

menuButton.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("hidden") === false;
  menuButton.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuButton.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => observer.observe(item));

const openPrivacy = () => {
  privacyModal.classList.remove("hidden");
  privacyModal.classList.add("grid");
  document.body.classList.add("modal-open");
  privacyClose.focus();
};

const closePrivacy = () => {
  privacyModal.classList.add("hidden");
  privacyModal.classList.remove("grid");
  document.body.classList.remove("modal-open");
  privacyOpen.focus();
};

privacyOpen.addEventListener("click", openPrivacy);
privacyClose.addEventListener("click", closePrivacy);

privacyModal.addEventListener("click", (event) => {
  if (event.target === privacyModal) {
    closePrivacy();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !privacyModal.classList.contains("hidden")) {
    closePrivacy();
  }
});

// CafeCraft Digital — update these settings before publishing.
const CONFIG = {
  // WhatsApp number with country code, digits only. Example: 919876543210
  whatsappNumber: "919270993586",
  // Your business email address:
  email: "cafecraftdigital@gmail.com"
};

// Lets CSS hide .reveal elements only when JavaScript is running.
document.documentElement.classList.add("js");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Make pricing buttons pre-select the relevant enquiry type.
document.querySelectorAll("[data-package]").forEach(button => {
  button.addEventListener("click", () => {
    const packageName = button.dataset.package;
    const select = document.getElementById("serviceSelect");
    if (packageName === "Starter") select.value = "Starter website";
    if (packageName === "Growth") select.value = "Growth website";
    if (packageName === "Signature+") select.value = "Signature+ website";
  });
});

// WhatsApp contact link.
const whatsappLink = document.getElementById("whatsappLink");
if (/^\d{10,15}$/.test(CONFIG.whatsappNumber)) {
  whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi CafeCraft Digital! I'd like to enquire about a website for my café/restaurant."
  )}`;
} else {
  whatsappLink.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Website enquiry")}`;
  whatsappLink.title = "Set your WhatsApp number in script.js to enable WhatsApp chat";
}

document.getElementById("emailLink").href = `mailto:${CONFIG.email}`;
document.getElementById("emailLink").textContent = CONFIG.email;
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as visitors scroll.
const revealTargets = document.querySelectorAll(
  ".hero-content, .intro-grid, .service-card, .work-card, .process-grid > div, .price-card, .contact-copy, .contact-form"
);
revealTargets.forEach(item => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(item => observer.observe(item));
} else {
  revealTargets.forEach(item => item.classList.add("visible"));
}

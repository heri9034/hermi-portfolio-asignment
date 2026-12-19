const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

// Theme preference is saved locally in this browser.
const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("hermi-theme");
if (savedTheme === "light") document.body.classList.add("theme-light");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("theme-light");
  const theme = document.body.classList.contains("theme-light") ? "light" : "dark";
  localStorage.setItem("hermi-theme", theme);
  themeButton.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
});

// Project filtering interaction.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("is-hidden", selected !== "all" && card.dataset.category !== selected);
    });
  });
});

// Client-side validation only. This form does not send or store messages.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Please complete all fields using valid information.";
    return;
  }
  formStatus.textContent = "Your details are valid. This demo form is not connected to an email service yet.";
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();

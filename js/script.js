
/* ==================================
   DARK / LIGHT MODE
================================== */

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton(theme) {
  if (!themeButton) return;

  if (theme === "dark") {
    themeButton.textContent = "☀️ Light Mode";
    themeButton.setAttribute("aria-label", "Switch to light mode");
  } else {
    themeButton.textContent = "🌙 Dark Mode";
    themeButton.setAttribute("aria-label", "Switch to dark mode");
  }
}

updateThemeButton(savedTheme);

if (themeButton) {
  themeButton.addEventListener("click", function () {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeButton(newTheme);
  });
}

/* ==================================
   CONTACT FORM
================================== */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      formStatus.textContent = "Please complete all required fields.";
      return;
    }

    formStatus.textContent =
      "Thank you! Your form has been completed successfully.";

    contactForm.reset();
  });
}

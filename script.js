
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const target = link.dataset.page;

    navLinks.forEach(item => item.classList.remove("active"));
    pages.forEach(page => page.classList.remove("active"));

    link.classList.add("active");
    document.getElementById(target).classList.add("active");

    pageTitle.textContent =
      target.charAt(0).toUpperCase() + target.slice(1);
  });
});

// Frontend demonstration only — not real screen protection.
let isActive = false;

const toggleButton = document.getElementById("toggle-protection");
const statusTitle = document.getElementById("status-title");
const statusDescription = document.getElementById("status-description");
const statusDot = document.getElementById("status-dot");

function toggleProtection() {
  isActive = !isActive;

  toggleButton.textContent = isActive
    ? "Stop preview"
    : "Start protection";

  statusTitle.textContent = isActive
    ? "Preview session active"
    : "Protection inactive";

  statusDescription.textContent = isActive
    ? "Demo mode is running. No real screen is being filtered."
    : "Start a preview session to test the interface.";

  statusDot.style.background = isActive ? "#39d5a0" : "#78879a";
}

toggleButton.addEventListener("click", toggleProtection);

// Shortcut works only while this browser page is open and focused.
document.addEventListener("keydown", event => {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "s") {
    event.preventDefault();
    toggleProtection();
  }
});


const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

function openPage(target) {
  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === target);
  });

  pages.forEach(page => {
    page.classList.toggle("active", page.id === target);
  });

  pageTitle.textContent =
    target.charAt(0).toUpperCase() + target.slice(1);
}

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openPage(link.dataset.page);
  });
});

// FRONTEND PREVIEW ONLY
// Actual protected screen capture will be implemented in the Windows engine.

let sharing = false;
let sharingMode = "";

const sharingStatus = document.getElementById("sharing-status");
const sharingBadge = document.getElementById("sharing-badge");
const sharingDescription = document.getElementById("sharing-description");
const stopButton = document.getElementById("stop-sharing");

const overviewStatus = document.getElementById("overview-status");
const overviewDescription = document.getElementById("overview-description");
const overviewToggle = document.getElementById("overview-toggle");

function startSharing(mode) {
  sharing = true;
  sharingMode = mode;

  sharingStatus.textContent = "Sharing workflow selected";
  sharingBadge.textContent = "PREVIEW MODE";

  sharingDescription.textContent =
    mode === "choose"
      ? "Screen selection workflow selected. Actual capture will be connected to the Windows engine."
      : "Quick share selected. Actual primary-display capture will be connected to the Windows engine.";

  stopButton.disabled = false;

  overviewStatus.textContent = "Sharing workflow selected";
  overviewDescription.textContent = "Frontend preview only — no screen is being transmitted.";
  overviewToggle.textContent = "Open sharing";

  openPage("sharing");
}

function stopSharing() {
  sharing = false;
  sharingMode = "";

  sharingStatus.textContent = "Not sharing";
  sharingBadge.textContent = "INACTIVE";
  sharingDescription.textContent = "Choose a sharing mode to begin.";

  stopButton.disabled = true;

  overviewStatus.textContent = "Not sharing";
  overviewDescription.textContent = "Your screen is not currently being shared.";
}

document.getElementById("choose-screen").addEventListener("click", () => {
  startSharing("choose");
});

document.getElementById("quick-share").addEventListener("click", () => {
  startSharing("quick");
});

stopButton.addEventListener("click", stopSharing);

document.getElementById("overview-share").addEventListener("click", () => {
  openPage("sharing");
});

overviewToggle.addEventListener("click", () => {
  openPage("sharing");
});

// Browser-tab shortcut demonstration.
// A true system-wide shortcut requires the Windows desktop application.
document.addEventListener("keydown", event => {
  if (
    event.ctrlKey &&
    event.shiftKey &&
    event.key.toLowerCase() === "s"
  ) {
    event.preventDefault();
    openPage("sharing");
  }
});

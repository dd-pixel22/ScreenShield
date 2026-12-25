
/* ==========================================
   SCREENSHIELD
   Frontend Controller - Version 0.3
   ========================================== */

// PAGE NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

function openPage(target) {
  const targetPage = document.getElementById(target);

  if (!targetPage) return;

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === target
    );
  });

  pages.forEach(page => {
    page.classList.toggle(
      "active",
      page.id === target
    );
  });

  pageTitle.textContent =
    target.charAt(0).toUpperCase() + target.slice(1);

  window.location.hash = target;
}

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openPage(link.dataset.page);
  });
});


// SHARING SESSION STATE

let sharing = false;
let sharingMode = null;

const sharingStatus =
  document.getElementById("sharing-status");

const sharingBadge =
  document.getElementById("sharing-badge");

const sharingDescription =
  document.getElementById("sharing-description");

const stopButton =
  document.getElementById("stop-sharing");

const overviewStatus =
  document.getElementById("overview-status");

const overviewDescription =
  document.getElementById("overview-description");


// UPDATE INTERFACE

function updateSharingInterface() {

  if (sharing) {

    sharingStatus.textContent = "Sharing workflow selected";

    sharingBadge.textContent = "PREVIEW ONLY";

    sharingDescription.textContent =
      "Sharing mode selected. Real screen capture is not connected yet.";

    overviewStatus.textContent = "Preview mode selected";

    overviewDescription.textContent =
      "No screen is currently being captured or transmitted.";

    stopButton.disabled = false;

  } else {

    sharingStatus.textContent = "Not sharing";

    sharingBadge.textContent = "INACTIVE";

    sharingDescription.textContent =
      "Choose a sharing mode to begin.";

    overviewStatus.textContent = "Not sharing";

    overviewDescription.textContent =
      "Your screen is not currently being shared.";

    stopButton.disabled = true;
  }
}


// SELECT SCREEN MODE

function chooseScreen() {

  sharing = true;
  sharingMode = "choose";

  updateSharingInterface();

  openPage("sharing");

  console.log(
    "Screen selection workflow selected. Windows capture engine is not connected."
  );
}


// QUICK SHARE MODE

function quickShare() {

  sharing = true;
  sharingMode = "quick";

  updateSharingInterface();

  openPage("sharing");

  console.log(
    "Quick share workflow selected. Windows capture engine is not connected."
  );
}


// STOP SHARING

function stopSharing() {

  sharing = false;
  sharingMode = null;

  updateSharingInterface();

  console.log("Sharing preview stopped.");
}


// BUTTON CONNECTIONS

document
  .getElementById("choose-screen")
  .addEventListener("click", chooseScreen);

document
  .getElementById("quick-share")
  .addEventListener("click", quickShare);

stopButton.addEventListener(
  "click",
  stopSharing
);


// OVERVIEW BUTTONS

document
  .getElementById("overview-share")
  .addEventListener("click", () => {
    openPage("sharing");
  });

document
  .getElementById("overview-toggle")
  .addEventListener("click", () => {
    openPage("sharing");
  });


// KEYBOARD SHORTCUT

// Website version:
// Ctrl + Shift + S opens the Screen Sharing page.
//
// Desktop version:
// A global Windows shortcut will be implemented
// separately using C# and Windows APIs.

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


// INITIALISE APPLICATION

updateSharingInterface();

const initialPage =
  window.location.hash.replace("#", "");

if (initialPage && document.getElementById(initialPage)) {
  openPage(initialPage);
} else {
  openPage("overview");
}

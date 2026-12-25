
/* ==========================================
   SCREENSHIELD
   Frontend Controller - Version 0.4
   ========================================== */


// 1. PAGE NAVIGATION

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

  if (pageTitle) {
    pageTitle.textContent =
      target.charAt(0).toUpperCase() + target.slice(1);
  }

  window.location.hash = target;
}


// Sidebar navigation

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openPage(link.dataset.page);
  });
});


// 2. SHARING SESSION ELEMENTS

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

const overviewShare =
  document.getElementById("overview-share");

const overviewToggle =
  document.getElementById("overview-toggle");


// 3. UPDATE STATUS

function updateSharingInterface() {

  if (sharing) {

    if (sharingStatus) {
      sharingStatus.textContent = "Preview mode";
    }

    if (sharingBadge) {
      sharingBadge.textContent = "PREVIEW ONLY";
    }

    if (sharingDescription) {
      sharingDescription.textContent =
        sharingMode === "choose"
          ? "Choose Screen mode selected. Actual Windows screen capture is not connected yet."
          : "Quick Share mode selected. Actual Windows screen capture is not connected yet.";
    }

    if (overviewStatus) {
      overviewStatus.textContent = "Preview mode";
    }

    if (overviewDescription) {
      overviewDescription.textContent =
        "No screen is currently being captured or transmitted.";
    }

    if (stopButton) {
      stopButton.disabled = false;
    }

  } else {

    if (sharingStatus) {
      sharingStatus.textContent = "Not sharing";
    }

    if (sharingBadge) {
      sharingBadge.textContent = "INACTIVE";
    }

    if (sharingDescription) {
      sharingDescription.textContent =
        "Choose a sharing mode to begin.";
    }

    if (overviewStatus) {
      overviewStatus.textContent = "Not sharing";
    }

    if (overviewDescription) {
      overviewDescription.textContent =
        "Your screen is not currently being shared.";
    }

    if (stopButton) {
      stopButton.disabled = true;
    }
  }
}


// 4. CHOOSE SCREEN

function chooseScreen() {

  sharing = true;
  sharingMode = "choose";

  updateSharingInterface();

  openPage("sharing");

  console.log("Choose Screen preview selected.");
}


// 5. QUICK SHARE

function quickShare() {

  sharing = true;
  sharingMode = "quick";

  updateSharingInterface();

  openPage("sharing");

  console.log("Quick Share preview selected.");
}


// 6. STOP SHARING

function stopSharing() {

  sharing = false;
  sharingMode = null;

  updateSharingInterface();

  console.log("Preview stopped.");
}


// 7. CONNECT BUTTONS

const chooseButton =
  document.getElementById("choose-screen");

const quickButton =
  document.getElementById("quick-share");

if (chooseButton) {
  chooseButton.addEventListener("click", chooseScreen);
}

if (quickButton) {
  quickButton.addEventListener("click", quickShare);
}

if (stopButton) {
  stopButton.addEventListener("click", stopSharing);
}


// 8. OVERVIEW BUTTONS

if (overviewShare) {
  overviewShare.addEventListener("click", () => {
    openPage("sharing");
  });
}

if (overviewToggle) {
  overviewToggle.addEventListener("click", () => {
    openPage("sharing");
  });
}


// 9. SCREENSHIELD KEYBOARD SHORTCUT

/*
   WEBSITE SHORTCUT:
   ALT + SHIFT + S

   This opens the Screen Sharing page
   while the website is focused.

   CTRL + SHIFT + S is reserved by
   Microsoft Edge for Web Capture.

   WINDOWS DESKTOP VERSION:
   A separate system-wide shortcut will
   be implemented using C#.
*/

document.addEventListener("keydown", event => {

  const isScreenShieldShortcut =
    event.altKey &&
    event.shiftKey &&
    event.key.toLowerCase() === "s";

  if (isScreenShieldShortcut) {

    event.preventDefault();
    event.stopPropagation();

    openPage("sharing");
  }

});


// 10. INITIALISE APPLICATION

updateSharingInterface();

const initialPage =
  window.location.hash.replace("#", "");

if (
  initialPage &&
  document.getElementById(initialPage)
) {
  openPage(initialPage);
} else {
  openPage("overview");
}

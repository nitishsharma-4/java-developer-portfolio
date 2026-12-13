"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-menu");
const navLinks = navigation ? navigation.querySelectorAll("a") : [];

function setMenuOpen(isOpen) {
  if (!menuToggle || !navigation) return;
  const isHidden = window.innerWidth <= 680 && !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navigation.classList.toggle("is-open", isOpen);
  navigation.inert = isHidden;
  navigation.setAttribute("aria-hidden", String(isHidden));
  document.body.classList.toggle("menu-open", isOpen);
}

if (menuToggle && navigation) {
  setMenuOpen(false);

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    const shouldRemainOpen = window.innerWidth <= 680 && menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(shouldRemainOpen);
  });
}

const copyrightYear = document.querySelector("#copyright-year");
if (copyrightYear) {
  copyrightYear.textContent = String(new Date().getFullYear());
}

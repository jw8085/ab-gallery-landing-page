const mobileMenu = document.querySelector("details.mobile-menu");

if (mobileMenu) {
  mobileMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.open = false;
    });
  });
}

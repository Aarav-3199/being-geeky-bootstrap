// Bootstrap handles the responsive hamburger menu through its Collapse component.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile menu after a navigation link is selected.
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (window.getComputedStyle(document.querySelector(".navbar-toggler")).display !== "none" &&
        menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

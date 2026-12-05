/* ============================================
   DIIM Digital Twin Technologies
   Main JavaScript
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {
  // --------------------------------------------
  // Scroll Animations (Intersection Observer)
  // --------------------------------------------
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const animatedElements = document.querySelectorAll(".fade-in, .project-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, observerOptions);
    animatedElements.forEach((el) => observer.observe(el));
  } else {
    animatedElements.forEach((el) => el.classList.add("visible"));
  }

  // --------------------------------------------
  // Navbar Scroll Effect
  // --------------------------------------------
  const nav = document.querySelector(".nav");

  if (nav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        nav.classList.add("nav--scrolled");
      } else {
        nav.classList.remove("nav--scrolled");
      }
    });
  }

  // --------------------------------------------
  // Smooth Scroll for Anchor Links
  // --------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      // Skip if it's just "#"
      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Enhance the mobile navigation while keeping links available without JavaScript.
  const menuToggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".nav__links");
  if (nav && menuToggle && menu) {
    nav.classList.add("nav--enhanced");
    const closeMenu = () => {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    };
    menuToggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 768) closeMenu(); });
  }
});

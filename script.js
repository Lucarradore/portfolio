document.addEventListener("DOMContentLoaded", () => {
  new Swiper(".container.swiper", {
    slidesPerView: 1,   // UNA card completa
    loop: true,         // infinito
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  /* ===== MENU ===== */
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const navLinkA = document.querySelectorAll(".nav-links a");

  menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinkA.forEach(link => {
    link.addEventListener("click", () => {
      navLinkA.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      navLinks.classList.remove("active");
    });
  });

  /* ===== FORM ===== */
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Form submitted successfully!");
    });
  }
});

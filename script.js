// ========================================
// CHEZ DENIS — Scripts d'animation
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // --- Animation d'apparition au scroll (fade-in-up) ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Appliquer l'animation aux sections et cartes
    const animatedElements = document.querySelectorAll(
        '.intro, .featured-card, .plat, .contact-item, .map'
    );

    animatedElements.forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        fadeObserver.observe(el);
    });

    // --- Header compact au scroll ---
    const header = document.querySelector("header");
    if (header) {
        let lastScroll = 0;
        window.addEventListener("scroll", () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 80) {
                header.style.padding = "10px 40px";
                header.style.boxShadow = "0 4px 25px rgba(74, 44, 20, 0.4)";
            } else {
                header.style.padding = "15px 40px";
                header.style.boxShadow = "0 4px 20px rgba(74, 44, 20, 0.3)";
            }
            lastScroll = currentScroll;
        });
    }

    // --- Smooth scroll pour les ancres ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");
    const dropdowns = document.querySelectorAll(".dropdown");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            nav.classList.toggle("active");
            menuToggle.querySelector("i").classList.toggle("fa-bars");
            menuToggle.querySelector("i").classList.toggle("fa-times");
        });

        // Fermer le menu si on clique ailleurs
        document.addEventListener("click", (e) => {
            if (nav.classList.contains("active") && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove("active");
                menuToggle.querySelector("i").classList.add("fa-bars");
                menuToggle.querySelector("i").classList.remove("fa-times");
            }
        });

        // Gestion des dropdowns en mobile
        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector(".dropdown-toggle");
            if (toggle) {
                toggle.addEventListener("click", (e) => {
                    if (window.innerWidth <= 850) {
                        e.preventDefault();
                        e.stopPropagation();
                        dropdown.classList.toggle("active");
                    }
                });
            }
        });
    }
});

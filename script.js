
// ===========================
// TYPING ANIMATION
// ===========================

const typingElement = document.getElementById("typing");

const roles = [
    "Computer Science Student",
    "AI & Data Science Enthusiast",
    "Python Developer",
    "Software Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }
    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// ===========================
// SCROLL REVEAL ANIMATION
// ===========================

const animatedElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .hero-card, .cert-card, .education-card, .about-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    animatedElements.forEach((element) => {
        element.classList.add("show");
    });
}


// ===========================
// ACTIVE NAVIGATION
// ===========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        const navMenu = document.getElementById("nav-links");
        const menuToggle = document.getElementById("menu-toggle");

        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ===========================
// MOBILE MENU
// ===========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-links");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


// ===========================
// DYNAMIC FOOTER YEAR
// ===========================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

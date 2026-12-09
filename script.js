
// Smooth reveal animation when sections enter the screen

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

// Select sections and project cards
const animatedElements = document.querySelectorAll(
    ".section, .project, .skill, .hero-card"
);

animatedElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Mobile navigation link behavior
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

// Footer year updates automatically
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Beauty Dixit | Built with curiosity.`;
}

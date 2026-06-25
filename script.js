// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");
    });
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Active navbar highlight while scrolling
const sections = document.querySelectorAll("section");

function highlightActiveSection() {
    let currentSectionId = "home";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 110;

        if (window.scrollY >= sectionTop) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
    });
}

window.addEventListener("scroll", highlightActiveSection);

// Fade-in animations using Intersection Observer
const fadeElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.2,
    }
);

fadeElements.forEach((element) => fadeObserver.observe(element));

// Simple typing effect for the tagline
const tagline = "B.Tech CSE (AI & ML) Student";
const typingText = document.getElementById("typing-text");
let charIndex = 0;

function typeTagline() {
    if (charIndex < tagline.length) {
        typingText.textContent += tagline.charAt(charIndex);
        charIndex += 1;
        setTimeout(typeTagline, 80);
    }
}

window.addEventListener("load", typeTagline);

// Scroll-to-top button
const scrollTopButton = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    scrollTopButton.classList.toggle("show", window.scrollY > 450);
});

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

highlightActiveSection();

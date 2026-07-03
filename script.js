/* ======================================================
   HELLO, STRANGER
   Version 1.0
   Developer: Mark Musau
====================================================== */

/* ===========================
   Typing Animation
=========================== */

const typingElement = document.getElementById("typing");

const words = [
    "Data Science Student",
    "Teacher",
    "Web Developer",
    "Future AI Engineer",
    "Leader",
    "Lifelong Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent = currentWord.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    const speed = deleting ? 60 : 120;

    setTimeout(typeEffect, speed);

}

typeEffect();

/* ===========================
   Scroll Reveal
=========================== */

const revealElements = document.querySelectorAll(
    ".section, .stat-box, .value-card, .project-card, .gallery-item, .contact-card"
);

revealElements.forEach(item => {

    item.classList.add("reveal");

});

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ===========================
   Back To Top Button
=========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===========================
   Active Navigation
=========================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ===========================
   Navbar Shadow
=========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        header.style.boxShadow = "none";

    }

});

/* ===========================
   Image Hover Effect
=========================== */

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.filter = "brightness(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.filter = "brightness(1)";

    });

});

/* ===========================
   Button Ripple Effect
=========================== */

const buttons = document.querySelectorAll(".btn, .btn-outline");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ===========================
   Console Greeting
=========================== */

console.log("👋 Hello, Stranger.");
console.log("Built with ❤️ by Mark Musau");
console.log("Welcome to Version 1.0");

/* ===========================
   End of script.js
=========================== */
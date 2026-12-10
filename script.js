
// ==========================================
// SYIBOLL WEB STUDIO
// PREMIUM WEBSITE JAVASCRIPT
// Build. Create. Innovate.
// ==========================================


// 1. MENGAMBIL ELEMEN HTML
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");
const scrollProgress = document.getElementById("scrollProgress");
const currentYear = document.getElementById("currentYear");


// 2. MENU NAVIGASI MOBILE
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Menutup menu setelah link diklik
    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 3. EFEK NAVBAR DAN SCROLL PROGRESS
function updateScrollEffects() {
    const scrollPosition = window.scrollY;

    // Efek navbar
    if (header) {
        header.classList.toggle("scrolled", scrollPosition > 30);
    }

    // Progress bar
    if (scrollProgress) {
        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollPosition / documentHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;
    }
}

window.addEventListener("scroll", updateScrollEffects);
updateScrollEffects();


// 4. ANIMASI SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
} else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}


// 5. TAHUN OTOMATIS DI FOOTER
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 6. PESAN KONSOL
console.log(
    "%cSYIBOLL WEB STUDIO",
    "color: #EAB308; font-size: 22px; font-weight: bold;"
);

console.log(
    "%cBuild. Create. Innovate.",
    "color: #1E3A8A; font-size: 14px;"
);

console.log("Website JavaScript berhasil dijalankan.");


/* ==========================================
   SYIBOLL WEB STUDIO
   JAVASCRIPT WEBSITE
   Bangun. Ciptakan. Berinovasi.
========================================== */


/* 1. MENGAMBIL ELEMEN HTML */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");
const scrollProgress = document.getElementById("scrollProgress");
const currentYear = document.getElementById("currentYear");


/* 2. MENU NAVIGASI HP */
if (menuToggle && navLinks) {

    // Membuka dan menutup menu
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Menutup menu setelah tautan dipilih
    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Menutup menu menggunakan tombol Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Menutup menu jika pengguna menekan area di luar navigasi
    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}


/* 3. EFEK NAVBAR DAN INDIKATOR GULIR */
function updateScrollEffects() {

    const scrollPosition = window.scrollY;

    // Mengubah tampilan navbar ketika halaman digulir
    if (header) {
        header.classList.toggle(
            "scrolled",
            scrollPosition > 30
        );
    }

    // Menghitung posisi indikator gulir
    if (scrollProgress) {

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollPosition / documentHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;
    }
}

window.addEventListener("scroll", updateScrollEffects, {
    passive: true
});

updateScrollEffects();


/* 4. ANIMASI KEMUNCULAN SAAT DIGULIR */
const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Jika pengguna memilih mengurangi animasi
if (prefersReducedMotion) {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}

// Jika browser mendukung IntersectionObserver
else if ("IntersectionObserver" in window) {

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

}

// Cadangan untuk browser lama
else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* 5. TAHUN OTOMATIS DI BAGIAN BAWAH */
if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* 6. TAUTAN WHATSAPP */
const whatsappLink = document.getElementById("whatsappLink");

if (whatsappLink) {

    whatsappLink.setAttribute("target", "_blank");
    whatsappLink.setAttribute("rel", "noopener noreferrer");

}


/* 7. PESAN KONSOL */
console.log(
    "%cSYIBOLL WEB STUDIO",
    "color: #EAB308; font-size: 22px; font-weight: bold;"
);

console.log(
    "%cBangun. Ciptakan. Berinovasi.",
    "color: #2563EB; font-size: 14px; font-weight: bold;"
);

console.log(
    "%cWebsite berhasil dijalankan!",
    "color: #16A34A; font-size: 12px; font-weight: bold;"
);

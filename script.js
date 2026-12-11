
"use strict";

/**
 * =========================================================
 * SYIBOLL WEB STUDIO
 * Responsive Frontend Interaction System
 * =========================================================
 */

const SYIBOLL = (() => {

    const CONFIG = {
        mobileBreakpoint: 850,
        headerThreshold: 35,
        revealThreshold: 0.12
    };

    const SELECTORS = {
        header: "#header",
        menuToggle: "#menuToggle",
        navLinks: "#navLinks",
        navItems: ".nav-link",
        progress: "#scrollProgress",
        reveal: ".reveal",
        sections: "main section[id]",
        faq: ".faq-item",
        year: "#currentYear"
    };

    const state = {
        menuOpen: false,
        lastActiveSection: null,
        scrollFrame: null,
        observers: []
    };

    const elements = {};

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =======================================================
       01. DOM
    ======================================================= */

    function get(selector, parent = document) {
        return parent.querySelector(selector);
    }

    function getAll(selector, parent = document) {
        return [...parent.querySelectorAll(selector)];
    }

    function listen(element, event, callback, options = {}) {
        if (element) {
            element.addEventListener(event, callback, options);
        }
    }

    /* =======================================================
       02. REGISTER ELEMENTS
    ======================================================= */

    function registerElements() {
        elements.header = get(SELECTORS.header);
        elements.menuToggle = get(SELECTORS.menuToggle);
        elements.navLinks = get(SELECTORS.navLinks);
        elements.progress = get(SELECTORS.progress);
        elements.navItems = getAll(SELECTORS.navItems);
        elements.sections = getAll(SELECTORS.sections);
        elements.revealItems = getAll(SELECTORS.reveal);
        elements.faqItems = getAll(SELECTORS.faq);
        elements.year = get(SELECTORS.year);
    }

    /* =======================================================
       03. MOBILE NAVIGATION
    ======================================================= */

    const Navigation = {

        init() {
            if (!elements.menuToggle || !elements.navLinks) {
                return;
            }

            listen(elements.menuToggle, "click", () => {
                this.toggle();
            });

            listen(document, "click", (event) => {
                this.handleOutsideClick(event);
            });

            listen(document, "keydown", (event) => {
                this.handleKeyboard(event);
            });

            listen(window, "resize", () => {
                this.handleResize();
            });

            elements.navLinks.querySelectorAll("a").forEach((link) => {
                listen(link, "click", () => {
                    this.close();
                });
            });

            this.close();
        },

        open() {
            if (!elements.menuToggle || !elements.navLinks) {
                return;
            }

            if (window.innerWidth > CONFIG.mobileBreakpoint) {
                return;
            }

            state.menuOpen = true;

            elements.menuToggle.classList.add("active");
            elements.navLinks.classList.add("active");

            document.body.classList.add("menu-open");

            this.updateAccessibility();
        },

        close() {
            state.menuOpen = false;

            elements.menuToggle?.classList.remove("active");
            elements.navLinks?.classList.remove("active");

            document.body.classList.remove("menu-open");

            this.updateAccessibility();
        },

        toggle() {
            if (state.menuOpen) {
                this.close();
            } else {
                this.open();
            }
        },

        updateAccessibility() {
            if (!elements.menuToggle) return;

            elements.menuToggle.setAttribute(
                "aria-expanded",
                String(state.menuOpen)
            );

            elements.menuToggle.setAttribute(
                "aria-label",
                state.menuOpen
                    ? "Tutup menu navigasi"
                    : "Buka menu navigasi"
            );
        },

        handleOutsideClick(event) {
            if (!state.menuOpen) return;

            const insideMenu =
                elements.navLinks?.contains(event.target);

            const insideButton =
                elements.menuToggle?.contains(event.target);

            if (!insideMenu && !insideButton) {
                this.close();
            }
        },

        handleKeyboard(event) {
            if (event.key === "Escape" && state.menuOpen) {
                this.close();
                elements.menuToggle?.focus();
            }
        },

        handleResize() {
            if (window.innerWidth > CONFIG.mobileBreakpoint) {
                this.close();
            }
        }
    };

    /* =======================================================
       04. HEADER
    ======================================================= */

    const Header = {

        init() {
            if (!elements.header) return;

            this.update();

            listen(
                window,
                "scroll",
                () => this.update(),
                { passive: true }
            );
        },

        update() {
            if (!elements.header) return;

            elements.header.classList.toggle(
                "scrolled",
                window.scrollY > CONFIG.headerThreshold
            );
        }
    };

    /* =======================================================
       05. SCROLL PROGRESS
    ======================================================= */

    const ScrollProgress = {

        init() {
            if (!elements.progress) return;

            elements.progress.setAttribute("role", "progressbar");
            elements.progress.setAttribute("aria-valuemin", "0");
            elements.progress.setAttribute("aria-valuemax", "100");

            this.update();

            listen(
                window,
                "scroll",
                () => this.scheduleUpdate(),
                { passive: true }
            );

            listen(
                window,
                "resize",
                () => this.scheduleUpdate()
            );
        },

        scheduleUpdate() {
            if (state.scrollFrame !== null) return;

            state.scrollFrame = requestAnimationFrame(() => {
                this.update();
                state.scrollFrame = null;
            });
        },

        update() {
            if (!elements.progress) return;

            const scrollTop = window.scrollY;

            const totalHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const percentage = totalHeight > 0
                ? Math.min(100, Math.max(0, scrollTop / totalHeight * 100))
                : 0;

            elements.progress.style.width = `${percentage}%`;

            elements.progress.setAttribute(
                "aria-valuenow",
                String(Math.round(percentage))
            );
        }
    };

    /* =======================================================
       06. SCROLL REVEAL
    ======================================================= */

    const RevealAnimation = {

        init() {
            if (!elements.revealItems.length) return;

            if (
                reducedMotion.matches ||
                !("IntersectionObserver" in window)
            ) {
                this.showAll();
                return;
            }

            const observer = new IntersectionObserver(
                (entries, currentObserver) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("visible");

                        currentObserver.unobserve(entry.target);
                    });
                },
                {
                    threshold: CONFIG.revealThreshold,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            elements.revealItems.forEach((item) => {
                observer.observe(item);
            });

            state.observers.push(observer);
        },

        showAll() {
            elements.revealItems.forEach((item) => {
                item.classList.add("visible");
            });
        }
    };

    /* =======================================================
       07. ACTIVE NAVIGATION
    ======================================================= */

    const ActiveSection = {

        init() {
            if (
                !elements.sections.length ||
                !elements.navItems.length
            ) {
                return;
            }

            if (!("IntersectionObserver" in window)) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    const visibleSections = entries
                        .filter((entry) => entry.isIntersecting)
                        .sort(
                            (a, b) =>
                                b.intersectionRatio - a.intersectionRatio
                        );

                    if (!visibleSections.length) return;

                    this.setActive(visibleSections[0].target.id);
                },
                {
                    rootMargin: "-25% 0px -60% 0px",
                    threshold: [0, 0.1, 0.25, 0.5]
                }
            );

            elements.sections.forEach((section) => {
                observer.observe(section);
            });

            state.observers.push(observer);
        },

        setActive(sectionId) {
            if (state.lastActiveSection === sectionId) return;

            state.lastActiveSection = sectionId;

            elements.navItems.forEach((link) => {
                const href = link.getAttribute("href") || "";
                const targetId = href.startsWith("#")
                    ? href.slice(1)
                    : "";

                const active = targetId === sectionId;

                link.classList.toggle("active", active);

                if (active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }
    };

    /* =======================================================
       08. FAQ ACCORDION
    ======================================================= */

    const FAQ = {

        init() {
            if (!elements.faqItems.length) return;

            elements.faqItems.forEach((item) => {
                listen(item, "toggle", () => {
                    if (item.open) {
                        this.closeOthers(item);
                    }
                });
            });
        },

        closeOthers(currentItem) {
            elements.faqItems.forEach((item) => {
                if (item !== currentItem && item.open) {
                    item.open = false;
                }
            });
        }
    };

    /* =======================================================
       09. INTERNAL NAVIGATION
    ======================================================= */

    const InternalNavigation = {

        init() {
            const links = getAll('a[href^="#"]');

            links.forEach((link) => {
                listen(link, "click", (event) => {
                    this.handleClick(event, link);
                });
            });
        },

        handleClick(event, link) {
            const href = link.getAttribute("href");

            if (!href || href === "#") {
                event.preventDefault();
                return;
            }

            let target;

            try {
                target = document.querySelector(href);
            } catch {
                event.preventDefault();
                return;
            }

            if (!target) {
                event.preventDefault();
                return;
            }

            event.preventDefault();

            Navigation.close();

            const headerHeight = elements.header
                ? elements.header.getBoundingClientRect().height
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                12;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: reducedMotion.matches ? "auto" : "smooth"
            });

            if (!target.hasAttribute("tabindex")) {
                target.setAttribute("tabindex", "-1");
            }

            target.focus({ preventScroll: true });

            if (window.location.hash !== href) {
                history.pushState(null, "", href);
            }
        }
    };

    /* =======================================================
       10. FOOTER YEAR
    ======================================================= */

    const Footer = {

        init() {
            if (!elements.year) return;

            elements.year.textContent =
                new Date().getFullYear();
        }
    };

    /* =======================================================
       11. INITIALIZATION
    ======================================================= */

    function init() {
        registerElements();

        Navigation.init();
        Header.init();
        ScrollProgress.init();
        RevealAnimation.init();
        ActiveSection.init();
        FAQ.init();
        InternalNavigation.init();
        Footer.init();

        document.documentElement.classList.add("js-ready");

        console.info(
            "%c SYIBOLL WEB STUDIO ",
            "background:#0B1740;color:#FACC15;padding:8px 12px;font-weight:bold;border-radius:5px;"
        );

        console.info(
            "[SYIBOLL] Sistem interaksi berhasil dijalankan."
        );
    }

    return Object.freeze({ init });

})();

/* =========================================================
   START APPLICATION
========================================================= */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        SYIBOLL.init,
        { once: true }
    );
} else {
    SYIBOLL.init();
}

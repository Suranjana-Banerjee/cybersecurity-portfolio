
/* ==============================
   TERMINAL TYPING ANIMATION
============================== */

const typingText = document.getElementById("typing-text");

const message = "Hello, I'm";

let index = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeWriter() {

    if (index < message.length) {

        typingText.textContent += message.charAt(index);

        index++;

        setTimeout(typeWriter, 120);
    }
}

if (typingText && !reducedMotion) {

    typingText.textContent = "";

    typeWriter();
}


/* ==============================
   ACTIVE NAVIGATION
============================== */

const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    const currentSection = window.location.hash || "#home";

    navLinks.forEach(function(link) {

        const isActive =
            link.getAttribute("href") === currentSection;

        link.classList.toggle("active", isActive);

    });
}

window.addEventListener("hashchange", updateActiveLink);

updateActiveLink();


/* Portfolio initialization */

console.log("Portfolio initialized successfully.");



/* ==============================
   PROJECT CATEGORY FILTERS
============================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Update the selected filter

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        // Show matching projects

        projectCards.forEach(function(card) {

            const categories =
                card.dataset.category.split(" ");

            const shouldShow =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            card.hidden = !shouldShow;

        });

    });

});


/* ==============================
   PROJECT IMAGE FALLBACK
============================== */

const projectImages =
    document.querySelectorAll(".project-preview img");

projectImages.forEach(function(image) {

    function hideMissingImage() {
        image.hidden = true;
    }

    image.addEventListener("error", hideMissingImage);

    if (image.complete && image.naturalWidth === 0) {
        hideMissingImage();
    }

});


/* ==============================
   AUTOMATIC FOOTER YEAR
============================== */

const portfolioFooterYear =
    document.getElementById("footer-year");

if (portfolioFooterYear) {
    portfolioFooterYear.textContent =
        new Date().getFullYear();
}


/* ==============================
   MOBILE NAVIGATION FUNCTION
============================== */

const mobileMenuButton =
    document.getElementById("menu-toggle");

const mobileNavLinks =
    document.getElementById("nav-links");

if (mobileMenuButton && mobileNavLinks) {

    function closeMobileMenu() {

        mobileNavLinks.classList.remove("open");

        mobileMenuButton.classList.remove("active");

        mobileMenuButton.setAttribute(
            "aria-expanded", "false"
        );
    }

    // Open and close menu

    mobileMenuButton.addEventListener("click", () => {

        const isOpen =
            mobileNavLinks.classList.toggle("open");

        mobileMenuButton.classList.toggle(
            "active", isOpen
        );

        mobileMenuButton.setAttribute(
            "aria-expanded", String(isOpen)
        );

    });


    // Close menu after selecting a section

    mobileNavLinks.querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click", closeMobileMenu
            );

        });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !mobileMenuButton.contains(event.target) &&
            !mobileNavLinks.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });


    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            mobileNavLinks.classList.contains("open")
        ) {
            closeMobileMenu();
            mobileMenuButton.focus();
        }

    });


    // Reset menu when returning to desktop

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMobileMenu();
        }

    });

}


/* ==============================
   SCROLL REVEAL FUNCTION
============================== */

function initScrollReveal() {

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    const revealElements = document.querySelectorAll(
        ".section-label, " +
        ".section-title, " +
        ".section-description, " +
        ".mission-heading, " +
        ".skill-card, " +
        ".project-card, " +
        ".achievement-card, " +
        ".career-card"
    );

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.08
        }
    );


    revealElements.forEach(element => {

        // Keep initially visible content readable

        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight) {
            return;
        }

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    // Staggered card animations

    const animatedGrids = document.querySelectorAll(
        ".skills-grid, " +
        ".projects-grid, " +
        ".project-grid, " +
        ".achievement-grid"
    );

    animatedGrids.forEach(grid => {

        Array.from(grid.children).forEach((card, index) => {

            card.style.setProperty(
                "--reveal-delay",
                `${Math.min(index % 3, 2) * 120}ms`
            );

        });

    });

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initScrollReveal
    );

} else {

    initScrollReveal();

}

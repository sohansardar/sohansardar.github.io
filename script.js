
document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Typing Animation

    const heroTitle = document.querySelector(".hero h2");

    if (heroTitle && !reducedMotion) {
        const originalText = heroTitle.textContent.trim();
        let index = 0;

        heroTitle.textContent = "";

        function typeEffect() {
            if (index < originalText.length) {
                heroTitle.textContent += originalText.charAt(index);
                index++;
                setTimeout(typeEffect, 65);
            }
        }

        typeEffect();
    }

    // 2. Scroll Reveal Animation

    const elements = document.querySelectorAll(
        ".section-title, .project-card, .skill-card, .education-card"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        elements.forEach(element => {
            element.style.opacity = "0";
            element.style.transform = "translateY(25px)";
            element.style.transition = "all 0.7s ease";
            observer.observe(element);
        });
    }

    // 3. Active Navigation

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".nav-links a");

    function updateNavigation() {
        let currentSection = "";

        const headerHeight =
            document.querySelector("header").offsetHeight;

        sections.forEach(section => {
            if (
                window.scrollY >=
                section.offsetTop - headerHeight - 40
            ) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            const active =
                link.getAttribute("href") === "#" + currentSection;

            link.style.color = active ? "#38bdf8" : "";

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    // 4. Back to Top Button

    const topButton = document.createElement("button");

    topButton.textContent = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    Object.assign(topButton.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "48px",
        height: "48px",
        border: "none",
        borderRadius: "50%",
        background: "#38bdf8",
        color: "#080c16",
        fontSize: "25px",
        cursor: "pointer",
        boxShadow: "0 0 20px #38bdf850",
        display: "none",
        zIndex: "999"
    });

    document.body.appendChild(topButton);

    function handleScroll() {
        updateNavigation();

        topButton.style.display =
            window.scrollY > 400 ? "block" : "none";
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    handleScroll();

    console.log("Portfolio JavaScript loaded successfully.");

});

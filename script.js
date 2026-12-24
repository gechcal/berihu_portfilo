(() => {
    const STORAGE_KEY = "portfolioTheme";
    let toastTimer = null;

    function showToast(message) {
        const toast = document.getElementById("toast");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    async function copyText(value, label) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(value);
                showToast(label);
                return;
            }
        } catch (_) {
            // Fallback below
        }

        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(label);
    }

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-mode", isDark);
        const label = isDark ? "Light Mode" : "Dark Mode";
        document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
            btn.textContent = label;
        });
    }

    function toggleTheme() {
        const nextDark = !document.body.classList.contains("dark-mode");
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
        applyTheme(nextDark);
    }

    function initTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "dark") {
            applyTheme(true);
        } else if (saved === "light") {
            applyTheme(false);
        } else {
            const prefersDark =
                window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
            applyTheme(prefersDark);
        }

        document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
            btn.addEventListener("click", toggleTheme);
        });
    }

    function initCopyButtons() {
        document.querySelectorAll(".copy-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                copyText(btn.dataset.copy || "", btn.dataset.label || "Copied");
            });
        });
    }

    function initProjectFilters() {
        const filterButtons = document.querySelectorAll(".filter-btn");
        const cards = document.querySelectorAll(".project-card");

        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                const filter = btn.dataset.filter;

                cards.forEach((card) => {
                    const cats = (card.dataset.category || "").split(/\s+/);
                    card.style.display =
                        filter === "all" || cats.includes(filter) ? "flex" : "none";
                });
            });
        });
    }

    function initScrollSpy() {
        const navLinks = document.querySelectorAll("nav.top-nav a");
        const sections = document.querySelectorAll("main section");
        if (!("IntersectionObserver" in window) || !sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navLinks.forEach((link) => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === `#${entry.target.id}`
                            );
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach((sec) => observer.observe(sec));
    }

    function initContactForm() {
        const form = document.getElementById("quickMessageForm");
        if (!form) return;

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            const contact = document.getElementById("senderContact").value.trim();
            const msg = document.getElementById("senderMessage").value.trim();
            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nContact: ${contact}\n\n${msg}`);
            window.location.href = `mailto:berihutigabey@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initTheme();
        initCopyButtons();
        initProjectFilters();
        initScrollSpy();
        initContactForm();
    });
})();

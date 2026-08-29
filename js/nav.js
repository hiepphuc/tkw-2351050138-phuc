export function initNav() {
    const header = document.getElementById("header");
    const sentinel = document.getElementById("nav-sentinel");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    // 1. Hiệu ứng shadow khi cuộn bằng IntersectionObserver
    if (header && sentinel) {
        const observer = new IntersectionObserver(([entry]) => {
            // Khi sentinel không còn giao cắt (tức là đã cuộn xuống)
            const scrolled = !entry.isIntersecting;
            header.classList.toggle("shadow-sm", scrolled);
            header.classList.toggle("bg-white/90", scrolled);
            header.classList.toggle("backdrop-blur-md", scrolled);
        });
        observer.observe(sentinel);
    }

    // 2. Menu Mobile đa luồng (Click, Bấm ngoài, ESC)
    if (menuToggle && mobileMenu) {
        const setOpen = (open) => {
            mobileMenu.classList.toggle("hidden", !open);
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
            document.body.classList.toggle("overflow-hidden", open);
            if (!open) menuToggle.focus();
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.contains("hidden");
            setOpen(isOpen);
        });

        // Đóng bằng ESC
        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
                setOpen(false);
            }
        });

        // Bấm ra ngoài để đóng
        document.addEventListener("click", (e) => {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target) && !mobileMenu.classList.contains("hidden")) {
                setOpen(false);
            }
        });

        // Đóng khi màn hình phóng to lên desktop
        window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
            if (e.matches) setOpen(false);
        });
    }
}

export function initBackToTop() {
    const btnTop = document.getElementById("btn-back-to-top");
    if (!btnTop) return;

    window.addEventListener("scroll", () => {
        btnTop.classList.toggle("hidden", window.scrollY < 400);
    });

    btnTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
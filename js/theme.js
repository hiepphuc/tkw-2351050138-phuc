export function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const updateUI = (isDark) => {
        document.documentElement.classList.toggle("dark", isDark);
        toggleBtn.setAttribute("aria-checked", String(isDark));
    };

    toggleBtn.addEventListener("click", () => {
        const isDark = !document.documentElement.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateUI(isDark);
    });
}
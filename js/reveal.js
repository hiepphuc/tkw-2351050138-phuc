export function initSlider() {
    const root = document.getElementById("testimonial-slider");
    if (!root) return;

    const track = document.getElementById("slider-track");
    const slides = root.querySelectorAll(".slide-item");
    const prevBtn = document.getElementById("slider-prev");
    const nextBtn = document.getElementById("slider-next");

    if (slides.length === 0) return;

    let currentIndex = 0;
    let intervalId = null;

    const goToSlide = (nextIndex) => {
        currentIndex = (nextIndex + slides.length) % slides.length;

        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        slides.forEach((s, i) => s.toggleAttribute("inert", i !== currentIndex));
    };

    const next = () => goToSlide(currentIndex + 1);
    const prev = () => goToSlide(currentIndex - 1);


    goToSlide(0);

    if (nextBtn) nextBtn.addEventListener("click", next);
    if (prevBtn) prevBtn.addEventListener("click", prev);


    const start = () => {
        clearInterval(intervalId);
        intervalId = setInterval(next, 5000);
    };
    const stop = () => clearInterval(intervalId);

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);

    document.addEventListener("visibilitychange", () => {
        document.hidden ? stop() : start();
    });

    start();
}
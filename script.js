// Automatic image rotation for About GES sections

document.querySelectorAll(".about-image").forEach((container) => {
    const images = container.dataset.images
        .split(",")
        .map((image) => image.trim());

    const img = container.querySelector("img");

    if (images.length <= 1) return;

    let currentIndex = 0;

    setInterval(() => {
        img.style.opacity = "0";

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            img.src = images[currentIndex];
            img.style.opacity = "1";
        }, 500);
    }, 4000);
});

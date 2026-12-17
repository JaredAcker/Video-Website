
const slides = document.querySelectorAll('.video-slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const currentSlide = document.querySelector('.current-slide');
const progressBar = document.querySelector('.progress-bar');

let currentIndex = 0;
let autoplay;

function showSlide(index) {

    // Pause videos when switching slides
    slides.forEach((slide) => {
        const iframe = slide.querySelector('iframe');

        if (iframe) {
            iframe.src = iframe.src;
        }

        slide.classList.remove('active');
    });

    // Activate selected video
    slides[index].classList.add('active');

    // Update slide counter
    currentSlide.textContent = String(index + 1).padStart(2, '0');

    // Update progress bar
    progressBar.style.width =
        `${((index + 1) / slides.length) * 100}%`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex =
        (currentIndex - 1 + slides.length) % slides.length;

    showSlide(currentIndex);
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
});

// Automatically rotate every 12 seconds
function startAutoplay() {
    autoplay = setInterval(nextSlide, 12000);
}

function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
}

showSlide(currentIndex);
startAutoplay();

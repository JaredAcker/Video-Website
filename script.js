
const slides = document.querySelectorAll('.video-slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const currentSlide = document.querySelector('.current-slide');
const progressBar = document.querySelector('.progress-bar');

let currentIndex = 0;
let autoplay;
let videoPlaying = false;
let carouselPaused = false;

function stopAutoplay() {
    clearInterval(autoplay);
}

function startAutoplay() {
    stopAutoplay();

    if (!carouselPaused) {
        autoplay = setInterval(() => {
            showSlide((currentIndex + 1) % slides.length);
        }, 12000);
    }
}

function setupVimeoPlayers() {
    slides.forEach((slide) => {
        const iframe = slide.querySelector('iframe');

        if (
            iframe &&
            iframe.src.includes('player.vimeo.com')
        ) {
            const player = new Vimeo.Player(iframe);

            player.on('play', () => {
                videoPlaying = true;
                carouselPaused = true;
                stopAutoplay();
            });
        }
    });
}

function showSlide(index) {
    stopAutoplay();

    // Pause any currently playing Vimeo video
    slides.forEach((slide) => {
        const iframe = slide.querySelector('iframe');

        if (iframe && iframe.src.includes('player.vimeo.com')) {
            const player = new Vimeo.Player(iframe);
            player.pause().catch(() => {});
        }

        slide.classList.remove('active');
    });

    currentIndex = index;
    slides[currentIndex].classList.add('active');

    // Update slide counter
    currentSlide.textContent =
        String(currentIndex + 1).padStart(2, '0');

    // Update progress bar
    progressBar.style.width =
        `${((currentIndex + 1) / slides.length) * 100}%`;

    // Only resume if nobody has started a video
    if (!carouselPaused) {
        startAutoplay();
    }
}

function nextSlide() {
    showSlide((currentIndex + 1) % slides.length);
}

function prevSlide() {
    showSlide(
        (currentIndex - 1 + slides.length) % slides.length
    );
}

nextBtn.addEventListener('click', () => {
    videoPlaying = false;
    nextSlide();
});

prevBtn.addEventListener('click', () => {
    videoPlaying = false;
    prevSlide();
});

// Initialize
setupVimeoPlayers();
showSlide(currentIndex);

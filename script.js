
const slides = document.querySelectorAll('.video-slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const currentSlide = document.querySelector('.current-slide');
const progressBar = document.querySelector('.progress-bar');

let currentIndex = 0;
let autoplay;
let videoPlaying = false;

function stopAutoplay() {
    clearInterval(autoplay);
}

function startAutoplay() {
    stopAutoplay();

    if (!videoPlaying) {
        autoplay = setInterval(() => {
            nextSlide();
        }, 12000);
    }
}

function resetAutoplay() {
    stopAutoplay();

    if (!videoPlaying) {
        startAutoplay();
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
                stopAutoplay();
            });

            player.on('pause', () => {
                videoPlaying = false;
                startAutoplay();
            });

            player.on('ended', () => {
                videoPlaying = false;
                startAutoplay();
            });
        }
    });
}

function showSlide(index) {

    stopAutoplay();

    // Pause the previous video
    slides.forEach((slide) => {
        const iframe = slide.querySelector('iframe');

        if (iframe && iframe.src.includes('player.vimeo.com')) {
            const player = new Vimeo.Player(iframe);
            player.pause().catch(() => {});
        }

        slide.classList.remove('active');
    });

    currentIndex = index;

    // Activate selected video
    slides[currentIndex].classList.add('active');

    // Update counter
    currentSlide.textContent =
        String(currentIndex + 1).padStart(2, '0');

    // Update progress bar
    progressBar.style.width =
        `${((currentIndex + 1) / slides.length) * 100}%`;

    // Give the new slide time to become active
    setTimeout(() => {
        startAutoplay();
    }, 500);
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

// Initialize carousel
setupVimeoPlayers();
showSlide(currentIndex);

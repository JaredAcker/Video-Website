const videos = [
    {
        id: "459020388",
        category: "Demo Reel"
    },
    {
        id: "914176777",
        category: "Inbound Video Marketing"
    },
    {
        id: "1256272413",
        category: "Foundations// David Root"
    },
    {
        id: "499296379",
        category: "Coldwell Banker"
    },
    {
        id: "499291573",
        category: "Hype In The Down Time"
    },
    {
        id: "499297480",
        category: "Native"
    },
    {
        id: "1256494212",
        category: "Momentum Promo"
    },
    {
        id: "1256495670",
        category: "Momentum Urban Center"
    },
    {
        id: "1256496994",
        category: "Momentum Travel Teams"
    }

    // Add more videos here!
];

const libraryGrid = document.getElementById("libraryGrid");
const videoModal = document.getElementById("videoModal");
const modalVideoContainer = document.getElementById("modalVideoContainer");
const closeVideo = document.getElementById("closeVideo");

let activePlayer = null;


// LOAD VIMEO THUMBNAILS

async function loadVideos() {

    for (const video of videos) {

        const card = document.createElement("div");
        card.className = "video-card";

        card.innerHTML = `
            <div class="thumbnail-container">
                <img
                    class="video-thumbnail"
                    alt="Video thumbnail"
                    loading="lazy"
                >

                <div class="play-icon">▶</div>
            </div>

            <div class="video-details">
                <h3 class="video-title">Loading video...</h3>
                <p class="video-subtitle">${video.category}</p>
            </div>
        `;

        libraryGrid.appendChild(card);

        // Retrieve video information from Vimeo

        try {

            const response = await fetch(
                `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${video.id}`
            );

            if (!response.ok) {
                throw new Error("Unable to load Vimeo video");
            }

            const data = await response.json();

            card.querySelector(".video-thumbnail").src =
                data.thumbnail_url;

            card.querySelector(".video-title").textContent =
                data.title;

        } catch (error) {

            card.querySelector(".video-title").textContent =
                "Video unavailable";

            card.querySelector(".video-subtitle").textContent =
                "Unable to load thumbnail";

        }

        // Open video when thumbnail is clicked

        card.addEventListener("click", () => {
            openVideo(video.id);
        });

    }

}


// OPEN FULLSCREEN VIDEO

function openVideo(videoId) {

    modalVideoContainer.innerHTML = `
        <iframe
            src="https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
        ></iframe>
    `;

    videoModal.classList.add("active");

    document.body.style.overflow = "hidden";

    const iframe = modalVideoContainer.querySelector("iframe");

    activePlayer = new Vimeo.Player(iframe);

}


// CLOSE VIDEO

function exitVideo() {

    if (activePlayer) {

        activePlayer.destroy();

        activePlayer = null;

    }

    modalVideoContainer.innerHTML = "";

    videoModal.classList.remove("active");

    document.body.style.overflow = "";

}


// CLOSE BUTTON

closeVideo.addEventListener("click", exitVideo);


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        exitVideo();
    }

});


// INITIALIZE

loadVideos();

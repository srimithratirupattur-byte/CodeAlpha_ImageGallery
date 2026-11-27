const images = [
    { src: "images/image1.jpg", categories: ["nature"], alt: "Coastal Aesthetic" },
    { src: "images/image2.jpg", categories: ["lavender", "cozy"], alt: "Cozy Lavender Lifestyle" },
    { src: "images/image3.jpg", categories: ["lavender", "cozy"], alt: "Cozy Lavender Lifestyle" },
    { src: "images/image4.jpg", categories: ["lavender"], alt: "Dreamy Lavender Fields" },
    { src: "images/image5.jpg", categories: ["lavender"], alt: "Dreamy Lavender Fields" },
    { src: "images/image6.jpg", categories: ["dreamy"], alt: "Fairycore Magic" },
    { src: "images/image7.jpg", categories: ["dreamy", "night-sky"], alt: "Galaxy Dreams" },
    { src: "images/image8.jpg", categories: ["cozy"], alt: "Lavender Café" },
    { src: "images/image9.jpg", categories: ["lavender"], alt: "Lavender Poetry" },
    { src: "images/image10.jpg", categories: ["cozy"], alt: "Minimalist Aesthetic" },
    { src: "images/image11.jpg", categories: ["dreamy", "night-sky"], alt: "Moonlight Aesthetic" },
    { src: "images/image12.jpg", categories: ["night-sky"], alt: "Neon Nights" },
    { src: "images/image13.jpg", categories: ["flowers"], alt: "Pastel Blossom" },
    { src: "images/image14.jpg", categories: ["lavender"], alt: "Purple Butterfly Fantasy" },
    { src: "images/image15.jpg", categories: ["nature"], alt: "Rainy Day Mood" },
    { src: "images/image16.jpg", categories: ["flowers"], alt: "Wisteria Dreams" }
];

const gallery = document.getElementById("gallery");
const filterButtons = document.querySelectorAll(".filter-buttons button");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentImages = [];
let currentImageIndex = 0;

function displayImages(filter = "all") {
    gallery.innerHTML = "";

    currentImages = images.filter(image =>
        filter === "all" || image.categories.includes(filter)
    );

    currentImages.forEach((image, index) => {
        const card = document.createElement("div");
        card.className = "gallery-item";

        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.alt;
        img.loading = "lazy";

        card.appendChild(img);
        gallery.appendChild(card);

        card.addEventListener("click", () => {
            openLightbox(index);
        });
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = currentImages[currentImageIndex].src;
    lightboxImg.alt = currentImages[currentImageIndex].alt;
    lightbox.style.display = "flex";
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function showNextImage() {
    currentImageIndex =
        (currentImageIndex + 1) % currentImages.length;
    openLightbox(currentImageIndex);
}

function showPreviousImage() {
    currentImageIndex =
        (currentImageIndex - 1 + currentImages.length) %
        currentImages.length;
    openLightbox(currentImageIndex);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        closeLightbox();
        displayImages(button.dataset.filter);
    });
});

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (lightbox.style.display !== "flex") return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showNextImage();
    if (event.key === "ArrowLeft") showPreviousImage();
});

displayImages();
// ^ ###### HTML Elements
let allImages = document.querySelectorAll(".main-content img");
let modal = document.querySelector(".my-modal");
let closeModel = document.querySelector(".fa-circle-xmark")
let btnNext = document.querySelector(".fa-circle-arrow-right")
let btnPrev = document.querySelector(".fa-circle-arrow-left")

// & ###### App variables
let currentIndex = 0;

// * ###### Functions
function showModal() {
    modal.classList.remove("d-none");
}
function hideModal() {
    modal.classList.add("d-none");
}
function currentImagSrc(src) {
    modal.querySelector("img").setAttribute("src", src);
}
function showNextImage() {
    currentIndex++;
    currentIndex %= allImages.length;
    modal.querySelector("img").setAttribute("src", allImages[currentIndex].src)
}

function showPrevImage() {

    (currentIndex === 0) ? currentIndex = allImages.length - 1 : currentIndex--;
    modal.querySelector("img").setAttribute("src", allImages[currentIndex].src)
}
// ~ ###### Events
allImages.forEach((e, i) => {
    e.addEventListener("click", () => {
        currentIndex = 0;
        showModal();
        currentImagSrc(e.src);
        currentIndex = i;
    })
});

modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target === closeModel) {
        hideModal();
    }
})

btnNext.addEventListener("click", () => {
    showNextImage()
})

btnPrev.addEventListener("click", () => {
    showPrevImage();
})
document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("d-none")) return;

    switch (e.key) {
        case "ArrowLeft":
        case "a":
        case "A":
            showPrevImage();
            break;

        case "ArrowRight":
        case "d":
        case "D":
            showNextImage();
            break;

        case "Escape":
            hideModal();
            break;
    }
});
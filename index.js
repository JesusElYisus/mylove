const photoDialog = document.querySelector("#photo-dialog");
const enlargedPhoto = photoDialog.querySelector(".photo-dialog-image");
const closeButton = photoDialog.querySelector(".photo-dialog-close");

document.querySelectorAll(".carousel-open").forEach((button) => {
    button.addEventListener("click", () => {
        const photo = button.querySelector("img");
        enlargedPhoto.src = photo.src;
        enlargedPhoto.alt = photo.alt;
        photoDialog.showModal();
    });
});

closeButton.addEventListener("click", () => {
    photoDialog.close();
});

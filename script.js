const body = document.querySelector("body");

// GRID GALLERY + LIGHTBOX LOGIC AND VARIABLES

const containerForGridImages = body.querySelector("#container-for-grid-images");
for (let i = 0; i < 12; i++) {
  containerForGridImages.insertAdjacentHTML(
    "beforeend",
    ` <img src="https://picsum.photos/id/${i + 15}/250" alt="Grid Image">`,
  );
}

const gridImage = containerForGridImages.querySelectorAll("img");
gridImage.forEach((img) => {
  img.addEventListener("click", () => {
    body.insertAdjacentHTML(
      "beforeend",
      `
            <div id="container-for-lightbox">
            <div id="lightbox">
            <p id="lightbox-p">${String(Number(img.src.split("id/")[1].split("/")[0]) - 14)}/12</p>
            <button id="close-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <button id="left-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <img id="lightbox-image" src="${img.src}" alt="Lightbox Image">
            <button id="right-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            </div>
            </div>
            `,
    );

    const lightboxP = body.querySelector("#lightbox-p");

    const closeBtn = body.querySelector("#close-btn");
    closeBtn.addEventListener("click", () => {
      body.removeChild(body.querySelector("#container-for-lightbox"));
    });

    const leftBtn = body.querySelector("#left-btn");
    const rightBtn = body.querySelector("#right-btn");
    leftBtn.disabled = Number(img.src.split("id/")[1].split("/")[0]) === 15;
    rightBtn.disabled = Number(img.src.split("id/")[1].split("/")[0]) === 26;

    leftBtn.addEventListener("click", () => {
      const lightboxImage = body.querySelector("#lightbox-image");
      const imgSplit = lightboxImage.src.split("id/");
      lightboxP.textContent =
        String(Number(imgSplit[1].split("/")[0]) - 15) + "/12";
      rightBtn.disabled = false;
      if (Number(imgSplit[1].split("/")[0]) === 16) {
        leftBtn.disabled = true;
        lightboxImage.src =
          imgSplit[0] +
          "id/" +
          String(Number(imgSplit[1].split("/")[0]) - 1) +
          "/250";
      } else {
        lightboxImage.src =
          imgSplit[0] +
          "id/" +
          String(Number(imgSplit[1].split("/")[0]) - 1) +
          "/250";
      }
    });

    rightBtn.addEventListener("click", () => {
      const lightboxImage = body.querySelector("#lightbox-image");
      const imgSplit = lightboxImage.src.split("id/");
      lightboxP.textContent =
        String(Number(imgSplit[1].split("/")[0]) - 13) + "/12";
      leftBtn.disabled = false;
      if (Number(imgSplit[1].split("/")[0]) === 25) {
        rightBtn.disabled = true;
        lightboxImage.src =
          imgSplit[0] +
          "id/" +
          String(Number(imgSplit[1].split("/")[0]) + 1) +
          "/250";
      } else {
        lightboxImage.src =
          imgSplit[0] +
          "id/" +
          String(Number(imgSplit[1].split("/")[0]) + 1) +
          "/250";
      }
    });
  });
});

// HORIZONTAL SCROLL GALLERY LOGIC AND VARIABLES

const containerForSlider = body.querySelector("#container-for-slider");

const totalImages = 12;
const cloneCount = 3;

for (let i = 0; i < totalImages; i++) {
  containerForSlider.insertAdjacentHTML(
    "beforeend",
    ` <img src="https://picsum.photos/id/${i + 15}/250" alt="Grid Image">`,
  );
}

const images = containerForSlider.querySelectorAll("img");

for (let i = 0; i < cloneCount; i++) {
  containerForSlider.appendChild(images[i].cloneNode(true));
}

for (let i = totalImages - cloneCount; i < totalImages; i++) {
  containerForSlider.prepend(images[i].cloneNode(true));
}

const imageWidth = containerForSlider.querySelector("img").offsetWidth + 50;
containerForSlider.scrollLeft = imageWidth * cloneCount;

let isDragging = false;
let startX;
let scrollStart;
let animationFrameId;

containerForSlider.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  isDragging = true;
  startX = e.clientX;
  scrollStart = containerForSlider.scrollLeft;
  containerForSlider.style.cursor = "grabbing";
});

containerForSlider.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const diff = startX - e.clientX;

  cancelAnimationFrame(animationFrameId);
  animationFrameId = requestAnimationFrame(() => {
    containerForSlider.scrollLeft = scrollStart + diff;
  });
});

containerForSlider.addEventListener("pointerup", endDrag);
containerForSlider.addEventListener("pointerleave", endDrag);
containerForSlider.addEventListener("pointercancel", endDrag);

function endDrag() {
  if (!isDragging) return;
  isDragging = false;
  containerForSlider.style.cursor = "grab";
}

containerForSlider.addEventListener("scroll", () => {
  const maxScroll = imageWidth * (totalImages + cloneCount);
  if (containerForSlider.scrollLeft <= 0) {
    containerForSlider.style.scrollBehavior = "auto";
    containerForSlider.scrollLeft = imageWidth * totalImages;
    containerForSlider.style.scrollBehavior = "smooth";
  }
  if (containerForSlider.scrollLeft >= maxScroll) {
    containerForSlider.style.scrollBehavior = "auto";
    containerForSlider.scrollLeft = imageWidth * cloneCount;
    containerForSlider.style.scrollBehavior = "smooth";
  }
});

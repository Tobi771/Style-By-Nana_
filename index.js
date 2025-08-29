const slides = document.getElementById("slides");
const slideCount = slides.children.length;
let index = 0;

function updateSlide() {
  slides.style.transition = "transform 0.5s ease";
  slides.style.transform = `translateX(-${index * (100 / 3)}%)`;
}

document.getElementById("next").addEventListener("click", () => {
  index++;
  updateSlide();

  if (index >= slideCount - 3) {
    setTimeout(() => {
      slides.style.transition = "none";
      index = 0;
      slides.style.transform = `translateX(0)`;
    }, 500);
  }
});

document.getElementById("prev").addEventListener("click", () => {
  index--;
  if (index < 0) {
    slides.style.transition = "none";
    index = slideCount - 6;
    slides.style.transform = `translateX(-${index * (100 / 3)}%)`;
    setTimeout(() => {
      updateSlide();
    }, 20);
  } else {
    updateSlide();
  }
});

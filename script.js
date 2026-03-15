const button = document.querySelector(".primary-btn");

button.addEventListener("mouseover", () => {
button.style.transform = "scale(1.05)";
});

button.addEventListener("mouseout", () => {
button.style.transform = "scale(1)";
});


const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');


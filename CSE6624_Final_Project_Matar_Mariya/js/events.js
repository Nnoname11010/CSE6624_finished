const slides = document.getElementById('slides');
const total = slides.children.length;
let index = 0;
function updateSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}
document.getElementById('next').addEventListener('click', () => {
    index = (index + 1) % total;
    updateSlide();
});
document.getElementById('prev').addEventListener('click', () => {
    index = (index - 1 + total) % total;
    updateSlide();
});
const fadeElements = document.querySelectorAll('.fade-up');

function checkFade() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

const track = document.querySelector('.slider-track');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;

next.addEventListener('click', () => {
  if(index < track.children.length - 1){
    index++;
    updateSlider();
  }
});

prev.addEventListener('click', () => {
  if(index > 0){
    index--;
    updateSlider();
  }
});

function updateSlider(){
  const width = track.children[0].offsetWidth + 20; // ancho + gap
  track.style.transform = `translateX(-${width * index}px)`;
}

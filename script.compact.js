const track = document.querySelector('#galleryTrack');
const slides = Array.from(document.querySelectorAll('.portrait-track figure'));
const current = document.querySelector('#currentSlide');
const portrait = document.querySelector('.portrait-gallery');
let index = 0;
let timer;

function showSlide(nextIndex) {
  index = (nextIndex + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  current.textContent = String(index + 1).padStart(2, '0');
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(index + 1), 4800);
}

startTimer();

portrait.addEventListener('mouseenter', () => clearInterval(timer));
portrait.addEventListener('mouseleave', startTimer);

let touchStart = 0;
portrait.addEventListener('touchstart', (event) => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });
portrait.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 45) {
    showSlide(index + (distance < 0 ? 1 : -1));
    startTimer();
  }
}, { passive: true });

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showSlide(index - 1);
  if (event.key === 'ArrowRight') showSlide(index + 1);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearInterval(timer);
  else startTimer();
});

const copyButton = document.querySelector('#copyProfile');
const toast = document.querySelector('.toast');
copyButton.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(window.location.href); } catch (error) {}
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});

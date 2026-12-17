const galleryTrack = document.querySelector('#galleryTrack');
const slides = Array.from(document.querySelectorAll('.gallery-track figure'));
const dotsContainer = document.querySelector('#dots');
const currentSlide = document.querySelector('#currentSlide');
const gallery = document.querySelector('.gallery');
let activeIndex = 0;
let timer;

slides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `dot${index === 0 ? ' active' : ''}`;
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show photo ${index + 1}`);
  dot.addEventListener('click', () => showSlide(index, true));
  dotsContainer.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll('.dot'));

function showSlide(index, restart = false) {
  activeIndex = (index + slides.length) % slides.length;
  galleryTrack.style.transform = `translateX(-${activeIndex * 100}%)`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === activeIndex));
  currentSlide.textContent = String(activeIndex + 1).padStart(2, '0');

  if (restart) {
    clearInterval(timer);
    timer = setInterval(() => showSlide(activeIndex + 1), 4200);
  }
}

timer = setInterval(() => showSlide(activeIndex + 1), 4200);

gallery.addEventListener('mouseenter', () => clearInterval(timer));
gallery.addEventListener('mouseleave', () => {
  clearInterval(timer);
  timer = setInterval(() => showSlide(activeIndex + 1), 4200);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showSlide(activeIndex - 1, true);
  if (event.key === 'ArrowRight') showSlide(activeIndex + 1, true);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInterval(timer);
  } else {
    clearInterval(timer);
    timer = setInterval(() => showSlide(activeIndex + 1), 4200);
  }
});

let touchStart = 0;
gallery.addEventListener('touchstart', (event) => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });

gallery.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 45) showSlide(activeIndex + (distance < 0 ? 1 : -1), true);
}, { passive: true });

const copyButton = document.querySelector('#copyProfile');
const toast = document.querySelector('.toast');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
  } catch (error) {
    console.warn('Clipboard access unavailable');
  }
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
});
